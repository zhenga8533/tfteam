# Game data

`npm run data` (`scripts/build-data.ts`) turns CommunityDragon's TFT export (about 24 MB per patch) into small per-set
files the site loads one at a time. Deploys start without `public/data`, so they always rebuild it. A local run skips a
patch whose client version (major and minor) hasn't changed since the last one, so after a partial set (below) or a
hotfix within a patch, use `npm run data:force` to rebuild from CommunityDragon. A set CommunityDragon doesn't export
yet is pieced together separately; see [below](#before-communitydragon-has-a-new-set).

## What it produces

- `public/data/manifest.json`: the live and PBE patches, each with its client version, its label (the TFT patch name
  from Riot's notes, e.g. 18.4b) and the sets it has, newest first.
- `public/data/{latest,pbe}/set{N}.json`: one file per mainline set, validated with Zod.

## Per set

- **Champions**: shop champions with their abilities, stats, traits, cost and team planner code. A 7-cost has its shop
  tier (5) as its cost and its listed cost kept apart. Forms that never appear in the shop (e.g. Lux (Coven)) are found
  by name and listed as champions of their own.
- **Traits**: every trait, including ones granted by augments or set mechanics, with breakpoints and styles.
- **Items**, classified into kinds:
  - components, completed items, emblems, radiants, artifacts;
  - **set items**: the set's own mechanic items (Set 18's potions). An item counts when it's drawn in the set's own
    icon folder (`icons/tft{N}/`) and is neither another kind nor tagged as a consumable.

  Duplicates (CommunityDragon often lists an item twice) are merged, keeping the richer entry, and the others become
  aliases, so match data naming either one resolves.

- **Augments** with their tiers, read from icon file names.
- **Shop odds and champion pool**, from Riot's map data, for Roll Odds.

## Set items are confirmed by match data

Some items drawn in a set's folder are rewards or tokens no one holds (Set 14's "50 Rerolls"). So after the stats are
built, each set's live game data keeps only the set items its published stats show held, and drops the rest. A new
set's mechanic items appear on their own once they're played. The PBE has no stats, so its candidates aren't
confirmed.

## Older sets

The live client keeps older sets' data, so the site can show them, but Riot stops maintaining it: art shrinks to 256 px
and data can drift. When a set is frozen (see [Match stats](match-stats.md#finished-sets)), its game data is archived
with its stats and used instead of the client's copy from then on. In the set switcher, older sets always show live
data, labelled with the patch their stats come from.

## Before CommunityDragon has a new set

CommunityDragon's export can lag a new set by weeks, while ranked games are already played on it. Until then
`npm run partial-set` (`scripts/build-partial-set.ts`, run on deploys after `npm run data`) pieces the set together
when the crawler's boards include a set newer than the game data's newest, and marks it `partial`:

- **From Riot's Data Dragon**: champion names, costs and icons; trait names and icons; item and augment names, icons
  and augment descriptions. Augment tiers come from the client's item list (icon names), the previous set, or a
  numeral in the name; some stay unknown.
- **From the boards** (`scripts/data/infer-traits.ts`): each trait's champions and breakpoints. Boards record active
  traits with their unit counts, so the members are the champions whose presence explains those counts, searched
  over whole numbers (a champion can count twice) with emblem holders discounted, and checked against boards where
  the trait isn't active. Some traits report an upgraded tier at any count, so a breakpoint is the smallest count,
  above the last breakpoint, at which its tier is the one most boards report; a tier that never is gets none. As
  those breakpoints leave tiers out, the stats find a partial set's breakpoint by unit count, not Riot's tier. Two
  cases need care:
  - A trait whose count isn't its champions (Set 19's K/DA grows with a mechanic of its own) fits few boards
    exactly. It keeps its breakpoints but gets no champions, rather than wrong ones.
  - A champion whose trait changes as it evolves (Set 19's Seraphine) keeps one id, so it looks like no trait's
    member. When the counts name no member, the champion on nearly every board with the trait active is taken.

  The step summary lists every trait with its champions, breakpoints, how many boards it explains exactly, and
  champions it's unsure of.

- **From the previous set**: items it shares by name (with descriptions, effects and recipes), and trait styles.

Missing until CommunityDragon catches up: abilities, champion stats, trait descriptions, emblem recipes, new items'
descriptions, shop odds and champion pool. The site says so in a notice on every page. Once CommunityDragon has the
set, `npm run data` writes the full file and the partial build does nothing.
