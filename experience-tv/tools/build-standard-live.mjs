#!/usr/bin/env node
// Builds the LIVE Standard Module description of Botanic: the approved standard description (dist/standard/botanic-standard-description.html,
// built by tools/build-standard-module.mjs from the owner's approved text) plus the working layer taken over from Dual Plush:
//   - a sticky topic bar (Explore / Select & Buy, "Top", and the switch to the Compact Module when the television is on the page),
//   - a Size section and a picker slot in Firmness, Height (the shop's DEPTH) and Covers: the television fills them and keeps them in step
//     with the shop's own dropdowns (a picker never orders anything),
//   - the CSS of that layer (scoped to #bp-top).
// No approved sentence is changed or removed: this tool only ADDS elements and labels, and checks it (the text of the source must still be
// found, word for word, in the result).
//
//   node tools/build-standard-live.mjs [--out=dist/standard-next]
// Writes <out>/botanic-standard-live.html and <out>/REPORT.txt. The pointer line is NOT included (it is added when the paste file is assembled).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k) => ((process.argv.find((x) => x.startsWith('--' + k + '=')) || '').split('=').slice(1).join('=')) || '';
const out = join(root, arg('out') || join('dist', 'standard-next')); mkdirSync(out, { recursive: true });
const src = readFileSync(join(root, 'dist', 'standard', 'botanic-standard-description.html'), 'utf8');
const css = readFileSync(join(root, 'tools', 'standard-live.css'), 'utf8');
const fail = (m) => { console.error('BUILD STOPPED: ' + m); process.exit(1); };
const once = (s, a, b) => { const n = s.split(a).length - 1; if (n !== 1) fail('expected once: ' + a.slice(0, 80) + ' (found ' + n + ')'); return s.split(a).join(b); };

let h = src;
// 1. the layer's CSS, inside the description's own style block
h = once(h, '</style>', css + '</style>');
// 2. the topic bar, right after the header (the header closes before the first section)
const EXPLORE = [['bp-comfort', 'Comfort'], ['bp-benefits', 'Benefits'], ['bp-support', 'Support'], ['bp-adaptation', 'Adaptation'], ['bp-zones', '7-Zone'], ['bp-ventilation', 'Ventilation'], ['bp-hygiene', 'Hygiene'], ['bp-certs', 'Certifications'], ['bp-warranty', 'Warranty'], ['bp-delivery', 'Delivery']];
const BUY = [['bp-size', 'Size'], ['bp-firmness', 'Firmness'], ['bp-height', 'Height'], ['bp-covers', 'Covers']];
for (const [id] of [...EXPLORE, ...BUY]) if (id !== 'bp-size' && !h.includes('id="' + id + '"')) fail('the description has no section ' + id);
const link = ([id, t]) => '<a href="#' + id + '" data-dd-jump="' + id + '">' + t + '</a>';
const bar = '<nav id="bp-bar" aria-label="Topics"><div class="bp-bar__r"><span class="bp-bar__k">Explore</span>' + EXPLORE.map(link).join('') + '</div>' +
  '<div class="bp-bar__r bp-buy"><span class="bp-bar__k">Select &amp; Buy</span>' + BUY.map(link).join('') + '</div>' +
  '<a class="bp-cmp" href="#bp-top" data-dd-compact>Compact Module</a><a class="bp-up" href="#bp-top-head" data-dd-top>&uarr; Top</a></nav>';
