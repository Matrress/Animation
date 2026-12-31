# Experience TV loader

**The field has room for 6000 characters and holds three loaders: collection, models, languages.** Live since 31 Dec 2026: `CUSTOM-JS-FIELD-PASTE-v3.1-MODELS-COLLECTION-LANGUAGES.html`, 5954 characters. The owner had to have it shortened because a file of 6451 characters was sent to him without reading this page first. Therefore:

- A file for the owner is made only by `python3 -I ddtv-loader/field.py build <out.html>`. It refuses more than 6000 characters and a file without one of the three loaders.
- `python3 -I ddtv-loader/field.py live` says whether the live field is the same as the parts here.
- The field is full (46 left). Nothing new goes into it: a model comes through its pointer in the description, a language through `site-langs.js`, a page section through its own code block. If a loader itself must grow, make room in the same change.

Before that: v3.0 (collection and models only, 5491 characters, live from 24 Dec 2026); way back: that file, which has no languages.

From 3.0 a new model needs **no new paste**. Put this at the top of its product description, with its own number and file:

```html
<div id="ddtv-pointer" hidden aria-label="ddtv-pointer-live" data-ddtv-v="1" data-ddtv-model="partners" data-ddtv-channel="live" data-ddtv-product="830495507" data-ddtv-tv="partners-tv-<20 hex>.js" data-ddtv-phone="" data-ddtv-field="#F7FAFB"></div>
```

Files: `<model>-tv|phone|assist-...-<20 hex>.js`. `data-ddtv-channel="test"` shows it only with `?ddtv=test`. The full rule is in the head of `ddtv-loader-v3.0.js`. One model name may serve several products.

## Names kept for the next models (order set by the owner, 24 Dec 2026)

| Model | Name | Product |
|---|---|---|
| Partners Mattress (first) | `partners` | 830495507 |
| Bio Support topper | `bio-support` | 647618428 |
| Bio Support Dual topper | `bio-support-dual` | 644988233 |
| Partners Topper | `partners-topper` | 830537767 |
| Ambient topper | `ambient-topper` | 645573429 |
| Pillows | `pillow` | 670336274, 670344884, 670336950, 670249293, 645868022, 670346291 |
| Baby | `baby` | 876311857 (its present test pointer names a file that is no longer on the media host) |

Later: one shared film for Bio Comfort and Bio Comfort Dual Plush. It belongs to the two televisions, not to the loader. The owner wants all models built to the standard first.

## The field, 3.2 (ready, waits for the owner's paste)
`CUSTOM-JS-FIELD-PASTE-v3.2-SLOW-LINES.html`: the language loader waits 6 s instead of 1.5 s for its pointer and falls back to the newest Italian file. On a slow line 3.1 takes the old file written in the field. Nothing else differs; 5954 characters. Until it is pasted `field.py live` says "differs: languages".

## Checks

`node ddtv-loader/test/loader30.test.cjs`: 44 of 44 (3.0 against 2.9, the open rule, a walk without a reload). On the real shop with the loader swapped in the browser: the six televisions open; Baby's real pointer opens by the open rule and stays shut with another product number.
