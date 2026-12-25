#!/usr/bin/env node
/* Baby & Junior: the Classic View (Standard View) description. The same Standard View as the other models (ids bp-*, the shared host drives it): header, gallery,
   key facts, glance, topic bar, Look Inside, the selection (the host fills [data-dd-pick]), the topics, the closing panel. Botanic supplies the structure, the
   class names, the stylesheet and the behaviour; its colours are mapped by role onto this model's palette. Texts and pictures come from the television's content
   (standard/data/baby.C.json, written by build-baby.mjs) and the shop's own options (fixtures/options-876311857.json).
   Usage: node baby/standard/build-standard.mjs   -> baby/standard/dist/baby-description.html */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { FORBIDDEN } from '../src/content.mjs';
import { LIVE_FN, liveCss } from '../src/live-figure.mjs';
import { DRAW_FN } from '../src/draw.mjs';
import { NOTE_FN } from '../src/notes.mjs';
import { INSIDE_FN, insideCss, HIT } from '../src/inside.mjs';
import { paint } from '../src/palette.mjs';
const liveFig = new Function(LIVE_FN + '; return liveFig;')(), sketch = new Function(DRAW_FN + '; return sketch;')();
const notes = new Function(NOTE_FN + '; return notes;')();
const insideScene = new Function(INSIDE_FN + '; return insideScene;')();
const legend = (l) => l && l.length ? `<ol class="ntk">${l.map((n) => `<li><b>${esc(n.t)}</b>${n.s ? ' ' + esc(n.s) : ''}</li>`).join('')}</ol>` : '';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '..'), REPO = path.resolve(ROOT, '..');
const REF = path.join(REPO, 'botanic-dual-plush/v3/release/botanic/2-LIVE-831592302-product-description.html');
const BASE = 'https://media.divinedunlop.com/ddtv/', P = 'bp', KEY = 'baby';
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

/* ---------- the palette: Botanic's colours -> this model's role colours ---------- */
const DARK = ['#2F2E2C', '#55514B'];
const LINE = ['#DAD4C9'];
const LIGHT = ['#EBE6DC', '#F7F5F1', '#FFFFFF'];
function rgbOf(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
function hsl([r, g, b]) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let s = 0, h = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s, l]; }
const Lum = (h) => hsl(rgbOf(h))[2];
const near = (set, l) => set.reduce((a, b) => (Math.abs(Lum(b) - l) < Math.abs(Lum(a) - l) ? b : a));
function role(hex) {
  if (['#A9C23A', '#CACA4A'].includes(hex.toUpperCase())) return '#DAD4C9';   // Botanic's light olive lettering on dark cards
  const [r, g, b] = rgbOf(hex), [h, s, l] = hsl([r, g, b]);
  if (l >= 0.995) return '#FFFFFF'; if (l <= 0.01) return '#2F2E2C';
  const green = s > 0.28 && h >= 40 && h <= 150;          // Botanic olive, lime, green: no green here
  if (green) return l < 0.62 ? near(DARK, l) : l < 0.86 ? near(LINE, l) : near(LIGHT, l);
  if (l < 0.5) return near(DARK, l);
  if (l < 0.9) return near(LINE, l);
  return near(LIGHT, l);
}
function recolour(css) {
  const map = new Map();
  const hex = (m) => { const k = m.toUpperCase(); if (!map.has(k)) map.set(k, role(k)); return map.get(k); };
  css = css.replace(/%23([0-9A-Fa-f]{6})\b/g, (m, x) => '%23' + hex('#' + x).slice(1));
  css = css.replace(/#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b(?![0-9A-Fa-f-])/g, (m) => hex(m));
  css = css.replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(,\s*[\d.]+\s*)?\)/g, (m, r, g, b, a) => {
    const t = rgbOf(hex('#' + [r, g, b].map((v) => (+v).toString(16).padStart(2, '0')).join(''))); return (a ? 'rgba(' : 'rgb(') + t.join(',') + (a || '') + ')'; });
  return { css, map };
}

