#!/usr/bin/env node
/* Orthopaedic Coconut Coir: the Experience TV bundle (Revision 08, 19 Dec 2026).
   One more model in the shared Divine DunlopDreams pipeline, built from the same three verified parts as Botanic V3 and Bio Comfort:
     1. START and HOST: the approved, published Botanic Original Revision 18 bundle (hash-checked below), so the proven Ecwid binding
        (options, price, bag, checkout, folding of the description, phone exclusion, ?ddtv=off, the Classic View machinery) is reused,
        not rewritten. Only these change, each by an exact, counted replacement: the product list of the config, one read-only call
        (options), the page colours (Botanic olive -> the coconut palette of the owner's Affinity master), the words of the box under
        the television, the order of the Classic View's guided selection (size, depth, cover: this mattress has no firmness choice).
     2. ENGINE: the shared V3 engine (botanic-dual-plush/v3/src/engine.js, the one Botanic runs) with the Orthopaedic design of the
        owner's Revision 07 prototype (Orthopaedic-07.html) applied as counted patches, plus the Revision 08 Firm Side & Safe Side rules.
     3. CONTENT: the owner's Revision 08 content (source/owner/content-owner-firm-safe.json), with the corrections listed in fixContent().
   Output: dist/orthopaedic-tv-<20 hex>.js, dist/media/orthopaedic-<20 hex>.<ext>, dist/manifest.json, standard/data/orthopaedic.C.json.
   Usage: node orthopaedic/build-ortho.mjs */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { patchHostHome } from '../botanic-dual-plush/v3/src/host-home.mjs';
import { rev09, FORBIDDEN09 } from './src/r09-content.mjs';
import { patchEngine09, HERO09 } from './src/r09-engine.mjs';
import { rev10 } from './src/r10-content.mjs';
import { patchEngine10 } from './src/r10-engine.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), REPO = path.join(HERE, '..');
const DIST = path.join(HERE, 'dist'), MEDIA = path.join(HERE, 'source', 'media-web');
const KEY = 'orthopaedic', LIVE = 644846882;
const HOST = { src: 'botanic-dual-plush/experience/dist/tv2/botanic-tv-98b1fc000afb7b52177f.js', sha256: '98b1fc000afb7b52177f' };
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
fs.mkdirSync(path.join(DIST, 'media'), { recursive: true });

function once(s, from, to, what) {
  const n = s.split(from).length - 1;
  if (n !== 1) throw new Error(`patch "${what}": expected exactly one match, found ${n}`);
  return s.split(from).join(to);
}
function onceRe(s, re, to, what) {
  const m = s.match(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g')) || [];
  if (m.length !== 1) throw new Error(`patch "${what}": expected exactly one match, found ${m.length}`);
  return s.replace(re, to);
}
/* the V3 stylesheet compiler (botanic-dual-plush/v3/build-v3.mjs): "Nu" -> calc(var(--u)*N), comments and line breaks out */
function css(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[\s:(,\-])(-?\d*\.?\d+)u\b/g, (m, p, n) => p + 'calc(var(--u)*' + n + ')').replace(/\s*\n\s*/g, '').replace(/\s{2,}/g, ' ');
}

/* ---------- content ---------- */
/* the image keys of the owner's prototype -> the files of source/media-web (p-<key> are the prototype's own pictures, owner-* the Revision 08 cutaways) */
const IMG = {};
for (const f of fs.readdirSync(MEDIA)) { const m = /^(?:p-)?([\w-]+)\.(webp|jpg)$/.exec(f); if (m) IMG[m[1]] = f; }
const WIDE = new Set(['macro', '10', '5']);   /* the prototype widens these photographs to the full figure (its hydrate step: class "wide") */

