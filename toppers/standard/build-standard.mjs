#!/usr/bin/env node
/* The three natural latex toppers: the Classic View (Standard View) description. The builder is Ambient's (ambient/standard/build-standard.mjs) with
   what a topper needs: its own heights, two mixes (Dual), no firmness step (Partners, where it is a topic), its own words, and each model's colours by role.
   Every text and picture comes from the television's content (standard/data/<key>.C.json) and the shop's own options (fixtures/).
   Usage: node toppers/standard/build-standard.mjs <key>   -> toppers/standard/dist/<key>-description.html */
import { labelsSvg } from '../src/front-labels.mjs';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { FORBIDDEN, TITLE } from '../src/content.mjs';
import { MODELS, painter } from '../src/models.mjs';
import { LIVE_FN, liveCss } from '../../ambient/src/live-figure.mjs';
import { coverNote } from '../../wording/cover-note.mjs';
const liveFig = new Function(LIVE_FN + '; return liveFig;')();

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '..'), REPO = path.resolve(ROOT, '..');
const REF = path.join(REPO, 'botanic-dual-plush/v3/release/botanic/2-LIVE-831592302-product-description.html');
const BASE = 'https://media.divinedunlop.com/ddtv/', P = 'bp', KEY = process.argv[2], TM = MODELS[KEY], paint = painter(KEY), DS = TM.depths, BS = KEY === 'bio-support', BD = KEY === 'bio-support-dual', PT = KEY === 'partners-topper';
if (!TM) throw new Error('which topper?');
const pick3 = (a, b, c) => (BS ? a : BD ? b : c);
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = (s) => esc(s).replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>').replace(/\*/g, '').replace(/\n/g, '<br>');
const plain = (s) => String(s || '').replace(/\*\*/g, '').replace(/\*/g, '');
const src = (s) => String(s || '').replace('__BASE__', BASE);
const slug = (s) => plain(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const inch = (cm) => (cm / 2.54).toFixed(1);

const C = JSON.parse(fs.readFileSync(path.join(HERE, 'data', KEY + '.C.json'), 'utf8'));
const man = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist', KEY, 'manifest.json'), 'utf8'));
const NATIVE = JSON.parse(fs.readFileSync(path.join(ROOT, 'fixtures', `options-${man.product}.json`), 'utf8'));

/* ---------- the palette: Botanic's colours -> the Ambient palette, by role ---------- */
const DARK = ['#234C68', '#2D5E7D'];
const LINE = ['#D2E4EA'];
const LIGHT = ['#DDEBED', '#F7FAFB', '#FFFFFF'];
function rgbOf(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
function hsl([r, g, b]) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let s = 0, h = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s, l]; }
const Lum = (h) => hsl(rgbOf(h))[2];
const near = (set, l) => set.reduce((a, b) => (Math.abs(Lum(b) - l) < Math.abs(Lum(a) - l) ? b : a));
function ambient(hex) {
  if (['#A9C23A', '#CACA4A'].includes(hex.toUpperCase())) return '#D2E4EA';   // Botanic's light olive lettering on dark cards
  const [r, g, b] = rgbOf(hex), [h, s, l] = hsl([r, g, b]);
  if (l >= 0.995) return '#FFFFFF'; if (l <= 0.01) return '#234C68';
  const green = s > 0.28 && h >= 40 && h <= 150;          // Botanic olive, lime, green: no green here: blue, pale blue
  if (green) return l < 0.62 ? near(DARK, l) : l < 0.86 ? near(LINE, l) : near(LIGHT, l);
  if (l < 0.5) return near(DARK, l);
  if (l < 0.9) return near(LINE, l);
  return near(LIGHT, l);
}
function recolour(css) {
  const map = new Map();
  const hex = (m) => { const k = m.toUpperCase(); if (!map.has(k)) map.set(k, ambient(k)); return map.get(k); };
  css = css.replace(/%23([0-9A-Fa-f]{6})\b/g, (m, x) => '%23' + hex('#' + x).slice(1));
  css = css.replace(/#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b(?![0-9A-Fa-f-])/g, (m) => hex(m));
  css = css.replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(,\s*[\d.]+\s*)?\)/g, (m, r, g, b, a) => {
    const t = rgbOf(hex('#' + [r, g, b].map((v) => (+v).toString(16).padStart(2, '0')).join(''))); return (a ? 'rgba(' : 'rgb(') + t.join(',') + (a || '') + ')'; });
  return { css, map };
}