/* the supplement: only what Botanic's sheet has no rule for */
function extraCss() {
  const T = `#${P}-top.dd-std`;
  const two = `${T} .pk-dpr,${T} .pk-n4{grid-template-columns:repeat(2,minmax(0,1fr))}`;
  return `${T} .pk-dpr,${T} .pk-n4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}` +
    `${T} [data-dd-pick="depth"]{container:dpk/inline-size}${T} .pk-n2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}@media(max-width:560px){${T} .dd-n6{grid-template-columns:repeat(2,minmax(0,1fr))!important}${T} .dd-n6>*{grid-column:auto!important}}` +
    `${T} .bbg{margin:0 0 16px}${T} .bbh{margin:0 0 8px!important;font-size:15px;color:#55514B}${T} .bbh b{color:#2F2E2C;font-size:18px;margin-right:6px}${T} .bbg .pk-sizes{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:9px}${T} .bbg .pk-sz{padding:14px 12px;text-align:left}${T} .bbg .pk-sz b{display:block;font-size:16px;white-space:nowrap}${T} .bbg .pk-sz small{font-size:13px;white-space:nowrap}${T} .bbg ul{margin:0;padding:0 0 0 18px;columns:2}` +
    `${T} svg.duo{display:block;width:100%;height:auto;font-family:inherit}${T} .pk-dpp .pk-art{padding:12px 10px;background:#EFEBE3}${T} .pk-dpp .pk-art svg.duo{height:104px}` +
    `${T} .du{display:grid;gap:14px;margin:14px 0 6px;padding:18px 16px;border-radius:14px;background:#EFEBE3;border:1px solid #DAD4C9}${T} .du figure{margin:0;min-width:0;text-align:center}${T} .du figcaption{margin-top:8px;font-size:14px;color:#55514B}${T} .du figcaption b{display:block;color:#2F2E2C}` +
    `${T} .du.n4{grid-template-columns:1fr 1fr}@media(min-width:640px){${T} .du.n2{grid-template-columns:1fr 1fr}${T} .du.n3{grid-template-columns:repeat(3,1fr)}${T} .du.n4{grid-template-columns:repeat(4,1fr)}}${T} .du.n1 figure{max-width:520px;margin:auto;width:100%}` +
    `${T} .pk-dp.pk-dpp,${T} .pk-fm{padding:9px 9px 11px;gap:4px;align-items:stretch;text-align:left;display:flex;flex-direction:column}` +
    `${T} .pk-dpp .pk-art{display:block;padding:12px 10px;margin:0 0 4px;overflow:hidden;border-radius:8px;background:#EFEBE3}` +
    `${T} .pk-dpp .pk-dh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;column-gap:8px}` +
    `${T} .pk-dpp .pk-dh b,${T} .pk-fm b{font-size:16px;line-height:1.2}${T} .pk-dpp .pk-dh b i{font-style:normal;font-weight:400;font-size:12.5px;margin-left:6px}${T} .pk-dpp .pk-dh small,${T} .pk-fm small{font-size:13px;white-space:nowrap}` +
    `${T} .pk-dpp .pk-dk,${T} .pk-fm .pk-dk{font-size:13px;line-height:1.3}${T} .pk-dpp .pk-dn{margin-top:auto;padding-top:5px;font-size:12.5px;line-height:1.3}${T} .pk-fm small{margin-top:auto;padding-top:6px}` +
    `${T} .pk-dpf{cursor:default}${T} .pk-dpf:hover{transform:none;box-shadow:none}` +
    `@container dpk (max-width:619px){${two}}@media(max-width:560px){${two}}` +
    `${T} .am-f{margin:14px 0 6px}${T} .am-f img{display:block;width:100%;height:auto;border-radius:10px;background:#F7F5F1}${T} .am-f figcaption{margin-top:6px;font-size:14px;color:#55514B}` +
    `${T} .am-f.am-c img{aspect-ratio:16/9;object-fit:cover}` +
    `${T} .ntb{position:relative;overflow:hidden;border-radius:12px}${T} .am-n .ntb img{aspect-ratio:524/232;object-fit:cover;border-radius:0}${T} .ntl{position:absolute;inset:0;width:100%;height:100%;display:none}${T} .ntn{position:absolute;transform:translate(-50%,-50%);width:26px;height:26px;border-radius:50%;background:#8C8375;color:#FFFFFF!important;border:2px solid #FFFFFF;display:flex;align-items:center;justify-content:center;font-size:13px;line-height:1;box-sizing:border-box}` +
    `${T} .ntk{list-style:none;counter-reset:n;margin:10px 0 0!important;padding:0!important;display:flex;flex-wrap:wrap;gap:6px 18px;font-size:14px;line-height:1.35;color:#55514B;text-align:left}${T} .ntk li{counter-increment:n;margin:0;padding:0 0 0 27px;position:relative}${T} .ntk li::before{content:counter(n);position:absolute;left:0;top:0;width:20px;height:20px;border-radius:50%;background:#8C8375;color:#FFFFFF;font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center}${T} .ntk b{color:#2F2E2C}` +
    `@media(max-width:700px){${T} #${P}-bar{position:static!important}}` +   /* a phone: the topic bar would cover a third of the screen, and the mattress under the finger */
    insideCss(`${T} .tbs`, (p) => [`${T} .tbs:has(#${P}-tb-${p}[open])`], [`${T} .tbs:has(details[open])`]) +
    `${T} .tbs{position:relative;container-type:inline-size;margin:14px 0 20px;border-radius:16px;background:#FFFFFF;border:1px solid #DAD4C9;overflow:hidden}${T} .tbs details{border-top:1px solid #DAD4C9;background:none}` +
    `${T} .tbs summary{list-style:none;cursor:pointer;padding:14px 18px;font-size:17px;font-weight:600;color:#2F2E2C;display:flex;align-items:center;gap:12px}${T} .tbs summary::-webkit-details-marker{display:none}${T} .tbs summary::before{display:none}${T} .tbs summary b{width:28px;height:28px;border-radius:50%;background:#EBE6DC;display:flex;align-items:center;justify-content:center;font-size:15px;flex:none}${T} .tbs summary i{font-style:normal;margin-left:auto;color:#8C8375;font-size:20px}${T} .tbs details[open]>summary{background:#8C8375;color:#FFFFFF}${T} .tbs details[open]>summary b{background:#FFFFFF;color:#8C8375}${T} .tbs details[open]>summary i{color:#FFFFFF}` +
    `${T} .tbs details>div{padding:14px 18px 18px}${T} .tbs details h4{margin:0 0 6px!important;font-size:19px}${T} .tbs details ul{margin:10px 0 0;padding:0 0 0 18px}${T} .tbs details li{margin:5px 0}@media(max-width:560px){${T} .tbs .tx{font-size:47px}${T} .tbs .tx.nm{font-size:54px}${T} .tbs .mkr circle{r:46px}${T} .tbs .mkr text{font-size:50px}}` +
    HIT.map(([k, v, w], i) => `${T} #${P}-tb-${k}>summary::after{content:"";position:absolute;z-index:${i + 2};left:0;top:0;width:100cqw;height:72.3cqw;clip-path:polygon(${v})}${T} .tbs:has(details[open]) #${P}-tb-${k}>summary::after{clip-path:polygon(${w})}`).join('') +
    `${T} .tbs #${P}-tb-A>summary{justify-content:center;background:#2F2E2C;color:#FFFFFF}${T} #${P}-tb-A>summary span{color:#FFFFFF}${T} #${P}-tb-A .a1,${T} #${P}-tb-A .a2,${T} #${P}-tb-A[open] .a0,${T} .tbs:has(details[open]) #${P}-tb-A .a0{display:none}${T} .tbs:has(details[open]) #${P}-tb-A:not([open]) .a2,${T} .tbs #${P}-tb-A[open] .a1{display:inline}` +
    liveCss(`${T} .lvf`, 'px') +
    `${T} .lvf{display:flex;flex-direction:column;gap:12px;margin:14px 0 6px;padding:14px;border-radius:14px;background:#F7F5F1;border:1px solid #DAD4C9}` +
    `${T} .lvf .lft thead th,${T} .lvf .lfc li.on,${T} .lvf .lfc li.on :is(b,strong,small,i){color:#FFFFFF!important}` +
    `${T} .lvf .lfc li{padding:14px}${T} .lvf .lfc.im img{height:120px;flex:none}${T} .lvf .lfc.im li{padding:0 0 10px}${T} .lvf .lft{table-layout:auto}${T} .lvf .lft th,${T} .lvf .lft td{padding:9px 11px}` +
    `@media(max-width:560px){${T} .lvf{padding:10px}${T} .lvf .lfc{grid-auto-flow:row;grid-template-columns:1fr 1fr}${T} .lvf .lfc.n3{grid-template-columns:1fr}${T} .lvf .lfb li{grid-template-columns:minmax(0,1fr) auto;gap:4px 10px}${T} .lvf .lfb .tr{grid-column:1/-1;grid-row:2}${T} .lvf .lft{font-size:13px}${T} .lvf .lft th,${T} .lvf .lft td{padding:8px 7px}}` +
    `${T} .dd-dk .dd-title__b .dd-title__cm,${T} .dd-dk .dd-title__b span.dd-title__cm{color:#DAD4C9!important}` +
    `${T} .dd-cl{display:grid;gap:10px;margin:10px 0 0}${T} .dd-cl>div{background:#F7F5F1;border:1px solid #DAD4C9;border-radius:10px;padding:12px 14px}` +
    `${T} .dd-cl>div>b{display:block;color:#55514B;font-size:13px}${T} .dd-cl strong.h{display:block;margin:2px 0 4px;color:#2F2E2C}` +
    `@media(min-width:760px){${T} .dd-cl{grid-template-columns:repeat(3,1fr)}${T} .dd-cl.n2{grid-template-columns:repeat(2,1fr)}}` +
    `${T} .dd-rule--lo{background:var(--paper);border:1px solid var(--line);border-left:4px solid #8C8375;border-radius:12px;padding:10px 14px;font-size:15px;font-weight:500;color:var(--ink)}${T} .dd-rule--lo a{text-decoration:underline}` +
    /* light and cotton: Botanic's dark cards become white and ice with deep blue words; dark stays only on the topic bar, the chosen thing and the small marks */
    `${T} .dd-hd__t.dd-dk,${T} .dd-glance>.dd-dk,${T} .dd-end.dd-dk{background:#EFEBE3!important;border:1px solid #DAD4C9!important;box-shadow:none!important}${T} .dd-glance>.dd-dk{background:#FFFFFF!important}` +
    `${T} .dd-hd__t.dd-dk *,${T} .dd-glance>.dd-dk *,${T} .dd-end.dd-dk *{color:#2F2E2C!important}${T} .dd-hd__t.dd-dk .dd-eyebrow,${T} .dd-glance>.dd-dk dt{color:#8C8375!important}${T} .dd-glance>.dd-dk small{color:#55514B!important}` +
    `${T} .dd-t>summary,${T} .dd-t>.dd-sum{background:#EBE6DC!important}${T} .dd-t>summary,${T} .dd-t>summary *,${T} .dd-t>.dd-sum,${T} .dd-t>.dd-sum *{color:#2F2E2C!important}${T} .dd-t>summary:hover{filter:none;background:#DAD4C9!important}${T} .dd-t{border-color:#DAD4C9!important}` +
    `${T} .pk-c.pk-c{background:#FFFFFF!important;border:1.5px solid #DAD4C9!important;color:#2F2E2C!important}${T} .pk-c.pk-c :is(b,strong,small,em:not(.pk-ok),span,i){color:#2F2E2C!important}${T} .pk-c.pk-c small{color:#55514B!important}${T} button.pk-c.pk-c:hover{background:#F7F5F1!important;border-color:#8C8375!important}` +
    `${T} .pk-c.pk-c[aria-pressed=true]{background:#EBE6DC!important;border-color:#8C8375!important;box-shadow:0 0 0 2px #8C8375!important}${T} .pk-c.pk-c[aria-pressed=true] .pk-ok{background:#8C8375!important;color:#FFFFFF!important}${T} .pk-c.pk-c[aria-pressed=true] .pk-ok svg{color:#FFFFFF!important;stroke:#FFFFFF!important}` +
    `${T} .dd-hd__t.dd-dk.dd-dk .dd-title__b,${T} .dd-hd__t.dd-dk.dd-dk .dd-bo.dd-bo.dd-bo{color:#2F2E2C!important}${T} .pk-dpp .pk-art svg.duo.duo{height:auto;max-height:130px}` +
    /* the live shop gives every <summary> in a description its own position and arrow (seen 25 Dec 2026): neither may move the touch areas or show */
    `${T} .tbs summary{position:static!important}${T} details>summary::after{background-image:none!important}${T} .tbs summary::after{margin:0!important;transform:none!important}${T} #${P}-tb-A>summary::after{content:none!important}${T} .dd-lbx>summary::after{content:none!important}` +
    `${T} .tbs summary i{transition:transform .2s}${T} .tbs details[open]>summary i{transform:rotate(45deg)}` +
    `html:not(.ddtv-classic) ${T} .${P}-cmp{display:none}`;
}

