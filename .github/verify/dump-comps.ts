// Temporary: lists Set 18 trait stat lines that differ between the previous deploy and the live site.
import { readFileSync } from "node:fs";
const before = JSON.parse(readFileSync(process.argv[2]!, "utf8"));
const after = await (await fetch(`https://zhenga8533.github.io/tfteam/data/stats/set18.json?t=${Date.now()}`)).json();
const lines = (stats: any) =>
  new Map<string, string>(stats.traits.map((l: any) => [`${l.trait}@${l.minUnits}`, `${l.games}g ${l.avg.toFixed(3)}`]));
const [b, a] = [lines(before), lines(after)];
console.log(`before ${b.size} lines, after ${a.size} lines`);
for (const key of new Set([...b.keys(), ...a.keys()])) {
  if (b.get(key) !== a.get(key)) console.log(`diff ${key}: before ${b.get(key) ?? "-"} | after ${a.get(key) ?? "-"}`);
}
for (const field of ["units", "items"]) {
  const changed = Object.keys({ ...before[field], ...after[field] }).filter(
    (key) => JSON.stringify(before[field][key]) !== JSON.stringify(after[field][key]),
  );
  console.log(`${field} changed: ${changed.length} ${changed.slice(0, 5).join(", ")}`);
}
