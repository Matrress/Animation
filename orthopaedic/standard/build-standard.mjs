#!/usr/bin/env node
/* Orthopaedic Coconut Coir: the Classic View (Standard View) description, Revision 08 (19 Dec 2026).
   The same Standard View as Botanic Original and Bio Comfort (ids bp-*, the shared Botanic Original host drives it): header, gallery with
   lightbox, key facts, configuration at a glance, the sticky topic bar (Explore · Select & Buy · Interactive View · Top), the selection
   (the host fills [data-dd-pick] from the Orthopaedic engine and runs the guided selection), the topics, the closing panel.
   Botanic supplies the structure, the class names, the stylesheet and the behaviour; the stylesheet's colours are mapped by role onto the
   owner's Orthopaedic palette (Design Spec 07); no colour is invented. Every text, picture and film comes from the Revision 08 content
   (standard/data/orthopaedic.C.json, written by build-ortho.mjs) and the shop's own options (fixtures/options-644846882.json).
   Revision 08 rules applied here: Firm Side / Safe Side by those names, firmness is fixed (Extra Firm) and never a choice, the owner's
   cutaways are shown unchanged and never in the gallery; on a phone the dense three-height master is replaced by the separate height
   crops with readable HTML labels. The previous description (v1.47) is NOT carried over: it uses the names Revision 08 removes (Firm+,
   Safe Firm, Hard Extra Firm); it is archived in orthopaedic/backup/.
   Usage: node orthopaedic/standard/build-standard.mjs   -> orthopaedic/standard/dist/orthopaedic-description.html */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { firmnessCss, firmnessHtml, firmnessPage } from '../src/firmness-html.mjs';
import { FORBIDDEN09 } from '../src/r09-content.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '..'), REPO = path.resolve(ROOT, '..');
const REF = path.join(REPO, 'botanic-dual-plush/v3/release/botanic/2-LIVE-831592302-product-description.html');
const BASE = 'https://media.divinedunlop.com/ddtv/', P = 'bp', KEY = 'orthopaedic';
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = (s) => esc(s).replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>').replace(/\*/g, '').replace(/\n/g, '<br>');
const plain = (s) => String(s || '').replace(/\*\*/g, '').replace(/\*/g, '');
const src = (s) => String(s || '').replace('__BASE__', BASE);
const slug = (s) => plain(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const inch = (cm) => (cm / 2.54).toFixed(1);

const C = JSON.parse(fs.readFileSync(path.join(HERE, 'data', KEY + '.C.json'), 'utf8'));
const man = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist', 'manifest.json'), 'utf8'));
const NATIVE = JSON.parse(fs.readFileSync(path.join(ROOT, 'fixtures', `options-${man.product}.json`), 'utf8'));
const pub = (f) => '__BASE__' + man.media[f];   /* the published name of one of the owner's files */
const OWNER = { both: pub('owner-both.webp'), firm: pub('owner-firm.webp'), safe: pub('owner-safe.webp'), 17: pub('owner-17.webp'), 20: pub('owner-20.webp'), 25: pub('owner-25.webp') };
const isOwner = (s) => Object.values(OWNER).includes(s);
/* CLAUDE-FIRM-SAFE-08, "Exact construction (top to bottom)": L = cm of Extra Firm Dunlop latex, C = 1 cm coconut coir sheets */
const BUILD = {
  17: { core: 15, firm: [[4, 'L'], [5, 'C'], [6, 'L']] },
  20: { core: 18, firm: [[4, 'L'], [5, 'C'], [9, 'L']] },
  25: { core: 23, firm: [[4, 'L'], [5, 'C'], [3, 'L'], [3, 'C'], [8, 'L']] }
};
const layers = (seq) => seq.map(([n, k]) => (k === 'L' ? `${n} cm latex` : `${n} coir sheet${n > 1 ? 's' : ''}`)).join(' · ');
const safeOf = (cm) => BUILD[cm].firm.slice().reverse();

/* ---------- the palette: Botanic's colours -> the owner's Orthopaedic palette (Design Spec 07), by role ---------- */
const DARK = ['#200D03', '#3C2313', '#543620', '#594030'];
const LINE = ['#D1C3B8', '#DCD6C7', '#E7E3E2'];
const LIGHT = ['#F3E8C9', '#FAF7ED', '#F7F7F7', '#FFFFFF'];
function rgbOf(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
function hsl([r, g, b]) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let s = 0, h = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s, l]; }
const Lum = (h) => hsl(rgbOf(h))[2];
const near = (set, l) => set.reduce((a, b) => (Math.abs(Lum(b) - l) < Math.abs(Lum(a) - l) ? b : a));
function ortho(hex) {
  if (['#A9C23A', '#CACA4A'].includes(hex.toUpperCase())) return '#F3E8C9';   // Botanic's light olive lettering on dark cards: the owner's cream words on dark coconut (Coconut Coir / Extra Firm / Custom)
  const [r, g, b] = rgbOf(hex), [h, s, l] = hsl([r, g, b]);
  if (l >= 0.995) return '#FFFFFF'; if (l <= 0.01) return '#000000';
  const green = s > 0.28 && h >= 40 && h <= 150;          // Botanic olive, lime, green: no green frames or fills (Design Spec 07): dark coconut, coir lines, cream
  if (green) return l < 0.62 ? near(DARK, l) : l < 0.86 ? near(LINE, l) : near(LIGHT, l);
  if (l < 0.5) return near(DARK, l);
  if (l < 0.9) return near(LINE, l);
  return near(LIGHT, l);
}
function recolour(css) {
  const map = new Map();
  const hex = (m) => { const k = m.toUpperCase(); if (!map.has(k)) map.set(k, ortho(k)); return map.get(k); };
  css = css.replace(/%23([0-9A-Fa-f]{6})\b/g, (m, x) => '%23' + hex('#' + x).slice(1));
  css = css.replace(/#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b(?![0-9A-Fa-f-])/g, (m) => hex(m));
  css = css.replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(,\s*[\d.]+\s*)?\)/g, (m, r, g, b, a) => {
    const t = rgbOf(hex('#' + [r, g, b].map((v) => (+v).toString(16).padStart(2, '0')).join(''))); return (a ? 'rgba(' : 'rgb(') + t.join(',') + (a || '') + ')'; });
  return { css, map };
}

