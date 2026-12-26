# Look Inside: take the mattress apart, put it together

Live since 25 Dec 2026 on Botanic Original, Ambient, Bio Comfort, Bio Comfort Dual Plush and Orthopaedic. Partners, Baby and Botanic Dual Plush have their own versions.

- `layers.json`: the layers of each model with their thickness in cm. `render.py <out> [model]` draws them in one perspective (needs numpy, scipy, Pillow) and writes `pictures.json`; the pictures go to `dist/media`.
- `texts.json`: parts, texts and the close photo of each part. Only facts already published by the shop.
- `build.py`: works out where each layer lies and returns the module for the Interactive View and the block for the Classic View. `certificates/apply.py` calls it.
- `src/`: `tv.js`, `tv.css`, `scene.css` (shared movement), `classic.css`.
- `test/`: `interactive.cjs`, `classic.cjs` (with the shop's own reset), `live.cjs`; set `WORK` to a folder with `cs/`.

Movement is transform and opacity only, about 0.6 s, none under reduced motion. The Classic View works without a script. Orthopaedic has a 17 / 20 / 25 cm switch.

A new model: add its layers, texts and photos under its key from `certificates/models.json`, render, publish the pictures first, then the bundle, then the description.

## Ventilation arrows (25 Dec 2026)

The owner's arrow: straight, warm orange at the foot, light blue at the head, with a band of colour travelling up it. It is used only in the take-apart schemes, on the Channels part (here and in `baby/src/inside.mjs`). Opening pictures, films and the Classic View keep what they had (his decision). Orange is allowed for these arrows only. Partners' Touch the Bed has no channels part and Botanic Dual Plush has no take-apart scheme.

Server backups before the arrows: product-831592302-3e918a254a47d1fef0eeb656, product-644710849-70b7407e9dabe044e94707d3, product-644897086-7fb28e57968dfbea3920a8b9, product-775209253-7227c0f7f08e60236db8bc31, product-876311857-082089b6ef5d64e2162b55a5 (.json). Media: bridge PR 170.

## Toppers (26 Dec 2026)

Bio Support, Bio Support Dual and Partners Topper have it too, through `toppers/make.sh`. Partners uses the latex kind "split" (two sides) in `render.py`. Way back: `toppers/README.md`.

## Way back
Server backups before Look Inside: product-831592302-43eb2c86952f949d188984ea, product-644710849-43b127134e6452188b9fb2b7, product-644897086-5200feb37fbd36fac59d86ed, product-775209253-7ee194f658f4e5b41ff86385, product-644846882-c212a451891bb2fa9610b3e5 (.json).
