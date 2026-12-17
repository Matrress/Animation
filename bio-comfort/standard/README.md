# Bio Comfort family: the Classic View (Standard View)

16 Dec 2026. This implements the owner's instruction "Bio Comfort Family Standard View" (binding PDF) and the owner's message of
16 Dec ("prepare all Bio Comfort models / Dual with a standard mode identical in functions, navigation and layout to the Botanics;
fill the description with the Bio Comfort / Dual Plush information… finish it, put it in and publish").

| Bio model | Botanic reference (structure and behaviour) | Bio palette, Bio content, Bio options |
|---|---|---|
| Bio Comfort (Ecwid 644897086) | Botanic Original Standard View: `release/botanic/2-LIVE-831592302-product-description.html` (TV `botanic-tv-r19-7b84ede6…`, std kit `botanic-std-0f188349…`) | ids `bp-*`, host = Botanic Original host (Rev18, sha 98b1fc00…) |
| Bio Comfort Dual Plush (Ecwid 775209253) | Botanic Dual Plush Standard View: `release/botanic-dual-plush/2-LIVE-775209252-product-description.html` (TV `botanic-dual-plush-tv-r19-1bde06c8…`, std kit `botanic-dual-plush-std-8c5cde34…`) | ids `bdp-*`, host = Botanic Dual Plush host (Rev18, sha f3c9dc7b…) |

## Colours: how the instruction was read

The owner's message says "keep only the colours of the Botanics… with them make the layout". The binding PDF says the opposite in
detail: "Use the existing approved Bio Comfort colour palette… Botanic supplies the structure and behaviour, not its colour palette.
Do not import Botanic's green/olive". Read together: Botanic gives the layout, the components and the behaviour; Bio keeps its own
colours. Every Botanic colour of the stylesheet is mapped by role onto an approved Bio token from `src/engine.css` (dark coffee and
slate -> Bio graphite-blue, olive and lime -> Bio blue accents, latte -> Bio lines, cream -> Bio light backgrounds). No colour is
invented. The mapping is written to `dist/<model>-palette.json` on every build. Typography stays Chillax.

## How it works

1. **The Classic View button** of the Bio television now calls the shared host's own `classic()` (as on Botanic): the TV hides, the
   product page shows, with the "Open the Interactive View" box above it. The first TV screen, the Preview page and the internal
   Explore TV are unchanged.
2. **The description** (`standard/dist/<model>-description.html`, built by `standard/build-standard.mjs`) reproduces the Botanic
   Standard View: header (eyebrow, title, intro, rule, gallery carousel with lightbox, key facts, "how to buy" line, configuration at
   a glance, hero picture), the sticky topic bar (Explore · Select & Buy · Interactive View · ↑ Top), the selection sections, the
   topic groups (open first topic, film preview cards, collapsible topics, "What next?" bars on Dual Plush) and the closing panel.
3. **The live layer**: the Bio engine now gives the host what the Botanic drawing kit gives it (`src/standard-view.js`):
   `pick(role)` draws the picker cards from the shop's own Bio options (same markup and classes as Botanic), `calc` is the Botanic
   firmness calculator on the same body data as the TV guide (Bio Comfort), `art` is empty (Bio has no Botanic drawings). A press on
   a card goes to the host, which sets the shop's own dropdown; Ecwid prices, cart and checkout are untouched.
4. **Content**: every question of the Bio content book (67 Bio Comfort / 76 Dual Plush), the 19 gallery views, the 9 "A Closer Look"
   studies, the Bio films, the shop's sizes. Questions the television shows beside a choice appear under that choice ("Learn more")
   and are linked from their topic. The previous Bio description is kept, word for word, as "The Complete Written Guide" (collapsed,
   last), restyled into the Standard View's type, so nothing of the earlier page is lost.

## Parity checklist (Botanic -> Bio)

| Element | Botanic Original -> Bio Comfort | Botanic Dual Plush -> Bio Dual |
|---|---|---|
| Classic View opens the product page, back box, Interactive View button | same | same |
| Header: eyebrow, title with "custom made", intro, rule line, gallery + lightbox + dots, 6 key facts, how-to-buy, at-a-glance (6) | same | same |
| Hero film block (`*-hf`) | same block, Bio hero photograph (Bio has no presentation film) | same |
| Topic bar: Explore links, Select & Buy links, Interactive View (= Botanic "Compact Module"), ↑ Top, sticky | same (13 topics) | same (14 topics) |
| Order: selection first, then "Why …" | same | "Why Dual Plush" first, then selection (as Botanic Dual Plush) |
| Size: families + sizes picker, shop sync | same | same (closed section, as Botanic Dual Plush) |
| Firmness: calculator + cards + "For you" + learn more | same; 3 Bio levels + Individual Guidance card (no Extra Firm in Bio) | mix cards (Light Mix, Safe Mix) + Individual Guidance (no Power Mix in Bio); no calculator (as Botanic Dual Plush) |
| Depth: picker + learn more + all sizes for reference | same (23 / 26 cm) | Depth section kept for navigation, fixed 28 cm, no picker (the shop has no depth option); guided order skips it |
| Covers: picker with fabric textures + learn more | same | fabric + "2 · cover finish" picker (Separate / One Shared Cover) |
| Custom Made section | not on Botanic Original, not added | yes: 21 sizes × 2 mixes × 4 fabrics × 2 finishes = 336 |
| Guided selection (flash, then next step), order card, sidebar guide | host behaviour, Bio colours | host behaviour, Bio colours, counts 4 steps |
| Film preview cards before topics | yes (3 Bio films, each used once) | yes |
| Selection kept when switching views | yes (shop dropdowns are the state) | yes |

## Differences from Botanic (reported, not hidden)

- No YouTube "full film" card: there is no Bio presentation film. The hero block shows the Bio hero photograph.
- Bio Comfort firmness: 3 levels + Individual Guidance (Botanic: 4 levels). Bio Dual: 2 mixes + Individual Guidance (Botanic: 3).
- Bio Dual has no depth choice (fixed 28 cm); the Depth section stays in the bar for parity and explains the fixed depth.
- Bio has no Botanic topic drawings (`data-dd-art`); its own labelled illustrations are used.
- Extra topics: "A Closer Look" (the TV's nine studies) and "The Complete Written Guide" (the previous description).
- Phone: Bio has no phone layer (none before either). On a phone the loader loads nothing; the page is the Standard View as plain
  HTML (sections, links, fallbacks), choices in the shop's own dropdowns.
- Data differences found in the shop (not changed, owner to decide): Bio Comfort FIRMNESS options read "Up to 47 / 48–85 / 85–110 kg",
  the Bio content shows "Up to 48 / 49–83 / 84–114 kg"; Bio Dual SIZE "Super King XL 180x210" (should probably be 180x220) and
  "Euro King Lomg"; the earlier Bio pages (kept in the written guide) state other ranges and a 25 cm Dual depth.

## Build, test, release

```
node bio-comfort/build-bio.mjs                                   # TV bundles + standard/data/<model>.C.json
python3 bio-comfort/standard/check-media.py                       # blank gallery layers -> standard/data/media-blank.json
node bio-comfort/standard/build-standard.mjs <dir with bio-before-<id>.html>   # descriptions (limit 250,000 characters)
node bio-comfort/test/std.test.cjs [shots-dir]                  # Classic View: desktop, iPad portrait, iPad landscape, phone
node bio-comfort/test/tv.test.cjs                               # TV regression
```

## Release of 16 Dec 2026 (published, owner's approval of 16 Dec)

| | Bio Comfort (644897086) | Bio Comfort Dual Plush (775209253) |
|---|---|---|
| TV file (media.divinedunlop.com/ddtv) | `bio-comfort-tv-7483ef4b97f4b2ec8f51.js` | `bio-comfort-dual-plush-tv-2a7e3203926c04f70531.js` |
| Description (Ecwid, byte-for-byte readback) | sha256 `add8f9d5…`, 247,877 characters | sha256 `2cb38108…`, 234,682 characters |
| Release copy | `release/bio-sv-2026-12-16/LIVE-644897086-…html` | `release/bio-sv-2026-12-16/LIVE-775209253-…html` |
| Rollback copy (the page before) | `release/rollback-bio-sv/ROLLBACK-644897086-…html` (sha `ed1a52dd…`, TV `…42dc072d…`) | `release/rollback-bio-sv/ROLLBACK-775209253-…html` (sha `a2b93d22…`, TV `…46afec29…`) |

Media: bridge PRs #138 and #139 (Matrress/divine-siteground-bridge), workflow green, files read back by hash.

Found and fixed during the release (live check):
1. Ecwid stores `&amp; ` as `& `; the first Bio Comfort apply therefore stopped on its readback check (the stored page was
   otherwise identical). The generator now writes `& `, and both later applies read back exactly.
2. Eight "enlarged" gallery layers per model in the content book are blank (the TV draws the normal picture under them). The
   first live Classic View showed an empty first picture. `check-media.py` lists blank pictures; the generator uses the normal
   picture there and refuses to build if a picture is unchecked. A test checks it.
3. The Dual Plush host's page colours (olive back-box button, dark brown text) were not in the Bio map. All page colours are now
   mapped to approved Bio tokens, and the build stops if any other colour is left. A test checks the button colour.

Tests (final builds): Classic View 126/126 (desktop, iPad landscape, iPad portrait, phone; both models), TV regression 298/298
(the 9-minute full firmness table ran in the earlier full run, 297 + the updated Welcome check), live check on
divinedunlop.com: all passed on all four sizes for both products (pointer, new TV file, Classic View, pickers, calculator,
size picker sets the shop's SIZE, back to the Interactive View, Bio blue, real first photo, no page errors; one
"Uncaught (in promise)" error appears on the live Botanic pages too and comes from the shop's own scripts).
Not done here: HawkScan (no running app or key in this environment). No order or payment was made; the size check only changes
the dropdown in a fresh browser.

Release: the two TV files go to `media.divinedunlop.com/ddtv/` by a bridge media job (PR in Matrress/divine-siteground-bridge);
then each description is applied with the bridge's staged-HTML flow (ticket, verify, preview against the product snapshot, apply
with backup and byte-for-byte readback).

Rollback: `release/rollback-bio-sv/ROLLBACK-<id>-product-description.html` is the description that was live before (its pointer names
the earlier TV file, still on the media host). Applying it with the same staged flow restores the earlier page exactly; the bridge
also keeps its own backup of each applied product.

## Second release of 16 Dec 2026 (owner's edits, published)

The owner reviewed the first release on his iPad and asked for: one teal for every dark Bio surface (`#154963`, from his photo),
the new opening texts, "Organic" instead of "Natural" in the Bio titles, and the specifications lower on the page.

| | Bio Comfort (644897086) | Bio Comfort Dual Plush (775209253) |
|---|---|---|
| TV file | `bio-comfort-tv-6b87ca74fe8947199098.js` | `bio-comfort-dual-plush-tv-4fb1b950cab8d06bc58c.js` |
| Description (byte-for-byte readback) | sha256 `e5a40441…`, 248,432 characters | sha256 `bfd4879d…`, 235,267 characters |
| Release copy | `release/bio-sv-2026-12-16b/LIVE-644897086-…html` | `release/bio-sv-2026-12-16b/LIVE-775209253-…html` |
| Rollback = first release | `release/rollback-bio-sv-first-release/ROLLBACK-644897086-…html` (sha `add8f9d5…`, TV `7483ef4b…`) | `…/ROLLBACK-775209253-…html` (sha `2cb38108…`, TV `2a7e3203…`) |

- The card under the title holds only the opening text (`OPENING` in `src/content.mjs`); the key facts, rule line, how-to-buy line
  and the configuration at a glance sit below the first photo.
- `organicTitles()` in `build-bio.mjs` turns "Natural" into "Organic" in titles and labels (topic "Organic Support"). It keeps the
  factual "Natural Rubber / Natural Dunlop" diagram steps, "Natural Sleep" and the two origin questions.
- The first TV screen (Welcome hero) is unchanged: the 60-word text does not fit its fixed hero. The opening is used in the Classic
  card and in the first Discover question.
- Per model: `node build-bio.mjs bio-comfort` or `... bio-comfort-dual-plush`, then `node standard/build-standard.mjs <dir> <model>`;
  the other model's files are not touched.
- Media: bridge PR #140. The push workflow failed once on the second job (`MEDIA_JOB_NOT_COMPLETED`, the first file of the push was
  written); a manual re-run (workflow_dispatch) of the same job succeeded. Both files read back by sha256 prefix.
- Tests: Classic View 150/150, TV regression 298/298 (fast mode), live check on divinedunlop.com all passed on desktop, iPad
  landscape, iPad portrait and phone for both products. HawkScan not run (no app or key here). No order or payment was made.
- Rollback: apply the first-release copy with the staged flow; its TV files are in `release/rollback-bio-sv-first-release/` and
  still on the media host.

## Third release of 16 Dec 2026 (owner's corrections, published)

The owner asked again for: the opening text under the model's name and model line **everywhere** (Classic card, Classic description,
Interactive View first screen), the cyan lettering on the teal cards and one blue-green instead of the royal / violet blue.