/* the supplement: only what Botanic's sheet has no rule for */
function extraCss() {
  const T = `#${P}-top.dd-std`;
  const two = `${T} .pk-dpr,${T} .pk-n4{grid-template-columns:repeat(2,minmax(0,1fr))}` + (DS.length === 3 ? `${T} .pk-dpr.pk-n3{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}` : '');
  const frl = `${T} .dd-frw{display:block;position:relative;width:100%;height:100%}${T} .dd-frl{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}` +
    `.product-details__description ${T} .dd-lbx[open] .dd-frw{width:min(94vw,1500px);height:88vh}.product-details__description ${T} .dd-lbx[open]>summary .dd-frw img{width:100%;height:100%}` +
    `${T} .${P}-films{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}${T} .${P}-yt{flex:1 1 260px;display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:12px;background:#154963;color:#FFFFFF!important;text-decoration:none}${T} .${P}-yt:hover,${T} .${P}-yt:focus{background:#3F627A}` +
    `${T} .${P}-yt__p{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:12px;background:#FFFFFF}${T} .${P}-yt__p:before{content:"";border-style:solid;border-width:9px 0 9px 15px;border-color:transparent transparent transparent #154963;margin-left:4px}${T} .${P}-yt__t{display:flex;flex-direction:column;gap:2px;min-width:0;color:#FFFFFF}${T} .${P}-yt__t small,${T} .${P}-yt__t strong{color:#FFFFFF}` +
    `${T} .${P}-films .${P}-ytp{flex:1 1 100%}${T} .${P}-ytp iframe{display:block;width:100%;aspect-ratio:16/9;border:0}${T} .${P}-ytp a{display:block;padding:8px 12px;color:#FFFFFF}`;
  return frl + `${T} .pk-dpr,${T} .pk-n4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}` + (BD ? `${T} .pk-dpr.pk-n3{grid-template-columns:repeat(3,minmax(0,1fr))}${T} .pk-n2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}` : '') +
    `${T} [data-dd-pick="depth"],${T} [data-dd-pick="firmness"]{container:dpk/inline-size}` +
    `${T} .pk-dp.pk-dpp,${T} .pk-fm{padding:9px 9px 11px;gap:4px;align-items:stretch;text-align:left;display:flex;flex-direction:column}` +
    `${T} .pk-dpp .pk-art{display:block;padding:0;margin:0 0 4px;overflow:hidden;border-radius:8px;background:#DDEBED}${T} .pk-dpp .pk-art img{display:block;width:100%;height:auto}` +
    `${T} .pk-dpp .pk-dh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;column-gap:8px}` +
    `${T} .pk-dpp .pk-dh b,${T} .pk-fm b{font-size:16px;line-height:1.2}${T} .pk-dpp .pk-dh b i{font-style:normal;font-weight:400;font-size:12.5px;margin-left:6px}${T} .pk-dpp .pk-dh small,${T} .pk-fm small{font-size:13px;white-space:nowrap}` +
    `${T} .pk-dpp .pk-dk,${T} .pk-fm .pk-dk{font-size:13px;line-height:1.3}${T} .pk-dpp .pk-dn{margin-top:auto;padding-top:5px;font-size:12.5px;line-height:1.3}${T} .pk-fm small{margin-top:auto;padding-top:6px}` +
    `${T} .pk-dpf{cursor:default}${T} .pk-dpf:hover{transform:none;box-shadow:none}` +
    `@container dpk (max-width:619px){${two}}@media(max-width:560px){${two}}` +
    `${T} .am-f{margin:14px 0 6px}${T} .am-f img{display:block;width:100%;height:auto;border-radius:10px;background:#F7FAFB}${T} .am-f figcaption{margin-top:6px;font-size:14px;color:#2D5E7D}` +
    `${T} .am-f.am-c img{aspect-ratio:16/9;object-fit:cover}` +
    `${T} .am-cap{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px;font-size:13.5px;line-height:1.3;color:#234C68;text-align:center}${T} .am-cap li{margin:0;padding:0}${T} .am-cap b{display:block}` +
    `${T} .am-cap.n2{grid-template-columns:1fr 1fr}${T} .am-cap.n3{grid-template-columns:repeat(3,1fr)}${T} .am-cap.n4{grid-template-columns:repeat(4,1fr)}${T} .am-cap.n7{grid-template-columns:repeat(7,1fr);gap:3px}` +
    `@media(max-width:700px){${T} .am-cap.n7{grid-template-columns:1fr 1fr;text-align:left;gap:4px 14px}${T} .am-cap.n7 b{display:inline}${T} .am-cap.n4{font-size:12.5px}}` +
    liveCss(`${T} .lvf`, 'px') +
    `${T} .lvf{display:flex;flex-direction:column;gap:12px;margin:14px 0 6px;padding:14px;border-radius:14px;background:#F7FAFB;border:1px solid #D2E4EA}` +
    `${T} .lvf .lft thead th,${T} .lvf .lfc li.on,${T} .lvf .lfc li.on :is(b,strong,small){color:#FFFFFF!important}` +
    `${T} .lvf .lfc li{padding:14px}${T} .lvf .lfc.im img{height:120px;flex:none}${T} .lvf .lfc.im li{padding:0 0 10px}${T} .lvf .lft{table-layout:auto}${T} .lvf .lft th,${T} .lvf .lft td{padding:9px 11px}` +
    `@media(max-width:560px){${T} .lvf{padding:10px}${T} .lvf .lfc{grid-auto-flow:row;grid-template-columns:1fr 1fr}${T} .lvf .lfc.n3{grid-template-columns:1fr}${T} .lvf .lfb li{grid-template-columns:minmax(0,1fr) auto;gap:4px 10px}${T} .lvf .lfb .tr{grid-column:1/-1;grid-row:2}${T} .lvf .lft{font-size:13px}${T} .lvf .lft th,${T} .lvf .lft td{padding:8px 7px}}` +
    `${T} .dd-dk .dd-title__b .dd-title__cm,${T} .dd-dk .dd-title__b span.dd-title__cm{color:#D2E4EA!important}` +
    `${T} .dd-cl{display:grid;gap:10px;margin:10px 0 0}${T} .dd-cl>div{background:#F7FAFB;border:1px solid #D2E4EA;border-radius:10px;padding:12px 14px}` +
    `${T} .dd-cl b{display:block;color:#2D5E7D;font-size:13px}${T} .dd-cl strong.h{display:block;margin:2px 0 4px;color:#234C68}` +
    `@media(min-width:760px){${T} .dd-cl{grid-template-columns:repeat(3,1fr)}${T} .dd-cl.n2{grid-template-columns:repeat(2,1fr)}}` +
    `${T} .dd-rule--lo{background:var(--paper);border:1px solid var(--line);border-left:4px solid #008CB4;border-radius:12px;padding:10px 14px;font-size:15px;font-weight:500;color:var(--ink)}${T} .dd-rule--lo a{text-decoration:underline}` +
    `html:not(.ddtv-classic) ${T} .${P}-cmp{display:none}`;
}

