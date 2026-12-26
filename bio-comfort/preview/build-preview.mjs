#!/usr/bin/env node
/* PREVIEW ONLY: one folder per model with the REAL built bundle (dist/), its media next to it (the bundle loads them from its own folder,
   as it does from media.divinedunlop.com/ddtv/), and a SIMULATED Ecwid product page around it (sim.js): the native option texts and
   price modifiers of the read-only snapshot in fixtures/, no server, no bag, no checkout, no order.
   Usage: node bio-comfort/preview/build-preview.mjs <out-dir> [model ...] */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MODELS } from '../src/models.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'preview-out'));
const man = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist/manifest.json'), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const money = (n) => '£' + (+n).toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ',');
const want = process.argv.slice(3).length ? process.argv.slice(3) : Object.keys(man);
for (const key of want) {
  const m = man[key], model = MODELS[key]; if (!m) continue;
  const dir = path.join(OUT, key); fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'dist', m.tv), path.join(dir, 'tv.js'));
  for (const f of m.media) fs.copyFileSync(path.join(ROOT, 'dist/media', f), path.join(dir, f));
  fs.copyFileSync(path.join(HERE, 'sim.js'), path.join(dir, 'sim.js'));
  for (const f of fs.readdirSync(path.join(HERE, 'micro'))) fs.copyFileSync(path.join(HERE, 'micro', f), path.join(dir, f));   // the shared micro films, as they are on media.divinedunlop.com/videos/
  const NATIVE = JSON.parse(fs.readFileSync(path.join(ROOT, 'fixtures', `options-${model.live}.json`), 'utf8'));
  const opts = NATIVE.options.map((o) => `<div class="product-details-module details-product-option details-product-option--select"><div class="product-details-module__title ec-header-h6 details-product-option__title">${esc(o.name)}</div><div class="product-details-module__content"><div class="form-control form-control--flexible form-control--empty form-control--select"><input class="form-control__text" readonly type="text" tabindex="-1" aria-label="${esc(o.name)}"><select aria-label="${esc(o.name)}" class="form-control__select"><option selected>Please choose</option>${o.choices.map((c) => `<option value="${esc(c.text)}">${esc(c.text)}${c.priceModifier ? ' (+' + money(c.priceModifier) + ')' : ''}</option>`).join('')}</select></div></div></div>`).join('\n');
  const sim = { productId: model.live, name: model.full, base: NATIVE.price || 0, options: NATIVE.options.map((o) => ({ name: o.name, choices: o.choices.map((c) => ({ text: c.text, priceModifier: c.priceModifierType === 'PERCENT' ? 0 : c.priceModifier })) })), tv: 'tv.js' };
  const book = JSON.parse(fs.readFileSync(path.join(ROOT, 'source', key, 'book.json'), 'utf8'));
  let desc = '<div id="ddtv-pointer" data-ddtv-v="1" data-ddtv-model="' + key + '" data-ddtv-channel="live" data-ddtv-product="' + model.live + '" data-ddtv-tv="' + m.tv + '"></div>' +
    '<h2>' + esc(model.full) + '</h2><p>Preview stand-in for the long description (the real description stays in the shop and is folded under the television).</p>' +
    book.topics.map((t) => '<h3>' + esc(t.title) + '</h3>' + t.questions.map((q) => '<h4>' + esc(q.qa.title) + '</h4><p>' + esc(q.qa.lead.replace(/\*\*/g, '')) + '</p>').join('')).join('');
  /* STD_DESC_DIR: the generated Classic View description (standard/dist) in place of the stand-in, its pointer naming this build's television */
  if (process.env.STD_DESC_DIR) desc = fs.readFileSync(path.join(process.env.STD_DESC_DIR, key + '-description.html'), 'utf8').replace(/data-ddtv-tv="[^"]+"/, 'data-ddtv-tv="' + m.tv + '"');
  const html = fs.readFileSync(path.join(HERE, 'shop.template.html'), 'utf8')
    .replace('{{OPTIONS}}', () => opts).replace('{{DESC}}', () => desc).replace('{{MAIN}}', m.media.find((f) => true) || '')
    .replace(/{{NAME}}/g, esc(model.full)).replace('{{PID}}', String(model.live)).replace('{{TITLE}}', esc(NATIVE.name))
    .replace('{{SIM}}', () => JSON.stringify(sim).replace(/</g, '\\u003c'));
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log('preview ' + key + ': ' + path.join(dir, 'index.html') + ' · ' + m.media.length + ' media');
}
