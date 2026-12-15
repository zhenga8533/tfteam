import { describe, expect, it } from "vitest";
import { type InferenceBoard, inferTraits } from "./infer-traits.ts";

/** A small deterministic generator, so the boards are the same on every run. */
function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1_103_515_245 + 12_345) % 2 ** 31;
    return state / 2 ** 31;
  };
}

// A toy set: four traits, one counting a champion twice, one unique, and an emblem for "Rock".
const CHAMPIONS: Record<string, Record<string, number>> = {
  Ahri: { Rock: 1, Jazz: 1 },
  Bard: { Rock: 1 },
  Caitlyn: { Rock: 1, Disco: 1 },
  Darius: { Jazz: 1 },
  Ekko: { Jazz: 1, Disco: 1 },
  Fiora: { Disco: 1 },
  Garen: { Disco: 2 },
  Hecarim: { Rock: 1 },
  Illaoi: { Maestro: 1 },
  Jinx: { Jazz: 1 },
};
const BREAKPOINTS: Record<string, number[]> = { Rock: [2, 4], Jazz: [2, 3, 4], Disco: [3, 5], Maestro: [1] };
const EMBLEMS: Record<string, string> = { RockEmblem: "Rock" };

function makeBoards(count: number): InferenceBoard[] {
  const next = random(7);
  const names = Object.keys(CHAMPIONS);
  return Array.from({ length: count }, () => {
    const units = names.filter(() => next() < 0.45);
    const heldItems = units.flatMap((unit) => (next() < 0.08 ? [{ unit, item: "RockEmblem" }] : []));
    const counts = new Map<string, number>();
    for (const unit of units) {
      for (const [trait, weight] of Object.entries(CHAMPIONS[unit]!))
        counts.set(trait, (counts.get(trait) ?? 0) + weight);
    }
    for (const { unit, item } of heldItems) {
      const trait = EMBLEMS[item]!;
      if (!CHAMPIONS[unit]![trait]) counts.set(trait, (counts.get(trait) ?? 0) + 1);
    }
    // An augment sometimes adds a unit to a trait without anything on the board showing it.
    if (counts.size && next() < 0.1) {
      const trait = [...counts.keys()][Math.floor(next() * counts.size)]!;
      counts.set(trait, counts.get(trait)! + 1);
    }
    const traits = [...counts].flatMap(([trait, n]): InferenceBoard["traits"] => {
      const tier = BREAKPOINTS[trait]!.filter((min) => n >= min).length;
      return tier ? [[trait, tier, n]] : [];
    });
    return { units, heldItems, traits };
  });
}

describe("inferTraits", () => {
  const inferred = new Map(inferTraits(makeBoards(4000), (item) => EMBLEMS[item]).map((trait) => [trait.trait, trait]));

  it("recovers each trait's champions, counting double where the trait does", () => {
    for (const trait of ["Rock", "Jazz", "Disco", "Maestro"]) {
      const expected = Object.entries(CHAMPIONS).flatMap(([unit, traits]) =>
        traits[trait] ? [[unit, traits[trait]] as const] : [],
      );
      expect(Object.fromEntries(inferred.get(trait)!.members)).toEqual(Object.fromEntries(expected));
    }
  });

  it("credits emblem holders to the emblem, not to the champions who carry it", () => {
    expect(inferred.get("Rock")!.members.has("Darius")).toBe(false);
  });

  it("finds breakpoints from the fewest units seen at each tier", () => {
    for (const [trait, mins] of Object.entries(BREAKPOINTS)) {
      expect(inferred.get(trait)!.breakpoints.map((breakpoint) => breakpoint.minUnits)).toEqual(mins);
    }
  });

  it("explains most boards' counts exactly, the rest being augments' extra units", () => {
    for (const trait of inferred.values()) expect(trait.explained).toBeGreaterThan(0.85);
  });

  it("recovers a unique trait, whose champion is on every board that has it", () => {
    expect([...inferred.get("Maestro")!.members]).toEqual([["Illaoi", 1]]);
  });

  it("ignores a trait reported active with no units", () => {
    const broken: InferenceBoard = { units: ["Darius"], heldItems: [], traits: [["Rock", 1, 0]] };
    const withBroken = inferTraits([...makeBoards(4000), broken], (item) => EMBLEMS[item]);
    expect(withBroken.find((trait) => trait.trait === "Rock")!.breakpoints[0]!.minUnits).toBe(2);
  });
});

describe("inferTraits on traits that don't count simply", () => {
  // "Duel" (Kai, Lee, Mo, Nami, Ori; 3/5) sometimes reports an upgraded tier 3 at its first breakpoint, and Sera holds
  // one of two traits, Indie or Star, depending on how far she has evolved, under the same unit id.
  const next = random(11);
  const duel = ["Kai", "Lee", "Mo", "Nami", "Ori"];
  const boards: InferenceBoard[] = Array.from({ length: 3000 }, () => {
    const units = [...duel, "Sera", "Taric", "Udyr"].filter(() => next() < 0.5);
    const traits: InferenceBoard["traits"] = [];
    const count = units.filter((unit) => duel.includes(unit)).length;
    if (count >= 3) traits.push(["Duel", count >= 5 ? 2 : next() < 0.1 ? 3 : 1, count]);
    if (units.includes("Sera")) traits.push([next() < 0.3 ? "Indie" : "Star", 1, 1]);
    return { units, heldItems: [], traits };
  });
  const inferred = new Map(inferTraits(boards, () => undefined).map((trait) => [trait.trait, trait]));

  it("keeps only breakpoints whose counts rise, leaving out upgraded tiers seen at a lower count", () => {
    expect(inferred.get("Duel")!.breakpoints.map((breakpoint) => [breakpoint.tier, breakpoint.minUnits])).toEqual([
      [1, 3],
      [2, 5],
    ]);
    expect([...inferred.get("Duel")!.members.keys()].sort()).toEqual(duel);
  });

  it("keeps a real breakpoint whose tier is also reported, upgraded, at a lower count", () => {
    // "Band" (2/4/6) reports its top tier at 3 units on some boards.
    const band = ["Ana", "Bo", "Cy", "Di", "Ed", "Fy", "Gus"];
    const rolls = random(5);
    const bandBoards: InferenceBoard[] = Array.from({ length: 3000 }, () => {
      const units = band.filter(() => rolls() < 0.55);
      const count = units.length;
      const tier = count === 3 && rolls() < 0.1 ? 3 : [2, 4, 6].filter((min) => count >= min).length;
      return { units, heldItems: [], traits: tier ? [["Band", tier, count]] : [] };
    });
    const [inferredBand] = inferTraits(bandBoards, () => undefined);
    expect(inferredBand!.breakpoints.map((breakpoint) => [breakpoint.tier, breakpoint.minUnits])).toEqual([
      [1, 2],
      [2, 4],
      [3, 6],
    ]);
  });

  it("credits an evolving unit with each trait it holds, though it's also seen holding the others", () => {
    for (const trait of ["Indie", "Star"]) {
      expect([...inferred.get(trait)!.members]).toEqual([["Sera", 1]]);
      expect(inferred.get(trait)!.explained).toBe(1);
    }
  });
});
