import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import type { Manifest, SetData } from "@/lib/data/schema";
import { BOARD_SIZE, MAX_ITEMS } from "@/lib/game/board";
import { GUIDE_SETS, loadComps } from ".";
import { ALL_TIER_LISTS } from "./tierlists";
import type { CompUnit, TierList, TierRows } from "./types";

// Content is validated against live-patch data, which is what the deployed site shows by default.
const DATA_DIR = join(import.meta.dirname, "..", "..", "public", "data", "latest");

const MANIFEST = join(DATA_DIR, "..", "manifest.json");
if (!existsSync(MANIFEST)) throw new Error(`Missing ${MANIFEST}. Run \`npm run data\` first.`);
/**
 * The sets the site has game data for. Guides for a set that drops out of the game data can't be checked (or shown),
 * so their tests are skipped rather than failing every build.
 */
const GENERATED = new Set((JSON.parse(readFileSync(MANIFEST, "utf8")) as Manifest).patches.latest.sets);

function loadSet(set: number): SetData {
  const file = join(DATA_DIR, `set${set}.json`);
  if (!existsSync(file)) throw new Error(`Missing ${file}, though the manifest lists set ${set}.`);
  return JSON.parse(readFileSync(file, "utf8")) as SetData;
}

function unitProblems(units: CompUnit[], data: SetData): string[] {
  const champions = new Set(data.champions.map((champion) => champion.apiName));
  const items = new Set(data.items.map((item) => item.apiName));
  const hexes = new Set<number>();
  return units.flatMap((unit) => {
    const problems: string[] = [];
    if (!champions.has(unit.apiName)) problems.push(`unknown champion ${unit.apiName}`);
    if (!Number.isInteger(unit.hex) || unit.hex < 0 || unit.hex >= BOARD_SIZE) problems.push(`invalid hex ${unit.hex}`);
    if (hexes.has(unit.hex)) problems.push(`hex ${unit.hex} used twice`);
    hexes.add(unit.hex);
    if ((unit.items?.length ?? 0) > MAX_ITEMS) problems.push(`${unit.apiName} has more than ${MAX_ITEMS} items`);
    for (const item of unit.items ?? []) if (!items.has(item)) problems.push(`unknown item ${item}`);
    for (const alternative of unit.alternatives ?? []) {
      if (!champions.has(alternative)) problems.push(`unknown alternative ${alternative}`);
    }
    return problems;
  });
}

// Each guide with the set of the folder it's in.
const COMPS_BY_FOLDER = (
  await Promise.all(GUIDE_SETS.map(async (folder) => (await loadComps(folder)).map((comp) => ({ folder, comp }))))
).flat();
const ALL_COMPS = COMPS_BY_FOLDER.map(({ comp }) => comp);
const TIER_LIST_FILES = Object.entries(
  import.meta.glob<TierList>("./tierlists/*.ts", { eager: true, import: "default" }),
).map(([path, list]) => ({ file: path.split("/").at(-1)!, list }));
const DATE = /^\d{4}-\d{2}-\d{2}$/;

describe("comps", () => {
  it("have unique slugs", () => {
    const slugs = ALL_COMPS.map((comp) => comp.slug);
    expect(slugs.filter((slug, index) => slugs.indexOf(slug) !== index)).toEqual([]);
  });

  it("sit in their set's folder", () => {
    // A guide loads with its folder's chunk, so one filed under another set would never be found.
    const misplaced = COMPS_BY_FOLDER.filter(({ folder, comp }) => comp.set !== folder);
    expect(misplaced.map(({ folder, comp }) => `${comp.slug} in comps/set${folder}`)).toEqual([]);
  });

  for (const comp of ALL_COMPS.filter((comp) => !GENERATED.has(comp.set))) {
    it.skip(`${comp.slug} references valid game data (no game data for set ${comp.set})`, () => {});
  }

  const checked = ALL_COMPS.filter((comp) => GENERATED.has(comp.set));
  it.each(checked.map((comp) => [comp.slug, comp] as const))("%s references valid game data", (_, comp) => {
    const data = loadSet(comp.set);
    const augments = new Set(data.augments.map((augment) => augment.apiName));
    const problems = [
      ...unitProblems(comp.board, data),
      ...unitProblems(comp.early ?? [], data).map((problem) => `early: ${problem}`),
      ...(comp.augments ?? [])
        .filter((augment) => !augments.has(augment))
        .map((augment) => `unknown augment ${augment}`),
    ];
    if (!DATE.test(comp.updatedAt)) problems.push(`updatedAt must be YYYY-MM-DD`);
    // Pages find a guide's set, and so its chunk, from the slug.
    if (!comp.slug.startsWith(`set${comp.set}-`)) problems.push(`slug must start with set${comp.set}-`);
    expect(problems).toEqual([]);
  });
});

describe("tier lists", () => {
  it.each(TIER_LIST_FILES.map(({ file, list }) => [file, list] as const))("%s is well formed", (file, list) => {
    const problems: string[] = [];
    if (file !== `set${list.set}.ts`) problems.push(`set ${list.set} belongs in set${list.set}.ts`);
    if (!DATE.test(list.updatedAt)) problems.push("updatedAt must be YYYY-MM-DD");
    // An entry in two tiers of one list shows wherever the site happens to look first.
    const sections: [string, TierRows | undefined][] = [
      ["champions", list.champions],
      ["items", list.items],
      ["traits", list.traits],
      ["augments", list.augments],
      ...Object.entries(list.fallback ?? {}).map(([kind, rows]): [string, TierRows] => [`fallback ${kind}`, rows]),
    ];
    for (const [name, rows] of sections) {
      const entries = Object.values(rows ?? {}).flat();
      const repeated = entries.filter((entry, index) => entries.indexOf(entry) !== index);
      if (repeated.length) problems.push(`${name} lists ${[...new Set(repeated)].join(", ")} more than once`);
    }
    expect(problems).toEqual([]);
  });

  for (const list of ALL_TIER_LISTS.filter((list) => !GENERATED.has(list.set))) {
    it.skip(`set ${list.set} references valid game data (no game data for the set)`, () => {});
  }

  const checked = ALL_TIER_LISTS.filter((list) => GENERATED.has(list.set));
  it.each(checked.map((list) => [list.set, list] as const))("set %s references valid game data", (_, list) => {
    const data = loadSet(list.set);
    const known = (names: string[]) => new Set(names);
    const champions = known(data.champions.map((champion) => champion.apiName));
    const items = known(data.items.map((item) => item.apiName));
    const traits = known(
      data.traits.flatMap((trait) => trait.breakpoints.map((breakpoint) => `${trait.apiName}:${breakpoint.minUnits}`)),
    );
    const augments = known(data.augments.map((augment) => augment.apiName));
    const unknown = (rows: TierRows | undefined, valid: Set<string>) =>
      Object.values(rows ?? {}).flatMap((row) => row.filter((entry) => !valid.has(entry)));
    const problems = [
      ...[list, list.fallback ?? {}].flatMap((rows) => [
        ...unknown(rows.champions, champions),
        ...unknown(rows.items, items),
        ...unknown(rows.traits, traits),
      ]),
      ...unknown(list.augments, augments),
    ].map((entry) => `unknown ${entry}`);
    expect(problems).toEqual([]);
  });
});
