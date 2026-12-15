# Botanic Dual Plush Experience TV

The Experience TV for **Botanic Dual Plush**, derived from the approved Botanic Experience TV (reference product 876405767). It is built for the **test product 881185369** only. The commercial product 775209252 is untouched. Moving to it needs separate approval; see [docs/MIGRATION.md](docs/MIGRATION.md).

The final report is in [docs/REPORT.md](docs/REPORT.md).

## How it is built

The Original bundle is never edited by hand. `build.mjs` derives the Dual Plush bundle from the vendored, hash-checked Original:

| Step | What happens | Where |
|---|---|---|
| 1 | Verify the source bundle's SHA-256 | `source/botanic-tv-2b5c47ed4c007268dca3.js` |
| 2 | Read the five native Ecwid options and stop if they no longer give 22 × 2 × 3 × 4 × 2 = 1,056 | `src/native-options.json` |
| 3 | Rebuild the content (WHY DUAL PLUSH?, Custom Made, mixes, Cover Finish, gallery, films) | `src/content.mjs` |
| 4 | Apply exact-count patches to the engine and the host; every anchor must be found the stated number of times or the build stops | `src/patches.tv.mjs` |
| 5 | Remap the Dual Plush palette and append the Shadow DOM CSS | `src/palette.mjs`, `src/theme.css` |
| 6 | Append the analytics layer (off by default) | `src/analytics.js` |
| 7 | Guards: no Original-only facts in the content, no Original option text or body-weight figures in the bundle | `build.mjs` |

Every style stays inside the TV's Shadow DOM. No global CSS or JS changes, and the site loader is untouched.

```bash
node build.mjs               # -> dist/botanic-dual-plush-tv-<20 hex>.js + dist/build-manifest.json
node build-description.mjs   # -> ecwid/description.html (traditional web view + test pointer)
```

Run `build-description.mjs` after every build: the pointer carries the bundle's file name.

## Validation

`test/` drives the real test page with Playwright. It intercepts the bundle URL and serves the local `dist/` file, so no upload is needed to test. Run it from a scratch directory, because screenshots are written to the current directory:

```bash
node <repo>/botanic-dual-plush/experience/test/flow.cjs 1440 900 desk   # five choices, native sync both ways, price, persistence
node <repo>/botanic-dual-plush/experience/test/bag.cjs                  # Add to Bag through Ecwid's own button, then empties the cart
node <repo>/botanic-dual-plush/experience/test/phone.cjs                # phones: the TV stands down, the web view works
node <repo>/botanic-dual-plush/experience/test/shots.cjs 1440 900 d     # Discover, WHY, Combined, Custom Made screenshots
```

## Release steps (owner)

Nothing here publishes itself. Two steps need the owner:

1. **Host the bundle.** Upload `dist/botanic-dual-plush-tv-<hash>.js` to `https://media.divinedunlop.com/ddtv/` unchanged. The site loader only loads from that path, and this session has no authorised way to publish there.
2. **Write the description and pointer to product 881185369.** Use `ecwid/description.html` through the bridge: upload ticket → verify → preview → apply, dry run first. The bridge's server approval for 881185369 is currently bound to an older product fingerprint and must be re-issued.

The pointer uses channel `test`, so only visitors who open the page with `?ddtv=test` see the TV. Until the bundle is hosted, the loader falls back to the standard page on its own.
