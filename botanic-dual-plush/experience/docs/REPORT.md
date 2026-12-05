# Botanic Dual Plush Experience TV: delivery report

**Test product:** 881185369 · **Reference:** Botanic Experience TV 876405767 (unchanged) · **Commercial:** 775209252 (unchanged, no migration)
**Build:** `dist/botanic-dual-plush-tv-c1c780365f7fec4adbc5.js` (534 KB, sha256 `c1c78036…de8d757`) · **Validated:** 5 December 2026 on the live test page

## 1. Implemented functionality

- A working Dual Plush TV, derived by `build.mjs` from the hash-checked Botanic TV. The Original is never edited; every change is an asserted patch, and the build stops if an anchor moves.
- Five choices instead of four: **Size → Depth → Firmness mix → Covers → Cover Finish → Review**. The progress gauge, rail, coach, review rows and start-up pictogram all count 5.
- New views:
  - **Firmness mix**: three approved pairs (Light / Safe / Power Mix) drawn as topper over mattress.
  - **Cover Finish**: Separate Covers, marked *Recommended construction*, or One Shared Cover, marked *Alternative preference*.
  - **Custom Made**.
  - **Two-depth** view (23 / 28 cm).
- Dual Plush palette throughout: background #D7D5C4, header #383626, navigation #666145, selection #4B4732, accent #A7A93B, media #8E8364. Chillax only, selective bold, British English.
- **Traditional web view** (`ecwid/description.html`, 15,823 characters), generated from the same content as the TV, so the two cannot disagree. It covers the intro, WHY DUAL PLUSH? (all 7 parts), Custom Made 1,056, the firmness-mix table, depth, covers, Cover Finish, natural latex and delivery. Its CSS is scoped to `#bdp-top`, and it ends with the test pointer.

## 2. Documentation coverage (package 00–09 + Custom Made v4)

| Document | Covered by |
|---|---|
| 00 Core Product Strategy | WHY chapter, hero, Our promise |
| 01 Legacy Content Reference | Used only where it agrees with the native options; disagreements are in CONFLICTS.md (C1, C3, C5) |
| 02 Visual Communication / 05 Visual Identity | Palette, Chillax, selective bold, signature button |
| 03 Media Resource Catalogue | MEDIA.md: gallery by topic, films, what was not used and why |
| 04 Cover Finish & Design Resources | Cover Finish step, recommended/alternative tags, A035/A034 |
| 06 Dynamic Product Experience | Five-step flow, pick → confirm, native sync, persistence |
| 07 Technical Quality & Acceptance | Shadow DOM only; no global CSS/JS; loader fallback; tests in `test/` |
| 08 Experience Analytics | ANALYTICS.md, event names from the package's map, consent-gated, off by default |
| 09 Master Implementation Direction | Architecture protection, test-only channel, no migration |
| Explore Custom Made v4 | Custom Made: 22 × 2 × 3 × 4 × 2 = **1,056**, "1,056 possibilities. Precision made simple." and "For us, customisation is the definition of luxury." |

## 3. WHY DUAL PLUSH? signature button

- In the Explore navigation's own geometry, two cells wide, in the accent #A7A93B. Its current state is dark with an accent ring.
- Seven parts, A–G: **Between Firmnesses · Combined Comfort · Confidence in Your Choice · Regulated Personal Freedom · Precision Before Layer Count · Adapt Your Comfort · Botanic or Dual Plush?**
- Each part reads **Your need → The engineering principle → Our solution → What you gain → Your selection**. The last section has a button straight to the relevant step: size, depth, firmness, covers or finish.
- Screenshots: `screenshots/desktop-why.png`, `screenshots/desktop-why-combined.png`.

## 4. Resources and gallery

- The mini-gallery follows the topic and the part: 24 entries over 20 Dual Plush and shared images.
- Films:
  - Discover: the Dual Plush film A001.
  - Benefits, Adaptation, 7-Zone, Ventilation and Certifications: the shared natural-latex films.
  - "Watch full screen" plays the hosted A001. The YouTube-only A002 is not embedded, so there is no third-party player.
- Not used: images with kg figures printed in them (A016, A040–A042), files over 1 MB, and owner files that are not hosted. Details in MEDIA.md.

## 5. Option and pricing synchronisation

Ecwid stays the only source of commercial truth. The TV sets Ecwid's own selects and reads back Ecwid's own price; it holds no price table.

| Test (desktop 1440×900; tablet 1180×820 and 820×1180) | Result |
|---|---|
| TV choice → native select, each of the 5 options | ✔ correct choice set every time |
| Price after each step (Ecwid ↔ TV) | £1,388 → £1,588 → £1,676 → £1,753 → £1,753, identical on both sides |
| Shop → TV (native Cover Finish changed) | ✔ the TV follows |
| Selection kept across Explore navigation | ✔ |
| Add to Bag through the TV (Ecwid's own button) | ✔ 1 item, product 881185369, all 5 options, £1,388; the cart was emptied after the test and no order was placed |
| Separate Covers recommended; One Shared Cover available | ✔ both map to the native COVER FINISH choices |

## 6. Technical validation

- **Desktop and tablet:** the full flow passes; screenshots are in `screenshots/`.
- **Phone:** the TV stands down by design (empty phone pointer). The traditional page stays fully usable: 5 native options and Add to Bag. The description renders at 390 px without horizontal overflow.
- **Build guards:**
  - Exact patch counts.
  - 1,056 combinations, and zero Ecwid combinations.
  - No Original-only facts in the content.
  - No Original option text and no body-weight figure in the bundle, apart from the shop's own "over 120 kg".
- **Analytics:**
  - Off by default.
  - Consent tested as declined, accepted and changed back.
  - No bag, checkout or purchase events of its own.
  - No body data, and no choice values.
- **Console:** the only page error, `Uncaught (in promise)`, comes from the site's Packlink script. It also appears with `?ddtv=off`.
- Fixed during validation:
  - A CSS class collision that made the mix topper bar unreadable.
  - The Cover Finish note's contrast.
  - The 4-segment gauge and start-up pictogram.
  - An analytics layer that the first build had silently left out (the append is now asserted).

## 7. Outstanding issues

**Owner release steps (blockers for the live test page):**

1. Upload `dist/botanic-dual-plush-tv-c1c780365f7fec4adbc5.js` to `https://media.divinedunlop.com/ddtv/`. The loader only loads from there; this session has no authorised way to publish to it.
2. Re-issue the bridge's server write approval for 881185369. Its approval is bound to an older product fingerprint ("Product changed since approval"). Then stage and apply `ecwid/description.html` (sha256 `649e3597…5248d0`). An earlier staged upload (`d7cd583d…`) points at an older bundle name and must not be applied.

**Engineering conflicts awaiting decisions:** CONFLICTS.md C1–C10. The main ones:

- C1: the weight ranges for the three mixes conflict across sources. None is published.
- C2: a phone TV depends on C1.
- C5: legacy "two mattresses" wording in the Cover Finish images.
- C6: certification and lifespan claims inherited from the Original.

**Store observations:**

- The test product's base price is £0 until a size is chosen.
- After Add to Bag, Ecwid opens its cart page itself, so the TV's checkout face is not reached.

## 8. Migration readiness

Ready, not performed. The steps, stop conditions and rollback are in MIGRATION.md:

- Change the product ID in two places.
- Compare the commercial options choice by choice and stop on any difference.
- Test on channel `test` first.
- Rollback: remove the pointer, or restore the backed-up description.

Adding the commercial product to the loader's live list is a shared-infrastructure change that needs its own approval.
