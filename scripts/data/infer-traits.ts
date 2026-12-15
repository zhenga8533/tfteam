/**
 * Works out a set's champion traits and trait breakpoints from match data, for a set whose game data CommunityDragon
 * doesn't publish yet. Riot's match data lists each board's units and, for every active trait, how many units count
 * towards it and which breakpoint it reached. That count is exact: each distinct champion with the trait counts once
 * (twice for one whose trait counts double), plus one per emblem holder without the trait. Augments can add more,
 * but nothing on a board counts less. Boards where the trait isn't active say just as much: there its members number
 * fewer than the first breakpoint, which is what rules out a champion that only tends to sit next to the trait.
 *
 * So each trait's members are the assignment that comes closest to every board, with predicting more units than a
 * board can have weighted far above predicting fewer: least squares gives a start, and a search over whole-number
 * memberships finishes it.
 */

/** One board, in Riot's names: its distinct units, the items its units hold, and its active traits. */
export interface InferenceBoard {
  units: string[];
  /** Items held, one entry per unit and item. */
  heldItems: { unit: string; item: string }[];
  /** `[trait, tierCurrent, numUnits]` for active traits. */
  traits: [trait: string, tier: number, count: number][];
}

export interface InferredBreakpoint {
  /** Riot's `tier_current` for this breakpoint (1 for the first). */
  tier: number;
  /** The fewest units at which this tier is the one boards report: the breakpoint, once any board sits on it. */
  minUnits: number;
  boards: number;
}

export interface InferredTrait {
  trait: string;
  /** Boards with the trait active. */
  boards: number;
  /** Champion → how many units it counts as (2 for a champion whose trait counts twice). */
  members: Map<string, number>;
  /** Share of the trait's boards whose count the members explain exactly. */
  explained: number;
  /**
   * Champions whose membership the evidence barely decides: changing it would cost less than 1% of the boards it
   * touches. Worth a look by hand.
   */
  doubtful: string[];
  breakpoints: InferredBreakpoint[];
}

/**
 * Predicting more units than a board reports contradicts the data, while predicting fewer is what an augment's extra
 * unit looks like; so over-counts cost this much more than under-counts.
 */
const OVERCOUNT_PENALTY = 10;
/** Only keeps the least-squares start solvable when two champions always appear together. */
const RIDGE = 1e-3;
const MAX_WEIGHT = 2;
/** The share of a trait's active boards a unit must be on to be taken as a member when the counts name none. */
const ALWAYS_PRESENT = 0.95;

/** A growable list of small non-negative integers. */
class IntList {
  values = new Int32Array(1024);
  length = 0;
  push(value: number) {
    if (this.length === this.values.length) {
      const grown = new Int32Array(this.values.length * 2);
      grown.set(this.values);
      this.values = grown;
    }
    this.values[this.length++] = value;
  }
}

class Dictionary {
  readonly names: string[] = [];
  private readonly indices = new Map<string, number>();
  index(name: string) {
    let index = this.indices.get(name);
    if (index === undefined) this.indices.set(name, (index = this.names.push(name) - 1));
    return index;
  }
}

/** Solves `A x = b` for a small dense system (Gaussian elimination with partial pivoting). */
export function solve(matrix: Float64Array[], vector: Float64Array): Float64Array {
  const n = vector.length;
  const a = matrix.map((row) => Float64Array.from(row));
  const b = Float64Array.from(vector);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let row = col + 1; row < n; row++) if (Math.abs(a[row]![col]!) > Math.abs(a[pivot]![col]!)) pivot = row;
    [a[col], a[pivot]] = [a[pivot]!, a[col]!];
    [b[col], b[pivot]] = [b[pivot]!, b[col]!];
    const diagonal = a[col]![col]!;
    if (Math.abs(diagonal) < 1e-12) continue;
    for (let row = col + 1; row < n; row++) {
      const factor = a[row]![col]! / diagonal;
      if (factor === 0) continue;
      for (let k = col; k < n; k++) a[row]![k]! -= factor * a[col]![k]!;
      b[row]! -= factor * b[col]!;
    }
  }
  const x = new Float64Array(n);
  for (let row = n - 1; row >= 0; row--) {
    let sum = b[row]!;
    for (let k = row + 1; k < n; k++) sum -= a[row]![k]! * x[k]!;
    const diagonal = a[row]![row]!;
    x[row] = Math.abs(diagonal) < 1e-12 ? 0 : sum / diagonal;
  }
  return x;
}

