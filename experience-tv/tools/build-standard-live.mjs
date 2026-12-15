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
import { YOUTUBE_ID, YOUTUBE_URL, LOOP_URL, POSTER_URL } from './botanic-film.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k) => ((process.argv.find((x) => x.startsWith('--' + k + '=')) || '').split('=').slice(1).join('=')) || '';
const out = join(root, arg('out') || join('dist', 'standard-next')); mkdirSync(out, { recursive: true });
const src = readFileSync(join(root, 'dist', 'standard', 'botanic-standard-description.html'), 'utf8');
const css = readFileSync(join(root, 'tools', 'standard-live.css'), 'utf8');
const fail = (m) => { console.error('BUILD STOPPED: ' + m); process.exit(1); };
const once = (s, a, b) => { const n = s.split(a).length - 1; if (n !== 1) fail('expected once: ' + a.slice(0, 80) + ' (found ' + n + ')'); return s.split(a).join(b); };

// OWNER (7 Dec, approved): the two section headings follow the bar's own names. Only the headings change; the sub-titles and every sentence stay.
//   Height -> Depth (the shop's selector is called DEPTH), Hygiene -> Hypoallergenic (the television's name for the topic).
const RENAMES = [['<h2 class="dd-t__h">Height</h2>', '<h2 class="dd-t__h">Depth</h2>'], ['<h2 class="dd-t__h">Hygiene</h2>', '<h2 class="dd-t__h">Hypoallergenic</h2>']];
for (const [a, b] of RENAMES) if (src.split(a).length !== 2) fail('expected one heading: ' + a);
let h = src; for (const [a, b] of RENAMES) h = h.split(a).join(b);
// 1. the layer's CSS, inside the description's own style block
h = once(h, '</style>', css + '</style>');
// 2. the topic bar, right after the header (the header closes before the first section)
// THE BAR (owner, 7 Dec: "a bar as in Dual Plush, adapted to the topics Botanic stands for"): the topics are the television's own, in its own order and with its own names
// (Discover, Comfort, Benefits, Support, Adaptation, 7-Zone, Ventilation, Hypoallergenic, Certifications, Warranty, Delivery; then Select & Buy: Size, Firmness, Depth, Covers).
// The names are labels of the bar only; the headings of the approved description are not touched. "Discover" is the at-a-glance block under the pictures, "Hypoallergenic" is
// the Hygiene section (its approved sub-title is "Hypoallergenic Latex Mattress ..."), "Depth" is the Height section (the shop's own selector is called DEPTH).
const EXPLORE = [['bp-glance', 'Discover'], ['bp-comfort', 'Comfort'], ['bp-benefits', 'Benefits'], ['bp-support', 'Support'], ['bp-adaptation', 'Adaptation'], ['bp-zones', '7-Zone'], ['bp-ventilation', 'Ventilation'], ['bp-hygiene', 'Hypoallergenic'], ['bp-certs', 'Certifications'], ['bp-warranty', 'Warranty'], ['bp-delivery', 'Delivery']];
const BUY = [['bp-size', 'Size'], ['bp-firmness', 'Firmness'], ['bp-height', 'Depth'], ['bp-covers', 'Covers']];
// the at-a-glance block of the header is where Discover leads (an id only; no word changes)
h = once(h, '<h3 class="dd-glance__t">', '<h3 class="dd-glance__t" id="bp-glance">');
for (const [id] of [...EXPLORE, ...BUY]) if (id !== 'bp-size' && !h.includes('id="' + id + '"')) fail('the description has no section ' + id);
const FILM_TOPICS = [['bp-benefits', 'Benefits'], ['bp-adaptation', 'Adaptation'], ['bp-zones', '7-Zone'], ['bp-ventilation', 'Ventilation'], ['bp-certs', 'Certifications']];   // the five topics that have a short film
const jumpId = (id) => FILM_TOPICS.some((f) => f[0] === id) ? id + '-w' : id;   // a topic with a film card is reached at its card (the section follows directly below)
const link = ([id, t]) => '<a href="#' + jumpId(id) + '" data-dd-jump="' + jumpId(id) + '">' + t + '</a>';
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
// the firmness calculator of the television, at the very top of Firmness (above the picker): empty here, the television builds it once (and it stays empty, and hidden, without the television)
{ const i = h.indexOf('id="bp-firmness"'), j = h.indexOf('<div class="dd-t__b">', i) + '<div class="dd-t__b">'.length;
  h = h.slice(0, j) + '<div class="dd-calc bp-calc" id="bp-calc" data-dd-calc="firmness"></div>' + h.slice(j); }
