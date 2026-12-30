#!/usr/bin/env node
/* Partners: the Classic View (Standard View) description. The same Standard View as the other models (ids bp-*, the shared host drives it): header, gallery,
   key facts, glance, topic bar, the selection (the host fills [data-dd-pick] and [data-dd-calc]), the topics, the closing panel. Botanic supplies the
   structure, the class names, the stylesheet and the behaviour; its colours are mapped by role onto graphite and stone. Texts and pictures come from the
   television's content (standard/data/partners.C.json, written by build-partners.mjs) and the shop's own options (fixtures/options-830495507.json).
   Usage: node partners/standard/build-standard.mjs   -> partners/standard/dist/partners-description.html */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { FORBIDDEN } from '../src/content.mjs';
import { LIVE_FN, liveCss } from '../src/live-figure.mjs';
import { DUO_FN } from '../src/duo-figure.mjs';
import { NOTE_FN } from '../src/notes.mjs';
import { TOUCH_FN, touchCss } from '../src/touch.mjs';
import { paint } from '../src/palette.mjs';
const liveFig = new Function(LIVE_FN + '; return liveFig;')(), duo = new Function(DUO_FN + '; return duo;')(); duo.ns = 's';
const notes = new Function(NOTE_FN + '; return notes;')();
const touchScene = new Function(TOUCH_FN + '; return touchScene;')();
const legend = (l) => l && l.length ? `<ol class="ntk">${l.map((n) => `<li><b>${esc(n.t)}</b>${n.s ? ' ' + esc(n.s) : ''}</li>`).join('')}</ol>` : '';
const numbered = (o) => { const c = Object.assign({}, o); if (c.call) { c.call = c.call.map((x) => Object.assign({}, x)); c.call.num = 1; } return c; };

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '..'), REPO = path.resolve(ROOT, '..');
const REF = path.join(REPO, 'botanic-dual-plush/v3/release/botanic/2-LIVE-831592302-product-description.html');
const BASE = 'https://media.divinedunlop.com/ddtv/', P = 'bp', KEY = 'partners';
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

