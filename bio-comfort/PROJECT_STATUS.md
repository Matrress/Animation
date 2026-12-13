# Bio Comfort | Project status

- Design baseline: BC06, 13 December 2026
- Phase: **2 — both Experience TVs built and checked offline; nothing published.** Branch `claude/bio-comfort-bc06` in `Matrress/Animation` (from `5f84049`). No Ecwid, media host, loader field or `main` writes.
- Last update: 13 Dec 2026, Claude Code session `session_012wczzzZYmWVYFjDyruYbR8`

## Where things are (this branch)

| Path | What |
|---|---|
| `ddtv-loader/ddtv-loader-v2.7.js` | Loader 2.7, one loader for every model: Botanic, Botanic Dual Plush, Baby, **Bio Comfort** (live 644897086, test 881153238), **Bio Comfort Dual** (live 775209253). A test-channel pointer loads only with `?ddtv=test`; a page with no usable pointer is given back at once and stays shown |
| `ddtv-loader/CUSTOM-JS-FIELD-PASTE-v2.7-ALL-MODELS.html` | Ready to paste into the Ecwid Custom JS field (= `ddc-block-3.14.0.html` byte for byte + v2.7). **Not pasted** |
| `ddtv-loader/test/loader.test.cjs` | 2.6 vs 2.7 regression in Chromium: **17/17 pass** |
| `bio-comfort/tools/extract-bc06.py` | Rebuilds the structured content from the BC06 PDFs (outline, link annotations, text with bold, text-free figures with live labels and hotspots, gallery, studies). Deterministic |
| `bio-comfort/source/<model>/book.json` + `media/` | Extracted BC06 content: Bio 64 questions / 89 media, Dual 66 questions / 90 media; 12 topics, 16 gallery views, 9 studies each |
| `bio-comfort/fixtures/options-*.json` | Read-only snapshot (13 Dec) of the native Ecwid options, used only by the offline preview |
| `bio-comfort/src/` | BC06 engine (`engine.js`, `engine.css` in frame units), model settings (`models.mjs`), header logo |
| `bio-comfort/build-bio.mjs` | Builds `dist/<model>-tv-<20hex>.js`: hash-checked Botanic Rev18 start + host (unchanged rules; only the config, the palette of the page around the TV, two button words and an `options()` reader added, each patch exactly once) + the BC06 engine |
| `bio-comfort/dist/` | `bio-comfort-tv-6abd3cf7b9bf813d31a1.js` (280 KB), `bio-comfort-dual-plush-tv-beceabb85cefd2057d34.js` (299 KB), media, manifest. **Not uploaded** |
| `bio-comfort/preview/` | Offline product page simulated from the fixtures (sizes, prices, bag, checkout are simulated; no order is created) |
| `bio-comfort/test/tv.test.cjs` | Functional Playwright checks of both TVs: **99/99 pass** (Bio 66, Dual 33) |

## Phase 0 — verified technical base (read-only checks, 13 Dec 2026)