/* the supplement: only what Botanic's sheet has no rule for (the owner's cutaways, the two faces, the closer looks, the fixed firmness) */
function extraCss() {
  const T = `#${P}-top.dd-std`;
  const DPN = `${T} .pk-dpr{grid-template-columns:minmax(0,1fr)}${T} .pk-dpp{display:grid;grid-template-columns:42% minmax(0,1fr);column-gap:12px;row-gap:3px;align-content:start;align-items:start}${T} .pk-dpp>.pk-art{grid-column:1;grid-row:1/span 4;align-self:start;margin:0}${T} .pk-dpp>.pk-dh,${T} .pk-dpp>.pk-dk,${T} .pk-dpp>.pk-dy,${T} .pk-dpp>.pk-dn{grid-column:2}`;
  const depthCss = `${T} .pk-dpr{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}` +
    `${T} [data-dd-pick="depth"]{container:dpk/inline-size}` +
    `${T} .pk-dp.pk-dpp{padding:8px 8px 10px;gap:3px;align-items:stretch;text-align:left}` +
    `${T} .pk-dpp .pk-art{padding:0;margin:0 0 4px;overflow:hidden;border-radius:8px;background:#EBE3D9}${T} .pk-dpp .pk-art img{display:block;width:100%;height:auto}` +
    `${T} .pk-dpp .pk-dh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;column-gap:8px}` +
    `${T} .pk-dpp .pk-dh b{font-size:16px;line-height:1.2}${T} .pk-dpp .pk-dh b i{font-style:normal;font-weight:400;font-size:12px;opacity:.85;margin-left:6px}${T} .pk-dpp .pk-dh small{font-size:12.5px;white-space:nowrap}` +
    `${T} .pk-dpp .pk-dk{font-size:12.5px;line-height:1.3;opacity:.92}` +
    `${T} .pk-dpp .pk-dy{display:flex;flex-direction:column;gap:1px;margin-top:2px}${T} .pk-dpp .pk-dy span{position:relative;padding-left:11px;font-size:12.5px;line-height:1.3}` +
    `${T} .pk-dpp .pk-dy span::before{content:'';position:absolute;left:1px;top:.55em;width:4px;height:4px;border-radius:50%;background:currentColor}` +
    `${T} .pk-dpp .pk-dn{margin-top:auto;padding-top:5px;font-size:12px;line-height:1.3;font-style:italic;opacity:.92}` +
    `${T} .pk-dpf{cursor:default}${T} .pk-dpf:hover{transform:none;box-shadow:none}` +
    `@container dpk (max-width:619px){${DPN}}@media(max-width:560px){${DPN}}`;
  return depthCss + `${T} .oc-f{margin:14px 0 6px}${T} .oc-f img{display:block;width:100%;height:auto;border-radius:10px;background:#FFFFFF;border:1px solid #E7E3E2}${T} .oc-f figcaption{margin-top:6px;font-size:13px;color:#594030}` +
    `${T} .oc-f.oc-ph img{background:#F3E8C9;border:0}` +
    `${T} .oc-cut img{background:#FFFFFF}${T} .oc-ly{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px}${T} .oc-ly li{background:#FAF7ED;border:1px solid #E7E3E2;border-radius:10px;padding:8px 12px;font-size:14px;line-height:1.4;color:#3C2313}` +
    `${T} .oc-ly b{display:block;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#543620}${T} .oc-ly small{display:block;color:#594030}` +
    /* the dense three-height master on a large screen; on a phone the three separate crops, one after the other, each with its words in HTML */
    `${T} .oc-both .oc-sm{display:none}@media(max-width:759px){${T} .oc-both .oc-lg{display:none}${T} .oc-both .oc-sm{display:grid;gap:14px}}` +
    `${T} .oc-faces{display:grid;gap:12px;margin:12px 0}@media(min-width:760px){${T} .oc-faces{grid-template-columns:1fr 1fr}}` +
    `${T} .oc-face{background:#FAF7ED;border:1px solid #D1C3B8;border-radius:12px;padding:12px 14px}${T} .oc-face h4{margin:0 0 2px}${T} .oc-face .k{margin:0 0 6px;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#543620}` +
    `${T} .oc-fix{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;background:#200D03;color:#FFFFFF!important;border-radius:12px;padding:12px 16px;margin:10px 0}${T} .oc-fix b{font-size:18px;color:#F3E8C9!important}${T} .oc-fix span{font-size:14px;color:#FFFFFF!important}` +
    `${T} .dd-dk .dd-title__b .dd-title__cm,${T} .dd-dk .dd-title__b span.dd-title__cm{color:#F3E8C9!important}` +
    `${T} .dd-cl{display:grid;gap:10px;margin:10px 0 0}${T} .dd-cl>div{background:#FAF7ED;border:1px solid #E7E3E2;border-radius:10px;padding:12px 14px}` +
    `${T} .dd-cl b{display:block;color:#543620;font-size:12px;letter-spacing:.04em;text-transform:uppercase}${T} .dd-cl strong.h{display:block;margin:2px 0 4px;color:#200D03}` +
    `@media(min-width:760px){${T} .dd-cl{grid-template-columns:repeat(3,1fr)}}` +
    `${T} .oc-src{list-style:none;padding:0;margin:8px 0;display:grid;gap:8px}${T} .oc-src li{background:#FAF7ED;border:1px solid #E7E3E2;border-radius:10px;padding:10px 14px}` +
    `${T} .dd-rule--lo{background:var(--paper);border:1px solid var(--line);border-left:4px solid #200D03;border-radius:12px;padding:10px 14px;font-size:15px;font-weight:500;color:var(--ink)}${T} .dd-rule--lo a{text-decoration:underline}` +
    `html:not(.ddtv-classic) ${T} .${P}-cmp{display:none}` + firmnessCss(T) + `${T} .oc-fg{margin:4px 0 16px}${T} .oc-fg__sm{margin:12px 0}${T} .oc-fg__sm .oc-fg__s{margin:0}`;
}

