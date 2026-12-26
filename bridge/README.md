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
