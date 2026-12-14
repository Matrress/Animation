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
| `bio-comfort/dist/` | `bio-comfort-tv-54dcf374545d9fb710c8.js` (350 KB), `bio-comfort-dual-plush-tv-9544b7bfa3ba501851ae.js` (348 KB) (14 Dec, Welcome screen, natural latex everywhere, micro films, open channels), media, manifest. **Not uploaded** |
| `bio-comfort/preview/` | Offline product page simulated from the fixtures (sizes, prices, bag, checkout are simulated; no order is created) |
| `bio-comfort/test/tv.test.cjs` | Functional Playwright checks of both TVs: see the last line of this file for the current count (an earlier note said 99/99; the real count was 66: 33 per model) |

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
| K3 | 13 Dec | Bio Comfort | Firmness thresholds: BC06 p.197 prints Up to 48 / 49–83 / 84–114 kg (example 72 kg / 175 cm → Medium). Live Ecwid labels say ≤47 / 48–85 / 85–110. Botanic rule: softMax 48, mediumMax 87, firmMax 114 with height windows (72 / 175 → Firm). | **RESOLVED 13 Dec (owner): same firmness rule as Botanic Original** (`DDFirmnessCore.recommend`, weight 30–250 kg, height 120–230 cm, card labels Up to 48 / 49–83 / 84–114 kg as on Botanic). Bio has no Extra Firm: a result of Extra Firm (e.g. 100–114 kg) or outside the limits → Individual Guidance. Checked against the core on a 1440-pair grid |
| K4 | 13 Dec | Bio Dual | Live data observations, not changed: option text "Topper Mediu"; "Euro King Lomg"; "Super King XL 180x210 cm" (Botanic uses 180×220); SEO description "25 or 28 cm" vs BC06 28 cm only | REPORTED — owner decision, commercial data |
| K5 | 13 Dec | both | Network for screenshots | RESOLVED — media.divinedunlop.com, api.fontshare.com and cdn.fontshare.com reachable; Chillax loads in the previews |
| K6 | 13 Dec | Botanic | Rev 18 bundle headers still read "Revision 17"; default `products` list names test IDs | NOTED — Botanic not touched |
| K7 | 13 Dec | both | "Ask For Advice" / "Contact Us" target (Individual Guidance, custom size) is not named in BC06 | **RESOLVED 13 Dec (owner): https://divinedunlop.com/contacts** for Ask For Advice and Need A Different Size |
| K8 | 13 Dec | Bio Dual | Light / Safe lower limit: BC06 says Light under 60 kg, no lower bound. Built with 30 kg as the lower edge of the guide (same as Bio), below it → Individual Guidance | **RESOLVED 13 Dec (owner): same systems as Botanic Dual Plush, without Extra.** Weight only, 30–250 kg: under 60 Light Mix (Medium + Soft), 60 to under 95 Safe Mix (Firm + Medium), 95 and above or outside → Individual Guidance |
| K9 | 13 Dec | Bio Dual | No test product for Bio Comfort Dual (Bio Comfort has 881153238, disabled) | **RESOLVED 13 Dec (owner): no test product.** Plan: offline preview for the owner, then installation straight on the live products, only on the owner's explicit word |

## Latest milestone (13 Dec 2026)
- Implemented: loader 2.7 for all models; BC06 extraction; BC06 engine for both models inside the approved Botanic host; Dual Plush steps Firmness Mix and Cover Finish; offline preview; functional tests
- Commits on `claude/bio-comfort-bc06`: `8c24c46` loader 2.7 · `a26939c` extraction · `4b4f95f` cropped gallery photos · `444d5d8` engine and build · `a5d7c61` preview and tests · `deb34ab` build output
- Visual check (Playwright screenshots against BC06 pages): Quick Answer, Full Explanation, Standard View, Natural Support groups, All Topics (p.193), Gallery overview (p.205) and view, A Closer Look, Size, Firmness, Cover, Review; Dual: Quick Answer, Firmness Mix (p.202), Cover Finish (p.204), Review
- Tests: loader 17/17; TV 67/67 (13 Dec, after the owner decisions; Bio 34 incl. the 1440-pair Botanic Original grid, Dual 33) — every question and both tabs, Next order, gallery and keys, view switch, two-way option sync, simulated bag, firmness guide edges, tablet widths 1180×820, 1024×768, 820×1180
- Not done / next: owner review of the offline previews (`preview/build-standalone.mjs`); BC07 Overview start screen (analysis sent 13 Dec, awaiting approval); then, only on the owner's explicit word: upload of `dist/`, pointers in live products 644897086 / 775209253, loader v2.7 in the Custom JS field

