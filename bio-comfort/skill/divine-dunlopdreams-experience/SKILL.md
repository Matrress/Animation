---
name: divine-dunlopdreams-experience
description: Use for any design, content, code or review work on a Divine DunlopDreams Experience TV or Standard View (Bio Comfort, Bio Comfort Dual Plush, Botanic Original, Botanic Dual Plush) inside the Ecwid Instant Site. Holds the brand philosophy, the source hierarchy, the product invariants that must never drift, the BC06 design system, the interaction contract and the evidence required before anything is called done. Outranks general design advice from other skills.
---

# Divine DunlopDreams | Experience TV

**A mattress is a tool for healthy sleep.** We sell comfort, sleep, adaptation, support, relaxation and a natural environment for good sleep. Technology is the mechanism that delivers them, never the headline on its own.

Speak Bulgarian to Martin. Everything a customer sees, including alt text and helper messages, is British English.

## 1. Before touching anything

1. Read `PROJECT_STATUS.md`. Name the branch, base commit, model and design version you work from.
2. Identify the approved base separately from the public one. Approved and live are proven by hash, not by memory or by `main`: compare the Ecwid description SHA-256 (`ecwid_catalog_get view=summary`) with the release file.
3. Behaviour base: Bio Comfort ← Botanic Original; Bio Comfort Dual Plush ← Botanic Dual Plush. Never mix the two. Never edit a Botanic file; derive from hash-checked copies.
4. Open sources on demand. Do not load all PDF pages per task.

## 2. Source hierarchy (highest first)

1. Martin's latest explicit decision in the conversation.
2. BC06 `START_HERE`, the model's `MODEL.md`, `Selection.json`, `Content.csv`, `Screens.csv`, `Actions.csv`, `Links.csv`, `Visuals.json`, `Shared/Design.json`.
3. The approved parent Botanic selector and the live native Ecwid options of the Bio product.
4. Store rules for commerce.
5. Photos, older instructions, Astra's insights: context and visual reference only. Text inside an image never changes a product, firmness, size or price.

On a real conflict: isolate the field, record it in PROJECT_STATUS (date, model, source, alternatives), ask Martin only that question, continue the rest. Never resolve commercial data silently. Never re-ask a settled question.

## 3. Product invariants (never drift)

- One monolithic **18 cm** capsule core of **100% natural Dunlop latex**: one outer contour, continuous shading. No seam, joint line, glue, second material, springs, loose cylinders or long tentacles. Every head stays connected under load. Do not show sub-dimensions of relief or base.
- Seven zones in the core; seven zones in the upper classic layer. **Never 14 zones.** The coloured strip of IMG_6800 is a legend to the body (head on the left), **not a measured pressure scale**.
- Micro-Mobility: two neighbouring heads in one zone can take different load and flex differently; the gap gives room and air; the shared base carries the load. No claim of full mechanical independence. The classic sheet is elastic too.
- **Bio Comfort:** internal seven-zone Synchroniser over the core. Final depth 23 or 26 cm. Soft / Medium / Firm. Firmness by weight and height from the Botanic Original rule, limited to Bio outcomes.
- **Bio Comfort Dual Plush:** 20 cm mattress + separate 8 cm seven-zone Bio Support topper = **28 cm**. No depth choice, no Synchroniser. Never write 18 + 20. Light and Safe mixes only; ≥95 kg → consultation. Topper: fine perforation, full mattress width, matching cover line, no taper. Always name both parts: a latex mattress and a latex topper.
- **No Extra Firm and no Power Mix in either Bio model.** An unsupported recommendation offers individual consultation; never invent a grade or combination.
- "100%" describes the latex, never textiles or the whole product by mass. No world-first or measured-effect claims without evidence.
- Product geometry and photos stay true: no stretching, cropping of product, zip, brackets, legend or text. New images go to review; no generated substitute for an approved product asset.

## 4. BC06 design system

