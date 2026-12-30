# The three toppers: Interactive View and Classic View

Live since 26 Dec 2026: Bio Support (647618428), Bio Support Dual (644988233) and Partners Topper (830537767). Same engine, structure and rules as the mattresses, with Certificates and Look Inside. On phones the shop shows the Classic View only, and the choice is made in the shop's own menus, as on the mattresses.

## Build
`toppers/make.sh <preview folder>` does everything: `build-toppers.mjs` (Botanic Rev 18 start and host, shared V3 engine, counted patches), `tools/inside.py`, `standard/build-standard.mjs`, and `certificates/apply.py` last. Results in `release/`. All words are in `src/content.mjs`; what differs between the models is in `src/models.mjs`.

Media: `tools/publish-jobs.py <media-inbox> <prefix>` writes one bridge job for every file that is not live yet, so a second run with "new jobs 0" proves that every file is live with the right hash. Payloads must have no line break at the end (bridge PR 172 was refused for this; PR 173 published the same files).

## What is live
| Product | Description sha256 | Television |
|---|---|---|
| 647618428 | `d2cb8c514cc5a2b0dcf63856c3054465e27bb29a6d61c994c4c718b195c415e7` | `bio-support-tv-1edf0df91d5e83f971cd.js` |
| 644988233 | `bfa7f0ad12b86447224223029513b14f4a032a1affcbd5b7506dc2f9b442aaec` | `bio-support-dual-tv-73af887811806f052a04.js` |
| 830537767 | `75a256886d36259a16bc6a4b14902dc3612003356ca7ae6c9ea86b9326e5a51c` | `partners-topper-tv-730171a14c9c69b3adf6.js` |

The description field was written, and the main product picture was changed as below. Names, options, prices and SEO fields were not touched.

## Front pictures and films (owner, 26 Dec 2026)
- Each topper has a new main picture without lettering (`shop/*-main-*.jpg`, `source/<key>/main.webp`). Every picture that was there before is still in the shop gallery; the earlier main picture is its second entry. Copies of the earlier main pictures: `shop/previous/`.
- MEDIUM and FIRM on the Dual and Partners pictures are real text laid over the picture (`src/front-labels.mjs`), so that a translation can replace them. The shop's own gallery shows the picture without words. The shop's stylesheet moves SVG text, so position, angle and origin are set inline with `!important`; the preview does not reproduce this, only the live page does.
- Bio Support has two films: "Natural Latex Topper" (`SGH9AfVWHOY`) leads, the earlier Bio Support film (`yCqgQQHnxoM`) stays. The film screen switches between them; the Classic View has a card for each.
- Ecwid cannot reorder the main picture. It was swapped with a Zapier code action: copy the old main into the gallery, upload the new main, put the copy second.
- Do not press Save on a topper's description in the Ecwid HTML editor: it rewrites the markup and runs the certificate names into their descriptions (seen on Partners, 26 Dec 2026).

## Bio Support Dual: the idea that leads every screen (owner, 26 Dec 2026)
- The lower layer gives **support**, the upper layer gives **comfort**. "Upper" and "lower" only say where a layer lies; they never lead.
- It is a **mix of two firmness levels for fine-tuning**, always in natural latex, Dunlop process.
- The two layers are **not glued**. The customer decides which one lies on top: comfort for more adaptation, support for a steadier surface.
- It exists for people torn between two levels, people who want more comfort within the weight guide, and people close to a limit. His fourth point was left empty; "free to change" stands there.
- Checked against the guide (48 / 83 / 114 kg): at every weight up to 95 kg one layer of the mix is the guide's own level and the other is its neighbour.
New: the question "Can I change the top layer?", the study "Change the Top Layer" and the drawings `swap` and `swap-big` (tools/draw.cjs).

## Bio Support Dual heights drawing (owner, 26 Dec 2026)
`src/heights-drawing.mjs` holds the shapes and the words; `node toppers/tools/heights.mjs` writes `source/bio-support-dual/heights.webp` (no lettering, the words are laid over it as translatable text) and `shop/bio-support-dual-heights-<hash>.jpg` (with lettering, appended to the shop gallery as picture 14, id 22 since the support and comfort wording). The Partners depth drawing he sent is the Partners construction and is already in that gallery, so it was not used here.

## Way back
Before Dual's support and comfort wording: `product-644988233-d5e90214b520415db95f0816.json` (git `87d730f`).
Before the Dual heights drawing: `product-644988233-967478076795420f2a983b4e.json`. To remove the drawing from the shop gallery, delete the 14th picture (gallery id 22) only.
Before the front pictures and films: the backups `product-647618428-e50839a85ef04f3f74b6dda0.json`, `product-644988233-3c31b9e1c430c7ed36078cb4.json`, `product-830537767-4b94d0c2ebdf3a54faa6864e.json` hold what was there before the last write.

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
