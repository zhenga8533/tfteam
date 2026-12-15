// Temporary: prints the live site's detected comps, and how much each pair's core boards overlap, to review merging.
const SITE = "https://zhenga8533.github.io/tfteam/data/";
const SET = 19;

interface Comp {
  id: string;
  name: string;
  tier?: string;
  games: number;
  avg: number;
  top4: number;
  win: number;
  play: number;
  level: number;
  carries: string[];
  variants: string[];
  signature: string;
  traits: { trait: string; minUnits: number; frequency: number }[];
  units: { apiName: string; star: number; items: string[]; frequency: number }[];
  flex: { apiName: string; frequency: number }[];
  progression: { carries: string[]; games: number; avg: number }[];
}

const game = (await (await fetch(`${SITE}latest/set${SET}.json`)).json()) as {
  champions: { apiName: string; name: string }[];
  traits: { apiName: string; name: string }[];
  items: { apiName: string; name: string }[];
};
const name = new Map([...game.champions, ...game.traits, ...game.items].map((e) => [e.apiName, e.name]));
const n = (api: string) => name.get(api) ?? api;

for (const file of ["comps.json", "ranks/master.comps.json", "ranks/emerald.comps.json"]) {
  const response = await fetch(`${SITE}stats/set${SET}/${file}`);
  if (!response.ok) {
    console.log(`\n##### ${file}: HTTP ${response.status}`);
    continue;
  }
  const { comps } = (await response.json()) as { comps: Comp[] };
  console.log(`\n##### ${file}: ${comps.length} comps`);
  for (const c of comps) {
    console.log(
      `\n[${c.tier ?? "-"}] ${c.name} (${c.id}) · ${c.games} games, avg ${c.avg.toFixed(2)}, top4 ${(c.top4 * 100).toFixed(0)}%, ` +
        `win ${(c.win * 100).toFixed(0)}%, play ${(c.play * 100).toFixed(2)}%, lvl ${c.level}`,
    );
    console.log(`  signature ${c.signature}; ${c.variants.length} variants: ${c.variants.join(" ; ")}`);
  }
}
