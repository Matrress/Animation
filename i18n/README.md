# One catalogue, 14 languages: the shared tools

**A new language starts in [LANGUAGE-PLAYBOOK.md](LANGUAGE-PLAYBOOK.md)**: one route and one command, `tools/lang.py`; `tools/prepare.py` says whether a language is ready and `tools/rehearse.py` tests the whole route with an invented one. [COMPATIBILITY.md](COMPATIBILITY.md) holds the rules that keep models, pages and languages one system. This page describes the single tools it uses.

One English program, one small dictionary per language. No model is ever programmed again for a language.
This repository is public: **translations are never committed here**. They live in a private folder, one `<language>.json` per model (`{ "<fingerprint>": "translation" }`).

| Step | Command | What it does |
|---|---|---|
| 1 | `node i18n/tools/extract.mjs <model> <input> [private folder]` | Reads the finished live files, writes `i18n/en/<model>.json`: every readable piece once, with a fingerprint. A changed English sentence gets a new fingerprint, so only that sentence is asked for again, in every language. |
| 2 | `node i18n/tools/build.mjs <input> <translations.json> <lang> <out>` | The program files, the description with its pointer, the shop's fields and a preview record. Refuses a translation with a changed number, unit, mark or protected name. A missing piece stays English and is counted; a release needs zero. |
| 3 | `bash i18n/tools/preview.sh <out> <preview>` | The simulated shop, computer and phone. |
| 4 | `node i18n/test/parity.cjs <preview en> <preview xx>` | The same clicks must give the same choices, prices and bag. |
| 5 | `node i18n/test/screens.cjs <preview en> <preview xx> <pictures>` | 1440, 1112, 834 and 390 px: cut-off or overlapping text that the English does not have. |

`<input>` holds `product.json` (the shop's record with its description) and the files the description's pointer names.
`node i18n/tools/build.mjs <input> --pseudo xx <out>` makes a test language about 30% longer than English. `i18n/test/identity.mjs` proves that a build without translations is the live English again.
Setup: `npm install` in `i18n/`.

## How the options stay recognised

Ecwid shows option names and choices in the page's language, while the program tested them in English. Every such test now reads the text through one dictionary made from the very texts that go to the shop. Ecwid's own words ("Please choose", "Add to Bag") are known by their place, not by their wording. The canonical English names and choices in the shop do not change.

## Known limits

- Texts inside pictures and films are not translated by these tools.
- The ribbon has no language field in the bridge; `report.json` gives its text to set by hand.
- Long words need care: the hero title can push the film buttons under the dark band, and the top menu has little room. Check every language with `screens.cjs` (it also reports covered buttons) and shorten the words, not the layout. Swedish and Italian for Botanic Original are settled this way (27 December).
- Verified on all 17 models in Chromium, in the simulated shop, and in Italian on the live pages (31 December 2026).

## The bridge: keeping every language up to date

`python3 -I i18n/tools/sync.py <reads> <dictionaries> <work>` compares the newest read of every product with what each language was last published from.
Unchanged products are skipped. For a changed one it lists in `pending.json` only the sentences a language lacks. Once they are in the dictionary,
the same command builds the files, keeps each description within the shop's limit (`slim.py`) and lists them in `publish.json`.
The command writes nothing to the shop: publishing stays a separate, checked step (media files first, then the descriptions and fields with their fingerprints),
followed by `--record <ids>`. A new language is one more `<language>.json` in the private dictionary folder; the language also has to be enabled in the shop.

## The Instant Site pages (home, quality, firmness and the rest)

`site/site-lang.js` is one small layer for a whole language: it runs only on that language's pages, replaces every known English text of the code sections, follows what the calculators and pop-ups add later, keeps links inside the language, and leaves logos, the shop, the products and the legal pages alone. A text it does not know stays as it is.

    python3 -I i18n/tools/site.py it <page texts.json ...> --out site-it.js --store <store>/translations

The wording lives outside this repository (`translations/site/` in the private store): `site.<lang>.tsv` (text, wins over the shared dictionary), `site.<lang>.blocks.tsv` (sentences cut by bold words, pieces divided by `|`), `site.<lang>.rules.json` (firmness combinations, texts with numbers, wording repairs, room for longer words). The builder lists every text without a translation in `<out>.missing.json`. `seo.<lang>.json` holds the search title and description of the pages the bridge cannot write; it is used only while the page still shows the English title.
The finished file goes to the media server. `site/loader.js` is pasted once into the site-wide code field and serves every language: a small pointer on the media server (`site-langs.js`) names the newest file of each one, and the list inside the loader is used when the pointer does not answer.
