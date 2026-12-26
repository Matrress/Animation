#!/usr/bin/env node
/* PREVIEW ONLY: the REAL built Baby & Junior television (dist/), its media beside it (as on media.divinedunlop.com/ddtv/), inside the shared
   SIMULATED Ecwid product page of the Bio preview (bio-comfort/preview/sim.js + shop.template.html: no server, no bag, no checkout, no order),
   with the native option texts and the price of every size and height of the read-only snapshot in fixtures/options-876311857.json. The simulated shop's
   sum of modifiers is changed, in this preview's own copy, to the shop's price per combination.
   STD_DESC=<file>: the generated Classic View description (standard/dist) in place of the stand-in, its pointer naming this build.
   Usage: node baby/preview/build-preview.mjs <out-dir> */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, '..'), SHARED = path.join(ROOT, '..', 'bio-comfort', 'preview');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'preview-out'));
const man = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist/manifest.json'), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const money = (n) => '£' + (+n).toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ',');
const dir = path.join(OUT, 'baby'); fs.mkdirSync(dir, { recursive: true });
fs.copyFileSync(path.join(ROOT, 'dist', man.tv), path.join(dir, 'tv.js'));
for (const f of Object.values(man.media)) fs.copyFileSync(path.join(ROOT, 'dist/media', f), path.join(dir, f));
{ const s = fs.readFileSync(path.join(SHARED, 'sim.js'), 'utf8'), from = 'function total() { var t = P.base;', to = "function total() { var t = P.base, ck = sels().map(function (s) { return s.selectedIndex > 0 ? s.value : ''; }).join('|'); if (P.combos[ck] != null) return P.combos[ck];";
  if (s.split(from).length !== 2) throw new Error('the simulated shop has changed: total()'); fs.writeFileSync(path.join(dir, 'sim.js'), s.replace(from, to)); }
const NATIVE = JSON.parse(fs.readFileSync(path.join(ROOT, 'fixtures', `options-${man.product}.json`), 'utf8'));
const opts = NATIVE.options.map((o) => `<div class="product-details-module details-product-option details-product-option--select"><div class="product-details-module__title ec-header-h6 details-product-option__title">${esc(o.name)}</div><div class="product-details-module__content"><div class="form-control form-control--flexible form-control--empty form-control--select"><input class="form-control__text" readonly type="text" tabindex="-1" aria-label="${esc(o.name)}"><select aria-label="${esc(o.name)}" class="form-control__select"><option selected>Please choose</option>${o.choices.map((c) => `<option value="${esc(c.text)}">${esc(c.text)}${c.priceModifier ? ' (+' + money(c.priceModifier) + ')' : ''}</option>`).join('')}</select></div></div></div>`).join('\n');
const sim = { productId: man.product, name: 'Baby & Junior', combos: Object.fromEntries(NATIVE.combinations.map((c) => [c.Size + '|' + c.Height, c.price])), base: NATIVE.price || 0, options: NATIVE.options.map((o) => ({ name: o.name, choices: o.choices.map((c) => ({ text: c.text, priceModifier: c.priceModifierType === 'PERCENT' ? 0 : c.priceModifier })) })), tv: 'tv.js' };
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'standard', 'data', 'baby.C.json'), 'utf8'));
let desc = '<div id="ddtv-pointer" data-ddtv-v="1" data-ddtv-model="baby" data-ddtv-channel="live" data-ddtv-product="' + man.product + '" data-ddtv-tv="' + man.tv + '"></div>' +
  '<h2>Baby &amp; Junior</h2><p>Preview stand-in for the long description.</p>' +
  C.topics.map((t) => '<h3>' + esc(t.title) + '</h3>' + t.qs.map((q) => '<h4>' + esc(q.title) + '</h4><p>' + esc(q.lead.replace(/\*\*/g, '')) + '</p>').join('')).join('');
/* the description names the media host; the preview serves the same files from its own folder */
if (process.env.STD_DESC) desc = fs.readFileSync(process.env.STD_DESC, 'utf8').replace(/data-ddtv-tv="[^"]+"/, 'data-ddtv-tv="' + man.tv + '"').split('https://media.divinedunlop.com/ddtv/').join('');
const html = fs.readFileSync(path.join(SHARED, 'shop.template.html'), 'utf8')
  .replace('{{OPTIONS}}', () => opts).replace('{{DESC}}', () => desc).replace('{{MAIN}}', Object.values(man.media)[0])
  .replace(/{{NAME}}/g, 'Baby &amp; Junior').replace('{{PID}}', String(man.product)).replace('{{TITLE}}', esc(NATIVE.name))
  /* what the live shop does to every <summary> (seen 25 Dec 2026): its own arrow and position, which moved the touch areas off the picture */
  .replace('</head>', () => '<style>.product-details details>summary{position:relative}.product-details details>summary::after{background:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'6\'%3E%3Cpath d=\'M0 0l6 6 6-6\' stroke=\'red\' fill=\'none\'/%3E%3C/svg%3E")}</style></head>')
  .replace('{{SIM}}', () => JSON.stringify(sim).replace(/</g, '\\u003c'));
fs.writeFileSync(path.join(dir, 'index.html'), html);
console.log('preview baby: ' + path.join(dir, 'index.html') + ' · ' + Object.keys(man.media).length + ' media');
