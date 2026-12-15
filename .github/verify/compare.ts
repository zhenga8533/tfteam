// Temporary: rebuilds Set 19's Diamond+ boards from the public Explorer files and lists the detected comps under the
// old and new qualifying rules.
import { gunzipSync } from "node:zlib";
import type { AutoComp, SetData } from "../../src/lib/data/schema.ts";
import { decodeExplorer } from "../../src/lib/explorer/format.ts";
import { CompDetector } from "../../scripts/stats/comps.ts";
import { CompDetector as OldCompDetector } from "./comps-old.ts";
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
const boards: ResolvedBoard[] = [];
let population = 0;
for (const champion of data.champions.map((c) => c.apiName)) {
  for (const rank of ["master", "diamond"]) {
    const file = await load(`champions/${champion}/${rank}.bin.gz`);
    if (!file) continue;
    population = file.population[0]! + file.population[1]!;
    for (let b = 0; b < file.boards; b++) {
      if (file.rank[b]! > 1) continue;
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
      boards.push({ placement: file.placement[b]!, level: file.level[b]!, units, traits });
    }
  }
}
console.log(`${boards.length} Diamond+ boards rebuilt (population ${population})`);

function detect(Detector: typeof CompDetector) {
  const detector = new Detector(data);
  for (const board of boards) detector.count(board);
  for (const board of boards) detector.add(board);
  return detector.results();
}
const show = (c: AutoComp) =>
  `[${c.tier ?? "-"}] ${c.name} · ${c.games} games, avg ${c.avg.toFixed(2)}, ${c.variants.length} variants`;
const before = detect(OldCompDetector as unknown as typeof CompDetector);
const after = detect(CompDetector);
console.log(`\nOLD RULE: ${before.length} comps`);
for (const c of before) console.log(`  ${show(c)}`);
console.log(`\nNEW RULE: ${after.length} comps`);
for (const c of after) console.log(`  ${show(c)}`);
const names = (list: AutoComp[]) => new Set(list.map((c) => c.name));
console.log(`\nAdded: ${[...names(after)].filter((n) => !names(before).has(n)).join("; ") || "none"}`);
console.log(`Removed: ${[...names(before)].filter((n) => !names(after).has(n)).join("; ") || "none"}`);

// How much of each comp is its own (largest) signature, and its placement spread.
const own = new Map<string, number>();
const detector = new CompDetector(data);
for (const board of boards) {
  const signature = detector.signature(board);
  own.set(signature, (own.get(signature) ?? 0) + 1);
}
console.log("\nNEW RULE detail (own games of the named signature / total; places 1-8):");
for (const c of after) {
  console.log(`  ${c.name}: ${own.get(c.signature) ?? 0} / ${c.games}; places ${c.places?.join(",")}; ${c.signature}`);
}
