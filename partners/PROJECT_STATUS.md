# Partners Mattress | Project status

- Product: Ecwid 830495507 (model key `partners`)
- State: **preview, not published.** Nothing was changed in the shop, on the media host or in the global loader. Publishing needs the owner's explicit word.
- Backup of the description that is live now: `wording/release/830495507.desc.html` (103,389 characters, sha256 `0d2f291262c1…`). Read the live one again before applying.
- The current file names and hashes are in `dist/manifest.json`; pictures in `ASSET-MANIFEST.md`.

## The idea

Two bodies, one shared sleep. The firmness step is the product: each person has a panel (figure, weight, height, firmness), and the bed between them is drawn live, from above and from its foot end. Weights are never added together. The shop sells mixed pairs only, so two people who match one firmness, or anyone under 49 kg, are told so and led to Contact Us; no pair is forced on them.

Steps: Firmness, Size, Depth, Cover, Finish, Review. 12 topics, 37 questions, 5 closer looks, 7 photos, Classic View with a two-weight helper (desktop and iPad). Palette: matt graphite, stone, linen.

| File | Role |
|---|---|
| `src/content.mjs` | every customer-facing word of the topics, and the wording the build refuses |
| `src/duo-figure.mjs` | the drawings: two silhouettes, plan and section, finishes, depths |
| `src/pair-step.js` | the logic of the two people, and the size, depth and finish screens |
| `src/engine-patches.mjs` | counted patches of the shared V3 engine (the engine file is not edited) |
| `src/partners.css`, `source/skin-partners.css`, `src/live-figure.mjs` | styles; the last imports Ambient's drawing of tables and cards |
| `src/standard-view.js`, `standard/build-standard.mjs` | Classic View |
| `tools/media.py` | pictures from the owner's package |

Build: `node partners/build-partners.mjs && node partners/standard/build-standard.mjs`, then `STD_DESC=partners/standard/dist/partners-description.html node partners/preview/build-preview.mjs <out>`; serve `<out>` and run `node partners/test/<file> <url>`.

## Rules of the firmness step

- Medium 49 to 83 kg, Firm 84 to 114, Extra Firm 115 and over, for one person.
- The recommended pair is selected for the customer only when it adds nothing to the price. Pairs with Extra Firm cost more: recommended, never selected for them.
- Left and right are as seen from the foot of the bed. The shop records the pair, not the sides.
- A size listed by the shop with no price while others have one (today Emperor XL) is shown as "Price on request". It becomes a normal size as soon as the shop has its price.

## Checks (offline preview, simulated shop)

| Check | Result |
|---|---|
| `combo.cjs` 13 priced sizes x 3 pairs x 2 depths x 4 covers x 3 finishes: pickers, shop selects, price, television | 936 of 936 correct, no page errors |
| `guide.cjs` two people: boundaries 48/49, 83/84, 114/115, the same grade, outside weights, stones, swap, taps, the shop's own list | 19 of 19 |
| `routes.cjs` 115 screens at 1440 x 1000 and at 834 x 1194: overlaps, clipped text, repeated or broken pictures | none |
| `classic.cjs` desktop, iPad, phones 320, 360, 390 and 430 px | no horizontal overflow, no broken picture; no television on phones |
| `contrast.cjs` 3724 texts | WCAG AA; the only exception is the decorative slash |
| `crawl.cjs` every control on every screen | 3,140 presses, no page errors, no dead control. Passive by design: the current view button, Add to Bag before every step is chosen, the numbered text rows. Run on the build before the last gallery and phone styles |

Not verified: the live page, real Safari and iPadOS (WebKit is not in the build environment), playback of the shared films inside the preview.

## Open decisions for the owner

1. **Emperor XL, 200 x 220 cm, has no price in the shop** (modifier 0, base price 0; Emperor Long is £1,890). The shop's own list can still select it at £0 plus options. Only the owner sets prices.
2. **Coconut coir in Extra Firm:** not stated and not drawn; older texts disagree.
3. **Who sleeps on which side** is not recorded with the order. The Review screen asks customers to write if they want it confirmed.
4. **15-year warranty:** taken from the current live text; no document in the package.
