# Build playbook: how every new model is built

Use this file for every new mattress model (TV, standard view, phone TV, description, pointer, test, preview). It collects the rules already agreed with the owner. When a rule here and a one-off request conflict, the request wins for that model only, and the conflict is written into that model's register.

## 1. What the owner supplies (intake, one message)

Send all of this at once; the build does not start until the list is complete:

1. **Visual identity:** palette (hex values with names), the two or three accent colours, the font (only Chillax is approved unless told otherwise), and the logo or mark if any.
2. **Gallery photos:** the files, each with a short label ("Latex roll", "Cores", "Zones"). Photos may be replaced or removed; product page photo deletion is done by the owner.
3. **Text:** the product name, intro, the topics, the facts. Plain English, British spelling, metric units (mm, m, cm, kg, m²) with imperial in brackets where the shop already shows it.
4. **Model facts:** sizes and prices (the shop's own options), depths, firmness mixes or equivalents, covers, finishes, delivery, warranty, certificates. Anything not in the text is not invented; it is asked for.
5. **Product IDs:** the live product, the test product, and whether a pointer is needed for an existing product.

If an item is missing, ask for that item only.

## 2. Decision hierarchy (agreed)

1. Revision of the current build rules (this file, REGISTER.md).
2. The owner's latest specification for this model.
3. The logic of Botanic Original (structure, selection, loader, behaviour).
4. Older content for the same model.
5. Our own design decisions, written into the model's register.

Inheritance first: everything is taken from Botanic Original except the colour identity. Adaptation only where the model needs it. Innovation only where it is valuable and written down.

## 3. Structure (the same for every model)

| Part | What it is | Source |
|---|---|---|
| TV module | Compact guided view, Shadow DOM, one bundle `<model>-tv-<20 hex>.js` | `build.mjs` derives it from the vendored, hash-checked Botanic bundle |
| Standard module | The shop's own page with the description, the topic bar, the gallery and the selector beside the text | `src/patches.tv.mjs` (host) and the description |
| Phone TV | Its own bundle `<model>-phone-<20 hex>.js`; four to five steps; no weight or height input | `build-phone.mjs` with `src/phone.views.js` |
| Assist add-on | `<prefix>-assist-<20 hex>.js`, one source for every model: keeps the selector beside the text and asks phones to turn sideways | `src/assist.js`, `build-assist.mjs` |
| Description | One file per product; the pointer lists the TV, phone and assist files | `build-description.mjs`, `make-paste-*.mjs` |
| Loader | The shared site loader (`LIVE` list, `?ddtv=test`, `?ddtv=off`). Changed only with its own approval | Ecwid Custom JavaScript |

## 4. Standards that always apply

**Product and shop**
- Product IDs live in one place per model (`src/native-options.json`). Nothing else hard-codes them.
- The TV reads the shop's options by name, never by position. Prices are read back from Ecwid's own price element.
- Build stops if the native options no longer produce the expected combination count, or if a mix or finish cannot be matched.
- Never price on our side. Never change the shop's bag, checkout, Packlink or the commercial product without a separate, written approval.

**Visual**
- Chillax only. Square corners with round corners (no pills). Every style stays inside the TV's Shadow DOM; no global CSS or JS.
- A screen never shows the same picture or visual twice (owner's rule).
- Selection cards and the information blocks are drawn from the owner's approved drawings; SVG finishes are baked into plain paths (Safari-safe).
- Contrast is checked on hover, selected and focus states everywhere.

**Selection behaviour (the approved chain)**
- Five steps: Size, Depth, Firmness, Covers (fabric, then Cover Finish), Finish. Any start point works.
- Each step moves to the next only after the customer confirms; a scroll never cancels the move.
- Size families stay closed until the customer taps one or chooses a size. Only the chosen size's family opens.
- The "Your selection" strip shows the five steps, the current one ringed, and one "Next" button.
- Nothing changes the customer's choice automatically.

**Layout and devices**
- Beside the text: the selector column is sticky, never taller than the window, and scrolls inside itself. Add to Bag stays reachable.
- Upright phone: a slim bar with the count, the live price and the next choice; the selector opens as a sheet.
- Phone turned sideways: the column sits beside the text again. The turn-your-phone card is shown only upright on phones, once per upright spell, and "Got it" silences it for the session.
- Layers stay below the site's cookie notice (z-index 1490 and under).

**Language and copy**
- Customer-facing text is British English. The chat with the owner is in Bulgarian.
- Units: metric first. No claim that is not in the approved text or the owner's facts.
- Do not invent certificates, lifespans or numbers. The Quality chapter comes from the approved facts only.

**Pointer and loader**
- The pointer carries: `data-ddtv-v="1"`, the model, the channel (`test` or `live`), the product ID, and the TV and phone lists (the assist file is appended to both).
- Exactly one pointer per description.
- The loader must find each listed file, or it falls back to the plain page. Publish the files first, paste the descriptions second.

**Delivery**
- One file per paste. The owner never assembles parts. Each deliverable is complete: copy, paste, save.
- Name files so the place is obvious: `1-<MODEL>-<PRODUCT_ID>-product-description.html`, `2-…`, `3-LOADER-…`.
- Only the test product (881185369) and `?ddtv=test` see new work first. The live product changes only after the owner's word.

## 5. Gates (in this order; a gate that fails stops the build)

1. **Intake complete** (section 1).
2. **Build:** `build.mjs`, `build-phone.mjs`, `build-assist.mjs`, `build-description.mjs`, `make-paste-*.mjs`. All must print "built".
3. **Preflight:** `node test/preflight.mjs` answers READY for every file (200 and the right content type). Media must already be published.
4. **Local tests:** the flow, bag, phone, families, chain and assist tests run against the local preview (`preview/build-preview.mjs`) and pass.
5. **Live read-only checks:** `test/assist.cjs` on the live pages, with no bag change.
6. **Owner's word:** merge the media PR and paste the descriptions only after "Публикувай" in this chat.
7. **After paste:** the owner says it is saved; then the live checks run again on the real product and the test product (`?ddtv=test`).

Each gate's result goes into the model's register with its evidence level (E1 simulation, E2 live read-only, E3 test product, E4 real devices).

## 6. Known limits (say them, do not hide them)

- Real Safari, Firefox and real phones are not tested by this workspace (Chromium only). Mark them E4 until the owner checks.
- The bridge can only publish media after a merged PR; the shop description write needs its own server approval. Never bypass a fingerprint check.
- Gallery photo deletion is done by the owner in the shop.
- Old anchors on the product page (external links to section IDs) may change; list them in CONFLICTS.md when the model is replaced.

## 7. Checklist before a model is called ready

- [ ] Intake complete and written into `src/` (palette, text, facts, product IDs)
- [ ] Every rule in section 4 is either met or listed as an open question in CONFLICTS.md
- [ ] Gates 1–5 pass; results recorded with evidence level
- [ ] Paste files built, one per place, with one pointer each
- [ ] Owner's word received before any merge or paste
- [ ] Register updated with the revision, the new file hashes, and what was not tested
