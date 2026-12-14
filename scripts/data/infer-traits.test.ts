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
});
