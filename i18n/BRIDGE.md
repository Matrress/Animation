# The daily synchronisation (also run when the owner says "има промяна" / "there is a change")

Owner's decision of 30 December 2026: once a day around noon, and at once whenever he says something changed. Italian is the only language switched on.

## 0. Get the two repositories
- `Matrress/Animation`, branch `claude/bold-allen-v0mcc2`: the tools (`i18n/`).
- `Matrress/divine-siteground-bridge` (private; attach with push access), branch `claude/translation-store`, folder `translations/`: `en.json`, `it.json`, `state.json` (products), `pages.state.json` (pages), `site/` (Instant Site wording and the saved page texts). Translations never go into `Matrress/Animation`.

## 1. Cheap check first
    python3 -I i18n/tools/changed.py <store>/translations/pages.state.json
`changed 0 | new 0 | gone 0 | unread 0`: stop here. Say nothing but one line; write nothing.

## 2. Only for what changed
**A product page** (or a new product):
1. Read it with the Divine DunlopDreams Ecwid Bridge `ecwid_get_product` and save the whole answer as a file in `<reads>/`.
2. `python3 -I i18n/tools/sync.py <reads> <store>/translations <work>`; translate only what `pending.json` lists, add it to `it.json`, run again until it is `ready`.
3. Publish: program files of `publish.json` through `.ddtv/media-inbox/<job>/` (`job.ready.json` + `payload.b64`) in a pull request to `main` of the bridge repository that holds nothing else; squash-merge; check each file answers on media.divinedunlop.com with its hash. Then the description and the fields with `ecwid_create_html_upload_ticket` and `ecwid_apply_staged_html`, `language=it`, confirmation `APPLY_PRODUCT_<id>_IT`, `expected_sha256` = `snapshot_sha256` of a fresh read.
4. Read the product again: the Italian is there and the English is as before. Then `sync.py ... --record <id>`.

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