function fixContent(C) {
  const log = [];
  const set = (o, k, v, why) => { if (o[k] === v) return; log.push(`${why}: ${JSON.stringify(o[k])} -> ${JSON.stringify(v)}`); o[k] = v; };
  C.model.key = KEY;   /* the visit's reading place is kept under ddtv-v3:orthopaedic (the prototype's key was coir-rev7) */
  /* 1. the contact page: /contact-us answers 404 on the live site; /contacts is the store's contact page (the owner's decision K7 for Bio) */
  set(C.model, 'contactUrl', 'https://divinedunlop.com/contacts', 'contact page');
  C.research.items.forEach((it) => { if (/contact-us/.test(it.url)) set(it, 'url', 'https://divinedunlop.com/contacts', 'contact page (research)'); });
  /* 2. Revision 08: no "Max" name for 25 cm. The 25 cm core has two coir sections (5 + 3 sheets, not merged): that is what the name says */
  const q25 = C.topics[4].qs[2];
  if (!/25 cm/.test(q25.title)) throw new Error('25 cm question not where expected');
  set(q25, 'title', '25 cm · Two Coir Sections', 'Revision 08 name'); set(q25, 'label', '25 cm • Two Coir Sections', 'Revision 08 name');
  q25.dd.forEach((d) => { if (/Max/.test(d.h)) set(d, 'h', '25 cm • Two Coir Sections', 'Revision 08 name'); });
  C.gallery.forEach((g) => { for (const k of ['title', 'caption', 'alt']) if (g[k] === '25 cm • Max') set(g, k, '25 cm • Two Coir Sections', 'Revision 08 name'); });
  /* 3. the band of the Overview: the owner's two-tone words of Revision 07 (Orthopaedic-07.html), as markup of fixed words only */
  const BAND = ['<span class="matline">Organic Latex</span><span class="creamword">Coconut Coir</span>', '<span class="creamword">Extra Firm</span> Support',
    '<span class="creamword">Custom</span> Made to Order', '<span class="buydirect">Buy Direct</span> from the Manufacturer'];
  C.home.band.forEach((b, i) => { b.html = BAND[i]; });
  C.home.heroAlt = 'Inside the latex and coir core';
  /* 4. Review: firmness is not a choice of this mattress. Both faces are Extra Firm; the helper line names the two faces (Revision 08) */
  C.model.reviewFixed = [{ title: 'Firmness', value: 'Extra Firm', note: 'Coconut Deck Side + Extra Firm Safe Side' }];
  return log;
}

function forbidden(C) {   /* Revision 08: words that must not appear anywhere the customer reads */
  const s = JSON.stringify(C);
  const bad = [/Firm\+/, /Safe Firm/, /Hard Extra Firm/, /soft side/i, /\bMax\b/, /contact-us/, /firmness (score|rating)/i, ...FORBIDDEN09];
  const hits = bad.filter((re) => re.test(s));
  if (hits.length) throw new Error('Revision 08 wording left in the content: ' + hits.join(' '));
}

function routes(C) {   /* every route of the content leads somewhere real */
  const bad = [];
  const ok = (r) => {
    if (!r || typeof r !== 'object' || typeof r.k !== 'string') return false;
    switch (r.k) {
      case 'q': { const t = C.topics[r.t], q = t && t.qs[r.q]; return !!q && (r.tab !== 'dd' || (q.dd && q.dd.length > 0)); }
      case 'study': return !!C.studies[r.i];
      case 'step': return C.model.steps.some((s) => s.role === r.role);
      case 'gal': case 'big': return r.i === -1 || !!C.gallery[r.i];
      case 'external': return /^https:\/\/divinedunlop\.com\//.test(r.url);
      case 'contact': return !!C.model.contactUrl;
      case 'research': return !!C.research;
      case 'all': return !!C.index[r.p || 0];
      case 'home': case 'fit': case 'review': case 'classic': return true;
      case 'firm': return !!C.firmness;
      default: return false;
    }
  };
  const walk = (o, p) => {
    if (Array.isArray(o)) return o.forEach((v, i) => walk(v, p + '[' + i + ']'));
    if (!o || typeof o !== 'object') return;
    if (typeof o.k === 'string' && !ok(o)) bad.push(p + ' ' + JSON.stringify(o));
    for (const [k, v] of Object.entries(o)) walk(v, p + '.' + k);
  };
  walk(C, 'C');
  if (bad.length) throw new Error('routes that lead nowhere:\n' + bad.join('\n'));
}

