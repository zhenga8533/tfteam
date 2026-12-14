import { createFileRoute, Link } from "@tanstack/react-router";
import { type KeyboardEvent, useMemo, useState } from "react";
import { ItemCard } from "@/components/game/cards";
import { type ItemFilters, itemKindsIn, parseItemFilters } from "@/components/game/filter-params";
import { ItemKindFilter } from "@/components/game/filters";
import { ChampionIcon, ItemIcon } from "@/components/game/icons";
import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { SortFilter } from "@/features/stats/components/stat-sort";
import { StatsMeta } from "@/features/stats/components/stats-meta";
import { DATABASE_SORTS, type DatabaseSort, orderEntries } from "@/features/stats/sort";
import { SearchInput } from "@/components/layout/search-input";
import { Card, CardContent } from "@/components/ui/card";
import { AvgPlacement, StatSummary } from "@/features/stats/components/stat-summary";
import { bestHolders } from "@/features/stats/builds";
import { useGameData, useStats } from "@/lib/data/hooks";
import type { Item } from "@/lib/data/schema";
import { useUpdateSearch } from "@/lib/use-update-search";
import { matches, oneOf } from "@/lib/search";
import { cn } from "@/lib/utils";

interface ItemSearch extends ItemFilters {
  sort?: DatabaseSort;
}

export const Route = createFileRoute("/items")({
  head: () => ({ meta: [{ title: "Items · TFTeam" }] }),
  validateSearch: (search: Record<string, unknown>): ItemSearch => ({
    ...parseItemFilters(search),
    sort: oneOf(DATABASE_SORTS, search.sort),
  }),
  component: ItemsPage,
});

const recipeKey = (a: string, b: string) => [a, b].sort().join("|");

const TOP_HOLDERS = 6;

