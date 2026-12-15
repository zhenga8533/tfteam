// Temporary: rebuilds Set 19's boards from the public Explorer files and lists the detected comps as they are and with
// Data Dragon's 7-cost champions (Smeech, Rakan, Sona, Baron Nashor) never picked as carries.
import { gunzipSync } from "node:zlib";
import type { AutoComp, SetData } from "../../src/lib/data/schema.ts";
import { decodeExplorer } from "../../src/lib/explorer/format.ts";
import { CompDetector } from "../../scripts/stats/comps.ts";
import type { ResolvedBoard } from "../../scripts/stats/boards.ts";

const base = `${process.env.EXPLORER_PUBLIC_URL}/${process.env.EXPLORER_RUN}/set19/explorer/`;
const data = (await (await fetch("https://zhenga8533.github.io/tfteam/data/latest/set19.json")).json()) as SetData;
const championTraits = new Map(data.champions.map((c) => [c.apiName, c.traits]));
const breakpoints = new Map(data.traits.map((t) => [t.apiName, t.breakpoints]));

async function load(path: string) {
  const response = await fetch(base + path);
  if (!response.ok) return null;
  let bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes[0] === 0x1f && bytes[1] === 0x8b) bytes = gunzipSync(bytes);
  return decodeExplorer(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer);
}

// Each board is in every one of its champions' files; keep it only in the file of its alphabetically first champion.
const boards: (ResolvedBoard & { rank: number })[] = [];
const population = [0, 0, 0];
for (const champion of data.champions.map((c) => c.apiName)) {
  for (const rank of ["master", "diamond", "emerald"]) {
    const file = await load(`champions/${champion}/${rank}.bin.gz`);
    if (!file) continue;
    for (const r of [0, 1, 2]) population[r] = Math.max(population[r]!, file.population[r] ?? 0);
    for (let b = 0; b < file.boards; b++) {
      const units = [];
      for (let r = file.unitStart[b]!; r < file.unitStart[b + 1]!; r++) {
        const items = [0, 1, 2].map((s) => file.unitItems[r * 3 + s]!).filter((i) => i !== 0);
        units.push({
          apiName: file.units[file.unitIndex[r]!]!,
          star: file.unitStar[r]!,
          items: items.map((i) => file.items[i - 1]!),
        });
      }
      if ([...units.map((u) => u.apiName)].sort()[0] !== champion) continue;
      const traits = [];
      for (let r = file.traitStart[b]!; r < file.traitStart[b + 1]!; r++) {
        const apiName = file.traits[file.traitIndex[r]!]!;
        const minUnits = file.traitMinUnits[r]!;
        const style = breakpoints.get(apiName)?.find((bp) => bp.minUnits === minUnits)?.style ?? 1;
        const count = units.filter((u) => championTraits.get(u.apiName)?.includes(apiName)).length;
        traits.push({ apiName, minUnits, style, count: Math.max(count, minUnits) });
      }
      boards.push({ placement: file.placement[b]!, level: file.level[b]!, units, traits, rank: file.rank[b]! });
    }
  }
}
console.log(`${boards.length} boards rebuilt; populations by rank ${population.join(", ")}`);

const SEVEN_COSTS = new Set(["DA_Smeech19", "DA_Rakan19", "DA_Sona19", "DA_BaronNashor19"]);
class Fixed extends CompDetector {
  override signature(board: ResolvedBoard): string {
    return super.signature({
      ...board,
      units: board.units.map((u) => (SEVEN_COSTS.has(u.apiName) ? { ...u, items: [] } : u)),
    });
  }
}
const show = (c: AutoComp) =>
  `[${c.tier ?? "-"}] ${c.name} · ${c.games} games, avg ${c.avg.toFixed(2)}, lvl ${c.level}, ${c.variants.length} variants`;
for (const [label, maxRank] of [["Diamond+", 1], ["Emerald+", 2]] as const) {
  const subset = boards.filter((b) => b.rank <= maxRank);
  const detect = (Detector: typeof CompDetector) => {
    const detector = new Detector(data);
    for (const board of subset) detector.count(board);
    for (const board of subset) detector.add(board);
    return detector.results();
  };
  const before = detect(CompDetector);
  const after = detect(Fixed);
  console.log(`\n######## ${label}: ${subset.length} boards`);
  console.log(`\nAS IS: ${before.length} comps`);
  for (const c of before) console.log(`  ${show(c)}`);
  console.log(`\nNO 7-COST CARRIES: ${after.length} comps`);
  for (const c of after) console.log(`  ${show(c)}`);
  const names = (list: AutoComp[]) => new Set(list.map((c) => c.name));
  console.log(`\nAdded: ${[...names(after)].filter((n) => !names(before).has(n)).join("; ") || "none"}`);
  console.log(`Removed: ${[...names(before)].filter((n) => !names(after).has(n)).join("; ") || "none"}`);
}
