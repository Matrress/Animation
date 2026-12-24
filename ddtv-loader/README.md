# Experience TV loader

**Give the owner:** `CUSTOM-JS-FIELD-PASTE-v3.0-ALL-MODELS.html` (5491 characters, the Ecwid Custom JS field keeps 6000). It replaces the whole field: the collection 3.15.0 block plus the loader. **Live since 24 Dec 2026** (pasted by the owner; both blocks read back whole on ten product pages; six televisions open; Ambient also on iPad, Classic page on the phone). Way back: the v2.8 file.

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

## Checks

`node ddtv-loader/test/loader30.test.cjs`: 44 of 44 (3.0 against 2.9, the open rule, a walk without a reload). On the real shop with the loader swapped in the browser: the six televisions open; Baby's real pointer opens by the open rule and stays shut with another product number.
