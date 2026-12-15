// Temporary: checks a frozen set's published files on the live site against the site's own schemas.
import type { z } from "zod";
import {
  autoCompsSchema,
  championStatsSchema,
  itemStatsSchema,
  littleLegendsSchema,
  manifestSchema,
  patchHistorySchema,
  setDataSchema,
  setStatsSchema,
  traitStatsSchema,
  type StatLine,
} from "../../src/lib/data/schema.ts";
import { EXPLORER_FILES, explorerFiles } from "../../src/lib/explorer/files.ts";

const SITE = process.env.SITE ?? "https://zhenga8533.github.io/tfteam/data/";
const ARCHIVE = `${process.env.EXPLORER_PUBLIC_URL}/archive/`;
const problems: string[] = [];
const problem = (message: string) => {
  problems.push(message);
  console.log(`  PROBLEM: ${message}`);
};

async function get<S extends z.ZodType>(url: string, schema: S): Promise<z.infer<S> | null> {
  const response = await fetch(url);
  if (!response.ok) {
    problem(`${url}: HTTP ${response.status}`);
    return null;
  }
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    problem(`${url}: not JSON`);
    return null;
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    problem(
      `${url}: schema: ${parsed.error.issues
        .slice(0, 3)
        .map((i) => `${i.path.join(".")} ${i.message}`)
        .join("; ")}`,
    );
    return null;
  }
  return parsed.data;
}

function checkLine(where: string, line: StatLine) {
  const bad =
    line.games <= 0 ||
    line.avg < 1 ||
    line.avg > 8 ||
    line.top4 < 0 ||
    line.top4 > 1 ||
    line.win < 0 ||
    line.win > line.top4 + 1e-9 ||
    line.play < 0 ||
    (line.places && line.places.reduce((a, b) => a + b, 0) !== line.games);
  if (bad) problem(`${where}: implausible line ${JSON.stringify(line)}`);
}

