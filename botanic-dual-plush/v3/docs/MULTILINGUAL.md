# Multilingual readiness (Ecwid, 14 languages)

> 27 December 2026: the working tools and the current English master are in [`/i18n`](../../../i18n/README.md) and serve every model.
> `v3/i18n` and `v3/tools/i18n-extract.mjs` are the first draft of 17 December, kept as a record. The rules below still stand.

Status 16 December 2026. English is the master and the only public language.
No Ecwid storefront language has been enabled, no translated listing has been
published, and no unreleased language resource is public.

## Permanent project rule

Recorded from the owner's *Multilingual Development Standard* and *English
Release & International Readiness* instructions (16 December 2026):

1. Every task includes multilingual maintenance. The owner never has to ask for
   a per-language change: when English changes, the language resources are
   updated or marked stale in the same task, and the report says which.
2. Languages: English master, plus German, Swedish, Danish, Norwegian, Finnish,
   Italian, French, Spanish, Dutch, Polish, Greek, Portuguese and Czech.
   Bulgarian and Romanian are excluded.
3. Language resources stay separate from code. A page loads only the language it
   needs; a missing or stale string falls back to English.
4. Translations are natural, written for a native reader, not word for word.
   British English stays the master wording.
5. Translations are prepared privately. Do not enable an Ecwid storefront
   language, publish a translated listing or expose an unreleased resource
   until the owner authorises it.
6. Currency, payments, delivery, product IDs and prices do not change with
   language.
7. Order of work for an owner review: English first; translations of that
   English only after the owner approves it (the Dual Plush Owner Review V3
   names Swedish, German, Danish and Italian as the first set). Botanic Original
   English is locked.

## What the store has now (checked on the live page and through the bridge)

| Item | Value |
|---|---|
| Store | 100333285, Instant Site, GBP |
| Storefront languages | `enabledLanguages: ["en"]`, `visibleTranslationLanguages: ["en"]`, `<html lang="en">` |
| Product translation fields | `nameTranslated`, `descriptionTranslated`, `seoTitleTranslated`, `seoDescriptionTranslated`, `subtitleTranslated`, `ribbonTranslated`, `options[].nameTranslated`, `choices[].textTranslated`, `attributes[].valueTranslated` — all carry only `en` |

## How Ecwid does multilingual

From the Ecwid Help Center:

- [Understanding Ecwid store and site translation](https://support.ecwid.com/hc/en-us/articles/5612557162140-Understanding-Ecwid-store-and-site-translation):
  the store has one default language and any number of additional ones; 36
  languages are fully translated, including all 13 of our targets. The store and
  the site are translated separately. A New-Gen Instant Site is shown in the
  default language whatever the visitor's country or browser language; the
  visitor changes language with the language switcher, and then site and store
  both show that language.
- [Offering your store in multiple languages](https://support.ecwid.com/hc/en-us/articles/360000070005-Offering-your-store-in-multiple-languages):
  the catalogue (product names, descriptions, options, attributes, categories)
  is translated by us; Ecwid translates its own texts (buttons, invoices,
  e-mails). Translations can be added in bulk.
- [Creating a multilingual site with Ecwid Instant Site](https://support.ecwid.com/hc/en-us/articles/5570374007452-Creating-a-multilingual-site-with-Ecwid-Instant-Site):
  site content is not translated automatically; every added language appears in
  the switcher straight away, so a language must be complete before it is added.
- [Sending multilingual email notifications](https://support.ecwid.com/hc/en-us/articles/5505275021980-Sending-multilingual-email-notifications-to-customers):
  notifications follow the customer's language once languages are enabled.
- The multilingual feature depends on the Ecwid plan; check the plan before activation.

## What this means for the Experience TV

The TV and Classic View are our own code inside the product description, so
Ecwid does not translate them. Each language needs:

| Part | Where the text lives | How it would be delivered |
|---|---|---|
| Experience TV (both models) | compiled content in the TV bundle | one resource file per language, loaded for the active language only |
| Interface labels (buttons, steps, prices text) | `src/engine.js` | the same per-language resource; labels must first be moved out of the code |
| Classic / Standard View | the std bundle | as above |
| Welcome / Preview | product description HTML | `descriptionTranslated.<lang>` |
| Product name, options, choices, SEO | Ecwid catalogue | Ecwid translated fields |

## Gaps to close before any activation

1. **Bridge.** The staged-HTML apply writes only `description`. Writing
   `descriptionTranslated` and the other translated fields needs a bridge
   extension with the same fingerprint and backup rules. The bridge profile read
   has no languages block, and its Instant Site API is not configured.
2. **Option matching.** The TV reads Ecwid option and choice texts and matches
   them to its own selection steps. With another language active, Ecwid returns
   translated choice texts, which would break that matching. The engine must
   match on option/choice IDs (or on the English text from the API), not on the
   visible text. This is the main technical risk.
3. **Interface labels** are written into `src/engine.js`; they are listed in
   `i18n/en/ui.json` but not yet read from a resource.
4. **Language detection.** The TV must follow Ecwid's active language (the
   storefront `lang` / Ecwid API), not the browser language, so it always matches
   the switcher.
5. **Prices** stay Ecwid's own; only the words around them are translated.

## Language resources (this repository)

- `i18n/en/<set>.json` — the English master, keyed by content path, each entry
  with a short hash of its text. Generated by `node tools/i18n-extract.mjs`
  after every build; never edited by hand.
- `i18n/manifest.json` and `i18n/COVERAGE.md` — languages, source build and
  coverage per language.
- Translations are **not** stored in this repository, because it is public.
  They live in the private store named by `I18N_PRIVATE_DIR` (default
  `i18n/locales/`, ignored by git), one file per language and set, each entry
  carrying the hash of the English it was made from. When the English changes,
  the entry is reported as stale and English is shown until it is updated.

## Activation outline (only after the owner authorises it)

1. Translate and review privately; coverage 100% current for the language.
2. Extend the bridge for translated fields; move interface labels to resources;
   switch option matching to IDs. Test with the language enabled on a disabled
   test product only.
3. Enable the language in Ecwid, translate catalogue fields and the Instant Site,
   then check every view on desktop, iPad and mobile.
