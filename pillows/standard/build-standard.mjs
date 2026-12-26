#!/usr/bin/env node
/* The six natural latex pillows: the Classic View (Standard View) description. The builder is the toppers' (toppers/standard/build-standard.mjs) with what a pillow needs:
   one fixed size (each pillow is its own product), Medium or Firm only where the shop has it, an optional case, its own words, and each pillow's colours by role.
   Every text and picture comes from the television's content (standard/data/<key>.C.json) and the shop's own options (fixtures/).
   Usage: node pillows/standard/build-standard.mjs <key>   -> pillows/standard/dist/<key>-description.html */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { FORBIDDEN, TITLE } from '../src/content.mjs';
import { MODELS, painter, inches } from '../src/models.mjs';
import { LIVE_FN, liveCss } from '../../ambient/src/live-figure.mjs';
const liveFig = new Function(LIVE_FN + '; return liveFig;')();

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '..'), REPO = path.resolve(ROOT, '..');
const REF = path.join(REPO, 'botanic-dual-plush/v3/release/botanic/2-LIVE-831592302-product-description.html');
const BASE = 'https://media.divinedunlop.com/ddtv/', P = 'bp', KEY = process.argv[2], TM = MODELS[KEY], paint = painter(KEY), SUP = TM && TM.support, BB = KEY === 'baby';
if (!TM) throw new Error('which pillow?');
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = (s) => esc(s).replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>').replace(/\*/g, '').replace(/\n/g, '<br>');
const plain = (s) => String(s || '').replace(/\*\*/g, '').replace(/\*/g, '');
const src = (s) => String(s || '').replace('__BASE__', BASE);
const slug = (s) => plain(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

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
  return `${T} .pk-n4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}${T} .pk-n2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}` +
    `${T} [data-dd-pick]{container:dpk/inline-size}` +
    `${T} .pk-fm{padding:12px 14px 13px;gap:4px;align-items:stretch;text-align:left;display:flex;flex-direction:column}` +
    `${T} .pk-fm b{font-size:18px;line-height:1.2}${T} .pk-fm small{margin-top:auto;padding-top:6px;font-size:14px;font-weight:600}${T} .pk-fm .pk-dk{font-size:14px;line-height:1.35}${T} .pl-a{display:block;margin:0 0 4px;border-radius:8px;overflow:hidden}${T} .pl-a img{display:block;width:100%;height:auto;margin:0}${T} .pk-dpf{cursor:default}${T} .pk-dpf:hover{transform:none;box-shadow:none}` +
    `@container dpk (max-width:619px){${T} .pk-n4{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){${T} .pk-n4{grid-template-columns:repeat(2,minmax(0,1fr))}}` +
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
const PHOTO = new Set(['block', 'bucket', 'weave', 'cv0', 'sleeper', 'child', 'girl', 'forest', 'open', 'cased', 'cotton', 'night', 'stones', 'studio', 'bare', 'under', 'ontop', 'model3d', 'family', 'hero', 'finished']);
function fig(f, cap) {
  if (!f) return '';
  if (f.live) return `<div class="lvf" role="group" aria-label="${esc(plain(cap))}">${liveFig(Object.assign({}, f, f.live === 'cards' ? { cards: f.cards.map((c) => (c.img ? Object.assign({}, c, { img: src(c.img) }) : c)) } : {}), esc)}</div>`;
  if (!f.src) return '';
  const k = Object.keys(man.media).find((x) => '__BASE__' + man.media[x] === f.src).replace(/\.\w+$/, '');
  const list = (n, a) => `<ol class="am-cap n${n}">${a.map((x) => `<li>${x}</li>`).join('')}</ol>`;
  /* the live words over a drawing become one line under it */
  const near = (a, b) => Math.abs(a.x - b.x) < 30 && Math.abs(a.y - b.y) < 60, words = [];   /* a word and the line under it are one caption */
  for (const l of f.labels || []) { const w = words.find((x) => near(x.l, l)); if (w) w.t += ' ' + rich(l.text); else words.push({ l, t: rich(l.text) }); }
  words.sort((a, b) => (Math.abs(a.l.y - b.l.y) > 60 ? a.l.y - b.l.y : a.l.x - b.l.x)); words.forEach((w, i) => { words[i] = w.t; });
  const cp = words.length ? list(k.startsWith('d-heights') || k.startsWith('d-onbed') && words.length > 2 ? words.length : Math.min(3, words.length), words) : '';
  return `<figure class="am-f${PHOTO.has(k) ? ' am-c' : ''}"><img src="${esc(src(f.src))}" alt="${esc(plain(cap))}" loading="lazy" decoding="async"${f.pos && PHOTO.has(k) ? ` style="object-position:${f.pos}"` : ''}>${cp}</figure>`;
}

/* ---------- the shop's own options ---------- */
const firmOpt = NATIVE.options.find((x) => /firmness/i.test(x.name)), caseOpt = NATIVE.options.find((x) => /case|cover/i.test(x.name));
if (SUP !== !!firmOpt || NATIVE.options.length !== (SUP ? 2 : 1)) throw new Error('the options of the shop are not as expected');
if (SUP && firmOpt.choices.map((c) => c.text).join() !== 'Medium,Firm') throw new Error('the shop does not offer Medium and Firm');
if (caseOpt.choices.length !== 4) throw new Error('the shop does not list three cases and none');

const topics = C.topics, M = C.model;
const tByTitle = (t) => { const i = topics.findIndex((x) => x.title === t); if (i < 0) throw new Error('no topic ' + t); return i; };
const T_SUP = 4, T_SIZE = tByTitle('Size & Height'), T_CASE = tByTitle('Pillow Case'), T_BODY = tByTitle('Your Body at Night');
const qid = (t, q) => `${P}-q-${t}-${q}`;
const NOFIG = new Set([T_CASE + '.1']);   /* the selection above already shows this picture */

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
const slides = C.gallery.map((x, i) => `<div class="dd-gal__s${i === 0 ? ' dd-cover' : ''}"><details class="dd-lbx"><summary aria-label="Enlarge: ${esc(plain(x.alt))}"><img src="${esc(src(x.img))}" alt="${esc(plain(x.alt))}" loading="lazy" decoding="async" draggable="false"${i === 0 ? ' style="object-fit:contain"' : ''}>${i === 0 ? galHint : ''}<span class="dd-lbx__x" aria-hidden="true">Close ×</span></summary><section></section></details></div>`).join('');
const gallery = `<figure class="dd-ph dd-gal" aria-roledescription="carousel" aria-label="Pictures of the ${esc(TM.name)} pillow"><div class="dd-gal__v">${slides}</div><div class="dd-gal__d" aria-hidden="true">${C.gallery.map((x, i) => `<span class="dd-gal__dot${i ? '' : ' on'}"></span>`).join('')}</div></figure>`;
const title = `<span class="dd-title__b"><span class="dd-bo">${esc(TM.name)}</span></span> ${TITLE}`;
const key6 = ['100% Natural Latex', `${TM.shape === 'Wave' ? 'Wave Shape' : 'Flat Shape'}, ${TM.h}`, 'Channels for Air', SUP ? 'Medium or Firm' : BB ? 'From 12 Months' : 'One Balanced Feel', 'With or Without a Case', '3-Year Warranty'];
const COV = C.fabrics;
const LINE1 = { classic: 'Flat by design. Your head makes the shape.', bio: 'A wave for your neck, a hollow for your head.', thin: 'Half the height. The same natural latex.', king: 'Room to turn, from edge to edge.', 'super-king': 'One pillow, from side to side.', baby: 'Small, low and springy.' }[KEY];
const glance = [['Size', `${M.sizeText}<small>${inches(KEY)}${{ king: ' · King Size (Spanish size)', 'super-king': ' · Super King Size' }[KEY] || ''}</small>`], ['Material', '100% natural latex<small>Dunlop process, one solid piece</small>'], ['Shape', `${TM.shape}<small>${esc(TM.line)}</small>`],
  SUP ? ['Support', 'Medium · Firm<small>A choice for the pillow only, not like a mattress</small>'] : BB ? ['For', 'Children from 12 months<small>A baby under 12 months sleeps without a pillow</small>'] : ['Feel', 'One balanced feel<small>Gives gently and springs back</small>'],
  ['Pillow Case', 'Your choice<small>Pillow only, or with a case in one of three fabrics</small>'], ['Lifespan', '3-year warranty<small>We expect 10 to 15 years with good care</small>']];
const hero = `<div class="${P}-hf"><figure class="dd-v dd-film ${P}-hv"><div class="dd-v__f"><img src="${esc(src(C.fit.img.src))}" alt="${esc(plain(C.fit.alt))}" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%"></div><figcaption>${LINE1}</figcaption></figure></div>`;
const rule = { classic: ['Medium or Firm?', 'Medium is the standard choice and gives more. In Firm your head rests a little higher.', 3, 'Compare them'], bio: ['Which side goes under my neck?', '12 cm for broader shoulders or a firmer mattress, 10 cm for a slighter build or a softer one. Turn the pillow round to change.', 2, 'See both'],
  thin: ['How can I use it?', 'On its own as a low pillow, beneath another one to raise it, or on top as a layer of natural latex.', 3, 'See the three ways'], king: ['Which bed does it fit?', 'One fills a 90 cm single bed. Two side by side fill a 180 cm super king.', 3, 'See it on two beds'],
  'super-king': ['Which bed does it fit?', 'It fills a 150 cm king-size bed, and leaves 15 cm free on each side of a 180 cm super king.', 3, 'See it on two beds'], baby: ['From what age?', 'From 12 months. A baby under 12 months sleeps without a pillow, on a firm, flat mattress in a clear cot.', 3, 'Why it is so low'] }[KEY];
const header = `<header class="dd-hd" id="${P}-top-head"><div class="dd-hd__t dd-dk"><p class="dd-eyebrow">Natural Latex Pillow · Dunlop Process</p><h2 class="dd-title">${title}</h2>` +
  `<p class="dd-intro">${rich(C.home.text)}</p></div>${gallery}${hero}` +
  `<ul class="dd-key dd-n6">${key6.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>` +
  `<p class="dd-rule dd-rule--lo"><strong>${rule[0]}</strong> ${rule[1]} <a href="#${P}-study-${rule[2]}" data-dd-jump="${P}-study-${rule[2]}">${rule[3]}</a></p>` +
  `<p class="dd-rule dd-rule--lo"><strong>${BB ? 'How does it help my child?' : 'How does it help my body?'}</strong> ${rich(C.topics[T_BODY].qs[0].lead)} <a href="#${qid(T_BODY, 0)}" data-dd-jump="${qid(T_BODY, 0)}">See how</a></p>` +
  `<p class="dd-how"><strong>With or without a case.</strong> You can buy the pillow on its own, without a case. If you would like one, add it as you order; each case has its own price.${SUP ? ' Choose Medium or Firm too.' : ''}</p>` +
  `<h3 class="dd-glance__t" id="${P}-glance">Your Pillow at a Glance</h3><dl class="dd-glance dd-n6">${glance.map(([k, v]) => `<div class="dd-dk"><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl></header>`;

/* ===== the selection ===== */
const placed = new Set();
const take = (t, i, mode, noLead) => { placed.add(t + '.' + i); return qBlock(t, i, mode, noLead); };
const sec = C.size, six = fig(sec.fig, sec.alt);
const supCards = `<div class="pk-row pk-n2">${M.firmness.bands.map((b) => `<div class="pk-c pk-fm pk-dpf"><span class="pl-a"><img src="${esc(src(b.pic))}" alt="Drawing: a round load on the pillow in ${esc(b.title)}, which ${esc(b.show.toLowerCase())} beneath it; the dashed line is the surface at rest" loading="lazy" decoding="async"></span><b>${esc(b.title)}</b><span class="pk-dk">${esc(b.show)}</span><span class="pk-dk">${esc(b.label)}</span></div>`).join('')}</div>`;
const caseLine = ['The pillow comes without one. Use it with your own bed linen.', 'The most air. Neutral and hard-wearing.', 'With cotton and viscose. Smooth and elastic.', 'The finest touch, with silver ions.'];
const caseFigs = `<div class="dd-g dd-cov dd-n4">${COV.map((c, i) => `<figure class="dd-cv"><img src="${esc(src(C.coverTex[i]))}" alt="${esc(i ? c + ' pillow case fabric, close view of its weave' : 'Bare natural latex with its round ventilation openings, for the pillow without a case')}" loading="lazy" decoding="async"><figcaption><strong>${esc(c)}</strong> ${caseLine[i]}</figcaption></figure>`).join('')}</div>`;   /* inside the choice: the host draws its cards over it; a phone has no cards and shows it */
const learn = (id, label, inner) => `<details class="dd-m dd-learn" id="${P}-${id}-more"><summary>${label}</summary><section><div class="dd-m__b">${inner}</div></section></details>`;
const step = (id, role, name, sub, hint, still, rest) => `<section class="dd-t dd-st dd-tg1" id="${P}-${id}"><div class="dd-sum"><h2 class="dd-t__h">${name}</h2><span class="dd-t__s">${esc(sub)}</span></div><div class="dd-t__b"><div class="dd-pick ${P}-pk" data-dd-pick="${role}"><p class="pk-hint">${hint}</p>${still}</div>${rest}</div></section>`;
const select = `<p class="dd-grp">Your pillow</p>` +
  `<section class="dd-t dd-st dd-tg1" id="${P}-size"><div class="dd-sum"><h2 class="dd-t__h">Size</h2><span class="dd-t__s">${esc(TM.name)}: ${esc(M.sizeText)}</span></div><div class="dd-t__b"><p class="dd-lead">${rich(C.stepPages.size.text)}</p>${six}` + learn('size', 'Learn more about size and height', [0, 1, 2].map((i) => take(T_SIZE, i, 'fold')).join('')) + '</div></section>' +
  (SUP ? step('firmness', 'firmness', 'Support', 'Medium or Firm', 'Choose Medium or Firm in the FIRMNESS selector beside this text.', supCards, `<p class="dd-lead">${rich(C.stepPages.support.text)}</p>` + learn('firmness', 'Learn more about Medium and Firm', [0, 1, 2].map((i) => take(T_SUP, i, 'fold')).join(''))) : '') +
  step('covers', 'cover', 'Pillow Case', 'Pillow only, or with a case', 'You can buy the pillow only, without a case, or add one of three. Choose in the selector of the shop.', caseFigs, `<p class="dd-lead">${rich(C.stepPages.cover.text)}</p>` + learn('covers', 'Learn more about the cases', [0, 1, 2].map((i) => take(T_CASE, i, 'fold')).join('')));

/* ===== the topics: every question of the television, in the television's order ===== */
const films = C.clips, filmAt = { 'Natural Latex': 'origin', Breathability: 'air' };
const nav = [];
let body = '', first = true;
const MIDDLE = 'Feel and support', TT = topics.map((t) => t.title), groups = [[`Why ${TM.name}`, TT.slice(0, 3), 'tg2'], [MIDDLE, TT.slice(3, 9), 'tg2'], ['Care and delivery', TT.slice(9), 'tg3']];
const seen = new Set(groups.flatMap((g) => g[1])); for (const t of topics) if (!seen.has(t.title)) throw new Error('a topic has no place in the Classic View: ' + t.title);
for (const [gname, names, tg] of groups) {
  body += `<p class="dd-grp">${esc(gname)}</p>`;
  for (const name of names) {
    const ti = tByTitle(name), tp = topics[ti], id = `${P}-${slug(tp.title)}`, sub = plain(tp.qs[0].title);
    const blocks = tp.qs.map((q, i) => i).filter((i) => !placed.has(ti + '.' + i));
    const moved = tp.qs.map((q, i) => i).filter((i) => placed.has(ti + '.' + i));
    const target = ti === T_SIZE ? `${P}-size` : ti === T_CASE ? `${P}-covers` : `${P}-firmness`;   /* where the selection shows them */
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
    body += `<details class="dd-t dd-${tg}" id="${id}"><summary><h2 class="dd-t__h">A Closer Look</h2><span class="dd-t__s">The latex, the shape and the heights, step by step</span></summary><section><div class="dd-t__b">` +
      C.studies.slice(0, 4).map((s, i) => `<details class="dd-m" id="${P}-study-${i}"><summary>${rich(s.title)}</summary><section><div class="dd-m__b">${fig(s.fig, s.alt || s.title)}<div class="dd-cl">${s.items.map((x) => `<div><b>${esc(x.num)}</b><strong class="h">${rich(x.h)}</strong>${rich(x.b)}</div>`).join('')}</div></div></section></details>`).join('') +
      `</div></section></details>`;
    const fid = `${P}-fit`; nav.push([fid, C.fit.title]);
    const more = (x) => (x.more ? '<br>' + x.more.map((m) => `<a href="${esc(m.to.url)}" target="_blank" rel="noopener">${esc(m.text)}</a>`).join(' · ') : '');
    body += `<details class="dd-t dd-${tg}" id="${fid}"><summary><h2 class="dd-t__h">${esc(C.fit.title)}</h2><span class="dd-t__s">Find the pillow that suits you best</span></summary><section><div class="dd-t__b"><div class="dd-cl n2">${C.fit.items.map((x) => `<div><strong class="h">${rich(x.h)}</strong>${rich(x.b)}${more(x)}</div>`).join('')}</div>` +
      `<p class="dd-also"><a href="#${P}-size" data-dd-jump="${P}-size">See the size</a> · <a href="${esc(M.contactUrl)}" target="_blank" rel="noopener">Contact Us</a></p></div></section></details>`;
  }
}
const endFig = C.gallery.find((g) => /family/.test(Object.keys(man.media).find((x) => '__BASE__' + man.media[x] === g.img))) || C.gallery[0];
const end = `<aside class="dd-end dd-dk"><figure class="dd-end__p"><img src="${esc(src(endFig.img))}" alt="${esc(plain(endFig.alt))}" loading="lazy" decoding="async"></figure><div class="dd-end__t"><h3>${LINE1}</h3><p>100% natural Dunlop latex, ${esc(M.sizeText)}${SUP ? ', in Medium or Firm' : ''}, with a pillow case if you like one.</p></div></aside>`;

/* ===== the topic bar ===== */
const buy = [['size', 'Size'], ...(SUP ? [['firmness', 'Support']] : []), ['covers', 'Pillow Case']];
const navLinks = nav.map(([id, l]) => `<a href="#${id}" data-dd-jump="${id}">${esc(l)}</a>`).join('');
const buyLinks = buy.map(([id, l]) => `<a href="#${P}-${id}" data-dd-jump="${P}-${id}">${l}</a>`).join('');
const bar = `<nav id="${P}-bar" aria-label="Topics"><div class="${P}-bar__r"><span class="${P}-bar__k">Explore</span>${navLinks}</div><div class="${P}-bar__r ${P}-buy"><span class="${P}-bar__k">Select & Buy</span>${buyLinks}</div><a class="${P}-cmp" href="#${P}-top" data-dd-compact="">Interactive View</a><a class="${P}-up" href="#${P}-top-head" data-dd-top="">↑ Top</a></nav>`;

/* rules of Botanic's sheet that match nothing on this page, nor anything the host and the engine add at run time, are left out */
{
  const tv = fs.readFileSync(path.join(ROOT, 'dist', KEY, man.tv), 'utf8'), live = `<div id="${P}-top" class="dd-std">` + header + bar + select + body + end + tv;
  const has = new Set([...live.matchAll(/[A-Za-z0-9_-]+/g)].map((m) => m[0]));
  const own = new RegExp('^(' + P + '-|dd-|pk-|pl-|sc-|k-|am-)');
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
const pointer = `<div id="ddtv-pointer" hidden="" aria-label="ddtv-pointer-live" data-ddtv-v="1" data-ddtv-model="pillow" data-ddtv-channel="live" data-ddtv-product="${man.product}" data-ddtv-tv="${man.tv}"></div>`;
/* Ecwid stores "&amp; " as a plain "& " (seen on the 16 Dec apply); written that way the readback is byte-for-byte */
const html = paint(`${pointer}<style>${css}</style><div id="${P}-top" class="dd-std">${header}${bar}${select}${body}${end}</div>`).split('&amp; ').join('& ');
for (const id of [`${P}-top`, `${P}-top-head`, `${P}-bar`, `${P}-size`, ...(SUP ? [`${P}-firmness`] : []), `${P}-covers`])
  if ((html.match(new RegExp(`id="${id}"`, 'g')) || []).length !== 1) throw new Error('the host needs exactly one #' + id);
const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]); const dup = ids.filter((x, i) => ids.indexOf(x) !== i); if (dup.length) throw new Error('duplicate ids: ' + dup.join(','));
for (const m of html.matchAll(/data-dd-jump="([^"]+)"/g)) if (!ids.includes(m[1])) throw new Error('a jump goes nowhere: ' + m[1]);
for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!ids.includes(m[1])) throw new Error('an anchor goes nowhere: ' + m[1]);
{ const txt = html.replace(/<style>[\s\S]*?<\/style>/, '').replace(/<[^>]+>/g, ' ') + ' ' + [...html.matchAll(/ alt="([^"]*)"/g)].map((m) => m[1]).join(' ') + fs.readFileSync(new URL('../src/standard-view.js', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''); const hit = FORBIDDEN.filter((re) => re.test(txt.replace(/orthopaedic contour/g, 'contour'))); if (hit.length) throw new Error('words held by the briefs are in the description: ' + hit.join(' ')); }
const allQ = topics.reduce((n, t) => n + t.qs.length, 0), shownQ = new Set([...html.matchAll(/id="bp-q-(\d+)-(\d+)"/g)].map((m) => m[1] + '.' + m[2]));
if (shownQ.size !== allQ) throw new Error(`the description shows ${shownQ.size} of ${allQ} questions`);
fs.mkdirSync(path.join(HERE, 'dist'), { recursive: true });
const out = path.join(HERE, 'dist', `${KEY}-description.html`);
fs.writeFileSync(out, html);
fs.writeFileSync(path.join(HERE, 'dist', `${KEY}-palette.json`), JSON.stringify(Object.fromEntries(rc.map), null, 1));
const chars = [...html].length;
console.log(`${KEY}: ${path.relative(REPO, out)} · ${Buffer.byteLength(html)} bytes · ${chars} characters · sha256 ${sha(html)} · ${nav.length} topics in the bar · ${allQ} questions · ${rc.map.size} Botanic colours mapped`);
if (chars > 250000) throw new Error('over the 250,000-character limit of the upload ticket');