/* ---------- pictures ---------- */
function both(cap) {   /* study 1 / Choose Depth / Is taller softer?: the owner's master (IMG_6902) on a large screen, the three crops on a phone */
  const crop = (cm) => `<figure class="oc-f oc-cut"><img src="${esc(src(OWNER[cm]))}" alt="${cm} cm Orthopaedic Latex Mattress: Coconut Deck Side and Extra Firm Safe Side" loading="lazy" decoding="async" width="1100" height="464">` +
    `<ul class="oc-ly"><li><b>${cm} cm · ${BUILD[cm].core} cm core + approx. 2 cm cover</b>Coconut Deck Side up: ${layers(BUILD[cm].firm)}<small>Turned over, Extra Firm Safe Side up: ${layers(safeOf(cm))}</small></li></ul></figure>`;
  return `<div class="oc-both"><figure class="oc-f oc-lg oc-cut"><img src="${esc(src(OWNER.both))}" alt="Coconut Deck Side and Extra Firm Safe Side of the 17, 20 and 25 cm Orthopaedic Latex Mattress" loading="lazy" decoding="async" width="1491" height="1055">${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>` +
    `<div class="oc-sm">${[17, 20, 25].map(crop).join('')}</div></div>`;
}
function faceFig(face) {   /* the owner's three cutaways of one face, with the words in HTML (readable at any size) */
  const s = face === 'firm' ? OWNER.firm : OWNER.safe, name = face === 'firm' ? 'Coconut Deck Side' : 'Extra Firm Safe Side';
  return `<figure class="oc-f oc-cut"><img src="${esc(src(s))}" alt="${name} of the 17, 20 and 25 cm Orthopaedic Latex Mattress" loading="lazy" decoding="async" width="1100" height="464">` +
    `<ul class="oc-ly">${[17, 20, 25].map((cm) => `<li><b>${cm} cm · ${name}</b>${layers(face === 'firm' ? BUILD[cm].firm : safeOf(cm))}</li>`).join('')}</ul></figure>`;
}
function fig(f, cap) {
  if (f && f.scale && C.firmness) return `<div class="oc-fg__sm" role="img" aria-label="${esc(plain(cap))}">${firmnessHtml(C.firmness).match(/<div class="oc-fg__s"[\s\S]*?<\/p><\/div>/)[0]}</div>`;   /* Revision 09: the illustrative scale */
  if (!f || !f.src) return '';
  if (f.src === OWNER.both) return both(cap);
  if (f.src === OWNER.firm) return faceFig('firm');
  if (f.src === OWNER.safe) return faceFig('safe');
  for (const cm of [17, 20, 25]) if (f.src === OWNER[cm]) return `<figure class="oc-f oc-cut"><img src="${esc(src(f.src))}" alt="${esc(plain(cap))}" loading="lazy" decoding="async" width="1100" height="464"><ul class="oc-ly"><li><b>${cm} cm · ${BUILD[cm].core} cm core + approx. 2 cm cover</b>Coconut Deck Side up: ${layers(BUILD[cm].firm)}<small>Turned over, Extra Firm Safe Side up: ${layers(safeOf(cm))}</small></li></ul></figure>`;
  return `<figure class="oc-f oc-ph"><img src="${esc(src(f.src))}" alt="${esc(plain(cap))}" loading="lazy" decoding="async"></figure>`;
}

/* ---------- the shop's own sizes (the fallback list while the page loads; the live cards come from the engine) ---------- */
const FAMS = [['Single', 0, 100], ['Small Double', 101, 129], ['Double', 130, 149], ['King', 150, 179], ['Super King', 180, 199], ['Emperor', 200, 9999]];
const sizeOpt = NATIVE.options.find((x) => /^\s*size/i.test(x.name)), depthOpt = NATIVE.options.find((x) => /depth/i.test(x.name)), coverOpt = NATIVE.options.find((x) => /cover/i.test(x.name));
const sizes = sizeOpt.choices.map((c) => { const m = /(\d{2,3})\s*[x×]\s*(\d{2,3})/.exec(c.text); if (!m) return null; return { w: +m[1], l: +m[2], name: c.text.slice(0, m.index).replace(/[\s–-]+$/, '').trim() }; }).filter(Boolean);
const depths = depthOpt.choices.map((c) => { const m = /(\d{2})\s*cm/i.exec(c.text); return m ? +m[1] : null; }).filter(Boolean);
if (depths.join() !== '17,20,25') throw new Error('the shop\'s depths are not 17 / 20 / 25 cm: ' + depths.join());
if (coverOpt.choices.length !== 4) throw new Error('the shop does not list four covers');