const hdEnd = h.indexOf('</header>'); if (hdEnd < 0) fail('no header');
h = h.slice(0, hdEnd + 9) + bar + h.slice(hdEnd + 9);
// 3. the Size section (a picker only; no sentence is invented) before Firmness
const slot = (k, label) => '<div class="dd-pick bp-pk" data-dd-pick="' + k + '"><p class="pk-hint">' + label + '</p></div>';
const sizeSec = '<section class="dd-t dd-st dd-tg1" id="bp-size"><div class="dd-sum"><h2 class="dd-t__h">Size</h2><span class="dd-t__s">Choose your size</span></div><div class="dd-t__b">' + slot('size', 'Choose your size in the SIZE selector beside this text.') + '</div></section>';
h = once(h, '<section class="dd-t dd-st dd-tg1" id="bp-firmness">', sizeSec + '<section class="dd-t dd-st dd-tg1" id="bp-firmness">');
// 4. a picker slot at the top of the body of Firmness, Height and Covers
function addSlot(id, role, label) {
  const i = h.indexOf('id="' + id + '"'); if (i < 0) fail('no ' + id);
  const j = h.indexOf('<div class="dd-t__b">', i); if (j < 0) fail('no body in ' + id);
  const k = j + '<div class="dd-t__b">'.length; h = h.slice(0, k) + slot(role, label) + h.slice(k);
}
addSlot('bp-firmness', 'firmness', 'Choose your firmness in the FIRMNESS selector beside this text.');
addSlot('bp-height', 'depth', 'Choose your depth in the DEPTH selector beside this text.');
addSlot('bp-covers', 'cover', 'Choose your cover in the COVERS selector beside this text.');

// 4b. the gallery slides carry their own script-free lightbox (details/summary): a visitor without the television still enlarges a picture and closes it
//     with a second tap. When the television is on the page it handles the click itself (its richer lightbox) and the summary does not open.
let nSlides = 0;
h = h.replace(/<div class="dd-gal__s([^"]*)">(<img [^>]*?alt="([^"]*)"[^>]*>)<\/div>/g, (m, cls, img, alt) => { nSlides++;
  return '<div class="dd-gal__s' + cls + '"><details class="dd-lbx"><summary aria-label="Enlarge: ' + alt + '">' + img + '<span class="dd-lbx__x" aria-hidden="true">Close &times;</span></summary></details></div>'; });
if (!nSlides) fail('no gallery slides found to give a script-free lightbox');
const LBX = '#bp-top.dd-std .dd-gal__s>.dd-lbx{width:100%;height:100%}#bp-top.dd-std .dd-lbx>summary{list-style:none;cursor:zoom-in;display:block;width:100%;height:100%;position:relative}#bp-top.dd-std .dd-lbx>summary::-webkit-details-marker{display:none}#bp-top.dd-std .dd-lbx__x{display:none}' +
  '#bp-top.dd-std .dd-lbx[open]>summary{position:fixed;inset:0;z-index:2147483000;background:rgba(24,29,27,.96);cursor:zoom-out;display:flex;align-items:center;justify-content:center;width:auto;height:auto}' +
  '#bp-top.dd-std .dd-lbx[open]>summary img{width:min(94vw,1500px);height:88vh;object-fit:contain;cursor:zoom-out;border-radius:0;filter:none;padding:0}' +
  '#bp-top.dd-std .dd-lbx[open]>summary .dd-lbx__x{display:block;position:absolute;top:16px;right:16px;font:700 14px var(--f);color:#FBFBED!important;background:var(--tv1);border:1.5px solid var(--lime);border-radius:8px;padding:8px 14px}';
h = once(h, '</style>', LBX + '</style>');
// 5. nothing approved was lost: every word of the source is still in the result, in the same order
const words = (s) => s.replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&uarr;/g, ' ').split(/\s+/).filter(Boolean);
const a = words(src), b = words(h); let j = 0, lost = 0;
for (const w of a) { while (j < b.length && b[j] !== w) j++; if (j >= b.length) { lost++; break; } j++; }
if (lost) fail('approved text no longer found in order in the result');
const added = b.length - a.length;
writeFileSync(join(out, 'botanic-standard-live.html'), h);
const sha = createHash('sha256').update(h).digest('hex');
writeFileSync(join(out, 'REPORT.txt'), 'Botanic live Standard Module description\nsource  ' + src.length + ' characters\nresult  ' + h.length + ' characters, sha256 ' + sha + '\nwords in the source ' + a.length + ' | in the result ' + b.length + ' | added labels ' + added + '\napproved text: every word found again, in order\npointer line: NOT included\n');
console.log('wrote ' + join(out, 'botanic-standard-live.html') + ' (' + h.length + ' characters, +' + added + ' label words); sha256 ' + sha);