/* ---------- the palette: Botanic's colours -> the graphite and stone palette, by role ---------- */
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
  const green = s > 0.28 && h >= 40 && h <= 150;          // Botanic olive, lime, green: no green here: graphite, stone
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
    `${T} [data-dd-pick="depth"],${T} [data-dd-pick="firmness"],${T} [data-dd-pick="finish"]{container:dpk/inline-size}${T} .pk-n2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}${T} .pk-n3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}@container dpk (max-width:519px){${T} .pk-n3,${T} .pk-n2{grid-template-columns:1fr}}@media(max-width:560px){${T} .dd-n6{grid-template-columns:repeat(2,minmax(0,1fr))!important}${T} .dd-n6>*{grid-column:auto!important}}` +
    `${T} svg.duo{display:block;width:100%;height:auto;font-family:inherit}${T} .pk-dpp .pk-art{padding:10px 8px;background:#F7F5F1}${T} .pk-dpp .pk-art svg.duo{height:104px}${T} a.pk-ask{text-decoration:none;color:inherit;display:block}` +
    `${T} .du{display:grid;gap:14px;margin:14px 0 6px;padding:18px 16px;border-radius:14px;background:#F7F5F1;border:1px solid #DAD4C9}${T} .du figure{margin:0;min-width:0;text-align:center}${T} .du figcaption{margin-top:8px;font-size:14px;color:#55514B}${T} .du figcaption b{display:block;color:#2F2E2C}` +
    `@media(min-width:640px){${T} .du.n2{grid-template-columns:1fr 1fr}${T} .du.n3{grid-template-columns:repeat(3,1fr)}}${T} .du.n1 figure{max-width:560px;margin:auto;width:100%}${T} .du .dft{display:grid;grid-template-columns:1fr 1fr;text-align:center;margin:0 auto!important;width:100%;max-width:560px;font-size:14px;color:#55514B}` +
    `${T} .dc2{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 0 16px;padding:16px;border-radius:14px;background:#F7F5F1;border:1px solid #DAD4C9}${T} .dc2 label span{display:block;font-size:14px;font-weight:600;margin-bottom:5px}${T} .dc2 input{box-sizing:border-box;width:100%;height:46px;padding:0 12px;border:1.5px solid #8C8375;border-radius:10px;background:#FFFFFF;color:#2F2E2C;font:600 18px Chillax,Arial,sans-serif}${T} .dc2 input:focus-visible{outline:2px solid #2F2E2C;outline-offset:1px}` +
    `${T} .dc2r{grid-column:1/-1}${T} .dc2r b{display:block;font-size:17px}${T} .dc2r p{margin:2px 0 0!important;font-size:15px}${T} .dc2b{margin-top:10px;padding:11px 18px;border:0;border-radius:10px;background:#2F2E2C;color:#FFFFFF;font:600 15px Chillax,Arial,sans-serif;cursor:pointer}` +
    `${T} .pk-dp.pk-dpp,${T} .pk-fm{padding:9px 9px 11px;gap:4px;align-items:stretch;text-align:left;display:flex;flex-direction:column}` +
    `${T} .pk-dpp .pk-art{display:block;padding:0;margin:0 0 4px;overflow:hidden;border-radius:8px;background:#EBE6DC}${T} .pk-dpp .pk-art img{display:block;width:100%;height:auto}` +
    `${T} .pk-dpp .pk-dh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;column-gap:8px}` +
    `${T} .pk-dpp .pk-dh b,${T} .pk-fm b{font-size:16px;line-height:1.2}${T} .pk-dpp .pk-dh b i{font-style:normal;font-weight:400;font-size:12.5px;margin-left:6px}${T} .pk-dpp .pk-dh small,${T} .pk-fm small{font-size:13px;white-space:nowrap}` +
    `${T} .pk-dpp .pk-dk,${T} .pk-fm .pk-dk{font-size:13px;line-height:1.3}${T} .pk-dpp .pk-dn{margin-top:auto;padding-top:5px;font-size:12.5px;line-height:1.3}${T} .pk-fm small{margin-top:auto;padding-top:6px}` +
    `${T} .pk-dpf{cursor:default}${T} .pk-dpf:hover{transform:none;box-shadow:none}` +
    `@container dpk (max-width:619px){${two}}@media(max-width:560px){${two}}` +
    `${T} .am-f{margin:14px 0 6px}${T} .am-f img{display:block;width:100%;height:auto;border-radius:10px;background:#F7F5F1}${T} .am-f figcaption{margin-top:6px;font-size:14px;color:#55514B}` +
    `${T} .am-f.am-c img{aspect-ratio:16/9;object-fit:cover}` +
    `${T} .am-cap{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px;font-size:13.5px;line-height:1.3;color:#2F2E2C;text-align:center}${T} .am-cap li{margin:0;padding:0}${T} .am-cap b{display:block}` +
    `${T} .am-cap.n2{grid-template-columns:1fr 1fr}${T} .am-cap.n4{grid-template-columns:repeat(4,1fr)}${T} .am-cap.n7{grid-template-columns:repeat(7,1fr);gap:3px}` +
    `@media(max-width:700px){${T} .am-cap.n7{grid-template-columns:1fr 1fr;text-align:left;gap:4px 14px}${T} .am-cap.n7 b{display:inline}${T} .am-cap.n4{font-size:12.5px}}` +
    `${T} .ntb{position:relative;overflow:hidden;border-radius:12px}${T} .am-n .ntb img{aspect-ratio:524/232;object-fit:cover;border-radius:0}${T} .ntl{position:absolute;inset:0;width:100%;height:100%;display:none}${T} .ntn{position:absolute;transform:translate(-50%,-50%);width:26px;height:26px;border-radius:50%;background:#8C8375;color:#FFFFFF!important;border:2px solid #FFFFFF;display:flex;align-items:center;justify-content:center;font-size:13px;line-height:1;box-sizing:border-box}` +
    `${T} .ntk{list-style:none;counter-reset:n;margin:10px 0 0!important;padding:0!important;display:flex;flex-wrap:wrap;gap:6px 18px;font-size:14px;line-height:1.35;color:#55514B;text-align:left}${T} .ntk li{counter-increment:n;margin:0;padding:0 0 0 27px;position:relative}${T} .ntk li::before{content:counter(n);position:absolute;left:0;top:0;width:20px;height:20px;border-radius:50%;background:#8C8375;color:#FFFFFF;font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center}${T} .ntk b{color:#2F2E2C}` +
    `@media(max-width:700px){${T} #${P}-bar{position:static!important}}` +   /* a phone: the topic bar would cover a third of the screen, and the bed under the finger */
    touchCss(`${T} .tbs`, (p) => [`${T} .tbs:has(#${P}-tb-${p}[open])`]) +
    `${T} #${P}-tb-A[open] .t0,${T} #${P}-tb-A:not([open]) .t1{display:none}${T} #${P}-tb-A>summary{background:#EBE6DC;justify-content:center}${T} #${P}-tb-A[open]>summary{background:#EBE6DC;color:#2F2E2C!important}` +
    `${T} .tbs{position:relative;container-type:inline-size;margin:14px 0 20px;border-radius:16px;background:#D6D0C6;overflow:hidden;color:#2F2E2C}${T} .tbs>p{margin:0!important;padding:0 18px 14px;font-size:13px;line-height:1.35;color:#55514B!important;text-align:center}${T} .tbs details{border-top:1px solid #DAD4C9;background:#FFFFFF}` +
    `${T} .tbs summary{list-style:none;cursor:pointer;padding:15px 18px;font-size:17px;font-weight:600;color:#2F2E2C!important;display:flex;justify-content:space-between;gap:12px}${T} .tbs summary::-webkit-details-marker{display:none}${T} .tbs summary::before{display:none}${T} .tbs summary{position:static!important}${T} details>summary::after{background-image:none!important}${T} .tbs summary::after{margin:0!important;transform:none!important}${T} #${P}-tb-A>summary::after{content:none!important}${T} .dd-lbx>summary::after{content:none!important}${T} .tbs summary i{font-style:normal;color:#8C8375}${T} .tbs details[open] summary{background:#8C8375;color:#FFFFFF!important}${T} .tbs details[open] summary i{color:#FFFFFF}` +
    `${T} .tbs details>div{padding:14px 18px 18px}${T} .tbs details h4{margin:0 0 6px!important;font-size:19px;color:#2F2E2C!important}${T} .tbs details :is(p,li,strong){color:#2F2E2C!important}${T} .tbs details ul{margin:10px 0 0;padding:0 0 0 18px}${T} .tbs details li{margin:5px 0}${T} .tbs .tx{font-size:50px}@media(max-width:560px){${T} .tbs .tx{font-size:66px}}` +
    [['L', 5, 35.5, 43, 19], ['R', 48.5, 35.5, 43, 19], ['T', 8, 24, 81, 20], ['J', 45.6, 43.8, 5, 10]].map(([k, x, y, w, h]) => `${T} #${P}-tb-${k}>summary::after{content:"";position:absolute;z-index:${k === 'J' ? 4 : k === 'T' ? 3 : 2};left:${x}cqw;top:${y}cqw;width:${w}cqw;height:${h}cqw}`).join('') +
    ['L', 'R', 'J'].map((k) => `${T} .tbs:has(#${P}-tb-${k}[open]) #${P}-tb-T>summary::after{top:13.7cqw}`).join('') +
    liveCss(`${T} .lvf`, 'px') +
    `${T} .lvf{display:flex;flex-direction:column;gap:12px;margin:14px 0 6px;padding:14px;border-radius:14px;background:#F7F5F1;border:1px solid #DAD4C9}` +
    `${T} .lvf .lft thead th,${T} .lvf .lfc li.on,${T} .lvf .lfc li.on :is(b,strong,small){color:#FFFFFF!important}` +
    `${T} .lvf .lfc li{padding:14px}${T} .lvf .lfc.im img{height:120px;flex:none}${T} .lvf .lfc.im li{padding:0 0 10px}${T} .lvf .lft{table-layout:auto}${T} .lvf .lft th,${T} .lvf .lft td{padding:9px 11px}` +
    `@media(max-width:560px){${T} .lvf{padding:10px}${T} .lvf .lfc{grid-auto-flow:row;grid-template-columns:1fr 1fr}${T} .lvf .lfc.n3{grid-template-columns:1fr}${T} .lvf .lfb li{grid-template-columns:minmax(0,1fr) auto;gap:4px 10px}${T} .lvf .lfb .tr{grid-column:1/-1;grid-row:2}${T} .lvf .lft{font-size:13px}${T} .lvf .lft th,${T} .lvf .lft td{padding:8px 7px}}` +
    `${T} .dd-dk .dd-title__b .dd-title__cm,${T} .dd-dk .dd-title__b span.dd-title__cm{color:#DAD4C9!important}` +
    `${T} .dd-cl{display:grid;gap:10px;margin:10px 0 0}${T} .dd-cl>div{background:#F7F5F1;border:1px solid #DAD4C9;border-radius:10px;padding:12px 14px}` +
    `${T} .dd-cl b{display:block;color:#55514B;font-size:13px}${T} .dd-cl strong.h{display:block;margin:2px 0 4px;color:#2F2E2C}` +
    `@media(min-width:760px){${T} .dd-cl{grid-template-columns:repeat(3,1fr)}${T} .dd-cl.n2{grid-template-columns:repeat(2,1fr)}}` +
    `${T} .dd-rule--lo{background:var(--paper);border:1px solid var(--line);border-left:4px solid #8C8375;border-radius:12px;padding:10px 14px;font-size:15px;font-weight:500;color:var(--ink)}${T} .dd-rule--lo a{text-decoration:underline}` +
    `html:not(.ddtv-classic) ${T} .${P}-cmp{display:none}`;
}

