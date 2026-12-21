# Orthopaedic Coconut Coir · Revision 10 review package

Branch `claude/orthopaedic-r10` (from `claude/orthopaedic-r09`). **Nothing is published.** Live today is Revision 09.1. Publishing needs Martin's explicit word for this revision.

Brief (Martin, 21 Dec 2026): in the DEPTH choice of the Orthopaedic Coconut Coir model use only the three pictures of "Choose Your Orthopaedic Mattress Height" (17, 20, 25 cm) as the selecting options, as buttons, optimised technically and visually. Only this model, all its modules. No other change.

## What changed, by place

| Place | Revision 09.1 | Revision 10 |
|---|---|---|
| Interactive View, step "Choose Depth" | A large master picture and a list of three rows | Three **picture buttons** of the same size in one row: the cutaway, "17 / 20 / 25 cm Mattress", inches, price difference taken from the shop, core line, layers, note. Selected = dark card, white ring, tick. The hint "Tap a depth to select it." moved into the header row. The press is the engine's own `data-pick="depth"` handler, so prices, the shop select, the summary and the cart are untouched |
| Classic View, depth picker | Three plain buttons | The same three cards (picture, name, inches, price, core, layers, note). Live buttons drive the shop's DEPTH select; the static no-JS fallback shows the same cards, not clickable. Container query: below 620 px wide the card turns horizontal (picture left, text right) |
| Classic View, picker text | "the Firm Side and, turned over, the Safe Side" (a Revision 09 leftover) | "the Coconut Deck Side and, turned over, the Extra Firm Safe Side" |
| Build | — | The build fails if Revision 09 wording appears in the host strings of `src/standard-view.js` (same list as for the content) |

Not touched: options, prices, SIZE and COVERS, cart, Two Sides, firmness, every other screen, loader, other models.

## Pictures

Source: `source/r10/depth-height-master.jpg` (Martin's original, 2555 × 1689). `tools/r10-depth-media.py` cuts it into three canvases of **identical size 1100 × 745**, the drawings centred and on one base line, the background extended from the crop's own edge colours (26 px feather). The picture's words (title, layer names, note) are **not** in the files: they are live text. Run `python3 -I orthopaedic/tools/r10-depth-media.py` from the repository root.

| Key | Web file (880 × 596, webp) | Hashed name in `dist/media/` | Bytes |
|---|---|---|---|
| depth-17 | `source/media-web/depth-17.webp` | `orthopaedic-af996decf5ec526bd550.webp` | 18 686 |
| depth-20 | `source/media-web/depth-20.webp` | `orthopaedic-e9d972325d322d38b48d.webp` | 18 988 |
| depth-25 | `source/media-web/depth-25.webp` | `orthopaedic-7f7a7024dee6553fd3b8.webp` | 29 850 |

Print-quality 1100 × 745 versions: `source/media/depth-*.webp`. Alt texts: `src/r10-content.mjs`.

Observation on the delivered picture: the drawn heights are about 1 : 1.10 : 1.34, the true heights 1 : 1.18 : 1.47. Kept as delivered. The layer names are the owner's ("Surface Latex Foam", "Safe Latex Foam", …), not "Dunlop latex"; to be aligned only if Martin asks.

## Layers shown (owner's text, validated by the build: layers add up to the core, core + 2 cm = depth)

| Depth | Core | Layers |
|---|---|---|
| 17 cm | 15 cm | 4 Surface Latex Foam · 5 Coconut Coir · 6 Safe Latex Foam |
| 20 cm | 18 cm | 4 · 5 · 9 Safe Latex Foam |
| 25 cm | 23 cm | 4 Surface · 5 Coconut Coir · 3 Intermediate Latex Foam · 3 Additional Coconut Coir · 8 Safe Latex Foam |

## Files

`src/r10-content.mjs` (content), `src/r10-engine.mjs` (two counted TV patches), `src/ortho-r10.css`, `src/standard-view.js` and `standard/build-standard.mjs` (Classic cards), `build-ortho.mjs` (wiring), `tools/r10-depth-media.py`, `source/r10/`.

Build outputs: `dist/orthopaedic-tv-a66b1d1248fab7011bb8.js` (342 556 B, 28 media), `standard/dist/orthopaedic-description.html` (108 999 B, 108 752 characters, sha256 `156cdadc…`), `dist/manifest.json`.

## Tests (offline preview, simulated shop, no orders, Add to Bag never pressed)

- TV: click on 20 cm → card pressed, depth 20, shop select "H - 20 cm", price follows; Enter on 25 cm works; the screen moves to Covers as before; desktop 1560 × 1110 and iPad Pro 11 portrait without page errors or overlap (cards 226–631u, text ends 764u, buttons 793u).
- Classic: 17 / 20 / 25 clicks drive the native DEPTH select (+£99 / +£150 / included); desktop, iPad and a 700 px window without overflow; static cards on iPhone 13 (321 px) without overflow or broken pictures.
- Full regression on the rebuilt preview (21 Dec 2026): `combo.cjs` 264 / 264 combinations in sync, 0 errors; `crawl.cjs` 4 shards, 0 page errors; `classic.cjs` no errors, no horizontal overflow on phone. Build guard for the host strings proven (an injected "Firm Side" fails the build).

## Publishing (only on Martin's explicit word)

1. Bridge branch with four jobs: three media files and `orthopaedic-tv-a66b1d1248fab7011bb8.js`; draft PR → ready → merge → workflow; compare served files byte for byte.
2. Ecwid description of product 644846882 with `standard/dist/orthopaedic-description.html` (upload ticket, verify, preview, apply `APPLY_PRODUCT_644846882`); stored copy is compared after Ecwid's `&amp;` → `&` normalisation.
3. Live checks: desktop TV, Classic, iPhone, a depth pick in the shop's select, the other four models.

## Rollback

Description: `standard/dist/orthopaedic-description.ecwid-stored.html` (Revision 09.1 as stored) or the bridge backup `product-644846882-faec5352bbcf5ec1d1fbd8cc.json`. The 09.1 TV file stays served; the page pointer returns with the description.