## 14 Dec: Welcome screen (BC07 + BC08) and the choices reworked (owner's notes on the preview)

- **Welcome / Overview is now the first screen of the television** (replaces the start on Discover; Bio had no intro animation of its
  own, the Botanic intros are untouched). BC08 layout in its own 1560 × 930 frame:
  - header: Explore · Gallery · All Topics · Experience TV / Standard View;
  - hero photo with two points (Bio: Waist, Shoulder; Dual: Topper, Mattress) and the link See Inside The Mattress / Explore Both Layers;
  - Comfort · Adaptation · Support with the capsule-core photo (Air Channel, Flex Gap);
  - Quick Answer in place;
  - In Depth opens the same question in the television, Full Explanation;
  - Explore in the band brings the Welcome screen back with the point still open.
- **Your Selection beside the product, always**: simple dropdowns fed by the shop's own options (Size, Depth or Finish, Cover); Firmness / Firmness Mix as words to tap with Help Me Choose; the next open choice is marked; price and Add To Bag are the shop's own. Nothing is preselected.
- **Choosing (owner, 14 Dec)**:
  1. Depth: the owner's body-on-mattress line drawing, the mattress drawn to scale at 23 and 26 cm, the other depth as a dashed line.
  2. Firmness: the Soft / Medium / Firm cards choose too, not only the buttons below them; the Dual mix cards choose.
  3. Covers: the four fabrics shown as their textures (the same texture pictures as the Botanic covers).
  4. One choice leads to the next: a step opens the next open step by itself, and the last one ends at the Review with Add To Bag.
- Texts: BC08 wording on the Welcome screen; BC07 wording for the point answers. Photos are the owner's originals from BC07, in `bio-comfort/assets/`; 32.webp is cropped above its burnt-in line of text.
- Not done in this round: portrait tablet (768 × 1024) has no stacked layout of its own yet; it is the same frame, scaled.
- Build 14 Dec: `bio-comfort-tv-50f5befe109daef1bc9a.js` (96 media), `bio-comfort-dual-plush-tv-da75481a6477aaeafa48.js` (97 media). Private previews republished (owner only): Bio https://claude.ai/artifact/7NQFAsrzJ4RpLHn2r1kJiZ, Dual https://claude.ai/artifact/MESfqNZnYR5ygPQ52sw5xE.
- Tests 14 Dec: new sections 8 (Welcome) and 9 (choosing). `DD_FAST=1` skips only the 1440-pair table while iterating. Full run: **124 passed, 0 failed** (Bio and Dual, incl. the 1440-pair table).

## 14 Dec (2): natural latex is always on the screen (owner's corrections)
- The **Synchroniser** is always named for what it is: a seven-zone sheet of natural latex. Every text that names it says so (the first mention is made explicit when the book's words are not already beside it); the Synchroniser pages also carry the line "The Synchroniser: seven zones of 100% natural latex". Drawing labels and the book's question titles are as the book has them.
- **100% natural latex mattress is on every screen**: the header line under the name (bold) in the reading and the steps, the A Closer Look header, the Welcome kicker, the Your Selection panel (both the Welcome one and the one beside the steps), the Review line, picture alts and the television's accessible name. The Welcome screen explains the Dunlop process in one line (the book's own words: natural latex turned into resilient foam).
- Tests: section 10 (every screen, Standard View, the Synchroniser page). Full run **129 passed, 0 failed**.

## 14 Dec (3): the micro films (owner: seven zones, natural origin, ventilation were missing)
- The three short films the Botanic television already shows are the shared files on `media.divinedunlop.com/videos/` (A005 `natural-latex-7-zone-spinal-alignment.mp4`, A007 `natural-latex-milk-to-foam-origin.mp4`, A006 `natural-latex-airflow-ventilation-channels.mp4`; 910 × 512, no sound, index first, 0.9–1.8 MB). Checked before use (CLAUDE.md): frames viewed, generic natural latex / Dunlop Technology, no Botanic branding. **Nothing is uploaded**: the television only points at them.
- Shown small (240 × 135 in the 1440 frame) and muted in the free part of the left column, with a pause button and a one-line caption; the same element stays while the topic stays. They never sit over a picture or a text. Reduced-motion: they do not start by themselves.
- Where (same question numbers in both books): seven zones = Synchroniser / Dual Plush topic and Natural Support, Seven Zones group; origin = Nature & Design "Where Does Natural Latex Begin?" and Quality "Natural Dunlop" / "From Sap To Foam"; ventilation = the Ventilation topic. Not on the Welcome screen, the steps, the gallery, A Closer Look or Standard View.
- Preview copies of the three files: `bio-comfort/preview/micro/` (sha256 starts fb39b8cb7f734608, 54d4bf667e1b294f, 2605b1cf1186521b). The preview shim turns them into blobs so that they play in the viewer.
- Tests: section 11. Full run **171 passed, 0 failed**.

