// Temporary: counts Diamond+ boards with Graves & Taliyah as carries by comp signature, from the public Explorer files.
import { gunzipSync } from "node:zlib";
import type { SetData } from "../../src/lib/data/schema.ts";
import { decodeExplorer } from "../../src/lib/explorer/format.ts";
import { COMP_THRESHOLDS, CompDetector } from "../../scripts/stats/comps.ts";
import type { ResolvedBoard } from "../../scripts/stats/boards.ts";

const RUN = process.env.EXPLORER_RUN!;
const base = `${process.env.EXPLORER_PUBLIC_URL}/${RUN}/set19/explorer/`;
const data = (await (await fetch("https://zhenga8533.github.io/tfteam/data/latest/set19.json")).json()) as SetData;
const detector = new CompDetector(data);
const championTraits = new Map(data.champions.map((c) => [c.apiName, c.traits]));
const breakpoints = new Map(data.traits.map((t) => [t.apiName, t.breakpoints]));

async function load(path: string) {
  const response = await fetch(base + path);
  if (!response.ok) throw new Error(`${base + path}: HTTP ${response.status}`);
  let bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes[0] === 0x1f && bytes[1] === 0x8b) bytes = gunzipSync(bytes);
  return decodeExplorer(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer);
}

for (const champion of ["DA_Taliyah19", "DA_Graves19"]) {
  const counts = new Map<string, [number, number]>();
  let population = 0;
  let total = 0;
  for (const rank of ["master", "diamond"]) {
    const file = await load(`champions/${champion}/${rank}.bin.gz`);
    population = file.population[0]! + file.population[1]!;
    for (let b = 0; b < file.boards; b++) {
      if (file.rank[b]! > 1) continue;
      total++;
      const units = [];
      for (let r = file.unitStart[b]!; r < file.unitStart[b + 1]!; r++) {
        // Item slots hold index + 1, with 0 for an empty slot.
        const items = [0, 1, 2].map((s) => file.unitItems[r * 3 + s]!).filter((i) => i !== 0);
        units.push({
          apiName: file.units[file.unitIndex[r]!]!,
          star: file.unitStar[r]!,
          items: items.map((i) => file.items[i - 1]!),
        });
      }
      const traits = [];
      for (let r = file.traitStart[b]!; r < file.traitStart[b + 1]!; r++) {
        const apiName = file.traits[file.traitIndex[r]!]!;
        const minUnits = file.traitMinUnits[r]!;
        const style = breakpoints.get(apiName)?.find((bp) => bp.minUnits === minUnits)?.style ?? 1;
        const count = units.filter((u) => championTraits.get(u.apiName)?.includes(apiName)).length;
        traits.push({ apiName, minUnits, style, count: Math.max(count, minUnits) });
      }
      const board: ResolvedBoard = { placement: file.placement[b]!, level: file.level[b]!, units, traits };
      const signature = detector.signature(board);
      if (!signature.startsWith("DA_Graves19+DA_Taliyah19|")) continue;
      const entry = counts.get(signature) ?? [0, 0];
      entry[0]++;
      if (board.placement === 1) entry[1]++;
      counts.set(signature, entry);
    }
  }
  const sum = [...counts.values()].reduce((t, [g]) => t + g, 0);
  console.log(
    `\n${champion}: ${total} Diamond+ boards in its files; Diamond+ population ${population}; qualifying needs ` +
      `${COMP_THRESHOLDS.minGames} games and ${Math.ceil(population * COMP_THRESHOLDS.minPlayRate)} (0.2%) games`,
  );
  console.log(`Graves & Taliyah carries: ${sum} boards in ${counts.size} signatures`);
  for (const [sig, [games, wins]] of [...counts].sort((a, b) => b[1][0] - a[1][0]).slice(0, 12))
    console.log(`  ${games} games, ${wins} wins: ${sig}`);
}
