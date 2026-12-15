import type { Augment, AugmentTier, Champion, Item, SetData, Trait } from "../../src/lib/data/schema.ts";
import { type ClientItem, type DataDragon, dataDragonImage } from "./ddragon.ts";
import type { InferredTrait } from "./infer-traits.ts";
import { normalizeName, parseAugmentTier, UNBOUNDED_UNITS } from "./transform.ts";

/**
 * A set CommunityDragon doesn't export yet, pieced together from what is available: Data Dragon's names, costs,
 * icons and augment text, traits and breakpoints inferred from match data, and the previous set's items and augments
 * where the new set reuses them by name. It has no abilities, champion stats, trait descriptions or shop odds.
 */
export interface PartialSetInput {
  number: number;
  dataDragon: DataDragon;
  clientItems: ClientItem[];
  /** The newest set CommunityDragon does export: its items and augments are reused, and its trait styles copied. */
  previous: SetData;
  inferred: InferredTrait[];
  /** Every unit name the boards showed, so a champion seen without an inferred trait is kept and one never seen isn't. */
  seenUnits: Iterable<string>;
}

export interface PartialSetReport {
  /** Riot names in match data that match nothing in Data Dragon. */
  unmatchedUnits: string[];
  unmatchedTraits: string[];
  /** Champions boards showed that no trait was inferred for; kept, with no traits. */
  championsWithoutTraits: string[];
  /** Data Dragon champions no board showed (not in the shop, or too rare); left out. Traits never active, likewise. */
  championsUnseen: string[];
  traitsWithoutBreakpoints: string[];
  /** Traits whose counts their champions don't explain; kept, with no champions. */
  unclearTraits: string[];
  reusedItems: number;
  newItems: number;
  /** Augments whose tier came from the previous set or a numeral in the name rather than the client's icon. */
  augmentTiersGuessed: string[];
  augmentsWithoutTier: string[];
}

/** Riot's styles by breakpoint count and position, from a set that has them: the most common one in each slot. */
function styleTable(previous: SetData) {
  const counts = new Map<string, Map<number, number>>();
  for (const trait of previous.traits) {
    trait.breakpoints.forEach((breakpoint, index) => {
      const key = `${trait.breakpoints.length}:${index}`;
      const styles = counts.get(key) ?? new Map<number, number>();
      styles.set(breakpoint.style, (styles.get(breakpoint.style) ?? 0) + 1);
      counts.set(key, styles);
    });
  }
  // Bronze, silver, gold, prismatic; a single breakpoint is a unique trait's.
  const fallback = (length: number, index: number) => (length === 1 ? 4 : [1, 3, 5, 6][Math.min(index, 3)]!);
  return (length: number, index: number) => {
    const styles = counts.get(`${length}:${index}`);
    return styles ? [...styles].sort((a, b) => b[1] - a[1])[0]![0] : fallback(length, index);
  };
}

/** The share of its boards a trait's champions must explain exactly for them to be trusted. */
const MIN_EXPLAINED = 0.8;

const ROMAN_TIER: Record<string, AugmentTier> = { I: 1, II: 2, III: 3 };