/** The champions that place best holding `item`, from each champion's best-items list. */
function TopHolders({ item }: { item: Item }) {
  const { championsByApi } = useGameData();
  const stats = useStats();
  const holders = bestHolders(item.apiName, stats?.bestItems ?? {}, championsByApi, TOP_HOLDERS);
  if (holders.length === 0) return null;

  return (
    <div className="space-y-2 border-t pt-3">
      <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Best on</p>
      <ul className="flex flex-wrap gap-2">
        {holders.map(({ champion, line }) => (
          <li key={champion.apiName} className="flex w-12 flex-col items-center gap-0.5">
            <ChampionIcon champion={champion} className="size-10" />
            <AvgPlacement line={line} className="text-xs" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ItemDetails({ item }: { item: Item }) {
  const { itemsByApi } = useGameData();
  const stats = useStats();
  const line = stats?.items[item.apiName];
  const parts = item.composition.flatMap((apiName) => itemsByApi.get(apiName) ?? []);
  return (
    <div className="space-y-3">
      {parts.length === 2 && (
        <p className="flex items-center gap-2 text-muted-foreground" aria-label="Recipe">
          <ItemIcon item={parts[0]!} className="size-10" />+
          <ItemIcon item={parts[1]!} className="size-10" />=
          <ItemIcon item={item} className="size-12 ring-2 ring-primary" />
        </p>
      )}
      <ItemCard item={item} />
      {line && <StatSummary line={line} className="border-t pt-3" play="of games" />}
      <TopHolders item={item} />
    </div>
  );
}

/**
 * Component × component grid; the panel beside it details whichever item is hovered or focused.
 * Hovering a component highlights everything it builds; hovering a recipe highlights its components.
 */
function CraftingTable() {
  const { items, itemsByApi } = useGameData();
  const components = items.filter((item) => item.kind === "component");
  const byRecipe = new Map(
    items
      .filter((item) => item.composition.length === 2)
      .map((item) => [recipeKey(item.composition[0]!, item.composition[1]!), item]),
  );
  const [active, setActive] = useState<string | null>(null);
  // The table is one tab stop; arrow keys move within it (a roving tabindex), so the item list below isn't 100 tabs away.
  const [focusAt, setFocusAt] = useState<[row: number, column: number]>([0, 1]);
  const shown = (active && itemsByApi.get(active)) ?? byRecipe.values().next().value;

  if (components.length === 0 || !shown) return null;

  // Row and column 0 hold the components; the cell at [0, 0] is empty.
  const itemAt = (row: number, column: number): Item | undefined => {
    if (row === 0) return components[column - 1];
    if (column === 0) return components[row - 1];
    const [a, b] = [components[row - 1], components[column - 1]];
    return a && b ? byRecipe.get(recipeKey(a.apiName, b.apiName)) : undefined;
  };
  const moves: Record<string, [number, number]> = {
    ArrowUp: [-1, 0],
    ArrowDown: [1, 0],
    ArrowLeft: [0, -1],
    ArrowRight: [0, 1],
  };
  const onKeyDown = (event: KeyboardEvent<HTMLTableElement>) => {
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    let [row, column] = focusAt;
    // Step past empty cells to the next item in that direction, if any.
    for (;;) {
      row += move[0];
      column += move[1];
      if (row < 0 || column < 0 || row > components.length || column > components.length) return;
      if (itemAt(row, column)) break;
    }
    setFocusAt([row, column]);
    event.currentTarget.querySelector<HTMLElement>(`[data-cell="${row}:${column}"]`)?.focus();
  };

  const hoveredComponent = active && shown.kind === "component" ? shown.apiName : null;
  const highlighted = (item: Item) =>
    item.apiName === active ||
    (item.kind === "component" && shown.composition.includes(item.apiName) && active !== null);
  const dimmed = (item: Item) => hoveredComponent !== null && !item.composition.includes(hoveredComponent);

  const cell = (item: Item, row: number, column: number) => (
    <Link
      to="/items/$apiName"
      params={{ apiName: item.apiName }}
      onMouseEnter={() => setActive(item.apiName)}
      onFocus={() => {
        setActive(item.apiName);
        setFocusAt([row, column]);
      }}
      data-cell={`${row}:${column}`}
      tabIndex={focusAt[0] === row && focusAt[1] === column ? 0 : -1}
      aria-label={item.name}
      className={cn(
        "block rounded-sm transition-opacity outline-none focus-visible:ring-2 focus-visible:ring-ring",
        highlighted(item) && "ring-2 ring-primary",
        item.kind !== "component" && dimmed(item) && "opacity-30",
      )}
    >
      <ItemIcon item={item} className="size-8 sm:size-10" />
    </Link>
  );

  return (
    <section className="mb-8">
      <h2 className="mb-3 font-display text-lg font-semibold">Crafting table</h2>
      <div className="flex flex-col gap-4 rounded-xl border bg-card p-3 lg:flex-row lg:items-start">
        <div className="overflow-x-auto">
          <table
            className="border-separate border-spacing-1"
            aria-label="Crafting table: use the arrow keys to move between items"
            onKeyDown={onKeyDown}
          >
            <thead>
              <tr>
                <th />
                {components.map((component, i) => (
                  <th key={component.apiName} scope="col">
                    {cell(component, 0, i + 1)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {components.map((row, r) => (
                <tr key={row.apiName}>
                  <th scope="row">{cell(row, r + 1, 0)}</th>
                  {components.map((column, c) => {
                    const item = itemAt(r + 1, c + 1);
                    return (
                      <td key={column.apiName} className="rounded-sm bg-muted/40 p-0.5">
                        {item && cell(item, r + 1, c + 1)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <aside className="min-w-0 flex-1 rounded-lg border bg-background/40 p-4 lg:sticky lg:top-20">
          <ItemDetails item={shown} />
        </aside>
      </div>
    </section>
  );
}

function ItemsPage() {
  const { items } = useGameData();
  const stats = useStats();
  const search = Route.useSearch();
  // A search looks in every category unless one is picked; browsing starts on completed items.
  const kind = search.kind ?? (search.q ? undefined : "completed");
  const kinds = itemKindsIn(items);
  const filtered = useMemo(() => {
    const shown = items.filter((item) => (!kind || item.kind === kind) && matches(item.name, search.q));
    return search.sort && stats?.status === "ready"
      ? orderEntries(shown, (item) => stats.items[item.apiName], search.sort)
      : shown;
  }, [items, kind, search.q, search.sort, stats]);

  const update = useUpdateSearch<ItemSearch>();

  return (
    <>
      <PageHeader title="Items" description="Recipes and effects for completed items, emblems, artifacts and more." />
      {stats && <StatsMeta stats={stats} />}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <SearchInput
          value={search.q ?? ""}
          onChange={(q) => update({ q: q || undefined })}
          placeholder="Search items"
        />
        <ItemKindFilter kinds={kinds} value={kind} onChange={(next) => update({ kind: next })} allowNone={!!search.q} />
        {stats?.status === "ready" && (
          <SortFilter
            defaultLabel="By name"
            sorts={DATABASE_SORTS}
            value={search.sort}
            onChange={(sort) => update({ sort })}
          />
        )}
      </div>

      {kind === "completed" && !search.q && <CraftingTable />}

      {filtered.length === 0 ? (
        <EmptyState>No items match these filters.</EmptyState>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <Link
              key={item.apiName}
              to="/items/$apiName"
              params={{ apiName: item.apiName }}
              className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Card className="h-full py-4 transition-colors hover:border-primary/50">
                <CardContent className="px-4">
                  <ItemCard item={item} />
                  {stats?.items[item.apiName] && (
                    <StatSummary line={stats.items[item.apiName]!} className="mt-3 border-t pt-3" play="of games" />
                  )}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
