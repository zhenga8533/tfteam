/**
 * TEMPORARY (removed before merging): checks trait inference against real boards. Reads R2 only.
 * 1. Infers a finished set's traits from its boards and compares them with CommunityDragon's data for it.
 * 2. After `npm run partial-set`, lists match-data names (units, traits, items) the partial set doesn't know.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { SetData } from "../src/lib/data/schema.ts";
import { type InferenceBoard, inferTraits } from "./data/infer-traits.ts";
import { createStatsStore } from "./store/state.ts";
import type { BoardRow } from "./store/types.ts";

const DATA_DIR = join(import.meta.dirname, "..", "public", "data");
const KNOWN_SET = Number(process.env.KNOWN_SET ?? 18);
const MAX_BOARDS = 60_000;

const store = createStatsStore(process.env.STATS_DIR);
if (!store) throw new Error("no R2 credentials");
const chunks = await store.listBoardChunks();
const readSet = async (set: number) => {
  const rows: BoardRow[] = [];
  for (const chunk of chunks.filter((c) => c.set === set).sort((a, b) => b.name.localeCompare(a.name))) {
    rows.push(...(await store.readBoards(chunk)));
    if (rows.length >= MAX_BOARDS) break;
  }
  return rows;
};
const setData = async (set: number) =>
  JSON.parse(await readFile(join(DATA_DIR, "latest", `set${set}.json`), "utf8")) as SetData;
const toBoards = (rows: BoardRow[]) =>
  rows.map(([, , , , , units, traits]): InferenceBoard => ({
    units: units.map(([unit]) => unit),
    heldItems: units.flatMap(([unit, , items]) => items.map((item) => ({ unit, item }))),
    traits,
  }));

// 1. Accuracy on a set whose answer is known.
if (process.env.KNOWN_SET !== "0") {
  const data = await setData(KNOWN_SET);
  const rows = await readSet(KNOWN_SET);
  const emblems = new Map(
    data.items
      .filter((item) => item.kind === "emblem" && item.trait)
      .map((item) => [item.apiName.toLowerCase(), item.trait!]),
  );
  for (const [alias, target] of Object.entries(data.itemAliases)) {
    const trait = emblems.get(target.toLowerCase());
    if (trait) emblems.set(alias.toLowerCase(), trait);
  }
  const started = Date.now();
  const inferred = inferTraits(toBoards(rows), (item) => emblems.get(item.toLowerCase()));
  console.log(
    `\n== set ${KNOWN_SET}: ${rows.length} boards, ${inferred.length} traits in ${Math.round((Date.now() - started) / 1000)}s`,
  );
  const champion = (unit: string) => data.championAliases[unit] ?? unit;
  const truthMembers = (trait: string) =>
    new Map(
      data.champions
        .filter((c) => c.traits.includes(trait))
        .map((c) => [c.apiName, c.traitCounts?.[trait] ?? 1] as const),
    );
  let wrongTraits = 0;
  let wrongBreakpoints = 0;
  for (const fit of inferred) {
    const truth = data.traits.find((t) => t.apiName.toLowerCase() === fit.trait.toLowerCase());
    if (!truth) {
      console.log(`  ${fit.trait}: not in game data`);
      continue;
    }
    const expected = truthMembers(truth.apiName);
    const found = new Map<string, number>();
    for (const [unit, weight] of fit.members)
      found.set(champion(unit), Math.max(found.get(champion(unit)) ?? 0, weight));
    const missing = [...expected].filter(([unit, weight]) => found.get(unit) !== weight).map(([u, w]) => `${u}x${w}`);
    // Units the game data doesn't list as shop champions (summons, forms) can't be judged; show them apart.
    const extra = [...found].filter(([unit]) => !expected.has(unit)).map(([u, w]) => `${u}x${w}`);
    const known = (u: string) => data.champions.some((c) => c.apiName === u.split("x")[0]);
    const extraKnown = extra.filter(known);
    const bpFound = fit.breakpoints.map((b) => b.minUnits).join("/");
    // Only the tiers boards reached can be found; compare those.
    const bpTruth = truth.breakpoints
      .map((b) => b.minUnits)
      .slice(0, fit.breakpoints.length)
      .join("/");
    const bad = missing.length + extraKnown.length > 0;
    if (bad) wrongTraits += 1;
    if (bpFound !== bpTruth) wrongBreakpoints += 1;
    if (bad || bpFound !== bpTruth || extra.length)
      console.log(
        `  ${truth.name}: ${bad ? "WRONG" : "ok"} | missing ${missing.join(",") || "-"} | extra ${extra.join(",") || "-"}` +
          ` | breakpoints ${bpFound} vs ${bpTruth} (all ${truth.breakpoints.map((b) => b.minUnits).join("/")})` +
          ` | ${fit.boards} boards, ${Math.round(fit.explained * 100)}% exact, doubtful ${fit.doubtful.join(",") || "-"}`,
      );
  }
  console.log(
    `  set ${KNOWN_SET}: ${wrongTraits} traits with wrong members, ${wrongBreakpoints} with wrong breakpoints`,
  );
}

// 2. Names in the newest set's boards that the partial set doesn't know.
{
  const newest = Math.max(...chunks.map((c) => c.set));
  const data = await setData(newest).catch(() => null);
  if (!data) console.log(`\n== set ${newest}: no game data file (did partial-set run?)`);
  else {
    const rows = await readSet(newest);
    const champions = new Set(data.champions.map((c) => c.apiName.toLowerCase()));
    const traits = new Set(data.traits.map((t) => t.apiName.toLowerCase()));
    const items = new Set(
      [...data.items.map((i) => i.apiName), ...Object.keys(data.itemAliases)].map((n) => n.toLowerCase()),
    );
    const unknown = {
      units: new Map<string, number>(),
      traits: new Map<string, number>(),
      items: new Map<string, number>(),
    };
    const bump = (map: Map<string, number>, name: string) => map.set(name, (map.get(name) ?? 0) + 1);
    for (const [, , , , , units, boardTraits] of rows) {
      for (const [unit, , held] of units) {
        if (!champions.has(unit.toLowerCase())) bump(unknown.units, unit);
        for (const item of held) if (!items.has(item.toLowerCase())) bump(unknown.items, item);
      }
      for (const [trait] of boardTraits) if (!traits.has(trait.toLowerCase())) bump(unknown.traits, trait);
    }
    const top = (map: Map<string, number>) =>
      [...map]
        .sort((a, b) => b[1] - a[1])
        .map(([n, c]) => `${n} (${c})`)
        .join(", ") || "none";
    console.log(`\n== set ${newest} (${data.partial ? "partial" : "full"}): ${rows.length} boards`);
    console.log(`  unknown units: ${top(unknown.units)}`);
    console.log(`  unknown traits: ${top(unknown.traits)}`);
    console.log(`  unknown items: ${top(unknown.items)}`);
    const sample = rows[0];
    if (sample) console.log(`  sample board: ${JSON.stringify(sample).slice(0, 600)}`);
  }
}

// 3. How odd traits count: per trait, the most common (inferred members on board, holders of its emblem, reported
// count, tier) combinations, and for each candidate unit how much more often it's on boards with the trait active.
{
  const newest = Math.max(...chunks.map((c) => c.set));
  const data = await setData(newest).catch(() => null);
  const rows = data ? await readSet(newest) : [];
  const odd = (process.env.ODD_TRAITS ?? "").split(",").filter(Boolean);
  for (const traitId of odd) {
    const members = new Set(
      data!.champions.filter((c) => c.traits.includes(traitId)).map((c) => c.apiName.toLowerCase()),
    );
    const emblem = data!.items.find((i) => i.kind === "emblem" && i.trait === traitId)?.apiName.toLowerCase();
    const combos = new Map<string, number>();
    const unitActive = new Map<string, number>();
    const unitAll = new Map<string, number>();
    let active = 0;
    for (const [, , , , level, units, traits] of rows) {
      const hit = traits.find(([t]) => t.toLowerCase() === traitId.toLowerCase());
      const present = units.filter(([u]) => members.has(u.toLowerCase()));
      const distinct = new Set(present.map(([u]) => u.toLowerCase())).size;
      const emblems = units.filter(([, , items]) => items.some((i) => i.toLowerCase() === emblem)).length;
      if (hit) {
        active += 1;
        const key = `units ${distinct} (copies ${present.length}) emblems ${emblems} lvl ${level} -> count ${hit[2]} tier ${hit[1]}`;
        combos.set(key, (combos.get(key) ?? 0) + 1);
      }
      for (const u of new Set(units.map(([u]) => u))) {
        unitAll.set(u, (unitAll.get(u) ?? 0) + 1);
        if (hit) unitActive.set(u, (unitActive.get(u) ?? 0) + 1);
      }
    }
    console.log(
      `\n== ${traitId}: active on ${active}/${rows.length} boards; inferred members ${[...members].join(", ")}`,
    );
    for (const [k, n] of [...combos].sort((a, b) => b[1] - a[1]).slice(0, 25)) console.log(`  ${n}\t${k}`);
    const lift = [...unitActive]
      .map(([u, n]) => [u, n / active / ((unitAll.get(u) ?? 1) / rows.length), n] as const)
      .filter(([, , n]) => n >= 30)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15);
    console.log(`  lift: ${lift.map(([u, l, n]) => `${u} ${l.toFixed(1)}x (${n})`).join(", ")}`);
  }
}
