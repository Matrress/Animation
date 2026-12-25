# Certificates module

One source for the certificates, laboratory tests, production standards and technology; the look comes from each model. **Preview only, not on the shop** (owner's brief of 25 Dec 2026: a working preview before publishing).

- `build-data.mjs` writes `data/records.json`: 12 records in four categories, each with issuer, explanation, limits, document, number, validity, materials, models, status and history. Every record is `pending`: no document has been seen.
- `src/module.js` and `src/module.css`: Quick View, Explore Quality, Deep Dive. `src/skins.mjs`: one line of existing colours per model; toppers take their family's look.
- `build-preview.mjs` writes `preview/index.html` (needs Chillax beside it).

Rules: a customer sees only `verified` records. Test reports, management standards and Siemens monitoring are named for what they are, never as certificates of the finished product. Original marks are placed only from the licensed files; until then the name stands in plain text. GOLS is refused by the build.

To verify a record: enter document, number, validity, materials and models, set `status: 'verified'`, add a line to `history`, run both scripts.