/* ---------- pictures: labels of a drawing become words under it (readable on a phone) ---------- */
function fig(f, cap) {
  if (!f) return '';
  if (f.draws) return `<div class="du n${f.draws.length}" role="group" aria-label="${esc(plain(cap))}">${f.draws.map((d) => `<figure>${sketch(d.o, esc)}${d.t ? `<figcaption><b>${esc(d.t)}</b>${d.s ? esc(d.s) : ''}</figcaption>` : ''}</figure>`).join('')}</div>`;
  if (f.live) return `<div class="lvf" role="group" aria-label="${esc(plain(cap))}">${liveFig(Object.assign({}, f, f.live === 'cards' ? { cards: f.cards.map((c) => (c.img ? Object.assign({}, c, { img: src(c.img) }) : c)) } : {}), esc)}</div>`;
  if (!f.src) return '';
  if (f.notes) return `<figure class="am-f am-n"><div class="ntb"><img src="${esc(src(f.src))}" alt="${esc(plain(cap))}" loading="lazy" decoding="async" style="object-position:${f.pos || '50% 50%'}">${notes(f, esc, 1)}</div>${legend(f.notes)}</figure>`;
  return `<figure class="am-f am-c"><img src="${esc(src(f.src))}" alt="${esc(plain(cap))}" loading="lazy" decoding="async"${f.pos ? ` style="object-position:${f.pos}"` : ''}></figure>`;
}

