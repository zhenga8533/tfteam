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
    `champions ${stats.champions.length}, items ${stats.items.length}, traits ${stats.traits.length}, augments ${stats.augments?.length}`,
);
const top = (lines: any[], key: string) =>
  [...lines]
    .sort((a, b) => b.games - a.games)
    .slice(0, 5)
    .map((l) => `${l[key]}${l.minUnits ? `@${l.minUnits}` : ""} ${l.games}g ${l.avg.toFixed(2)}`)
    .join(", ");
console.log(`top champions: ${top(stats.champions, "apiName")}`);
console.log(`top traits: ${top(stats.traits, "trait")}`);
console.log(`top augments: ${top(stats.augments ?? [], "apiName")}`);
const comps = await get("stats/set18/comps.json");
console.log(`comps ${comps?.comps?.length}, trendPatch ${comps?.trendPatch}`);
const history = await get("stats/set18/history.json");
console.log(`history: ${history ? Object.keys(history.patches ?? history).length : "none"} entries`);
