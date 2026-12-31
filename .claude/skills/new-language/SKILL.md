---
name: new-language
description: Use when a language is added to the Divine DunlopDreams shop, when the owner gives a file with a translation, or when he asks what a language still lacks. Runs the whole route from the file to the verified live pages.
---

# New language

1. Read `i18n/LANGUAGE-PLAYBOOK.md` whole, then `i18n/BRIDGE.md`. The table "Questions already answered" is binding: do not ask those again.
2. Attach `Matrress/divine-siteground-bridge` (push) and take branch `claude/translation-store`, folder `translations/`: the store.
3. Run `python3 -I i18n/tools/lang.py <store> board`: the list of tasks for all languages. Take the first one in order that is not finished (or the one the owner names) and do its next step; `next <lang> <folder>` hands out the texts.
   The language stays switched off until `tools/prepare.py` prints `READY`: only then ask the owner to switch it on, and write everything in the same sitting.
4. If the owner gave a file, start with `take <lang> <file> --dry` and report how much of the shop it covers.
5. Say which model and effort the phase needs before a long phase: translation can run on a lighter model, publishing and code on the strongest.
6. Collect everything the owner must do into one message, once. Speak Bulgarian, briefly. Report as live only what `verify` or a look at the live page has shown.


Read `i18n/COMPATIBILITY.md` first: what the platform allows (the code field holds 6000 characters and is full) and the rules for models and code.
Words inside pictures are part of the language: module `pictures`, playbook section "Words inside pictures". `pictures.py <store> new` in each synchronisation.
