import type { Champion } from "@/lib/data/schema";

/**
 * What a champion costs in gold, as Riot lists it: its shop tier, or more for a champion sold from a lower tier's shop
 * (Set 19's 7-costs sit in the 5-cost shop). Shop odds and cost colours go by `cost`, the tier.
 */
export const listedCost = (champion: Pick<Champion, "cost" | "listedCost"> | undefined) =>
  champion ? (champion.listedCost ?? champion.cost) : 0;
