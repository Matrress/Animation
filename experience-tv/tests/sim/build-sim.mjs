#!/usr/bin/env node
// Builds a LOCAL simulated Ecwid page for the Botanic test product (nothing is published, no server, no order).
// The television is the REAL bundle of the chosen build; the Ecwid page is simulated by sim.js with the option texts and price modifiers of the
// test product 876405767 (a read-only snapshot, tests/sim/options.json).
//   node tests/sim/build-sim.mjs [--set=dist/experience-next] [--desc=dist/standard-next/botanic-standard-live.html] [--out=dist/sim]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, '..', '..');
const arg = (k, d) => ((process.argv.find((x) => x.startsWith('--' + k + '=')) || '').split('=').slice(1).join('=')) || d;
const SET = path.join(ROOT, arg('set', 'dist/experience-next')), DESC = path.join(ROOT, arg('desc', 'dist/standard-next/botanic-standard-live.html')), OUT = path.join(ROOT, arg('out', 'dist/sim'));
fs.mkdirSync(OUT, { recursive: true });
const NATIVE = JSON.parse(fs.readFileSync(path.join(HERE, 'options.json'), 'utf8'));
let tv = fs.readFileSync(path.join(SET, 'botanic-tv.js'), 'utf8'), ph = fs.readFileSync(path.join(SET, 'botanic-phone.js'), 'utf8');
tv = tv.replace(/fontCss: "https:\/\/api\.fontshare\.com[^"]*"/, 'fontCss: ""');
fs.writeFileSync(path.join(OUT, 'tv.js'), tv); fs.writeFileSync(path.join(OUT, 'phone.js'), ph); fs.copyFileSync(path.join(HERE, 'sim.js'), path.join(OUT, 'sim.js'));
for (const f of fs.readdirSync(SET)) if (/\.(js|webp)$/.test(f) && /-[0-9a-f]{20}\./.test(f)) fs.copyFileSync(path.join(SET, f), path.join(OUT, f));   // logos and pictures next to the bundle
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const money = (n) => { const s = String(n); return '£' + (s.length > 3 ? s.slice(0, -3) + ' ' + s.slice(-3) : s); };
const opts = NATIVE.options.map((o) => `<div class="product-details-module details-product-option details-product-option--${o.name.replace(/\s+/g, '-')} details-product-option--select"><div class="product-details-module__title ec-header-h6 details-product-option__title">${esc(o.name)}</div><div class="product-details-module__content"><div class="form-control form-control--flexible form-control--empty form-control--select"><input class="form-control__text" readonly type="text" tabindex="-1" name="${esc(o.name)}" aria-label="${esc(o.name)}"><select aria-label="${esc(o.name)}" class="form-control__select"><option selected>Please choose</option>${o.choices.map((c) => `<option value="${esc(c.text)}">${esc(c.text)}${c.priceModifier ? ' (+' + money(c.priceModifier) + ')' : ''}</option>`).join('')}</select></div></div></div>`).join('\n');
const sim = { productId: NATIVE.product_id, base: NATIVE.base_price || 0, options: NATIVE.options, tv: 'tv.js', phone: 'phone.js' };
const shop = fs.readFileSync(path.join(HERE, 'shop.template.html'), 'utf8').replace('{{OPTIONS}}', () => opts).replace('{{DESC}}', () => fs.readFileSync(DESC, 'utf8'))
  .replace('{{MAIN}}', 'data:image/gif;base64,R0lGODlhAQABAAAAACw=').replace('{{SIM}}', () => JSON.stringify(sim).replace(/</g, '\\u003c'));
fs.writeFileSync(path.join(OUT, 'shop.html'), shop);
console.log('sim page: ' + path.join(OUT, 'shop.html'));
