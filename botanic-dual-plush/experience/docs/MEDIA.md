# Media and gallery

Revision 01 adds one adapted resource, `dual-plush-front-cutout-<sha20>.webp`. It is a cut-out of the owner's gallery picture IMG_6544; the original is unchanged. It is published by bridge PR #113 under a new name, so no Botanic Original file is replaced. Everything else was already hosted. Images come from the Ecwid catalogue (`d2j6dbq0eux0bg.cloudfront.net`) and films from `media.divinedunlop.com/videos/`. The exact URLs are in `src/content.mjs` and `dist/build-manifest.json`.

## Mini-gallery by topic

A part's own picture wins over its topic's. A part without one shows the topic's picture.

| Topic / part | Asset | Label |
|---|---|---|
| Discover | A027 | In the room |
| Discover / Custom Made | A013 | Custom made |
| WHY DUAL PLUSH? | A015 | Two firmnesses, one system |
| WHY / Between Firmnesses | A013 | Between firmnesses |
| WHY / Combined Comfort | A021 | Combined comfort |
| WHY / Confidence in Your Choice | A019 | Confidence |
| WHY / Regulated Personal Freedom | (topic: A015) | |
| WHY / Precision Before Layer Count | A020 | Precision |
| WHY / Adapt Your Comfort | A018 | Adapt your comfort |
| WHY / Botanic or Dual Plush? | A032 | Botanic or Dual Plush? |
| Comfort | A014 | Surface comfort |
| Benefits | A031 | Natural latex |
| Support | A015 | Support and comfort (Revision 02: A024, the blue 7-zone picture, is no longer shown; it stays in the library) |
| 7-Zone | A028 | 7 zones |
| Adaptation | A022 | Adaptation |
| Adaptation / adjustable beds | A029 | Adjustable beds |
| Ventilation | A017 | Breathable |
| Hypoallergenic | A023 | Clean sleep |
| Certifications | A033 | Standards |
| Delivery | A003 | Made to order |
| Firmness | A020 | Firmness mix |
| Depth | A044 | Depth 23 cm |
| Size | A032 | Your size |
| Covers | A015 | Covers |
| Cover Finish | drawn scheme (A034/A035 not shown, C5) | Cover Finish |

## Films

| Where | Film |
|---|---|
| Discover, plus "Watch full screen" | A001, served as `ddtv/dual-plush-main-loop-faststart-73957f6bc0b92a0e8cda.mp4`: the same film with its index first (Revision 02, task 05). The original `videos/botanic-dual-plush-main-loop.mp4` is unchanged |
| Benefits | A007 `natural-latex-milk-to-foam-origin.mp4` (shared latex) |
| Adaptation | A004 `natural-latex-elasticity-adjustable-bed.mp4` (shared) |
| 7-Zone | A005 `natural-latex-7-zone-spinal-alignment.mp4` (shared) |
| Ventilation | A006 `natural-latex-airflow-ventilation-channels.mp4` (shared) |
| Certifications | A008 `natural-latex-durability-pressure-test.mp4` (shared) |

## Not used, and why

- **A016, A040–A042:** they carry printed weight figures. Their information is redrawn in the mix cards with the Revision 01 ranges (C4).
- **A034, A035:** their side panels say "two mattresses" (C5). They are not shown anywhere, including the TV's standard-page gallery.
- **A025, A026, A030, A036–A039:** each file is over 1 MB. Smaller exports would make them usable.
- **A002:** YouTube only, so it is not embedded (CONFLICTS O3).
- **Owner gallery files** (Concept, the capsule picture, the 7-zone variant, the detail shots): not hosted yet. Optional upload; once hosted, add a `g(...)` line in `src/content.mjs`.

## Revision 02

- **A001 starts late.** The original file stores its index (moov) after the picture data, so a browser must load all 2.4 MB before the first frame. Measured on the test page: still `readyState 0` after 6 s. The faststart copy (`ffmpeg -c copy -movflags +faststart`, no re-encoding) is ready at the first check (7 s, `readyState 4`). It goes through the DDTV publisher under a new name (bridge PR #113); nothing is overwritten.
- **The five shared films** already have their index first and were not changed.
- **Live Preview:** the films are now copied into the artifact (the artifact may only play its own files). Every frame sheet was reviewed before publishing.
- **A002** stays YouTube only: an external player cannot run inside the artifact or the shop's TV, so "Watch full screen" plays A001.
- **A024** (the blue 7-zone pressure picture) is no longer in any gallery. Its content (seven zones, concentrated and distributed load) is drawn by the engineering visual in Support and 7-Zone.
