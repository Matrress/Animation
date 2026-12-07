# One loader for all three models (v2.0)

File: `loader/ddtv-loader.html` (3 936 characters; Ecwid's Custom JavaScript code field takes 4 000).

**Where it goes:** Ecwid admin → Website → Custom JavaScript code. Paste the whole file. It **replaces v1.5** (`loader/ddtv-central-loader.html`): remove v1.5 first, then paste v2. Do not paste both.

## What it does

- A product page is held (top row, title and description hidden) and the television is shown **only** when that page carries its own `#ddtv-pointer` for a product listed for that pointer's model.
- Any problem (wrong model, wrong product, a file name that does not fit, a file that fails to load, no pointer found in about 25 s, an unknown model) gives the shop page back whole.
- `?ddtv=off` does nothing. `?ddtv=test` (in that browser tab) lets the test products show. `?ddtv=tv` / `?ddtv=phone` force the layout.

## The table `M` (the only place per-model settings live)

| model (pointer `data-ddtv-model`) | file prefix `p` | `l` shown to everyone | `t` shown only with `?ddtv=test` |
|---|---|---|---|
| `botanic` (Botanic Original) | `botanic-` | 876405767 | — |
| `botanic-dual-plush` (Botanic Dual Plush) | `botanic-dual-plush-` | — (775209252 is **not** listed: needs owner approval) | 881185369 |
| `baby` (Dunlop Baby & Junior) | `baby-` | — | 876311857 |

Moving a product from `t` to `l` makes it visible to every visitor. **That is a live change: owner approval for that specific product first.**

## Rules for a pointer and its files

- Pointer: `data-ddtv-v="1"`, `data-ddtv-model` (must be a key of `M`), `data-ddtv-product` (must be in that model's list), `data-ddtv-channel` (`live` or `test`), `data-ddtv-tv` and `data-ddtv-phone` (up to 4 space-separated files each).
- Each file name must match `^[a-z][a-z0-9-]{0,45}-[0-9a-f]{20}\.js$` **and start with that model's prefix `p`** (table above). A mismatched name is refused (the page is given back whole, nothing is loaded).

## Checks

```
export NODE_PATH=$(npm root -g)
node tests/loader-models.mjs          # 17 checks for the three models (incl. the real pointers), offline
LOADER=ddtv-loader.html node tests/central-loader.mjs   # L1–L10 behaviour + size (v1.5 is the default run)
```

Both run offline against a stubbed shop page and a stubbed media host.

## Not yet done (needs the owner)

- Upload of the Botanic bundles to `media.divinedunlop.com/ddtv/` (protected workflow, per-upload approval).
- Dual Plush and Baby & Junior bundles are built (from `origin/claude/pensive-ride-h1lzpr` and `origin/claude/great-hamilton-f8vfe4`) and their names match the table; they are not uploaded.
- Dual Plush's description is 147 789 characters; the Ecwid admin limit for a product description has not been checked here.
- Ecwid paste and any pointer on a live product: only after separate approval.
