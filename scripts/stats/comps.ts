import type { AutoComp, SetData } from "../../src/lib/data/schema.ts";
import {
  carryCost,
  compId,
  compSignature,
  isUniqueTrait,
  pickCarries,
  pickCoreTraits,
} from "../../src/lib/game/comp-signature.ts";
import { traitStyle } from "../../src/lib/game/traits.ts";
import type { Counter } from "../store/types.ts";
import type { ResolvedBoard } from "./boards.ts";
import {
  addCounter,
  bump,
  counterFor,
  emptyCounter,
  LOW_SAMPLE_GAMES,
  round,
  statLine,
} from "../../src/lib/game/stat-line.ts";
import { assignTiers } from "./stats.ts";

export const COMP_THRESHOLDS = {
  /** A comp needs this many games… */
  minGames: 150,
  /** …and this share of all boards, so a flood of matches doesn't let niche boards through… */
  minPlayRate: 0.002,
  /** …and at least one first place, so it has shown it can win. */
  minWins: 1,
  /** Units on at least this share of a comp's boards form its core board. */
  coreFrequency: 0.5,
  /** Units on at least this share (but below core) are listed as flex. */
  flexFrequency: 0.2,
  maxUnits: 9,
  /** A final level needs this many of a comp's games before its placement is shown. */
  minLevelGames: LOW_SAMPLE_GAMES,
  maxFlex: 6,
  /**
   * Comps whose core boards share this much (of both boards' units) are one comp: carries are whoever holds the items
   * at the end, so they shift as the game goes on, and an emblem or one extra unit can change which traits lead. Set
   * 19's Juggernaut Vayne board, with Graves or Draven as the second carry, shares about 64%.
   */
  progressionOverlap: 0.6,
} as const;

const increment = <K>(map: Map<K, number>, key: K) => map.set(key, (map.get(key) ?? 0) + 1);

const mostCommon = (map: Map<string, number>) => [...map].sort((a, b) => b[1] - a[1])[0]?.[0];

const mergeCounts = <K>(target: Map<K, number>, source: Map<K, number>) => {
  for (const [key, count] of source) target.set(key, (target.get(key) ?? 0) + count);
};

/**
 * A detected comp as the build keeps it. `folded` lists the signatures too small to be variants that count toward it,
 * so the next patch can tell a comp that shrank to one of them from a new one; it's saved with the comps, not published.
 */
export type DetectedComp = AutoComp & { folded?: string[] };

interface CompDetail {
  counter: Counter;
  units: Map<string, number>;
  stars: Map<string, number>;
  itemSets: Map<string, number>;
  instances: Map<string, number>;
  traits: Map<string, number>;
  traitBreakpoints: Map<string, number>;
  /** Placements by the player's final level. */
  byLevel: Map<number, Counter>;
  /** Boards by the round they were knocked out on (winners left out). */
  knockouts: Map<number, number>;
}

const emptyDetail = (): CompDetail => ({
  counter: emptyCounter(),
  units: new Map(),
  stars: new Map(),
  itemSets: new Map(),
  instances: new Map(),
  traits: new Map(),
  traitBreakpoints: new Map(),
  byLevel: new Map(),
  knockouts: new Map(),
});

function combineDetails(details: CompDetail[]): CompDetail {
  const combined = emptyDetail();
  for (const detail of details) {
    addCounter(combined.counter, detail.counter);
    mergeCounts(combined.units, detail.units);
    mergeCounts(combined.stars, detail.stars);
    mergeCounts(combined.itemSets, detail.itemSets);
    mergeCounts(combined.instances, detail.instances);
    mergeCounts(combined.traits, detail.traits);
    mergeCounts(combined.traitBreakpoints, detail.traitBreakpoints);
    for (const [level, counter] of detail.byLevel) addCounter(counterFor(combined.byLevel, level), counter);
    mergeCounts(combined.knockouts, detail.knockouts);
  }
  return combined;
}

/** Shared units as a share of every unit on either board. */
function overlap(a: Set<string>, b: Set<string>) {
  const shared = [...a].filter((unit) => b.has(unit)).length;
  return shared / Math.max(a.size + b.size - shared, 1);
}

/** Units on at least `coreFrequency` of the boards. */
const coreUnits = (detail: CompDetail) =>
  new Set(
    [...detail.units]
      .filter(([, count]) => count >= detail.counter[0] * COMP_THRESHOLDS.coreFrequency)
      .map(([unit]) => unit),
  );