async function checkSet(set: number, expectFrozen: boolean) {
  console.log(`\n=== Set ${set}`);
  const game = await get(`${SITE}latest/set${set}.json`, setDataSchema);
  const stats = await get(`${SITE}stats/set${set}.json`, setStatsSchema);
  if (!game || !stats) return;
  const units = Object.keys(stats.units);
  const items = Object.keys(stats.items);
  console.log(
    `stats: set ${stats.set}, patch ${stats.patch}, status ${stats.status}, frozen ${stats.frozen ?? false}, ` +
      `floor ${stats.rankFloor}, ${stats.matches} matches, updated ${stats.updatedAt}`,
  );
  console.log(
    `  ${units.length} units, ${items.length} items, ${stats.traits.length} trait lines; ranks ${stats.ranks?.join(",")}; ` +
      `regions ${stats.regions?.join(",")}; patches ${stats.patches?.join(",")}; explorerItems ${stats.explorerItems}`,
  );
  if (stats.set !== set) problem(`set${set}.json says set ${stats.set}`);
  if ((stats.frozen ?? false) !== expectFrozen)
    problem(`set ${set}: frozen is ${stats.frozen}, expected ${expectFrozen}`);
  if (stats.status !== "ready") problem(`set ${set}: status ${stats.status}`);

  // Every stats entry should name something in the set's game data.
  const champions = new Set(game.champions.map((c) => c.apiName));
  const gameItems = new Set(game.items.map((i) => i.apiName));
  const traits = new Set(game.traits.map((t) => t.apiName));
  const unknownUnits = units.filter((u) => !champions.has(u));
  const unknownItems = items.filter((i) => !gameItems.has(i));
  const unknownTraits = [...new Set(stats.traits.map((t) => t.trait))].filter((t) => !traits.has(t));
  console.log(
    `  unknown to game data: ${unknownUnits.length} units, ${unknownItems.length} items, ${unknownTraits.length} traits`,
  );
  if (unknownUnits.length) console.log(`    units: ${unknownUnits.join(", ")}`);
  if (unknownItems.length) console.log(`    items: ${unknownItems.slice(0, 20).join(", ")}`);

  for (const [k, line] of Object.entries(stats.units)) checkLine(`unit ${k}`, line);
  for (const [k, line] of Object.entries(stats.items)) checkLine(`item ${k}`, line);
  for (const line of stats.traits) checkLine(`trait ${line.trait}`, line);
  // Each board holds about 8 units, so unit play rates (share of boards) should average out near the board size.
  const unitPlay = units.reduce((total, u) => total + stats.units[u]!.play, 0);
  const unitAvg =
    units.reduce((t, u) => t + stats.units[u]!.avg * stats.units[u]!.games, 0) /
    units.reduce((t, u) => t + stats.units[u]!.games, 0);
  console.log(`  units per board ${unitPlay.toFixed(2)}, unit-weighted avg placement ${unitAvg.toFixed(2)}`);
  if (unitPlay < 5 || unitPlay > 10) problem(`set ${set}: ${unitPlay.toFixed(2)} units per board`);
  const top = [...units].sort((a, b) => stats.units[b]!.games - stats.units[a]!.games).slice(0, 5);
  console.log(
    `  most played: ${top.map((u) => `${u} ${(stats.units[u]!.play * 100).toFixed(0)}% avg ${stats.units[u]!.avg.toFixed(2)}`).join("; ")}`,
  );

  for (const floor of stats.ranks ?? []) {
    const s = await get(`${SITE}stats/set${set}/ranks/${floor}.json`, setStatsSchema);
    if (s) console.log(`  rank ${floor}: ${s.matches} matches, patch ${s.patch}`);
  }
  for (const region of stats.regions ?? []) {
    const s = await get(`${SITE}stats/set${set}/regions/${region}.json`, setStatsSchema);
    if (s) console.log(`  region ${region}: ${s.matches} matches`);
  }
  for (const patch of stats.patches ?? []) {
    const s = await get(`${SITE}stats/set${set}/patches/${patch}.json`, setStatsSchema);
    const c = await get(`${SITE}stats/set${set}/patches/${patch}.comps.json`, autoCompsSchema);
    if (s) console.log(`  patch ${patch}: ${s.matches} matches, ${c?.comps.length ?? "no"} comps`);
  }

  const comps = await get(`${SITE}stats/set${set}/comps.json`, autoCompsSchema);
  const compIds = new Set(comps?.comps.map((c) => c.id));
  console.log(`  comps: ${comps?.comps.length}; tiers ${comps?.comps.map((c) => c.tier ?? "-").join("")}`);
  for (const comp of comps?.comps ?? []) checkLine(`comp ${comp.id}`, comp);
  const history = await get(`${SITE}stats/set${set}/history.json`, patchHistorySchema);
  console.log(`  history: ${history ? Object.keys(history).join(",") : "missing"}`);
  const legends = await get(`${SITE}stats/set${set}/little-legends.json`, littleLegendsSchema);
  console.log(`  little legends: ${legends?.legends.length}`);

  // Detail files: one per unit, item and trait with stats.
  const missingCompRefs = new Set<string>();
  let ok = 0;
  const details: [string, string[], z.ZodType][] = [
    ["champions", units, championStatsSchema],
    ["items", items, itemStatsSchema],
    ["traits", [...new Set(stats.traits.map((t) => t.trait))], traitStatsSchema],
  ];
  for (const [kind, names, schema] of details) {
    let found = 0;
    for (const name of names) {
      const response = await fetch(`${SITE}stats/set${set}/${kind}/${name}.json`);
      if (response.status === 404) continue;
      const data = (await get(`${SITE}stats/set${set}/${kind}/${name}.json`, schema)) as {
        apiName: string;
        comps: string[];
      } | null;
      if (!data) continue;
      found++;
      if (data.apiName !== name) problem(`${kind}/${name}.json has apiName ${data.apiName}`);
      for (const id of data.comps) if (!compIds.has(id)) missingCompRefs.add(id);
    }
    ok += found;
    console.log(`  ${kind} detail files: ${found} of ${names.length}`);
  }
  if (missingCompRefs.size) problem(`set ${set}: detail files name ${missingCompRefs.size} comps not in comps.json`);

  // Explorer: totals and the files a query on the most played champion reads, from where the client reads them.
  const base = expectFrozen ? `${ARCHIVE}set${set}/` : null;
  if (base) {
    const paths = [EXPLORER_FILES.totals, ...explorerFiles({ type: "champion", apiName: top[0]! }, stats.rankFloor)];
    for (const path of paths) {
      const response = await fetch(base + path);
      const size = (await response.arrayBuffer()).byteLength;
      console.log(`  explorer ${path}: HTTP ${response.status}, ${size} bytes`);
      if (!response.ok || size === 0) problem(`explorer ${base + path}: HTTP ${response.status}, ${size} bytes`);
    }
  }
}

const manifest = await get(`${SITE}manifest.json`, manifestSchema);
console.log(
  `manifest: latest sets ${manifest?.patches.latest?.sets.join(",")}, label ${manifest?.patches.latest?.label}`,
);
await checkSet(18, true);
await checkSet(19, false);
console.log(`\n${problems.length} problem(s)`);
process.exit(problems.length ? 1 : 0);
