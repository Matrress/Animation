# Natural latex pillows

The Interactive View (Experience TV) and the Classic View of the six pillow products. Every pillow is its own product with its own page, size and palette, exactly as in the shop.

| Key | Product | Shop name | Choices |
|---|---|---|---|
| classic | 645868022 | Pillow Classic 60×40×14 | Medium / Firm, pillow case |
| bio | 670336274 | Pillow BIO Anatomic 60×40×12-10 (the only one with a wave) | Medium / Firm, pillow case |
| thin | 670249293 | Pillow Classic Thin 60×40×7 | pillow case |
| king | 670336950 | Pillow Classic 90×40×14 | pillow case |
| super-king | 670344884 | Pillow Classic 150×40×14 | pillow case |
| baby | 670346291 | BABY Pillow 30×50×6 (from 12 months) | pillow case |

Owner's rules: the size is a fact of the page and never a choice; pillows have no firmness system (Medium / Firm is the shop's simple option on two of them); prices, options, bag and checkout stay the shop's own; nothing goes live without the owner's word.

- `src/models.mjs` facts and palettes, `src/content.mjs` every word, `src/pillow-patches.mjs` counted changes to the shared engine and host, `src/standard-view.js` the Classic View kit.
Pictures: every picture of a pillow is a photograph from the shop galleries; only its backdrop takes the colour of the model. The 3D shapes of `tools/render3d.py` are used only as the take-apart diagram of Look Inside.

- `tools/render3d.py` (Blender), `tools/draw.cjs` (drawings to scale), `tools/media.py` (web pictures), `tools/inside.py` (Look Inside), `tools/finish.py` (name button, way home, published name).
- `make.sh <preview folder>` builds everything into `release/` and a local preview. `test/`: combo (options and prices), routes (every screen), classic, contrast, inside, crawl.

Live since 26 December 2026, with the bridge on top: the files, hashes and way back are in `bridge/README.md`.

## With or without a case
The owner's rule: it must be plain that the pillow can be bought on its own. `src/case.js` ("Pillow Only" or "Pillow + Case", then the three fabrics with the shop's own prices) stands in the place of the shop's case selector and in the Pillow Case section, on every screen; `tools/case.py` adds it last, beside the television (`data-ddtv-tv`) and alone on phones (`data-ddtv-phone`). The Interactive View has the same two parts in its case step. Test: `test/case.cjs`. The shop's stylesheet is stronger than a class, so look at the real page too, not only at the preview. Live since 26 December 2026: hashes and backups in `custom/README.md`.
