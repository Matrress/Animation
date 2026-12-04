# Reference standard: Divine Product TV

Status: permanent. Owner's instruction, 4 December 2026: the work done on **Botanic** is the reference. Its architecture, types, rules and organisation are the standard that every other mattress model follows. A model may add its own specifics, but it does not change the standard. Where this document and a model's config disagree, the config is wrong, unless the owner has approved a change to the standard (section 11).

Production deployment is **not** authorised by this document. Nothing here touches a live product.

## 0. The standard in five sentences

1. **Botanic is the reference implementation.** Every rule below was first made to work on Botanic and is tested there.
2. **The engine is shared.** One engine (`engine/`) runs every model. A model never forks it.
3. **A model is configuration plus approved content.** Its config (`products/<id>.config.js`), its asset registry (`products/<id>.assets.js`) and its description are the only model-specific files.
4. **Closed vocabularies are the types.** Option kinds, asset roles, presentations, dialect roles and statuses are fixed lists in `schema/ddtv-schema.js`. A new value is a change to the standard, not a local invention.
5. **Nothing reaches a live product without the owner's approval for that specific change.** The live Botanic product (831592302) is never referenced by the engine, and no model is deployed by a tool.

## 1. Layers

| Layer | Where | Shared by all models? | May a model change it? |
|---|---|---|---|
| Core engine (lifecycle, navigation, Ecwid connector, media, views, mode switching) | `engine/ddtv-engine.*` | Yes | **No.** A need for an engine change is reported, not patched into one model. |
| Scene library (screens built from the description) | `engine/ddtv-scenes.*` | Yes | Only through the content dialect and option kinds (sections 3 and 4). |
| Gallery integration (image adapter, View Model Gallery) | `engine/ddtv-gallery.*` | Yes | Only through its feature flag. |
| Visual Asset Registry and model descriptor | `engine/ddtv-assets.js`, `engine/ddtv-model.js` | Yes | Through the model's registry file and features. |
| Selection rules and host pages | `engine/selection-rules.js`, `engine/*-host.js` | Yes | No. |
| Store profile (the Divine store's own theme selectors and labels) | `products/profiles/divine-store.profile.js` | Per store | Models extend it; they do not copy it. |
| Model configuration | `products/<id>.config.js` | No | Yes. This is the model's own file. |
| Model asset registry | `products/<id>.assets.js` | No | Yes. Every asset needs owner approval (section 7). |
| Model description | `source/<id>-description.html` | No | Yes, approved text only. |
| Tooling (scaffold, validator, build, inventory) | `tools/`, `schema/` | Yes | No. |
| Tests (offline, design rules, live probes) | `tests/`, `tests/live/` | Yes | Tests may be added for a model; the shared tests must keep passing for every model. |

## 2. The types

The type catalogue is generated from the code in section 12. The rules that use it:

- A value outside a closed list is an **error** in the validator (`tools/validate-model.mjs`). A custom option kind is allowed only if it is registered through `DDTV.kinds`.
- A key the config does not know is a **warning**, and it is ignored. It is never silently used.
- The **model status** says how far a model has got: `placeholder`, `development`, `test`, `approved`, `live`. Only the owner moves a model to `approved` or `live`.
- The **`production` flag** in the index says the model is built to production standard. It does **not** mean the model is deployed. The **`deployment`** field is the one that matters: `not-authorised` means nothing is published.

## 3. Option kinds (how a choice is read and drawn)

| Kind | Meaning | Used for (Botanic) |
|---|---|---|
| `size` | Dimensions, read as width × length (and cm). | Size |
| `depth` | Height or thickness choice. | Depth |
| `firmness` | A firmness level, shown on the firmness scale. | Firmness |
| `cover` | A cover, shown with its material and care information. | Cover |
| `list` | Any other plain choice: a title, an optional detail, an optional text. Nothing about the product is assumed. | (available for other models) |

Without a `kind` the kind is the option's key, so Botanic's options need no declaration. A model with a different option (for example "Height" or "Colour") declares `kind: 'list'`, or registers its own kind through `DDTV.kinds`. The summary screen follows the model's own options in its own order.

## 4. The content dialect (how a description is read)

The scene library reads the description through **one named table** of 32 roles (`DDTV.dialect`, listed in section 12). The defaults are Botanic's markup. A model whose description uses other markup overrides only the roles that differ, in its config:

```js
dialect: { statsRow: 'x-stats', factsRow: '.spec-row' }
```

Roles ending in `Row`, `Table`, `Wide`, `quote` or `chart` are class tokens. Every other role is a CSS selector. A test fails if a Botanic class name appears in the shared code outside the table.

## 5. Screen rules

- **One topic, one screen, nothing leaves the glass** (rule R68, `docs/SCREEN-FIT-RULE.md`). The basis is the smallest screen the television is designed for (iPad landscape); the rule holds for every larger screen. Nothing scrolls inside the television.
- **Three parts of every screen are fixed:** the Explore and Select & Buy menus on top, the topic tree on the left, and "Your selection" on the right. Back and Next sit in the middle, and never cover text.
- A phone does not get the television. It gets the classic product view.
- A model with no video gets a hero without a stage (the engine handles this; the model does not add a placeholder).

## 6. Design rules

`tests/design-rules.mjs` holds the labelled design rules (R-numbers) that the television must meet. Examples, with what they protect:

| Rule | Protects |
|---|---|
| R1 | Rounded corners only; no pill or round buttons. |
| R3 | The middle stage is the light one (not dark, not grey). |
| R5 | The Explore topics sit on top and none repeats a Select & Buy button. |
| R8 | The television frame is thin. |
| R9 | The leaf is the Botanic green, not a milky one. |
| R40 | Contrast of text on the green buttons (WCAG AA for large text). |
| R68 | Every screen fits the glass (three glass sizes; section 5). |

A design rule is a **shared** rule: it applies to every model unless the owner records an exception for that model in `docs/DECISIONS.md`. A model may not weaken a rule to pass its own tests.

## 7. Content and evidence rules

- **Ecwid owns the photographs and the prices.** Image addresses are copied from Ecwid (the product record, the media manifest tools); they are never typed or derived. Prices are read from Ecwid, never stored in a model.
- **Only verified content.** A model's facts, option titles and texts come from its own verified product data (`docs/ONBOARDING-NEW-MODEL.md`, step 2). Nothing is taken from another model. If a fact is missing, the feature stays off.
- **Every asset is approved by the owner** before it enters a registry, with a status and a scope (`model` or `shared`).
- **Evidence levels**, used in every report: **E1** simulated page; **E2** the real public Ecwid DOM, read-only; **E3** the real test product; **E4** real devices and Safari. A claim is labelled with the level it was checked at. A green test run is not an E3 or E4 claim.
- Documents label each statement: **[IMPLEMENTED]**, **[THIS PHASE]**, **[PREPARED]**, **[PLANNED]**, **[NOT VERIFIED]**.

## 8. Approval gates (who decides what)

| Decision | Who |
|---|---|
| Any change to the standard (this document, the engine, the types, the design rules) | Owner |
| Any new model entering the index, and its test product id | Owner (the tool refuses a live id) |
| Approved content, assets, prices, claims | Owner |
| Moving a model to `approved` or `live`, or any deployment | Owner, written, per change |
| Visual approval of each screen | Owner |

No tool in this repository deploys anything. A model's build output is a file for the owner to review.

## 9. What a model may vary, and what it must not

| A model **may** vary | A model **must not** vary |
|---|---|
| Its options, their kinds and titles | The engine and its lifecycle |
| Its content dialect (markup roles) | The type lists in the schema |
| Its topics and the scene each topic uses (its config) | Design rules (no exceptions without a recorded decision) |
| Its approved assets and their scope | Store-level selectors (they come from the store profile) |
| Its features (switch a feature off) | The live product guard |
| Its copy, in approved British English | Shared behaviour that another model depends on |

## 10. The procedure for a new model

The full procedure is `docs/ONBOARDING-NEW-MODEL.md` (ten steps). In short:

1. The owner names the **test** product (never a live one).
2. `node tools/new-model.mjs <id> --name "…" --product-id <test id>` scaffolds the config, the registry and a stub description, and registers the model as `development`, not authorised.
3. The model's own verified content and approved assets replace the stubs.
4. The model is checked against the standard, all three must pass:
   - `node tools/validate-model.mjs` (structure, types, cross-model integrity)
   - `node tests/model-reuse.mjs` (the shared engine still runs the model, and the other model is unaffected)
   - `node tests/design-rules.mjs` (the design rules, with the model's own description where it applies)
5. `node tools/reference-inventory.mjs --check` confirms this document still matches the code.
6. The owner reviews screen by screen (screen-fit rule included) and approves each step.

## 11. Changing the standard

A change to the engine, a type list, a design rule or this document is a change to every model at once. It needs:

1. A written reason in `docs/DECISIONS.md`, with the owner's approval.
2. A test that fails before the change and passes after it.
3. A rerun of the reference gate on **Botanic first**, then on every other model.
4. A regenerated inventory (`node tools/reference-inventory.mjs --write`).

If a model needs something the standard does not allow, the model waits, or the owner decides the standard changes. A model does not get a private exception in the engine.

## 12. Inventory (generated from the code)

The block below is generated by `tools/reference-inventory.mjs`. Do not edit it by hand. `--check` fails when it is out of date.

<!-- inventory:begin -->
### Models (from `products/models.json`)

| Model | Status | Deployment | Production | Test product ids |
|---|---|---|---|---|
| `botanic` | test | not-authorised | yes | 876405767 |
| `placeholder` | placeholder | not-authorised | no | — |

### Types (from `schema/ddtv-schema.js`)

| Vocabulary | Values |
|---|---|
| Model status | `placeholder`, `development`, `test`, `approved`, `live` |
| Option kind (built-in) | `size`, `depth`, `firmness`, `cover`, `list` |
| Feature flag | `modelGallery`, `storefrontImages`, `stackedLayout`, `classicHighlight`, `contextualVisuals` |
| Asset type | `image`, `video` |
| Asset role | `main`, `gallery`, `lifestyle`, `detail`, `construction`, `technical`, `cover`, `educational`, `video`, `animation` |
| Asset scope | `model`, `shared` |
| Asset status | `active`, `inactive` |
| Presentation (contextual visual) | `inline`, `panel`, `expandable`, `media`, `response` |
| Relation (contextual visual) | `explains`, `illustrates`, `compares`, `responds-to` |
| Structural asset role (shared across models only as a whole) | `construction`, `technical`, `animation` |
| Content dialect role (32) | `summaryNoise`, `quote`, `statsRow`, `statsItem`, `statsValue`, `statsLabel`, `factsTable`, `factsRow`, `factsKey`, `factsValue`, `chart`, `chartTitle`, `chartRow`, `chartName`, `chartPct`, `headTitle`, `headNumber`, `headSub`, `mediaMode`, `mediaTitle`, `mediaDesc`, `factLabel`, `factValue`, `factPills`, `factNote`, `factWide`, `coverTag`, `coverBody`, `decisionMark`, `decisionLabel`, `decisionHint`, `detailBody` |

### Shared engine (from `engine/`)

| File | Lines | Role |
|---|---|---|
| `engine/ddtv-assets.js` | 138 | Visual Asset Registry: access and validation |
| `engine/ddtv-engine.css` | 600 | — |
| `engine/ddtv-engine.js` | 1562 | lifecycle, navigation, Ecwid connector, media, views, mode switching |
| `engine/ddtv-gallery.css` | 220 | — |
| `engine/ddtv-gallery.js` | 721 | gallery integration: image adapter, View Model Gallery |
| `engine/ddtv-model.js` | 134 | model descriptor: features, options, contextual visuals |
| `engine/ddtv-scenes.css` | 571 | — |
| `engine/ddtv-scenes.js` | 1009 | scene library: turns the description into screens (uses the content dialect) |
| `engine/experience-host.js` | 447 | host page for the experience |
| `engine/phone-host.js` | 69 | host page for the phone experience |
| `engine/selection-rules.js` | 54 | selection rules shared by the selection screens |

### Model files (from `products/`)

| File | Lines | Owned by |
|---|---|---|
| `products/botanic.assets.js` | 289 | Botanic (reference model) |
| `products/botanic.config.js` | 397 | Botanic (reference model) |
| `products/botanic.gallery.json` | 113 | Botanic (reference model) |
| `products/botanic.media.js` | 29 | Botanic (reference model) |
| `products/botanic.terms.json` | 23 | Botanic (reference model) |
| `products/botanic.zones.js` | 13 | Botanic (reference model) |
| `products/models.json` | 36 | index (all models) |

### Rules and tests (from `tests/`)

- Design rules: **71** labelled rules (R1 to R72) in `tests/design-rules.mjs`. A rule may hold several checks; the run prints the total.
- Offline test files: **15** in `tests/` (fixtures and helpers included).
- Live test files: **29** in `tests/live/` (browser scripts and probes; how to run them is in `tests/live/README.md`).
- Validator: `tools/validate-model.mjs` (structure, semantics, cross-model integrity, assets).

<!-- inventory:end -->

## 13. Known gaps (stated, not hidden)

- **One model on the standard.** Botanic is the only model built on this engine and registered in `products/models.json`. The baby and junior mattress (Dunlop 100% Natural Baby & Junior, Ecwid product 876311857) is **live on the public store** (page returns HTTP 200 on 4 December 2026; the store shows it enabled at 249). It was built as a **separate implementation** in `divine-baby-junior/` (Experience 2.19.0, site loader 1.0) on other branches of the Animation repository, not as a configuration of this engine. It therefore does **not yet follow this standard**. Bringing it under the standard (a config, the shared engine, the registry, the validator) is the next piece of work, and it needs the owner's decision about the live product first.
- **No real device run recorded in this document.** The iPad and iPhone results are the owner's; they are recorded in `docs/DECISIONS.md`, not verified here (E4).
- **The phone layer fix** (print-media font loading for iPad) is built but not published. It needs the owner's decision.
- **Contextual visuals are prepared, not used.** The interface and validation exist; no Botanic screen uses them yet.
- **Live probes** (`tests/live/`) read the public live page only, and they are run by hand (see `tests/live/README.md`). They are not part of the reference gate.
