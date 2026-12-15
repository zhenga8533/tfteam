// Temporary: prints the live Set 19 trait stats, "+" augments and comps after the review fixes.
const SITE = "https://zhenga8533.github.io/tfteam/data/";
const get = async (path: string) => {
  const response = await fetch(`${SITE}${path}`);
  return response.ok ? response.json() : null;
};
const game = await get("latest/set19.json");
const stats = await get("stats/set19.json");
console.log(`stats ${stats.patch} ${stats.rankFloor} ${stats.matches} matches, updated ${stats.updatedAt}`);
for (const trait of game.traits) {
  const lines = stats.traits.filter((line: any) => line.trait === trait.apiName);
  if (!lines.length) continue;
  console.log(
    `${trait.name}: ${trait.breakpoints.map((b: any) => b.minUnits).join("/")} | ` +
      lines.map((l: any) => `${l.minUnits}:${l.games}g ${l.avg.toFixed(2)}`).join(", "),
  );
}
for (const set of [18, 19]) {
  const data = await get(`latest/set${set}.json`);
  if (!data) continue;
  const names = new Set(data.augments.map((a: any) => a.name));
  const plus = data.augments.filter((a: any) => a.name.endsWith("+"));
  console.log(
    `set ${set}: ${data.augments.length} augments, ${plus.length} "+": ` +
      plus.map((a: any) => `${a.name}${names.has(a.name.slice(0, -1)) ? " (base ok)" : " (NO BASE)"}`).join(", "),
  );
}
for (const floor of ["", "ranks/emerald"]) {
  const file = await get(`stats/set19/${floor ? `${floor}.` : ""}comps.json`).catch(() => null);
  if (!file) {
    console.log(`comps ${floor || "default"}: none`);
    continue;
  }
  const comps = file.comps ?? [];
  console.log(
    `comps ${floor || "default"}: ${comps.length}, trendPatch ${file.trendPatch}, new ${comps.filter((c: any) => c.isNew).length}, ` +
      `trend ${comps.filter((c: any) => c.trend).length}, folded ${comps.filter((c: any) => c.folded?.length).length}`,
  );
}
