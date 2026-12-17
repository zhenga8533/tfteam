# Content

Comp guides and tier lists are typed TypeScript modules. They're picked up automatically, with no registry to update.

```
comps/set{N}/{slug}.ts   one comp per file (default export, `satisfies Comp`)
tierlists/set{N}.ts      tier overrides and the augment tier list for a set (`satisfies TierList`)
```

A set's guides load together, as one chunk, when a page needs them; a guide's slug must start with `set{N}-`.

## Tier lists

Champion, item and trait tiers are generated from match stats (see [Match stats](../../docs/match-stats.md)). The rows in
`tierlists/set{N}.ts` override individual tiers. A listed entry moves to that tier, and everything else keeps its
generated tier. Overridden entries carry a pin on the tier list, so visitors can tell them from stats-based tiers:

```ts
champions: { S: ["DA_18_Ahri"] },
items: { A: ["TFT_Item_BlueBuff"], X: ["TFT_Item_ThiefsGloves"] },
traits: { S: ["DA_18_Blossom:5"] }, // trait apiName and breakpoint (minimum units)
```

`fallback` holds whole hand-written champion, item or trait tier lists for when there are no match stats (before
crawling starts, or on PBE). Once stats exist it's ignored, so a stopgap list can't keep overriding real data:

```ts
fallback: { items: { S: ["TFT_Item_JeweledGauntlet"], A: ["TFT_Item_BlueBuff"] } },
```

Augments aren't in Riot's match data, so `augments` is always the complete, hand-written augment tier list.

The easiest way to edit any of these is **Tools → Tier List Maker**: arrange the list by dragging, then **Export to
site**. For a stats-based list it writes only the overrides needed (entries placed away from their stats tier), or
the whole list as the fallback, keeping the file's other sections. Copy or download it over `tierlists/set{N}.ts`.

## Adding a comp

1. Build the board in the Team Builder, then choose **Share → Write a comp guide**. To start from a detected comp,
   use **Open in Team Builder** on its page first. With more than one level board, the highest becomes `board` and the lowest `early`.
2. Fill in the tier, playstyle, difficulty, summary, carries, augments and tips. Optional slots (`flex: true`) and
   `alternatives` come from the board.
3. Copy or download the file into `comps/set{N}/` and run `npm test`. It's already formatted, so `npm run format` has
   nothing to change.

References use the `apiName` values from the generated game data, e.g. `DA_18_Ahri` or `TFT_Item_BlueBuff`.
The Champions, Items and Augments pages show each entry's name, and `public/data/latest/set{N}.json` contains the apiNames.

## Imported guides

Most guides, and each set's augment tier list, are imported from TFT Academy (used with their permission) by
`npm run import:guides` (`scripts/import-guides.ts`, with the conversion in `scripts/guides/`). Run `npm run data`
first; the import checks every guide against the generated game data. Boards, items, augments and tiers come from
their data, and every piece of text is written by the importer, never copied.

Re-running it replaces every guide an earlier import wrote, which is every guide whose `source` names TFT Academy,
and each set's `augments`. Hand-written guides and tier overrides are left alone. **To keep a hand edit to an
imported guide, remove its `source`**, or the next import deletes the edit. A run that gets no guides for a set
leaves that set's imported guides in place.

The **Import guides** workflow runs the import every Thursday (or by hand from the Actions tab) against the deployed
site's game data, runs the checks, and opens a single "Update TFT Academy guides" pull request when anything changed,
or updates the open one. The pull request merges itself once CI passes. Its branch (`content/tftacademy-guides`) is
rewritten by each run, so make edits on another branch rather than on it.

## Validation

`content.test.ts` checks every comp and tier list against the live-patch data. It fails if a champion (including an
alternative), item or augment no longer exists, if a hex is reused or out of range, or if a slug is duplicated. CI runs it on every push,
so a patch that renames something will flag the guides that need updating.