// owner, 7 Dec: with the calculator and the picker at the top, Firmness states no level or range a second time on the open page. Everything else the section says (the two
// opening texts, the four level cards with their ranges, the decision cards, "how it works", "who is it for") stands in ONE closed block under them. The words are the same, moved.
{ const i = h.indexOf('id="bp-firmness"'), sEnd = h.indexOf('</section>', i), b = h.indexOf('<div class="dd-t__b">', i), lead = h.indexOf('<p class="dd-lead">', b);
  if (i < 0 || sEnd < 0 || b < 0 || lead < 0 || lead > sEnd) fail('no firmness text to collapse');
  const bodyEnd = h.lastIndexOf('</div>', sEnd); if (bodyEnd < lead) fail('firmness body end not found');
  h = h.slice(0, lead) + '<details class="dd-m dd-learn" id="bp-firmness-more"><summary>Learn more about firmness</summary><div class="dd-m__b">' + h.slice(lead, bodyEnd) + '</div></details>' + h.slice(bodyEnd); }
// Owner, 7 Dec: nothing is shown twice. The pickers already show the three depths and the four covers (with their pictures); the cards below them repeat the same titles and pictures.
// So the repeated cards go into one closed "Learn more" block each (every word is kept), and the second set of cover photographs is not drawn again.
{ const wrap = (sec, from, toMarker, id, label) => {
    const i = h.indexOf('id="' + sec + '"'), sEnd = h.indexOf('</section>', i), e0 = h.indexOf('</summary>', i);
    const st = h.indexOf(from, i); if (i < 0 || st < 0 || st > (sEnd < 0 ? 1e9 : h.length)) fail('no ' + id + ' block to collapse');
    const en = h.indexOf(toMarker, st); if (en < 0) fail('no end of the ' + id + ' block');
    h = h.slice(0, st) + '<details class="dd-m dd-learn" id="' + id + '"><summary>' + label + '</summary><div class="dd-m__b">' + h.slice(st, en) + '</div></details>' + h.slice(en); };
  wrap('bp-height', '<div class="dd-g dd-n3">', '<details class="dd-m"><summary>Why height affects', 'bp-depth-more', 'Learn more about the depths');
  wrap('bp-covers', '<div class="dd-g dd-cov dd-n4">', '<details class="dd-m"><summary>Why the cover is part', 'bp-covers-more', 'Learn more about the covers');
  h = h.replace(/(<figure class="dd-cv">)<img [^>]*>/g, '$1'); }
addSlot('bp-height', 'depth', 'Choose your depth in the DEPTH selector beside this text.');
addSlot('bp-covers', 'cover', 'Choose your cover in the COVERS selector beside this text.');