function compile() {
  const C = JSON.parse(fs.readFileSync(path.join(HERE, 'source', 'owner', 'content-owner-firm-safe.json'), 'utf8'));
  const log = fixContent(C).concat(rev09(C)).concat(rev10(C));
  /* the firmness figures of the owner's page are development values: shown only once confirmed (source/r09/firmness-reference.json) */
  { const ref = JSON.parse(fs.readFileSync(path.join(HERE, 'source', 'r09', 'firmness-reference.json'), 'utf8')); if (ref.verified === true) C.firmness.values = ref.levels; }
  forbidden(C); routes(C);
  /* the pictures: every image key becomes a published file; film ids (fig.clip, clips.*.id) stay ids */
  const used = new Set();
  const pic = (k) => { const f = IMG[k]; if (!f) throw new Error('no picture for key ' + k); used.add(f); return '__BASE__' + f; };
  const walk = (o, parentKey) => {
    if (Array.isArray(o)) { o.forEach((v, i) => { if (typeof v === 'string' && IMG[v] && parentKey !== 'clip') o[i] = pic(v); else walk(v, parentKey); }); return; }
    if (!o || typeof o !== 'object') return;
    if (typeof o.src === 'string' && WIDE.has(o.src)) o.wide = true;
    for (const [k, v] of Object.entries(o)) {
      if (typeof v === 'string') { if (k !== 'clip' && k !== 'id' && IMG[v]) o[k] = pic(v); }
      else walk(v, k);
    }
  };
  walk(C, '');
  C.coverTex = [0, 1, 2, 3].map((i) => pic('cv' + i));   /* the four fabrics, for the swatches of the cover step and of the Classic View */
  const left = JSON.stringify(C).match(/"(?:src|img|thumb|poster|bandPhoto|selPhoto)":"(?!__BASE__|https:)[^"]*"/g);
  if (left) throw new Error('pictures without a file: ' + left.join(' '));
  return { C, used: [...used], log };
}

