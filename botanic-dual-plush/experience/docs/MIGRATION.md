# Migration to the commercial product 775209252

**Not authorised yet. Prepared only (Revision 01, WP13).** This page describes what an approved migration would involve. Nothing in this branch touches 775209252, the Original (876405767) or the site loader.

## Why the code is migration-ready

- The product ID lives in **one** place: `src/native-options.json` (`product_id`). `build.mjs` and `build-phone.mjs` write it into the `products: [...]` config (`__DPPRODUCTS__`), and `build-description.mjs` writes it into the pointer. No source file hard-codes the test ID. It also appears in `test/lib.cjs` (the test page) and in the main image URL `MEDIA.main` in `src/content.mjs`. That image lives in the test product's image folder: use the commercial product's own main image before the test product is ever deleted.
- The TV finds Ecwid's options by **name** (SIZE, DEPTH, FIRMNESS, COVERS, COVER FINISH; patterns in the host `ROLE` map), not by position or ID. Prices are always read back from Ecwid's own price element, so there is no second price system.
- The build stops if the native options no longer give 22 × 2 × 3 × 4 × 2 = 1,056 or have combinations, and if any mix or finish cannot be matched.

## Steps, once approved

1. Read 775209252 through the bridge. Compare its five options choice by choice with `src/native-options.json` (text, order, modifiers). **Stop on any difference** and record it in CONFLICTS.md; do not adapt silently.
2. Copy the snapshot into `src/native-options.json` (new `product_id`, `snapshot_sha256`). Align the Power Mix note first (CONFLICTS O1).
3. `node build.mjs && node build-phone.mjs && node build-description.mjs` (in this order), then run `test/` against the commercial page. `test/lib.cjs` names the test product and must follow.
4. Publish the new `dist/botanic-dual-plush-tv-<hash>.js` and `dist/botanic-dual-plush-phone-<hash>.js` through the DDTV media publisher (a bridge PR, as #113). The description's pointer must name exactly those files.
5. Back up the commercial description, then apply the new description with the pointer on channel **`test`** first (only `?ddtv=test` visitors see it).
6. Going live: the loader's `LIVE` list (currently 876405767, 876311857) belongs to the shared loader. Adding 775209252 is a shared-infrastructure change and needs its own approval.

## Rollback

- **Fastest:** remove the `<div id="ddtv-pointer" …>` from the description. The page is then the standard Ecwid page.
- **Full:** re-apply the backed-up description. The bridge keeps a backup on every apply.
- The bundle can stay hosted; without a pointer nothing loads it. `?ddtv=off` turns the TV off for one visitor.