/** One trait's boards: for each, its count and where its units (and which of them hold the emblem) are stored. */
interface TraitBoards {
  boards: IntList;
  counts: IntList;
  /** Count → Riot's tier → boards. */
  tiers: Map<number, Map<number, number>>;
}

/**
 * Infers every trait's members and breakpoints. `emblemTrait` names the trait an item grants (an emblem), so emblem
 * holders aren't credited to whichever champions tend to carry them.
 */
export function inferTraits(
  input: Iterable<InferenceBoard>,
  emblemTrait: (item: string) => string | undefined,
): InferredTrait[] {
  const units = new Dictionary();
  const traits = new Dictionary();
  // Every board's distinct units, stored once: board i's are unitList[unitStart[i] .. unitStart[i + 1]).
  const unitStart = new IntList();
  const unitList = new IntList();
  // Emblem holders as (board, unit, trait), sorted by board since boards are added in order.
  const holderBoard = new IntList();
  const holderUnit = new IntList();
  const holderTrait = new IntList();
  const byTrait: TraitBoards[] = [];

  let board = 0;
  for (const entry of input) {
    unitStart.push(unitList.length);
    for (const unit of new Set(entry.units)) unitList.push(units.index(unit));
    const held = new Set<string>();
    for (const { unit, item } of entry.heldItems) {
      const trait = emblemTrait(item);
      if (!trait || held.has(`${unit}|${trait}`)) continue;
      held.add(`${unit}|${trait}`);
      holderBoard.push(board);
      holderUnit.push(units.index(unit));
      holderTrait.push(traits.index(trait));
    }
    for (const [name, tier, count] of entry.traits) {
      // A count below one is broken data; its tier would claim a breakpoint at zero units.
      if (tier < 1 || count < 1) continue;
      const trait = traits.index(name);
      const data = (byTrait[trait] ??= { boards: new IntList(), counts: new IntList(), tiers: new Map() });
      data.boards.push(board);
      data.counts.push(count);
      const atCount = data.tiers.get(count) ?? new Map<number, number>();
      atCount.set(tier, (atCount.get(tier) ?? 0) + 1);
      data.tiers.set(count, atCount);
    }
    board += 1;
  }
  unitStart.push(unitList.length);

  // Emblem holders per board, for quick lookup: board → [unit, trait] pairs.
  const holdersOf = new Map<number, [number, number][]>();
  for (let i = 0; i < holderBoard.length; i++) {
    const key = holderBoard.values[i]!;
    const list = holdersOf.get(key) ?? [];
    list.push([holderUnit.values[i]!, holderTrait.values[i]!]);
    holdersOf.set(key, list);
  }

  const boardCount = board;
  // Every unit's boards, for scoring a change to its membership against all boards, not only active ones.
  const unitBoards = new Map<number, IntList>();
  for (let b = 0; b < boardCount; b++) {
    for (let k = unitStart.values[b]!; k < unitStart.values[b + 1]!; k++) {
      const unit = unitList.values[k]!;
      let list = unitBoards.get(unit);
      if (!list) unitBoards.set(unit, (list = new IntList()));
      list.push(b);
    }
  }

  return byTrait.flatMap((data, trait) => (data ? [fitTrait(trait, data)] : []));

  function fitTrait(trait: number, data: TraitBoards): InferredTrait {
    const active = data.boards.length;
    // The count on boards where the trait is active, -1 elsewhere: there it's below the first breakpoint.
    const countOf = new Int32Array(boardCount).fill(-1);
    for (let p = 0; p < active; p++) countOf[data.boards.values[p]!] = data.counts.values[p]!;
    const firstBreakpoint = Math.min(...data.tiers.keys());
    const holders = new Map<number, Set<number>>();
    for (const [b, list] of holdersOf) {
      const units = list.filter(([, t]) => t === trait).map(([unit]) => unit);
      if (units.length) holders.set(b, new Set(units));
    }

    // Candidates: units seen on a board with the trait active. Their boards, and whether they hold its emblem there.
    const candidates: number[] = [];
    const present: number[][] = [];
    for (let p = 0; p < active; p++) {
      const b = data.boards.values[p]!;
      const row: number[] = [];
      for (let k = unitStart.values[b]!; k < unitStart.values[b + 1]!; k++) row.push(unitList.values[k]!);
      present.push(row);
    }
    const column = new Map<number, number>();
    for (const row of present)
      for (const unit of row) if (!column.has(unit)) column.set(unit, candidates.push(unit) - 1);
    const holds = (unit: number, b: number) => holders.get(b)?.has(unit) ?? false;

    // Start: least squares of the count on unit presence over active boards (emblem holders taken out first).
    const m = candidates.length;
    const xtx = Array.from({ length: m }, () => new Float64Array(m));
    const xty = new Float64Array(m);
    for (let p = 0; p < active; p++) {
      const b = data.boards.values[p]!;
      const y = data.counts.values[p]! - (holders.get(b)?.size ?? 0);
      const row = present[p]!.map((unit) => column.get(unit)!);
      for (const i of row) {
        xty[i]! += y;
        for (const j of row) xtx[i]![j]! += 1;
      }
    }
    for (let i = 0; i < m; i++) xtx[i]![i]! += RIDGE;
    const fitted = solve(xtx, xty);

    // Residual per board: on an active board, its count minus the units the assignment accounts for; elsewhere, the
    // room left below the first breakpoint. Negative means the assignment counts more units than can be there.
    const residual = new Int32Array(boardCount);
    const contribution = (w: number, held: boolean) => w - (w && held ? 1 : 0);
    const score = (b: number, r: number) => (r < 0 ? OVERCOUNT_PENALTY * r : countOf[b]! >= 0 ? -r : 0);
    const gain = (weight: Map<number, number>, unit: number, to: number) => {
      const from = weight.get(unit)!;
      const list = unitBoards.get(unit)!;
      let total = 0;
      for (let i = 0; i < list.length; i++) {
        const b = list.values[i]!;
        const held = holds(unit, b);
        const r = residual[b]!;
        total += score(b, r - (contribution(to, held) - contribution(from, held))) - score(b, r);
      }
      return total;
    };
    const apply = (unit: number, from: number, to: number) => {
      const list = unitBoards.get(unit)!;
      for (let i = 0; i < list.length; i++) {
        const b = list.values[i]!;
        const held = holds(unit, b);
        residual[b]! -= contribution(to, held) - contribution(from, held);
      }
    };
    // Refines a starting assignment one change at a time (always the change that helps most) until none helps.
    const refine = (start: Map<number, number>) => {
      const weight = new Map(candidates.map((unit) => [unit, 0]));
      for (let b = 0; b < boardCount; b++) {
        residual[b] = (countOf[b]! >= 0 ? countOf[b]! : firstBreakpoint - 1) - (holders.get(b)?.size ?? 0);
      }
      for (const [unit, w] of start) {
        apply(unit, 0, w);
        weight.set(unit, w);
      }
      for (let step = 0; step < 4 * m + 10; step++) {
        let best: { unit: number; to: number; gain: number } | null = null;
        for (const unit of candidates) {
          for (let to = 0; to <= MAX_WEIGHT; to++) {
            if (to === weight.get(unit)) continue;
            const g = gain(weight, unit, to);
            if (g > 1e-9 && (!best || g > best.gain)) best = { unit, to, gain: g };
          }
        }
        if (!best) break;
        apply(best.unit, weight.get(best.unit)!, best.to);
        weight.set(best.unit, best.to);
      }
      let total = 0;
      for (let b = 0; b < boardCount; b++) total += score(b, residual[b]!);
      return { weight, total, residual: Int32Array.from(residual) };
    };
    // The search can stall short of the best assignment, so it starts from the fit rounded at a few thresholds and
    // from nothing, then tries forcing each plausible champion's membership the other way and searching again.
    const rounded = (threshold: number) =>
      new Map(
        candidates.flatMap((unit, i) => {
          const value = fitted[i]!;
          return value >= threshold ? [[unit, Math.min(MAX_WEIGHT, Math.max(1, Math.round(value)))] as const] : [];
        }),
      );
    let chosen = [rounded(0.5), rounded(0.35), rounded(0.65), new Map<number, number>()]
      .map(refine)
      .reduce((best, next) => (next.total > best.total ? next : best));
    const plausible = candidates.filter((_, i) => Math.abs(fitted[i]!) > 0.2);
    for (let round = 0; round < 3; round++) {
      let improved = false;
      for (const unit of new Set([...plausible, ...[...chosen.weight].filter(([, w]) => w).map(([u]) => u)])) {
        const start = new Map(chosen.weight);
        start.set(unit, start.get(unit) ? 0 : 1);
        const next = refine(new Map([...start].filter(([, w]) => w)));
        if (next.total > chosen.total) {
          chosen = next;
          improved = true;
        }
      }
      if (!improved) break;
    }
    const weight = chosen.weight;
    residual.set(chosen.residual);

    const members = new Map<string, number>();
    const doubtful: string[] = [];
    for (const unit of candidates) {
      const w = weight.get(unit)!;
      if (w) members.set(units.names[unit]!, w);
      const cost = -gain(weight, unit, w ? 0 : 1);
      if (cost < 0.01 * unitBoards.get(unit)!.length && (w || cost < 5)) doubtful.push(units.names[unit]!);
    }
    let exact = 0;
    for (let p = 0; p < active; p++) if (residual[data.boards.values[p]!] === 0) exact += 1;

    // A unit whose trait changes as it evolves (Set 19's Seraphine: Indie, then Rising Star, then Superstar) keeps its
    // id, so boards where it holds another form look like it isn't a member. When nothing else explains the trait,
    // the units on nearly every board where it's active are its members.
    if (!members.size) {
      const onActive = new Map<number, number>();
      for (const row of present) for (const unit of row) onActive.set(unit, (onActive.get(unit) ?? 0) + 1);
      const always = candidates.filter((unit) => onActive.get(unit)! >= ALWAYS_PRESENT * active);
      for (const unit of always) members.set(units.names[unit]!, 1);
      if (always.length) {
        exact = present.filter(
          (row, p) => row.filter((unit) => always.includes(unit)).length === data.counts.values[p],
        ).length;
      }
    }

    // Some tiers are upgraded variants reported at any count (Set 19's True Damage can show tier 4 at 3 units), so a
    // tier's fewest units can sit far below its breakpoint. At each count most boards report the tier that count
    // reaches, so a tier's breakpoint is the fewest units, above the last breakpoint, at which it's the tier most
    // reported; a tier that never is (an upgrade) has none.
    const boardsAtTier = new Map<number, number>();
    const mostReported = new Map<number, number>();
    for (const [count, atCount] of data.tiers) {
      for (const [tier, boards] of atCount) boardsAtTier.set(tier, (boardsAtTier.get(tier) ?? 0) + boards);
      mostReported.set(count, [...atCount].reduce((most, entry) => (entry[1] > most[1] ? entry : most))[0]);
    }
    const counts = [...mostReported.keys()].sort((a, b) => a - b);
    const breakpoints: InferredBreakpoint[] = [];
    for (const tier of [...boardsAtTier.keys()].sort((a, b) => a - b)) {
      const after = breakpoints.at(-1)?.minUnits ?? 0;
      const count = counts.find((count) => count > after && mostReported.get(count) === tier);
      if (count !== undefined) breakpoints.push({ tier, minUnits: count, boards: boardsAtTier.get(tier)! });
    }
    return { trait: traits.names[trait]!, boards: active, members, explained: exact / active, doubtful, breakpoints };
  }
}
