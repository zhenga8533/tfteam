import { describe, expect, it } from "vitest";
import type { SetData } from "../../src/lib/data/schema.ts";
import { compId, pickCarries } from "../../src/lib/game/comp-signature.ts";
import type { ResolvedBoard } from "./boards.ts";
import { COMP_THRESHOLDS, CompDetector } from "./comps.ts";

const trait = (apiName: string, minUnits: number[], source = "champion") => ({
  apiName,
  name: apiName,
  source,
  breakpoints: minUnits.map((min, i) => ({ minUnits: min, style: [1, 3, 5][i] })),
});

const data = {
  champions: [
    { apiName: "Ahri", name: "Ahri", cost: 4 },
    { apiName: "Sett", name: "Sett", cost: 4 },
    { apiName: "Karma", name: "Karma", cost: 1 },
    { apiName: "Zyra", name: "Zyra", cost: 4 },
  ],
  traits: [trait("Blossom", [3, 5]), trait("Spellweaver", [2, 4]), trait("Brawler", [2, 4]), trait("Unique", [1])],
} as unknown as SetData;

const board = (
  placement: number,
  units: [string, string[]][],
  traits: [string, number, number][],
  level = 8,
): ResolvedBoard => ({
  placement,
  level,
  units: units.map(([apiName, items]) => ({ apiName, star: 2, items })),
  traits: traits.map(([apiName, minUnits, count]) => ({
    apiName,
    minUnits,
    style: minUnits >= 4 ? 3 : 1,
    count,
  })),
});

const ahriBlossom = (placement: number, extra: [string, string[]][] = []) =>
  board(
    placement,
    [["Ahri", ["JG", "BB", "Rab"]], ["Sett", []], ["Karma", ["BB"]], ...extra],
    [
      ["Blossom", 5, 5],
      ["Spellweaver", 2, 2],
      ["Unique", 1, 1],
    ],
  );

describe("comp signatures", () => {
  it("picks 3-item units as carries, falling back to 2 items, most expensive first", () => {
    expect(
      pickCarries([
        { apiName: "Karma", items: 3, cost: 1 },
        { apiName: "Ahri", items: 3, cost: 4 },
        { apiName: "Zyra", items: 3, cost: 4 },
      ]),
    ).toEqual(["Ahri", "Zyra"]);
    expect(pickCarries([{ apiName: "Ahri", items: 1, cost: 4 }])).toEqual([]);
  });

  it("never picks a 7-cost as a carry, even when only it holds 3 items", () => {
    expect(
      pickCarries([
        { apiName: "Smeech", items: 3, cost: 7 },
        { apiName: "Ahri", items: 3, cost: 4 },
        { apiName: "Zyra", items: 3, cost: 3 },
      ]),
    ).toEqual(["Ahri", "Zyra"]);
    expect(
      pickCarries([
        { apiName: "Smeech", items: 3, cost: 7 },
        { apiName: "Ahri", items: 2, cost: 4 },
      ]),
    ).toEqual(["Ahri"]);
    expect(pickCarries([{ apiName: "Smeech", items: 3, cost: 7 }])).toEqual([]);
  });

  it("ignores unique traits and has stable IDs", () => {
    const detector = new CompDetector(data);
    expect(detector.signature(ahriBlossom(1))).toBe("Ahri|Blossom+Spellweaver");
    expect(compId("Ahri|Blossom+Spellweaver")).toBe(compId("Ahri|Blossom+Spellweaver"));
    expect(compId("Ahri|Blossom+Spellweaver")).not.toBe(compId("Ahri|Blossom+Brawler"));
  });
});

