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

**Stricter since 27 Dec 2026** (owner): "Organic" stays only in the product title and for the cotton of covers and pillow cases ("Organic Cotton", also beside wool). Section headings, body text, alt texts and collection pages say "Natural", wool included.
The shop's cover options read "100% Organic Cotton" and "100% Organic Cotton Other Side 100% Natural Wool". Live on all models and collection pages since 27 Dec 2026; the collection texts in `divine-collection/src/data.mjs` (branch claude/divine-collection) still carry the older words, so change them there before the next build. `titles-only.py` applies the rule and `--check` lists anything left; run the check before building a language.
Published for Botanic Original 831592302 on 27 Dec 2026, checked on the live shop at 1440, 834 and 390 px (wording, price, bag). Other models: not checked yet.
Now: `botanic-tv-86484b0448e945ffb836.js`, `botanic-phone-85d920a4129746bd4c5b.js` (bridge PR 197), description sha256 `ad074169…`. Before: `botanic-tv-e7c0fb035d4dd683fd02.js`, `botanic-phone-cd8c94a488659b020a61-cd8c94a488659b020a61.js` (still on the media host).
Rollback: publish `rollback-titles/831592302.desc.html`; server backup `product-831592302-163e3c9031286d16d1e98584.json`; main picture alt backup `0fdb20260ffb714e439cc7b2fc3d9b60`.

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

## Covers shown once, and what they add to the height, 25 Dec 2026

The owner: the second set of the same four fabrics is needless; keep the cards to choose from and say simply that a cover adds 2 cm, 1 above and 1 below. `covers.mjs` (**run it last on later builds**) does it on Botanic Original, Bio Comfort and Orthopaedic, and adds the note to the two Dual Plush pages, which had no repetition. Ambient has it in its own build. The note is `cover-note.mjs`.
The one set of pictures stands inside `data-dd-pick="cover"`: on a computer and a tablet the host draws its cards over it; **a phone has no cards, so there it is the only set. Do not delete it.**
Before: `rollback-covers/`. Server backups: `product-831592302-bbc8550c9fda1526e31b7545.json`, `product-775209252-dae99e5e6a2dcdd3c32a0d83.json`, `product-644897086-4010f1eb83c135fba4bac91f.json`, `product-775209253-b2cec872c2ec166c85a9c0c9.json`, `product-644846882-5418da624c218a795cc2d4d6.json`.
Bio Comfort now has 249 716 characters; the bridge takes 250 000. The next addition there needs something shorter first.