/* ---------- pictures: labels of a drawing become words under it (readable on a phone) ---------- */
const ZN = ['Head and neck', 'Shoulders', 'Back', 'Pelvis and lower back', 'Knees', 'Legs', 'Ankles and feet'];
function fig(f, cap) {
  if (!f) return '';
  if (f.live) return `<div class="lvf" role="group" aria-label="${esc(plain(cap))}">${liveFig(Object.assign({}, f, f.live === 'cards' ? { cards: f.cards.map((c) => (c.img ? Object.assign({}, c, { img: src(c.img) }) : c)) } : {}), esc)}</div>`;
  if (!f.src) return '';
  const k = Object.keys(man.media).find((x) => '__BASE__' + man.media[x] === f.src).replace(/\.\w+$/, '');
  const list = (n, a) => `<ol class="am-cap n${n}">${a.map((x) => `<li>${x}</li>`).join('')}</ol>`;
  const cp = k.startsWith('zones-') ? list(7, ZN.map((z, i) => `<b>${i + 1} </b>${z}`)) : k === 'depths-two' ? list(2, [`<b>${DS[0]} cm</b>`, `<b>${DS[DS.length - 1]} cm</b>`]) : k.startsWith('depths-') ? list(DS.length, DS.map((d) => `<b>${d} cm</b>${esc(M.depths[d].core)}`)) : k.startsWith('mixes') ? list(2, ['<b>Light Mix</b>Medium for support, Soft for comfort', '<b>Safe Mix</b>Firm for support, Medium for comfort']) : k.startsWith('swap') ? list(2, ['<b>Comfort layer on top</b>More adaptation', '<b>Support layer on top</b>A steadier surface']) : k === 'pair' ? list(2, ['<b>Medium</b>49–83 kg', '<b>Firm</b>84–114 kg']) : k === 'pair-big' ? '<figcaption>Above: the Medium side, for 49–83 kg. Below: the Firm side, for 84–114 kg.</figcaption>' : k === 'split' ? '<figcaption>The shared layer lies above the Medium side and the Firm side.</figcaption>' : k === 'onmattress' ? '<figcaption>The topper lies on your own mattress.</figcaption>' : '';
  return `<figure class="am-f${['block', 'perforation', 'onbed', 'bend', 'fold', 'edge', 'side', 'rear', 'roll', 'corner'].includes(k) ? ' am-c' : ''}"><img src="${esc(src(f.src))}" alt="${esc(plain(cap))}" loading="lazy" decoding="async"${f.pos && ['block', 'perforation', 'onbed', 'bend', 'fold', 'edge', 'side', 'rear', 'roll', 'corner'].includes(k) ? ` style="object-position:${f.pos}"` : ''}>${cp}</figure>`;
}

/* ---------- the shop's own sizes (the fallback list while the page loads; the live cards come from the engine) ---------- */
const FAMS = [['Single', 0, 100], ['Small Double', 101, 129], ['Double', 130, 149], ['King', 150, 179], ['Super King', 180, 199], ['Emperor', 200, 9999]];
const sizeOpt = NATIVE.options.find((x) => /^\s*size/i.test(x.name)), depthOpt = NATIVE.options.find((x) => /depth/i.test(x.name)), firmOpt = NATIVE.options.find((x) => /firmness/i.test(x.name)), coverOpt = NATIVE.options.find((x) => /cover/i.test(x.name));
const sizes = sizeOpt.choices.map((c) => { const m = /(\d{2,3})\s*[x×]\s*(\d{2,3})/.exec(c.text); if (!m) return null; return { w: +m[1], l: +m[2], name: c.text.slice(0, m.index).replace(/[\s–-]+$/, '').trim() }; }).filter(Boolean);
const depths = depthOpt.choices.map((c) => { const m = /(\d{1,2})\s*cm/i.exec(c.text); return m ? +m[1] : null; }).filter(Boolean);
if (depths.join() !== DS.join()) throw new Error('the shop\'s heights are not ' + DS.join(' / ') + ' cm: ' + depths.join());
if (coverOpt.choices.length !== 4) throw new Error('the shop does not list four covers');

