// Temporary: prints the live Set 18 stats and augments, to compare before and after re-freezing it.
const SITE = "https://zhenga8533.github.io/tfteam/data/";
const get = async (path: string) => {
  const response = await fetch(`${SITE}${path}?t=${Date.now()}`);
  return response.ok ? response.json() : null;
};
const data = await get("latest/set18.json");
const names = new Set(data.augments.map((a: any) => a.name));
const plus = data.augments.filter((a: any) => a.name.endsWith("+"));
console.log(
  `augments ${data.augments.length}, "+" ${plus.length}, without base: ` +
    (plus.filter((a: any) => !names.has(a.name.slice(0, -1))).map((a: any) => a.name).join(", ") || "none"),
);
const stats = await get("stats/set18.json");
console.log(
  `stats ${stats.patch} ${stats.rankFloor} ${stats.matches} matches, frozen ${stats.frozen}, updated ${stats.updatedAt}, ` +
    `units ${Object.keys(stats.units).length}, items ${Object.keys(stats.items).length}, trait lines ${stats.traits.length}, patches ${stats.patches?.join("/")}`,
);
const top = (entries: [string, any][]) =>
  entries
    .sort((a, b) => b[1].games - a[1].games)
    .slice(0, 6)
    .map(([key, l]) => `${key} ${l.games}g ${l.avg.toFixed(3)}`)
    .join(", ");
console.log(`top units: ${top(Object.entries(stats.units))}`);
console.log(`top items: ${top(Object.entries(stats.items))}`);
console.log(`top traits: ${top(stats.traits.map((l: any) => [`${l.trait}@${l.minUnits}`, l]))}`);
const comps = await get("stats/set18/comps.json");
console.log(`comps ${comps?.comps?.length}, trendPatch ${comps?.trendPatch}`);