/* ---------- the shop's own sizes (the fallback list while the page loads; the live cards come from the engine) ---------- */
const sizeOpt = NATIVE.options.find((x) => /^\s*size/i.test(x.name)), depthOpt = NATIVE.options.find((x) => /height/i.test(x.name));
const sizes = sizeOpt.choices.map((c) => { const m = /(\d{2,3})\s*[x×]\s*(\d{2,3})/.exec(c.text); return m && { w: +m[1], l: +m[2], j: /junior/i.test(c.text) }; }).filter(Boolean);
const depths = depthOpt.choices.map((c) => { const m = /(\d{2})\s*cm/i.exec(c.text); return m ? +m[1] : null; }).filter(Boolean);
if (depths.join() !== '10,12,14,16' || sizes.length !== 10) throw new Error('the shop\'s sizes or heights have changed');

const topics = C.topics, M = C.model;
const tByTitle = (t) => { const i = topics.findIndex((x) => x.title === t); if (i < 0) throw new Error('no topic ' + t); return i; };
const T_DEPTH = tByTitle('Sizes & Depths'), T_WHY = tByTitle('Why Baby & Junior?');
const qid = (t, q) => `${P}-q-${t}-${q}`;
const NOFIG = new Set([T_DEPTH + '.0', T_DEPTH + '.2']);   /* the selection above already shows this */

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

