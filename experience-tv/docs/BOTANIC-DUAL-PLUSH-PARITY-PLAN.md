# Botanic Original: taking over the working functions of Dual Plush

Status: PLAN (6 Dec 2026). Nothing is built, published, merged or applied by this document.
Owner approval (6 Dec): "apply everything you see as innovation in Botanic Dual Plush, here". Functions, not values.

## Scope rules

- Test product **876405767** only. Live product 831592302, product 775209252, the shared site loader, Dual Plush files, bridge PR #113 and Animation PR #10 are not touched.
- Botanic keeps its OWN values and laws: four native options (SIZE 23, Depth 3, Firmness by body weight 4, Covers 4; no Cover Finish; 23 x 3 x 4 x 4 = 1,104 free combinations), its palette, its text, its firmness-by-weight rule, no engineering invented.
- Prices are read only from Ecwid's own price element. No second price system.
- A new bundle only reaches visitors when the pointer line in the description is changed (separate approval and a fresh fingerprint). 876405767 is in the live loader's LIVE list, so the pointer change is the single moment of exposure.

## Gap table (function level)

| # | Function in Dual Plush | Botanic Original today | Work |
|---|---|---|---|
| 1 | Standard Module loads first, Compact Module (TV) is the visitor's option; `?view=tv` opens the compact one | TV first (`view: 'tv'`), standard = Ecwid page | host: default view, switch bar, labels |
| 2 | Live pickers in the Standard Module for every option. They set the shop's own select (input + change), two-way | none | `stdPick` for size (families), depth, firmness, covers |
| 3 | Guided selection: after each choice the next one opens and is marked "Next: ... n of 4 chosen"; at 4/4 the page leads to Add to Bag | none | `stdAdvance` with four steps |
| 4 | Order ready: Add to Bag turns green, card "Your order is ready", four-step strip, "Still to choose: ..." line; read from the shop's own options | TV has "Ready" state; standard has nothing | `stdOrder` |
| 5 | Promotions: struck earlier price, new price, "You save £X (n%)" in Standard, Compact and Phone | struck price and badge only | `price-help` (`ddSave`), three modules |
| 6 | Sticky topic bar (Explore + Select & Buy) with "Top"; opening a dropdown opens and highlights its topic | none | bar in description, `stdFocus`, `stdJump` |
| 7 | Standard description generated from the same content as the TV (one source), with section ids, live drawings, open/closed rules | description built once from the approved text, closed details, no live layer | generator rewrite from Botanic's own approved text and config |
| 8 | Galleries: script-free lightbox for visitors without the TV, richer lightbox with the TV, larger layer, close at the picture corner | compact gallery exists (rounds XLIX to LI), no script-free fallback | fallback + larger layer |
| 9 | Videos: film (or photo) on top with a short "in brief" text, questions collapse below; micro-video loops never open; full film from YouTube only on request | films exist in panels | port the layout rule and the on-request player; needs Botanic's own film ids from the owner |
| 10 | Never the same picture twice on one screen | partly | dedupe rule and test |
| 11 | UI laws: rounded squares (no pills), five type weights, key words bold, hover contrast audit, plain language | R69 to R72 cover accents, key words; no pill audit, no contrast audit | add pill and contrast audits |
| 12 | Phone module: save line in the dock, rounded-square buttons | phone has price, no save line | small patch |
| 13 | Analytics layer, off by default, consent-gated | none | port as off by default (see decision A) |
| 14 | Install kit: pointer variants, "Before you install" preview, register with owner checklist, rollback | pointer is inserted by hand when the paste file is assembled | pointer file, INSTALL.md, MIGRATION.md, owner checklist |
| 15 | Tests: order, guide, promo (standard, TV, phone), pill, contrast, flow | design-rules (214), live suites | port as Botanic suites |

Not taken over (these are Dual Plush values): Cover Finish option and its drawings, the two depths, the three firmness mixes, 1,056, the Dual Plush palette, text and films.

## Order of work

1. **P1 Host**: Standard first, switch, `stdPick`, `stdAdvance`, `stdOrder`, `stdFocus`, price saving (items 1 to 5, 12).
2. **P2 Standard description** generated from Botanic's content with ids, topic bar, open/closed rules, live drawings (items 6, 7).
3. **P3 Galleries, videos, dedupe** (items 8 to 10).
4. **P4 Laws and tests** (items 11, 15) and the whole existing suite (design-rules, R68 at three glass sizes, model-reuse ratchet, smoke, embed, gallery).
5. **P5 Install kit and media jobs** (items 13, 14), prepared but not published.

Each phase ends with a commit on `claude/funny-johnson-b4mod7`, offline tests and screenshots.

## Decisions with a default (the owner can overrule)

- **A. Analytics layer**: ported but OFF, no network, enabled only by an explicit config and consent. Default: port, off.
- **B. Botanic full film on YouTube**: built (6 Dec). The id (`j-cXNcRgJ-A`, the owner's channel) is one line in `tools/botanic-film.mjs`; empty = hidden. To be confirmed by the owner.
- **C. Cut-out job in PR #113**: not Botanic; stays with the Dual Plush session.

## What stays unproven from here

Real Ecwid promotion markup (no promotion is active; shown by simulation with the selectors the engine already uses), Safari and real iPad/iPhone, the real media host, any YouTube player. Same honest limits as Dual Plush.