// 4a. FILMS (owner, 6 Dec): the system of Dual Plush, with Botanic's own films and words.
//     - each of the five topics with a short film gets a preview card ABOVE its section: the film only plays (a loop, no controls, never opens), the topic's own approved
//       caption beside it, and a button that opens the section directly below; the section itself keeps its id, so every link and test still finds it;
//     - the top of the page shows the short preview (it only plays) and a card for the full film on YouTube: nothing is loaded from YouTube until it is asked for, and the
//       plain YouTube link is always there, also without scripts.
//     The sentences are the approved ones, moved and not rewritten; the build checks it.
const moved = [];
for (const [id, label] of FILM_TOPICS) {
  const tagRe = new RegExp('<details class="[^"]*" id="' + id + '">'); const tm = tagRe.exec(h); if (!tm) fail('no closed section ' + id + ' for its film card');
  const start = tm.index; let depth = 0, end = -1; const dre = /<(\/?)details\b[^>]*>/g; dre.lastIndex = start;
  for (let t; (t = dre.exec(h));) { depth += t[1] ? -1 : 1; if (depth === 0) { end = dre.lastIndex; break; } }
  if (end < 0) fail('section ' + id + ' does not close');
  let sec = h.slice(start, end);
  const fm = /<figure class="dd-v"><div class="dd-v__f"><video[^>]*><source src="([^"]+)" type="video\/mp4"><\/video><\/div><figcaption><span class="k-mode">([^<]*)<\/span> <strong>([^<]*)<\/strong> <span>([^<]*)<\/span><\/figcaption><\/figure>/.exec(sec);
  if (!fm) fail('no film figure found in ' + id);
  sec = sec.replace(fm[0], ''); moved.push([fm[2], fm[3], fm[4]]);
  const card = '<div class="bp-pv"><div class="bp-pv__m"><figure class="dd-v bp-film"><div class="dd-v__f"><video class="dd-loop" muted loop playsinline preload="none" data-src="' + fm[1] + '" aria-hidden="true"></video></div></figure></div>' +
    '<div class="bp-pv__b"><small class="bp-pv__k">' + label + ' &middot; Film</small><p class="bp-pv__l"><span class="k-mode">' + fm[2] + '</span> <strong>' + fm[3] + '</strong></p><p class="bp-pv__t">' + fm[4] + '</p>' +
    '<a class="bp-go" href="#' + id + '" data-dd-jump="' + id + '">Open the &ldquo;' + label + '&rdquo; section below <span aria-hidden="true">&darr;</span></a></div></div>';
  h = h.slice(0, start) + '<div class="bp-tw" id="' + id + '-w">' + card + sec + '</div>' + h.slice(end);
}
// the top: the short preview that only plays, and the full film on YouTube (on request)
const heroRe = /<figure class="dd-v dd-film"><div class="dd-v__f"><video[^>]*><source src="[^"]+" type="video\/mp4"><\/video><\/div><figcaption>([\s\S]*?)<\/figcaption><\/figure>/;
const hm = heroRe.exec(h); if (!hm) fail('the top film was not found');
const yt = YOUTUBE_ID ? '<a class="bp-yt" href="' + YOUTUBE_URL + '" target="_blank" rel="noopener" data-dd-yt="' + YOUTUBE_ID + '"><span class="bp-yt__p" aria-hidden="true">&#9654;</span><span class="bp-yt__t"><small>The full film &middot; YouTube</small><strong>Watch the full Botanic film</strong><em>It opens only when you tap it. Nothing is loaded from YouTube before that.</em></span></a>' : '';
h = h.replace(hm[0], '<div class="bp-hf"><figure class="dd-v dd-film bp-hv"><div class="dd-v__f"><video class="dd-loop" muted loop playsinline preload="none" poster="' + POSTER_URL + '" data-src="' + LOOP_URL + '" aria-hidden="true"></video></div><figcaption>' + hm[1] + '</figcaption></figure>' + yt + '</div>');

// 4b. the gallery slides carry their own script-free lightbox (details/summary): a visitor without the television still enlarges a picture and closes it
//     with a second tap. When the television is on the page it handles the click itself (its richer lightbox) and the summary does not open.
let nSlides = 0;
h = h.replace(/<div class="dd-gal__s([^"]*)">(<img [^>]*?alt="([^"]*)"[^>]*>)<\/div>/g, (m, cls, img, alt) => { nSlides++;
  return '<div class="dd-gal__s' + cls + '"><details class="dd-lbx"><summary aria-label="Enlarge: ' + alt + '">' + img + '<span class="dd-lbx__x" aria-hidden="true">Close &times;</span></summary></details></div>'; });
if (!nSlides) fail('no gallery slides found to give a script-free lightbox');
// Owner, 7 Dec (round 3): the first picture of the gallery says that it is a gallery (camera + "See pictures"); the badge is only a label, the click goes through to the picture
{ let first = true;
  h = h.replace(/(<div class="dd-gal__s[^"]*"><details class="dd-lbx"><summary [^>]*>)(<img [^>]*>)/g, (m, a, img) => { if (!first) return m; first = false;
    return a + img + '<span class="dd-gal__hint" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7H8l1.4-2h5.2L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.6"/></svg><b>See pictures</b></span>'; });
  if (first) fail('the first gallery picture was not found for the "See pictures" label'); }
