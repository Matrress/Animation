# Botanic Original: the Dual Plush working functions (install kit, owner checklist, rollback)

Status (6 Dec 2026): **built and tested locally. Nothing is published, merged or applied.** Test product **876405767** only.
The live product 831592302, product 775209252, the shared site loader, the Dual Plush files, bridge PR #113 and Animation PR #10 are not touched.
Plan and gap table: `BOTANIC-DUAL-PLUSH-PARITY-PLAN.md`.

## What changed (functions only; Botanic keeps its own values and laws)

| Function | Where |
|---|---|
| Standard Module first; the Compact Module (television) on request; `?view=tv` opens the compact one | `engine/experience-host.js`, `tools/build-experience.mjs` |
| Live pickers in the Standard Module (Size by family, Firmness, Height/Depth, Covers). A picker only sets the shop's own dropdown; the dropdown redraws the picker | `tools/tv-design-preview.template.html` (`stdPick`), host (`stdLive`, `setNative`) |
| Guided selection: after each choice the next one opens, "Next: ... n of 4 chosen" | host (`stdAdvance`) |
| "Your order is ready": Add to Bag turns green, card with Choices, Add to Bag, Checkout, Place order; "Still to choose: ..." before | host (`stdOrder`) |
| Promotions: struck earlier price, new price, "You save £X (n%)" in the Standard card, the Compact price panel and the phone dock. Read only from Ecwid's own two prices; no second price system | host (`ddSave`), template, `docs/mobile/premium/src/graphite.js` |
| Sticky topic bar (Explore / Select & Buy / Top / Compact Module); opening a dropdown opens and shows its topic | `tools/build-standard-live.mjs`, `tools/standard-live.css`, host (`stdFocus`, `stdJump`) |
| Standard gallery: script-free lightbox without the television, the television's own lightbox with it | `tools/build-standard-live.mjs`, host |

Botanic laws kept: four native options (SIZE 23, Depth 3, Firmness by body weight 4, Covers 4; 1,104 free combinations); Extra Firm stays the **specialist link** (Orthopaedic Coconut Core), never a native pick in the pickers; the firmness picker shows **no second set of numbers** (the ranges are the shop's own, in its FIRMNESS selector); every approved sentence of the Standard description is unchanged (checked word for word, in order, by the build).

## Files (prepared in `dist/parity-kit/`, git-ignored build output)

`node tools/build-phone.mjs --out=dist/experience-next && node tools/build-tv-design-preview.mjs && node tools/build-experience.mjs --out=dist/experience-next && node tools/build-standard-live.mjs && node tools/build-parity-kit.mjs`

| File | What |
|---|---|
| `ddtv/botanic-tv-<20 hex>.js`, `ddtv/botanic-phone-<20 hex>.js` | new content-named bundles (the old ones stay on the host untouched) |
| `description-with-pointer.html` | the live Standard Module description, the pointer line first (under 100 000 characters) |
| `pointer.html`, `MANIFEST.md`, `pictures.txt` | the pointer, sizes and hashes, the 25 media addresses (all 25 answer 200 on the media host today) |

The two bundles are **not yet on the media host** (they return 404 until the DDTV publisher has run). The pointer must not be applied before that.

## Order of installation (each step needs your word)

1. A bridge job for the two bundles (new names; a separate pull request; I do not push to the Dual Plush branch). Merge only after a technical check of every job against its manifest.
2. After the media host answers 200 for both files with the right SHA-256: a fresh fingerprint for 876405767, then the description `description-with-pointer.html` is applied (Ecwid admin, HTML mode, or the bridge's staged upload). The current v33 stays the fallback.
3. Open the test page with `?ddtv=test` and run the checklist below.

Product 876405767 is in the live loader's LIVE list, so after step 2 every visitor of that test page gets the new build. That is the single moment of exposure.

## Owner checklist (safe test, no order)

1. Open the test page. The **Standard Module** shows first, with the topic bar. "Compact Module" opens the television; "Standard Module" returns.
2. Choose a size from a family, then Firmness (Soft / Medium / Firm), Height, Covers, using the cards. Look at the shop's dropdowns beside the text: each shows the same choice. Change a dropdown: the card follows.
3. After each choice the next section opens ("Next: ... n of 4 chosen"). After the fourth, Add to Bag is **green** and "Your order is ready" appears.
4. In Ecwid create a promotion (10 / 15 / 20 %) for the test product: "Your price", the struck price and "You save £X (n%)" appear in the Standard card, the Compact price panel and the phone dock. Without a promotion nothing about saving appears.
5. Press **Add to Bag**, open the cart: the price is the new price and the four options are in the line. **Stop here. Do not press Place order.** Clear the cart.
6. Switch off JavaScript or open with `?ddtv=off`: the description is still complete, the gallery still enlarges by tapping and closes by a second tap.
7. iPad (portrait and landscape) and iPhone: the same, and the phone module opens only on the phone.

## Rollback

Apply the previous description (v33, the Standard Module with the old pointer `botanic-tv-2b5c47ed4c007268dca3.js` / `botanic-phone-891b7570ade806417962.js`). The old files stay on the media host and are never overwritten. Nothing else needs undoing: no loader or product setting is changed by this work.

## Proven here, and not

Proven (local, simulated Ecwid page with the real bundles): the pickers set the dropdowns and follow them (19 checks, with and without a promotion), the guided step, the order card, the saving line in the Standard card and the phone dock, the topic bar and the switch, the gallery with and without the television, no picture twice on one screen (64 panels), no pill-shaped action in the Standard and Compact modules, 4.5:1 text contrast at rest and on hover (101 states), 214 design rules, the offline suites (smoke, embed, model-reuse, central-loader, loader-gate, price-promo-contract, sync-contract and others).

Not proven from here: Ecwid's real promotion markup (no promotion is active; the engine's selectors for it were already tested), Safari, a real iPad or iPhone, the real media host for the new files, the real Ecwid cart with the new description.

## Open items for the owner

- **Firmness numbers differ** between the television's built-in ranges (up to 48 / 49 to 87 / 88 to 114 kg) and the shop's own option texts (up to 47 / 48 to 85 / 85 to 110 / over 120 kg). This is older than this work; the pickers show no numbers so they cannot add a third set. Which set is the law?
- The phone module's main button (`gx-btn`) is a pill; the Standard and Compact modules have none. Make it a rounded square as in Dual Plush? (Visual law, your decision.)
- Not taken over: the film-on-top layout and the YouTube full-film player (needs Botanic's film id; Botanic keeps its own approved video panels); the analytics layer (off by default in Dual Plush; adding inert code without a decision would only add weight).