/* ---------- pictures: labels of a drawing become words under it (readable on a phone) ---------- */
function fig(f, cap) {
  if (!f) return '';
  if (f.duos) return `<div class="du n${f.duos.length}" role="group" aria-label="${esc(plain(cap))}">${f.duos.map((d) => `<figure>${duo(numbered(d.o), esc)}${legend(d.o.call)}${d.t ? `<figcaption><b>${esc(d.t)}</b>${d.s ? esc(d.s) : ''}</figcaption>` : ''}</figure>`).join('')}${f.foot ? `<p class="dft">${f.foot.map((x) => `<span>${esc(x)}</span>`).join('')}</p>` : ''}</div>`;
  if (f.live) return `<div class="lvf" role="group" aria-label="${esc(plain(cap))}">${liveFig(Object.assign({}, f, f.live === 'cards' ? { cards: f.cards.map((c) => (c.img ? Object.assign({}, c, { img: src(c.img) }) : c)) } : {}), esc)}</div>`;
  if (!f.src) return '';
  if (f.notes) return `<figure class="am-f am-n"><div class="ntb"><img src="${esc(src(f.src))}" alt="${esc(plain(cap))}" loading="lazy" decoding="async" style="object-position:${f.pos || '50% 50%'}">${notes(f, esc, 1)}</div>${legend(f.notes)}</figure>`;
  return `<figure class="am-f am-c"><img src="${esc(src(f.src))}" alt="${esc(plain(cap))}" loading="lazy" decoding="async"${f.pos ? ` style="object-position:${f.pos}"` : ''}></figure>`;
}

