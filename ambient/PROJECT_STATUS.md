# Ambient | Project status

- Product: Ecwid 644710849, https://divinedunlop.com/products/ambient-best-price-100-natural-dunlop-latex-mattress
- State: **published live on 24 Dec 2026** on the owner's word (media: divine-siteground-bridge PR 154; description applied and read back byte for byte; server backup `product-644710849-0b6f955aeb6e16cb69ad9594.json`, copy in `backup/`). **The television is live** since the owner pasted loader 3.0 the same evening; checked on the live shop: desktop and iPad open the television, phones the Classic page; a full selection (King, 20 cm, Extra Firm, Cashmere) gives the same £997.05 in the television and in the shop.
- **Update live on 25 Dec 2026:** ILD 17 / 24 / 31 (lowered like the density, replacing "same ILD" below), a cut-edge mattress in place of the bare core, the latex pouring photo, "100% Natural Latex Mattress" as the purpose of every process. Description sha256 `7de3a0ab…`; way back `backup/description-live-before-2026-12-25.html` or server backup `product-644710849-7df530baf85e2a4662b61968.json`.
- Build: `dist/ambient-tv-084c5c5517701b0a444f.js`, 30 pictures, `standard/dist/ambient-description.html` (99 384 characters, sha256 `ebce2e10…`)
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

1. **Firmness by weight: decided 24 Dec 2026.** The Botanic table: up to 48 / 49 to 83 / 84 to 114 / 115 kg and over. The labels of Ambient's shop options were aligned the same day on his word: the four new labels were added, the four picture variations repointed, then the old labels removed (backups `1a1305b2a905d60b04587f97df9faf10` and `25fdb8a6b40da717910b96602dfe3916`; a plain rename could orphan the variations). Botanic Original and Bio Comfort were aligned the same way that evening (option backups `74eb8ef3dc955429375e08ec557fbab1`, `9438db8f2d3713c1589d243e87a66b78`). Botanic Dual Plush keeps its own rule (under 60 / 60 to 95 / 95 kg and over): its option now says "95 kg and over. 15 st." (backup `f5be3f6a25dbd7a79f8c94044c9f24eb`).
2. **Density: decided 24 Dec 2026.** 55 / 64 / 72 kg/m3 (about 15% below Botanic Original), same ILD 20 / 28 / 36 / 43. The 50 kg and 59 kg example matches a 26 cm UK King core. Published the same day: divine-siteground-bridge PR 156, backup `product-644710849-cc1bbf81f70f88e46b2d5a88.json`; the previous television file stays for rollback
3. **Extra Firm:** where the 2 cm of coir lies in each height is not documented, so no layer drawing is shown.
4. **Films: decided 25 Dec 2026.** The owner wants the ventilation film and the others on the first screen. Six tabs there (Ventilation, Origin and Durability are new; Adaptation plays the zones); elastic film in Comfort & Adaptation; five film windows in the Classic View. The durability film shows "80 000 cycles" and SIEMENS in the picture; our words do not repeat it, and no document for it has been seen.
5. **Wording: decided 24 Dec 2026 for every model.** "Organic" only in titles; "Natural Latex" in specifications and text. See `../wording/`.
5. **Wording:** the Ambient briefs say "100% Natural"; the decision of 19 Dec for every model was "100% Organic Dunlop Latex". The briefs were followed.
6. **Warranty** (10 years, core) and test documents: taken from the briefs, documents not seen.

The zones: `tools/zones-film.py` cuts a clean 19 seconds from the shared film (no medical or allergy captions; the shared file is untouched) and the new photograph of the seven zones. Held back: the full 7-zone film and `7-zones.webp` (medical and allergy claims inside the picture), `Untitled.svg` (older brand line), claims of the old description. The old description is in `backup/`.

## To publish (only on the owner's word)

1. Media and television file through the bridge repository to `media.divinedunlop.com/ddtv/`.
2. The owner pastes `ddtv-loader/CUSTOM-JS-FIELD-PASTE-v3.0-ALL-MODELS.html` into Ecwid Custom JS (5491 characters, limit 6000).
3. The description through the Ecwid bridge (verify, preview, apply), then the live check. Way back: `backup/`, loader 2.8.

## 25 Dec 2026: shared modules
Certificates and Look Inside are added after the build by `certificates/apply.py`; the live files are in `certificates/release/`. Run it last on every build.
