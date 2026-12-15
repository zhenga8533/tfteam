import { appendFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { fetchTftPatches, mergeTimelines, patchAt } from "./lib/tft-patches.ts";
import { isRankedStandard, matchToRows } from "./lib/aggregate.ts";
import { REGIONAL_HOSTS, type RegionalHost, selectPlatforms } from "./crawl/regions.ts";
import { crawlOrder } from "./crawl/order.ts";
import { renderCrawlReport } from "./crawl/report.ts";
import { ApiKeyRejectedError, BudgetExceededError, PlayerIdRejectedError, RiotClient } from "./crawl/riot.ts";
import { seedPlayers } from "./crawl/seed.ts";
import { createStatsStore, runStamp } from "./store/state.ts";
import { type BoardRow, RANK_BUCKETS, type RankBucket } from "./store/types.ts";

const HOUR = 3600;
const DAY = 24 * HOUR;
/** How long fetched match ids are remembered, so later runs skip them. */
const SEEN_DAYS = 10;
/** Failed lookups in a row after which a region counts as down for this run. */
const MAX_FAILURES_IN_A_ROW = 10;
/**
 * The most budget a run may have: boards and state are only written once it's spent, and the workflow stops the job
 * at 60 minutes, so a longer budget would lose the whole run.
 */
const MAX_BUDGET_MINUTES = 50;
/**
 * How far before a player's last crawl the next one asks from, so a game still in progress at the last crawl is
 * listed once it ends. The seen ids skip anything already fetched.
 */
const CRAWL_OVERLAP = 1 * 3600;

const { values: args } = parseArgs({
  options: {
    state: { type: "string" },
    "budget-minutes": { type: "string", default: "45" },
    platforms: { type: "string" },
    "max-matches": { type: "string" },
    "min-tier": { type: "string", default: "gold" },
    "reseed-hours": { type: "string", default: "24" },
    // How far back a player's first crawl reaches. Kept short, so newly added players add about as many games per run
    // as returning ones (whose games since the last run are fetched) and the boards follow the pool's rank shares.
    "lookback-hours": { type: "string", default: "6" },
    "dry-run": { type: "boolean", default: false },
  },
});

const isBucket = (value: string): value is RankBucket => RANK_BUCKETS.includes(value as RankBucket);

interface RegionSummary {
  players: number;
  fetched: number;
  kept: number;
  /** Lookups that failed and were skipped, to be tried again next run. */
  failed: number;
  byBucket: Partial<Record<RankBucket, number>>;
}

async function main() {
  const apiKey = process.env.RIOT_API_KEY;
  if (!apiKey) throw new Error("RIOT_API_KEY is not set");
  const minBucket = args["min-tier"];
  if (!isBucket(minBucket)) throw new Error(`--min-tier must be one of ${RANK_BUCKETS.join(", ")}`);

  const startedAt = Date.now();
  const nowSeconds = Math.floor(startedAt / 1000);
  const budgetMinutes = Math.min(Number(args["budget-minutes"]), MAX_BUDGET_MINUTES);
  if (budgetMinutes < Number(args["budget-minutes"])) {
    console.warn(`Budget capped at ${MAX_BUDGET_MINUTES} minutes, to leave time to write before the job's timeout.`);
  }
  const client = new RiotClient({ apiKey, deadline: startedAt + budgetMinutes * 60_000 });
  const store = createStatsStore(args.state);
  if (!store) throw new Error("Set the R2_* environment variables or pass --state <dir>");
  const platforms = selectPlatforms(args.platforms?.split(","));
  const maxMatches = args["max-matches"] ? Number(args["max-matches"]) : Infinity;

  const states = new Map(
    await Promise.all(platforms.map(async (p) => [p.id, await store.platformState(p.id)] as const)),
  );
  const seen = new Map(await Promise.all(platforms.map(async (p) => [p.id, await store.seen(p.id)] as const)));
  /** New boards by `set/patch`, per region, written as one chunk each at the end of the run. */
  const boards = new Map<RegionalHost, Map<string, BoardRow[]>>();

  // Match data doesn't report the patch, so matches are assigned to the TFT patch live when they were
  // played, from Riot's patch notes. If those can't be read, the last known timeline is used.
  let timeline = await store.patchTimeline();
  try {
    timeline = mergeTimelines(timeline, await fetchTftPatches());
  } catch (error) {
    if (timeline.length === 0) throw error;
    console.warn("Couldn't read Riot's patch notes; using the last known patch timeline.", error);
  }

  // Seeding hits platform hosts, which have their own rate limits, so all platforms seed in parallel.
  await Promise.all(
    platforms.map(async (platform) => {
      const state = states.get(platform.id)!;
      const age = state.seededAt ? nowSeconds - Date.parse(state.seededAt) / 1000 : Infinity;
      if (age < Number(args["reseed-hours"]) * HOUR && state.players.length) return;
      try {
        state.players = await seedPlayers(client, platform, minBucket, state.players);
        state.seededAt = new Date(startedAt).toISOString();
      } catch (error) {
        // A rejected key fails every region anyway; any other failure (one server's ladder being down) keeps that
        // platform's existing pool, and seeding is tried again next run.
        if (error instanceof ApiKeyRejectedError) throw error;
        if (!(error instanceof BudgetExceededError)) console.warn(`[${platform.id}] seeding failed:`, error);
      }
    }),
  );

  /** Platforms whose stored player ids Riot can't read (see `PlayerIdRejectedError`); they reseed next run. */
  const unreadablePools = new Set<string>();

  const crawlRegion = async (region: RegionalHost): Promise<RegionSummary> => {
    const summary: RegionSummary = { players: 0, fetched: 0, kept: 0, failed: 0, byBucket: {} };
    const regionPlatforms = platforms.filter((platform) => platform.region === region);
    const platformOf = new Map(
      regionPlatforms.flatMap((platform) => states.get(platform.id)!.players.map((player) => [player, platform.id])),
    );
    const regionBoards = new Map<string, BoardRow[]>();
    boards.set(region, regionBoards);
    // A failed lookup skips its player for this run rather than stopping the region; only many failures in a row,
    // which means the region is down, or a rejected key, stop it.
    let failuresInARow = 0;
    const attempt = async <T>(lookup: () => Promise<T>): Promise<{ value: T } | null> => {
      try {
        const value = await lookup();
        failuresInARow = 0;
        return { value };
      } catch (error) {
        if (
          error instanceof BudgetExceededError ||
          error instanceof ApiKeyRejectedError ||
          error instanceof PlayerIdRejectedError
        ) {
          throw error;
        }
        if (++failuresInARow >= MAX_FAILURES_IN_A_ROW) throw error;
        summary.failed += 1;
        return null;
      }
    };
    try {
      for (const player of crawlOrder(regionPlatforms.map((platform) => states.get(platform.id)!.players))) {
        if (summary.fetched >= maxMatches) break;
        const platform = platformOf.get(player)!;
        if (unreadablePools.has(platform)) continue;
        // Never reach back past the seen ids' memory, or matches fetched before would be fetched and stored again.
        const since = Math.max(
          player.lastCrawledAt !== undefined
            ? player.lastCrawledAt - CRAWL_OVERLAP
            : nowSeconds - Number(args["lookback-hours"]) * HOUR,
          nowSeconds - SEEN_DAYS * DAY + HOUR,
        );
        let ids: { value: string[] | null } | null;
        try {
          ids = await attempt(() => client.matchIds(region, player.puuid, since));
        } catch (error) {
          if (!(error instanceof PlayerIdRejectedError)) throw error;
          // Every id in the pool was encrypted for the same key, so the rest would fail too: reseed the pool next run.
          console.warn(
            `[${platform}] Riot can't read this pool's player ids (the API key changed?); reseeding next run.`,
          );
          unreadablePools.add(platform);
          states.get(platform)!.seededAt = undefined;
          continue;
        }
        if (!ids) continue;
        // The player moves on only once every match is in hand, so a failed one is tried again next run.
        let complete = true;
        for (const id of ids.value ?? []) {
          const platformSeen = seen.get(id.split("_")[0]!.toLowerCase());
          if (!platformSeen || platformSeen.has(id)) continue;
          const fetched = await attempt(() => client.match(region, id));
          if (!fetched) {
            complete = false;
            continue;
          }
          const match = fetched.value;
          summary.fetched += 1;
          const ranked = match && isRankedStandard(match) ? match : null;
          const patch = ranked && patchAt(timeline, ranked.info.tft_set_number, ranked.info.game_datetime);
          // A ranked match from a set the patch timeline doesn't cover yet is left unseen, to be stored once it does.
          if (ranked && !patch) {
            complete = false;
            continue;
          }
          platformSeen.set(id, match ? Math.floor(match.info.game_datetime / 1000) : nowSeconds);
          if (!match || !patch) continue;
          const key = `${match.info.tft_set_number}/${patch}`;
          const rows = regionBoards.get(key) ?? [];
          rows.push(...matchToRows(match, player.bucket));
          regionBoards.set(key, rows);
          summary.kept += 1;
          summary.byBucket[player.bucket] = (summary.byBucket[player.bucket] ?? 0) + 1;
        }
        if (complete) player.lastCrawledAt = nowSeconds;
        summary.players += 1;
      }
    } catch (error) {
      if (!(error instanceof BudgetExceededError)) throw error;
    }
    return summary;
  };

  const regions = REGIONAL_HOSTS.filter((region) => platforms.some((platform) => platform.region === region));
  const results = await Promise.allSettled(regions.map(crawlRegion));

  // Boards collected before a region failed are still written, alongside the state that skips them next time.
  if (!args["dry-run"]) {
    const stamp = runStamp(new Date(startedAt));
    for (const [region, regionBoards] of boards) {
      for (const [key, rows] of regionBoards) {
        const [set, patch] = key.split("/");
        await store.appendBoards(Number(set), patch!, `${stamp}-${region}`, rows);
      }
    }
    for (const platform of platforms) {
      await store.savePlatformState(platform.id, states.get(platform.id)!);
      await store.saveSeen(platform.id, seen.get(platform.id)!, nowSeconds - SEEN_DAYS * DAY);
    }
    await store.savePatchTimeline(timeline);
    await store.pruneBoards(2, timeline);
  }

  results.forEach((result, index) => {
    const region = regions[index];
    if (result.status === "fulfilled") {
      const { players, fetched, kept, failed, byBucket } = result.value;
      const failures = failed ? `, ${failed} lookups failed (retried next run)` : "";
      console.log(`[${region}] ${players} players, ${fetched} matches fetched, ${kept} kept${failures}`, byBucket);
    } else {
      console.error(`[${region}] failed:`, result.reason);
    }
  });
  for (const platform of platforms) {
    const pool = states.get(platform.id)!.players;
    const buckets = Object.groupBy(pool, (player) => player.bucket);
    const counts = Object.fromEntries(Object.entries(buckets).map(([bucket, players]) => [bucket, players!.length]));
    console.log(`[${platform.id}] pool ${pool.length}`, counts);
  }
  const newBoards = Map.groupBy(
    [...boards.values()].flatMap((regionBoards) => [...regionBoards]),
    ([key]) => key,
  );
  for (const [key, entries] of newBoards) {
    const count = entries.reduce((total, [, rows]) => total + rows.length, 0);
    console.log(`set ${key.replace("/", " patch ")}: ${count} new boards`);
  }

  if (process.env.GITHUB_STEP_SUMMARY) {
    const summary = renderCrawlReport({
      minutesUsed: (Date.now() - startedAt) / 60_000,
      budgetMinutes,
      regions: results.map((result, index) =>
        result.status === "fulfilled"
          ? { region: regions[index]!, ...result.value }
          : {
              region: regions[index]!,
              error: result.reason instanceof Error ? result.reason.message : String(result.reason),
            },
      ),
      pools: platforms.map((platform) => ({
        platform: platform.id,
        byBucket: Object.fromEntries(
          Object.entries(Object.groupBy(states.get(platform.id)!.players, (player) => player.bucket)).map(
            ([bucket, players]) => [bucket, players!.length],
          ),
        ),
      })),
      unreadablePools: [...unreadablePools],
      newBoards: [...newBoards].map(([key, entries]) => [
        `set ${key.replace("/", " patch ")}`,
        entries.reduce((total, [, rows]) => total + rows.length, 0),
      ]),
    });
    await appendFile(process.env.GITHUB_STEP_SUMMARY, summary);
  }

  // The key is shared by every region, so a rejected key fails the run with its own message. Otherwise one region's
  // outage shouldn't discard the others' progress or block the deploy; only fail when nothing worked.
  const failures = results.flatMap((result) => (result.status === "rejected" ? [result.reason as unknown] : []));
  const rejectedKey = failures.find((reason) => reason instanceof ApiKeyRejectedError);
  if (rejectedKey) throw rejectedKey;
  if (failures.length && failures.length === results.length) throw failures[0];
}

main().catch(async (error: unknown) => {
  console.error(error);
  // Tells the workflow's alert job why the crawl failed, so a rejected key is reported at once.
  if (error instanceof ApiKeyRejectedError && process.env.GITHUB_OUTPUT) {
    await appendFile(process.env.GITHUB_OUTPUT, "failure=api-key\n");
  }
  process.exit(1);
});
