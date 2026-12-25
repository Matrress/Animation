# Orthopaedic Coconut Coir | Project status

- Product: Ecwid 644846882, https://divinedunlop.com/products/orthopaedic-coconut-coirs-100-organic-latex
- Design: owner's Revision 07 (Affinity, coconut palette, Chillax) + Revision 08 (two faces) + **Revision 09: Explore design (SVG), Firmness & Deck Effect, Coconut Deck Side / Extra Firm Safe Side** (branch `claude/orthopaedic-r09`, **live since 19 Dec 2026**; see `REVIEW-R09.md`)
- Branch: `claude/orthopaedic-r08` in `Matrress/Animation`
- Last update: 19 Dec 2026, Claude Code session `session_012wczzzKwUWbHKavWiTj7A5`

## Revision 10 (21 Dec 2026): depth buttons from Martin's picture. Built, tested offline and **published on Martin's approval ("Да, публикувай Rev10 на живо", 21 Dec 2026)**

The three cutaways of "Choose Your Orthopaedic Mattress Height" (17, 20, 25 cm) are the only selecting options of the DEPTH choice, as three equal picture buttons, in the Interactive View and in the Classic View. Words are live text, selection, prices and cart stay native. Full record: `REVIEW-R10.md`. Live now.

| Step | State |
|---|---|
| Media + TV file | Bridge PR [Matrress/divine-siteground-bridge#153](https://github.com/Matrress/divine-siteground-bridge/pull/153) merged (`2de12a8`), workflow run 50739518145 **success**. The three depth pictures and `orthopaedic-tv-a66b1d1248fab7011bb8.js` served by media.divinedunlop.com/ddtv/ **byte-identical** to `dist/` |
| Product description | Written through the bridge (upload `d0e76acb…`, source sha256 `156cdadc…`, 108 999 B). Previous description (09.1) sha256 `9208ac56…`; bridge backup `product-644846882-7aef3c144dcba2d95f24d97d.json`. Ecwid stores 108 730 characters, equal to the source after its `&amp;` → `&` / `&quot;` → `"` normalisation (the apply tool reports "readback differs" for that reason only) = `standard/dist/orthopaedic-description.ecwid-stored.html`. Options and prices unchanged (DEPTH 0 / +£99 / +£150, Cashmere +£77) |
| Live checks (21 Dec) | TV loads `orthopaedic-tv-a66b1d1…` and the three pictures (200); depth step 3 cards, pictures 880 px, pick 20 → shop select "H - 20 cm (+£99)". Classic: 3 live buttons, pick 25 → "H -25 cm (+£150)", no overflow, no broken picture. iPhone 13: 3 static cards, no overflow. Other four models load their own TV files as before. Add to Bag never pressed |

## Revision 09: built, tested offline and published on Martin's approval ("Да, публикувай Revision 09 на живо")

- Built: `dist/orthopaedic-tv-11d6b7c355e67a97fd72.js` (deterministic), 25 media (7 new or changed), `standard/dist/orthopaedic-description.html` (104 931 B, sha256 `ca22418b…`), `firmness/orthopaedic-coconut-firmness-r09.html`.
- New sources: `src/r09-content.mjs` (every Rev09 word and the before/after log), `src/r09-engine.mjs` (route `firm`, scale figure, Overview fourth tab, hero labels, topic button), `src/ortho-r09.css` (design colours and gradients, the guide's layout), `src/firmness-html.mjs` (Classic section + standalone page), `tools/r09-media.py`, `source/r09/`.
- Revision 09 checks (offline preview, simulated shop): 264/264 size × depth × cover combinations, 0 page errors; full click crawl 85 screens, 2 588 controls, 0 page errors, external links only divinedunlop.com (contacts, Botanic Dual Plush, Bio Comfort), controls without a visible change are only the passive ones (the active view button, Add to Bag before a choice, A Closer Look markers); Classic View: selection kept across views, phone shows Classic without overflow; screens in `review-r09/` (desktop, iPad upright, Classic, standalone). Content guards: the build fails on "Firm Side", a bare "Safe Side", ILD, +25 %, kg/m³, spinal/alignment/pain/cooling/guarantee wording.
- The preview's films are blocked by CORS on 127.0.0.1 (the media host allows the shop only): preview-only, unchanged since Rev08.

### Revision 09.1: latex term (live since 19 Dec 2026, on Martin's approval "Да, публикувай Rev09.1 на живо")

Martin's decision (19 Dec 2026): "100% Organic Dunlop Latex" is the one latex term of every model. Orthopaedic aligned in `dist/orthopaedic-tv-38343f359cd6c0fecb1c.js` and the Classic description. Details in `REVIEW-R09.md`.

| Step | State |
|---|---|
| TV file | Bridge PR [Matrress/divine-siteground-bridge#150](https://github.com/Matrress/divine-siteground-bridge/pull/150) merged (`5d66595`), job or091-000-38343f35, workflow run 50533301560 **success**; served byte-identical as `application/javascript`. Media and loader unchanged |
| Product description | Written through the bridge (upload `1c6def46…`, fingerprint `2230bf5b…`, previous description sha256 `2c4ecf37…` = Rev09, backup `product-644846882-faec5352bbcf5ec1d1fbd8cc.json`). Ecwid stores 104 966 B, sha256 `9208ac56…` = `standard/dist/orthopaedic-description.ecwid-stored.html`; only `&amp;` → `&` (3×) and `&quot;` → `"` (2×) differ from the source. Every other product field (options, prices, enabled) identical before and after |
| Live check | Public page names `orthopaedic-tv-38343f359cd6c0fecb1c.js` after about a minute of storefront cache; TV loads it (200), hero labels "100% Organic Dunlop Latex" (screenshot `review-r09/13-live-r091-start-screen.webp`), no "natural latex" on screen; iPhone 13: Classic page, Firmness & Deck Effect section, no overflow, 0 broken images. Botanic Original, Botanic Dual Plush, Bio Comfort, Bio Comfort Dual Plush load their own TV files |

### Revision 09 publication (19 Dec 2026)

| Step | State |
|---|---|
| Media + TV file | Bridge PR [Matrress/divine-siteground-bridge#149](https://github.com/Matrress/divine-siteground-bridge/pull/149) merged (`c790bc0`), jobs or09-000…or09-006, workflow run 50528167941 **success**. All 25 media and `orthopaedic-tv-11d6b7c355e67a97fd72.js` served by media.divinedunlop.com/ddtv/ **byte-identical** to `dist/`. Loader unchanged (2.8) |
| Product description | **Written** through the bridge (upload `6b64f4e5…`, fingerprint `0fc2fa4d…`, previous description sha256 `ff240391…`, backup `product-644846882-8faa24bf903d010e6f9a9303.json` on the bridge server). Ecwid stores 104 909 B, sha256 `2c4ecf37…` = `standard/dist/orthopaedic-description.ecwid-stored.html`; the only differences from the source are `&amp;` → `&` (3×) and `&quot;` → `"` (2×), same visible text. Options, prices and enabled state unchanged |
| Live check, Orthopaedic desktop | Pointer `orthopaedic-tv-11d6b7c355e67a97fd72.js` (200); new intro, band, Overview tabs Comfort / Adaptation / Support / Firmness, hero `1b0ab55…` with 7 labels, Firmness & Deck Effect screen renders. Only console error: a generic third-party "Uncaught (in promise)" |
| Live check, Orthopaedic iPhone 13 | TV off, Classic page with `#bp-firmness` "Firmness & Deck Effect", no horizontal overflow, 0 broken images |
| Other models | Botanic Original, Botanic Dual Plush, Bio Comfort, Bio Comfort Dual Plush: each loads its own TV file (200) |

No purchase, no Add to Bag, no loader change.

## Where things are

| Path | What |
|---|---|
| `backup/` | Archive of the live product **before** Revision 08: SSR description (sha256 `258cedfb…`), live page, full product JSON (snapshot `51acb145…`). Restore through the bridge if ever needed |
| `fixtures/options-644846882.json` | Read-only snapshot of the native options: SIZE 22 + "For Custom Size CONTACT US", DEPTH 17 / 20 (+£99) / 25 (+£150), COVERS 4 (Cashmere +£77). Unchanged by this work |
| `source/owner/` | Revision 08 instructions, navigation handoff, Rev08 content JSON, navigation routes |
| `source/media/`, `source/media-web/`, `tools/optimise-media.py` | Owner originals and the optimised web set (6.3 MB → 2.5 MB; cutaways, covers and posters unchanged) |
| `src/ortho.css`, `src/standard-view.js` | Orthopaedic skin additions and the Classic View kit (coconut size families, depth cards with the cutaways, cover swatches) |
| `build-ortho.mjs` | Builds `dist/orthopaedic-tv-<sha20>.js` = hash-checked Botanic Rev18 start + shared V3 engine (Orthopaedic patches) + Botanic Rev18 host. Content checks: Rev08 forbidden words, every route valid, external links only to divinedunlop.com |
| `dist/` | `orthopaedic-tv-024fd9e1fd6de6a5c740.js` (318 338 B), 24 media `orthopaedic-<sha20>.*`, `manifest.json`. Deterministic: rebuilding gives the same bytes |
| `standard/build-standard.mjs` → `standard/dist/orthopaedic-description.html` | Classic View product description (86 475 B, sha256 `2fd1a7fb…`) with the pointer `#ddtv-pointer` (model `orthopaedic`, channel live, TV file above, no phone file: phones get the Classic page) |
| `preview/build-preview.mjs` | Offline product page from the fixtures (simulated shop, no orders) |
| `../ddtv-loader/ddtv-loader-v2.8*.js`, `CUSTOM-JS-FIELD-PASTE-v2.8-ALL-MODELS.html` | Loader 2.8 = 2.7 + `orthopaedic` in the registry (live 644846882, no test product, loading colour `#F7F7F7`). Collection block 3.15.0 byte-identical |
| `../ddtv-loader/test/loader28.test.cjs` | 2.7 vs 2.8 in Chromium: **23/23 pass** (every 2.7 case identical, incl. Botanic Rev19 two-file pointer; 6 new Orthopaedic cases) |

## Checks done (offline preview)

- 264/264 size × depth × cover combinations: Classic picker → native Ecwid selects → price (= option modifiers) → Interactive View state; 0 mismatches, 0 page errors.
- 24 TV routes screenshotted against the Rev08 PDF; Review shows the fixed "Firmness: Extra Firm (Not selectable)" row.
- Classic ⇄ Interactive View keeps the selection; iPad portrait/landscape TV; phone: TV not mounted, Classic page without horizontal overflow.

## Revision 08 publication state (19 Dec 2026)

| Step | State |
|---|---|
| Media + TV file | Bridge PR [Matrress/divine-siteground-bridge#148](https://github.com/Matrress/divine-siteground-bridge/pull/148) merged (`203bdf6`), workflow run 50484454289 **success**. All 25 files served by media.divinedunlop.com/ddtv/ **byte-identical** to `dist/` (sha256 checked one by one), TV served as `application/javascript` |
| Product description | **Written** through the bridge (upload `65d6563a…`, fingerprint `e661d5f9…`, backup `product-644846882-73a0cd0e7c29060e25479b4c.json` on the bridge server). Ecwid stores 86 463 B, sha256 `ff240391…` = `standard/dist/orthopaedic-description.ecwid-stored.html`; the only difference from the source is `&amp;Cotton` → `&Cotton` (3×, same visible text). Options, prices, enabled state unchanged |
| Public page now (loader 2.7) | Classic View page: 62 images, none broken, SIZE/DEPTH/COVERS native selects, no horizontal overflow on desktop or iPhone 13 |
| Public page with loader 2.8 (injected locally in the test browser only) | TV mounts and loads `orthopaedic-tv-024fd9e1…js` + media; on iPhone 13 the TV stays off and the Classic page shows. Classic picker 90×190 / 20 cm / Cashmere → Ecwid selects "Single 90x190 … \| H - 20 cm … (+£99) \| Cashmere with Silver Ions (+£77)", Ecwid price £564.40 (was £664, Save 15% store promotion), order card "Your order is ready", TV state 90x190 / 20 / Cashmere & Silver. Add to Bag never pressed |
| Loader 2.8 | **Owner action**: paste `ddtv-loader/CUSTOM-JS-FIELD-PASTE-v2.8-ALL-MODELS.html` into Ecwid → Settings → General → Tracking & Analytics → Custom JavaScript code, replacing the 2.7 paste (the Collection block is identical). Until then visitors get the Classic View page |
| Other models (live, 19 Dec) | Botanic Original, Botanic Dual Plush, Bio Comfort, Bio Comfort Dual Plush: TV loads its own files as before |

Restore the previous description if ever needed: `backup/` (sha256 `258cedfb…`) or the bridge backup above with `ecwid_catalog_restore`.

## Deviations from the source material (deliberate)

- The old v1.47 description was not carried over: it contains "Firm+", "Safe Firm", "Hard Extra Firm" and "Max", which Revision 08 forbids. It is archived in `backup/`.
- "25 cm · Max" is named "25 cm · Two Coir Sections".
- "contact-us" links point to the live https://divinedunlop.com/contacts.
- The Guidance topic highlights "Discover" in the band (Rev07 layout has no own band entry for Guidance).
- Safe Side is never presented as a medical, warranty, fit or safety guarantee; firmness is fixed (Extra Firm), not a choice; the turn-over arrow is not a purchase control.

## Tests (`test/`, run against the offline preview: `node test/<file> http://127.0.0.1:8765/orthopaedic/index.html`)

| File | Result 19 Dec 2026 |
|---|---|
| `combo.cjs` | 264 / 264 combinations in sync, 0 errors |
| `crawl.cjs <url> <shard> <shards>` | 76 screens, 2 373 clicks (4 shards), 0 page errors. Links open in a new tab only to divinedunlop.com (Botanic Dual Plush, Bio Comfort, Contacts, this product). Controls without visible change: the current view's own "Interactive View" button and Add to Bag before the selection is complete (disabled, with "Still to choose") — both by design |
| `classic.cjs` | Classic View pickers drive the shop's selects; state kept between views; iPad and phone layouts |
| `routes.cjs` | 24 screenshots of the main routes |

## 25 Dec 2026: shared modules
Certificates and Look Inside are added after the build by `certificates/apply.py`; the live files are in `certificates/release/`. Run it last on every build.
