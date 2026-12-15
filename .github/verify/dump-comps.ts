// Temporary: prints the live site's detected comps and the 7-costs' listed costs, to check #136.
const SITE = "https://zhenga8533.github.io/tfteam/data/";
const SET = 19;

interface Comp {
  id: string;
  name: string;
  tier?: string;
  games: number;
  avg: number;
  level: number;
  carries: string[];
  variants: string[];
}

type Game = { champions: { apiName: string; name: string; cost: number; listedCost?: number }[] };
// The check is pushed while the deploy runs; wait for the new set data (with listed costs) to go live.
let game: Game;
for (let attempt = 0; ; attempt++) {
  game = (await (await fetch(`${SITE}latest/set${SET}.json`, { cache: "no-store" })).json()) as Game;
  if (game.champions.some((c) => c.listedCost) || attempt >= 70) break;
  await new Promise((resolve) => setTimeout(resolve, 30_000));
}
console.log(
  "listed above 5:",
  game.champions
    .filter((c) => c.listedCost)
    .map((c) => `${c.name} cost ${c.cost} listed ${c.listedCost}`)
    .join("; "),
);
const sevenCosts = new Set(game.champions.filter((c) => c.listedCost).map((c) => c.apiName));

for (const file of ["comps.json", "ranks/master.comps.json", "ranks/emerald.comps.json"]) {
  const response = await fetch(`${SITE}stats/set${SET}/${file}`);
  if (!response.ok) {
    console.log(`\n##### ${file}: HTTP ${response.status}`);
    continue;
  }
  const { comps } = (await response.json()) as { comps: Comp[] };
  console.log(`\n##### ${file}: ${comps.length} comps`);
  for (const c of comps) {
    const seven = [...c.carries, ...c.variants.flatMap((v) => v.split("|")[0]!.split("+"))].filter((a) =>
      sevenCosts.has(a),
    );
    console.log(
      `  [${c.tier ?? "-"}] ${c.name} · ${c.games} games, avg ${c.avg.toFixed(2)}, lvl ${c.level}, ${c.variants.length} variants` +
        (seven.length ? ` · 7-COST CARRY: ${[...new Set(seven)].join(",")}` : ""),
    );
  }
}
