// Temporary: looks at boards where Smeech (or another 7-cost) holds the items, from the public Explorer files.
import { gunzipSync } from "node:zlib";
import type { SetData } from "../../src/lib/data/schema.ts";
import { decodeExplorer } from "../../src/lib/explorer/format.ts";
import { CompDetector } from "../../scripts/stats/comps.ts";
import type { ResolvedBoard } from "../../scripts/stats/boards.ts";

const base = `${process.env.EXPLORER_PUBLIC_URL}/${process.env.EXPLORER_RUN}/set19/explorer/`;
const data = (await (await fetch("https://zhenga8533.github.io/tfteam/data/latest/set19.json")).json()) as SetData;
const detector = new CompDetector(data);
const championTraits = new Map(data.champions.map((c) => [c.apiName, c.traits]));
const breakpoints = new Map(data.traits.map((t) => [t.apiName, t.breakpoints]));
const itemName = new Map(data.items.map((i) => [i.apiName, i.name]));
const smeech = data.champions.find((c) => c.apiName === "DA_Smeech19");
console.log("Smeech in set data:", JSON.stringify(smeech));
for (const t of data.traits.filter((t) => ["DA_Jazz19"].includes(t.apiName))) console.log(JSON.stringify(t));

async function load(path: string) {
  const response = await fetch(base + path);
  if (!response.ok) throw new Error(`${base + path}: HTTP ${response.status}`);
  let bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes[0] === 0x1f && bytes[1] === 0x8b) bytes = gunzipSync(bytes);
  return decodeExplorer(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer);
}

const inc = (m: Map<string, number>, k: string, by = 1) => m.set(k, (m.get(k) ?? 0) + by);
const top = (m: Map<string, number>, n = 15) =>
  [...m]
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([k, v]) => `${k} ${v}`)
    .join("; ");

for (const champion of ["DA_Smeech19", "DA_Rakan19", "DA_Sona19", "DA_BaronNashor19"]) {
  let present = 0;
  let carry = 0;
  const own = new Map<string, number>();
  const ownCount = new Map<string, number>();
  const star = new Map<string, number>();
  const level = new Map<string, number>();
  const placement = new Map<string, number>();
  const others = new Map<string, number>();
  const otherHolders = new Map<string, number>();
  const sigs = new Map<string, number>();
  const examples: string[] = [];
  for (const rank of ["master", "diamond", "emerald"]) {
    let file;
    try {
      file = await load(`champions/${champion}/${rank}.bin.gz`);
    } catch (error) {
      console.log(String(error));
      continue;
    }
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
      const me = units.find((u) => u.apiName === champion);
      if (!me) continue;
      present++;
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
      inc(ownCount, String(me.items.length));
      if (!signature.split("|")[0]!.split("+").includes(champion)) continue;
      carry++;
      inc(sigs, signature);
      for (const i of me.items) inc(own, itemName.get(i) ?? i);
      inc(star, String(me.star));
      inc(level, String(board.level));
      inc(placement, String(board.placement));
      const other = units.filter((u) => u !== me).map((u) => u.items.length);
      inc(others, String(Math.max(0, ...other)));
      for (const u of units) if (u !== me && u.items.length >= 2) inc(otherHolders, u.apiName);
      if (examples.length < 6)
        examples.push(
          `p${board.placement} L${board.level}: ` +
            units
              .map(
                (u) =>
                  `${u.apiName.replace("DA_", "").replace("19", "")}*${u.star}[${u.items.map((i) => itemName.get(i) ?? i).join(",")}]`,
              )
              .join(" ") +
            ` | ${traits.map((t) => `${t.apiName.replace("DA_", "").replace("19", "")}${t.minUnits}`).join(",")}`,
        );
    }
  }
  console.log(`\n##### ${champion}: on ${present} boards (Emerald+); a signature carry on ${carry}`);
  console.log(`  items held, all boards it is on: ${top(ownCount)}`);
  console.log(`  as carry — its items: ${top(own, 25)}`);
  console.log(`  as carry — star: ${top(star)}; level: ${top(level)}; placement: ${top(placement)}`);
  console.log(`  as carry — most items on another unit: ${top(others)}; others with 2+ items: ${top(otherHolders)}`);
  console.log(`  as carry — signatures: ${top(sigs, 8)}`);
  for (const e of examples) console.log(`  e.g. ${e}`);
}
