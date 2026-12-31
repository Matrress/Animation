# One system: models, pages, design and languages

The owner's rule of 31 December 2026: a language is not a separate copy. Every model, section, function and design, present or future, works in every switched-on language, and a change in one place carries itself through.

## Who carries what

| Part | English source | How a language gets it | Who sees a change |
|---|---|---|---|
| Product models (Experience TV, phone, Classic page) | description + program files on the media host | the same finished files, words replaced by fingerprint (`sync.py`) | the watcher; `sync.py` compares with the live shop |
| Names, options, search texts | shop fields | translated fields | `sync.py` |
| Collection guides | collection description + `ddc.js` | `category.mjs`; pop-ups by the page layer | the watcher |
| Code sections of pages | section code from this repository | the page layer (`site-lang.js`), whatever the section is called | the watcher names the new section or release |
| First section of the home page (`divine-hero`) | its English copy and `sheets/en.html` | the page layer, one dictionary for all languages; its own files for eight languages are not used on our pages | the watcher names a new release; collect its texts again |
| Words painted into the photograph of the first section (four benefits, Engineering, Sleep System) and LATEX above the certificate | the photograph, a list for screen readers | `site/painted.js`: clean patches and live letters in every other language; the drawn NATURAL LATEX, the brand and "organic" on the mattress stay. A new photograph needs new patches | `test/first-section.cjs` |
| Other pictures that hold words (firmness tiles, zones, charts, covers) | the owner's pictures | `site/pictures.json` says which text stands where; `tools/pictures.py` cleans the words away and writes them again from the one dictionary; the page layer exchanges the picture, shop cards included. The 114 posters that stand only in product galleries are not done yet (list: `site/pictures-with-words.json` in the store) | `pictures.py S new` names every picture nobody has looked at |
| Letters of the font (Chillax) | Latin only | `site/fonts.json`: companion font for a missing script | `prepare.py` |
| Links | English addresses | `links.mjs` in the build, the layer on the page | `lang.py verify` |
| Loaders in the site-wide code field | collection loader, model loader, language loader | one shared language loader, one pointer | `ddtv-loader/field.py live` |

The model loader and the language loader do not know each other: the model page names its own language files in its pointer; the page layer leaves the model screens alone. Either can change without the other.

## Rules for new code (a model, a section, a function, a new look)
1. Write English only. No language, no translated word and no `if it` in the code.
2. Recognise a choice by its key, place or data attribute, never by the words on the screen. In a model, tests on the shop's words are put back into English by the build (the list `SHOPTEST` in `rules.mjs`); a new word that a program tests goes into that list in the same change. In a page section nothing does that.
3. A sentence is one string. Do not build it from halves that another grammar cannot follow; numbers and names may be joined in.
4. Leave room: +30 % in length, two lines in buttons, no fixed height around text. Rather no words inside pictures; a picture that has them needs a recipe in `site/pictures.json`, then every language gets it.
5. Write links to the shop's own pages as normal links in `href`.
6. A part that must stay as it is gets `translate="no"`. Logos and icons need nothing.
7. Release a model under new file names with its pointer, as always. Nothing else is needed for the languages.

## What the platform allows
Read this table before anything is made for the shop, and check the finished file against it, not the plan.

| Place | Limit | Who checks |
|---|---|---|
| Site-wide Custom JS field (three loaders together) | 6000 characters, 5954 used | `ddtv-loader/field.py` refuses more |
| A description, in every language | 250 000 characters | `sync.py` (keeps under 249 500), the bridge refuses more |
| One request to the bridge, one staged file | 2 MiB | the bridge |
| A name through the bridge | 220 characters | the bridge |
| Options of one product | 100 | the bridge |
| An Instant Site section through the bridge | 85 000 bytes | the bridge |
| Search title and description | about 60 and 155 characters are shown | `lang.py audit`, `verify` |
| A model's pointer | at most 4 files for a screen, names `<model>-...-<20 hex>.js` | the model loader ignores anything else |

A limit that is found later is written here in the same change. A file for the owner to paste is always the complete content of its field, made by its tool.

## The gate for a model: `tools/models.py`
    python3 -I i18n/tools/models.py <reads> <store> <work>
For every model: without translations the build is the live English again; a made-up language leaves no English word on the computer or phone screen; the same clicks give the same choices, prices and bag. It runs before every release of a language and after every change of a tool. On its first run (31 December 2026) it found fifteen small words, "sizes" among them, that had been English on the Italian pages; all 17 models pass since.

## The gate for a language: `tools/prepare.py`, and the rehearsal
The gate above, plus texts, guides, pages and layout, for one language: `READY` or a list. Italian passes it since 31 December 2026. `tools/rehearse.py` does the same with an invented language; run it after a new model, page or tool, so that a fault is found before any real language meets it.

## How a change travels
1. The owner or a session changes a model, a page or the shop.
2. The watcher (`language-watch` in the bridge repository) reads the public pages every hour of the day and after every release of media files. A change is taken seriously only when repeated reads agree.
3. It writes what changed on pull request #209 of the bridge repository. That wakes the session that looks after the languages; the noon check stays as the safety net.
4. The session runs `BRIDGE.md`: reads the product, translates what is new, runs the gate, publishes files, then the shop. Until then the page shows the previous complete version of that language, never a half-translated one.
A session that itself changes a model does steps 3 and 4 in the same release, without waiting for the watcher.