/* ===== the stylesheet: Botanic Original's own, in this model's palette ===== */
const ref = fs.readFileSync(REF, 'utf8');
let css = [...ref.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
const heroImg = src(C.gallery[1].img);   /* the cover opened */
css = css.replace(/url\('https:\/\/media\.divinedunlop\.com\/ddtv\/botanic-film-poster-[0-9a-f]+\.webp'\)/g, `url('${heroImg}')`);
const rc = recolour(css);
css = (rc.css + extraCss()).replace(/;\s+/g, ';').replace(/\s*\{\s*/g, '{').replace(/\s*\}\s*/g, '}').replace(/:\s+/g, ':').replace(/;\}/g, '}').replace(/\n+/g, '');
if (/botanic/i.test(css)) throw new Error('a Botanic reference is left in the stylesheet');

/* ===== header ===== */
const galHint = (/<span class="dd-gal__hint"[\s\S]*?<\/strong>\s*<\/span>/.exec(ref) || [''])[0];
const slides = C.gallery.map((x, i) => `<div class="dd-gal__s${i === 0 ? ' dd-cover' : ''}"><details class="dd-lbx"><summary aria-label="Enlarge: ${esc(plain(x.alt || x.title))}"><img src="${esc(src(x.img))}" alt="${esc(plain(x.alt || x.title))}" loading="lazy" decoding="async" draggable="false">${i === 0 ? galHint : ''}<span class="dd-lbx__x" aria-hidden="true">Close ×</span></summary><section></section></details></div>`).join('');
const gallery = `<figure class="dd-ph dd-gal" aria-roledescription="carousel" aria-label="Pictures of the Baby & Junior mattress"><div class="dd-gal__v">${slides}</div><div class="dd-gal__d" aria-hidden="true">${C.gallery.map((x, i) => `<span class="dd-gal__dot${i ? '' : ' on'}"></span>`).join('')}</div></figure>`;
const title = `<span class="dd-title__b"><span class="dd-bo">Baby & Junior</span></span> 100% Natural Latex Mattress`;
const key6 = ['100% Natural Dunlop Latex', 'One-Piece Core', 'No Glued Layers', '100% Cotton Cover', 'Washes at 40 °C', 'Medium, in Every Size'];
const glance = [['Inside', 'One block of natural latex<small>Dunlop latex, moulded in one piece</small>'], ['Cover', '100% cotton<small>Quilted, with a zip along the side</small>'],
  ['Baby Cot', '4 sizes, 10 or 12 cm<small>Cots and cot beds</small>'], ['Junior', '6 sizes, 14 or 16 cm<small>Junior and single beds</small>'],
  ['Included', 'Our latex baby pillow<small>A gift, only from 12 months</small>'], ['Delivery', 'Up to 20 days<small>In a special package</small>']];
