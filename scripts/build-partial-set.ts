/**
 * Fills in the live set while CommunityDragon doesn't export it yet (see `scripts/data/partial-set.ts`). Runs after
 * `npm run data` and before the stats: when match data has boards for a set newer than the game data's newest, it
 * builds that set from Data Dragon and the boards, writes it for live and PBE, and lists it in the manifest. Once
 * CommunityDragon catches up, the game data has the set and this does nothing.
 */
import { appendFile, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { type Manifest, manifestSchema, type SetData, setDataSchema } from "../src/lib/data/schema.ts";
import { fetchClientItems, fetchDataDragon } from "./data/ddragon.ts";
import { type InferenceBoard, inferTraits } from "./data/infer-traits.ts";
import { buildPartialSet } from "./data/partial-set.ts";
import { normalizeName } from "./data/transform.ts";
import { switcherLabels } from "./lib/tft-patches.ts";
import { createStatsStore } from "./store/state.ts";
import type { BoardRow } from "./store/types.ts";

const DATA_DIR = join(import.meta.dirname, "..", "public", "data");
/** Plenty to settle every trait; more only slows the search. */
const MAX_BOARDS = 60_000;

const { values: args } = parseArgs({ options: { stats: { type: "string" } } });

const readJson = async <T>(path: string) => JSON.parse(await readFile(path, "utf8")) as T;

async function summary(markdown: string) {
  if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, markdown);
}

async function main() {
  const store = createStatsStore(args.stats);
  if (!store) {
    console.log("No R2 credentials or --stats directory; skipping the partial set.");
    return;
  }
  const manifestPath = join(DATA_DIR, "manifest.json");
  const manifest = manifestSchema.parse(await readJson<Manifest>(manifestPath));
  const exported = manifest.patches.latest.sets[0] ?? 0;
  const chunks = await store.listBoardChunks();
  const newest = Math.max(0, ...chunks.map((chunk) => chunk.set));
  if (newest <= exported) {
    console.log(`The game data has set ${exported}, the newest in match data; no partial set needed.`);
    return;
  }

  const rows: BoardRow[] = [];
  const newestFirst = chunks.filter((chunk) => chunk.set === newest).sort((a, b) => b.name.localeCompare(a.name));
  for (const chunk of newestFirst) {
    rows.push(...(await store.readBoards(chunk)));
    if (rows.length >= MAX_BOARDS) break;
  }
  const [dataDragon, clientItems] = await Promise.all([fetchDataDragon(), fetchClientItems()]);
  if (!dataDragon.champions.some((champion) => champion.id.includes(String(newest)))) {
    console.warn(`Data Dragon ${dataDragon.version} doesn't look like set ${newest}; no partial set.`);
    return;
  }

  // Emblems by item id, so their holders aren't mistaken for the trait's champions.
  const traitByName = new Map(dataDragon.traits.map((trait) => [normalizeName(trait.name), trait.id]));
  const emblems = new Map(
    dataDragon.items.flatMap((item) => {
      const trait = item.name.match(/^(.+) Emblem$/)?.[1];
      const id = trait && traitByName.get(normalizeName(trait));
      return id ? [[item.id.toLowerCase(), id] as const] : [];
    }),
  );
  const boards = rows.map(([, , , , , units, traits]): InferenceBoard => ({
    units: units.map(([unit]) => unit),
    heldItems: units.flatMap(([unit, , items]) => items.map((item) => ({ unit, item }))),
    traits,
  }));
  const started = Date.now();
  const inferred = inferTraits(boards, (item) => emblems.get(item.toLowerCase()));
  console.log(
    `Inferred ${inferred.length} traits from ${boards.length} boards in ${Math.round((Date.now() - started) / 1000)}s`,
  );

  const previous = await readJson<SetData>(join(DATA_DIR, "latest", `set${exported}.json`));
  const seenUnits = new Set(boards.flatMap((board) => board.units));
  const { data, report } = buildPartialSet({ number: newest, dataDragon, clientItems, previous, inferred, seenUnits });
  const json = JSON.stringify(setDataSchema.parse(data));
  for (const patch of ["latest", "pbe"] as const) await writeFile(join(DATA_DIR, patch, `set${newest}.json`), json);

  for (const patch of ["latest", "pbe"] as const) {
    const info = manifest.patches[patch];
    if ((info.sets[0] ?? 0) < newest) info.sets = [newest, ...info.sets];
  }
  const labels = switcherLabels(await store.patchTimeline(), newest, newest, Date.now());
  if (labels) for (const patch of ["latest", "pbe"] as const) manifest.patches[patch].label = labels[patch];
  await writeFile(manifestPath, JSON.stringify(manifestSchema.parse(manifest), null, 2));

  // What was inferred, for checking by hand: each trait's champions, breakpoints, and how well they fit.
  const championName = new Map(data.champions.map((champion) => [champion.apiName, champion.name]));
  const lines = [
    `set ${newest}: partial game data from Data Dragon ${dataDragon.version} and ${boards.length} boards ` +
      `(labels: live ${manifest.patches.latest.label}, PBE ${manifest.patches.pbe.label})`,
  ];
  for (const trait of data.traits) {
    const fit = inferred.find((entry) => entry.trait.toLowerCase() === trait.apiName.toLowerCase());
    const members = data.champions
      .filter((champion) => champion.traits.includes(trait.apiName))
      .map((champion) => `${champion.name}${champion.traitCounts?.[trait.apiName] ? " (x2)" : ""}`);
    const doubtful = (fit?.doubtful ?? []).map((unit) => championName.get(unit) ?? unit);
    lines.push(
      `  ${trait.name}: ${trait.breakpoints.map((breakpoint) => breakpoint.minUnits).join("/")} | ` +
        `${members.join(", ") || "no champions"} | ${fit?.boards ?? 0} boards, ` +
        `${Math.round((fit?.explained ?? 0) * 100)}% exact` +
        (doubtful.length ? ` | doubtful: ${doubtful.join(", ")}` : ""),
    );
  }
  const list = (label: string, names: string[]) => names.length && lines.push(`  ${label}: ${names.join(", ")}`);
  list("champions seen without a trait", report.championsWithoutTraits);
  list("champions no board showed, left out", report.championsUnseen);
  list("traits never active", report.traitsWithoutBreakpoints);
  list("traits whose counts aren't their champions, left without champions", report.unclearTraits);
  list("match data units not in Data Dragon", report.unmatchedUnits);
  list("match data traits not in Data Dragon", report.unmatchedTraits);
  lines.push(`  items: ${report.reusedItems} reused from set ${exported}, ${report.newItems} new`);
  list(`augment tiers guessed (${report.augmentTiersGuessed.length})`, report.augmentTiersGuessed);
  list(`augments without a known tier (${report.augmentsWithoutTier.length})`, report.augmentsWithoutTier);
  console.log(lines.join("\n"));
  await summary(`\n### Partial set ${newest}\n\n\`\`\`\n${lines.join("\n")}\n\`\`\`\n`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