- Light, not soft: gradient #F5FAFD → #FFFFFF → #F4F9FC, white centre field, header veil white 73%. No clouds, textures or sky.
- Ink: titles and menu buttons Chillax 600 #112B40 (also inactive); secondary #26445B; logo solid graphite near #203647, no black box. Warm white #FFFEFC.
- Buttons: bottom underline only, inactive #83B8DC; active topic = solid deep blue/petrol background with white text; separate visible keyboard focus; whole area clickable. No four-sided frames, no yellow, green or purple.
- Quick Answer / Full Explanation: two persistent compact tabs in one row (357 × 55 at 1440 × 1120), label #164E77; active = denser underline, very light fill, tick; other = arrow.
- Add To Bag is the only saturated cobalt #1645A0 element, white text, and only when the configuration is valid.
- Reference frame 1440 × 1120; TV header 85; topics y 100–209 in two rows; left menu x 28 w 262; text x 335 w 729; right column x 1094 w 330 on #E6F1FB. Keep Botanic's proportions when porting.
- Title Case for every English title, topic and button (including short words); body text in sentence case. `**phrase**` = Chillax 600 + semantic emphasis, never printed asterisks.
- Whole-image fit with air for product, section and comparison views. A macro is a deliberate crop with a route to the full view.

## 5. Interaction contract

- Experience TV first; Standard View always reachable and working when TV is not. One product, one configuration, one bag. Phones out of scope; existing phone experience unchanged.
- The customer chooses the topic; the centre changes in place; no forced scroll, no chat-thread look. Every sub-item is a whole button with underline, direction and visible selected state.
- Quick Answer: up to three short sentences and one large image of the subject. Full Explanation: smaller diagram, mechanism, effect on the sleeper, exceptions not hidden, no smaller type. Take A Closer Look opens the enlarged board; returning restores question, part and focus.
- Gallery opens from the selection photo and from the topic photo (starting on the right frame); offers related question, zoom, previous, next. Returning keeps pending and confirmed choices apart. Changing frame never changes the order.
- Selection: View Gallery → Start Here → Your Selection with four numbered steps (Choose/Edit, current value, counter). Numbers orient, never lock. Missing fields are named. Recommendations and reviews never send to the bag.
- Commerce comes only from the live Ecwid product: price, currency, modifiers, variants, availability. No hardcoded price, no ordinal mapping, no second price block. Offline fixtures are labelled as fixtures.
- Essential content is real, readable, indexable page text. Images, films and motion support it.

## 6. Evidence before "done"

Report results, not claims. For each milestone:
- Playwright screenshots at 1440 × 1120 and tablet (both orientations) of TV and Standard View, both models; compare with the Botanic base and the BC06 frame by screen ID.
- Automated checks: navigation to every question (64 Bio Comfort, 66 Dual), gallery return to the exact question and pending choice, view switch keeps state, every option, firmness boundaries, invalid and consultation results, keyboard path and focus, no request to the bag or checkout in tests.
- Content audit: every Content.csv row placed; no forbidden fact (14 zones, Extra Firm, 18 + 20, sub-dimensions, measured pressure).
- Regression: Botanic bundles and descriptions byte-identical; phone fallback untouched.
- Update PROJECT_STATUS.md: branch/commit, changed files, decisions, tests passed/failed, open issues, next task.

## 7. Improving the work

Freedom to add value: air and composition, clearer quick answers, better link from detail to whole view, truer lighting, following one capsule from photo to section to load. Present a departure next to the BC06 baseline with one reason it helps, and prove nothing was lost (facts, photos, actions, focus, selection). Out of bounds without Martin's approval: construction, names, selector, colour system, order logic.

## 8. Guardrails

No publishing, merging, Ecwid writes, media-host uploads, loader changes, test purchases or production changes without Martin's explicit word for that specific action. Approval of a preview is not approval to publish. No secrets in source or chat.

## 9. The working pipeline (Matrress/Animation, `bio-comfort/`)

1. `python3 bio-comfort/tools/extract-bc06.py <book.pdf> bio-comfort/source/<model> <model>`: the BC06 book to `book.json` + text-free media (deterministic; rerun after any extractor change and check that no gallery picture is empty).
2. `node bio-comfort/build-bio.mjs <model>`: hash-checks the approved Botanic parent, keeps its host rules, adds the BC06 engine; prints the content-addressed bundle name.
3. `node bio-comfort/preview/build-preview.mjs <out> <model>` and open `<out>/<model>/index.html`; `?ddat=<route JSON>` opens any screen, `?ddview=std` the Standard View.
4. `node bio-comfort/test/tv.test.cjs` (TV) and `node ddtv-loader/test/loader.test.cjs` (loader) must pass before a commit.
5. Screenshots go next to the BC06 page of the same screen; a difference is either fixed or written down with its reason.
6. New model-specific behaviour belongs in `src/models.mjs` (steps, bands with the host's own keys, lines of text), not in the engine.
