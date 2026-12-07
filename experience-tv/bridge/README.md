# Model bridge

One change, any chosen models. You say what should change and for which models; the bridge applies it to each of them separately, builds, checks, and hands back **the new version, the code and the preview** for every model you named.

Models today (`bridge/models.json`): **Botanic Original**, **Botanic Dual Plush**, **Dunlop Baby & Junior**. A new model is one more entry in that file.

## How you use it

You tell me, in plain words, for example:

- "Make the main button a rounded square in **all** models."
- "Add the film card only in **Botanic and Dual Plush**."
- "Change this sentence in **Baby & Junior** only."

I write the change as a small file (`bridge/changes/<id>.json`), run it on the models you named, and give you:

| For each model | What you get |
|---|---|
| New version | `1.4.0 -> 1.5.0` (patch / minor / major, as the change states) |
| The code | `change.patch` (exactly what changed), `code/` (the changed files whole), `build/` (the built files, each with its SHA-256) |
| The preview | pictures of the built model (`preview/*.png`) and the hand-over page `index.html` with all models side by side |
| The result | `OK`, `BUILT, CHECKS FAILED`, `FAILED` (with the reason) or `SKIPPED` (the change has nothing for that model) |

The page is `bridge/out/<change-id>/index.html`; the same in words is `REPORT.md`.

## Commands

```
node bridge/bridge.mjs list                              models and their versions
node bridge/bridge.mjs new <id> "<title>"                a blank change file
node bridge/bridge.mjs run bridge/changes/<id>.json --models=all
node bridge/bridge.mjs run bridge/changes/<id>.json --models=botanic,dual-plush
        [--tests=none|quick|full]   quick is the default; full adds the slow suites (Botanic: the 214 design rules)
        [--commit]                  a LOCAL commit on a new branch bridge/<id>/<model>; nothing is pushed
        [--no-record]               a trial: the version history is not changed
        [--keep]                    keep the work folder
        [--ref-botanic=<branch>]    work from another branch of that model
```

Run it with `NODE_PATH=$(npm root -g)` set, so that the pictures can be taken (Playwright).

## The change file

```json
{
  "id": "2026-12-07-square-buttons",
  "title": "Main buttons are rounded squares",
  "why": "Owner, 7 Dec: no pills.",
  "bump": "patch",
  "models": "all",
  "ops": [
    { "models": ["botanic"], "file": "docs/mobile/premium/src/graphite.css", "op": "replace", "find": "border-radius: 23px", "with": "border-radius: 12px", "count": 1 },
    { "models": ["dual-plush"], "file": "src/theme.css", "op": "replace", "find": "…", "with": "…" }
  ],
  "verify": [ { "models": ["botanic"], "file": "docs/mobile/premium/src/graphite.css", "absent": "border-radius: 23px" } ]
}
```

- `ops[].models`: `"*"` (default) or the ids it applies to. **The models differ inside, so one wish usually needs one variant per model**; I write each variant against that model's own files.
- Operations: `replace`, `insert-after`, `insert-before`, `regex-replace`, `append`, `prepend`, `write`. **Every anchor is counted** (`count`, default 1): an anchor found a different number of times stops that model, so a change can never silently do nothing or hit the wrong place.
- `verify`: the file must (or must not) contain a text after the change.

## What keeps it safe

- Each model is changed in its **own throw-away worktree** of its branch. The model's branch, PR, store product, media host and site loader are never touched.
- One model failing never stops the others; a failed model is not built from a half-applied change.
- The version history (`bridge/versions.json`) records only models that built and passed their checks.
- The bridge never pushes, publishes, pastes into Ecwid or contacts the shop. `--commit` is local. Taking a result into a branch, a bridge job, or a product is a separate step that needs your word.
- Previews are taken from the built local page with the network cut. (One exception: the Dual Plush preview builder itself downloads its public pictures from the media host with `curl` while it builds; it only reads.)

## What it does not do

- It does not translate one model's code into another's: Botanic is built from its engine, Dual Plush is derived from the vendored Botanic bundle with exact-count patches, Baby & Junior is a separate description build. The change file carries the variant for each.
- The Dual Plush browser tests read the real test page (network) and are not part of the offline checks; run them from the Dual Plush session when a change touches behaviour.
- Botanic must be committed before a run (the bridge works from the committed branch, not from unsaved files).

Tried on the real models (change `demo-selftest`, a harmless comment line): Botanic Original built, 7 of 7 checks, 3 pictures; Dual Plush built with its preview, 2 pictures; Baby & Junior built, 44 files, 2 pictures; all three got a new patch version in the report.

Test of the bridge itself: `node tests/bridge.test.mjs` (two throw-away repositories, 16 checks).