export function buildPartialSet(input: PartialSetInput): { data: SetData; report: PartialSetReport } {
  const { number, dataDragon: dd, clientItems, previous, inferred, seenUnits } = input;
  const image = (entry: { image: { full: string; group: string; icon?: string } }, file?: string) =>
    dataDragonImage(dd.version, entry.image, file);
  const report: PartialSetReport = {
    unmatchedUnits: [],
    unmatchedTraits: [],
    championsWithoutTraits: [],
    championsUnseen: [],
    traitsWithoutBreakpoints: [],
    unclearTraits: [],
    reusedItems: 0,
    newItems: 0,
    augmentTiersGuessed: [],
    augmentsWithoutTier: [],
  };

  // Match data names are Data Dragon's ids, perhaps in another case.
  const championIds = new Map(dd.champions.map((champion) => [champion.id.toLowerCase(), champion.id]));
  const traitIds = new Map(dd.traits.map((trait) => [trait.id.toLowerCase(), trait.id]));
  const seen = new Set<string>();
  for (const unit of seenUnits) {
    const championId = championIds.get(unit.toLowerCase());
    if (championId) seen.add(championId);
    else if (!report.unmatchedUnits.includes(unit)) report.unmatchedUnits.push(unit);
  }
  const traitsOf = new Map<string, Map<string, number>>();
  const breakpointsOf = new Map<string, InferredTrait["breakpoints"]>();
  for (const trait of inferred) {
    const traitId = traitIds.get(trait.trait.toLowerCase());
    if (!traitId) {
      report.unmatchedTraits.push(trait.trait);
      continue;
    }
    breakpointsOf.set(traitId, trait.breakpoints);
    // A trait whose count isn't its champions (Set 19's K/DA grows with a mechanic of its own) fits few boards; its
    // breakpoints are still the game's, but champions guessed from it would be wrong, so it gets none.
    if (trait.explained < MIN_EXPLAINED) {
      report.unclearTraits.push(traitId);
      continue;
    }
    for (const [unit, weight] of trait.members) {
      const championId = championIds.get(unit.toLowerCase());
      if (!championId) {
        if (!report.unmatchedUnits.includes(unit)) report.unmatchedUnits.push(unit);
        continue;
      }
      const traits = traitsOf.get(championId) ?? new Map<string, number>();
      traits.set(traitId, weight);
      traitsOf.set(championId, traits);
    }
  }

  // Traits: Data Dragon's, with inferred breakpoints and the previous set's styles.
  const style = styleTable(previous);
  const memberTraits = new Set([...traitsOf.values()].flatMap((traits) => [...traits.keys()]));
  const traits: Trait[] = dd.traits.flatMap((trait) => {
    const found = breakpointsOf.get(trait.id);
    if (!found?.length) {
      report.traitsWithoutBreakpoints.push(trait.id);
      return [];
    }
    return [
      {
        apiName: trait.id,
        name: trait.name,
        desc: "",
        icon: image(trait),
        breakpoints: found.map((breakpoint, index) => ({
          minUnits: breakpoint.minUnits,
          maxUnits: (found[index + 1]?.minUnits ?? UNBOUNDED_UNITS + 1) - 1,
          style: style(found.length, index),
          variables: {},
        })),
        source: memberTraits.has(trait.id) || report.unclearTraits.includes(trait.id) ? "champion" : "other",
      },
    ];
  });
  const traitNames = new Map(traits.map((trait) => [trait.apiName, trait.name]));

  // Champions sharing a name (K/DA and True Damage Akali) are told apart by the trait their id names.
  const sameName = new Map<string, number>();
  for (const champion of dd.champions) sameName.set(champion.name, (sameName.get(champion.name) ?? 0) + 1);
  const displayName = (id: string, name: string) => {
    if (sameName.get(name)! < 2) return name;
    const key = normalizeName(id);
    const trait = traits.find((trait) => key.includes(normalizeName(trait.name).replace(/s$/, "")));
    return trait ? `${name} (${trait.name})` : `${name} (${id})`;
  };
  // A champion no board showed (or one Data Dragon lists that isn't in the shop) has nothing to show; it's left out.
  const champions: Champion[] = dd.champions.flatMap((champion) => {
    const traits = traitsOf.get(champion.id) ?? new Map<string, number>();
    if (!traits.size) {
      if (!seen.has(champion.id)) {
        report.championsUnseen.push(champion.id);
        return [];
      }
      report.championsWithoutTraits.push(champion.id);
    }
    const doubled = [...traits].filter(([trait, weight]) => weight > 1 && traitNames.has(trait));
    return {
      apiName: champion.id,
      name: displayName(champion.id, champion.name),
      cost: Math.min(5, Math.max(1, champion.tier)),
      ...(champion.cost > 5 && { listedCost: champion.cost }),
      traits: [...traits.keys()].filter((trait) => traitNames.has(trait)),
      icon: image(champion, champion.image.icon ?? champion.image.full),
      splash: image(champion),
      ...(doubled.length && { traitCounts: Object.fromEntries(doubled) }),
      ability: { name: "", desc: "", icon: "", variables: {} },
    } satisfies Champion;
  });

  // Items: the previous set's where the name matches (descriptions, effects and recipes carry over), otherwise
  // classified by name. Leftovers count as set items, which the stats later trim to those boards hold.
  const previousByName = new Map(previous.items.map((item) => [normalizeName(item.name), item]));
  const traitByName = new Map(traits.map((trait) => [normalizeName(trait.name), trait]));
  const itemAliases: Record<string, string> = {};
  const items = new Map<string, Item>();
  for (const entry of dd.items) {
    const reused = previousByName.get(normalizeName(entry.name));
    if (reused && reused.kind !== "emblem" && reused.kind !== "set") {
      if (!items.has(reused.apiName)) {
        items.set(reused.apiName, reused);
        report.reusedItems += 1;
      }
      if (entry.id !== reused.apiName) itemAliases[entry.id] = reused.apiName;
      continue;
    }
    const emblemOf = entry.name.match(/^(.+) Emblem$/)?.[1];
    const trait = emblemOf ? traitByName.get(normalizeName(emblemOf)) : undefined;
    const kind: Item["kind"] = trait
      ? "emblem"
      : entry.name.startsWith("Radiant ")
        ? "radiant"
        : /artifact/i.test(entry.id)
          ? "artifact"
          : "set";
    items.set(entry.id, {
      apiName: entry.id,
      name: entry.name,
      desc: trait ? `The holder gains the <TFTKeyword>${trait.name}</TFTKeyword> trait.` : "",
      icon: image(entry),
      kind,
      composition: [],
      effects: {},
      unique: false,
      ...(trait && { trait: trait.apiName }),
    });
    report.newItems += 1;
  }
  // Match data may still name a reused item by one of its old variants.
  for (const [alias, target] of Object.entries(previous.itemAliases)) {
    if (items.has(target) && !items.has(alias)) itemAliases[alias] = target;
  }

  // Augments: Data Dragon's text and icon; the tier from the client's icon, else the previous set's, else a numeral.
  const clientIcon = new Map(clientItems.map((item) => [item.nameId, item.squareIconPath]));
  const previousAugments = new Map(previous.augments.map((augment) => [normalizeName(augment.name), augment]));
  const augments: Augment[] = dd.augments.map((augment) => {
    let tier = parseAugmentTier(clientIcon.get(augment.id) ?? null) ?? undefined;
    if (!tier) {
      tier =
        previousAugments.get(normalizeName(augment.name))?.tier ??
        ROMAN_TIER[augment.name.match(/ (I{1,3})$/)?.[1] ?? ""];
      report[tier ? "augmentTiersGuessed" : "augmentsWithoutTier"].push(augment.id);
    }
    return {
      apiName: augment.id,
      name: augment.name,
      desc: augment.description,
      icon: image(augment),
      ...(tier && { tier }),
      effects: {},
      associatedTraits: [],
    };
  });

  const byName = <T extends { name: string }>(a: T, b: T) => a.name.localeCompare(b.name);
  return {
    data: {
      number,
      name: `Set ${number}`,
      partial: true,
      champions: champions.sort(byName),
      traits: traits.sort(byName),
      items: [...items.values()].sort(byName),
      itemAliases,
      championAliases: {},
      augments: augments.sort(byName),
    },
    report,
  };
}