/** A detected signature, with what decides which comp it belongs to. */
interface Candidate {
  signature: string;
  detail: CompDetail;
  carries: string;
  /** The signature's core traits. */
  coreTraits: Set<string>;
  coreUnits: Set<string>;
}

interface MergedComp {
  signature: string;
  variants: string[];
  detail: CompDetail;
  /** Boards by carries: a comp's items end up on different carries depending on how far it gets. */
  stages: Map<string, Counter>;
}

/** Median knockout round, once enough boards report it. */
function knockoutRound(detail: CompDetail): { knockoutRound?: number } {
  const rounds = [...detail.knockouts]
    .flatMap(([round, count]) => Array<number>(count).fill(round))
    .sort((a, b) => a - b);
  return rounds.length >= COMP_THRESHOLDS.minLevelGames ? { knockoutRound: rounds[Math.floor(rounds.length / 2)] } : {};
}

/**
 * Detects comps in two passes over the same boards: `count` tallies boards per signature, then
 * `add` collects details for the signatures that qualify (rare ones fold into a similar comp).
 */
export class CompDetector {
  private boards = 0;
  private readonly signatures = new Map<string, Counter>();
  private assignment: Map<string, string> | null = null;
  private readonly details = new Map<string, CompDetail>();
  private readonly data: SetData;
  private readonly costs: Map<string, number>;
  private readonly unique: Set<string>;
  private readonly championTraits: Set<string>;

  constructor(data: SetData) {
    this.data = data;
    this.costs = new Map(data.champions.map((champion) => [champion.apiName, carryCost(champion)]));
    this.unique = new Set(data.traits.filter(isUniqueTrait).map((trait) => trait.apiName));
    this.championTraits = new Set(data.traits.filter((trait) => trait.source === "champion").map((t) => t.apiName));
  }

  signature(board: ResolvedBoard): string {
    const carries = pickCarries(
      board.units.map((unit) => ({
        apiName: unit.apiName,
        items: unit.items.length,
        cost: this.costs.get(unit.apiName) ?? 0,
      })),
    );
    const core = pickCoreTraits(
      board.traits
        .filter((trait) => this.championTraits.has(trait.apiName) && !this.unique.has(trait.apiName))
        .map((trait) => ({ apiName: trait.apiName, style: traitStyle(trait.style), count: trait.count })),
    );
    return compSignature(carries, core);
  }

  /** Pass A. */
  count(board: ResolvedBoard) {
    this.boards += 1;
    const signature = this.signature(board);
    bump(counterFor(this.signatures, signature), board.placement);
  }

  /**
   * Decides which signatures are comps. Signatures with the same carries and a shared core trait are one comp, often
   * split many ways by whichever 2-unit trait ranks second, so they count toward the thresholds together: each joins
   * the most played signature with its carries that it shares a core trait with, which needs `minGames` of its own.
   * In a comp that qualifies, a signature that qualifies on its own stays a variant (see `merged`); the rest fold into
   * the most played one.
   */
  private assign(): Map<string, string> {
    const qualifies = (games: number, wins: number) =>
      games >= COMP_THRESHOLDS.minGames &&
      games >= this.boards * COMP_THRESHOLDS.minPlayRate &&
      wins >= COMP_THRESHOLDS.minWins;
    const coreTraits = (signature: string) => new Set((signature.split("|")[1] ?? "").split("+").filter(Boolean));
    // Boards with no item holder have no carry to build around, so they never form a comp.
    const withCarries = [...this.signatures]
      .filter(([signature]) => !signature.startsWith("|"))
      .sort((a, b) => b[1][0] - a[1][0]);

    const assignment = new Map<string, string>();
    for (const signatures of Map.groupBy(withCarries, ([signature]) => signature.split("|")[0]!).values()) {
      const groups: { lead: string; traits: Set<string>; members: [string, Counter][] }[] = [];
      for (const entry of signatures) {
        const traits = coreTraits(entry[0]);
        const group = groups.find((candidate) => [...traits].some((trait) => candidate.traits.has(trait)));
        if (group) group.members.push(entry);
        else groups.push({ lead: entry[0], traits, members: [entry] });
      }
      for (const { lead, members } of groups) {
        const games = members.reduce((total, [, counter]) => total + counter[0], 0);
        const wins = members.reduce((total, [, counter]) => total + counter[3], 0);
        // The most played signature still needs `minGames` of its own, so scattered boards whose items happen to end
        // on the same units (late-game summons on won boards, say) don't add up to a comp.
        if (!qualifies(games, wins) || members[0]![1][0] < COMP_THRESHOLDS.minGames) continue;
        for (const [signature, [ownGames, , , ownWins]] of members) {
          assignment.set(signature, qualifies(ownGames, ownWins) ? signature : lead);
        }
      }
    }
    return assignment;
  }

