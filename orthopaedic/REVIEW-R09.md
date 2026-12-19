# Orthopaedic Coconut Coir · Revision 09 review package

Branch `claude/orthopaedic-r09` (from `claude/orthopaedic-r08` b910bca). **Nothing is published.** The brief says: "This is a content revision, not a structural redesign or a publishing authorisation … Await Martin's approval before any live change." Live today is still Revision 08.

Sources of this revision (Martin, 20 Dec 2026): `Orthopaedic_Coconut_TV_Master_Content_Architecture.pdf`, `Orthopaedic_Coconut_Extra_Firm_Deck_Effect.pdf`, `orthopaedic-coconut-firmness.html` (kept as `source/r09/owner-firmness-r09.html`), `Orthopaedic-Explore-Affinity.svg`.

## What is new, by place

| Place | Revision 08 | Revision 09 |
|---|---|---|
| Start screen, hero card | `#DCD6C7`, Rev08 photo, Rev08 intro | Card `#EBDECA` (design), "Extra Firm" in the design's gradient (rgb 137,102,79 → 60,35,19), the new cutaway photo with its seven words as **live text** at the design's positions, the design's intro ("Coconut coir reinforces the latex for a very firm, deck-like feel. For those who want strong orthopaedic support and for sleepers over 115 kg."). Photo opens A Closer Look 01 |
| Start screen, band | Organic Latex / Coconut Coir · Extra Firm Support · Custom · Buy Direct, flat `#200D03` | Coconut Coir · **Inside the Core** · Custom Made to Order · Buy Direct, on the design's gradient (rgb 32,13,3 → 64,30,13 → 143,74,38), lime `#D4F387` on "Custom" and "Buy Direct" |
| Start screen, presentation card | Comfort / Adaptation / Support | Same three, rewritten (Comfort = the design's "A firm surface with a little give"), plus **fourth tab "Firmness"**: the illustrative scale, "Open the Firmness Guide" (the additional menu of the start screen) |
| Your Selection | Flat dark heading, cream panel | Design gradients: heading rgb 64,48,39 → 116,66,41, panel white → rgb 243,232,201; buttons rgb 64,48,39, "Review Selection" in lime rgb 193,227,159; "Interactive View" button rgb 64,48,39 |
| **New screen: Firmness & Deck Effect** (route `firm`) | — | The owner's firmness page in the television: illustrative scale (Soft, Medium, Firm for comparison; Extra Firm Safe Side; Coconut Deck Side with the hatched "additional Deck Effect (illustrative)"), the three principles (Structural Support · Controlled Adaptation · Deck Effect), the two faces (each opens its Two Sides answer), "Made for" (very strong, direct support · strong and heavier builds · sleepers over 115 kg, as a guide), the closing line "Two levels of Extra Firm support. One natural orthopaedic solution.", buttons Back · Is It for Me? · Compare Both Faces · Choose Size. Upright iPad: one column |
| **Extra Firm topic** (the Extra Firm button) | 2 questions | 4 questions: What Extra Firm means · The Deck Effect · The Extra Firm philosophy · Who it is for; a dark "Firmness Guide" button beside the topic's name; the scale is the figure of two answers (it opens the guide) |
| Discover | Rev08 copy | The brief's identity copy (high-resistance support, controlled adaptation, two usable faces); links to the guide |
| Two Sides | Firm Side / Safe Side | **Coconut Deck Side** / **Extra Firm Safe Side** ("Safe" named as a face, not a safety rating) |
| What to Expect | Over 115 kg · A softer alternative | Sensory only: First contact · Choosing a face |
| Guidance | 2 questions | + Over 115 kg · A softer alternative (Botanic Dual Plush, Bio Comfort), moved from What to Expect |
| Is It for Me? | 3 items | 4: very strong direct support · strong or heavier build · over 115 kg (a guide: height, body shape, sleeping position, current mattress) · softer feel → Safe Side, then Botanic Dual Plush / Bio Comfort. Button "Open the Firmness Guide" |
| A Closer Look 01 | CTA Compare Both Faces | CTA Open the Firmness Guide |
| Review | "Original Firm Side + Flipped Safe Side" | "Coconut Deck Side + Extra Firm Safe Side" |
| Whole content | "Firm Side", "Safe Side" | 47 strings renamed; the build now **fails** if "Firm Side", a bare "Safe Side", ILD, "+25 %", kg/m³, spinal/alignment/pain/cooling/guarantee wording reaches the customer |
| Classic View | "Firm Side & Safe Side" section | Section **Firmness & Deck Effect** (same id, the host's selection is untouched): fixed-firmness bar, the same guide as HTML, the two faces with their cutaways; bar link "Firmness"; hero = the new photo; every "Firm/Safe Side" renamed; answers that point to the guide link to this section |
| Standalone page | Martin's blue HTML | `firmness/orthopaedic-coconut-firmness-r09.html`: same `#dd-coconut` scope, coconut palette, no script, no external file, Martin's `data-i18n` keys kept (+ new keys for the new strings) |

Full before/after text map: printed by `node orthopaedic/build-ortho.mjs` (every `fix:` line), source of every new word: `src/r09-content.mjs`.

## Claims register (Martin's decisions of 19 Dec 2026 recorded)

| # | Claim | State in Rev09 | Needed to change it |
|---|---|---|---|
| 1 | ILD 20 / 28 / 36 / 43 and density 65 / 75 / 85 / 91 kg/m³ | **Not shown.** Kept in `source/r09/firmness-reference.json` (`verified: false`). Martin: awaiting technical confirmation; the descriptive scale stays | Supplier confirmation in writing → set `verified: true`, rebuild: the numbers appear in the TV scale, the Classic section and the standalone page |
| 2 | "+25 %" additional resistance of the Coconut Deck Side | Not shown; hatched extension labelled "illustrative", note "conceptual, not a measured value". Martin: awaiting technical confirmation | Comparative compression tests of both faces |
| 3 | 7-zone latex on **both** faces | Seven zones presented, no face named, never "on both faces" (checked in the TV and Classic texts). Martin: keep the presentation; both faces to be confirmed | Confirm the zoning is the same after turning over |
| 4 | Latex term | **Decided by Martin: "100% Organic Dunlop Latex" for every model**, naming the latex component. Orthopaedic aligned (hero labels, alt text, firmness scale, Dunlop Latex topic: 14 strings); the build now fails on "natural latex" | Other models: separate alignment (see below) |
| 5 | 115 kg | Always "a guide, not a rule", with height, body shape, sleeping position, current mattress | — |
| 6 | Warranty, trial period, certifications (OEKO-TEX / eco-INSTITUT scope) | No new claim; Quality text unchanged | Documents per component before any wording change |
| 7 | `owner-both` infographic still says "Original Firm Side / Flipped Safe Side" | Picture unchanged (its words sit on a gradient; a repaint would show) | Re-export from Martin's Affinity file with the two new names. Martin confirmed the names and will update the pictures in Affinity |

### Revision 09.1 (latex term, live since 19 Dec 2026; record in `PROJECT_STATUS.md`)

- `src/r09-content.mjs`: a last terminology pass names the latex "100% Organic Dunlop Latex" / "organic Dunlop latex"; the T0 lead now reads "A **Latex Mattress engineered for high-resistance support**, made with 100% organic Dunlop latex." The top hero label is set smaller and a little lower so the longer words stay on the latex layer of the photo.
- Build: `dist/orthopaedic-tv-38343f359cd6c0fecb1c.js`, media unchanged (25, already on the media host), Classic description rebuilt with the new pointer.
- Checks (offline preview): 264/264 combinations, 0 errors; crawl 85 screens, 0 page errors, same passive controls as Rev09; Classic view and phone without overflow.
- Other models (built files in this repository): Bio Comfort and Bio Comfort Dual Plush ~120–155 "natural latex" each, Botanic and Botanic Dual Plush ~60–105, alongside "100% Organic (Dunlop) Latex". Some uses are generic material explanations or certificate names ("Certified Natural Latex Foam"); each model needs its own reviewed pass and its own publication.

## Media inventory (Revision 09)

| File (source) | Published name | Change |
|---|---|---|
| `p-hero09.webp` (from the SVG's embedded 5276×3509 PNG) | `orthopaedic-1b0ab55ea4ccbd82f383.webp` | New, 2048×1362, 143 KB, alpha kept for the design's rounded corner |
| `owner-firm.webp` | `orthopaedic-f6064c4b175e77d28a72.webp` | Title repainted: "Coconut Deck Side \| Deck Comfort" |
| `owner-safe.webp` | `orthopaedic-87b79bb16d98121618b5.webp` | Title repainted: "Extra Firm Safe Side \| Controlled Adaptation" |
| `owner-17/20/25.webp` | `…771ab2d6…`, `…fc85242c…`, `…95bebb62…` | Face pills repainted: "Coconut Deck Side" / "Extra Firm Safe Side" |
| all other 19 | unchanged names | unchanged |

Originals of the five repainted files: `source/media/rev08/`. Tool: `tools/r09-media.py`.

## Strings for translation

Every customer string of the television is in `standard/data/orthopaedic.C.json` (built content). The firmness guide keys (`data-i18n`) of the Classic section and the standalone page: kicker, title, tagline, intro, soft, medium, firm, safe, deck, safe_copy, deck_copy, latex_support, deck_effect, validation, principle_1..3 (+ _copy), face_1..2 (+ _sub, _copy), made_for, made_for_1..3, close. Martin's original keys are kept with the same meaning.

## Tests (offline preview, simulated shop, no orders)

See "Revision 09 checks" in `PROJECT_STATUS.md`.

## Publishing (done 19 Dec 2026 on Martin's approval; record in `PROJECT_STATUS.md`)

1. Media + TV file: bridge job(s) for the 7 new/changed media and the new TV file (same naming, so **no loader change**).
2. Ecwid description of 644846882: `standard/dist/orthopaedic-description.html` through upload ticket → verify → preview (fingerprint from `ecwid_get_product`) → apply.
3. Live check of all five models.

## Rollback

- Revision 09.1 is live. To go back to Revision 09, restore the description from the bridge backup `product-644846882-faec5352bbcf5ec1d1fbd8cc.json` (Rev09 TV file stays on the media host). To go back to Revision 08, restore the Rev08 description (`standard/dist/orthopaedic-description.ecwid-stored.html` at b910bca, or the bridge backup taken by the apply) — it points to the Rev08 TV file, which stays on the media host.
- Code: branch `claude/orthopaedic-r08` / merge c6bf392.
