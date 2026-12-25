# Baby & Junior: project status

**Live since 25 Dec 2026** (Interactive View and Classic View). The live files are in `certificates/release/`; run `certificates/apply.py` last on every build. Way back: product-876311857-5eac3eda33f0437d135c51ae.json on the server. The 20 combinations `DD-BJ-BLOCK-…` with quantity 0 are deliberate: they stop pairs that are not made. Safety for cots is not claimed on the page; the owner should confirm testing himself. Product 876311857 (Baby & Junior 100% Natural Latex Mattress), model key `baby`.

## What it is
- `dist/baby-tv-<hash>.js`, `dist/media/`, `dist/manifest.json`: the interactive view (tablet and desktop).
- `standard/dist/baby-description.html`: the Classic View description, with the hidden pointer `#ddtv-pointer` (product 876311857, model baby).
- Two steps only, Size and Depth. Baby Cot sizes offer 10 and 12 cm, Junior sizes 14 and 16 cm. Changing between the collections asks for the depth again.
- Look Inside: the lower cover, the latex core and the upper cover arrive one after another and settle; "Take It Apart" / "Put It Together" repeats it; a tapped part (cover, zip, core, channels) lifts and lights up. Transform and opacity only, each movement 0.55 s, no loops, none under reduced motion. The Classic View does the same with `details` and `:has()`, no script (no arrival there).
- The two covers are the live photograph cut along its zip. The latex core in this one picture is drawn, in the perspective and colour of the live photograph.

## Build
1. `node baby/build-baby.mjs`
2. `node baby/standard/build-standard.mjs`
3. `STD_DESC=baby/standard/dist/baby-description.html node baby/preview/build-preview.mjs <folder>`, then serve that folder and open `/baby/`

The shared engine and the shared bundle are not edited: `src/engine-patches.mjs` and `build-baby.mjs` change them through counted replacements that stop the build when the source moves.
Pictures: `python3 -I baby/tools/media.py <downloads> <shared pictures> baby`. The results are in `source/media-web`, so a normal build does not need it.

## Facts
- Texts: the live shop description of the product. Nothing added to its safety wording.
- Sizes, heights and prices: `fixtures/options-876311857.json`, a copy of the shop's options, used by the build checks and the preview. No price is written in the page; the shop supplies it.
- Pictures: the product's own shop gallery and the earlier Baby & Junior releases of the Animation repository (04a88f44, c3cafc07, b0c161a6).

## Tests (`test/`, Playwright, `node <file> http://localhost:8131/baby/`)
- `routes.cjs <url> <out> <w> <h> <filter>`: every screen, errors, text outside its frame, overlaps
- `combo.cjs`: all 20 valid combinations in both views, prices, changing collection, invalid pairs
- `crawl.cjs <url> <part> <parts>`: every control
- `apart.cjs <url> <out>`: Look Inside in both views, movement times, taps, reduced motion
- `contrast.cjs`: WCAG AA for both views
- `classic.cjs <url> <out>`: Classic View from 320 to 1440 wide, Look Inside, return to the interactive view

## Open questions
1. The shop's Height list still offers 20 pairs that are not made (for example a cot size with 16 cm). They are out of stock; the pages never offer them, but the shop's own selectors do.
2. The shop's search description still has draft wording ("Proposed heights 10 and 14 cm") and the SKU ends in DRAFT.
3. The pillow pictures show a sleeping child; they appear only with "from 12 months".
4. The elasticity film shows an adult bed; it has a caption that says so.
