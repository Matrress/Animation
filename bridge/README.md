# The bridge: Healthy Sleep and Our Models

One shared module for all 18 products, applied **last**, on finished pages.

- **Healthy Sleep**: how this one product helps the body, in five aspects (Orthopaedic, Anatomical, Spinal, Circulation, Climate Comfort), always towards deep, restorative sleep. Each model has its own words and facts, from its own data. The owner's line: *not a medical device, a healthy product that really helps*.
- **Our Models**: the way to every other product, own family first (pillows see the pillows first).

Interactive View: a button in the menu on every screen, a button and a link on the opening screen. Classic View: one section before Look Inside and Certificates, two links in the menu.

| File | What it is |
|---|---|
| `content.py` | every word, fact and link |
| `scene.py` | the owner's sleeper on the real layers of each model, to scale (BIO Anatomic, Classic Thin and the two for children use real photographs) |
| `pictures.py` | `media/` and `pictures.json`: the stills and the small pictures of the models |
| `apply.py` | puts the module into one page and its television |
| `shrink.py` | makes room in the two Bio Comfort pages (limit 250,000 characters) without a visible change |
| `make.sh` | all products: `bridge/make.sh <live pages> <preview folder> ["ids"]` -> `release/` |
| `test/views.cjs`, `test/classic.cjs`, `test/same.cjs` | Interactive View, Classic View, "nothing else changed" |

Wording rules: no promise to treat, cure, prevent or relieve; circulation is "left free", never "improved". Colours come from `certificates/models.json`.
Botanic Dual Plush first gets the owner's colours: `botanic-dual-plush/colours/apply.py` (called by `make.sh`).

## First release, 26 December 2026

**What is live now: the table in `custom/README.md`** (later the same day). The table below is the release before it.

Published on the owner's word. Media: divine-siteground-bridge pull requests 189 to 193, five runs of its upload workflow; `publish-jobs.py` says "new jobs 0" when everything the pages ask for is live with the right hash. `test/live.cjs` checks the shop's own pages. The shop may answer the first visit after a write with the old page: test twice.

Way back: restore the server backup below (the page as it was before this release), or write that description again. Old television files stay on the server.

| Product | Live description, sha256 | Television | Backup of the page before |
|---|---|---|---|
| 670346291 | `f781d56d72306d64` | pillow-tv-55b480b39a30e59e29eb.js | `product-670346291-08c96bd1bf5d775baa11d240.json` |
| 645868022 | `77326b0a64ba334c` | pillow-tv-1ebf4c6e72b902f3be55.js | `product-645868022-800c1e35d4a66a5e57be3621.json` |
| 670336274 | `db445e36490205ff` | pillow-tv-dc10b71d6cdaec03d73a.js | `product-670336274-ab0a1d5b6c8505d8a8f85eb5.json` |
| 670249293 | `16bdfe9a0b4036a6` | pillow-tv-1bd153767317720746da.js | `product-670249293-a832680409cda3d24308c6fd.json` |
| 670336950 | `9a917bb1106288dd` | pillow-tv-dae97190b8b8510ef472.js | `product-670336950-6301498136c26e291f4696dc.json` |
| 670344884 | `2525ca784ccdba43` | pillow-tv-3e6f42517fa12ca1967c.js | `product-670344884-451575594a283d19cc7eb1e7.json` |
| 647618428 | `572f155af4469d33` | bio-support-tv-25379e31848f1ae33390.js | `product-647618428-94f6fa1cd99779d55986c7fc.json` |
| 644988233 | `c19de846903444df` | bio-support-dual-tv-6e6eff4e68121c137d51.js | `product-644988233-2cdf1943b4fe624823161f15.json` |
| 830537767 | `72e79de1007dd6f2` | partners-topper-tv-c953469f313943547756.js | `product-830537767-1d37f98eec887c10de9b0b09.json` |
| 645573429 | `a14db54f48064196` | Classic View only | `product-645573429-e51662271c1b7da53a81a190.json` |
| 831592302 | `1aa8ce303c649ea9` | botanic-tv-3c48b11188d459beb9a4.js | `product-831592302-ec9361959fc5d85d8e75a6cf.json` |
| 775209252 | `f33a38e42c0bd7f4` | botanic-dual-plush-tv-d31cf85082dd063e26f8.js | `product-775209252-69ce703e96a704d15b6d495e.json` |
| 644846882 | `d7a2bd0da8f0602c` | orthopaedic-tv-7b4ce688293a619ec968.js | `product-644846882-35c7b2316c74c93b43fd1e31.json` |
| 644710849 | `787be137494c4c35` | ambient-tv-3b240b9b328128c6ede2.js | `product-644710849-5bb2b744615662ee9e707f6e.json` |
| 830495507 | `c7a45c9f5b7df47b` | partners-tv-47cbadb4f6c83ae7140d.js | `product-830495507-4dcfc0a77d0bc38a92e01ead.json` |
| 876311857 | `d160df1f83a46b61` | baby-tv-36f66d9fd7ae4704fee9.js | `product-876311857-2fe0b067ae79cd24c304a5bd.json` |
| 644897086 | `0b21798941b21d7b` | bio-comfort-tv-df8fd939f3737f34a6b7.js | `product-644897086-49f9fadff10d49c22110e644.json` |
| 775209253 | `0394ef1a759c3559` | bio-comfort-dual-plush-tv-2ae946bcbc5b3137e3d1.js | `product-775209253-18f48aca1a32f40336a4e608.json` |
