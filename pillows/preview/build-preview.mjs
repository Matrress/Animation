#!/usr/bin/env node
/* PREVIEW ONLY: a REAL built pillow television (dist/<key>), its media beside it, inside the shared SIMULATED Ecwid product page of the Bio
   preview (no server, no bag, no order), with the native options of fixtures/. An option of Ecwid's type SIZE is drawn as radio buttons, as the shop does.
   STD_DESC=<file>: the generated Classic View description. TV=<file>: another build of the television (the one with the certificates).
   Usage: node pillows/preview/build-preview.mjs <key> <out-dir> */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, '..'), SHARED = path.join(ROOT, '..', 'bio-comfort', 'preview');
const OUT = path.resolve(process.argv[3] || path.join(ROOT, 'preview-out'));
const KEY = process.argv[2], man = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist', KEY, 'manifest.json'), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const money = (n) => '£' + (+n).toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ',');
const dir = path.join(OUT, KEY); fs.mkdirSync(dir, { recursive: true });
fs.copyFileSync(process.env.TV || path.join(ROOT, 'dist', KEY, man.tv), path.join(dir, 'tv.js'));
for (const f of Object.values(man.media)) fs.copyFileSync(path.join(ROOT, 'dist', KEY, 'media', f), path.join(dir, f));
{ let s = fs.readFileSync(path.join(SHARED, 'sim.js'), 'utf8'); const once = (a, b) => { if (s.split(a).length !== 2) throw new Error('sim: ' + a.slice(0, 60)); s = s.replace(a, () => b); };
  once("d.querySelectorAll('.details-product-option select')); }", "d.querySelectorAll('.details-product-option')).map(function (o) { var s = o.querySelector('select'); if (s) return s; var r = [].slice.call(o.querySelectorAll('input[type=radio]')), k = -1; r.forEach(function (x, i) { if (x.checked) k = i; }); return { radio: 1, selectedIndex: k + 1, value: k < 0 ? '' : r[k].value }; }); }");
  once("sels().forEach(function (s) { var f = s.closest('.form-control');", "sels().forEach(function (s) { if (s.radio) return; var f = s.closest('.form-control');");
  once("e.target.matches('.details-product-option select')", "e.target.matches('.details-product-option select,.details-product-option input[type=radio]')");
  /* an option with a default of the shop has no "Please choose": its first choice is already chosen */
  once("P.options[i].choices[s.selectedIndex - 1]", "P.options[i].choices[s.selectedIndex - (P.options[i].preset ? 0 : 1)]"); once("return s.selectedIndex > 0 ? null : P.options[i].name;", "return s.selectedIndex > 0 || P.options[i].preset ? null : P.options[i].name;");
  fs.writeFileSync(path.join(dir, 'sim.js'), s); }
const C0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'standard', 'data', KEY + '.C.json'), 'utf8'));
const NATIVE = JSON.parse(fs.readFileSync(path.join(ROOT, 'fixtures', `options-${man.product}.json`), 'utf8'));
const radio = (o) => `<div class="product-details-module details-product-option details-product-option--${esc(o.name)} details-product-option--size"><div class="product-details-module__title ec-header-h6 details-product-option__title">${esc(o.name)}</div><div class="product-details-module__content">${o.choices.map((c, i) => `<div class="form-control form-control--radio"><div class="form-control__radio-wrap"><input id="r${i}" class="form-control__radio" type="radio" name="${esc(o.name)}" value="${esc(c.text)}"></div><label for="r${i}"><span>${esc(c.text)}</span></label></div>`).join('')}</div></div>`;
const opts = NATIVE.options.map((o) => o.type === 'SIZE' ? radio(o) : `<div class="product-details-module details-product-option details-product-option--select"><div class="product-details-module__title ec-header-h6 details-product-option__title">${esc(o.name)}</div><div class="product-details-module__content"><div class="form-control form-control--flexible form-control--empty form-control--select"><input class="form-control__text" readonly type="text" tabindex="-1" aria-label="${esc(o.name)}"><select aria-label="${esc(o.name)}" class="form-control__select">${o.defaultChoice != null ? '' : '<option selected>Please choose</option>'}${o.choices.map((c) => `<option value="${esc(c.text)}">${esc(c.text)}${c.priceModifier ? ' (+' + money(c.priceModifier) + ')' : ''}</option>`).join('')}</select></div></div></div>`).join('\n');
const sim = { productId: man.product, name: C0.model.name[0], base: NATIVE.price || 0, options: NATIVE.options.map((o) => ({ name: o.name, preset: o.defaultChoice != null, choices: o.choices.map((c) => ({ text: c.text, priceModifier: c.priceModifierType === 'PERCENT' ? 0 : c.priceModifier })) })), tv: 'tv.js' };
const C = C0;
let desc = '<div id="ddtv-pointer" data-ddtv-v="1" data-ddtv-model="pillow" data-ddtv-channel="live" data-ddtv-product="' + man.product + '" data-ddtv-tv="' + man.tv + '"></div>' +
  '<h2>' + esc(C.model.name[0]) + '</h2><p>Preview stand-in for the long description.</p>' +
  C.topics.map((t) => '<h3>' + esc(t.title) + '</h3>' + t.qs.map((q) => '<h4>' + esc(q.title) + '</h4><p>' + esc(q.lead.replace(/\*\*/g, '')) + '</p>').join('')).join('');
/* the description names the media host; the preview serves the same files from its own folder */
if (process.env.STD_DESC) desc = fs.readFileSync(process.env.STD_DESC, 'utf8').replace(/data-ddtv-tv="[^"]+"/, 'data-ddtv-tv="' + man.tv + '"').split('https://media.divinedunlop.com/ddtv/').join('');
const html = fs.readFileSync(path.join(SHARED, 'shop.template.html'), 'utf8')
  .replace('{{OPTIONS}}', () => opts).replace('{{DESC}}', () => desc).replace('{{MAIN}}', Object.values(man.media)[0])
  .replace(/{{NAME}}/g, C.model.name[0]).replace('{{PID}}', String(man.product)).replace('{{TITLE}}', esc(NATIVE.name))
  .replace('{{SIM}}', () => JSON.stringify(sim).replace(/</g, '\\u003c'));
fs.writeFileSync(path.join(dir, 'index.html'), html);
for (const f of fs.readdirSync(path.join(ROOT, 'source', 'inside'))) fs.copyFileSync(path.join(ROOT, 'source', 'inside', f), path.join(dir, f));
console.log('preview ' + KEY + ': ' + path.join(dir, 'index.html') + ' · ' + Object.keys(man.media).length + ' media');
