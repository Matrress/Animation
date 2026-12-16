#!/usr/bin/env node
/* Bio Comfort family: the Classic View (Standard View) descriptions, 16 Dec 2026.
   The owner's "Bio Comfort Family Standard View" instruction: one-to-one structural and functional parity with the approved Botanic
   Standard View, Bio's own palette and content.
     Bio Comfort             <- Botanic Original Standard View  (release/botanic/2-LIVE-831592302, ids bp-*)
     Bio Comfort Dual Plush  <- Botanic Dual Plush Standard View (release/botanic-dual-plush/2-LIVE-775209252, ids bdp-*)
   Botanic supplies the structure, the class names, the stylesheet and the behaviour (the shared host fills [data-dd-pick] and
   [data-dd-calc] from the Bio engine and drives the guided selection). The stylesheet's Botanic colours are mapped onto the approved
   Bio tokens (bio-comfort/src/engine.css); no new colour is invented. Every text, picture and film comes from the Bio content book
   (standard/data/<model>.C.json, written by build-bio.mjs), the shop's own options (standard/data/<model>.options.json, read from Ecwid)
   and, so that nothing of the earlier page is lost, the previous Bio description (kept as a collapsed written guide at the end).
   Usage: node standard/build-standard.mjs <previous-description-dir>   -> standard/dist/<model>-description.html */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const REL = path.resolve(ROOT, '../botanic-dual-plush/v3/release');
const PREV = process.argv[2] || path.join(HERE, 'previous');
const BASE = 'https://media.divinedunlop.com/ddtv/';
const FILMS = 'https://media.divinedunlop.com/videos/';
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = (s) => esc(s).replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>').replace(/\*/g, '');
const plain = (s) => String(s || '').replace(/\*\*/g, '').replace(/\*/g, '');
const src = (s) => String(s || '').replace('__BASE__', BASE);
const slug = (s) => plain(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const inch = (cm) => (cm / 2.54).toFixed(1);
const st = (kg) => (kg * 2.2046226218 / 14).toFixed(1);
const BIO = '<span class="dd-bo">Bio Comfort</span>';

const MODELS = {
  'bio-comfort': { product: 644897086, skin: 'bo', P: 'bp', ref: 'botanic/2-LIVE-831592302-product-description.html', full: 'Bio Comfort' },
  'bio-comfort-dual-plush': { product: 775209253, skin: 'dp', P: 'bdp', ref: 'botanic-dual-plush/2-LIVE-775209252-product-description.html', full: 'Bio Comfort Dual Plush' },
};

/* ---------- the palette: Botanic's colours -> the approved Bio tokens (engine.css), by role ---------- */
const BIO_DARK = ['#154963', '#154963', '#154963', '#154963', '#154963', '#26445B', '#3D5A70', '#5C7A91'];
const BIO_ACC = ['#154963', '#004F72', '#004F72', '#006591', '#006591', '#156399', '#1A5A86'];
const BIO_LINE = ['#83B8DC', '#9CC7E2', '#C9DFEE', '#D8E9F4'];
const BIO_LIGHT = ['#E6F1FB', '#EEF5FC', '#F1F8FD', '#F4F9FC', '#F6FBFE', '#FFFFFF'];
function rgbOf(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
function hsl([r, g, b]) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let s = 0, h = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s, l]; }
const L = (h) => hsl(rgbOf(h))[2];
const near = (set, l) => set.reduce((a, b) => (Math.abs(L(b) - l) < Math.abs(L(a) - l) ? b : a));
function bioColour(hex) {
  if (['#A9C23A', '#CACA4A'].includes(hex.toUpperCase())) return '#00FFFD';   // Botanic's light olive on its dark cards: the owner's cyan lettering on the Bio teal cards (16 Dec)
  const [r, g, b] = rgbOf(hex), [h, s, l] = hsl([r, g, b]);
  if (l >= 0.995) return '#FFFFFF'; if (l <= 0.01) return '#000000';
  const green = s > 0.28 && h >= 40 && h <= 150;          // Botanic olive, lime, green: Bio's blue accents
  if (green) return l < 0.62 ? near(BIO_ACC, l) : l < 0.86 ? near(BIO_LINE, l) : near(BIO_LIGHT, l);
  if (l < 0.5) return near(BIO_DARK, l);                  // coffee, slate, deep, olive-grey text: Bio's graphite-blue
  if (l < 0.9) return near(BIO_LINE, l);                  // latte, line: Bio's lines
  return near(BIO_LIGHT, l);                              // vanilla, paper, parchment: Bio's light backgrounds
}
function recolour(css) {
  const map = new Map();
  const hex = (m) => { const k = m.toUpperCase(); if (!map.has(k)) map.set(k, bioColour(k)); return map.get(k); };
  css = css.replace(/%23([0-9A-Fa-f]{6})\b/g, (m, x) => '%23' + hex('#' + x).slice(1));
  css = css.replace(/#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b(?![0-9A-Fa-f-])/g, (m) => hex(m));
  css = css.replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(,\s*[\d.]+\s*)?\)/g, (m, r, g, b, a) => {
    const t = rgbOf(hex('#' + [r, g, b].map((v) => (+v).toString(16).padStart(2, '0')).join(''))); return (a ? 'rgba(' : 'rgb(') + t.join(',') + (a || '') + ')'; });
  return { css, map };
}

