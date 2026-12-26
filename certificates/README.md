# Certificates module

Live in all 12 products since 25 Dec 2026. One text source, one look per model. The certificates are described exactly as the owner gave them, no more and no less (his decision of 25 Dec 2026).

- `data.json`: the texts. `models.json`: product id, key, "Mattress" or "Topper", ten colours.
- `src/tv.js`, `src/tv.css`: the Certificates button and panel in the Interactive View (classes `ddq`). `src/classic.css`: the block in the Classic View.
- `apply.py <product id> <description> <tv.js or -> <out>`: adds the module to finished files and gives the bundle its new name. `apply-all.sh` does every product. For five models it also adds Look Inside (`../look-inside`).
- `release/`: what is live. `before/`: the Baby and Ambient topper descriptions before.

## Rules
- The three toppers are built by `toppers/make.sh`, which runs this last; do not run `apply-all.sh` over them.
- Run it **last**, on every later build of any model. Otherwise the certificates and Look Inside disappear.
- Ecwid turns `&amp;` into `&`; the script writes a bare `&` so that the read-back is byte exact.
- Limit 250,000 characters. Bio Comfort has about 160 left; the script shortens repeated inline styles there without a visible change (3,609 elements compared at 390 and 1280 px).
- The shop resets position, transform and colours for everything in a description (`.ec-size .ec-store *`) and draws an arrow on every `summary`. Scope Classic rules with the block's id.