const header = `<header class="dd-hd" id="${P}-top-head"><div class="dd-hd__t dd-dk"><p class="dd-eyebrow">A natural environment for your child</p><h2 class="dd-title">${title}</h2>` +
  `<p class="dd-intro">From the first nights in the cot to the bed that follows, your child sleeps on a 100% natural latex mattress: one single core, in a quilted 100% cotton cover that comes off. Nothing else is added.</p></div>${gallery}` +
  `<ul class="dd-key dd-n6">${key6.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>` +
  `<p class="dd-rule dd-rule--lo"><strong>Under 12 months?</strong> A baby under 12 months sleeps without a pillow, on a firm, flat mattress, in a clear cot. <a href="#${qid(tByTitle('Safer Sleep'), 0)}" data-dd-jump="${qid(tByTitle('Safer Sleep'), 0)}">How to prepare the cot</a></p>` +
  `<p class="dd-how">Choose your size and depth in the selector, then add the mattress to your bag.</p>` +
  `<h3 class="dd-glance__t" id="${P}-glance">Baby & Junior at a Glance</h3><dl class="dd-glance dd-n6">${glance.map(([k, v]) => `<div class="dd-dk"><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl></header>`;

/* ===== Look Inside: the parts open as details, their lights follow in the stylesheet (no script: it works on a phone) ===== */
const TB = C.inside, tbPart = (k, i) => { const x = TB.parts[k]; return `<details id="${P}-tb-${k}" name="${P}-tb"><summary><b>${i + 1}</b><span>${esc(x.n)}</span><i aria-hidden="true">+</i></summary><div><h4>${esc(x.h)}</h4><p>${rich(x.b)}</p><ul>${x.pts.map((y) => `<li>${rich(y)}</li>`).join('')}</ul></div></details>`; };
const scene = { layers: Object.fromEntries(Object.entries(TB.layers).map(([k, x]) => [k, { src: src(x.src) }])), alt: TB.alt, hint: TB.hint, parts: Object.fromEntries(Object.entries(TB.parts).map(([k, x]) => [k, Object.assign({}, x, { src: src(x.src) })])) };
const touch = `<p class="dd-grp">${esc(TB.title)}</p><p class="dd-lead">${rich(TB.intro.b)} Take the mattress apart, then touch the cover, the zip, the core or a channel.</p><div class="tbs" id="${P}-look">${insideScene(scene, esc)}<details id="${P}-tb-A" name="${P}-tb"><summary>${TB.act.map((x, i) => `<span class="a${i}">${esc(x)}</span>`).join('')}</summary></details>${['C', 'Z', 'K', 'V'].map(tbPart).join('')}</div>`;

/* ===== the selection ===== */
const placed = new Set();
const take = (t, i, mode, noLead) => { placed.add(t + '.' + i); return qBlock(t, i, mode, noLead); };
/* the page as written (no script): the same choices as the buttons the host draws over them (src/standard-view.js stdPick), without a press */
const inches = (z) => `${inch(z.w)} × ${inch(z.l)} in`;
const sizeCards = [['Baby Cot', 'Cots and cot beds, 10 or 12 cm deep', false], ['Junior', 'Junior and single beds, 14 or 16 cm deep', true]].map(([n, d, j]) => `<div class="bbg"><p class="bbh"><b>${n}</b> ${d}</p><div class="pk-sizes">${sizes.filter((z) => z.j === j).map((z) => `<div class="pk-c pk-sz pk-dpf"><b>${z.w} × ${z.l} cm</b><small>${inches(z)}</small></div>`).join('')}</div></div>`).join('');
const depthCards = `<div class="pk-row pk-n4">${depths.map((d) => { const w = M.depths[d]; return `<div class="pk-c pk-dp pk-dpp pk-dpf"><span class="pk-art">${sketch({ kind: 'depth', cm: d, label: d + ' cm deep, drawn to scale' }, esc)}</span><span class="pk-dh"><b>${d} cm<i>${inch(d)} in</i></b><small>${esc(w.coll)}</small></span><span class="pk-dn">${esc(w.note)}</span></div>`; }).join('')}</div>`;
const learn = (id, label, inner) => `<details class="dd-m dd-learn" id="${P}-${id}-more"><summary>${label}</summary><section><div class="dd-m__b">${inner}</div></section></details>`;
const step = (id, role, name, sub, hint, still, rest) => `<section class="dd-t dd-st dd-tg1" id="${P}-${id}"><div class="dd-sum"><h2 class="dd-t__h">${name}</h2><span class="dd-t__s">${esc(sub)}</span></div><div class="dd-t__b"><div class="dd-pick ${P}-pk" data-dd-pick="${role}"><p class="pk-hint">${hint}</p>${still}</div>${rest}</div></section>`;
const select = `<p class="dd-grp">Choose your mattress</p>` +
  step('size', 'size', 'Size', 'Baby Cot or Junior', 'Choose your size in the Size selector.', sizeCards, `<p class="dd-lead"><strong>Measure inside.</strong> Length and width of the cot or bed frame, not the outside. The mattress should fit snugly, with no gaps at the sides or ends.</p>` + learn('size', 'Learn more about size', [0, 1].map((i) => take(T_DEPTH, i, 'fold')).join(''))) +
  step('height', 'depth', 'Depth', 'Two for each collection', 'Choose your depth in the Height selector.', depthCards, `<p class="dd-lead"><strong>Check your cot.</strong> Follow its instructions on maximum mattress depth. A deeper mattress is not automatically a better one.</p>` + learn('depth', 'Learn more about the depths', [2, 3].map((i) => take(T_DEPTH, i, 'fold')).join(''))) +
  `<p class="dd-rule dd-rule--lo"><strong>${esc(C.fact.h)}.</strong> ${rich(C.fact.b)} <a href="#${qid(T_WHY, 2)}" data-dd-jump="${qid(T_WHY, 2)}">Why Medium?</a></p>`;

/* ===== the topics: every question of the television, in the television's order ===== */
const films = C.clips, filmAt = { 'Natural Latex': 'origin', 'Support & Adaptation': 'elastic', Ventilation: 'air' };
const nav = [];
let body = '', first = true;
const groups = [['The mattress', ['Why Baby & Junior?', 'Inside', 'Natural Latex'], 'tg2'], ['Support and air', ['Support & Adaptation', 'Ventilation'], 'tg2'], ['For your home', ['Sizes & Depths', 'Cover & Care', 'Safer Sleep', 'Delivery & Gift'], 'tg3']];
const seen = new Set(groups.flatMap((g) => g[1])); for (const t of topics) if (!seen.has(t.title)) throw new Error('a topic has no place in the Classic View: ' + t.title);
for (const [gname, names, tg] of groups) {
  body += `<p class="dd-grp">${esc(gname)}</p>`;
  for (const name of names) {
    const ti = tByTitle(name), tp = topics[ti], id = `${P}-${slug(tp.title)}`, sub = plain(tp.qs[0].title);
    const blocks = tp.qs.map((q, i) => i).filter((i) => !placed.has(ti + '.' + i));
    const moved = tp.qs.map((q, i) => i).filter((i) => placed.has(ti + '.' + i));
    const target = `${P}-size`;   /* where the selection shows them */
    const also = moved.length ? `<p class="dd-also">Also explained in the selection: ${moved.map((i) => `<a href="#${qid(ti, i)}" data-dd-jump="${qid(ti, i)}">${rich(tp.qs[i].title)}</a>`).join(' · ')}</p>` : '';
    if (!blocks.length) { nav.push([target, tp.title]); continue; }   /* a topic the selection already shows whole: the bar leads there */
    nav.push([id, tp.title]);
    if (first) { body += `<section class="dd-t dd-st dd-${tg}" id="${id}"><div class="dd-sum"><h2 class="dd-t__h">${esc(tp.title)}</h2><span class="dd-t__s">${esc(sub)}</span></div><div class="dd-t__b">${blocks.map((i) => qBlock(ti, i, 'open')).join('')}${also}</div></section>`; first = false; continue; }
    const det = `<details class="dd-t dd-${tg}" id="${id}"><summary><h2 class="dd-t__h">${esc(tp.title)}</h2><span class="dd-t__s">${esc(sub)}</span></summary><section><div class="dd-t__b">${blocks.map((i) => qBlock(ti, i, 'fold')).join('')}${also}</div></section></details>`;
    const fk = filmAt[name];
    if (fk && films[fk]) {
      const f = films[fk], w = id + '-w'; nav[nav.length - 1][0] = w;
      body += `<div class="${P}-tw" id="${w}"><div class="${P}-pv"><div class="${P}-pv__m"><figure class="dd-v ${P}-film"><div class="dd-v__f"><video class="dd-loop"${f.fit === 'contain' ? ' style="object-fit:contain;background:#EFEBE3"' : ''} muted="" loop="" playsinline="" preload="none" poster="${esc(src(f.poster))}" data-src="${esc(f.file)}" aria-hidden="true"></video></div></figure></div>` +
        `<div class="${P}-pv__b"><small class="${P}-pv__k">${esc(tp.title)} · Film</small><p class="${P}-pv__l"><span class="k-mode">${esc(f.cap)}</span> <strong>${esc(sub)}</strong></p><p class="${P}-pv__t">${esc(plain(tp.qs[0].lead))}</p>` +
        `<a class="${P}-go" href="#${id}" data-dd-jump="${id}">Open the “${esc(tp.title)}” section below <span aria-hidden="true">↓</span></a></div></div></div>${det}`;
    } else body += det;
  }
  if (gname === 'Support and air') {   /* A Closer Look and Is It for Me?: the television's studies and suitability page */
    const id = `${P}-closer`; nav.push([id, 'A Closer Look']);
    body += `<details class="dd-t dd-${tg}" id="${id}"><summary><h2 class="dd-t__h">A Closer Look</h2><span class="dd-t__s">The four depths, the right fit and the core, close</span></summary><section><div class="dd-t__b">` +
      C.studies.map((s, i) => s.touch ? '' : `<details class="dd-m" id="${P}-study-${i}"><summary>${rich(s.title)}</summary><section><div class="dd-m__b">${fig(s.fig, s.alt || s.title)}<div class="dd-cl">${s.items.map((x) => `<div><b>${esc(x.num)}</b><strong class="h">${rich(x.h)}</strong>${rich(x.b)}</div>`).join('')}</div></div></section></details>`).join('') +
      `</div></section></details>`;
    const fid = `${P}-fit`; nav.push([fid, 'Is It for Me?']);
    body += `<details class="dd-t dd-${tg}" id="${fid}"><summary><h2 class="dd-t__h">Is It for Me?</h2><span class="dd-t__s">Which collection is right for your child</span></summary><section><div class="dd-t__b"><div class="dd-cl n2">${C.fit.items.map((x) => `<div><strong class="h">${rich(x.h)}</strong>${rich(x.b)}</div>`).join('')}</div>` +
      `<p class="dd-also"><a href="#${P}-size" data-dd-jump="${P}-size">Choose your size</a> · <a href="${esc(M.contactUrl)}" target="_blank" rel="noopener">Contact Us</a></p></div></section></details>`;
  }
}
const endFig = C.gallery[0];
const end = `<aside class="dd-end dd-dk"><figure class="dd-end__p"><img src="${esc(src(endFig.img))}" alt="${esc(plain(endFig.alt))}" loading="lazy" decoding="async"></figure><div class="dd-end__t"><h3>A natural environment for your child.</h3><p>One 100% natural Dunlop latex core in a 100% cotton cover. From the first nights in the cot to the bed that follows.</p></div></aside>`;

/* ===== the topic bar ===== */
const buy = [['size', 'Size'], ['height', 'Depth']];
const navLinks = nav.map(([id, l]) => `<a href="#${id}" data-dd-jump="${id}">${esc(l)}</a>`).join('');
const buyLinks = buy.map(([id, l]) => `<a href="#${P}-${id}" data-dd-jump="${P}-${id}">${l}</a>`).join('');
const bar = `<nav id="${P}-bar" aria-label="Topics"><div class="${P}-bar__r"><span class="${P}-bar__k">Explore</span>${navLinks}</div><div class="${P}-bar__r ${P}-buy"><span class="${P}-bar__k">Select & Buy</span>${buyLinks}</div><a class="${P}-cmp" href="#${P}-top" data-dd-compact="">Interactive View</a><a class="${P}-up" href="#${P}-top-head" data-dd-top="">↑ Top</a></nav>`;

/* rules of Botanic's sheet that match nothing on this page, nor anything the host and the engine add at run time, are left out */
{
  const tv = fs.readFileSync(path.join(ROOT, 'dist', man.tv), 'utf8'), live = `<div id="${P}-top" class="dd-std">` + header + bar + touch + select + body + end + tv;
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
let html = paint(`${pointer}<style>${css}</style><div id="${P}-top" class="dd-std">${header}${bar}${touch}${select}${body}${end}</div>`.split('&amp; ').join('& '));
for (const id of [`${P}-top`, `${P}-top-head`, `${P}-bar`, `${P}-size`, `${P}-height`])
  if ((html.match(new RegExp(`id="${id}"`, 'g')) || []).length !== 1) throw new Error('the host needs exactly one #' + id);
const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]); const dup = ids.filter((x, i) => ids.indexOf(x) !== i); if (dup.length) throw new Error('duplicate ids: ' + dup.join(','));
for (const m of html.matchAll(/data-dd-jump="([^"]+)"/g)) if (!ids.includes(m[1])) throw new Error('a jump goes nowhere: ' + m[1]);
for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!ids.includes(m[1])) throw new Error('an anchor goes nowhere: ' + m[1]);
{ const txt = html.replace(/<style>[\s\S]*?<\/style>/, '').replace(/<[^>]+>/g, ' ') + ' ' + [...html.matchAll(/ alt="([^"]*)"/g)].map((m) => m[1]).join(' ') + fs.readFileSync(new URL('../src/standard-view.js', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''); const hit = FORBIDDEN.filter((re) => re.test(txt)); if (hit.length) throw new Error('words held by the briefs are in the description: ' + hit.join(' ')); }
const allQ = topics.reduce((n, t) => n + t.qs.length, 0), shownQ = new Set([...html.matchAll(/id="bp-q-(\d+)-(\d+)"/g)].map((m) => m[1] + '.' + m[2]));
if (shownQ.size !== allQ) throw new Error(`the description shows ${shownQ.size} of ${allQ} questions`);
fs.mkdirSync(path.join(HERE, 'dist'), { recursive: true });
const out = path.join(HERE, 'dist', `${KEY}-description.html`);
fs.writeFileSync(out, html);
fs.writeFileSync(path.join(HERE, 'dist', `${KEY}-palette.json`), JSON.stringify(Object.fromEntries(rc.map), null, 1));
const chars = [...html].length;
console.log(`${KEY}: ${path.relative(REPO, out)} · ${Buffer.byteLength(html)} bytes · ${chars} characters · sha256 ${sha(html)} · ${nav.length} topics in the bar · ${allQ} questions · ${rc.map.size} Botanic colours mapped`);
if (chars > 250000) throw new Error('over the 250,000-character limit of the upload ticket');
