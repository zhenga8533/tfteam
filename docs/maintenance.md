# Maintenance

Open, one-off tasks are tracked as [GitHub issues](https://github.com/zhenga8533/tfteam/issues). This page covers
what recurs and what's known.

## Recurring tasks

- **Fixing failed crawls.** When crawls fail, the Crawl workflow opens a "Crawls are failing" issue assigned to the
  repository owner: at once if Riot rejected the key, otherwise after two failures in a row. It closes the issue after
  the next successful crawl.
- **Replacing a rejected API key.** Crawls use a personal API key, which doesn't expire, but Riot can still reject it
  (if it's regenerated or the product's approval lapses). Crawls then fail with "Riot rejected the API key" and the
  site's stats stop updating until it's replaced: `gh secret set RIOT_API_KEY --env production`. Setting the
  `CRAWL_ENABLED` variable to `false` pauses crawling meanwhile. A personal key has the same rate limits as a
  development key; a production key would only raise them, for more games per crawl.
- **Switching to another key's app** (e.g. a development key to a personal or production one). Riot encrypts player ids per app, so
  the stored pools stop working. The first crawl on the new key notices, skips those pools and says so in its summary;
  the next one reseeds them.
- **Keeping scheduled workflows alive.** GitHub disables scheduled workflows in public repositories after 60 days
  without activity. If stats stop updating, re-enable **Crawl** from the Actions tab.
- **Merging dependency updates.** Dependabot opens weekly PRs: one for all minor and patch npm updates, one per major
  npm update, and one for GitHub Actions. CI runs on each; a major update may need code changes before it passes.
  TypeScript major updates are skipped until typescript-eslint supports them (see `.github/dependabot.yml`).
- **The weekly guide import.** Every Thursday the Import guides workflow opens or updates an "Update TFT Academy
  guides" pull request when TFT Academy's guides or augment tier lists changed; its body lists what changed per set.
  The import runs the checks before opening it, and it merges itself once CI passes, so look only at one that stays
  open. It needs:
  - The **GUIDES_TOKEN** repository secret (Settings → Secrets and variables → Actions): a fine-grained personal
    access token for this repository only, with **Contents** and **Pull requests** read and write. GitHub holds CI on
    pull requests opened with a workflow's own token until someone approves the run, so the import uses yours. When
    the token expires the import fails with a GitHub error; create a new one and replace the secret.
  - **Allow auto-merge** turned on (Settings → General).
- **Updating tier list overrides and hand-written comp guides** when a patch changes the meta (see
  [Writing comps and tier lists](../src/content/README.md)). Tests fail if a patch removes or renames something a
  guide uses.

## When a new set launches

1. The day it goes live, check that the set switcher shows it as current and that crawls file games under its first
   patch (`set {N} patch {N}.1` in the crawl summary).
2. Stats appear once the set has enough games, at a lower rank floor at first while the ladder fills up.
3. About 7 days after the previous set stopped receiving games, a deploy freezes it. Check the deploy log for
   `set {N}: frozen at patch …`, then that its pages and Explorer still load.

## Re-freezing a set

A frozen set is published from its archive, game data included. To rebuild it from its stored boards and counters
(for example after a stats fix), delete `archive/set{N}/complete.json` from the stats bucket and run **Deploy** by hand.
It rebuilds the set and freezes it again. To refresh its game data too (for example after a game data fix), also delete
`archive/set{N}/game-data.json`: otherwise every deploy writes the archived copy over the client's, and the re-freeze
archives that same copy again. Only do this while the client still has the set (the deploy log lists it under
`[latest]`), or the set has no game data to rebuild from.

## Triggering a deploy by hand

Run **Deploy** from the Actions tab (`gh workflow run deploy.yml`). It always rebuilds the stats. Use it if a merge
didn't start a deploy, or after changing secrets.

## Known limitations

- **Patch start times are estimates.** Match data has no version, and Riot's notes give the day but not the hour of a
  change, so changes are taken to happen at 18:00 UTC. Games within 3 hours of a change are left out of the stats.
- **Patch letters depend on the notes.** Updates are lettered as Riot counts them and only balance changes start a
  patch. If Riot's notes change format, the parser may miss updates; tests built from real articles guard against
  regressions in the code.
- **Augments aren't in match data**, so their tier list is hand-written.
- **Comp positions aren't in match data**, so detected comp boards are laid out by attack range. A partial set's
  data has no ranges, so there each champion goes in the row the set's guides usually put it in.
- **Older sets' art is small** (256 px) once they leave the live game; the champion dialog shows it over a blurred fill
  rather than stretched.
