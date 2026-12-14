import type { SetData } from "../../src/lib/data/schema.ts";
import type { BoardRow } from "../store/types.ts";
import { rankableItems, resolversFor } from "./stats.ts";

export interface ResolvedUnit {
  apiName: string;
  star: number;
  /** Rankable items only (components dropped), sorted, duplicates kept. */
  items: string[];
}

export interface ResolvedTrait {
  apiName: string;
  minUnits: number;
  /** CDragon breakpoint style code of the active breakpoint. */
  style: number;
  count: number;
}

export interface ResolvedBoard {
  placement: number;
  level: number;
  units: ResolvedUnit[];
  traits: ResolvedTrait[];
  /** Round the player was knocked out (or the final round, for the winner). */
  lastRound?: number;
  companion?: string;
}

/** Maps stored rows (Riot's names) onto the site's data: forms, item variants and trait breakpoints. */
export class BoardResolver {
  private readonly resolve: ReturnType<typeof resolversFor>;
  private readonly rankable: Set<string>;
  private readonly breakpoints: Map<string, { minUnits: number; style: number }[]>;

  constructor(data: SetData) {
    this.resolve = resolversFor(data);
    this.rankable = rankableItems(data);
    this.breakpoints = new Map(data.traits.map((trait) => [trait.apiName, trait.breakpoints]));
  }

  board(row: BoardRow): ResolvedBoard {
    const [, , , placement, level, rawUnits, rawTraits, extras] = row;
    const units = rawUnits.flatMap(([rawUnit, star, rawItems]) => {
      const apiName = this.resolve.units.resolve(rawUnit, 0);
      if (!apiName) return [];
      const items = rawItems
        .flatMap((item) => this.resolve.items.resolve(item, 0) ?? [])
        .filter((item) => this.rankable.has(item))
        .sort();
      return [{ apiName, star, items }];
    });
    const traits = rawTraits.flatMap(([rawTrait, tier, count]) => {
      const apiName = this.resolve.traits.resolve(rawTrait, 0);
      // `tier_current` counts reached breakpoints, so it is a 1-based index into them.
      const breakpoint = apiName ? this.breakpoints.get(apiName)?.[tier - 1] : undefined;
      return apiName && breakpoint ? [{ apiName, minUnits: breakpoint.minUnits, style: breakpoint.style, count }] : [];
    });
    const { lastRound, companion } = extras;
    return { placement, level, units, traits, lastRound, companion };
  }
}

/**
 * Drops boards stored more than once, as when a crawl saved its boards but not the list of matches it had seen. A
 * match counts in the first chunk that holds it, and a board within a chunk once. The first pass over every chunk
 * settles which chunk owns each match, so later passes over a few chunks keep the same boards.
 */
export function uniqueBoards() {
  const owner = new Map<string, string>();
  const dropped = new Map<string, number>();
  const filter = (chunk: { key: string }, rows: BoardRow[]) => {
    const boards = new Set<string>();
    const kept = rows.filter(([matchId, , , placement]) => {
      const first = owner.get(matchId);
      if (first === undefined) owner.set(matchId, chunk.key);
      else if (first !== chunk.key) return false;
      const board = `${matchId}:${placement}`;
      if (boards.has(board)) return false;
      boards.add(board);
      return true;
    });
    dropped.set(chunk.key, rows.length - kept.length);
    return kept;
  };
  return Object.assign(filter, {
    /** Boards dropped, counted once per chunk though chunks are read in several passes. */
    dropped: () => [...dropped.values()].reduce((total, count) => total + count, 0),
  });
}
