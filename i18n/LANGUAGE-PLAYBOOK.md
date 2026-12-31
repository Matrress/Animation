# A new language, from one file to a live shop

Italian took weeks because every question was met for the first time. This is what remains of it: one route, one command per step, and the answers already given.
Italian is the base: every text of the shop is known by its fingerprint, with its Italian beside it. A new language fills the same places and needs no new code.

`L` = the language (two letters), `S` = the private store `translations/` (branch `claude/translation-store` of the bridge repository, never public).
All commands: `python3 -I i18n/tools/lang.py S <command> L`.


Read `i18n/COMPATIBILITY.md` first: what the platform allows (the code field holds 6000 characters and is full) and the rules for models and code.

## The nine parts of the shop

| Part | What it is | How it gets to the shop |
|---|---|---|
| shop | names, options, search texts of products and collections | bridge |
| products | the long descriptions and their programs | bridge + media files |
| category | buttons of the two buying guides | bridge |
| site, blocks, rules | the code sections of home, quality, firmness and the rest | one language file on the media server |
| seo | search title and description of the pages the bridge cannot write | the same file, until the editor has them |
| editor | menu, footer, announcement, native sections | the owner, from the prepared sheet |
| legal | five legal pages | the owner, from the prepared pages |

## The route

1. **Is it allowed and switched on?** Check the live address `/L/`. If it does not answer, the owner switches the language on in Ecwid. Nothing is written for a language that is off.
2. **Profile.** Copy `i18n/languages/profile.template.json` to `S/profiles/L.json` and fill it: address, firmness words, terms, words people really search. Everything after it follows these words.
3. **`status`** says what is missing, part by part. **`pack L work.tsv`** writes one file with every missing text once: place, greatest length, English, Italian, empty column. `--module` and `--limit` cut it into pieces.
4. **Translate** by meaning: the English says what is meant, the Italian shows how it was solved in that place, the profile gives the words. A file from the owner may come as it is: TSV, CSV or JSON, by our `id` or by the English text.
5. **`take L file --dry`**, then without `--dry`. Each text is checked and filed where it belongs, repeated texts everywhere at once. Refused ones are in `file.report.json` with the reason: correct them there and take them again until `status` is complete.
6. **`audit L`**: zero faults. Read the "look" list once.
7. **Build**: products with `sync.py`, guides with `category.mjs`, pages with `site.py ... --store S` (see `BRIDGE.md`). Every model passes the gate `models.py ... --lang L` (see `COMPATIBILITY.md`). Then `test/screens.cjs` and `test/site.cjs` at 1440, 1112, 834 and 390 px. A word that does not fit is shortened; the design is not changed.
8. **Publish** in this order: media files, products, collections (each with a fresh fingerprint and its backup), then the pages: `release L <layer.js> <bridge repo>` once for the layer, once more for the pointer. The loader in the shop is the same for every language and is pasted only once.
9. **The owner's part, in one message:** `editor L sheet.html` (every text with a copy button) and the legal pages. He pastes and presses Publish.
10. **`verify L`** reads every address of the live site map: language, canonical, hreflang, titles, descriptions, English leftovers, links out of the language. Only then is it reported as live. Finish with one bag and checkout look up to the order summary; BORICA is never touched.
11. **Record** (`sync.py --record`, `changed.py --record`), commit the store, correct `BRIDGE.md` and the memory notes. From then on the daily synchronisation keeps the language up to date with the others.

## Questions already answered: do not ask again

| Question | Answer |
|---|---|
| Which languages? | English is the master. Italian is live and the base. Polish and Czech are left out. Bulgarian and Croatian are not switched on. |
| Something changed in English? | It is changed in every switched-on language at once, without asking. |
| A plain translation fault? | Repair it and say so. Ask only before changing the English, a price, payment or the bridge's own code. |
| "Organic"? | Only in product titles and for the cotton of the cover. Wool is "Natural Wool". Everything else is "natural". |
| New claims? | No certificate, medical effect or number that the English does not have. |
| Names? | Model names, Dunlop, certificates and size names such as King stay. BioDunlop and SVG icons are logos: untouched. |
| Tone? | The informal address where the language uses it in good shops. Legal texts are formal. |
| Legal pages? | Translate only. No review and no questions about their content. |
| Prices, stock, delivery, tax, payment? | Never touched. BORICA is protected in every way. |
| Texts longer than the English? | Shorten the words. Pictures are never cut by their frame. |
| May approved work be published? | Yes, an approved page or product goes live without another question. "Done" is said only after a look at the live page. |
| Who signs in? | The owner. No password, code or key in the chat. |
| How often is it checked? | Once a day around noon, and at once when he says there is a change. |

## What went wrong once, and what prevents it now

| What happened | Prevention |
|---|---|
| Italian collection pages showed English search titles | The shop falls back to English when the search title equals the name: `take` refuses it |
| Two sizes with the same Italian name | `take` refuses two equal choices in one option |
| A changed number, unit or lost sign | One judge, `check.mjs`, for every text of every part |
| Selections stopped working in Italian | Options are recognised through the dictionary, never by the English word |
| Descriptions above the shop's limit | `slim.py` in the build |
| The layer did nothing on the live page although the test passed | Test on the whole page: the shop puts a `lang-` class on `body` |
| Links and pop-ups led back to English | The layer rewrites links, `verify` counts what is left |
| Small words ("sizes", "photos") stayed English in all models | The builder knows a visible word by its place; `models.py` proves it with a made-up language |
| A page looked changed though nothing was | The detector believes only repeated reads |
| Search titles too long | 60 characters are refused above, 155 for descriptions are shown |
| Every correction needed a new paste in the editor | One loader with a pointer: paste once |
| The first section spoke formally, the rest informally | `hero` in `site.L.rules.json` repairs it. That section knows de, sv, fr, es, pt, el, fi, it by itself; for another language add its English texts to `hero` |

## Limits, said openly
- Search texts of the Instant Site pages come from the language file, after the page has loaded. Google reads such pages, other services may not. If the editor offers these fields per language, fill them: the file steps aside by itself.
- Menu, footer and legal pages have no tool; they are the owner's paste.
- Texts inside pictures and films are not translated.