const firmText = firmOpt ? firmOpt.choices.map((c) => c.text) : []; if (PT !== !firmOpt) throw new Error('the firmness option is not as expected');
for (const b of C.model.firmness.bands) if (!firmText.some((t) => (BD ? new RegExp('base layer ' + b.key.replace(' + ', '\\s*-\\s*top layer '), 'i') : new RegExp('[–-]\\s*' + b.key + '\\s*$', 'i')).test(t))) throw new Error('the shop does not offer ' + b.key);

const topics = C.topics, M = C.model;
const tByTitle = (t) => { const i = topics.findIndex((x) => x.title === t); if (i < 0) throw new Error('no topic ' + t); return i; };
const T_FIRM = 4, T_DEPTH = tByTitle('Height & Construction'), T_COV = tByTitle('Cover System'), T_MADE = tByTitle('Made to Order');
const qid = (t, q) => `${P}-q-${t}-${q}`;
const NOFIG = new Set([T_DEPTH + '.0', T_COV + '.0', ...(BS ? [T_FIRM + '.0'] : [])]);   /* the selection above already shows this picture */

/* one question: its lead, its picture, its Deep Dive parts (the television's Quick Answer and Deep Dive, one after the other) */
function qBody(t, i, noLead) {
  const q = topics[t].qs[i];
  let h = q.lead && !noLead ? `<p class="dd-lead">${rich(q.lead)}</p>` : '';
  const f = q.fig && !q.fig.clip && !NOFIG.has(t + '.' + i) ? fig(q.fig, q.figAlt || q.label) : '';
  h += f;
  for (const d of q.dd || []) h += `<h4>${rich(d.h)}</h4><p>${rich(d.b)}</p>` + (d.fig && d.fig.src && d.fig.src !== q.fig.src ? fig(d.fig, d.h) : '');
  const links = (q.row || []).filter((r) => r.to && (r.to.k === 'external' || r.to.k === 'contact'));
  if (links.length) h += `<p class="dd-also">${links.map((r) => `<a href="${esc(r.to.k === 'contact' ? M.contactUrl : r.to.url)}" target="_blank" rel="noopener">${esc(r.text)}</a>`).join(' · ')}</p>`;
  return h;
}
const qBlock = (t, i, mode, noLead) => mode === 'open'
  ? `<div class="dd-m dd-mst" id="${qid(t, i)}"><h3 class="dd-m__t">${rich(topics[t].qs[i].title)}</h3><div class="dd-m__b">${qBody(t, i)}</div></div>`
  : `<details class="dd-m" id="${qid(t, i)}"><summary>${rich(topics[t].qs[i].title)}</summary><section><div class="dd-m__b">${qBody(t, i, noLead)}</div></section></details>`;

/* ===== the stylesheet: Botanic Original's own, in the Ambient palette ===== */
const ref = fs.readFileSync(REF, 'utf8');
let css = [...ref.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
const heroImg = src(C.home.classicPhoto);
css = css.replace(/url\('https:\/\/media\.divinedunlop\.com\/ddtv\/botanic-film-poster-[0-9a-f]+\.webp'\)/g, `url('${heroImg}')`);
const rc = recolour(css);
css = (rc.css + extraCss()).replace(/;\s+/g, ';').replace(/\s*\{\s*/g, '{').replace(/\s*\}\s*/g, '}').replace(/:\s+/g, ':').replace(/;\}/g, '}').replace(/\n+/g, '');
if (/botanic/i.test(css)) throw new Error('a Botanic reference is left in the stylesheet');