/* ---------- the shop's own sizes (the fallback list while the page loads; the live cards come from the engine) ---------- */
const FAMS = [['Single', 0, 100], ['Small Double', 101, 129], ['Double', 130, 149], ['King', 150, 179], ['Super King', 180, 199], ['Emperor', 200, 9999]];
const sizeOpt = NATIVE.options.find((x) => /^\s*sizes?/i.test(x.name)), depthOpt = NATIVE.options.find((x) => /depth/i.test(x.name)), firmOpt = NATIVE.options.find((x) => /firmness/i.test(x.name)), coverOpt = NATIVE.options.find((x) => /^\s*covers?\s*$/i.test(x.name)), finOpt = NATIVE.options.find((x) => /cover\s*finish/i.test(x.name));
const sizes = sizeOpt.choices.map((c) => { const m = /(\d{2,3})\s*[x×]\s*(\d{2,3})/.exec(c.text); if (!m) return null; return { w: +m[1], l: +m[2], name: c.text.slice(0, m.index).replace(/[\s–-]+$/, '').trim() }; }).filter(Boolean);
const depths = depthOpt.choices.map((c) => { const m = /(\d{2})\s*cm/i.exec(c.text); return m ? +m[1] : null; }).filter(Boolean);
if (depths.join() !== '21,25') throw new Error('the shop\'s depths are not 21 / 25 cm: ' + depths.join());
if (coverOpt.choices.length !== 4 || finOpt.choices.length !== 3) throw new Error('the shop does not list four covers and three finishes');
for (const b of C.model.firmness.bands) if (!firmOpt.choices.some((c) => c.text.toLowerCase().startsWith(b.key.toLowerCase()))) throw new Error('the shop does not offer ' + b.key);

const topics = C.topics, M = C.model;
const tByTitle = (t) => { const i = topics.findIndex((x) => x.title === t); if (i < 0) throw new Error('no topic ' + t); return i; };
const T_FIRM = tByTitle('Firmness for Two'), T_DEPTH = tByTitle('Sizes & Depths'), T_COV = tByTitle('Covers & Care'), T_FIN = tByTitle('Construction & Finish');
const qid = (t, q) => `${P}-q-${t}-${q}`;
const NOFIG = new Set([T_DEPTH + '.1', T_COV + '.0', T_FIRM + '.1', T_FIN + '.2']);   /* the selection above already shows this picture */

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

