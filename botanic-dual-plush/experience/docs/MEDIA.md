# Media and gallery

All media is already hosted, so nothing new was uploaded. Images come from the Ecwid catalogue (`d2j6dbq0eux0bg.cloudfront.net`) and films from `media.divinedunlop.com/videos/`. The exact URLs are in `src/content.mjs` and `dist/build-manifest.json`.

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
| Support | A024 | Pressure distribution |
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
| Cover Finish | A035 (A034 on the One Shared Cover card) | Cover Finish |

## Films

| Where | Film |
|---|---|
| Discover, plus "Watch full screen" | A001 `botanic-dual-plush-main-loop.mp4` (Dual Plush) |
| Benefits | A007 `natural-latex-milk-to-foam-origin.mp4` (shared latex) |
| Adaptation | A004 `natural-latex-elasticity-adjustable-bed.mp4` (shared) |
| 7-Zone | A005 `natural-latex-7-zone-spinal-alignment.mp4` (shared) |
| Ventilation | A006 `natural-latex-airflow-ventilation-channels.mp4` (shared) |
| Certifications | A008 `natural-latex-durability-pressure-test.mp4` (shared) |

## Not used, and why

- **A016, A040–A042:** weight ranges are printed in the picture (CONFLICTS C1/C4).
- **A025, A026, A030, A036–A039:** each file is over 1 MB. Smaller exports would make them usable.
- **A002:** YouTube only, so it is not embedded (C10).
- **Owner gallery files** (Concept, the capsule picture, the 7-zone variant, the detail shots): not hosted yet. Optional upload; once hosted, add a `g(...)` line in `src/content.mjs`.