/* the supplement: only what Botanic's sheet has no rule for (Bio's labelled illustrations, the closer looks, the written guide) */
function extraCss(P) {
  const T = `#${P}-top.dd-std`;
  return `${T} .dd-dk .dd-title__b .dd-title__cm,${T} .dd-dk .dd-title__b span.dd-title__cm{color:#00FFFD!important}${T} .dd-fx{margin:14px 0 6px}${T} .dd-fx__c{position:relative;container-type:inline-size;width:100%;background:#FFFFFF;border:1px solid #D8E9F4;border-radius:10px;overflow:hidden}` +
    `${T} .dd-fx__c img{position:absolute;display:block;max-width:none;height:auto}${T} .dd-fx__l{position:absolute;white-space:nowrap;line-height:1.2;color:#154963;font-weight:500}` +
    `${T} .dd-fx__l.b,${T} .dd-fx__l strong{font-weight:600}${T} .dd-fx figcaption{margin-top:6px;font-size:13px;color:#3D5A70}` +
    `${T} .dd-cl{display:grid;gap:10px;margin:10px 0 0}${T} .dd-cl>div{background:#F6FBFE;border:1px solid #D8E9F4;border-radius:10px;padding:12px 14px}` +
    `${T} .dd-cl b{display:block;color:#006591;font-size:12px;letter-spacing:.04em;text-transform:uppercase}${T} .dd-cl strong.h{display:block;margin:2px 0 4px;color:#154963}` +
    `@media(min-width:760px){${T} .dd-cl{grid-template-columns:repeat(3,1fr)}}` +
    `${T} .dd-wg h3{margin:18px 0 6px}${T} .dd-wg h4{margin:14px 0 4px}${T} .dd-wg img{max-width:100%;height:auto;border-radius:10px}${T} .dd-wg table{border-collapse:collapse;width:100%}${T} .dd-wg td,${T} .dd-wg th{border:1px solid #D8E9F4;padding:6px 8px;text-align:left}` +
    `${T} .pk-for{display:inline-block;margin:0 0 6px;padding:2px 8px;border-radius:6px;background:#006591;color:#FFFFFF;font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase}` +
    `${T} .dd-rule--lo{background:var(--paper);border:1px solid var(--line);border-left:4px solid var(--ol);border-radius:12px;padding:10px 14px;font-size:15px;font-weight:500;color:var(--ink)}${T} .dd-rule--lo a{color:var(--ol2)!important;text-decoration:underline}${T} .pk-c.pk-rec{box-shadow:0 0 0 2px #006591}${T} .pk-xf{text-decoration:none}html:not(.ddtv-classic) ${T} .${P}-cmp{display:none}`;
}

/* ---------- pictures ---------- */
function fig(f, cap, cls) {   // a Bio illustration with its labels, scaled as one piece (the television's figure, in percent)
  if (!f || !f.src) return '';
  const pc = (v, t) => +(100 * v / t).toFixed(2) + '%';
  let h = `<figure class="dd-fx${cls ? ' ' + cls : ''}"><div class="dd-fx__c" style="aspect-ratio:${f.w}/${f.h}">` +
    `<img src="${esc(src(f.src))}" alt="${esc(plain(f.alt || cap))}" loading="lazy" style="left:${pc(f.img.x, f.w)};top:${pc(f.img.y, f.h)};width:${pc(f.img.w, f.w)}">`;
  for (const l of f.labels || []) h += `<span class="dd-fx__l${l.bold ? ' b' : ''}" style="left:${pc(l.x, f.w)};top:${pc(l.y, f.h)};font-size:${+(100 * l.size / f.w).toFixed(2)}cqw">${rich(l.text)}</span>`;
  return h + '</div>' + (cap ? `<figcaption>${esc(plain(cap))}</figcaption>` : '') + '</figure>';
}
const qFig = (q) => (q.fe && q.fe.fig) || (q.qa && q.qa.fig) || null;

/* ---------- the previous description, kept as text: the same words, in the Standard View's own type (no inline styles, no scripts) ---------- */
function writtenGuide(html) {
  let s = html.replace(/<div id="ddtv-pointer"[^>]*>\s*<\/div>/, '').replace(/<(script|style|svg|noscript|iframe|video|form|button)[\s\S]*?<\/\1>/gi, '');
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/<a\b[^>]*href="#[^"]*"[^>]*>[\s\S]*?<\/a>/gi, ' ');   // the old page's own menus and back-to-top links: navigation, not content
  s = s.replace(/<(\/?)([a-zA-Z0-9]+)([^>]*)>/g, (m, close, tag, attrs) => {
    tag = tag.toLowerCase();
    const map = { h1: 'h3', h2: 'h3', h3: 'h4', h4: 'h4', h5: 'h4', h6: 'h4' };
    if (map[tag]) return `<${close}${map[tag]}>`;
    if (['p', 'ul', 'ol', 'li', 'strong', 'b', 'em', 'i', 'table', 'thead', 'tbody', 'tr', 'td', 'th', 'small'].includes(tag)) return `<${close}${tag}>`;
    if (tag === 'br') return '<br>';
    if (tag === 'a') { if (close) return '</a>'; const hr = /href="(https?:\/\/[^"]+)"/i.exec(attrs); return hr ? `<a href="${hr[1]}" target="_blank" rel="noopener">` : '<a>'; }
    if (tag === 'img') { const s1 = /src="(https:\/\/[^"]+)"/i.exec(attrs), a1 = /alt="([^"]*)"/i.exec(attrs); return s1 ? `<img src="${s1[1]}" alt="${a1 ? a1[1] : ''}" loading="lazy" decoding="async">` : ''; }
    return ['div', 'section', 'article', 'header', 'footer', 'figure', 'figcaption', 'dl', 'dt', 'dd', 'nav', 'aside'].includes(tag) ? '\u0001' : ' ';
  });
  s = s.replace(/\s*\u0001[\s\u0001]*/g, '\u0001').replace(/\u0001(?=\s*<(?:p|ul|ol|h3|h4|table|li|\/li|\/ul|\/ol|\/p|\/td|\/th|td|th|tr|\/tr)\b)/g, '').replace(/(<\/(?:p|ul|ol|h3|h4|table|li|td|th|tr)>)\s*\u0001/g, '$1').replace(/^\u0001|\u0001$/g, '').replace(/\u0001/g, '<br>');
  s = s.replace(/<a>([\s\S]*?)<\/a>/g, '$1').replace(/[ \t\r\n]+/g, ' ').replace(/<(p|li|h3|h4|strong|td|th)>\s*<\/\1>/g, '').replace(/<(p|li|h3|h4|strong|td|th)>\s*<\/\1>/g, '').replace(/> </g, '><');
  s = s.replace(/\s+(<\/?(?:p|li|ul|ol|h3|h4|table|tbody|thead|tr|td|th|br)>)/g, '$1').replace(/(<\/?(?:p|li|ul|ol|h3|h4|table|tbody|thead|tr|td|th|br)>)\s+/g, '$1');
  return s.trim();
}