/* ===== the stylesheet: Botanic Original's own, in the graphite and stone palette ===== */
const ref = fs.readFileSync(REF, 'utf8');
let css = [...ref.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
const heroImg = src(C.gallery[4].img);   /* the couple */
css = css.replace(/url\('https:\/\/media\.divinedunlop\.com\/ddtv\/botanic-film-poster-[0-9a-f]+\.webp'\)/g, `url('${heroImg}')`);
const rc = recolour(css);
css = (rc.css + extraCss()).replace(/;\s+/g, ';').replace(/\s*\{\s*/g, '{').replace(/\s*\}\s*/g, '}').replace(/:\s+/g, ':').replace(/;\}/g, '}').replace(/\n+/g, '');
if (/botanic/i.test(css)) throw new Error('a Botanic reference is left in the stylesheet');

/* ===== header ===== */
const galHint = (/<span class="dd-gal__hint"[\s\S]*?<\/strong>\s*<\/span>/.exec(ref) || [''])[0];
const slides = C.gallery.map((x, i) => `<div class="dd-gal__s${i === 0 ? ' dd-cover' : ''}"><details class="dd-lbx"><summary aria-label="Enlarge: ${esc(plain(x.alt || x.title))}"><img src="${esc(src(x.img))}" alt="${esc(plain(x.alt || x.title))}" loading="lazy" decoding="async" draggable="false">${i === 0 ? galHint : ''}<span class="dd-lbx__x" aria-hidden="true">Close ×</span></summary><section></section></details></div>`).join('');
const gallery = `<figure class="dd-ph dd-gal" aria-roledescription="carousel" aria-label="Pictures of the Partners mattress"><div class="dd-gal__v">${slides}</div><div class="dd-gal__d" aria-hidden="true">${C.gallery.map((x, i) => `<span class="dd-gal__dot${i ? '' : ' on'}"></span>`).join('')}</div></figure>`;
const title = `<span class="dd-title__b"><span class="dd-bo">Partners</span><span class="dd-title__cm">custom made</span></span> Two Natural Latex Mattresses, One Shared Topper`;
const key6 = ['Two Firmnesses, Side by Side', 'One Shared 5 cm Topper', 'Natural Dunlop Latex', 'Total Depth 21 or 25 cm', 'Custom Made to Order', 'Two Latex Pillows Included'];
const COV = C.fabrics;
const glance = [['Inside', 'Two mattresses, one topper<small>Natural Dunlop latex, nothing glued</small>'], ['Firmness', 'Medium · Firm · Extra Firm<small>49–83, 84–114, 115 kg and over, for each person</small>'],
  ['Total Depth', '21 or 25 cm<small>Two 16 or 20 cm mattresses and a 5 cm topper</small>'], ['Cover Options', COV.map(esc).join(' · ')],
  ['Cover Finish', C.model.finishes.map((f) => f.short).join(' · ') + '<small>How the covers are arranged</small>'], ['Included', 'Two Classic latex pillows<small>Made for you, other sizes on request</small>']];
