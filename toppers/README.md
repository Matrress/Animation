# The three toppers: Interactive View and Classic View

Live since 26 Dec 2026: Bio Support (647618428), Bio Support Dual (644988233) and Partners Topper (830537767). Same engine, structure and rules as the mattresses, with Certificates and Look Inside. On phones the shop shows the Classic View only, and the choice is made in the shop's own menus, as on the mattresses.

## Build
`toppers/make.sh <preview folder>` does everything: `build-toppers.mjs` (Botanic Rev 18 start and host, shared V3 engine, counted patches), `tools/inside.py`, `standard/build-standard.mjs`, and `certificates/apply.py` last. Results in `release/`. All words are in `src/content.mjs`; what differs between the models is in `src/models.mjs`.

Media: `tools/publish-jobs.py <media-inbox> <prefix>` writes one bridge job for every file that is not live yet, so a second run with "new jobs 0" proves that every file is live with the right hash. Payloads must have no line break at the end (bridge PR 172 was refused for this; PR 173 published the same files).

## What is live
| Product | Description sha256 | Television |
|---|---|---|
| 647618428 | `1ab027dda683eebcf2c7a61a6ffa6a78f7d5af802f46d236e34c7267d8a85ace` | `bio-support-tv-4cf5ae0b2b5aaf33b106.js` |
| 644988233 | `96757ed8e972c1b16311988557246c6ced826d248241ec5d60852f342edab727` | `bio-support-dual-tv-89bb69565e892a2bcba8.js` |
| 830537767 | `3403881f0da435ffda6ec5ffbce9e3ab5b53fbe7192ea0c8d3645d08f2958824` | `partners-topper-tv-236517a9bc9bc7ddbec3.js` |

Only the description field was written. Names, options, prices and SEO fields were not touched.

## Way back
The first release of the day (git `8aaeef8`): `product-647618428-70f45ab297792b3425f2139e.json`, `product-644988233-d6b68118e99064ddf32c9a39.json`, `product-830537767-704660a1bcef6063c4ee0f36.json`.

Before the Interactive View: `product-647618428-54afc4483206de6c7a5336ff.json`, `product-644988233-4c163d9a0290e7969408a54c.json`, `product-830537767-386c3b115f700299501afd3a.json`. The same descriptions are in git: `git show b39ff08:certificates/release/<id>.desc.html`.

`ecwid_apply_staged_html` wants the fingerprint of name, description, price and enabled (from `ecwid_get_product`), not the `snapshot_sha256` of `ecwid_catalog_get`.

## Tests
`test/{routes,combo,guide,classic,contrast,crawl,inside}.cjs <key> <preview url>`; `test/live.cjs <key> <png folder>` for the shop page. Every combination the shop offers was checked in the preview: 1,408, 528 and 224.

## Decisions to know
- Every height the shop states includes the cover: 2 cm, 1 above and 1 below (owner, 26 Dec 2026). So 8 / 10 / 12 / 14 cm hold 6 / 8 / 10 / 12 cm of latex.
- Firmness by weight is the mattress standard. Dual follows the mixes of Botanic Dual Plush: Light Mix (Medium + Soft) under 60 kg, Safe Mix (Firm + Medium) from 60 to 95 kg. Dual is **not** offered with Extra Firm (owner, 26 Dec 2026); from 95 kg the page points to Bio Support in Firm or Extra Firm.
- Extra Firm toppers are latex only, without coconut (owner). Extra Firm is recommended from 115 kg but not selected for the customer, because it has its own price.
- Warranty: Bio Support and Partners 15 years, Dual 10 years (owner).

## Open
- A small window with the toppers only, opened from a menu of models (owner's earlier wish). It changes the other live products as well, so it needs its own approval.
- Translations. Real Safari has not been tested.