// Owner, 7 Dec (round 3): "custom made" beside the Botanic name, thin and green; "Organic Latex Mattress" stays below
{ const t0 = '<span class="dd-title__b"><span class="dd-bo">Botanic</span></span>'; if (!h.includes(t0)) fail('the title was not found'); 
  h = h.replace(t0, '<span class="dd-title__b"><span class="dd-bo">Botanic</span><span class="dd-title__cm">custom made</span></span>'); }
// Owner, 7 Dec: the full-screen enlargement exists ONLY on the shop's live product page (inside .product-details__description). In Ecwid's product editor the same markup shows the pictures open; there it must stay plain pictures, never an overlay.
const LBX = '#bp-top.dd-std .dd-gal__s>.dd-lbx{width:100%;height:100%}#bp-top.dd-std .dd-lbx>summary{list-style:none;cursor:zoom-in;display:block;width:100%;height:100%;position:relative}#bp-top.dd-std .dd-lbx>summary::-webkit-details-marker{display:none}#bp-top.dd-std .dd-lbx__x{display:none}' +
  '.product-details__description #bp-top.dd-std .dd-lbx[open]>summary{position:fixed;inset:0;z-index:2147483000;background:rgba(24,29,27,.96);cursor:zoom-out;display:flex;align-items:center;justify-content:center;width:auto;height:auto}' +
  '.product-details__description #bp-top.dd-std .dd-lbx[open]>summary img{width:min(94vw,1500px);height:88vh;object-fit:contain;cursor:zoom-out;border-radius:0;filter:none;padding:0}' +
  '.product-details__description #bp-top.dd-std .dd-lbx[open]>summary .dd-lbx__x{display:block;position:absolute;top:16px;right:16px;font:700 14px var(--f);color:#FBFBED!important;background:var(--tv1);border:1.5px solid var(--lime);border-radius:8px;padding:8px 14px}';
h = once(h, '</style>', LBX + '</style>');
// 5. nothing approved was lost: every word of the source is still in the result, in the same order
const words = (s) => s.replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&uarr;|&darr;|&rarr;|&middot;|&ldquo;|&rdquo;|&#9654;/g, ' ').split(/\s+/).filter(Boolean);
// the five topic captions were moved up into their cards: they are checked in place (in the card, whole), and the rest of the page in its original order
const srcRest = (() => { let t = src; for (const [a, b] of RENAMES) t = t.split(a).join(b); return t; })().replace(/<figure class="dd-v"><div class="dd-v__f"><video[^>]*><source src="[^"]+" type="video\/mp4"><\/video><\/div><figcaption>[\s\S]*?<\/figcaption><\/figure>/g, ' ');
const a = words(srcRest), b = words(h); let j = 0, lost = 0;
for (const [m1, t1, s1] of moved) { const wanted = words('<b>' + m1 + '</b> ' + t1 + ' ' + s1).join(' '); if (!words(h).join(' ').includes(wanted)) fail('caption not found whole in its film card: ' + t1); }
for (const w of a) { while (j < b.length && b[j] !== w) j++; if (j >= b.length) { lost++; break; } j++; }
if (lost) fail('approved text no longer found in order in the result');
const added = b.length - a.length;
writeFileSync(join(out, 'botanic-standard-live.html'), h);
const sha = createHash('sha256').update(h).digest('hex');
writeFileSync(join(out, 'REPORT.txt'), 'Botanic live Standard Module description\nsource  ' + src.length + ' characters\nresult  ' + h.length + ' characters, sha256 ' + sha + '\nwords in the source ' + a.length + ' | in the result ' + b.length + ' | added labels ' + added + '\napproved text: every word found again, in order\npointer line: NOT included\n');
console.log('wrote ' + join(out, 'botanic-standard-live.html') + ' (' + h.length + ' characters, +' + added + ' label words); sha256 ' + sha);