/* ===== header ===== */
const galHint = (/<span class="dd-gal__hint"[\s\S]*?<\/strong>\s*<\/span>/.exec(ref) || [''])[0];
const lettering = (img) => (C.frontLabels || []).find((f) => f.pic === img);
const slides = C.gallery.map((x, i) => `<div class="dd-gal__s${i === 0 ? ' dd-cover' : ''}"><details class="dd-lbx"><summary aria-label="Enlarge: ${esc(plain(x.alt || x.title))}">${lettering(x.img) ? '<span class="dd-frw">' : ''}<img src="${esc(src(x.img))}" alt="${esc(plain(x.alt || x.title))}" loading="lazy" decoding="async" draggable="false"${i === 0 ? ' style="object-fit:contain"' : ''}>${lettering(x.img) ? labelsSvg(lettering(x.img).words, 'meet', 'class="dd-frl" data-frl="st"') + '</span>' : ''}${i === 0 ? galHint : ''}<span class="dd-lbx__x" aria-hidden="true">Close ×</span></summary><section></section></details></div>`).join('');
const gallery = `<figure class="dd-ph dd-gal" aria-roledescription="carousel" aria-label="Pictures of the ${esc(TM.name)} topper"><div class="dd-gal__v">${slides}</div><div class="dd-gal__d" aria-hidden="true">${C.gallery.map((x, i) => `<span class="dd-gal__dot${i ? '' : ' on'}"></span>`).join('')}</div></figure>`;
const title = `<span class="dd-title__b"><span class="dd-bo">${esc(TM.name)}</span><span class="dd-title__cm">custom made</span></span> ${TITLE}`;
const key6 = ['100% Natural Dunlop Latex', pick3('Firmness by Weight', 'Support + Comfort Mix', 'Medium and Firm Sides'), '7-Zone Support', `Heights ${DS.join(' / ')} cm`, 'Custom Made to Order', 'Two Latex Pillows Included'];
const COV = C.fabrics;
const LINE1 = pick3('A new feel for the bed you already have.', 'Support below. Comfort above.', 'Two bodies. One topper.');
const glance = [['Material', `100% Natural Dunlop Latex<small>${pick3('One layer, seven zones', 'A support layer and a comfort layer, not glued, seven zones in each', 'Two sides under one shared 2 cm layer')}</small>`], ['Heights', `${DS.join(' / ')} cm<small>The cover is included: 2 cm of every height</small>`],
  ['Firmness', pick3('Soft · Medium · Firm · Extra Firm<small>Up to 48, 49–83, 84–114, 115 kg and over</small>', 'Light Mix · Safe Mix<small>Under 60 kg: Medium for support, Soft for comfort. 60 to 95 kg: Firm for support, Medium for comfort</small>', 'Medium · Firm<small>49–83 kg on one side, 84–114 kg on the other</small>')], ['Cover Options', COV.map(esc).join(' · ')],
  ['Included', 'Two Classic latex pillows<small>60 × 40 × 14 cm each</small>'], ['Made For You', 'Custom Made to Order<small>Sizes outside the list on request</small>']];