const hero = `<div class="${P}-hf"><figure class="dd-v dd-film ${P}-hv"><div class="dd-v__f"><img src="${esc(heroImg)}" alt="${esc(C.gallery[4].alt)}" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;object-position:50% 40%"></div><figcaption>Two bodies. One shared sleep.</figcaption></figure></div>`;
const header = `<header class="dd-hd" id="${P}-top-head"><div class="dd-hd__t dd-dk"><p class="dd-eyebrow">Two Bodies. One Shared Sleep.</p><h2 class="dd-title">${title}</h2>` +
  `<p class="dd-intro">Two people rarely need the same firmness. So we make two mattresses, each chosen for one of you, and lay one topper across both.</p></div>${gallery}${hero}` +
  `<ul class="dd-key dd-n6">${key6.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>` +
  `<p class="dd-rule dd-rule--lo"><strong>Partners or Dual Plush?</strong> In Partners two firmnesses lie side by side. In Dual Plush they lie one above the other. <a href="#${P}-study-5" data-dd-jump="${P}-study-5">Compare them</a></p>` +
  `<p class="dd-how">Choose your firmness, size, depth, cover and finish in the selector, then add the mattress to your bag.</p>` +
  `<h3 class="dd-glance__t" id="${P}-glance">Your Configuration at a Glance</h3><dl class="dd-glance dd-n6">${glance.map(([k, v]) => `<div class="dd-dk"><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl></header>`;

/* ===== Touch the Bed: the parts open as details, their lights follow in the stylesheet (no script: it works on a phone) ===== */
const TB = C.touch, tbPart = (k, extra) => `<details id="${P}-tb-${k}" name="${P}-tb"><summary><span>${esc(TB.parts[k].n)}${extra ? ': ' + esc(extra) : ''}</span><i aria-hidden="true">+</i></summary><div><h4>${esc(TB.parts[k].h)}</h4><p>${rich(TB.parts[k].b)}</p>${TB.parts[k].pts ? `<ul>${TB.parts[k].pts.map((x) => `<li>${rich(x)}</li>`).join('')}</ul>` : ''}${k === 'L' ? `<p>${rich(TB.grades[0])}</p>` : k === 'R' ? `<p>${rich(TB.grades[1])}</p>` : ''}</div></details>`;
const touch = `<p class="dd-grp">${esc(TB.title)}</p><p class="dd-lead">${esc(C.studies[0].sub)}</p><div class="tbs">${touchScene({ base: src(TB.base), top: src(TB.top), alt: TB.alt, parts: TB.parts, him: TB.him, her: TB.her }, [0, 1], esc, ['Medium', 'Firm'])}<details id="${P}-tb-A" name="${P}-tb"><summary><span class="t0">${esc(TB.apart)}</span><span class="t1">${esc(TB.together)}</span></summary></details><p>${esc(TB.note)}</p>${tbPart('L', 'Medium')}${tbPart('T')}${tbPart('J')}${tbPart('R', 'Firm')}</div>`;

/* ===== the selection ===== */
const placed = new Set();
const take = (t, i, mode, noLead) => { placed.add(t + '.' + i); return qBlock(t, i, mode, noLead); };
const famCards = `<div class="dd-g dd-n2">` + FAMS.map(([n, lo, hi]) => { const ss = sizes.filter((s) => s.w >= lo && s.w <= hi); return ss.length ? `<div class="dd-c"><p class="k-n">${n}</p><p class="k-d">${ss.map((s) => `${esc(s.name)} · ${s.w} × ${s.l} cm`).join('<br>')}</p></div>` : ''; }).join('') + '</div>';
/* the page as written (no script): the same cards as the buttons the host draws over them (src/standard-view.js stdPick), without a press */
const sec = (o) => `<span class="pk-art">${duo(Object.assign({ mode: 'section', body: 0, a: { g: 0 }, b: { g: 1 } }, o), esc)}</span>`;
const depthCards = `<div class="pk-row pk-n2">${depths.map((d) => { const w = M.depths[d]; return `<div class="pk-c pk-dp pk-dpp pk-dpf">${sec({ core: w.core, dims: 1, label: w.line })}<span class="pk-dh"><b>${esc(w.name)}<i>${inch(d)} in</i></b></span><span class="pk-dk">${esc(w.line)}</span><span class="pk-dn">${esc(w.note)}</span></div>`; }).join('')}</div>`;
const firmCards = `<div class="pk-row pk-n3">${M.firmness.bands.map((b) => `<div class="pk-c pk-fm pk-dpp pk-dpf">${sec({ a: { g: b.g[0] }, b: { g: b.g[1] }, label: b.title })}<b>${esc(b.title)}</b><span class="pk-dk">${esc(b.show)}</span></div>`).join('')}</div>`;
const finCards = `<div class="pk-row pk-n3">${M.finishes.map((f, i) => `<div class="pk-c pk-dp pk-dpp pk-dpf">${sec({ finish: i, lift: i === 2 ? 0 : 12, label: f.name })}<span class="pk-dh"><b>${esc(f.short)}</b>${f.rec ? '<small>Recommended</small>' : ''}</span><span class="pk-dn">${esc(f.line)}</span></div>`).join('')}</div>`;
/* the fabrics are shown once, as the cards to choose from (the owner, 25 Dec 2026); under them only what they do not say: what the cover adds to the height */
const covLine = ['Cotton feels airy and neutral, all year round.', 'Two seasonal sides: airy cotton, warmer wool.', 'With cotton and viscose. It stretches gently.', 'A softer touch, with silver ions.'];
const covFigs = `<div class="dd-g dd-cov dd-n4">${COV.map((c, i) => `<figure class="dd-cv"><img src="${esc(src(C.coverTex[i]))}" alt="${esc(c)} cover fabric" loading="lazy" decoding="async"><figcaption><strong>${esc(c)}</strong> ${covLine[i]}</figcaption></figure>`).join('')}</div>`;   /* inside the choice: the host draws its cards over it; a phone has no cards and shows it */
const sp = C.stepPages.depth;
const learn = (id, label, inner) => `<details class="dd-m dd-learn" id="${P}-${id}-more"><summary>${label}</summary><section><div class="dd-m__b">${inner}</div></section></details>`;
const step = (id, role, name, sub, hint, still, rest) => `<section class="dd-t dd-st dd-tg1" id="${P}-${id}"><div class="dd-sum"><h2 class="dd-t__h">${name}</h2><span class="dd-t__s">${esc(sub)}</span></div><div class="dd-t__b"><div class="dd-pick ${P}-pk" data-dd-pick="${role}"><p class="pk-hint">${hint}</p>${still}</div>${rest}</div></section>`;
const pages = C.stepPages;
const select = `<p class="dd-grp">Choose your mattress</p>` +
  step('firmness', 'firmness', 'Firmness', 'One for each of you', 'Choose your pair in the FIRMNESS selector.', firmCards, `<p class="dd-lead"><strong>You both match one firmness, or one of you is under 49 kg?</strong> Ask us before you order. A single mattress may suit you better. <a href="${esc(M.contactUrl)}" target="_blank" rel="noopener">Contact Us</a></p>` + learn('firmness', 'Learn more about firmness for two', [0, 1, 2, 3].map((i) => take(T_FIRM, i, 'fold')).join(''))).replace('<div class="dd-pick', '<div data-dd-calc=""></div><div class="dd-pick') +
  step('size', 'size', 'Size', 'Each of you has half the width', 'Choose your size in the SIZES selector.', famCards, learn('size', 'Learn more about size', [0, 2].map((i) => take(T_DEPTH, i, 'fold')).join(''))) +
  step('height', 'depth', 'Depth', sp.head, 'Choose your depth in the DEPTH selector.', depthCards, `<p class="dd-lead">${rich(sp.text)}</p>` + learn('depth', 'Learn more about the depths', take(T_DEPTH, 1, 'fold'))) +
  step('covers', 'cover', 'Cover', 'Choose your cover fabric', 'Choose your cover in the COVER selector.', covFigs, learn('covers', 'Learn more about the covers', [0, 1, 2].map((i) => take(T_COV, i, 'fold')).join(''))) +
  step('finish', 'finish', 'Finish', pages.finish.head, 'Choose your finish in the COVER FINISH selector.', finCards, `<p class="dd-lead">${rich(pages.finish.text)}</p>` + learn('finish', 'Learn more about the finishes', take(T_FIN, 2, 'fold')));

/* ===== the topics: every question of the television, in the television's order ===== */
const films = C.clips, filmAt = { 'Natural Latex': 'origin', 'Comfort & Adaptation': 'elastic', '7-Zone System': 'zones', Ventilation: 'air', 'Quality & Order': 'durability' };
const nav = [];
let body = '', first = true;
const groups = [['Two of you', ['Why Partners?', 'Firmness for Two', 'Body Proportions', 'Shared Topper'], 'tg2'], ['Support and comfort', ['Comfort & Adaptation', '7-Zone System', 'Ventilation', 'Natural Latex'], 'tg2'], ['Made for you', ['Construction & Finish', 'Sizes & Depths', 'Covers & Care', 'Quality & Order'], 'tg3']];
const seen = new Set(groups.flatMap((g) => g[1])); for (const t of topics) if (!seen.has(t.title)) throw new Error('a topic has no place in the Classic View: ' + t.title);
for (const [gname, names, tg] of groups) {
  body += `<p class="dd-grp">${esc(gname)}</p>`;
  for (const name of names) {
    const ti = tByTitle(name), tp = topics[ti], id = `${P}-${slug(tp.title)}`, sub = plain(tp.qs[0].title);
    const blocks = tp.qs.map((q, i) => i).filter((i) => !placed.has(ti + '.' + i));
    const moved = tp.qs.map((q, i) => i).filter((i) => placed.has(ti + '.' + i));
    const target = ti === T_DEPTH ? `${P}-size` : ti === T_COV ? `${P}-covers` : `${P}-firmness`;   /* where the selection shows them */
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
  if (gname === 'Support and comfort') {   /* A Closer Look and Is It for Me?: the television's studies and suitability page */
    const id = `${P}-closer`; nav.push([id, 'A Closer Look']);
    body += `<details class="dd-t dd-${tg}" id="${id}"><summary><h2 class="dd-t__h">A Closer Look</h2><span class="dd-t__s">The bed, the topper, the depths and the finishes, drawn to scale</span></summary><section><div class="dd-t__b">` +
      C.studies.map((s, i) => s.touch ? '' : `<details class="dd-m" id="${P}-study-${i}"><summary>${rich(s.title)}</summary><section><div class="dd-m__b">${fig(s.fig, s.alt || s.title)}<div class="dd-cl">${s.items.map((x) => `<div><b>${esc(x.num)}</b><strong class="h">${rich(x.h)}</strong>${rich(x.b)}</div>`).join('')}</div></div></section></details>`).join('') +
      `</div></section></details>`;
    const fid = `${P}-fit`; nav.push([fid, 'Is It for Me?']);
    const more = (x) => (x.more ? '<br>' + x.more.map((m) => `<a href="${esc(m.to.url)}" target="_blank" rel="noopener">${esc(m.text)}</a>`).join(' · ') : '');
    body += `<details class="dd-t dd-${tg}" id="${fid}"><summary><h2 class="dd-t__h">Is It for Me?</h2><span class="dd-t__s">When two mattresses are right, and when one is better</span></summary><section><div class="dd-t__b"><div class="dd-cl n2">${C.fit.items.map((x) => `<div><strong class="h">${rich(x.h)}</strong>${rich(x.b)}${more(x)}</div>`).join('')}</div>` +
      `<p class="dd-also"><a href="#${P}-firmness" data-dd-jump="${P}-firmness">Choose your firmness</a> · <a href="${esc(M.contactUrl)}" target="_blank" rel="noopener">Contact Us</a></p></div></section></details>`;
  }
}
const endFig = C.gallery[0];
const end = `<aside class="dd-end dd-dk"><figure class="dd-end__p"><img src="${esc(src(endFig.img))}" alt="${esc(plain(endFig.alt))}" loading="lazy" decoding="async"></figure><div class="dd-end__t"><h3>Two bodies. One shared sleep.</h3><p>Two 100% natural latex mattresses and one topper, made by the Dunlop process to the pair, size, depth, cover and finish you confirm.</p></div></aside>`;

/* ===== the topic bar ===== */
const buy = [['firmness', 'Firmness'], ['size', 'Size'], ['height', 'Depth'], ['covers', 'Cover'], ['finish', 'Finish']];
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
/* A drawing's coordinates to whole units: the page has a limit of characters, and half a unit cannot be seen. */
html = html.replace(/<svg class="duo[\s\S]*?<\/svg>/g, (svg) => svg.replace(/ (d|x|y|cx|cy|rx|ry|r|width|height)="([^"]*)"/g, (m, a, v) => ` ${a}="${v.replace(/\d+\.\d(?!\d)/g, (n) => Math.round(+n))}"`));
/* The sleeper, the pillow and its base line are the same in every drawing: written once, used where they stand. */
{ const one = {}; html = html.replace(/<path class="(sl-[a-z])" d="([^"]+)"([^>]*)\/>/g, (m, cls, d, rest) => { if (one[cls] && one[cls] !== d) throw new Error('two shapes for ' + cls); one[cls] = d; return `<use href="#${P}-${cls}"${rest}/>`; });
  html = html.replace(/<div id="[^"]+-top" class="dd-std">/, (m) => m + `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(one).map(([cls, d]) => `<path id="${P}-${cls}" d="${d}"/>`).join('')}</defs></svg>`); }
/* The two figures are written once and used where they stand. The shop's own styles remove every `transform` inside a description, so each use sits in a small window of its own with its size and place. */
{ const defs = []; html = html.replace(/<path transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)(?: ([-\d.]+))?\)" d="([MQZ\d\s.,-]{2000,})" fill="([^"]+)"(?: fill-rule="evenodd")?\/>/g, (m, tx, ty, sx, sy, d, f) => {
    let k = defs.findIndex((x) => x.d === d); if (k < 0) { const v = d.match(/-?\d*\.?\d+/g).map(Number), X = v.filter((_, i) => !(i % 2)), Y = v.filter((_, i) => i % 2), x = Math.min(...X), y = Math.min(...Y); k = defs.push({ d, x, y, w: Math.max(...X) - x, h: Math.max(...Y) - y }) - 1; }
    const q = defs[k], ax = +sx, ay = +(sy || sx), W = (ax * q.w).toFixed(1), H = (ay * q.h).toFixed(1);
    return `<svg x="${(+tx + ax * q.x).toFixed(1)}" y="${(+ty + ay * q.y).toFixed(1)}" width="${W}" height="${H}" viewBox="${q.x} ${q.y} ${q.w} ${q.h}" preserveAspectRatio="none" style="width:${W}px;height:${H}px"><use href="#${P}-sil${k}" fill="${f}"/></svg>`;
  });
  html = html.replace(/<div id="[^"]+-top" class="dd-std">/, (m) => m + `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs.map((q, k) => `<path id="${P}-sil${k}" fill-rule="evenodd" d="${q.d}"/>`).join('')}</defs></svg>`); }
if (/<(?:path|use|g|rect|text)[^>]* transform="/.test(html)) throw new Error('a transform is left in the description: the shop would remove it');
for (const id of [`${P}-top`, `${P}-top-head`, `${P}-bar`, `${P}-size`, `${P}-height`, `${P}-firmness`, `${P}-covers`, `${P}-finish`])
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