/* ---------- the engine: V3 with the Orthopaedic design (Revision 07) and the Revision 08 rules ---------- */
function engine(C) {
  let e = fs.readFileSync(path.join(REPO, 'botanic-dual-plush', 'v3', 'src', 'engine.js'), 'utf8');
  const cssText = css(fs.readFileSync(path.join(REPO, 'botanic-dual-plush', 'v3', 'src', 'engine.css'), 'utf8'));
  /* E1. the owner's Revision 07 skin (Orthopaedic-07.html, var skin): Chillax hierarchy, coconut colour roles, the two icons, layout fine-tuning */
  const skin = fs.readFileSync(path.join(HERE, 'source', 'skin-r07.css'), 'utf8') + '\n' + fs.readFileSync(path.join(HERE, 'src', 'ortho.css'), 'utf8') + '\n' + fs.readFileSync(path.join(HERE, 'src', 'ortho-r09.css'), 'utf8') + '\n' + fs.readFileSync(path.join(HERE, 'src', 'ortho-r10.css'), 'utf8');
  e = once(e, '__CSS__', JSON.stringify(cssText + css(skin)), 'css');
  e = once(e, '__DATA__', JSON.stringify(JSON.stringify(C)), 'data');
  /* E2. no Revision 18 product data for this model: the cover swatches take the owner's fabric photographs; no Dual Plush finish drawings */
  e = once(e, 'var D18 = __D18__;', 'var D18 = { covers: (C.coverTex || []).map(function (s) { return { img: s }; }) };   /* Orthopaedic: the swatches are the owner\'s fabric photographs */', 'd18');
  e = once(e, '__FIN__', 'null', 'fin');
  /* E3. two routes of the Revision 07/08 content: the contact page and the two alternative models (NAVIGATION-HANDOFF: "q08.02 must open them") */
  e = once(e, "      if (at.k === 'classic') { if (H.classic) H.classic(); return; }",
    "      if (at.k === 'contact') { if (M.contactUrl) window.open(M.contactUrl, '_blank', 'noopener'); return; }   /* Orthopaedic: the store's contact page, in a new tab */\n" +
    "      if (at.k === 'external') { if (/^https:\\/\\/divinedunlop\\.com\\//.test(at.url || '')) window.open(at.url, '_blank', 'noopener'); return; }   /* another model of the store, in a new tab; the reading place stays */\n" +
    "      if (at.k === 'classic') { if (H.classic) H.classic(); return; }", 'contact + external routes');
  /* E4. this model has no film of its own: no film screen (a stored or typed film route opens the Overview) */
  e = once(e, "      if (k === 'research' && !C.research) S.at = { k: 'home' }, k = 'home';",
    "      if (k === 'research' && !C.research) S.at = { k: 'home' }, k = 'home';\n      if (k === 'film' && !C.film) S.at = { k: 'home' }, k = 'home';", 'no film');
  /* E5. the Overview of Revision 07: A Closer Look instead of the full film, the owner's photograph instead of the preview film */
  e = once(e, "btn('fb dk', 'data-film', IC.pl + 'Watch the Full Film')", "btn('fb dk', a({ k: 'study', i: 0 }), 'A Closer Look')", 'overview button');
  e = once(e, "'<div class=\"pvw\" style=\"left:' + u(O.video.x - 26) + ';top:' + u(O.video.y - 104) + '\">' + preview(O.video) + '</div></section>'",
    HERO09, 'overview photograph (Revision 09: the Explore design)');
  /* E6. the band's two-tone words (fixed markup from the build, never from the shop) */
  e = once(e, "<span><b>' + esc(b.text) + '</b><small>'", "<span><b>' + (b.html || esc(b.text)) + '</b><small>'", 'band 1');
  e = once(e, ": btn('ob', a(b.to), '<b>' + esc(b.text) + '</b>');", ": btn('ob', a(b.to), '<b>' + (b.html || esc(b.text)) + '</b>');", 'band 2-4');
  /* E7. photographs the prototype shows full-width in their figure */
  e = once(e, "var h = '<div class=\"fig ' + (cls || '') + '\"'", "var h = '<div class=\"fig ' + (cls || '') + (f.wide ? ' wide' : '') + '\"'", 'wide figures');
  /* E8. Review (Revision 08): the fixed firmness of both faces, shown, not selectable */
  e = once(e, "      h += '</div>';\n      if (m.length) h += '<div class=\"rs\">",
    "      (M.reviewFixed || []).forEach(function (f) { h += '<div class=\"rr done fx\"><b>' + esc(f.title) + '</b><span>' + esc(f.value) + (f.note ? '<small>' + esc(f.note) + '</small>' : '') + '</span><em class=\"rfx\">Not selectable</em></div>'; });\n" +
    "      h += '</div>';\n      if (m.length) h += '<div class=\"rs\">", 'review fixed firmness');
  /* E9. the Classic View kit: the Revision 18 standard drawings are Botanic's; this model's pickers are its own (src/standard-view.js) */
  const i0 = e.indexOf('    var STD = null, STDL = false;'), i1 = e.indexOf('    /* ---------- start: test addresses ?ddat=<route json> ---------- */');
  if (i0 < 0 || i1 < i0) throw new Error('the standard kit of the V3 engine is not where expected');
  e = e.slice(0, i0) + fs.readFileSync(path.join(HERE, 'src', 'standard-view.js'), 'utf8') + '\n' + e.slice(i1);
  e = once(e, 'H.attach({ S: S, go: go, draw: draw, drawPrice: drawPrice, D: D, art: art, pick: pick });',
    'H.attach({ S: S, go: go, draw: draw, drawPrice: drawPrice, D: D, art: stdArt, pick: stdPick, calc: stdCalc });', 'attach');
  /* E10-E14. Revision 09: the firmness guide and the Explore design (src/r09-engine.mjs) */
  e = patchEngine09(e, once, C);
  /* E15. Revision 10: the depth selection as the owner's three pictures (src/r10-engine.mjs) */
  e = patchEngine10(e, once);
  e = once(e, '  /* BOTANIC EXPERIENCE, VERSION 3', '  /* ORTHOPAEDIC COCONUT COIR (Revision 09) on the shared V3 engine: every Orthopaedic change is a counted patch of orthopaedic/build-ortho.mjs.\n     BOTANIC EXPERIENCE, VERSION 3', 'engine header');
  if (/__(CSS|DATA|D18|FIN|STANDARD_VIEW)__/.test(e)) throw new Error('a placeholder is left in the engine');
  return e;
}

