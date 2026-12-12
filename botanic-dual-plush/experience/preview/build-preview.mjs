#!/usr/bin/env node
/* Builds the interactive LIVE PREVIEW (Revision 01, WP12) into a folder that can be published as one artifact.
   The television and the phone layer are the REAL built bundles from dist/, unchanged except that their picture, film and font
   addresses point to copies inside the preview (the artifact viewer may not load other hosts). The Ecwid page around them is
   SIMULATED (sim.js): same option texts and price modifiers as the shop snapshot, no server, no order.
   Usage: node preview/build-preview.mjs <out-dir> */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { MEDIA } from '../src/content.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'preview-out'));
const man = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist/build-manifest.json'), 'utf8'));
const NATIVE = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/native-options.json'), 'utf8'));
const DESC = fs.readFileSync(path.join(ROOT, 'ecwid/description.html'), 'utf8');
fs.mkdirSync(path.join(OUT, 'a'), { recursive: true });
let tv = fs.readFileSync(path.join(ROOT, 'dist', man.tv), 'utf8'), ph = fs.readFileSync(path.join(ROOT, 'dist', man.phone), 'utf8');
const RE = /https:\/\/(?:d2j6dbq0eux0bg\.cloudfront\.net|media\.divinedunlop\.com)\/[A-Za-z0-9._\/%-]+?\.(?:webp\.WEBP|webp|png|jpe?g|svg|mp4|gif)(?![A-Za-z0-9])/g;
const urls = [...new Set(((tv + ph + DESC).match(RE) || []).concat(MEDIA.main.url))];
const FILM = /^$/;   // Revision 02, task 05: the films are copied too (the artifact may only play its own files); they were reviewed frame by frame first
const local = (u) => 'a/' + u.replace(/^https:\/\/[^/]+\//, '').replace(/[^A-Za-z0-9.-]+/g, '_').replace(/\.webp\.WEBP$/, '.webp');
let missing = [];
for (const u of urls) {
  if (FILM.test(u)) continue;
  const f = path.join(OUT, local(u)); if (fs.existsSync(f) && fs.statSync(f).size) continue;
  const own = /\/ddtv\/(dual-plush-[a-z0-9-]+)-[0-9a-f]{20}\.(webp|mp4)$/.exec(u);   // adapted resources not yet on the media host: the preview uses the built file
  if (own && fs.existsSync(path.join(ROOT, 'assets', own[1] + '.' + own[2]))) { fs.copyFileSync(path.join(ROOT, 'assets', own[1] + '.' + own[2]), f); continue; }
  try { execFileSync('curl', ['-sS', '-L', '--fail', '-o', f, u]); } catch (e) { missing.push(u); continue; }
  /* task 05: a film whose index (moov) sits after the picture data cannot start before it is fully loaded; the preview copy is
     remuxed with the index first (no re-encoding: the frames are byte-identical). The hosted file is not changed. */
  if (/\.mp4$/.test(u)) { const b = fs.readFileSync(f); if (b.indexOf('moov') > b.indexOf('mdat')) { execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', f, '-c', 'copy', '-movflags', '+faststart', f + '.fs.mp4']); fs.renameSync(f + '.fs.mp4', f); console.log('faststart: ' + path.basename(f)); } }
}
const swap = (s) => { urls.forEach((u) => { s = s.split(u).join(local(u)); }); return s.replace(/fontCss: "https:\/\/api\.fontshare\.com[^"]*"/, 'fontCss: ""'); };
tv = swap(tv); ph = swap(ph);
/* shared DDTV files the builds load next to themselves (base + name: the certificate logos, the cup picture) */
for (const n of new Set(((tv + ph).match(/(?:base \+ '|__BASE__)[a-z0-9-]+-[0-9a-f]{20}\.(?:js|webp|png)/g) || []).map((m) => m.replace(/^base \+ '|^__BASE__/, '')))) {
  const f = path.join(OUT, n); if (fs.existsSync(f) && fs.statSync(f).size) continue;
  try { execFileSync('curl', ['-sS', '-L', '--fail', '-o', f, 'https://media.divinedunlop.com/ddtv/' + n]); } catch (e) { missing.push(n); }
}
fs.writeFileSync(path.join(OUT, 'tv.js'), tv); fs.writeFileSync(path.join(OUT, 'phone.js'), ph);
fs.copyFileSync(path.join(HERE, 'sim.js'), path.join(OUT, 'sim.js'));
const assistFile = fs.readdirSync(path.join(ROOT, 'dist')).find((f) => /^botanic-dual-plush-assist-[0-9a-f]{20}\.js$/.test(f));   // Revision 15: the selector add-on, as the pointer would load it
if (assistFile) fs.copyFileSync(path.join(ROOT, 'dist', assistFile), path.join(OUT, 'assist.js'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const money = (n) => { const s = String(n); return '£' + (s.length > 3 ? s.slice(0, -3) + ' ' + s.slice(-3) : s); };
const opts = NATIVE.options.map((o) => `<div class="product-details-module details-product-option details-product-option--${o.name.replace(/\s+/g, '-')} details-product-option--select"><div class="product-details-module__title ec-header-h6 details-product-option__title">${esc(o.name)}</div><div class="product-details-module__content"><div class="form-control form-control--flexible form-control--empty form-control--select"><input class="form-control__text" readonly type="text" tabindex="-1" name="${esc(o.name)}" aria-label="${esc(o.name)}"><select aria-label="${esc(o.name)}" class="form-control__select"><option selected>Please choose</option>${o.choices.map((c) => `<option value="${esc(c.text)}">${esc(c.text)}${c.priceModifier ? ' (+' + money(c.priceModifier) + ')' : ''}</option>`).join('')}</select></div></div></div>`).join('\n');
const main = local(MEDIA.main.url);
const sim = { productId: NATIVE.product_id, base: NATIVE.base_price || 0, options: NATIVE.options.map((o) => ({ name: o.name, choices: o.choices.map((c) => ({ text: c.text, priceModifier: c.priceModifier })) })), tv: 'tv.js', phone: 'phone.js' };
const shop = fs.readFileSync(path.join(HERE, 'shop.template.html'), 'utf8')
  .replace('{{OPTIONS}}', opts).replace('{{DESC}}', swap(DESC)).replace('{{MAIN}}', main).replace('{{SIM}}', JSON.stringify(sim).replace(/</g, '\\u003c'))
  .replace(/{{TV}}/g, man.tv).replace(/{{PHONE}}/g, man.phone);
fs.writeFileSync(path.join(OUT, 'shop.html'), shop);
fs.writeFileSync(path.join(OUT, 'index.html'), fs.readFileSync(path.join(HERE, 'index.template.html'), 'utf8').replace(/{{PTR_TEST}}/g, () => esc(fs.readFileSync(path.join(HERE, '..', 'ecwid/install-pointer.test-881185369.html'), 'utf8').trim())).replace(/{{PTR_MAIN}}/g, () => esc(fs.readFileSync(path.join(HERE, '..', 'ecwid/install-pointer.MAIN-775209252.test-channel.html'), 'utf8').trim())).replace(/{{TV}}/g, man.tv).replace(/{{PHONE}}/g, man.phone).replace(/{{DATE}}/g, new Date().toISOString().slice(0, 10)));
console.log('preview: ' + OUT + ' · ' + urls.length + ' media files' + (missing.length ? ' · MISSING ' + missing.join(', ') : ''));
