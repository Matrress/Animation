# The synchronisation (once a day around noon, when the watcher reports a change, and when the owner says "има промяна" / "there is a change")

Owner's decision of 30 December 2026: once a day around noon, and at once whenever he says something changed. Italian is the only language switched on.

## 0. Get the two repositories
- `Matrress/Animation`, branch `claude/bold-allen-v0mcc2`: the tools (`i18n/`).
- `Matrress/divine-siteground-bridge` (private; attach with push access), branch `claude/translation-store`, folder `translations/`: `en.json`, `it.json`, `state.json` (products), `pages.state.json` (pages), `site/` (Instant Site wording and the saved page texts). Translations never go into `Matrress/Animation`.

## 1. Cheap check first
    python3 -I i18n/tools/changed.py <store>/translations/pages.state.json
All zeros: stop here. Say nothing but one line; write nothing.

## 2. Only for what changed
**A product page** (or a new product), in every active language in the same pass:
1. Read it with the Divine DunlopDreams Ecwid Bridge `ecwid_get_product`; `python3 -I i18n/tools/collect.py <folder of saved answers> <reads>` stores the answers.
2. `python3 -I i18n/tools/sync.py <reads> <store>/translations <work>`. It builds every language and compares it with what the shop shows now: `live and right`, `ready: <parts>` or `needs n texts`. Only languages marked `live` in `languages.json` are built (`--lang <lang>` for one that is being prepared). New English texts enter `en.json` and `uses.json` by themselves. Translate only what `pending.json` lists, add it to `<lang>.json`, run again.
3. Gate: `python3 -I i18n/tools/models.py <reads> <store>/translations <work2> --only <ids> --lang <lang>` must say `to look at 0`.
4. Publish: `python3 -I i18n/tools/jobs.py <work>/publish.json <bridge repo>` packs the missing program files into the media inbox; pull request to `main` with nothing else, squash-merge; `jobs.py ... --wait` answers 0 when every file is up with its hash. Then only the parts that differ, with `ecwid_create_html_upload_ticket` and `ecwid_apply_staged_html`, `language=<lang>`, confirmation `APPLY_PRODUCT_<id>_<LANG>`, `expected_sha256` = `snapshot_sha256` of a fresh `ecwid_get_product` (it covers the English only, so one read serves the description and the fields; `snapshot_after_sha256` and `ecwid_catalog_get` give another value).
5. Look at the live page: the new file names are there and the English is as before. Then `sync.py ... --record <id>`.

When a tool or a translation was corrected, and on the first check of each month, run steps 1 to 5 for all products: the comparison finds whatever is not as it should be.

**An Instant Site page:** fetch the public page, render it with `i18n/test/site.cjs`, add the missing wording to `site/site.it.tsv`, build with `i18n/tools/site.py ... --store <store>/translations`, then `lang.py <store> release <lang> <file> <bridge repo>`: the first run packs the file, the second, once it answers, packs the pointer. No paste is needed once the shared loader is in the shop and the bridge accepts the pointer; until then give the owner `site/loader.html`.

### Collection pages (the two buying guides)

Same dictionary, same route, every language. The guide is the category's description:

    node i18n/tools/category.mjs <english.html> <store>/translations/<lang>.json <lang> <out.html> <store>/translations/category.<lang>.json

`category.<lang>.json` holds the few words that mean something else there (the buttons). Exit code 2 means lines are
missing (listed in `<out>.missing.json`): translate them first. Write `<out.html>` with a staged upload,
`entity=category`, field `descriptionTranslated` (`product_id` = category ID, confirmation `APPLY_CATEGORY_<id>_<LANG>`).
The guide's popups are drawn by its script; their lines are translated by the Instant Site layer (`site.<lang>.tsv`).

## 3. Finish
Run `lang.py <store> verify <lang>` for each active language, then `changed.py ... --record`, commit the private store and push. Tell the owner in Bulgarian, in a few lines: what changed, what was written, what he has to do.

## Rules
- **Law of 30 December 2026 (the owner's words):** when he says there is a change, it is made in every active language at once, without asking him. Only switched-on languages are written (Italian now). Instant Site editor items (announcement bar, page texts) cannot be written by the tools: prepare the text in every active language and tell him where to paste it.
- Write translated fields only. Never the English text, prices, stock, shipping, tax, payment or BORICA.
- Bulgarian and Croatian are not switched on; Polish and Czech are left out.
- "Organic" only in product titles; cover cotton is "Organic Cotton" (cotone biologico), wool "Natural Wool" (lana naturale), everything else "Natural".
- A check that fails, a changed fingerprint, a meaning you are not sure of, or a permission refused: stop, record nothing for that item, and tell the owner. Never work around a refusal.
