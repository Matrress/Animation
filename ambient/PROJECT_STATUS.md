# Ambient | Project status

- Product: Ecwid 644710849, https://divinedunlop.com/products/ambient-best-price-100-natural-dunlop-latex-mattress
- State (24 Dec 2026): **built and tested in the offline preview. NOT published.** Nothing was changed in Ecwid, on the media host or in the shared loader.
- Build: `dist/ambient-tv-a0373b86f9e26983d8c7.js`, 31 pictures, `standard/dist/ambient-description.html` (99 667 characters, sha256 `f2afb1bc…`)
- Assets and screens: `ASSET-MANIFEST.md`

## What it is

The approved Botanic Original Revision 18 start and host plus the shared V3 engine, each changed only by counted patches in this folder. No file of another model is edited. Steps: Size, Depth, Firmness, Cover, Review. 12 topics, 36 questions, 5 closer looks, 9 gallery photos, Classic View with the same words.

| File | Role |
|---|---|
| `src/content.mjs` | every customer-facing word, and the list of wording the build refuses |
| `src/engine-patches.mjs`, `src/live-figure.mjs`, `src/ambient.css` | Ambient's screens; tables, bars and cards are live text and can be translated |
| `src/standard-view.js`, `standard/build-standard.mjs` | Classic View |
| `source/firmness-guide.json` | the held weight ranges and how to release them |
| `tools/media.py`, `tools/draw.cjs`, `tools/make-skin.py`, `tools/asset-manifest.py` | pictures, drawings to scale, skin, manifest |

Build: `node ambient/build-ambient.mjs && node ambient/standard/build-standard.mjs`, then `STD_DESC=ambient/standard/dist/ambient-description.html node ambient/preview/build-preview.mjs <out>`; serve `<out>` and run `node ambient/test/<file> <url>`.

## Checks (offline preview, simulated shop)

| Check | Result |
|---|---|
| `combo.cjs` size × depth × firmness × cover: pickers, shop selects, price, television | 1408 of 1408 correct, no page errors |
| `routes.cjs` 1440 × 1000 (115 screens) and 834 × 1194: overlaps, clipped text, repeated or broken pictures | none |
| `crawl.cjs` every control on every screen | no page errors; no dead control (run before the last text and style corrections) |
| `classic.cjs` desktop, iPad, iPhone 13, 360 px phone | no horizontal overflow, no broken picture; no television on phones |
| `contrast.cjs` 3478 texts | WCAG AA; the only exceptions are decorative slashes and white words on the dark tiles of a drawing |
| `loader29.test.cjs` (candidate, not installed) | 28 of 28; the other models behave as with 2.8 |

Not verified: the live page, the YouTube film 8HRe0XjVPWc (closed to the build environment), playback of the shared films inside the preview.

## Open decisions for the owner

1. **Firmness by weight.** Description: up to 48 / 49 to 87 / 88 to 114 / 115 kg and over. Shop options: up to 47 / 48 to 85 / 85 to 110 / over 120 kg (85 kg is in two levels, 110 to 120 kg in none). The recommendation stays off until one set is confirmed.
2. **50 kg and 59 kg** (King, Medium): shown as indicative. Are they for the same depth and cover?
3. **Extra Firm:** where the 2 cm of coir lies in each height is not documented, so no layer drawing is shown.
4. **Durability film** shows "80 000 cycles for 24 hours" and "SIEMENS MONITORING" in the picture itself. Keep only if documented.
5. **Wording:** the Ambient briefs say "100% Natural"; the decision of 19 Dec for every model was "100% Organic Dunlop Latex". The briefs were followed.
6. **Warranty** (10 years, core) and test documents: taken from the briefs, documents not seen.

Held back: the 7-zone film and `7-zones.webp` (medical and allergy claims inside the picture), the adjustable-bed film, `Untitled.svg` (older brand line), claims of the old description. The old description is in `backup/`.

## To publish (only on the owner's word)

1. Media and television file through the bridge repository to `media.divinedunlop.com/ddtv/`.
2. The owner pastes `ddtv-loader/CUSTOM-JS-FIELD-PASTE-v2.9-ALL-MODELS.html` into Ecwid Custom JS (5208 characters, limit 6000).
3. The description through the Ecwid bridge (verify, preview, apply), then the live check. Way back: `backup/`, loader 2.8.
