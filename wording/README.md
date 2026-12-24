# Natural Latex wording, every model

Owner's rule, 24 Dec 2026: "Organic" stays in names, titles and headings; specifications and body text say "Natural Latex".
Organic cotton, volatile organic compounds, page addresses, Ecwid product names and options are not touched.

`natural-latex.py` applies the rule to the live files. **Run it on every later build of the five models below until their own sources carry the wording**, otherwise the next release brings the old words back. `CHANGES.txt` lists every replacement.

Published 24 Dec 2026 (media: divine-siteground-bridge PR 155). Each file equals its predecessor except for the word and its article.

| Product | Television now | Television before | Server backup |
|---|---|---|---|
| Botanic Original 831592302 | botanic-tv-r19-18853286fde05aa44aa7.js | botanic-tv-r19-6b7497562c89afd8dc77.js | product-831592302-a4a5f1012c6df48b5123869e.json |
| Botanic Dual Plush 775209252 | botanic-dual-plush-tv-r19-12555173f4de909ae0af.js | botanic-dual-plush-tv-r19-ea6c971bacf35442f336.js | product-775209252-87f1a9d89257d73be7e64259.json |
| Bio Comfort 644897086 | bio-comfort-tv-194ebb4f35a919ac5e56.js | bio-comfort-tv-4cc910ebbfd5b2fdb654.js | product-644897086-57c6d9b0e9f72470b05493ff.json |
| Bio Comfort Dual Plush 775209253 | bio-comfort-dual-plush-tv-0efc8add1d8efce39f56.js | bio-comfort-dual-plush-tv-7a09de4550a51ba2aeec.js | product-775209253-97426276a539517ca9198d08.json |
| Orthopaedic 644846882 | orthopaedic-tv-70d623b364f77fed4be8.js | orthopaedic-tv-a66b1d1248fab7011bb8.js | product-644846882-6292bccf6ef30840ab4df991.json |

Rollback: publish the matching file from `rollback/`; the earlier television files are still on the media host.
The private translations of these sentences are now stale.

## Body weights in the texts, 24 Dec 2026

`weights.py`: the older figures in the Bio Comfort text (47 / 47 to 88 / 85 to 120 / 88 to 110 / over 120 kg) and the Firm card of Botanic Original (83 to 114, Soft 7.5 st) now follow the table 48 / 49 to 83 / 84 to 114 / 115 kg and over. **Run it after `natural-latex.py` on later builds of these two pages.**
Descriptions before this step: `rollback-weights/`; server backups `product-644897086-8288fe812c0198464420056c.json`, `product-831592302-f5ff480d2326c1924a59d2db.json`.
Left as they are: densities in kg/m3, and the "Suitable for 45 to over 120 kg" row that compares Botanic with Bio Comfort.

## Latex density and ILD, 24 Dec 2026 (owner's standard)

| Firmness | Density, kg/m3 | ILD |
|---|---|---|
| Soft | 65 | 20 |
| Medium | 75 | 28 |
| Firm | 85 | 36 |
| Extra Firm | 91 | 43 |

For the single models. `density.py` puts it on the live pages of Botanic Original, Bio Comfort, Bio Support, Partners Mattress and Partners Topper. **Run it after `natural-latex.py` and `weights.py` on later builds.** Before this step: `rollback-density/`.
Server backups: `product-647618428-3680faa877ef2b26983ed9a6.json`, `product-830495507-2a7b753cf215f3731f209bc0.json`, `product-830537767-09e25a39e0f173d68ee1bb44.json`.
Dual Plush systems keep their own mix principle; not changed. The televisions show no density or ILD.
**Ambient: decided 24 Dec 2026.** It keeps a lighter latex, calculated from the published weights (50 / 59 = 0.847): Soft 55, Medium 64, Firm 72 kg/m3; Extra Firm is Firm latex with 2 cm of coir. ILD and body weights are the common ones. Check: a UK King core of 26 cm is 0.78 m3, so 75 gives 58.5 kg and 64 gives 49.9 kg. Source: `ambient/src/content.mjs`.
**Body weights and Extra Firm: decided 24 Dec 2026.** `weights-2.py` (run last): Bio Support, Partners Mattress and Partners Topper follow 48 / 49 to 83 / 84 to 114 / 115 kg and over; Bio Support now names its Extra Firm; Bio Comfort sends customers of 115 kg and over to Botanic Original in Extra Firm. Before: `rollback-weights-2/`. The Bio Support shop labels were changed by the add, repoint, remove method (option backup `33bc8751dc9c016dfe5f46596896c47e`).