## 14 Dec (4): open channels (owner: the capsules are channels with a capsule, not jars with a bottom)
- **The fact (owner):** every capsule and the whole core have breathing channels from the top surface to the underside, across the core from edge to edge. It is the strongest ventilation system of the mattress. The book's line drawings showed each capsule with a small pocket that was closed at the top by the head's outline and ended, rounded, a third of the way down.
- **Drawings:** `tools/open-channels.py` finds the pockets in the core drawings of both books (28 drawings, 177 channels) and redraws each as a channel: outline opened at the top, walls down the whole depth, outline opened at the underside with a short fading stub. Heads, the narrow gaps, arrows, dimension bar, leader lines and the panel stay as the book has them; a leader dot that stood inside a channel is slid along its own line to just beside it (the base is solid latex). Result: lossless PNG in `assets/core/` (flat colours; no codec risk in Safari), used by the build in place of the originals. Photographs are never touched. The narrow flex gaps between the heads still end where the book ends them: **not changed, to be confirmed by the owner**.
- **Words:** seven sentences of the book (Capsule Core "18 cm Core" and "Central Channel", Ventilation "Three Pathways" and "Inside The Latex", the study "Where The Air Can Move") now say that the central channel runs the full depth of the natural latex core, open at the top surface and at the underside. Each is an exact replacement in `build-bio.mjs` (`CHANNEL_TEXT`); the build stops if a sentence is not found.
- **Tests:** section 12 (the drawing is the opened one; the pixels of each channel are channel colour at the top, middle, bottom and underside; the latex between channels stays solid; the words). Fast run **182 passed, 0 failed**.

