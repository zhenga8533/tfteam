import { z } from "zod";
import { type Tier, type TierList, type TierRows, TIERS } from "@/content/types";
import { fromBase64Url, toBase64Url } from "@/lib/base64url";

export const MAKER_KINDS = ["champions", "items", "traits", "augments"] as const;
export type MakerKind = (typeof MAKER_KINDS)[number];

export const isMakerKind = (value: unknown): value is MakerKind => MAKER_KINDS.includes(value as MakerKind);

/** Where an entry sits: a tier, or null for the unranked pool. */
export type Slot = Tier | null;

export const tierOf = (rows: TierRows, key: string): Slot => TIERS.find((tier) => rows[tier]?.includes(key)) ?? null;

const sameRows = (a: TierRows, b: TierRows) => TIERS.every((tier) => (a[tier] ?? []).join() === (b[tier] ?? []).join());

/** `rows` without entries `known` doesn't have, e.g. ones a patch removed since a draft was saved. */
export function knownRows(rows: TierRows, known: { has: (key: string) => boolean }): TierRows {
  const kept: TierRows = {};
  for (const tier of TIERS) {
    const entries = (rows[tier] ?? []).filter((key) => known.has(key));
    if (entries.length) kept[tier] = entries;
  }
  return kept;
}

/** Moves `key` into `tier` (null: back to the pool), before `before` when it's in that tier, else at the end. */
export function moveEntry(rows: TierRows, key: string, tier: Slot, before?: string): TierRows {
  const next: TierRows = {};
  for (const current of TIERS) {
    const kept = (rows[current] ?? []).filter((entry) => entry !== key);
    if (current === tier) {
      const at = before ? kept.indexOf(before) : -1;
      kept.splice(at === -1 ? kept.length : at, 0, key);
    }
    if (kept.length) next[current] = kept;
  }
  return next;
}

/**
 * The overrides that turn the stats' tiers into `rows`, order included. The site lists a tier's overrides first, then
 * the rest of its stats entries in stats order (see `mergeTiers`), so each tier's overrides are the shortest start of
 * its row after which the row follows stats order: every entry placed away from its stats tier, and any placed out
 * of stats order. `statTiers` is in stats order. Entries the stats rank but `rows` leaves unranked can't be expressed
 * (overrides only move entries), so they're returned separately.
 */
export function overridesFor(rows: TierRows, statTiers: Map<string, Tier | undefined>) {
  const overrides: TierRows = {};
  for (const tier of TIERS) {
    const row = rows[tier] ?? [];
    const inRow = new Set(row);
    const statsOrder = [...statTiers].flatMap(([key, statTier]) => (statTier === tier && inRow.has(key) ? [key] : []));
    const pinned = (count: number) => {
      const first = new Set(row.slice(0, count));
      const rest = statsOrder.filter((key) => !first.has(key));
      return rest.length === row.length - count && rest.every((key, i) => key === row[count + i]);
    };
    let count = 0;
    while (!pinned(count)) count += 1;
    if (count) overrides[tier] = row.slice(0, count);
  }
  const unranked = [...statTiers].flatMap(([key, tier]) => (tier && !tierOf(rows, key) ? [key] : []));
  return { overrides, unranked };
}

/** How a stats-based list is saved: as overrides on top of the stats, or as the list shown without stats. */
export type ExportMode = "overrides" | "fallback";

interface ExportOptions {
  /** The set's tier list file as it is now, if there is one. */
  existing: TierList | undefined;
  set: number;
  kind: MakerKind;
  rows: TierRows;
  mode: ExportMode;
  /** Stats tiers, for working out overrides; null when the list isn't stats-based. */
  statTiers: Map<string, Tier | undefined> | null;
  today: string;
}

/**
 * The set's tier list file with one section replaced by `rows`: the augment list, a fallback list, or the minimal
 * overrides that reproduce `rows` on top of the stats. Every other section is kept as it was.
 */
export function exportTierList({ existing, set, kind, rows, mode, statTiers, today }: ExportOptions) {
  const list: TierList = { ...(existing ?? { set, augments: {} }), updatedAt: today };
  if (kind === "augments") {
    // A rearranged augment list is no longer the credited source's.
    const augmentsSource = sameRows(rows, list.augments) ? list.augmentsSource : undefined;
    return { list: { ...list, augments: rows, augmentsSource }, unranked: [] };
  }
  if (mode === "fallback" || !statTiers) {
    return { list: { ...list, fallback: { ...list.fallback, [kind]: rows } }, unranked: [] };
  }
  const { overrides, unranked } = overridesFor(rows, statTiers);
  return { list: { ...list, [kind]: overrides }, unranked };
}

// Links come from anywhere, so their shape is checked rather than trusted.
const sharedTierListSchema = z.object({
  v: z.literal(1),
  set: z.number().int().positive(),
  kind: z.enum(MAKER_KINDS),
  rows: z.partialRecord(z.enum(TIERS), z.array(z.unknown())),
});
type SharedTierList = z.infer<typeof sharedTierListSchema>;

/** A URL-safe code for a tier list, for `/tools/tier-list?list=…` links. */
export const encodeTierListCode = (set: number, kind: MakerKind, rows: TierRows) =>
  toBase64Url(JSON.stringify({ v: 1, set, kind, rows } satisfies SharedTierList));

export type TierListDecodeResult =
  { ok: true; set: number; kind: MakerKind; rows: TierRows } | { ok: false; error: string };

/** Reads a tier list code; entries not in `known` (e.g. removed by a patch) are dropped, and so are repeats. */
export function decodeTierListCode(code: string, known: (key: string) => boolean): TierListDecodeResult {
  const broken = { ok: false, error: "That tier list link is incomplete or broken." } as const;
  let json: unknown;
  try {
    json = JSON.parse(fromBase64Url(code));
  } catch {
    return broken;
  }
  const shared = sharedTierListSchema.safeParse(json);
  if (!shared.success) return broken;
  const rows: TierRows = {};
  // An entry sits in one tier: the first that lists it.
  const placed = new Set<string>();
  for (const tier of TIERS) {
    const kept: string[] = [];
    for (const key of shared.data.rows[tier] ?? []) {
      if (typeof key !== "string" || placed.has(key) || !known(key)) continue;
      placed.add(key);
      kept.push(key);
    }
    if (kept.length) rows[tier] = kept;
  }
  return { ok: true, set: shared.data.set, kind: shared.data.kind, rows };
}