describe("CompDetector", () => {
  const run = (boards: ResolvedBoard[]) => {
    const detector = new CompDetector(data);
    for (const entry of boards) detector.count(entry);
    for (const entry of boards) detector.add(entry);
    return detector.results();
  };
  const games = COMP_THRESHOLDS.minGames;

  it("keeps the carries in a core board that has more units than it lists", () => {
    const fillers = Array.from({ length: COMP_THRESHOLDS.maxUnits + 1 }, (_, i): [string, string[]] => [`U${i}`, []]);
    // Every unit is on every board, and the carry comes last.
    const boards = Array.from({ length: games }, (_, i) =>
      board(i === 0 ? 1 : 4, [...fillers, ["Ahri", ["JG", "BB", "Rab"]]], [["Blossom", 5, 5]], 10),
    );
    const [comp] = run(boards);
    expect(comp!.units).toHaveLength(COMP_THRESHOLDS.maxUnits);
    expect(comp!.units.map((unit) => unit.apiName)).toContain("Ahri");
  });

  it("keeps comps with enough games and at least one win, and builds their core board", () => {
    const boards = [
      ...Array.from({ length: games }, (_, i) => ahriBlossom(i === 0 ? 1 : 3, i % 3 === 0 ? [["Zyra", []]] : [])),
      // Plenty of games but never won: not a comp.
      ...Array.from({ length: games }, () =>
        board(
          5,
          [["Sett", ["A", "B", "C"]]],
          [
            ["Brawler", 2, 2],
            ["Blossom", 3, 3],
          ],
        ),
      ),
    ];
    const comps = run(boards);
    expect(comps).toHaveLength(1);
    const [comp] = comps;
    expect(comp).toMatchObject({ name: "Blossom Ahri", carries: ["Ahri"], games, level: 8 });
    expect(comp!.byLevel).toMatchObject([{ level: 8, games, play: 1 }]);
    expect(comp!.units.map((unit) => [unit.apiName, unit.items])).toEqual([
      ["Ahri", ["JG", "BB", "Rab"]],
      ["Sett", []],
      ["Karma", ["BB"]],
    ]);
    expect(comp!.flex).toEqual([{ apiName: "Zyra", frequency: 0.333 }]);
    expect(comp!.traits.map((entry) => [entry.trait, entry.minUnits])).toEqual([
      ["Blossom", 5],
      ["Spellweaver", 2],
      ["Unique", 1],
    ]);
  });

  it("reports the median knockout round of non-winning boards, once enough boards have it", () => {
    const boards = Array.from({ length: games }, (_, i) => ({
      ...ahriBlossom(i === 0 ? 1 : 3),
      // The winner's last round is the game's final round, so it's left out of knockouts.
      lastRound: i === 0 ? 40 : i % 3 ? 30 : 25,
    }));
    const [comp] = run(boards);
    expect(comp!.knockoutRound).toBe(30);
    expect(run(Array.from({ length: games }, (_, i) => ahriBlossom(i === 0 ? 1 : 3)))[0]).not.toHaveProperty(
      "knockoutRound",
    );
  });

  it("never treats boards without a carry as a comp", () => {
    const noCarry = (placement: number) => board(placement, [["Sett", ["A"]]], [["Brawler", 2, 2]]);
    expect(run(Array.from({ length: games }, (_, i) => noCarry(i === 0 ? 1 : 3)))).toEqual([]);
  });

  it("folds rare variants into a comp with the same carries and a shared core trait", () => {
    const variant = board(
      2,
      [["Ahri", ["JG", "BB", "Rab"]]],
      [
        ["Blossom", 3, 3],
        ["Brawler", 2, 2],
      ],
    );
    const comps = run([...Array.from({ length: games }, (_, i) => ahriBlossom(i === 0 ? 1 : 4)), variant]);
    expect(comps).toHaveLength(1);
    expect(comps[0]!.games).toBe(games + 1);
  });

  it("merges a board whose items end on different carries, named after the carries it wins with most", () => {
    const traits: [string, number, number][] = [
      ["Blossom", 5, 5],
      ["Spellweaver", 2, 2],
    ];
    const items = ["JG", "BB", "Rab"];
    // The same board; it goes out early with the items still on Karma, and finishes well once they're on Ahri.
    const early = (placement: number) =>
      board(
        placement,
        [
          ["Ahri", []],
          ["Sett", []],
          ["Karma", items],
          ["Zyra", []],
        ],
        traits,
      );
    const late = (placement: number) =>
      board(
        placement,
        [
          ["Ahri", items],
          ["Sett", []],
          ["Karma", []],
          ["Zyra", []],
        ],
        traits,
      );
    // Another board with the same core traits but mostly other units stays its own comp.
    const other = (placement: number) => board(placement, [["Zyra", items]], traits);
    const comps = run([
      ...Array.from({ length: games * 2 }, (_, i) => early(i === 0 ? 1 : 7)),
      ...Array.from({ length: games }, (_, i) => late(i % 2 ? 2 : 1)),
      ...Array.from({ length: games }, (_, i) => other(i === 0 ? 1 : 4)),
    ]);
    expect(comps.map((comp) => [comp.name, comp.games])).toEqual([
      ["Blossom Zyra", games],
      ["Blossom Ahri", games * 3],
    ]);
    const merged = comps[1]!;
    expect(merged).toMatchObject({ signature: "Ahri|Blossom+Spellweaver", variants: ["Karma|Blossom+Spellweaver"] });
    expect(merged.progression.map((stage) => [stage.carries, stage.games])).toEqual([
      [["Karma"], games * 2],
      [["Ahri"], games],
    ]);
    expect(comps[0]!.progression).toEqual([]);
  });

  it("merges the same board whatever its carries and leading traits", () => {
    // An emblem makes Brawler lead, and the items sit on Sett.
    const emblem = (placement: number) =>
      board(
        placement,
        [
          ["Ahri", []],
          ["Sett", ["JG", "BB", "Rab"]],
          ["Karma", ["BB"]],
        ],
        [
          ["Brawler", 4, 4],
          ["Blossom", 3, 3],
        ],
      );
    const comps = run([
      ...Array.from({ length: games * 2 }, (_, i) => ahriBlossom(i === 0 ? 1 : 3)),
      ...Array.from({ length: games }, (_, i) => emblem(i === 0 ? 1 : 5)),
    ]);
    expect(comps).toHaveLength(1);
    expect(comps[0]).toMatchObject({ name: "Blossom Ahri", games: games * 3, variants: ["Sett|Blossom+Brawler"] });
  });

  it("names a comp after carries on most of its boards, even when a rarer carry wins more", () => {
    // Zyra joins a third of the boards and takes the items; those boards all win.
    const zyraBoard = ahriBlossom(1, [["Zyra", ["JG", "BB", "Rab"]]]);
    const rareCarry = {
      ...zyraBoard,
      units: zyraBoard.units.map((unit) => (unit.apiName === "Ahri" ? { ...unit, items: [] } : unit)),
    };
    const comps = run([
      ...Array.from({ length: games * 2 }, (_, i) => ahriBlossom(i < 2 ? 1 : 4)),
      ...Array<ResolvedBoard>(games).fill(rareCarry),
    ]);
    expect(comps).toHaveLength(1);
    expect(comps[0]).toMatchObject({ name: "Blossom Ahri", carries: ["Ahri"] });
    expect(comps[0]!.units.map((unit) => unit.apiName)).not.toContain("Zyra");
  });

  it("counts a comp's signatures together toward the thresholds", () => {
    // The main split has enough games but never wins; a smaller split with wins makes the comp qualify.
    const brawler = (placement: number) =>
      board(
        placement,
        [
          ["Ahri", ["JG", "BB", "Rab"]],
          ["Sett", []],
        ],
        [
          ["Blossom", 5, 5],
          ["Brawler", 2, 2],
        ],
      );
    const comps = run([
      ...Array.from({ length: games }, () => ahriBlossom(4)),
      ...Array.from({ length: 10 }, (_, i) => brawler(i < 3 ? 1 : 5)),
    ]);
    expect(comps).toHaveLength(1);
    expect(comps[0]).toMatchObject({ signature: "Ahri|Blossom+Spellweaver", games: games + 10, variants: [] });
  });

  it("needs the most played signature of a comp to have enough games on its own", () => {
    // Many small splits add up to enough games, but none has the minimum on its own.
    const split = (trait: string) => (placement: number) =>
      board(
        placement,
        [
          ["Ahri", ["JG", "BB", "Rab"]],
          ["Sett", []],
        ],
        [
          ["Blossom", 5, 5],
          [trait, 2, 2],
        ],
      );
    const part = Math.floor(games / 2);
    const comps = run([
      ...Array.from({ length: part }, (_, i) => split("Spellweaver")(i === 0 ? 1 : 4)),
      ...Array.from({ length: part }, () => split("Brawler")(4)),
      ...Array.from({ length: part }, () => split("Unique")(4)),
    ]);
    expect(comps).toEqual([]);
  });

  it("merges the same carries when they share a core trait, even one that doesn't lead", () => {
    // Brawler leads instead of Blossom, and the board shares only Ahri, so only the shared Spellweaver joins them.
    const brawler = (placement: number) =>
      board(
        placement,
        [
          ["Ahri", ["JG", "BB", "Rab"]],
          ["Zyra", []],
        ],
        [
          ["Brawler", 4, 4],
          ["Spellweaver", 2, 2],
        ],
      );
    const comps = run([
      ...Array.from({ length: games * 2 }, (_, i) => ahriBlossom(i === 0 ? 1 : 3)),
      ...Array.from({ length: games }, (_, i) => brawler(i === 0 ? 1 : 5)),
    ]);
    expect(comps).toHaveLength(1);
    expect(comps[0]).toMatchObject({ games: games * 3, variants: ["Ahri|Brawler+Spellweaver"] });
  });

  it("keeps the same carries apart when their boards share no core trait", () => {
    const brawler = (placement: number) =>
      board(
        placement,
        [
          ["Ahri", ["JG", "BB", "Rab"]],
          ["Zyra", []],
        ],
        [["Brawler", 4, 4]],
      );
    const comps = run([
      ...Array.from({ length: games * 2 }, (_, i) => ahriBlossom(i === 0 ? 1 : 3)),
      ...Array.from({ length: games }, (_, i) => brawler(i === 0 ? 1 : 5)),
    ]);
    expect(comps.map((comp) => comp.signature)).toEqual(["Ahri|Blossom+Spellweaver", "Ahri|Brawler"]);
  });

  it("merges qualifying variants that share carries and main trait, keeping their signatures", () => {
    const brawlerVariant = (placement: number) =>
      board(
        placement,
        [
          ["Ahri", ["JG", "BB", "Rab"]],
          ["Sett", []],
        ],
        [
          ["Blossom", 5, 5],
          ["Brawler", 2, 2],
        ],
      );
    const comps = run([
      ...Array.from({ length: games * 2 }, (_, i) => ahriBlossom(i === 0 ? 1 : 3)),
      ...Array.from({ length: games }, (_, i) => brawlerVariant(i === 0 ? 1 : 5)),
    ]);
    expect(comps).toHaveLength(1);
    expect(comps[0]).toMatchObject({
      name: "Blossom Ahri",
      games: games * 3,
      signature: "Ahri|Blossom+Spellweaver",
      variants: ["Ahri|Blossom+Brawler"],
    });
  });
});
