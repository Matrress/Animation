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

## The tasks
`python3 -I i18n/tools/lang.py S board` is the only list of tasks: every language, how much is done, the words left and the next step. It is counted from the store, so it cannot fall behind; keep no second list. The order stands in `languages.json`; excluded languages are there too and no command opens them.
`lang.py S next L <folder> [--words 2500]` hands out the next portion with the words of that language's profile, most used texts first. Fill the last column, `take`, commit the store, `next` again. A session may stop after any portion.
All ten profiles are ready, and `profiles/glossary.tsv` holds the 53 most repeated labels in all ten languages side by side (already filed).

## Words inside pictures
Part of every language from its first portion: the module `pictures` stands in `board`, `next`, `pack`, `take` and `audit` like any other text, so there is nothing extra to remember.
- `site/pictures.json` holds one recipe per picture: the files of the shop that show it (all sizes) and each text with place, size, font and colour. The shop's own picture is the only source.
- `python3 -I i18n/tools/pictures.py S L <work>` cleans the English words away, writes the translated ones in the same place, makes them smaller only where they do not fit, and files the names in `S/site/pictures.L.json`. Unchanged pictures are not drawn again. `prepare.py` runs it, names a word that would come out under 55 % of its size, and counts pictures that are still English on the pages.
- Order when publishing: `jobs.py <work>/publish.json` (pictures), then `release L` (layer), then the pointer. If a translated picture is missing on the server, the shop's own comes back by itself.
- `pictures.py S new` compares the shop's pictures with those already looked through. Look at each it names; one with words gets a recipe, then `new --record`. Do this in every daily synchronisation that changed something.
- `node i18n/test/pictures.cjs L <work>` opens the live pages and counts: in the language, still English, not loaded.
- "Organic" in a picture follows the wording law like any text (natural for latex). Names and marks (Bio Comfort, Botanic, Hotel Line, Dual Plush, Dunlop Technology, Siemens Monitoring) and size names stay.
- Needs `opencv-python-headless`, `numpy`, `pillow`.

## The route
Customers see a language only when it is whole: everything is prepared and tested while the language is still switched off.

**Prepare (nothing touches the shop)**
1. **`state L preparing`** in `languages.json`. The daily synchronisation leaves such a language alone.
2. **Profile.** Ready for sv, de, nl, fr, da, no, es, fi, pt, el in `S/profiles/`; for another language copy `i18n/languages/profile.template.json`. It holds the address, firmness words, terms and search words. Everything after it follows these words, so correct the profile first if a native reader prefers another word.
3. **`next L`** gives the next portion; `status` says what is missing, part by part. **`pack L work.tsv`** writes one file with every missing text once: place, greatest length, English, Italian, empty column. The most used texts come first. `--module`, `--product <id>`, `--limit` and `--split <words>` cut it into pieces.
4. **Translate** by meaning: the English says what is meant, the Italian shows how it was solved in that place, the profile gives the words. The column `max` matters: it also holds the 103 places where the rehearsal showed that a longer word does not fit. A file from the owner may come as it is: TSV, CSV or JSON, by our `id` or by the English text.
5. **`take L file --dry`**, then without `--dry`. Each text is checked and filed where it belongs, repeated texts everywhere at once. Refused ones are in `file.report.json` with the reason: correct them there and take them again until `status` is complete.
6. **`python3 -I i18n/tools/prepare.py S L <reads> <work>`**, the one command that decides: texts, guides, all 17 models with the same clicks, the pages at 1440 and 390 px, the layout on four screens. It ends with `READY` or with a list of what to correct (`--quick` leaves the layout out). A word that does not fit is shortened; the design is not changed. Nothing goes on before `READY`.
7. **Program files and the page layer** go to the media server now (`sync.py ... --lang L`, `jobs.py`, `release L`). No page names them yet, so nobody sees them. Prepare `editor L sheet.html` and the legal pages for the owner.

**Open (within one sitting)**

8. The owner switches the language on in Ecwid. Ecwid keeps translated values only from then on, and until they are written the pages show English.
9. Write at once: products, collections, search texts, each with its backup. One read of each product is enough: `snapshot_sha256` of `ecwid_get_product` covers the English only and does not move when a translation is written. The value that a write returns (`snapshot_after_sha256`) is another fingerprint and is refused here.
10. The owner pastes the prepared sheet and the legal pages and presses Publish.
11. **`verify L`** reads every address of the live site map: language, canonical, hreflang, titles, descriptions, English leftovers, links out of the language. Finish with one bag and checkout look up to the order summary; BORICA is never touched.
12. **`state L live`** (refused while anything is missing or the shop does not answer), `sync.py --record`, `changed.py --record`, commit the store, correct `BRIDGE.md` and the memory notes. From then on the daily synchronisation keeps the language up to date with the others.

## The rehearsal: finding faults before a language exists
`python3 -I i18n/tools/rehearse.py S <reads> <work> long|letters` invents a language and sends it through the whole route. `letters` writes Greek letters and lists every text that no dictionary reaches; `long` (standing in for Dutch) makes the words a third longer and writes `tight.json`, the greatest length for each narrow place. Run both after a new model, a new page or a change of the tools; copy `tight.json` into the store. They need no translation and never touch the shop.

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
| Sizes stopped matching when `x` or `cm` was written in another alphabet | `check.mjs` refuses it |
| Baby showed the wrong heights: the program looks for "Junior" in the size | The beginning of a known choice is recognised too |
| Pieces of code were offered for translation | `rules.mjs` leaves them out |
| A translator who works beside the Italian leaves a line in Italian, and it passed | `take` refuses a long line left in Italian or English and names a short one |
| Long words were met one language at a time | `rehearse.py long`: known in advance as greatest lengths |
| One line of the first page stayed English: its class resembles the chat's | The layer knows it by its place; `rehearse.py letters` lists such lines |
| A language would have been open and empty while it was translated | Prepared whole first, switched on last |
| Every correction needed a new paste in the editor | One loader with a pointer: paste once |
| The first section had its own words for eight languages, showed a Dutch visitor English or his browser's German, and spoke formally | The page layer starts it from its English in every language; its texts (`first-section` in `pages.en.json`) are in the one dictionary. `test/first-section.cjs` proves it on a fast and on a slow line |
| Chillax has no Greek letters: words would have come out in mixed fonts | `site/fonts.json` lists the letters the font holds and a companion of the same character for Greek. `prepare.py` stops a language whose letters are missing |

## Limits, said openly
- Search texts of the Instant Site pages come from the language file, after the page has loaded. Google reads such pages, other services may not. If the editor offers these fields per language, fill them: the file steps aside by itself.
- Menu, footer and legal pages have no tool; they are the owner's paste.
- Texts inside films are not translated. Pictures: section "Words inside pictures"; small prints in perspective on a mattress side and the posters that stand only in product galleries stay English for now.