| | Bio Comfort (644897086) | Bio Comfort Dual Plush (775209253) |
|---|---|---|
| TV file | `bio-comfort-tv-c39da1faee483cc0fa83.js` | `bio-comfort-dual-plush-tv-dabb0fed6e4ba8caa5a1.js` |
| Description (byte-for-byte readback) | sha256 `e15bb3fa…`, 248,567 characters | sha256 `9cf492e5…`, 235,291 characters |
| Release copy | `release/bio-sv-2026-12-16c/LIVE-644897086-…html` | `release/bio-sv-2026-12-16c/LIVE-775209253-…html` |
| Rollback = second release | `release/rollback-bio-sv-second-release/ROLLBACK-644897086-…html` (sha `e5a40441…`, TV `6b87ca74…`) | `…/ROLLBACK-775209253-…html` (sha `bfd4879d…`, TV `4fb1b950…`) |

- First screen of the Interactive View: the opening text replaces the old two-line tagline (`.htg.op`, 14u on a 410u column; two-line
  names are 42u); the link under it moved up to 262u. The picture side is untouched. A test checks the text and that it ends above the link.
- Colours: `#165ECA / #1645A0 / #103A88 / #0F4FAD` (royal blue) -> `#006591 / #004F72 / #00577F` (Bio blue-green); lilac tints -> pale blue.
  On the dark cards Botanic's light olive (`#A9C23A`, `#CACA4A`) -> cyan `#00FFFD` (title, "custom made", marks, links). The description
  test fails if any royal / violet text colour is left, and checks the cyan title.
- The photo caption under the Classic hero picture no longer repeats the old tagline.
- Media: bridge PR #141, workflow green on the first run, both files read back by hash.
- Tests: Classic View 162/162, TV regression 302/302 (fast mode), live check on divinedunlop.com all passed (desktop, iPad landscape and
  portrait, phone) plus the live first-screen text on three sizes. HawkScan not run (no app or key here).
- If a visitor still sees the previous page: Safari kept the old page; a reload (or closing the tab) loads the new one. The server already
  returns the new description.
