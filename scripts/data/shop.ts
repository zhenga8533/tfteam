import type { SetData } from "../../src/lib/data/schema.ts";

/** The parts of the TFT map data (`map22.bin.json`) the shop extraction reads. */
export type RawMapData = Record<string, Record<string, unknown> | undefined>;

interface RawDropRates {
  mDropRatesByLevel?: Record<string, unknown>[];
}

interface RawTierBags {
  TierBags?: { TierBagEntries?: { ShopData?: string; Count?: number }[] }[];
}

const COSTS = 5;
const round = (value: number) => Math.round(value * 1000) / 1000;

/** Shop odds at a level are shares of one roll, so they add up to 1. */
const isOdds = (value: unknown): value is number[] =>
  Array.isArray(value) &&
  value.length === COSTS &&
  value.every((rate) => typeof rate === "number" && rate >= 0 && rate <= 1) &&
  Math.abs(value.reduce((total: number, rate: number) => total + rate, 0) - 1) < 0.01;

/**
 * A set's shop odds by level and its champion pool, from Riot's map data. Odds are stored under a hashed
 * field name, so each level entry's array of five shares adding up to 1 is taken. Null when the set has no
 * shop data (older sets), or when a level has no such array, since wrong odds are worse than none.
 */
export function buildShop(map: RawMapData, setNumber: number): SetData["shop"] | null {
  const set = map[`Maps/Shipping/Map22/Sets/TFTSet${setNumber}`] as
    { DropRateTables?: { Shop?: string }; ShopContentData?: string } | undefined;
  const odds = set?.DropRateTables?.Shop ? (map[set.DropRateTables.Shop] as RawDropRates | undefined) : undefined;
  const bags = set?.ShopContentData ? (map[set.ShopContentData] as RawTierBags | undefined) : undefined;
  if (!odds?.mDropRatesByLevel || !bags?.TierBags) return null;

  const byLevel = odds.mDropRatesByLevel.map((entry) => Object.values(entry).find(isOdds)?.map(round));
  if (byLevel.some((rates) => !rates)) {
    console.warn(`Set ${setNumber}: shop odds not found for every level; leaving the shop out`);
    return null;
  }
  const pool = bags.TierBags.slice(0, COSTS).map((bag, index) => {
    const entries = bag.TierBagEntries ?? [];
    return {
      cost: index + 1,
      champions: entries.flatMap((entry) => entry.ShopData?.split("/").at(-1) ?? []),
      copies: entries[0]?.Count ?? 0,
    };
  });
  return { odds: byLevel as number[][], pool };
}
