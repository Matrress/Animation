#!/usr/bin/env node
/* PREVIEW ONLY: one folder per model with the REAL Version 3 bundle (v3/dist/), its pictures next to it (the bundle loads them from its own
   folder, as it will from media.divinedunlop.com/ddtv/), the unchanged Revision 18 standard file (the Classic View's Standard Module drawings)
   and a SIMULATED Ecwid product page around it (sim.js): the native option texts and price modifiers of the read-only snapshot in
   v3/fixtures/, no server, no bag, no checkout, no order. ?promo=10|15|20 shows a store promotion the way Ecwid does.
   Usage: node v3/preview/build-preview.mjs <out-dir> */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MODELS } from '../src/models.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), V3 = path.join(HERE, '..'), ROOT = path.resolve(V3, '..', '..');
const OUT = path.resolve(process.argv[2] || path.join(V3, 'preview-out'));
const man = JSON.parse(fs.readFileSync(path.join(V3, 'dist/manifest.json'), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const money = (n) => '£' + (+n).toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ',');
for (const key of Object.keys(man.models)) {
  const m = man.models[key], model = MODELS[key];
  const dir = path.join(OUT, key); fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(path.join(V3, 'dist', m.file), path.join(dir, m.file));
  for (const f of fs.readdirSync(path.join(V3, 'dist')).filter((f) => f.startsWith('v3-'))) fs.copyFileSync(path.join(V3, 'dist', f), path.join(dir, f));
  if (m.stdUrl) fs.copyFileSync(path.join(path.dirname(path.join(ROOT, model.host.src)), m.stdUrl), path.join(dir, m.stdUrl));
  fs.copyFileSync(path.join(HERE, 'sim.js'), path.join(dir, 'sim.js'));
  const NATIVE = JSON.parse(fs.readFileSync(path.join(V3, 'fixtures', `options-${model.live}.json`), 'utf8'));
  const opts = NATIVE.options.map((o) => `<div class="product-details-module details-product-option details-product-option--select"><div class="product-details-module__title ec-header-h6 details-product-option__title">${esc(o.name)}</div><div class="product-details-module__content"><div class="form-control form-control--flexible form-control--empty form-control--select"><input class="form-control__text" readonly type="text" tabindex="-1" aria-label="${esc(o.name)}"><select aria-label="${esc(o.name)}" class="form-control__select"><option selected>Please choose</option>${o.choices.map((c) => `<option value="${esc(c.text)}">${esc(c.text)}${c.priceModifier ? ' (+' + money(c.priceModifier) + ')' : ''}</option>`).join('')}</select></div></div></div>`).join('\n');
  const sim = { productId: model.live, name: model.name.join(' '), base: NATIVE.price || 0, options: NATIVE.options.map((o) => ({ name: o.name, choices: o.choices.map((c) => ({ text: c.text, priceModifier: c.priceModifierType === 'PERCENT' ? 0 : c.priceModifier })) })), tv: m.file };
  const C = JSON.parse(fs.readFileSync(path.join(V3, 'dist', `${key}-c.json`), 'utf8'));
  const desc = '<h2>' + esc(model.name.join(' ')) + '</h2><p>Preview stand-in for the long description and its Standard Module (the real description stays in the shop and becomes the Classic View).</p>' +
    C.topics.map((t) => '<h3>' + esc(t.title) + '</h3>' + t.qs.map((q) => '<h4>' + esc(q.title) + '</h4><p>' + esc(String(q.lead).replace(/\*\*/g, '')) + '</p>').join('')).join('');
  const main = C.selPhoto.replace('__BASE__', '');
  const html = fs.readFileSync(path.join(HERE, 'shop.template.html'), 'utf8')
    .replace('{{OPTIONS}}', () => opts).replace('{{DESC}}', () => desc).replace('{{MAIN}}', main)
    .replace(/{{NAME}}/g, esc(model.name.join(' '))).replace('{{PID}}', String(model.live)).replace('{{TITLE}}', esc(NATIVE.name))
    .replace('<script>window.__SIM', () => `<script>window.__ddtvAllow = [${model.live}];</script>\n<script>window.__SIM`)
    .replace('{{SIM}}', () => JSON.stringify(sim).replace(/</g, '\\u003c'));
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log('preview ' + key + ': ' + path.join(dir, 'index.html'));
}
