import type { Champion, Trait } from "@/lib/data/schema";
import { listedCost } from "./cost";
import { STYLE_RANK, type TraitStyle } from "./traits";

const MAX_CARRIES = 2;
const MAX_CARRY_COST = 5;
const CORE_TRAITS = 2;

/** A trait that only ever needs one unit (e.g. a champion's unique trait) says nothing about the comp. */
export const isUniqueTrait = (trait: Trait) => trait.breakpoints.every((breakpoint) => breakpoint.minUnits <= 1);

export interface CarryCandidate {
  apiName: string;
  items: number;
  /** Its listed cost (see `carryCost`). */
  cost: number;
}

/** The cost `pickCarries` ranks a champion by: what Riot lists it as costing, above its shop tier for a 7-cost. */
export const carryCost = (champion: Pick<Champion, "cost" | "listedCost"> | undefined) => listedCost(champion);

/**
 * Units holding 3 items (or 2 when nobody has 3), most expensive first, at most two. Champions listed above 5 cost
 * (Set 19's Smeech, Rakan, Sona and Baron Nashor) never count: they come late, and players hand them items on boards
 * that already have their carries, so picking them would hide those carries and split every comp they join.
 */
export function pickCarries(units: CarryCandidate[]): string[] {
  const candidates = units.filter((unit) => unit.cost <= MAX_CARRY_COST);
  const most = Math.max(0, ...candidates.map((unit) => unit.items));
  if (most < 2) return [];
  return [
    ...new Set(
      candidates
        .filter((unit) => unit.items === most)
        .sort((a, b) => b.cost - a.cost || a.apiName.localeCompare(b.apiName))
        .map((unit) => unit.apiName),
    ),
  ]
    .slice(0, MAX_CARRIES)
    .sort();
}

/**
 * Units in the order they'd be named as the board's carry: `pickCarries`' picks, then other champions that can carry,
 * then the rest, each by items held and then listed cost.
 */
export function byCarry<T extends CarryCandidate>(units: T[]): T[] {
  const carries = new Set(pickCarries(units));
  const rank = (unit: T) => [
    carries.has(unit.apiName) ? 1 : 0,
    unit.cost <= MAX_CARRY_COST ? 1 : 0,
    unit.items,
    unit.cost,
  ];
  return units.toSorted((a, b) => {
    const [ranksA, ranksB] = [rank(a), rank(b)];
    const differs = ranksA.findIndex((value, i) => value !== ranksB[i]);
    return differs === -1 ? a.apiName.localeCompare(b.apiName) : ranksB[differs]! - ranksA[differs]!;
  });
}

export interface ActiveTrait {
  apiName: string;
  style: TraitStyle;
  count: number;
}

/**
 * The two traits defining a board: highest style, then most units. Callers pass only active champion traits that aren't
 * unique (see `isUniqueTrait`).
 */
export function pickCoreTraits(traits: ActiveTrait[]): string[] {
  return [...traits]
    .sort(
      (a, b) => STYLE_RANK[b.style] - STYLE_RANK[a.style] || b.count - a.count || a.apiName.localeCompare(b.apiName),
    )
    .slice(0, CORE_TRAITS)
    .map((trait) => trait.apiName)
    .sort();
}

/** Groups boards into comps: same carries and same core traits (breakpoints aside). */
export const compSignature = (carries: string[], coreTraits: string[]) =>
  `${carries.join("+")}|${coreTraits.join("+")}`;

/** Short stable ID for a signature (FNV-1a), used in comp URLs. */
export function compId(signature: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < signature.length; i++) {
    hash ^= signature.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

/** The comp with this ID, or the one a comp with this ID has since merged into, so older links keep working. */
export function findComp<T extends { id: string; variants: string[] }>(comps: T[], id: string): T | undefined {
  return comps.find((comp) => comp.id === id) ?? comps.find((comp) => comp.variants.some((v) => compId(v) === id));
}