  /** Pass B. */
  add(board: ResolvedBoard) {
    this.assignment ??= this.assign();
    const target = this.assignment.get(this.signature(board));
    if (!target) return;
    let detail = this.details.get(target);
    if (!detail) this.details.set(target, (detail = emptyDetail()));
    bump(detail.counter, board.placement);
    bump(counterFor(detail.byLevel, board.level), board.placement);
    if (board.lastRound !== undefined && board.placement > 1) increment(detail.knockouts, board.lastRound);
    for (const apiName of new Set(board.units.map((unit) => unit.apiName))) increment(detail.units, apiName);
    for (const unit of board.units) {
      increment(detail.instances, unit.apiName);
      increment(detail.stars, `${unit.apiName}|${unit.star}`);
      if (unit.items.length) increment(detail.itemSets, `${unit.apiName}|${unit.items.join(",")}`);
    }
    for (const trait of board.traits) {
      increment(detail.traits, trait.apiName);
      increment(detail.traitBreakpoints, `${trait.apiName}|${trait.minUnits}`);
    }
  }

  private candidate(signature: string, detail: CompDetail): Candidate {
    const [carries = "", traits = ""] = signature.split("|");
    return {
      signature,
      detail,
      carries,
      coreTraits: new Set(traits.split("+").filter(Boolean)),
      coreUnits: coreUnits(detail),
    };
  }

  /**
   * Signatures are one comp when they share carries and a core trait (Riftbeast Ashe with Hunter or with Inferno, or
   * with a splash that ties Riftbeast's breakpoint), or most of the core board, whatever their traits and carries (the
   * same board with an emblem, or its items on an earlier carry when it went out early). Each joins the most played
   * comp it matches, so loose matches can't chain unrelated comps together.
   */
  private merged(): MergedComp[] {
    const groups: Candidate[][] = [];
    const byGames = [...this.details].sort((a, b) => b[1].counter[0] - a[1].counter[0]);
    for (const candidate of byGames.map(([signature, detail]) => this.candidate(signature, detail))) {
      const group = groups.find(
        ([lead]) =>
          (lead!.carries === candidate.carries && [...candidate.coreTraits].some((t) => lead!.coreTraits.has(t))) ||
          overlap(lead!.coreUnits, candidate.coreUnits) >= COMP_THRESHOLDS.progressionOverlap,
      );
      if (group) group.push(candidate);
      else groups.push([candidate]);
    }
    return groups.map((group) => {
      const detail = combineDetails(group.map((candidate) => candidate.detail));
      const stages = new Map<string, Counter>();
      for (const { carries, detail } of group) addCounter(counterFor(stages, carries), detail.counter);
      // Named after the carries it wins with most (the comp in its finished form), as long as they're on most of its
      // boards: a rare late carry would name the comp after a unit its board doesn't show.
      const core = coreUnits(detail);
      const byWins = [...stages].sort((a, b) => b[1][3] - a[1][3]).map(([carries]) => carries);
      const finished = byWins.find((carries) => carries.split("+").every((carry) => core.has(carry))) ?? byWins[0]!;
      const { signature } = group.find((candidate) => candidate.carries === finished)!;
      return {
        signature,
        variants: group.map((candidate) => candidate.signature).filter((variant) => variant !== signature),
        detail,
        stages,
      };
    });
  }