/* ---------- the shop's own options (for the fallback cards while the page loads; the live cards come from the Bio engine) ---------- */
const FAMS = [['Single', 0, 100], ['Small Double', 101, 129], ['Double', 130, 149], ['King', 150, 179], ['Super King', 180, 199], ['Emperor', 200, 9999]];
function sizesOf(opts) {
  const o = opts.find((x) => /size/i.test(x.name)); if (!o) return [];
  return o.choices.map((c) => { const m = /(\d{2,3})\s*[x×]\s*(\d{2,3})/.exec(c.text); if (!m) return null;
    return { w: +m[1], l: +m[2], name: c.text.slice(0, m.index).replace(/[\s–-]+$/, '').trim() }; }).filter(Boolean);
}

function build(key) {
  const M = MODELS[key], P = M.P, T = `#${P}-top`, dual = M.skin === 'dp';
  const C = JSON.parse(fs.readFileSync(path.join(HERE, 'data', key + '.C.json'), 'utf8'));
  const opts = JSON.parse(fs.readFileSync(path.join(HERE, 'data', key + '.options.json'), 'utf8'));
  const man = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist', 'manifest.json'), 'utf8'))[key];
  const ref = fs.readFileSync(path.join(REL, M.ref), 'utf8');
  const prevFile = path.join(PREV, `bio-before-${M.product}.html`);
  const prev = fs.existsSync(prevFile) ? fs.readFileSync(prevFile, 'utf8') : '';
  const Mm = C.model, bands = Mm.firmness.bands, topics = C.topics;
  const sizes = sizesOf(opts);
  const depthOpt = opts.find((x) => /depth/i.test(x.name));
  const depths = depthOpt ? depthOpt.choices.map((c) => { const m = /(\d{2})\s*cm/i.exec(c.text); return m ? { cm: +m[1], name: (Mm.depthNames && Mm.depthNames[m[1]]) || '' } : null; }).filter(Boolean) : [];
  const COV = [['Cotton', 'Light and breathable'], ['Cotton & Wool', 'Two different faces'], ['Aloe Vera Blend', 'Cotton and viscose'], ['Cashmere', 'With silver ions']];

  /* the stylesheet: Botanic's own, Bio colours */
  let css = [...ref.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const heroImg = src(C.home.hero.src);
  css = css.replace(/url\('https:\/\/media\.divinedunlop\.com\/ddtv\/botanic-film-poster-[0-9a-f]+\.webp'\)/g, `url('${heroImg}')`);
  const rc = recolour(css);
  css = (rc.css + extraCss(P)).replace(/;\s+/g, ';').replace(/\s*\{\s*/g, '{').replace(/\s*\}\s*/g, '}').replace(/:\s+/g, ':').replace(/;\}/g, '}').replace(/\n+/g, '');
  if (/botanic/i.test(css)) throw new Error('a Botanic reference is left in the stylesheet');

  /* the questions the selection already explains (C.stepPages): shown there, linked from their topic */
  const placed = new Map();   // "t.q" -> id
  const qid = (t, q) => `${P}-q-${t}-${q}`;
  const ref2q = (r) => (r && r.to && r.to.k === 'q' ? topics[r.to.t] && topics[r.to.t].qs[r.to.q] && { t: r.to.t, q: r.to.q } : null);
  const about = (role) => ((C.stepPages[role] || {}).about || []).map(ref2q).filter(Boolean);

  /* one question, the Botanic way: a collapsible (dd-m), an open block (dd-m dd-mst) or, on Dual Plush, a topic row (bdp-row) */
  function qBody(q, noLead) {
    let h = q.lead && !noLead ? `<p class="dd-lead">${rich(q.lead)}</p>` : '';
    const facts = q.qa && q.qa.facts;
    if (facts && facts.length) h += `<div class="dd-g dd-n${Math.min(4, facts.length)}">` + facts.map((f) => `<div class="dd-c"><p class="k-n">${rich(f.k)}</p><p class="k-d">${rich(f.v)}</p></div>`).join('') + '</div>';
    for (const s of (q.fe && q.fe.secs) || []) h += `<h4>${rich(s.h)}</h4><p>${rich(s.b)}</p>`;
    return h;
  }
  function qBlock(t, i, mode, noLead) {
    const q = topics[t].qs[i], id = qid(t, i), f = qFig(q);
    if (mode === 'row') return `<div class="bdp-row" id="${id}"><div class="bdp-tx"><p class="bdp-k">${rich(q.label)}</p><h3>${rich(q.title)}</h3>${q.lead && !noLead ? `<p class="bdp-sl">${rich(q.lead)}</p>` : ''}` +
      (q.qa && q.qa.facts ? `<div class="dd-g dd-n2">${q.qa.facts.map((x) => `<div class="dd-c"><p class="k-n">${rich(x.k)}</p><p class="k-d">${rich(x.v)}</p></div>`).join('')}</div>` : '') +
      ((q.fe && q.fe.secs) || []).map((s) => `<h4>${rich(s.h)}</h4><p>${rich(s.b)}</p>`).join('') + `</div>` + (f ? `<div class="bdp-vis">${fig(f, q.label, 'bdp-ph')}</div>` : '') + '</div>';
    if (mode === 'open') return `<div class="dd-m dd-mst" id="${id}"><h3 class="dd-m__t">${rich(q.title)}</h3><div class="dd-m__b">${qBody(q)}${fig(f, q.label)}</div></div>`;
    return `<details class="dd-m" id="${id}"><summary>${rich(q.title)}</summary><section><div class="dd-m__b">${qBody(q, noLead)}${fig(f, q.label)}</div></section></details>`;
  }
  const qLinks = (list) => list.length ? `<p class="dd-also">Also explained beside your choice: ${list.map(([t, i, id]) => `<a href="#${id}" data-dd-jump="${id}">${rich(topics[t].qs[i].title)}</a>`).join(' · ')}</p>` : '';

  /* ===== header ===== */
  const g = C.gallery;
  const galHint = dual ? (/<span class="dd-gal__cam"[\s\S]*?<\/span>/.exec(ref) || [''])[0] : (/<span class="dd-gal__hint"[\s\S]*?<\/strong>\s*<\/span>/.exec(ref) || [''])[0];
  /* one picture per slide: the enlarged one, unless the book's enlarged layer is blank (the TV covers that with the normal picture) */
  const BLANK = JSON.parse(fs.readFileSync(path.join(HERE, 'data', 'media-blank.json'), 'utf8'));
  const galSrc = (x) => { const name = (s) => s.replace('__BASE__', '');
    for (const s of [x.big && x.big.src, x.img.src].filter(Boolean)) if (!(name(s) in BLANK)) throw new Error('run standard/check-media.py: ' + name(s) + ' not checked');
    return x.big && x.big.src && !BLANK[name(x.big.src)] ? x.big.src : x.img.src; };
  const slides = g.map((x, i) => { const im = galSrc(x), alt = plain(x.alt || x.title);
    return `<div class="dd-gal__s${i === 0 ? ' dd-cover' : ''}${/\.png$/.test(im) ? ' dd-cut' : ''}"><details class="dd-lbx"><summary><img src="${esc(src(im))}" alt="Enlarge: ${esc(alt)}" width="${Math.round(x.img.w)}" height="${Math.round(x.img.h)}" loading="lazy" draggable="false">${i === 0 ? galHint : ''}<span class="dd-lbx__x" aria-hidden="true">Close ×</span></summary><section></section></details></div>`; }).join('');
  const gallery = `<figure class="dd-ph dd-gal" aria-roledescription="carousel" aria-label="Pictures of ${M.full}"${dual ? ` data-label="${M.full}"` : ''}><div class="dd-gal__v">${slides}</div><div class="dd-gal__d" aria-hidden="true">${g.map((x, i) => `<span class="dd-gal__dot${i ? '' : ' on'}"></span>`).join('')}</div></figure>`;
  const disc = topics[0].qs;
  const title = dual ? `<span class="dd-title__b">${BIO} <span class="dd-bo dd-cm">Custom Made</span></span> <em>Dual Plush</em> Latex Mattress + Topper`
    : `<span class="dd-title__b">${BIO}<span class="dd-title__cm">custom made</span></span> <em>Organic Latex</em> Mattress`;
  const otherModel = dual ? '' : `<a href="#${P}-firmness">${BIO} Dual Plush</a>`;
  const rule = dual ? `${rich(topics[1].qs[2].lead)} <a href="#${P}-why">Why Dual Plush?</a>`
    : `Each person chooses by their own body weight, not by combined weight. Between two firmness levels? ${otherModel} may be the better direction.`;
  const key6 = dual ? ['100% Organic Dunlop Latex', 'Mattress 20 cm + Topper 8 cm', 'Seven-Zone Capsule Core', 'Custom Made to Order', '15-Year Warranty', '20 Days Delivery']
    : ['100% Organic Dunlop Latex', 'Seven-Zone Capsule Core', 'Custom Made to Order', 'Made Only in Europe', '15-Year Warranty', '20 Days Delivery'];
  const glance = dual ? [['Material', '100% Organic Dunlop Latex'], ['Finished Depth', '28 cm<small>20 cm mattress + 8 cm Bio Support topper</small>'], ['Firmness Mix — by body weight', bands.map((b) => esc(b.title)).join(' · ') + '<small>One mix per person — use your individual weight only</small>'],
    ['Cover Options', COV.map((c) => esc(c[0])).join(' · ')], ['Cover Finish', 'Separate Covers · One Shared Cover'], ['Delivery', '20 Days · Custom Made to Order']]
    : [['Material', '100% Organic Dunlop Latex'], ['Depths', depths.map((d) => d.cm).join(' / ') + ' cm'], ['Firmness — by body weight', bands.map((b) => esc(b.name)).join(' · ') + '<small>One firmness per person — use your individual weight only</small>'],
      ['Cover Options', COV.map((c) => esc(c[0])).join(' · ')], ['Support Zones', 'Seven-Zone Capsule Core + Synchroniser'], ['Delivery', '20 Days · Custom Made to Order']];
  const heroFig = `<div class="${P}-hf"><figure class="dd-v dd-film ${P}-hv"><div class="dd-v__f"><img src="${esc(heroImg)}" alt="${esc(C.home.hero.alt)}" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;object-position:${esc(C.home.hero.pos || '50% 50%')}"></div><figcaption>${BIO}${dual ? ' Dual Plush' : ''} · 100% organic Dunlop latex ${dual ? 'mattress + topper' : 'mattress'}, custom made to order</figcaption></figure></div>`;
  const header = `<header class="dd-hd" id="${P}-top-head"><div class="dd-hd__t dd-dk"><p class="dd-eyebrow">${esc(C.home.kicker.replace(/ Mattress( \+ Topper)?$/, (m) => m))} · 20 Days Delivery</p><h2 class="dd-title">${title}</h2>` +
    `<p class="dd-intro">${rich(C.home.opening)}</p></div>${gallery}` + heroFig +
    `<ul class="dd-key dd-n6">${key6.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>` +
    `<p class="dd-rule dd-rule--lo">${rule}</p><p class="dd-how">Choose your ${dual ? 'size, firmness mix, cover and cover finish' : 'size, depth, firmness and cover'} in the selector, then add the ${dual ? 'mattress and topper' : 'mattress'} to your bag.</p>` +
    `<h3 class="dd-glance__t" id="${P}-glance">Your Configuration at a Glance</h3><dl class="dd-glance dd-n6">${glance.map(([k, v]) => `<div class="dd-dk"><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl></header>`;

  /* ===== the selection ===== */
  const SVGK = (/<p class="bdp-q__k">(<svg[\s\S]*?<\/svg>)/.exec(ref) || ['', ''])[1];
  const cosmos = (role, label, h3, p, fallback) => `<div class="bdp-sel"><div class="bdp-q dd-dk"><p class="bdp-q__k">${SVGK}Your ${label} · choose here, or in the shop's menu beside this text</p><h3>${esc(h3)}</h3><p>${esc(p)}</p></div>` +
    `<div class="bdp-cosmos"><p class="bdp-cosmos__h">${SVGK}Your choice<em>Same choice as the menu on the right</em></p><div class="bdp-pk" data-dd-pick="${role}">${fallback}</div></div></div>`;
  const famCards = `<div class="dd-g dd-n2">` + FAMS.map(([n, lo, hi]) => { const ss = sizes.filter((s) => s.w >= lo && s.w <= hi); return ss.length ? `<div class="dd-c"><p class="k-n">${n}</p><p class="k-d">${ss.map((s) => `${esc(s.name)} · ${s.w} × ${s.l} cm`).join('<br>')}</p></div>` : ''; }).join('') + '</div>';
  const used = new Set();
  const learn = (role) => about(role).filter((r) => !used.has(r.t + '.' + r.q)).map((r) => { used.add(r.t + '.' + r.q); placed.set(r.t + '.' + r.q, qid(r.t, r.q)); return qBlock(r.t, r.q, 'fold'); }).join('');
  const firmCards = bands.map((b) => { const m = /(\d+)\D+(\d+)/.exec(b.label), u = /under|up to/i.test(b.label) ? /(\d+)/.exec(b.label) : null;
    const stx = m ? `${st(+m[1])} – ${st(+m[2])} st` : u ? `up to ${st(+u[1])} st` : '';
    return dual ? `<div class="dd-c"><p class="k-name">${esc(b.title)}</p><p class="k-kg">${esc(b.label)}</p><p class="k-st">${stx}</p><p class="k-desc">${esc(b.mattress)} + ${esc(b.topper)}.</p></div>`
      : `<div class="dd-c"><p class="k-name">${esc(b.name)}</p><p class="k-kg">${esc(b.label)}</p>${stx ? `<p class="k-st">${stx}</p>` : ''}</div>`; }).join('');
  const guideCard = `<div class="dd-c"><p class="k-name">Individual Guidance</p><p class="k-kg">${dual ? '95 kg and over' : 'Outside these levels'}</p><p class="k-desc">We advise you personally. <a href="${esc(C.contactUrl)}" target="_blank" rel="noopener">Contact us</a>.</p></div>`;
  let select;
  if (!dual) {
    const depthCards = `<div class="dd-g dd-n2">${depths.map((d) => `<div class="dd-c"><p class="k-cm">${d.cm}</p><p class="k-in">cm · ${inch(d.cm)} inches</p><p class="k-n">${esc(d.name)}</p></div>`).join('')}</div>`;
    const allSizes = `<details class="dd-m"><summary>All standard sizes — for reference only</summary><section><div class="dd-m__b"><div class="dd-g dd-n22">${sizes.map((s) => `<div class="dd-c"><p class="k-n">${esc(s.name)}</p><p class="k-d">${s.w} × ${s.l} cm</p></div>`).join('')}</div><p>Sizes outside the list are made on request: <a href="${esc(C.contactUrl)}" target="_blank" rel="noopener">contact us</a>.</p></div></section></details>`;
    const covFigs = `<div class="dd-g dd-cov dd-n4">${COV.map((c, i) => `<figure class="dd-cv"><img src="${esc(src(C.coverTex[i]))}" alt="${esc(c[0])} cover fabric" loading="lazy" decoding="async"><figcaption><strong>${esc(c[0])}</strong> ${esc(c[1])}.</figcaption></figure>`).join('')}</div>`;
    const tFirm = topics.findIndex((t) => /(natural|organic) support/i.test(t.title)), qFirm = topics[tFirm].qs.findIndex((q) => /your firmness/i.test(q.label));
    const tDepth = tFirm, qDepth = topics[tDepth].qs.findIndex((q) => /depth/i.test(q.label));
    const tCov = topics.findIndex((t) => /covers/i.test(t.title));
    select = `<p class="dd-grp">Choose your mattress</p>` +
      `<section class="dd-t dd-st dd-tg1" id="${P}-size"><div class="dd-sum"><h2 class="dd-t__h">Size</h2><span class="dd-t__s">Choose your size</span></div><div class="dd-t__b"><div class="dd-pick ${P}-pk" data-dd-pick="size"><p class="pk-hint">Choose your size in the SIZE selector beside this text.</p></div>` +
        `<details class="dd-m dd-learn" id="${P}-size-more"><summary>Learn more about size</summary><section><div class="dd-m__b">${learn('size')}</div></section></details></div></section>` +
      `<section class="dd-t dd-st dd-tg1" id="${P}-firmness"><div class="dd-sum"><h2 class="dd-t__h">Firmness</h2><span class="dd-t__s">Choose Your Organic Latex Firmness By Body Weight</span></div><div class="dd-t__b">` +
        `<div class="dd-calc ${P}-calc" id="${P}-calc" data-dd-calc="firmness"></div><div class="dd-pick ${P}-pk" data-dd-pick="firmness"><p class="pk-hint">Choose your firmness in the FIRMNESS selector beside this text.</p></div>` +
        `<details class="dd-m dd-learn" id="${P}-firmness-more"><summary>Learn more about firmness</summary><section><div class="dd-m__b"><p class="dd-lead">${rich(topics[tFirm].qs[qFirm].lead)}</p>` +
        `<p class="k-notice">Use your own body weight and height, never a combined weight. Where your body is outside the three levels, we advise you personally.</p>` +
        `<div class="dd-g dd-n4">${firmCards}${guideCard}</div>` +
        `<div class="dd-g dd-n2"><div class="dd-c"><p class="k-mark">✓</p><p class="k-label">I know my weight and want one clear firmness</p><p class="k-hint">${BIO} is the correct choice. Select your firmness above.</p></div>` +
        `<div class="dd-c"><p class="k-mark">?</p><p class="k-label">I am unsure between two firmness levels</p><p class="k-hint">Consider <strong>${BIO} Dual Plush</strong>, designed for this situation.</p></div></div>` +
        (() => { used.add(tFirm + '.' + qFirm); placed.set(tFirm + '.' + qFirm, `${P}-firmness-more`); return ''; })() + learn('firmness') + `</div></section></details></div></section>` +
      `<details class="dd-t dd-tg1" id="${P}-height"><summary><h2 class="dd-t__h">Depth</h2><span class="dd-t__s">Choose Your Organic Latex Mattress Depth</span></summary><section><div class="dd-t__b">` +
        `<div class="dd-pick ${P}-pk" data-dd-pick="depth"><p class="pk-hint">Choose your depth in the DEPTH selector beside this text.</p></div><p class="dd-lead">${rich(topics[tDepth].qs[qDepth].lead)}</p>` +
        `<details class="dd-m dd-learn" id="${P}-depth-more"><summary>Learn more about the depths</summary><section><div class="dd-m__b">${depthCards}` +
        (() => { used.add(tDepth + '.' + qDepth); placed.set(tDepth + '.' + qDepth, qid(tDepth, qDepth)); return qBlock(tDepth, qDepth, 'fold'); })() + allSizes + `</div></section></details></div></section></details>` +
      `<details class="dd-t dd-tg1" id="${P}-covers"><summary><h2 class="dd-t__h">Covers</h2><span class="dd-t__s">Organic Latex Mattress Cover Options</span></summary><section><div class="dd-t__b">` +
        `<div class="dd-pick ${P}-pk" data-dd-pick="cover"><p class="pk-hint">Choose your cover in the COVERS selector beside this text.</p></div><p class="dd-lead">${rich(topics[tCov].qs[0].lead)}</p>` +
        `<details class="dd-m dd-learn" id="${P}-covers-more"><summary>Learn more about the covers</summary><section><div class="dd-m__b">${covFigs}${learn('cover')}</div></section></details></div></section></details>`;
  } else {
    const tCov = topics.findIndex((t) => /covers/i.test(t.title)), tDual = topics.findIndex((t) => /^dual plush$/i.test(t.title));
    const qDepth = topics[tDual].qs.findIndex((q) => /depth/i.test(q.label));
    const coverFallback = `<div class="dd-g dd-n2">${COV.map((c, i) => `<div class="dd-c"><p class="k-n">${esc(c[0])}</p><p class="k-d">${esc(c[1])}</p></div>`).join('')}</div>`;
    const finFallback = `<div class="dd-g dd-n2"><div class="dd-c"><p class="k-n">Separate Covers</p><p class="k-t">Recommended construction</p><p class="k-d">The latex mattress and the latex topper each in its own cover: lift and turn them one by one.</p></div><div class="dd-c"><p class="k-n">One Shared Cover</p><p class="k-t">Alternative preference</p><p class="k-d">Both parts together inside one shared cover: one tidy piece on the bed.</p></div></div>`;
    const nSizes = sizes.length, n = nSizes * bands.length * 4 * 2;
    select = `<p class="dd-grp">Choose your mattress and topper</p>` +
      `<details class="dd-t dd-tg1" id="${P}-size"><summary><h2 class="dd-t__h">Size</h2><span class="dd-t__s">Choose Your Size</span></summary><section><div class="dd-t__b">${cosmos('size', 'Size', 'How big is your bed?', 'Choose your size. Every size is shown in centimetres and in inches.', famCards)}` +
        `<p>Sizes outside the list are made on request: <a href="${esc(C.contactUrl)}" target="_blank" rel="noopener">contact us</a>.</p>${learn('size')}</div></section></details>` +
      `<details class="dd-t dd-tg1" id="${P}-depth"><summary><h2 class="dd-t__h">Depth</h2><span class="dd-t__s">One Finished Depth: 28 cm</span></summary><section><div class="dd-t__b">` +
        `<div class="bdp-sel"><div class="bdp-q dd-dk"><p class="bdp-q__k">${SVGK}Your Depth · fixed for this model, nothing to choose</p><h3>How thick is it?</h3><p>A 20 cm natural latex mattress and an 8 cm Bio Support topper: one 28 cm system.</p></div>` +
        `<div class="bdp-cosmos"><p class="bdp-cosmos__h">${SVGK}Your depth<em>The same for every Dual Plush</em></p><div class="dd-g dd-n2"><div class="dd-c"><p class="k-cm">28 cm</p><p class="k-in">${inch(28)} inches</p><p class="k-n">20 cm mattress + 8 cm topper</p></div></div></div></div>` +
        (() => { used.add(tDual + '.' + qDepth); placed.set(tDual + '.' + qDepth, qid(tDual, qDepth)); return qBlock(tDual, qDepth, 'fold'); })() + `</div></section></details>` +
      `<section class="dd-t dd-st dd-tg1" id="${P}-firmness"><div class="dd-sum"><h2 class="dd-t__h">Firmness Mix</h2><span class="dd-t__s">Firmness Chosen For Your Body</span></div><div class="dd-t__b">` +
        cosmos('firmness', 'Firmness', 'How firm should it be for your body?', `Two approved mixes, each a support mattress with a comfort topper. Your body weight sets the starting point.`, `<div class="dd-g dd-n3">${firmCards}${guideCard}</div><p class="k-notice">Use your own body weight, never a combined weight. 95 kg and over: we advise you personally.</p>`) +
        learn('firmness') + `</div></section>` +
      `<details class="dd-t dd-tg1" id="${P}-covers"><summary><h2 class="dd-t__h">Covers</h2><span class="dd-t__s">Cover Fabric And Cover Finish</span></summary><section><div class="dd-t__b"><p class="dd-lead">Two steps: first the fabric, then the Cover Finish. ${rich(topics[tCov].qs[1].lead)}</p>` +
        `<h3>1 · The fabric</h3>${cosmos('cover', 'Covers', 'Which cover do you prefer?', 'Tap a cover to see what it does for you.', coverFallback)}` +
        `<div id="${P}-finish" class="bdp-fin"><h3>2 · The cover finish: one cover or two?</h3>${cosmos('finish', 'Cover Finish', 'One cover or two?', 'The cover finish: each part in its own cover, or one shared cover.', finFallback)}</div>` +
        learn('finish') + learn('cover') + `</div></section></details>` +
      `<details class="dd-t dd-tg1" id="${P}-custom"><summary><h2 class="dd-t__h">Custom Made</h2><span class="dd-t__s">${n.toLocaleString('en-GB')} possibilities. Precision made simple.</span></summary><section><div class="dd-t__b"><div class="bdp-row"><div class="bdp-tx">` +
        `<p class="dd-lead">${nSizes} sizes × ${bands.length} firmness mixes × 4 cover fabrics × 2 cover finishes = <strong>${n.toLocaleString('en-GB')}</strong> configurations.</p><p>Counted from the shop's own purchasable options. Sizes outside the list are made on request: <a href="${esc(C.contactUrl)}" target="_blank" rel="noopener">contact us</a>.</p></div>` +
        `<div class="bdp-vis">${fig(C.reviewFig, 'Your Bio Comfort Dual Plush', 'bdp-ph')}</div></div></div></section></details>`;
  }
  // the review step's and the guide's questions are part of the selection too in the television; they stay in their topics here
  /* ===== the topics ===== */
  const films = C.micro.films, filmUsed = new Set();
  const filmOf = (t) => { for (const r of C.micro.rules) if (r.t === t && !filmUsed.has(r.film)) { filmUsed.add(r.film); return Object.assign({ id: r.film }, films[r.film]); } return null; };
  const groups = dual
    ? [['Why Dual Plush', ['why dual plush?', 'discover'], 'tg2'], ['Why organic latex', ['dual plush', 'capsule core', 'nature & design', 'cloud comfort', 'who is it for?', 'ventilation', 'organic support'], 'tg2'], ['Made, certified and delivered', ['covers & care', 'quality', 'delivery'], 'tg3']]
    : [['Why Bio Comfort', ['why bio comfort?', 'discover', 'capsule core', 'nature & design'], 'tg2'], ['Comfort and support', ['cloud comfort', 'who is it for?', 'ventilation', 'organic support'], 'tg2'], ['Made, certified and delivered', ['covers & care', 'quality', 'delivery'], 'tg3']];
  const seen = new Set(groups.flatMap((x) => x[1]));
  for (const t of topics) if (!seen.has(t.title.toLowerCase())) throw new Error('a topic has no place in the Classic View: ' + t.title);
  const tIndex = (name) => topics.findIndex((t) => t.title.toLowerCase() === name);
  const tId = (ti) => /^why /i.test(topics[ti].title) ? `${P}-why` : `${P}-${slug(topics[ti].title)}`;
  const order = groups.flatMap((x) => x[1]).map(tIndex);
  const nav = [];   // [id, label]
  let body = '', first = true;
  for (const [gname, names, tg] of groups) {
    body += `<p class="dd-grp">${gname.replace('Bio Comfort', BIO)}</p>`;
    if (!dual && first) body += `<div class="dd-duo">${[C.home.hero, null].map((h, i) => i === 0 ? `<figure><img src="${esc(src(h.src))}" alt="${esc(h.alt)}" loading="lazy" decoding="async"></figure>` : `<figure>${fig(C.guideFig, '')}</figure>`).join('')}</div>`;
    for (const name of names) {
      const ti = tIndex(name), tp = topics[ti], id = tId(ti), short = tp.title.replace(/\?$/, '?');
      nav.push([id, tp.title]);
      const firstQ = tp.qs[0], sub = plain(firstQ.title);
      const skipped = [], blocks = [];
      tp.qs.forEach((q, i) => { const k = ti + '.' + i; if (placed.has(k)) skipped.push([ti, i, placed.get(k)]); else blocks.push(i); });
      const film = first ? null : filmOf(ti);
      if (first) {   // the first topic stays open, as Botanic's first topic
        const inner = dual ? blocks.map((i) => qBlock(ti, i, 'row')).join('') : blocks.map((i) => qBlock(ti, i, 'open')).join('');
        body += `<section class="dd-t dd-st dd-${tg}" id="${id}"><div class="dd-sum"><h2 class="dd-t__h">${esc(tp.title)}</h2><span class="dd-t__s">${esc(sub)}</span></div><div class="dd-t__b">${inner}${qLinks(skipped)}` +
          (dual ? next(ti) : '') + `</div></section>`;
        first = false; continue;
      }
      const did = film && dual ? id + '-d' : id;
      const inner = blocks.map((i) => qBlock(ti, i, dual ? 'row' : 'fold', i === 0)).join('');
      const det = `<details class="dd-t dd-${tg}" id="${did}"><summary><h2 class="dd-t__h">${esc(tp.title)}</h2><span class="dd-t__s">${esc(sub)}</span></summary><section><div class="dd-t__b">${placed.has(ti + '.0') ? '' : `<p class="dd-lead">${rich(firstQ.lead)}</p>`}${inner}${qLinks(skipped)}${dual ? next(ti) : ''}</div></section></details>`;
      if (film) {
        const pts = tp.qs.slice(0, 3).map((q) => plain(q.label));
        if (dual) body += `<div class="bdp-tw" id="${id}"><div class="bdp-pv"><div class="bdp-pv__m"><figure class="dd-v bdp-film"><div class="dd-v__f"><video controls="" playsinline="" preload="none" aria-label="${esc(film.alt)}"><source src="${FILMS}${film.file}#t=0.4" type="video/mp4"></video></div><figcaption><strong>${esc(film.cap.replace(/^Watch: /, ''))}</strong></figcaption></figure></div>` +
          `<div class="bdp-pv__b"><small class="bdp-pv__k">${esc(tp.title)} · Film</small><p class="bdp-pv__l">${esc(sub)}</p><ul>${pts.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><a class="bdp-go bdp-pv__o" href="#${id}" data-dd-jump="${id}">Open the “${esc(tp.title)}” section below <span aria-hidden="true">↓</span></a></div></div>${det}</div>`;
        else { const w = id + '-w'; nav[nav.length - 1][0] = w;
          body += `<div class="${P}-tw" id="${w}"><div class="${P}-pv"><div class="${P}-pv__m"><figure class="dd-v ${P}-film"><div class="dd-v__f"><video class="dd-loop" muted="" loop="" playsinline="" preload="none" data-src="${FILMS}${film.file}" aria-hidden="true"></video></div></figure></div>` +
            `<div class="${P}-pv__b"><small class="${P}-pv__k">${esc(tp.title)} · Film</small><p class="${P}-pv__l"><span class="k-mode">${esc(film.cap.replace(/^Watch: /, ''))}</span><strong>${esc(sub)}</strong></p><p class="${P}-pv__t">${esc(film.alt.replace(/^Short film, no sound: /, ''))}</p>` +
            `<a class="${P}-go" href="#${id}" data-dd-jump="${id}">Open the “${esc(tp.title)}” section below <span aria-hidden="true">↓</span></a></div></div></div>${det}`; }
      } else body += det;
    }
    if (gname.startsWith('Why organic') || gname.startsWith('Comfort and support')) {   // A Closer Look: the nine studies of the television
      const id = `${P}-closer`; nav.push([id, 'A Closer Look']);
      body += `<details class="dd-t dd-${tg}" id="${id}"><summary><h2 class="dd-t__h">A Closer Look</h2><span class="dd-t__s">Inside The Organic Latex, Step By Step</span></summary><section><div class="dd-t__b">` +
        C.studies.map((s, i) => `<details class="dd-m" id="${P}-study-${i}"><summary>${rich(s.title)}</summary><section><div class="dd-m__b"><p class="dd-lead">${rich(s.sub)}</p>${fig(s.fig, s.name)}<div class="dd-cl">${s.items.map((x) => `<div><b>${esc(x.num)} · ${esc(x.kicker)}</b><strong class="h">${rich(x.heading)}</strong>${rich(x.body)}</div>`).join('')}</div></div></section></details>`).join('') +
        `</div></section></details>`;
    }
  }
  function next(ti) {
    const k = order.indexOf(ti), nt = order[k + 1];
    return `<p class="bdp-next">What next?${nt != null ? `<a href="#${tId(nt)}" data-dd-jump="${tId(nt)}">Next topic: ${esc(topics[nt].title)} <span aria-hidden="true">↓</span></a>` : ''}<a class="bdp-next__buy" href="#${P}-size" data-dd-jump="${P}-size">Ready? Choose your size <span aria-hidden="true">→</span></a></p>`;
  }
  if (prev) { const id = `${P}-written`; nav.push([id, 'Written Guide']);
    body += `<details class="dd-t dd-tg3" id="${id}"><summary><h2 class="dd-t__h">The Complete Written Guide</h2><span class="dd-t__s">Everything From Our Earlier ${M.full} Page</span></summary><section><div class="dd-t__b dd-wg">${writtenGuide(prev)}</div></section></details>`; }
  const endFig = dual ? C.home.hero : { src: galSrc(C.gallery[C.gallery.length - 5]), alt: C.gallery[C.gallery.length - 5].alt };
  const end = `<aside class="dd-end dd-dk"><figure class="dd-end__p"><img src="${esc(src(endFig.src))}" alt="${esc(plain(endFig.alt))}" loading="lazy" decoding="async"></figure><div class="dd-end__t"><h3>${esc(C.home.tag.join(' '))}</h3><p>${dual ? 'A natural latex topper on a natural latex mattress, made to your confirmed choices: support from below, comfort on top, one system.' : 'One 100% natural latex mattress with a seven-zone capsule core, made to your confirmed choices in Europe.'}</p></div></aside>`;

  /* ===== the topic bar ===== */
  const buy = dual ? [['size', 'Size'], ['depth', 'Depth'], ['firmness', 'Firmness'], ['covers', 'Covers'], ['finish', 'Cover Finish'], ['custom', 'Custom Made']] : [['size', 'Size'], ['firmness', 'Firmness'], ['height', 'Depth'], ['covers', 'Covers']];
  const navLinks = nav.map(([id, l]) => `<a href="#${id}" data-dd-jump="${id}">${esc(l)}</a>`).join('');
  const buyLinks = buy.map(([id, l]) => `<a href="#${P}-${id}" data-dd-jump="${P}-${id}">${l}</a>`).join('');
  const cmp = `<a class="${P}-cmp" href="#${P}-top${dual ? '-head' : ''}" data-dd-compact="${dual ? '1' : ''}">Interactive View</a><a class="${P}-up" href="#${P}-top-head" data-dd-top="${dual ? '1' : ''}">↑ Top</a>`;
  const bar = `<nav id="${P}-bar" aria-label="Topics${dual ? ' of ' + M.full : ''}"><div class="${P}-bar__r"><span class="${P}-bar__k">Explore</span>${navLinks}</div><div class="${P}-bar__r ${P}-buy"><span class="${P}-bar__k">Select & Buy</span>${buyLinks}${dual ? cmp : ''}</div>${dual ? '' : cmp}</nav>`;

  /* rules of Botanic's sheet that match nothing on the Bio page, nor anything the host and the Bio engine add at run time, are left out */
  {
    const tv = fs.readFileSync(path.join(ROOT, 'dist', man.tv), 'utf8'), pageText = `<div id="${P}-top" class="dd-std">` + header + bar + select + body + end, live = pageText + tv;
    const has = new Set([...live.matchAll(/[A-Za-z0-9_-]+/g)].map((m) => m[0]));
    const own = new RegExp('^(' + P + '-|dd-|pk-|sc-|k-)');   // only the description's own vocabulary is pruned; the shop's and the host's classes always stay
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
  const pointer = `<div id="ddtv-pointer" hidden="" aria-label="ddtv-pointer-live" data-ddtv-v="1" data-ddtv-model="${key}" data-ddtv-channel="live" data-ddtv-product="${M.product}" data-ddtv-tv="${man.tv}"></div>`;
  let main = select + body;
  if (dual) { const k = body.indexOf('<p class="dd-grp">', 1); main = body.slice(0, k) + select + body.slice(k); }   // Botanic Dual Plush: "Why Dual Plush" comes before the selection
  /* Ecwid stores "&amp; " as a plain "& " (seen on the 16 Dec apply); write it that way so the readback is byte-for-byte */
  const html = `${pointer}<style>${css}</style><div id="${P}-top" class="dd-std">${header}${bar}${main}${end}</div>`.split('&amp; ').join('& ');
  for (const id of [`${P}-top`, `${P}-top-head`, `${P}-bar`, `${P}-size`, `${P}-firmness`, `${P}-covers`].concat(dual ? [`${P}-depth`, `${P}-finish`] : [`${P}-height`, `${P}-calc`]))
    if ((html.match(new RegExp(`id="${id}"`, 'g')) || []).length !== 1) throw new Error('the host needs exactly one #' + id);
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]); const dup = ids.filter((x, i) => ids.indexOf(x) !== i); if (dup.length) throw new Error('duplicate ids: ' + dup.join(','));
  for (const m of html.matchAll(/data-dd-jump="([^"]+)"/g)) if (!ids.includes(m[1])) throw new Error('a jump goes nowhere: ' + m[1]);
  return { html, map: rc.map, nav };
}

fs.mkdirSync(path.join(HERE, 'dist'), { recursive: true });
const want = process.argv.slice(3).length ? process.argv.slice(3) : Object.keys(MODELS);
for (const key of want) {
  const { html, map, nav } = build(key);
  const out = path.join(HERE, 'dist', `${key}-description.html`);
  fs.writeFileSync(out, html);
  fs.writeFileSync(path.join(HERE, 'dist', `${key}-palette.json`), JSON.stringify(Object.fromEntries(map), null, 1));
  const chars = [...html].length;
  console.log(`${key}: ${path.relative(ROOT, out)} · ${Buffer.byteLength(html)} bytes · ${chars} characters · sha256 ${sha(html)} · ${nav.length} topics in the bar · ${map.size} Botanic colours mapped`);
  if (chars > 250000) throw new Error('over the 250,000-character limit of the upload ticket');
}
