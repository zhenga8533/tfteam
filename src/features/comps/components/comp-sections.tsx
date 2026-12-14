import { ChampionLink, ItemLink, TraitLink } from "@/components/game/links";
import { Section } from "@/components/layout/section";
import { TRAIT_TEXT } from "@/components/game/styles";
import type { CompUnit } from "@/content/types";
import { useGameData } from "@/lib/data/hooks";
import { componentsNeeded } from "@/lib/game/components";
import { cn } from "@/lib/utils";
import { useCompTraits } from "../use-comp-traits";

export function CompTraits({ units }: { units: CompUnit[] }) {
  const traits = useCompTraits(units);
  return (
    <ul className="space-y-1.5">
      {traits.map(({ trait, count, style }) => (
        <li key={trait.apiName}>
          <span className="flex items-center gap-2">
            <TraitLink trait={trait} style={style} count={count} className="flex-1 text-sm" iconClassName="size-7" />
            <span className={cn("text-sm font-semibold tabular-nums", TRAIT_TEXT[style])}>{count}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Carries({ units }: { units: CompUnit[] }) {
  const { championsByApi, itemsByApi } = useGameData();
  const carries = units.filter((unit) => unit.carry || (unit.items?.length ?? 0) > 0);
  return (
    <ul className="space-y-2">
      {carries.map((unit) => {
        const champion = championsByApi.get(unit.apiName);
        if (!champion) return null;
        return (
          <li key={unit.hex} className="flex items-center gap-3">
            <ChampionLink champion={champion} className="flex-1 text-sm font-medium" iconClassName="size-10" />
            <span className="flex gap-1">
              {(unit.items ?? []).map((apiName, index) => {
                const item = itemsByApi.get(apiName);
                return item ? <ItemLink key={index} item={item} label={null} iconClassName="size-8" /> : null;
              })}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** The components the comp's items are built from, most needed first: what to take from carousels and item drops. */
export function ComponentsToGrab({ units }: { units: CompUnit[] }) {
  const { championsByApi, itemsByApi } = useGameData();
  // The units "Carries & items" lists, carries first so their components win ties.
  const known = units.filter((unit) => championsByApi.has(unit.apiName));
  const ordered = [...known.filter((unit) => unit.carry), ...known.filter((unit) => !unit.carry)];
  const needs = componentsNeeded(
    ordered.flatMap((unit) => unit.items ?? []),
    itemsByApi,
  );
  if (needs.length === 0) return null;
  return (
    <Section title="Components to grab">
      <p className="mb-2 text-xs text-muted-foreground">What the items above are built from, most needed first.</p>
      <ul className="flex flex-wrap gap-2">
        {needs.map(({ component, count }) => (
          <li key={component.apiName} className="flex w-10 flex-col items-center gap-0.5">
            <ItemLink item={component} label={null} iconClassName="size-9" />
            <span className="text-[11px] text-muted-foreground tabular-nums">
              <span aria-hidden>×{count}</span>
              <span className="sr-only">{count} needed</span>
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
