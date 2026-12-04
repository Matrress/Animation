# Brief for a new model chat

Use this file when a new chat starts work on one product model (for example Botanic Dual Plush). The reference chat keeps the shared standard. A model chat builds one model on it and must not change the standard.

## Paste this into the new chat

> You are working on one product model of Divine Product TV. The reference is Botanic. Repository: `Matrress/Animation`, branch `claude/funny-johnson-b4mod7`, folder `experience-tv/`.
>
> Before anything else, read in this order and report what you found:
> 1. `experience-tv/docs/REFERENCE-STANDARD.md` (the standard; it is binding)
> 2. `experience-tv/docs/ONBOARDING-NEW-MODEL.md` (the ten steps)
> 3. `experience-tv/docs/MODEL-CHAT-BRIEF.md` (this file: the boundaries and the blockers)
> 4. The last 80 lines of `experience-tv/docs/DECISIONS.md`
> 5. `experience-tv/products/models.json`
>
> Then run, from `experience-tv/`: `node tools/validate-model.mjs`, `node tests/model-reuse.mjs`, `node tools/reference-inventory.mjs --check`. Report the results. The design rules `node tests/design-rules.mjs` take about 6 to 8 minutes; run them in the background.
>
> Rules for this chat:
> - You may add only: `products/<id>.config.js`, `products/<id>.assets.js`, `source/<id>-*`, `docs/models/<id>/`, and one entry in `products/models.json`.
> - You must not edit `engine/`, `schema/`, `tools/`, `tests/` (except adding model-specific tests), the Botanic files, or the standard. If the engine does not fit the model, write the finding in `docs/models/<id>/FINDINGS.md` and stop. The owner decides in the reference chat.
> - Never use a live Ecwid product id. Use a disabled test copy only. The owner names it.
> - Nothing is deployed and nothing is published to the store. Each live step needs the owner's written approval for that specific change.
> - Every statement about the store or the live site must say what you actually checked (read-only Ecwid read, public page HTTP check, or nothing).
> - Write British English in customer-facing copy. Ask the owner only when the answer changes what you build.
>
> Start with step 1 of the onboarding: ask the owner for the test product id and the approved description.

## Blockers for Botanic Dual Plush (check these first)

1. **Price 0 is the base of a configured product, not a fault.** Product `775209252` ("BOTANIC DUAL PLUSH …") starts at 0 and the price is built from its options: each choice carries an absolute price modifier (for example Size "Single 90 x 190 cm" +877), and the price appears when the choices are made. The owner confirmed this on 4 December 2026. The product was last updated on 27 November 2026 22:36 UTC by someone other than this work. Never use it for tests. Open point: the options are not all required in the storefront, so check that a visitor cannot add the product to the bag without choosing the options.
2. **A disabled test copy is needed.** The owner must name a disabled test product for Dual Plush.
3. **Dual firmness is a pair** (mattress plus topper). The firmness step needs its own design for dual models before the model is added (`docs/ARCHITECTURE-MULTI-MODEL.md`, section on dual models).
4. **The Botanic description links to Dual Plush in three places** (`source/botanic-original-description.html`, around lines 2254, 2569 and 2668). Those links must keep working after any change.
5. **Its own verified content** comes from the owner: description, option titles, approved assets. Nothing is copied from Botanic.

## Precedent to avoid

The baby and junior mattress was built as a separate implementation in `divine-baby-junior/` (Experience 2.19.0), on other branches. It is live on the public store (HTTP 200 on 4 December 2026) and does not follow this standard yet. Do not repeat that path. Dual Plush is built on the standard from the start.