const topics = C.topics, M = C.model;
const tByTitle = (t) => { const i = topics.findIndex((x) => x.title === t); if (i < 0) throw new Error('no topic ' + t); return i; };
const T_DEPTH = tByTitle('Depth'), T_TWO = tByTitle('Two Sides'), T_COV = tByTitle('Covers & Care'), T_GUIDE = tByTitle('Guidance');
const qid = (t, q) => `${P}-q-${t}-${q}`;

/* one question: its lead, its picture, its Deep Dive parts (the television's Quick Answer and Deep Dive, one after the other) */
function qBody(t, i, noLead) {
  const q = topics[t].qs[i];
  let h = q.lead && !noLead ? `<p class="dd-lead">${rich(q.lead)}</p>` : '';
  const f = q.fig && !q.fig.clip ? fig(q.fig, q.figAlt || q.label) : '';
  h += f;
  for (const d of q.dd || []) h += `<h4>${rich(d.h)}</h4><p>${rich(d.b)}</p>` + (d.fig && d.fig.src && d.fig.src !== q.fig.src ? fig(d.fig, d.h) : '');
  const links = (q.row || []).filter((r) => r.to && (r.to.k === 'external' || r.to.k === 'contact'));
  const guide = (q.row || []).some((r) => r.to && r.to.k === 'firm') ? `<a href="#${P}-firmness" data-dd-jump="${P}-firmness">Firmness &amp; Deck Effect</a>` : '';   /* Revision 09: the firmness guide is a section of this page */
  if (links.length || guide) h += `<p class="dd-also">${[guide].concat(links.map((r) => `<a href="${esc(r.to.k === 'contact' ? M.contactUrl : r.to.url)}" target="_blank" rel="noopener">${esc(r.text)}</a>`)).filter(Boolean).join(' · ')}</p>`;
  return h;
}
const qBlock = (t, i, mode, noLead) => mode === 'open'
  ? `<div class="dd-m dd-mst" id="${qid(t, i)}"><h3 class="dd-m__t">${rich(topics[t].qs[i].title)}</h3><div class="dd-m__b">${qBody(t, i)}</div></div>`
  : `<details class="dd-m" id="${qid(t, i)}"><summary>${rich(topics[t].qs[i].title)}</summary><section><div class="dd-m__b">${qBody(t, i, noLead)}</div></section></details>`;

/* ===== the stylesheet: Botanic Original's own, in the Orthopaedic palette ===== */
const ref = fs.readFileSync(REF, 'utf8');
let css = [...ref.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
const heroImg = src(C.home.heroPhoto || C.gallery[0].img);   /* Revision 09: the hero photograph of the Explore design */
css = css.replace(/url\('https:\/\/media\.divinedunlop\.com\/ddtv\/botanic-film-poster-[0-9a-f]+\.webp'\)/g, `url('${heroImg}')`);
const rc = recolour(css);
css = (rc.css + extraCss()).replace(/;\s+/g, ';').replace(/\s*\{\s*/g, '{').replace(/\s*\}\s*/g, '}').replace(/:\s+/g, ':').replace(/;\}/g, '}').replace(/\n+/g, '');
if (/botanic/i.test(css)) throw new Error('a Botanic reference is left in the stylesheet');

