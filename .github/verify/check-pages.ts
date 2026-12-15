// Temporary: opens a frozen set's pages on the live site and checks that they load its final stats.
import { chromium, type Page } from "@playwright/test";

const SITE = "https://zhenga8533.github.io/tfteam/";
const SET = 18;
const problems: string[] = [];

const stats = (await (await fetch(`${SITE}data/stats/set${SET}.json`)).json()) as {
  units: Record<string, { games: number }>;
  items: Record<string, { games: number }>;
  traits: { trait: string; games: number }[];
};
const comps = (await (await fetch(`${SITE}data/stats/set${SET}/comps.json`)).json()) as { comps: { id: string }[] };
const top = (lines: Record<string, { games: number }>) =>
  Object.entries(lines).sort((a, b) => b[1].games - a[1].games)[0]![0];
const trait = [...stats.traits].sort((a, b) => b.games - a.games)[0]!.trait;

const PAGES: [string, string, boolean][] = [
  ["comp tier list", "tierlist/comps", true],
  ["champion tier list", "tierlist/champions", true],
  ["item tier list", "tierlist/items", true],
  ["trait tier list", "tierlist/traits", true],
  ["champion page", `champions/${top(stats.units)}`, true],
  ["item page", `items/${top(stats.items)}`, true],
  ["trait page", `traits/${trait}`, true],
  ["detected comp page", `comps/auto/${comps.comps[0]!.id}`, true],
  ["explorer", "explorer", false],
];

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
await context.addInitScript((value) => {
  localStorage.setItem("tfteam-settings", JSON.stringify({ state: { set: value }, version: 1 }));
}, SET);

async function open(page: Page, name: string, path: string, finalStats: boolean) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  const failed: string[] = [];
  page.on("response", (response) => response.status() >= 400 && failed.push(`${response.status()} ${response.url()}`));
  await page.goto(SITE + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const text = await page.locator("main").innerText();
  const heading = (
    await page
      .locator("h1")
      .first()
      .innerText()
      .catch(() => "")
  ).trim();
  const final = text.includes(`Final stats for Set ${SET}`);
  const switcher = (
    await page
      .getByRole("button", { name: /Set \d+/ })
      .first()
      .innerText()
      .catch(() => "")
  ).replace(/\s+/g, " ");
  console.log(`${name} (/${path}): h1 "${heading}", switcher "${switcher}", final-stats text ${final}`);
  if (finalStats && !final) problems.push(`${name}: no "Final stats for Set ${SET}"`);
  if (/not found|no stats|couldn't load/i.test(text))
    problems.push(`${name}: page says ${text.match(/[^\n]*(not found|no stats|couldn't load)[^\n]*/i)?.[0]}`);
  if (errors.length) problems.push(`${name}: console errors: ${errors.slice(0, 3).join(" | ")}`);
  if (failed.length) problems.push(`${name}: failed requests: ${failed.slice(0, 3).join(" | ")}`);
  return text;
}

for (const [name, path, finalStats] of PAGES) {
  const page = await context.newPage();
  const text = await open(page, name, path, finalStats);
  if (name === "explorer") {
    // The Explorer loads boards from the archive; its summary names how many boards match.
    await page.waitForTimeout(5000);
    const after = await page.locator("main").innerText();
    // The summary lists "Boards" over the count of matching boards.
    const boards = after.match(/Boards\s+([\d.,]+\s*[kKmM]?)/)?.[1];
    console.log(`  explorer boards: ${boards ?? after.slice(0, 300).replace(/\n/g, " / ")}`);
    if (!boards) problems.push("explorer: no board count shown");
  } else if (name === "comp tier list") {
    console.log(`  first lines: ${text.split("\n").slice(0, 12).join(" / ")}`);
  }
  await page.close();
}

await browser.close();
console.log(`\n${problems.length} problem(s)`);
for (const p of problems) console.log(`  PROBLEM: ${p}`);
process.exit(problems.length ? 1 : 0);
