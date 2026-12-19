# Orthopaedic Coconut Coir | Project status

- Product: Ecwid 644846882, https://divinedunlop.com/products/orthopaedic-coconut-coirs-100-organic-latex
- Design: owner's Revision 07 (Affinity, coconut palette, Chillax) + **Revision 08 Firm Side & Safe Side** (final, overrides every earlier two-face text)
- Branch: `claude/orthopaedic-r08` in `Matrress/Animation`
- Last update: 19 Dec 2026, Claude Code session `session_012wczzzKwUWbHKavWiTj7A5`

## Where things are

| Path | What |
|---|---|
| `backup/` | Archive of the live product **before** Revision 08: SSR description (sha256 `258cedfb…`), live page, full product JSON (snapshot `51acb145…`). Restore through the bridge if ever needed |
| `fixtures/options-644846882.json` | Read-only snapshot of the native options: SIZE 22 + "For Custom Size CONTACT US", DEPTH 17 / 20 (+£99) / 25 (+£150), COVERS 4 (Cashmere +£77). Unchanged by this work |
| `source/owner/` | Revision 08 instructions, navigation handoff, Rev08 content JSON, navigation routes |
| `source/media/`, `source/media-web/`, `tools/optimise-media.py` | Owner originals and the optimised web set (6.3 MB → 2.5 MB; cutaways, covers and posters unchanged) |
| `src/ortho.css`, `src/standard-view.js` | Orthopaedic skin additions and the Classic View kit (coconut size families, depth cards with the cutaways, cover swatches) |
| `build-ortho.mjs` | Builds `dist/orthopaedic-tv-<sha20>.js` = hash-checked Botanic Rev18 start + shared V3 engine (Orthopaedic patches) + Botanic Rev18 host. Content checks: Rev08 forbidden words, every route valid, external links only to divinedunlop.com |
| `dist/` | `orthopaedic-tv-024fd9e1fd6de6a5c740.js` (318 338 B), 24 media `orthopaedic-<sha20>.*`, `manifest.json`. Deterministic: rebuilding gives the same bytes |
| `standard/build-standard.mjs` → `standard/dist/orthopaedic-description.html` | Classic View product description (86 475 B, sha256 `2fd1a7fb…`) with the pointer `#ddtv-pointer` (model `orthopaedic`, channel live, TV file above, no phone file: phones get the Classic page) |
| `preview/build-preview.mjs` | Offline product page from the fixtures (simulated shop, no orders) |
| `../ddtv-loader/ddtv-loader-v2.8*.js`, `CUSTOM-JS-FIELD-PASTE-v2.8-ALL-MODELS.html` | Loader 2.8 = 2.7 + `orthopaedic` in the registry (live 644846882, no test product, loading colour `#F7F7F7`). Collection block 3.15.0 byte-identical |
| `../ddtv-loader/test/loader28.test.cjs` | 2.7 vs 2.8 in Chromium: **23/23 pass** (every 2.7 case identical, incl. Botanic Rev19 two-file pointer; 6 new Orthopaedic cases) |

## Checks done (offline preview)

- 264/264 size × depth × cover combinations: Classic picker → native Ecwid selects → price (= option modifiers) → Interactive View state; 0 mismatches, 0 page errors.
- 24 TV routes screenshotted against the Rev08 PDF; Review shows the fixed "Firmness: Extra Firm (Not selectable)" row.
- Classic ⇄ Interactive View keeps the selection; iPad portrait/landscape TV; phone: TV not mounted, Classic page without horizontal overflow.

## Publication state

| Step | State |
|---|---|
| Media + TV file | Bridge PR [Matrress/divine-siteground-bridge#148](https://github.com/Matrress/divine-siteground-bridge/pull/148): 25 jobs, payloads verified. **Merge pending** (merging runs the protected upload) |
| Product description | Staged upload `65d6563a0cf2cbc98991741d353d1bd1`, verify ✔, preview ✔ and apply dry-run ✔ against fingerprint `e661d5f9…`. **Apply waits for the media to be live** (otherwise the Classic page would show missing images) |
| Loader 2.8 | Must be pasted by the owner into Ecwid → Settings → Custom JS (the bridge cannot write that field). Until then the product shows the Classic View page (works without the TV) |

## Deviations from the source material (deliberate)

- The old v1.47 description was not carried over: it contains "Firm+", "Safe Firm", "Hard Extra Firm" and "Max", which Revision 08 forbids. It is archived in `backup/`.
- "25 cm · Max" is named "25 cm · Two Coir Sections".
- "contact-us" links point to the live https://divinedunlop.com/contacts.
- The Guidance topic highlights "Discover" in the band (Rev07 layout has no own band entry for Guidance).
- Safe Side is never presented as a medical, warranty, fit or safety guarantee; firmness is fixed (Extra Firm), not a choice; the turn-over arrow is not a purchase control.

## Tests (`test/`, run against the offline preview: `node test/<file> http://127.0.0.1:8765/orthopaedic/index.html`)

| File | Result 19 Dec 2026 |
|---|---|
| `combo.cjs` | 264 / 264 combinations in sync, 0 errors |
| `crawl.cjs <url> <shard> <shards>` | 76 screens, 2 373 clicks (4 shards), 0 page errors. Links open in a new tab only to divinedunlop.com (Botanic Dual Plush, Bio Comfort, Contacts, this product). Controls without visible change: the current view's own "Interactive View" button and Add to Bag before the selection is complete (disabled, with "Still to choose") — both by design |
| `classic.cjs` | Classic View pickers drive the shop's selects; state kept between views; iPad and phone layouts |
| `routes.cjs` | 24 screenshots of the main routes |