  results(): DetectedComp[] {
    const championName = new Map(this.data.champions.map((champion) => [champion.apiName, champion.name]));
    const traitsByApi = new Map(this.data.traits.map((trait) => [trait.apiName, trait]));
    const comps: DetectedComp[] = [];
    const secondary = new Map<string, string>();
    // Signatures folded into a qualifying one (see `assign`), by the one they joined.
    const foldedInto = new Map<string, string[]>();
    for (const [signature, target] of this.assignment ?? []) {
      if (signature !== target) foldedInto.set(target, [...(foldedInto.get(target) ?? []), signature]);
    }

    for (const { signature, variants, detail, stages } of this.merged()) {
      const games = detail.counter[0];
      const [carryPart = "", traitPart = ""] = signature.split("|");
      const carries = carryPart.split("+").filter(Boolean);
      const core = traitPart.split("+").filter(Boolean);
      const frequency = (count: number) => round(count / games, 3);
      const keysFor = (map: Map<string, number>, prefix: string) =>
        new Map(
          [...map]
            .filter(([key]) => key.startsWith(`${prefix}|`))
            .map(([key, count]) => [key.slice(prefix.length + 1), count]),
        );

      const byFrequency = [...detail.units].sort((a, b) => b[1] - a[1]);
      // The carries always make the cut; the most frequent other core units fill the rest, in frequency order.
      const isCarry = ([apiName]: [string, number]) => carries.includes(apiName);
      const kept = new Set([
        ...byFrequency.filter(isCarry),
        ...byFrequency
          .filter((entry) => !isCarry(entry) && entry[1] >= games * COMP_THRESHOLDS.coreFrequency)
          .slice(0, COMP_THRESHOLDS.maxUnits - carries.length),
      ]);
      const coreUnits = byFrequency.filter((entry) => kept.has(entry));
      const units = coreUnits.map(([apiName, count]) => {
        const sets = keysFor(detail.itemSets, apiName);
        const withItems = [...sets.values()].reduce((total, value) => total + value, 0);
        // Only list items for units that usually hold some; otherwise the most common set is noise.
        const holdsItems = carries.includes(apiName) || withItems >= (detail.instances.get(apiName) ?? 0) / 2;
        return {
          apiName,
          star: Number(mostCommon(keysFor(detail.stars, apiName)) ?? 1),
          items: holdsItems ? (mostCommon(sets)?.split(",") ?? []) : [],
          frequency: frequency(count),
        };
      });
      const flex = byFrequency
        .filter(
          ([apiName, count]) =>
            !coreUnits.some(([core]) => core === apiName) && count >= games * COMP_THRESHOLDS.flexFrequency,
        )
        .slice(0, COMP_THRESHOLDS.maxFlex)
        .map(([apiName, count]) => ({ apiName, frequency: frequency(count) }));
      const traits = [...detail.traits]
        .filter(([apiName, count]) => core.includes(apiName) || count >= games * COMP_THRESHOLDS.coreFrequency)
        .flatMap(([apiName, count]) => {
          const minUnits = Number(mostCommon(keysFor(detail.traitBreakpoints, apiName)));
          return Number.isFinite(minUnits) ? [{ trait: apiName, minUnits, frequency: frequency(count) }] : [];
        })
        .sort((a, b) => b.minUnits - a.minUnits || b.frequency - a.frequency);

      const levels = [...detail.byLevel]
        .flatMap(([level, counter]) => Array<number>(counter[0]).fill(level))
        .sort((a, b) => a - b);
      const byLevel = [...detail.byLevel]
        .filter(([, counter]) => counter[0] >= COMP_THRESHOLDS.minLevelGames)
        .sort(([a], [b]) => a - b)
        .map(([level, counter]) => ({ level, ...statLine(counter, games) }));
      // Signatures sort core traits alphabetically; the main one is the core trait at the highest breakpoint.
      const main = traits.find((entry) => core.includes(entry.trait))?.trait;
      const other = core.find((trait) => trait !== main);
      const mainTrait = traitsByApi.get(main ?? "")?.name;
      const carryNames = carries.map((carry) => championName.get(carry) ?? carry);
      const name = [mainTrait, carryNames.join(" & ") || traitsByApi.get(other ?? "")?.name].filter(Boolean).join(" ");

      const id = compId(signature);
      if (other) secondary.set(id, other);
      comps.push({
        id,
        signature,
        variants,
        folded: [signature, ...variants].flatMap((own) => foldedInto.get(own) ?? []),
        name: name || "Flex",
        carries,
        traits,
        units,
        flex,
        level: levels[Math.floor(levels.length / 2)] ?? 8,
        byLevel,
        progression:
          stages.size > 1
            ? [...stages]
                .map(([carries, counter]) => ({ carries: carries.split("+"), ...statLine(counter, games) }))
                .sort((a, b) => b.avg - a.avg)
            : [],
        ...knockoutRound(detail),
        ...statLine(detail.counter, this.boards, { places: true }),
      });
    }

    // Variants were merged above, so a shared name is rare (e.g. carries with the same name); the other core
    // trait tells them apart.
    for (const group of Map.groupBy(comps, (comp) => comp.name).values()) {
      if (group.length < 2) continue;
      for (const comp of group) {
        const label = traitsByApi.get(secondary.get(comp.id) ?? "")?.name;
        if (label) comp.name = `${comp.name} (${label})`;
      }
    }

    assignTiers(comps, COMP_THRESHOLDS.minGames);
    return comps.sort((a, b) => a.score - b.score);
  }
}