## 14 Dec (5): the owner's fourteen corrections (nothing published)
- **Synchroniser (Bio Comfort only):** rewritten (`src/content.mjs`, topic Synchroniser, four questions). Same firmness as the mattress, part of the concept; its first job is balancer and synchroniser; its second, optional, is a little more adaptivity and softness inside the same firmness (fine tuning, "comfort in the comfort"); more support = turn the mattress over, no unzipping; it is separate from the core, so it is one more highly ventilating layer beside the capsules. A fourth tab on the Welcome screen (Bio only). **Dual Plush has none:** its "Two Parts" explanation says the topper does that work at a higher level.
- **Welcome:** a dark band under the hero says "100% natural latex. No hybrids." with, in small type, solid latex throughout, made only in Europe, certified for the UK and EU, bought directly from the manufacturer, custom made to order. A white button "Enter The Experience TV" opens the first question of the television. One capsule is outlined (the square tile, head and opening, as drawn by the owner) and lifted out of the core photo. The cover row now shows the four fabrics as pictures (same as the cover step).
- **Certificates / Europe:** the Quality question "Standards" is replaced by "Certificates" (OEKO-TEX Standard 100, ECO-Institut, Hohenstein, Siemens monitoring, ISO 9001/14001/OHSAS, Eurogarant) and a new last question "Made Only In Europe" (three plants, German factory, UK depot, latex milk from Indonesia). Wording = Botanic Revision 18 (name changed). **To confirm by the owner: that every Botanic certificate applies to Bio Comfort.**
- **Delivery:** the first three Delivery questions and a new last one are Botanic's (custom made to order, 20 Days Delivery from the confirmed order, buy directly from the manufacturer, packaging, never rolled, seven delivery steps, delivery included, installation). Same text for both models. Dual Plush keeps its own "Topper On Top". "Custom made to order, 20 days" also appears in the Review.
- **No dead ends:** the gallery, every enlarged view and every study have a close button (X) and Escape; the enlarged view shows a placeholder at once (the large file is decoded behind it, so it is never blank), a caption, "Read About This Image" and "Return To Gallery". A question without a link shows no empty link row. Every route of both models was visited (178 / 182): none without a way out.
- **Capsule photographs:** three of the owner's pictures are appended to the gallery (19 views): the core photo, the 3D capsule bodies, the channels between capsules. Their topic buttons open Capsule Core, Ventilation and Central Channel.
- Tests: section 13; full run **225 passed, 0 failed**.
- **Welcome, second pass (owner, 14 Dec):** the dark band is gone. A light line under the hero: **100% Natural Latex** large, then thin and bold words in contrast: No Hybrids, only pure solid latex foam (no other kind of materials); EU – UK manufacturing process; directly from the manufacturer; custom made to order. The capsule is now a soft mask: a pale blue tint and a thin glowing edge over the capsule, the rest of the photo slightly veiled, and the lifted copy beside it. Fast run 224 passed, 0 failed.
- **Welcome, third pass (owner, 14 Dec):** (1) the capsule is now only coloured: one transparent blue tint that follows the donut head and its opening (feathered edge, soft glow outside it, the rest of the photo slightly veiled, the capsule still shows through). No outline, no lifted copy, no dotted lines. (2) The button reads **Explore Deeper**; "Experience TV" is our own term and is no longer shown on the Welcome button. (The view switch and the host box still say Experience TV / Standard View, as inherited from Botanic: open question to the owner.)
- **Delivery, corrected (owner, 14 Dec):** the owner does not want Botanic's interface, only Botanic's information in the BC06 interface. The Botanic-style pages and the Delivery chip were removed. Delivery is again the five BC06 questions (Made To Order, What To Expect, Delivery Journey, Bed Base, Installation) with Quick Answer and Full Explanation, and now carries all of Botanic's information: made to order and 20 days, direct from the manufacturer, packaging, never rolled, two-person team, the seven delivery steps one by one, delivery included, and all six installation topics (including turning the mattress monthly: open question for Bio). Same text for both models.
- **Fourth pass (owner, 14 Dec):** (1) **Synchroniser is no longer a topic of the main menu (Bio Comfort).** It is part of the product description and of the construction story with the capsules, and of the adaptation story: Discover "In One Mattress" gets a section "A Seven-Zone Synchroniser"; Capsule Core gets the question "The Synchroniser" (7th); Cloud Comfort gets "Comfort In The Comfort" and "Need More Support?" (7th, 8th); Ventilation gets "A Breathing Layer" (5th). The Welcome "Adaptation" tab names the Synchroniser and links to Capsule Core. The Welcome Synchroniser tab is gone. Bio Comfort now has 11 topics / 67 questions (`moveSynchroniser()` in `build-bio.mjs` re-points every link, gallery entry, study, micro film and step page); the All Topics page is rebalanced for 11 topics (Ventilation · Covers & Care · Quality / Natural Support · Delivery). Dual Plush is unchanged (12 topics, its own "No Synchroniser Here"). (2) **"Explore Deeper"** is a white pill with a navy arrow disc on a deep navy plate (no blue fill). (3) **Capsule:** only the shaped head (donut) is tinted, in a very pale snow blue; the foundation under it is a separate, even paler tile tint; both feathered, no outlines. (4) **View names:** "Experience TV" is internal and no longer shown; the two views are **Interactive View** and **Classic View** (header, Welcome switch, shop box wording, aria labels). Easy to change in `src/engine.js` and `build-bio.mjs`. (5) The left-list "extras" link was squeezed by a dead `.xb` rule: removed; long lists (7+) use slimmer buttons. "Turn it every month for the first six months" stays (owner: yes). Fast test **226 passed, 0 failed**; the full test has not been rerun since the first batch of corrections.
- **Capsule, all details (owner markup, 14 Dec):** the owner sent the capsule with the foundation outline in red and its side walls and rim scribbled in dark blue. The red line is exactly the foundation tile used in `extract()`. A third, delicate tone now follows the side walls and rim around the foundation (a 30-unit band, feathered, between the tile and its outward offset), besides the head tint and the foundation tint; the veil outside the capsule starts beyond the walls. Fast test 226 passed, 0 failed.
- **Explore Deeper, lighter (owner, 14 Dec):** the heavy navy plate is now a fine graphite outline (2.5 units) around the white pill, with a thin blue glint that travels around the border (CSS-only rotating conic gradient, 6 s; static under reduced motion); softer shadow. Fast test 226 passed, 0 failed.