/* ===== header ===== */
const galHint = (/<span class="dd-gal__hint"[\s\S]*?<\/strong>\s*<\/span>/.exec(ref) || [''])[0];
const slides = C.gallery.map((x, i) => `<div class="dd-gal__s${i === 0 ? ' dd-cover' : ''}"><details class="dd-lbx"><summary aria-label="Enlarge: ${esc(plain(x.alt || x.title))}"><img src="${esc(src(x.img))}" alt="${esc(plain(x.alt || x.title))}" loading="lazy" decoding="async" draggable="false">${i === 0 ? galHint : ''}<span class="dd-lbx__x" aria-hidden="true">Close ×</span></summary><section></section></details></div>`).join('');
const gallery = `<figure class="dd-ph dd-gal" aria-roledescription="carousel" aria-label="Pictures of the Orthopaedic Coconut Coir mattress"><div class="dd-gal__v">${slides}</div><div class="dd-gal__d" aria-hidden="true">${C.gallery.map((x, i) => `<span class="dd-gal__dot${i ? '' : ' on'}"></span>`).join('')}</div></figure>`;
const NAME = '<span class="dd-bo">Orthopaedic</span>';
const title = `<span class="dd-title__b">${NAME}<span class="dd-title__cm">custom made</span></span> <em>Coconut Coir</em> Latex Mattress`;
const key6 = ['100% Organic Dunlop Latex', 'Coconut Coir Reinforced', 'Extra Firm · Two Usable Sides', 'Depths 17 / 20 / 25 cm', 'Seven Support Zones', 'Custom Made to Order'];
const COV = coverOpt.choices.map((c) => c.text.replace(/\s*\(.*$/, '').trim());
const glance = [['Material', '100% Organic Dunlop Latex<small>Reinforced with natural coconut coir</small>'], ['Depths', '17 / 20 / 25 cm<small>Latex faces 4 / 6 · 4 / 9 · 4 / 8 cm</small>'],
  ['Firmness', 'Extra Firm<small>Coconut Deck Side and Extra Firm Safe Side, both Extra Firm. Not a selectable option.</small>'], ['Cover Options', COV.map(esc).join(' · ')],
  ['Two Usable Sides', 'Coconut Deck Side · Extra Firm Safe Side<small>Turn the whole mattress over, with help</small>'], ['Made For You', 'Custom Made to Order<small>Sizes outside the list on request</small>']];
const heroFig = `<div class="${P}-hf"><figure class="dd-v dd-film ${P}-hv"><div class="dd-v__f"><img src="${esc(heroImg)}" alt="${esc(C.home.heroAlt || C.gallery[0].alt)}" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover"></figure></div>`;
const heroFix = heroFig.replace('</figure></div>', '</div><figcaption>' + NAME + ' Coconut Coir · 100% organic Dunlop latex, reinforced with coconut coir, custom made to order</figcaption></figure></div>');
const header = `<header class="dd-hd" id="${P}-top-head"><div class="dd-hd__t dd-dk"><p class="dd-eyebrow">${esc(C.home.kicker)} · Coconut Coir · Extra Firm</p><h2 class="dd-title">${title}</h2>` +
  `<p class="dd-intro">${rich(C.home.text)}</p></div>${gallery}${heroFix}` +
  `<ul class="dd-key dd-n6">${key6.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>` +
  `<p class="dd-rule dd-rule--lo"><strong>Two levels of Extra Firm support. One natural orthopaedic solution.</strong> The Coconut Deck Side gives the most direct support; turned over, the Extra Firm Safe Side gives controlled adaptation. <a href="#${P}-firmness" data-dd-jump="${P}-firmness">Firmness &amp; Deck Effect</a></p>` +
  `<p class="dd-how">Choose your size, depth and cover in the selector, then add the mattress to your bag.</p>` +
  `<h3 class="dd-glance__t" id="${P}-glance">Your Configuration at a Glance</h3><dl class="dd-glance dd-n6">${glance.map(([k, v]) => `<div class="dd-dk"><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl></header>`;

/* ===== the selection ===== */
const placed = new Set();
const take = (t, i, mode, noLead) => { placed.add(t + '.' + i); return qBlock(t, i, mode, noLead); };
const famCards = `<div class="dd-g dd-n2">` + FAMS.map(([n, lo, hi]) => { const ss = sizes.filter((s) => s.w >= lo && s.w <= hi); return ss.length ? `<div class="dd-c"><p class="k-n">${n}</p><p class="k-d">${ss.map((s) => `${esc(s.name)} · ${s.w} × ${s.l} cm`).join('<br>')}</p></div>` : ''; }).join('') + '</div>';
/* Revision 10: the depth choice is the owner's three cutaway pictures. This is the page as written (no script): the same cards as the buttons the host
   draws over it (src/standard-view.js stdPick), without a press. */
const depthCards = `<div class="pk-row pk-dpr">${depths.map((d) => { const w = M.depths[d]; return `<div class="pk-c pk-dp pk-dpp pk-dpf"><span class="pk-art"><img src="${esc(src(w.pic))}" alt="${esc(w.alt)}" loading="lazy" decoding="async" width="880" height="596"></span><span class="pk-dh"><b>${esc(w.name)}<i>${inch(d)} in</i></b></span><span class="pk-dk">${esc(w.core)}</span><span class="pk-dy">${w.layers.map((l) => `<span>${esc(l)}</span>`).join('')}</span><span class="pk-dn">${esc(w.note)}</span></div>`; }).join('')}</div>`;
const covFigs = `<div class="dd-g dd-cov dd-n4">${COV.map((c, i) => `<figure class="dd-cv"><img src="${esc(src(C.coverTex[i]))}" alt="${esc(c)} cover fabric" loading="lazy" decoding="async"><figcaption><strong>${esc(c)}</strong> ${rich(topics[T_COV].qs[i].lead)}</figcaption></figure>`).join('')}</div>`;
const sp = C.stepPages.depth;
const select = `<p class="dd-grp">Choose your mattress</p>` +
  `<section class="dd-t dd-st dd-tg1" id="${P}-size"><div class="dd-sum"><h2 class="dd-t__h">Size</h2><span class="dd-t__s">Choose your size</span></div><div class="dd-t__b"><div class="dd-pick ${P}-pk" data-dd-pick="size"><p class="pk-hint">Choose your size in the SIZE selector beside this text.</p>${famCards}</div>` +
    `<details class="dd-m dd-learn" id="${P}-size-more"><summary>Learn more about size</summary><section><div class="dd-m__b">${take(T_GUIDE, 0, 'fold')}<p>Sizes outside the list are made on request: <a href="${esc(M.contactUrl)}" target="_blank" rel="noopener">contact us</a>.</p></div></section></details></div></section>` +
  `<section class="dd-t dd-st dd-tg1" id="${P}-height"><div class="dd-sum"><h2 class="dd-t__h">Depth</h2><span class="dd-t__s">${esc(sp.head)}</span></div><div class="dd-t__b">` +
    `<div class="dd-pick ${P}-pk" data-dd-pick="depth"><p class="pk-hint">Choose your depth in the DEPTH selector beside this text.</p>${depthCards}</div><p class="dd-lead">${rich(sp.text)}</p>${both('For every height: the face with coir closest to the surface (the Coconut Deck Side) above, the face turned over (the Extra Firm Safe Side) below. The arrows show the whole mattress being turned over.')}` +
    `<details class="dd-m dd-learn" id="${P}-depth-more"><summary>Learn more about the depths</summary><section><div class="dd-m__b">${[0, 1, 2, 3].map((i) => take(T_DEPTH, i, 'fold')).join('')}</div></section></details></div></section>` +
  `<section class="dd-t dd-st dd-tg1" id="${P}-firmness"><div class="dd-sum"><h2 class="dd-t__h">Firmness &amp; Deck Effect</h2><span class="dd-t__s">Two levels of Extra Firm support. One natural orthopaedic solution.</span></div><div class="dd-t__b">` +
    `<p class="oc-fix"><b>Firmness: Extra Firm</b><span>Coconut Deck Side + Extra Firm Safe Side. Both faces are Extra Firm: this is not a choice in the shop.</span></p>` + firmnessHtml(C.firmness, { title: false }) +
    `<div class="oc-faces"><div class="oc-face"><p class="k">Coconut Deck Side</p><p>${rich(topics[T_TWO].qs[0].lead)}</p>${faceFig('firm')}</div><div class="oc-face"><p class="k">Turned over: Extra Firm Safe Side</p><p>${rich(topics[T_TWO].qs[1].lead)}</p>${faceFig('safe')}</div></div>` +
    `<details class="dd-m dd-learn" id="${P}-firmness-more"><summary>Learn more about the two sides</summary><section><div class="dd-m__b">${[0, 1].map((i) => `<h3>${rich(topics[T_TWO].qs[i].title)}</h3>` + (topics[T_TWO].qs[i].dd || []).map((d) => `<h4>${rich(d.h)}</h4><p>${rich(d.b)}</p>`).join('')).join('')}` +
    `<p class="k-notice">The Extra Firm Safe Side is a built-in alternative within the Extra Firm category. "Safe" names the gentler face: it is not a safety rating, and it makes no medical or warranty promise.</p></div></section></details></div></section>` +
  `<section class="dd-t dd-st dd-tg1" id="${P}-covers"><div class="dd-sum"><h2 class="dd-t__h">Covers</h2><span class="dd-t__s">Choose your cover fabric</span></div><div class="dd-t__b">` +
    `<div class="dd-pick ${P}-pk" data-dd-pick="cover"><p class="pk-hint">Choose your cover in the COVERS selector beside this text.</p></div>${covFigs}` +
    `<details class="dd-m dd-learn" id="${P}-covers-more"><summary>Learn more about the covers</summary><section><div class="dd-m__b">${[0, 1, 2, 3, 4, 5].map((i) => take(T_COV, i, 'fold', i < 4)).join('')}</div></section></details></div></section>`;
placed.add(T_TWO + '.0'); placed.add(T_TWO + '.1');

/* ===== the topics: every question of the television, in the television's order ===== */
const films = C.clips, filmAt = { 'Dunlop Latex': 'v0', Quality: 'v2' };
const nav = [];
let body = '', first = true;
const groups = [['Why Orthopaedic Coconut Coir', ['Discover', 'Extra Firm', 'Coconut Coir', 'Dunlop Latex'], 'tg2'], ['Support and comfort', ['Depth', 'Two Sides', '7-Zone', 'What to Expect'], 'tg2'], ['Made, checked and delivered', ['Covers & Care', 'Quality', 'Delivery', 'Guidance'], 'tg3']];
const seen = new Set(groups.flatMap((g) => g[1])); for (const t of topics) if (!seen.has(t.title)) throw new Error('a topic has no place in the Classic View: ' + t.title);
for (const [gname, names, tg] of groups) {
  body += `<p class="dd-grp">${esc(gname).replace('Orthopaedic', NAME)}</p>`;
  for (const name of names) {
    const ti = tByTitle(name), tp = topics[ti], id = `${P}-${slug(tp.title)}`, sub = plain(tp.qs[0].title);
    const blocks = tp.qs.map((q, i) => i).filter((i) => !placed.has(ti + '.' + i));
    const moved = tp.qs.map((q, i) => i).filter((i) => placed.has(ti + '.' + i));
    const target = ti === T_TWO ? `${P}-firmness` : ti === T_DEPTH ? `${P}-depth-more` : ti === T_COV ? `${P}-covers-more` : `${P}-size-more`;   /* where the selection shows them */
    const also = moved.length ? `<p class="dd-also">Also explained in the selection: ${moved.map((i) => `<a href="#${qid(ti, i)}" data-dd-jump="${ti === T_TWO ? target : qid(ti, i)}">${rich(tp.qs[i].title)}</a>`).join(' · ')}</p>` : '';
    if (!blocks.length) { nav.push([ti === T_TWO ? `${P}-firmness` : ti === T_DEPTH ? `${P}-height` : target, tp.title]); continue; }   /* a topic the selection already shows whole: the bar leads there */
    nav.push([id, tp.title]);
    if (first) { body += `<section class="dd-t dd-st dd-${tg}" id="${id}"><div class="dd-sum"><h2 class="dd-t__h">${esc(tp.title)}</h2><span class="dd-t__s">${esc(sub)}</span></div><div class="dd-t__b">${blocks.map((i) => qBlock(ti, i, 'open')).join('')}${also}</div></section>`; first = false; continue; }
    const det = `<details class="dd-t dd-${tg}" id="${id}"><summary><h2 class="dd-t__h">${esc(tp.title)}</h2><span class="dd-t__s">${esc(sub)}</span></summary><section><div class="dd-t__b">${blocks.map((i) => qBlock(ti, i, 'fold')).join('')}${also}</div></section></details>`;
    const fk = filmAt[name];
    if (fk && films[fk]) {
      const f = films[fk], w = id + '-w'; nav[nav.length - 1][0] = w;
      body += `<div class="${P}-tw" id="${w}"><div class="${P}-pv"><div class="${P}-pv__m"><figure class="dd-v ${P}-film"><div class="dd-v__f"><video class="dd-loop" muted="" loop="" playsinline="" preload="none" poster="${esc(src(f.poster))}" data-src="${esc(f.file)}" aria-hidden="true"></video></div></figure></div>` +
        `<div class="${P}-pv__b"><small class="${P}-pv__k">${esc(tp.title)} · Film</small><p class="${P}-pv__l"><span class="k-mode">${esc(f.cap)}</span> <strong>${esc(sub)}</strong></p><p class="${P}-pv__t">${esc(plain(tp.qs[0].lead))}</p>` +
        `<a class="${P}-go" href="#${id}" data-dd-jump="${id}">Open the “${esc(tp.title)}” section below <span aria-hidden="true">↓</span></a></div></div></div>${det}`;
    } else body += det;
  }
  if (gname === 'Support and comfort') {   /* A Closer Look and Is It for Me?: the television's studies and suitability page */
    const id = `${P}-closer`; nav.push([id, 'A Closer Look']);
    body += `<details class="dd-t dd-${tg}" id="${id}"><summary><h2 class="dd-t__h">A Closer Look</h2><span class="dd-t__s">The two faces and the reinforced core, step by step</span></summary><section><div class="dd-t__b">` +
      C.studies.map((s, i) => `<details class="dd-m" id="${P}-study-${i}"${i === 1 ? ' open=""' : ''}><summary>${rich(s.title)}</summary><section><div class="dd-m__b">${fig(s.fig, s.alt || s.title)}<div class="dd-cl">${s.items.map((x) => `<div><b>${esc(x.num)}</b><strong class="h">${rich(x.h)}</strong>${rich(x.b)}</div>`).join('')}</div></div></section></details>`).join('') +
      `</div></section></details>`;
    const fid = `${P}-fit`; nav.push([fid, 'Is It for Me?']);
    body += `<details class="dd-t dd-${tg}" id="${fid}"><summary><h2 class="dd-t__h">Is It for Me?</h2><span class="dd-t__s">${esc(C.fit.items[0].h)}</span></summary><section><div class="dd-t__b"><div class="dd-cl">${C.fit.items.map((x) => `<div><strong class="h">${rich(x.h)}</strong>${rich(x.b)}</div>`).join('')}</div>` +
      `<p class="dd-also"><a href="#${P}-firmness" data-dd-jump="${P}-firmness">Firmness &amp; Deck Effect</a> · <a href="#${qid(T_GUIDE, 3)}" data-dd-jump="${qid(T_GUIDE, 3)}">A softer alternative</a> · <a href="#${P}-size" data-dd-jump="${P}-size">Choose your size</a></p></div></section></details>`;
  }
  if (gname.startsWith('Made')) {
    const id = `${P}-sources`, E = C.research; nav.push([id, 'Sources']);
    body += `<details class="dd-t dd-${tg}" id="${id}"><summary><h2 class="dd-t__h">Research &amp; Sources</h2><span class="dd-t__s">${esc(E.title)}</span></summary><section><div class="dd-t__b"><ul class="oc-src">${E.items.map((x) => `<li><strong>${esc(x.h)}</strong><br>${esc(x.text)} <a href="${esc(x.url)}" target="_blank" rel="noopener">Open</a></li>`).join('')}</ul><p class="k-notice">${esc(E.note)}</p></div></section></details>`;
  }
}
const endFig = C.gallery[1];
const end = `<aside class="dd-end dd-dk"><figure class="dd-end__p"><img src="${esc(src(endFig.img))}" alt="${esc(plain(endFig.alt))}" loading="lazy" decoding="async"></figure><div class="dd-end__t"><h3>Two levels of Extra Firm support. One natural orthopaedic solution.</h3><p>100% organic Dunlop latex reinforced with coconut coir, made to your confirmed size, depth and cover. The Coconut Deck Side for the Deck Effect; turned over, the Extra Firm Safe Side for controlled adaptation.</p></div></aside>`;

/* ===== the topic bar ===== */
const buy = [['size', 'Size'], ['height', 'Depth'], ['firmness', 'Firmness'], ['covers', 'Covers']];
const navLinks = nav.map(([id, l]) => `<a href="#${id}" data-dd-jump="${id}">${esc(l)}</a>`).join('');
const buyLinks = buy.map(([id, l]) => `<a href="#${P}-${id}" data-dd-jump="${P}-${id}">${l}</a>`).join('');
const bar = `<nav id="${P}-bar" aria-label="Topics"><div class="${P}-bar__r"><span class="${P}-bar__k">Explore</span>${navLinks}</div><div class="${P}-bar__r ${P}-buy"><span class="${P}-bar__k">Select & Buy</span>${buyLinks}</div><a class="${P}-cmp" href="#${P}-top" data-dd-compact="">Interactive View</a><a class="${P}-up" href="#${P}-top-head" data-dd-top="">↑ Top</a></nav>`;

/* rules of Botanic's sheet that match nothing on this page, nor anything the host and the engine add at run time, are left out */
{
  const tv = fs.readFileSync(path.join(ROOT, 'dist', man.tv), 'utf8'), live = `<div id="${P}-top" class="dd-std">` + header + bar + select + body + end + tv;
  const has = new Set([...live.matchAll(/[A-Za-z0-9_-]+/g)].map((m) => m[0]));
  const own = new RegExp('^(' + P + '-|dd-|pk-|sc-|k-|oc-)');
  const selOk = (sel) => [...sel.matchAll(/[.#]([A-Za-z0-9_-]+)/g)].every((m) => has.has(m[1]) || !own.test(m[1]));
  const prune = (txt) => { let out = '', i = 0;
    while (i < txt.length) { const o = txt.indexOf('{', i); if (o < 0) { out += txt.slice(i); break; }
      const head = txt.slice(i, o); let d = 1, j = o + 1; while (j < txt.length && d) { if (txt[j] === '{') d++; else if (txt[j] === '}') d--; j++; }
      const inner = txt.slice(o + 1, j - 1);
      if (/^\s*@/.test(head)) { const pr = /^\s*@(media|supports)/.test(head) ? prune(inner) : inner; if (pr.trim()) out += head + '{' + pr + '}'; }
      else { const keep = head.split(',').filter((x) => selOk(x)); if (keep.length) out += keep.join(',') + '{' + inner + '}'; }
      i = j; }
    return out; };
  css = prune(css);
}
const pointer = `<div id="ddtv-pointer" hidden="" aria-label="ddtv-pointer-live" data-ddtv-v="1" data-ddtv-model="${KEY}" data-ddtv-channel="live" data-ddtv-product="${man.product}" data-ddtv-tv="${man.tv}"></div>`;
/* Ecwid stores "&amp; " as a plain "& " (seen on the 16 Dec apply); written that way the readback is byte-for-byte */
const html = `${pointer}<style>${css}</style><div id="${P}-top" class="dd-std">${header}${bar}${select}${body}${end}</div>`.split('&amp; ').join('& ');
for (const id of [`${P}-top`, `${P}-top-head`, `${P}-bar`, `${P}-size`, `${P}-height`, `${P}-firmness`, `${P}-covers`])
  if ((html.match(new RegExp(`id="${id}"`, 'g')) || []).length !== 1) throw new Error('the host needs exactly one #' + id);
const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]); const dup = ids.filter((x, i) => ids.indexOf(x) !== i); if (dup.length) throw new Error('duplicate ids: ' + dup.join(','));
for (const m of html.matchAll(/data-dd-jump="([^"]+)"/g)) if (!ids.includes(m[1])) throw new Error('a jump goes nowhere: ' + m[1]);
for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!ids.includes(m[1])) throw new Error('an anchor goes nowhere: ' + m[1]);
// Revision 10 guard: the host runtime's own strings (src/standard-view.js, filled into the page by the picker) obey the same wording rules.
{ const src = fs.readFileSync(new URL('../src/standard-view.js', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1'); const hit = FORBIDDEN09.filter((re) => re.test(src)); if (hit.length) throw new Error('Revision 09 wording in src/standard-view.js: ' + hit.join(' ')); }
{ const bad = [/Firm\+/, /Safe Firm/, /Hard Extra Firm/, /soft side/i, /\bMax\b/, /contact-us/, ...FORBIDDEN09]; const txt = html.replace(/<style>[\s\S]*?<\/style>/, '').replace(/<[^>]+>/g, ' ').replace(/(src|href|data-[a-z-]+)="[^"]*"/g, ''); const hit = bad.filter((re) => re.test(txt)); if (hit.length) throw new Error('Revision 08 / 09 wording in the description: ' + hit.join(' ')); }
const allQ = topics.reduce((n, t) => n + t.qs.length, 0), shownQ = new Set([...html.matchAll(/id="bp-q-(\d+)-(\d+)"/g)].map((m) => m[1] + '.' + m[2]));
for (const k of [T_TWO + '.0', T_TWO + '.1']) shownQ.add(k);   /* the two faces are shown whole in the Firm Side & Safe Side section */
if (shownQ.size !== allQ) throw new Error(`the description shows ${shownQ.size} of ${allQ} questions`);
fs.mkdirSync(path.join(HERE, 'dist'), { recursive: true });
/* Revision 09: the owner's firmness page, developed, as a standalone file (the same content as the Classic section and the television's guide) */
fs.mkdirSync(path.join(ROOT, 'firmness'), { recursive: true }); fs.writeFileSync(path.join(ROOT, 'firmness', 'orthopaedic-coconut-firmness-r09.html'), firmnessPage(C.firmness));
const out = path.join(HERE, 'dist', `${KEY}-description.html`);
fs.writeFileSync(out, html);
fs.writeFileSync(path.join(HERE, 'dist', `${KEY}-palette.json`), JSON.stringify(Object.fromEntries(rc.map), null, 1));
const chars = [...html].length;
console.log(`${KEY}: ${path.relative(REPO, out)} · ${Buffer.byteLength(html)} bytes · ${chars} characters · sha256 ${sha(html)} · ${nav.length} topics in the bar · ${allQ} questions · ${rc.map.size} Botanic colours mapped`);
if (chars > 250000) throw new Error('over the 250,000-character limit of the upload ticket');