| Item | Verified value | How verified |
|---|---|---|
| Source repository of the Botanic TV | `Matrress/Animation` (public fork), branch `claude/pensive-ride-h1lzpr`, HEAD `5f84049b555b1aaab16f8890a95830097c308c84` (12 Dec 19:15 UTC, "Revision 18 published to the live Dual Plush and Original products") | shallow clone; author session `session_012wd112WtajQxaGyiv775zD` reports no unpushed work |
| Source folder | `botanic-dual-plush/experience/` (build-tv2.mjs, src/tv2/engine.js 75.8 KB, tv.css, content.mjs, preview/sim.js, test/*.cjs) | clone |
| Media publication repository | `Matrress/divine-siteground-bridge`, `main` @ `e05a70c` (PR #124 merged 12 Dec 19:12 UTC) | clone |
| **Botanic Original — approved and live** | Revision 18. TV `botanic-tv-98b1fc000afb7b52177f.js` (323 337 B, sha256 `98b1fc000afb…`), Standard kit `botanic-std-0f188349d10c9abbf753.js`, assist `botanic-assist-3f5ab7988e7a3cab56fe.js`. Product 831592302 description sha256 `4d04cf22de559312…` **= `release/rev18/botanic-original/2-LIVE-831592302-product-description.html` byte for byte** | Ecwid summary hash vs file hash |
| **Botanic Dual Plush — approved and live** | Revision 18. TV `botanic-dual-plush-tv-f3c9dc7b2d171318b5aa.js` (379 978 B), Standard kit `botanic-dual-plush-std-8c5cde34f49b3175b3a7.js`. Product 775209252 description sha256 `8e8740bcea6ee283…` **= `release/rev18/botanic-dual-plush/2-LIVE-775209252-product-description.html` byte for byte** | Ecwid summary hash vs file hash |
| Visual approval | Revision 17 design, approved 12 Dec 2026; Revision 18 = selection mechanism, typography and keywords on top of it, published on the owner's word ("Хайде пъбликувай", PR #124) | bundle header, PR bodies |
| Loader | Global Ecwid Custom JS, latest prepared version v2.6 (`ecwid/CUSTOM-JS-FIELD-PASTE-v2.6-BOTH-LIVE.html`). Reads `#ddtv-pointer` in the product description, loads only `^[a-z][a-z0-9-]{0,45}-[0-9a-f]{20}\.js$` from `https://media.divinedunlop.com/ddtv/`. Allowlist: `botanic` (live 831592302, test 876405767), `botanic-dual-plush` (live 775209252, test 881185369), `baby` (test 876311857). **No Bio model.** | source file; the live Custom JS field itself is NOT readable from here (TO VERIFY) |
| Architecture of a TV bundle | Shadow DOM, Ecwid stays the executor (native options, price, bag, checkout). Bundle = "start" (config, firmness rule, selection rules) + "host" (Ecwid binding) + engine; Standard kit loaded only on demand; `?ddtv=off` switch; never on phones (`phoneMaxShortSide 600`) | bundle and build-tv2.mjs |

## Products (live Ecwid, read 13 Dec 2026)

| Product | ID | Parent (behaviour base) | Native options now |
|---|---|---|---|
| Bio Comfort | 644897086 | Botanic Original 831592302 | SIZE (23), DEPTH 23 / 26 cm, FIRMNESS Soft ≤47 kg, Medium 48–85, Firm 85–110 (no Extra Firm), COVERS (4) |
| Bio Comfort Dual Plush | 775209253 | Botanic Dual Plush 775209252 | SIZE (22), FIRMNESS Light (Medium+Soft) / Safe (Firm+Medium), COVERS (4), Cover Finish (2). No depth option |
| Test products | Bio Comfort TV test 881153238 (disabled). No Bio Dual test product | — | — |

## BC06 package received (upload `Bio Comfort TV .zip`, 60 files)

Present: START_HERE_BC06.md, CLAUDE.md, PROJECT_STATUS.md, 5 PDFs (Bio_Comfort_BC06 254 p., Bio_Comfort_Dual_Plush_BC06 260 p., Bio_Review_BC06 32 p., 01_Prompts 6 p., 02_Design_Insights 3 p.), 26 + 26 gallery files. Checksums: `source-checksums-BC06.txt`.

**Missing from the package** (referenced by START_HERE and CLAUDE.md): Sources.md, both MODEL.md, Content.csv, Screens.csv, Actions.csv, Links.csv, Visuals.json, Selection.json, Shared/Design.json, Shared/Asset_Map.csv, Shared/Images (incl. **IMG_6800.webp**), Photos_for_review, Owner_Insights. Not embedded in the PDFs (only Content Credentials). The PDFs carry extractable text (≈45 500 words) and ≈7 200 internal link annotations per book, enough for a fallback reconstruction.

## Decisions and conflicts
Record date, affected model, exact source, owner decision, and whether resolved. Do not silently change a product field.

| # | Date | Model | Conflict | Status |
|---|---|---|---|---|
| K1 | 13 Dec | both | Structured BC06 files and IMG_6800.webp missing from the package | WORKED AROUND — content rebuilt from the PDFs by `extract-bc06.py` (text, links, figures, gallery, studies). Owner may still supply the files; the build would then switch to them |
| K2 | 13 Dec | both | Loader v2.6 allowlist has no Bio model | PREPARED — loader 2.7 with both Bio models, tested 17/17. Pasting it into the live Custom JS field needs the owner's explicit word |
| K3 | 13 Dec | Bio Comfort | Firmness thresholds: BC06 p.197 prints Up to 48 / 49–83 / 84–114 kg (example 72 kg / 175 cm → Medium). Live Ecwid labels say ≤47 / 48–85 / 85–110. Botanic rule: softMax 48, mediumMax 87, firmMax 114 with height windows (72 / 175 → Firm). | **OPEN — owner decision.** Built provisionally with the BC06 bands; outside them (above 114 kg, height outside 120–230 cm) → Individual Guidance. The guide only suggests; the customer's choice always sets the shop's own FIRMNESS dropdown |
| K4 | 13 Dec | Bio Dual | Live data observations, not changed: option text "Topper Mediu"; "Euro King Lomg"; "Super King XL 180x210 cm" (Botanic uses 180×220); SEO description "25 or 28 cm" vs BC06 28 cm only | REPORTED — owner decision, commercial data |
| K5 | 13 Dec | both | Network for screenshots | RESOLVED — media.divinedunlop.com, api.fontshare.com and cdn.fontshare.com reachable; Chillax loads in the previews |
| K6 | 13 Dec | Botanic | Rev 18 bundle headers still read "Revision 17"; default `products` list names test IDs | NOTED — Botanic not touched |
| K7 | 13 Dec | both | "Ask For Advice" / "Contact Us" target (Individual Guidance, custom size) is not named in BC06 | **OPEN — owner to give the URL or e-mail.** Until then the button shows a short message instead of leaving the page |
| K8 | 13 Dec | Bio Dual | Light / Safe lower limit: BC06 says Light under 60 kg, no lower bound. Built with 30 kg as the lower edge of the guide (same as Bio), below it → Individual Guidance | OPEN — confirm with K3 |
| K9 | 13 Dec | Bio Dual | No test product for Bio Comfort Dual (Bio Comfort has 881153238, disabled) | OPEN — a test product is the safe way to try the TV on the real shop before the live one |

## Latest milestone (13 Dec 2026)
- Implemented: loader 2.7 for all models; BC06 extraction; BC06 engine for both models inside the approved Botanic host; Dual Plush steps Firmness Mix and Cover Finish; offline preview; functional tests
- Commits on `claude/bio-comfort-bc06`: `8c24c46` loader 2.7 · `a26939c` extraction · `4b4f95f` cropped gallery photos · `444d5d8` engine and build · `a5d7c61` preview and tests · `deb34ab` build output
- Visual check (Playwright screenshots against BC06 pages): Quick Answer, Full Explanation, Standard View, Natural Support groups, All Topics (p.193), Gallery overview (p.205) and view, A Closer Look, Size, Firmness, Cover, Review; Dual: Quick Answer, Firmness Mix (p.202), Cover Finish (p.204), Review
- Tests: loader 17/17; TV 99/99 — every question and both tabs, Next order, gallery and keys, view switch, two-way option sync, simulated bag, firmness guide edges, tablet widths 1180×820, 1024×768, 820×1180
- Not done / next: owner decisions K3, K7, K8; upload of `dist/` to the media host and pointer in the test product description (needs approval); trial on test product 881153238 with `?ddtv=test`; then, on the owner's word, the live products and the Custom JS field
