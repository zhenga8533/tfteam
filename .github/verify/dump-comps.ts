// Temporary: prints the live Set 19 trait breakpoints and trait stats, to compare after the trait breakpoint fix.
const SITE = "https://zhenga8533.github.io/tfteam/data/";
const game = (await (await fetch(`${SITE}latest/set19.json`)).json()) as {
  traits: { apiName: string; name: string; breakpoints: { minUnits: number }[] }[];
};
const stats = (await (await fetch(`${SITE}stats/set19.json`)).json()) as {
  patch: string;
  rankFloor: string;
  matches: number;
  traits: { trait: string; minUnits: number; games: number; avg: number }[];
};
console.log(`stats ${stats.patch} ${stats.rankFloor} ${stats.matches} matches`);
for (const trait of game.traits) {
  const lines = stats.traits.filter((line) => line.trait === trait.apiName);
  if (!lines.length) continue;
  console.log(
    `${trait.name}: ${trait.breakpoints.map((b) => b.minUnits).join("/")} | ` +
      lines.map((l) => `${l.minUnits}:${l.games}g ${l.avg.toFixed(2)}`).join(", "),
  );
}