const hero = `<div class="${P}-hf"><figure class="dd-v dd-film ${P}-hv"><div class="dd-v__f"><img src="${esc(heroImg)}" alt="${esc(C.home.heroAlt)}" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;object-position:50% 40%"></div><figcaption>${LINE1}</figcaption></figure></div>`;
/* the owner's films: a plain YouTube link which the host turns into the player only when it is pressed */
const ytCards = ((C.model.film || {}).list || []).length ? `<div class="${P}-films">` + C.model.film.list.map((f) => `<a class="${P}-yt" href="https://www.youtube.com/watch?v=${f.youtube}" target="_blank" rel="noopener" data-dd-yt="${f.youtube}"><span class="${P}-yt__p" aria-hidden="true"></span><span class="${P}-yt__t"><small>The film · YouTube</small><strong>${esc(f.cta)}</strong></span></a>`).join('') + '</div>' : '';
/* Dual's idea in three parts, high on the page: a phone shows only this view */
const idea3 = BD ? `<div class="dd-cl">${[['The lower layer', 'Support', 'It holds your weight. The firmer of the two.'], ['The upper layer', 'Comfort', 'It adapts to your body. The softer of the two.'], ['Not glued', 'You decide', 'Change which layer lies on top: more adaptation, or a steadier surface.']].map(([a, h, t]) => `<div><b>${a}</b><strong class="h">${h}</strong>${t}</div>`).join('')}</div>` : '';
const header = `<header class="dd-hd" id="${P}-top-head"><div class="dd-hd__t dd-dk"><p class="dd-eyebrow">Natural Latex Topper${BD ? ' · Dunlop Technology' : ''}</p><h2 class="dd-title">${title}</h2>` +
  `<p class="dd-intro">${rich(C.home.text)}</p></div>${gallery}${hero}${ytCards}${idea3}` +
  `<ul class="dd-key dd-n6">${key6.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>` +
  `<p class="dd-rule dd-rule--lo"><strong>${pick3('Which firmness?', 'Which mix?', 'Which side?')}</strong> ${pick3('Start with your body weight. The guide is the same one we use for our mattresses.', 'Under 60 kg: Light Mix, Medium for support and Soft for comfort. From 60 to 95 kg: Safe Mix, Firm for support and Medium for comfort.', 'Medium is for a body weight of 49–83 kg, Firm for 84–114 kg. Either side can lie on the left or on the right.')} <a href="#${P}-study-1" data-dd-jump="${P}-study-1">${pick3('Compare firmness', 'Compare the mixes', 'Compare the sides')}</a></p>` +
  `<p class="dd-how">Choose your size, height${pick3(', firmness', ', firmness mix', '')} and cover in the selector, then add the topper to your bag.</p>` +
  `<h3 class="dd-glance__t" id="${P}-glance">Your Configuration at a Glance</h3><dl class="dd-glance dd-n6">${glance.map(([k, v]) => `<div class="dd-dk"><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl></header>`;

/* ===== the selection ===== */
const placed = new Set();
const take = (t, i, mode, noLead) => { placed.add(t + '.' + i); return qBlock(t, i, mode, noLead); };
const famCards = `<div class="dd-g dd-n2">` + FAMS.map(([n, lo, hi]) => { const ss = sizes.filter((s) => s.w >= lo && s.w <= hi); return ss.length ? `<div class="dd-c"><p class="k-n">${n}</p><p class="k-d">${ss.map((s) => `${esc(s.name)} · ${s.w} × ${s.l} cm`).join('<br>')}</p></div>` : ''; }).join('') + '</div>';
/* the page as written (no script): the same cards as the buttons the host draws over them (src/standard-view.js stdPick), without a press */
const depthCards = `<div class="pk-row pk-dpr pk-n${DS.length}">${depths.map((d) => { const w = M.depths[d]; return `<div class="pk-c pk-dp pk-dpp pk-dpf"><span class="pk-art"><img src="${esc(src(w.pic))}" alt="${esc(w.alt)}" loading="lazy" decoding="async" width="1100" height="745"></span><span class="pk-dh"><b>${esc(w.name)}<i>${inch(d)} in</i></b></span><span class="pk-dk">${esc(w.core)}</span><span class="pk-dn">${esc(w.note)}</span></div>`; }).join('')}</div>`;
const firmCards = `<div class="pk-row pk-n${M.firmness.bands.length}">${M.firmness.bands.map((b) => `<div class="pk-c pk-fm pk-dpf"><b>${esc(b.title)}</b><span class="pk-dk">${esc(b.long || b.show)}</span><span class="pk-dk">${esc(b.label)}</span></div>`).join('')}</div>`;
/* the fabrics are shown once, as the cards to choose from (the owner, 25 Dec 2026); under them only what they do not say: what the cover adds to the height */
const covLine = ['Cotton feels airy and neutral, all year round.', 'Two seasonal sides: airy cotton, warmer wool.', 'With cotton and viscose. It stretches gently.', 'A softer touch, with silver ions.'];
const covFigs = `<div class="dd-g dd-cov dd-n4">${COV.map((c, i) => `<figure class="dd-cv"><img src="${esc(src(C.coverTex[i]))}" alt="${esc(c)} cover fabric" loading="lazy" decoding="async"><figcaption><strong>${esc(c)}</strong> ${covLine[i]}</figcaption></figure>`).join('')}</div>`;   /* inside the choice: the host draws its cards over it; a phone has no cards and shows it */
const coverHeight = coverNote({ line: '#234C68', cover: '#D2E4EA', core: '#FBF6E6', paper: '#F7FAFB', ink: '#234C68', head: 'Every height includes the cover: 2\u00a0cm.', example: 'So a 12\u00a0cm topper has 10\u00a0cm of latex.' });
const sp = C.stepPages.depth, hold = PT ? null : C.stepPages.firmness.hold;
const learn = (id, label, inner) => `<details class="dd-m dd-learn" id="${P}-${id}-more"><summary>${label}</summary><section><div class="dd-m__b">${inner}</div></section></details>`;
const step = (id, role, name, sub, hint, still, rest) => `<section class="dd-t dd-st dd-tg1" id="${P}-${id}"><div class="dd-sum"><h2 class="dd-t__h">${name}</h2><span class="dd-t__s">${esc(sub)}</span></div><div class="dd-t__b"><div class="dd-pick ${P}-pk" data-dd-pick="${role}"><p class="pk-hint">${hint}</p>${still}</div>${rest}</div></section>`;
const select = `<p class="dd-grp">Choose your topper</p>` +
  step('size', 'size', 'Size', 'Choose your size', 'Choose your size in the SIZE selector beside this text.', famCards, learn('size', 'Learn more about size', take(T_MADE, 0, 'fold'))) +
  step('height', 'depth', 'Height', sp.head, 'Choose your height in the DEPTH selector beside this text.', depthCards, `<p class="dd-lead">${rich(sp.text)}</p>` + learn('depth', 'Learn more about the heights', [0, 1, 2].map((i) => take(T_DEPTH, i, 'fold')).join(''))) +
  (PT ? '' : step('firmness', 'firmness', BD ? 'Firmness Mix' : 'Firmness', 'Start with your body weight', `Choose your ${BD ? 'mix' : 'firmness'} in the ${TM.firmName} selector beside this text.`, firmCards, `<p class="dd-lead"><strong>${esc(hold.h)}</strong> ${rich(hold.b)}</p><p class="dd-also"><a href="${esc(M.contactUrl)}" target="_blank" rel="noopener">Contact Us</a></p>` + learn('firmness', 'Learn more about firmness', [0, 1, 2].map((i) => take(T_FIRM, i, 'fold')).join('')))) +
  step('covers', 'cover', 'Covers', 'Choose your cover fabric', `Choose your cover in the ${TM.coverName} selector beside this text.`, covFigs, coverHeight + learn('covers', 'Learn more about the covers', [0, 1, 2].map((i) => take(T_COV, i, 'fold')).join('')));

/* ===== the topics: every question of the television, in the television's order ===== */
const films = C.clips, filmAt = { 'Natural Latex': 'origin', ...(BS ? { 'Comfort & Adaptation': 'elastic' } : {}), '7-Zone System': 'zones', Breathability: 'air', 'Quality & Durability': 'durability' };
const nav = [];
let body = '', first = true;
const MIDDLE = BD ? 'Feel, firmness and height' : 'Support and comfort', TT = topics.map((t) => t.title), groups = [[`Why ${TM.name}`, TT.slice(0, 3), 'tg2'], [MIDDLE, TT.slice(3, 9), 'tg2'], ['Made, checked and delivered', TT.slice(9), 'tg3']];
const seen = new Set(groups.flatMap((g) => g[1])); for (const t of topics) if (!seen.has(t.title)) throw new Error('a topic has no place in the Classic View: ' + t.title);
for (const [gname, names, tg] of groups) {
  body += `<p class="dd-grp">${esc(gname)}</p>`;
  for (const name of names) {
    const ti = tByTitle(name), tp = topics[ti], id = `${P}-${slug(tp.title)}`, sub = plain(tp.qs[0].title);
    const blocks = tp.qs.map((q, i) => i).filter((i) => !placed.has(ti + '.' + i));
    const moved = tp.qs.map((q, i) => i).filter((i) => placed.has(ti + '.' + i));
    const target = ti === T_DEPTH ? `${P}-height` : ti === T_COV ? `${P}-covers` : `${P}-firmness`;   /* where the selection shows them */
    const also = moved.length ? `<p class="dd-also">Also explained in the selection: ${moved.map((i) => `<a href="#${qid(ti, i)}" data-dd-jump="${qid(ti, i)}">${rich(tp.qs[i].title)}</a>`).join(' · ')}</p>` : '';
    if (!blocks.length) { nav.push([target, tp.title]); continue; }   /* a topic the selection already shows whole: the bar leads there */
    nav.push([id, tp.title]);
    if (first) { body += `<section class="dd-t dd-st dd-${tg}" id="${id}"><div class="dd-sum"><h2 class="dd-t__h">${esc(tp.title)}</h2><span class="dd-t__s">${esc(sub)}</span></div><div class="dd-t__b">${blocks.map((i) => qBlock(ti, i, 'open')).join('')}${also}</div></section>`; first = false; continue; }
    const det = `<details class="dd-t dd-${tg}" id="${id}"><summary><h2 class="dd-t__h">${esc(tp.title)}</h2><span class="dd-t__s">${esc(sub)}</span></summary><section><div class="dd-t__b">${blocks.map((i) => qBlock(ti, i, 'fold')).join('')}${also}</div></section></details>`;
    const fk = filmAt[name];
    if (fk && films[fk]) {
      const f = films[fk], w = id + '-w'; nav[nav.length - 1][0] = w;
      body += `<div class="${P}-tw" id="${w}"><div class="${P}-pv"><div class="${P}-pv__m"><figure class="dd-v ${P}-film"><div class="dd-v__f"><video class="dd-loop"${f.fit === 'contain' ? ' style="object-fit:contain;background:#000"' : ''} muted="" loop="" playsinline="" preload="none" poster="${esc(src(f.poster))}" data-src="${esc(f.file)}" aria-hidden="true"></video></div></figure></div>` +
        `<div class="${P}-pv__b"><small class="${P}-pv__k">${esc(tp.title)} · Film</small><p class="${P}-pv__l"><span class="k-mode">${esc(f.cap)}</span> <strong>${esc(sub)}</strong></p><p class="${P}-pv__t">${esc(plain(tp.qs[0].lead))}</p>` +
        `<a class="${P}-go" href="#${id}" data-dd-jump="${id}">Open the “${esc(tp.title)}” section below <span aria-hidden="true">↓</span></a></div></div></div>${det}`;
    } else body += det;
  }
  if (gname === MIDDLE) {   /* A Closer Look and Is It for Me?: the television's studies and suitability page */
    const id = `${P}-closer`; nav.push([id, 'A Closer Look']);
    body += `<details class="dd-t dd-${tg}" id="${id}"><summary><h2 class="dd-t__h">A Closer Look</h2><span class="dd-t__s">The latex, the heights and the zones, step by step</span></summary><section><div class="dd-t__b">` +
      C.studies.slice(0, 4).map((s, i) => `<details class="dd-m" id="${P}-study-${i}"><summary>${rich(s.title)}</summary><section><div class="dd-m__b">${fig(s.fig, s.alt || s.title)}<div class="dd-cl">${s.items.map((x) => `<div><b>${esc(x.num)}</b><strong class="h">${rich(x.h)}</strong>${rich(x.b)}</div>`).join('')}</div></div></section></details>`).join('') +
      `</div></section></details>`;
    const fid = `${P}-fit`; nav.push([fid, C.fit.title]);
    const more = (x) => (x.more ? '<br>' + x.more.map((m) => `<a href="${esc(m.to.url)}" target="_blank" rel="noopener">${esc(m.text)}</a>`).join(' · ') : '');
    body += `<details class="dd-t dd-${tg}" id="${fid}"><summary><h2 class="dd-t__h">${esc(C.fit.title)}</h2><span class="dd-t__s">Find the topper that suits you best</span></summary><section><div class="dd-t__b"><div class="dd-cl n2">${C.fit.items.map((x) => `<div><strong class="h">${rich(x.h)}</strong>${rich(x.b)}${more(x)}</div>`).join('')}</div>` +
      `<p class="dd-also"><a href="#${P}-size" data-dd-jump="${P}-size">Choose your size</a> · <a href="${esc(M.contactUrl)}" target="_blank" rel="noopener">Contact Us</a></p></div></section></details>`;
  }
}
const endFig = C.gallery[0];
const end = `<aside class="dd-end dd-dk"><figure class="dd-end__p"><img src="${esc(src(endFig.img))}" alt="${esc(plain(endFig.alt))}" loading="lazy" decoding="async"></figure><div class="dd-end__t"><h3>${LINE1}</h3><p>Seven-zone natural Dunlop latex, made to the size, height${pick3(', firmness', ', firmness mix', '')} and cover you confirm.</p></div></aside>`;

/* ===== the topic bar ===== */
const buy = [['size', 'Size'], ['height', 'Height'], ...(PT ? [] : [['firmness', 'Firmness']]), ['covers', 'Covers']];
const navLinks = nav.map(([id, l]) => `<a href="#${id}" data-dd-jump="${id}">${esc(l)}</a>`).join('');
const buyLinks = buy.map(([id, l]) => `<a href="#${P}-${id}" data-dd-jump="${P}-${id}">${l}</a>`).join('');
const bar = `<nav id="${P}-bar" aria-label="Topics"><div class="${P}-bar__r"><span class="${P}-bar__k">Explore</span>${navLinks}</div><div class="${P}-bar__r ${P}-buy"><span class="${P}-bar__k">Select & Buy</span>${buyLinks}</div><a class="${P}-cmp" href="#${P}-top" data-dd-compact="">Interactive View</a><a class="${P}-up" href="#${P}-top-head" data-dd-top="">↑ Top</a></nav>`;

/* rules of Botanic's sheet that match nothing on this page, nor anything the host and the engine add at run time, are left out */
{
  const tv = fs.readFileSync(path.join(ROOT, 'dist', KEY, man.tv), 'utf8'), live = `<div id="${P}-top" class="dd-std">` + header + bar + select + body + end + tv;
  const has = new Set([...live.matchAll(/[A-Za-z0-9_-]+/g)].map((m) => m[0]));
  const own = new RegExp('^(' + P + '-|dd-|pk-|sc-|k-|am-)');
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
const html = paint(`${pointer}<style>${css}</style><div id="${P}-top" class="dd-std">${header}${bar}${select}${body}${end}</div>`).split('&amp; ').join('& ');
for (const id of [`${P}-top`, `${P}-top-head`, `${P}-bar`, `${P}-size`, `${P}-height`, ...(PT ? [] : [`${P}-firmness`]), `${P}-covers`])
  if ((html.match(new RegExp(`id="${id}"`, 'g')) || []).length !== 1) throw new Error('the host needs exactly one #' + id);
const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]); const dup = ids.filter((x, i) => ids.indexOf(x) !== i); if (dup.length) throw new Error('duplicate ids: ' + dup.join(','));
for (const m of html.matchAll(/data-dd-jump="([^"]+)"/g)) if (!ids.includes(m[1])) throw new Error('a jump goes nowhere: ' + m[1]);
for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!ids.includes(m[1])) throw new Error('an anchor goes nowhere: ' + m[1]);
{ const txt = html.replace(/<style>[\s\S]*?<\/style>/, '').replace(/<[^>]+>/g, ' ') + ' ' + [...html.matchAll(/ alt="([^"]*)"/g)].map((m) => m[1]).join(' ') + fs.readFileSync(new URL('../../ambient/src/standard-view.js', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''); const hit = FORBIDDEN.filter((re) => re.test(txt.split(TITLE).join(''))); if (hit.length) throw new Error('words held by the briefs are in the description: ' + hit.join(' ')); }
const allQ = topics.reduce((n, t) => n + t.qs.length, 0), shownQ = new Set([...html.matchAll(/id="bp-q-(\d+)-(\d+)"/g)].map((m) => m[1] + '.' + m[2]));
if (shownQ.size !== allQ) throw new Error(`the description shows ${shownQ.size} of ${allQ} questions`);
fs.mkdirSync(path.join(HERE, 'dist'), { recursive: true });
const out = path.join(HERE, 'dist', `${KEY}-description.html`);
fs.writeFileSync(out, html);
fs.writeFileSync(path.join(HERE, 'dist', `${KEY}-palette.json`), JSON.stringify(Object.fromEntries(rc.map), null, 1));
const chars = [...html].length;
console.log(`${KEY}: ${path.relative(REPO, out)} · ${Buffer.byteLength(html)} bytes · ${chars} characters · sha256 ${sha(html)} · ${nav.length} topics in the bar · ${allQ} questions · ${rc.map.size} Botanic colours mapped`);
if (chars > 250000) throw new Error('over the 250,000-character limit of the upload ticket');