/* ---------- start and host: Botanic Original Revision 18 ---------- */
function startHost() {
  const buf = fs.readFileSync(path.join(REPO, HOST.src));
  if (!sha(buf).startsWith(HOST.sha256)) throw new Error('the parent bundle is not the approved one: ' + HOST.src);
  const src = buf.toString('utf8');
  const iEngine = src.indexOf('\n  /* Revision 17: THE EXPERIENCE TV AS APPROVED');
  const iHost = src.search(/\/\* Botanic (Dual Plush )?Experience: the host of the television/);
  if (iEngine < 0 || iHost < 0) throw new Error('cannot find the engine / host boundaries');
  if (!/\}\)\(\);\s*$/.test(src.slice(0, iHost))) throw new Error('unexpected end of the start part');
  let start = src.slice(0, iEngine), host = src.slice(iHost);

  start = onceRe(start, /^\/\*[\s\S]*?\*\/\n/, `/* Orthopaedic Coconut Coir Experience TV (Revision 08, Firm Side & Safe Side). Built by orthopaedic/build-ortho.mjs from the approved
   Botanic Original Revision 18 start and host (${path.basename(HOST.src)}, sha256 ${sha(buf).slice(0, 16)}) and the shared V3 engine with the
   owner's Orthopaedic design. Ecwid stays the executor: options, price, bag and checkout are the shop's own. Starts only on the listed
   product, never on phones. ?ddtv=off switches it off. */\n`, 'header');
  start = onceRe(start, /window\.__DDTVX_CONFIG = window\.__DDTVX_CONFIG \|\| \{[\s\S]*?\};/,
    `window.__DDTVX_CONFIG = window.__DDTVX_CONFIG || { version: "__VERSION__", products: [${LIVE}], phoneMaxShortSide: 600,\n    base: base, fontCss: "https://api.fontshare.com/v2/css?f[]=chillax@400,500,600&display=swap" };`, 'config');

  /* H1. the shop's own choices of an option, read only (the same call as V3 and Bio) */
  host = once(host, 'shop: shop, addToBag: addToBag, checkout: checkout,',
    "options: function (role) { var s = ROLE[role] ? selectFor(role) : null; if (!s) return []; var o = [], i, t; for (i = 0; i < s.options.length; i++) { t = txt(s.options[i]); if (!t || s.options[i].disabled || /^please\\s+choose/i.test(t) || /contact\\s+us/i.test(t)) continue; var b = t.replace(/\\s*\\([+\u2212-][^)]*\\)\\s*$/, ''), m = /\\(\\s*([+\u2212-])\\s*([^)]*)\\)\\s*$/.exec(t), v = m && !/%/.test(m[2]) ? ddNum(m[2]) : NaN; o.push({ text: b, mod: m && v === v ? (m[1] === '+' ? v : -v) : (m ? null : 0), key: role === 'firmness' ? shopKey('firmness', b) : null }); } return o; },\n      shop: shop, addToBag: addToBag, checkout: checkout,", 'options');
  /* H2. no start-up animation (V3): the Overview is the start */
  host = onceRe(host, /if \(!ignited && !\(global\.navigator && global\.navigator\.webdriver\)[^\n]*__ignite\(\);[^\n]*\n/,
    '/* Version 3: the start-up animation is not played; the Overview is the start */\n', 'no ignition');
  host = onceRe(host, /firstTime: function \(\) \{ if \(ignited\) return false; ignited = true; return true; \},[^\n]*\n/,
    'firstTime: function () { return false; },   // Version 3: no start-up animation\n', 'firstTime');
  if (/__ignite\s*\(/.test(host)) throw new Error('the host still starts the ignition');
  /* H3. the Classic View's way home (Botanic Dual Plush and Bio): the Home icon and the name open the Interactive View at its start */
  host = patchHostHome(host, once);
  /* H4. the two views' names (V3 words) */
  host = onceRe(host, /function infoHtml\(inStd\) \{[\s\S]*?\n  \}\n/, `function infoHtml(inStd) {
    if (inStd) return '<div class="ddtv-sw__t"><p class="ddtv-info__h">You are in the Classic View</p><p>The full page: every detail, every question in a menu and the drop-down selectors beside the text. Prefer a guided screen? The Interactive View shows the same mattress and the same choices.</p></div>';
    var tv = '<div class="ddtv-info__c"><b>Interactive View</b>The guided way: explore the answers and make your choices in one screen.</div>',
        sd = '<div class="ddtv-info__c"><b>Classic View</b>The full page: drop-down selectors beside the text and all the information in menus.</div>';
    return '<p class="ddtv-info__h">You are in the Interactive View</p><div class="ddtv-info__g">' + tv + sd + '</div><p>' + BOTH + '</p>';
  }\n`, 'info words');
  host = onceRe(host, /to\.textContent = 'Open the Standard (Product View|Module)';/, "to.textContent = 'Open the Classic View';", 'button 1');
  host = onceRe(host, /bk\.textContent = 'Open the (Optimised Preview|Compact Module)';/, "bk.textContent = 'Open the Interactive View';", 'button 2');
  /* H5. the shop's own picture gallery is kept in the page, out of sight, under the television (as Bio); the television has its own gallery */
  host = once(host, 'html.ddtv-on .product-details__sidebar,html.ddtv-on .details-product-share{', 'html.ddtv-on .product-details__gallery,html.ddtv-on .product-details__sidebar,html.ddtv-on .details-product-share{', 'gallery');
  /* H6. the page around the television in the coconut palette (the host's rules themselves are unchanged) */
  const PAL = [['#6E8601', '#200D03'], ['#566901', '#3C2313'], ['#FBFBED', '#FAF7ED'], ['#D6CFBC', '#D1C3B8'], ['#FEFEF6', '#FFFFFF'], ['#384442', '#3C2313'], ['#2E3633', '#200D03'],
    ['rgba(24,29,27,.96)', 'rgba(32,13,3,.96)'], ['rgba(251,251,237,.88)', 'rgba(250,247,237,.88)'], ['rgba(46,54,51,.86)', 'rgba(32,13,3,.86)'], ['rgba(251,251,237,.5)', 'rgba(250,247,237,.5)'], ['rgba(254,254,246,.42)', 'rgba(255,255,255,.42)']];
  const iCss = host.indexOf('var PAGE_CSS ='), jCss = host.indexOf('function pageStyle()');
  if (iCss < 0 || jCss < iCss) throw new Error('PAGE_CSS not found');
  let pageCss = host.slice(iCss, jCss);
  for (const [a, b] of PAL) pageCss = pageCss.split(a).join(b);
  { const OK = new Set(['#200D03', '#3C2313', '#FAF7ED', '#D1C3B8', '#FFFFFF', '#F3E8C9', '#E7E3E2', '#594030', '#543620']);
    const left = (pageCss.match(/#[0-9A-Fa-f]{6}\b/g) || []).filter((c) => !OK.has(c.toUpperCase()));
    if (left.length) throw new Error('page colours not mapped to the coconut palette: ' + [...new Set(left)].join(' ')); }
  host = host.slice(0, iCss) + pageCss + host.slice(jCss);
  /* H7. the Classic View's order card and "ready" bag button (Botanic green) in the coconut palette */
  for (const NAME of ['DDO_CSS = ', 'DDG_CSS = ']) {
    const i = host.indexOf(NAME), j = host.indexOf("';\n", i); if (NAME === 'DDG_CSS = ' && i < 0) continue; if (i < 0 || j < 0) throw new Error(NAME + 'not found');
    const DDO = { '#3E6B1F': '#200D03', '#2F5416': '#3C2313', 'rgba(62,107,31,.28)': 'rgba(32,13,3,.28)', '#26331A': '#200D03', 'rgba(38,51,26,.10)': 'rgba(32,13,3,.10)',
      '#33412A': '#3C2313', '#D5DCC8': '#E7E3E2', '#4B5440': '#594030', '#5A5A44': '#594030', '#8A9477': '#D1C3B8', '#4B4732': '#594030', '#C9DDA8': '#F3E8C9' };
    let blk = host.slice(i, j); for (const [f, t] of Object.entries(DDO)) blk = blk.split(f).join(t);
    if (/#(3E6B1F|2F5416|26331A|33412A|4B5440|4B4732|C9DDA8)|rgba\((62,107,31|38,51,26)/.test(blk)) throw new Error('a Botanic colour is left in ' + NAME);
    host = host.slice(0, i) + blk + host.slice(j);
  }
  /* H8. the Classic View's guided selection: this mattress has three choices (size, depth, cover); firmness is fixed (Extra Firm, both faces) */
  host = once(host, "var STD_ORDER = ['size', 'firmness', 'depth', 'cover'];", "var STD_ORDER = ['size', 'depth', 'cover'];   /* Orthopaedic: firmness is fixed, both faces Extra Firm */", 'std order');
  host = onceRe(host, /\/\* Botanic (Dual Plush )?Experience: the host of the television/, '/* Orthopaedic Coconut Coir Experience: the host of the television (Botanic Revision 18 host, reused; see orthopaedic/build-ortho.mjs for every change)', 'host header');
  return { start, host, parentSha: sha(buf) };
}

/* ---------- build ---------- */
const { C, used, log } = compile();
const { start, host, parentSha } = startHost();
let js = start + engine(C) + '})();\n' + host;
js = once(js, '__VERSION__', sha(js).slice(0, 10), 'version');
/* publication names: the media host stores a file as <stem>-<first 20 hex of its sha256>.<ext>; a job publishes it as orthopaedic.<ext> */
const pub = new Map();
for (const f of used) { const buf = fs.readFileSync(path.join(MEDIA, f)); pub.set(f, `${KEY}-${sha(buf).slice(0, 20)}${path.extname(f)}`); }
for (const [f, to] of pub) js = js.split('__BASE__' + f).join('__BASE__' + to);
if (/__BASE__(?!orthopaedic-[0-9a-f]{20}\.(webp|jpg))/.test(js.split("split('__BASE__')").join(''))) throw new Error('a picture is left without its published name');
{ let cj = JSON.stringify(C); for (const [f, to] of pub) cj = cj.split('__BASE__' + f).join('__BASE__' + to);
  fs.mkdirSync(path.join(HERE, 'standard', 'data'), { recursive: true }); fs.writeFileSync(path.join(HERE, 'standard', 'data', KEY + '.C.json'), cj); }
const name = `${KEY}-tv-${sha(js).slice(0, 20)}.js`;
for (const f of fs.readdirSync(DIST)) if (/^orthopaedic-tv-[0-9a-f]{20}\.js$/.test(f)) fs.unlinkSync(path.join(DIST, f));
fs.writeFileSync(path.join(DIST, name), js);
for (const f of fs.readdirSync(path.join(DIST, 'media'))) if (![...pub.values()].includes(f)) fs.unlinkSync(path.join(DIST, 'media', f));
for (const [f, to] of pub) fs.copyFileSync(path.join(MEDIA, f), path.join(DIST, 'media', to));
const nq = C.topics.reduce((n, t) => n + t.qs.length, 0);
const manifest = { model: KEY, product: LIVE, tv: name, bytes: Buffer.byteLength(js), sha256: sha(js), parent: { src: HOST.src, sha256: parentSha },
  media: Object.fromEntries([...pub].map(([f, to]) => [f, to])), topics: C.topics.length, questions: nq, gallery: C.gallery.length, studies: C.studies.length, contentFixes: log };
fs.writeFileSync(path.join(DIST, 'manifest.json'), JSON.stringify(manifest, null, 1));
console.log(`${KEY}: ${name} (${(js.length / 1024).toFixed(0)} KB) · ${C.topics.length} topics · ${nq} questions · ${C.gallery.length} photos · ${C.studies.length} studies · ${pub.size} media files`);
log.forEach((l) => console.log('  fix: ' + l));
