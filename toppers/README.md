# The three toppers: Interactive View and Classic View

Live since 26 Dec 2026: Bio Support (647618428), Bio Support Dual (644988233) and Partners Topper (830537767). Same engine, structure and rules as the mattresses, with Certificates and Look Inside. On phones the shop shows the Classic View only, and the choice is made in the shop's own menus, as on the mattresses.

## Build
`toppers/make.sh <preview folder>` does everything: `build-toppers.mjs` (Botanic Rev 18 start and host, shared V3 engine, counted patches), `tools/inside.py`, `standard/build-standard.mjs`, and `certificates/apply.py` last. Results in `release/`. All words are in `src/content.mjs`; what differs between the models is in `src/models.mjs`.

Media: `tools/publish-jobs.py <media-inbox> <prefix>` writes one bridge job for every file that is not live yet, so a second run with "new jobs 0" proves that every file is live with the right hash. Payloads must have no line break at the end (bridge PR 172 was refused for this; PR 173 published the same files).

## What is live
| Product | Description sha256 | Television |
|---|---|---|
| 647618428 | `57598de1cdc092e9f02f6703fd448a3d72ceea6ff8c18d90c103cf6d198f834b` | `bio-support-tv-e0d70daacc5e1d8deae8.js` |
| 644988233 | `175344e353280336bcd4374b5c2d9763099f628b765805b86e7e32469ae371c0` | `bio-support-dual-tv-ee0b4ad6b12a96a87bd0.js` |
| 830537767 | `bec3dd9090576fcde155fb6011501ae1d786f02dd2ea0455573a1f48f2bbd2b2` | `partners-topper-tv-f831496dd40df120a6bb.js` |

Only the description field was written. Names, options, prices and SEO fields were not touched.

## Way back
Server backups: `product-647618428-54afc4483206de6c7a5336ff.json`, `product-644988233-4c163d9a0290e7969408a54c.json`, `product-830537767-386c3b115f700299501afd3a.json`. The same descriptions are in git: `git show b39ff08:certificates/release/<id>.desc.html`.

`ecwid_apply_staged_html` wants the fingerprint of name, description, price and enabled (from `ecwid_get_product`), not the `snapshot_sha256` of `ecwid_catalog_get`.

## Tests
`test/{routes,combo,guide,classic,contrast,crawl,inside}.cjs <key> <preview url>`; `test/live.cjs <key> <png folder>` for the shop page. Every combination the shop offers was checked in the preview: 1,408, 528 and 224.

## Decisions to know
- Firmness by weight is the mattress standard. Dual: under 60 kg Medium-Soft, 60 to under 95 kg Firm-Medium, from 95 kg "ask us first".
- Extra Firm is recommended from 115 kg but not selected for the customer, because it has its own price.
- The pages do not say whether the stated height includes the cover, so no core height is printed, only that the cover adds about 1 cm above and 1 cm below.
- The Dual page states no warranty period; the text says to ask for the terms.

## Open
- A small window with the toppers only, opened from a menu of models (owner's earlier wish). It changes the other live products as well, so it needs its own approval.
- Translations. Real Safari has not been tested.
