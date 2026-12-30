#!/usr/bin/env node
/* The six natural latex pillows (Classic 645868022, Bio Anatomic 670336274, Classic Thin 670249293, King 670336950, Super King 670344884, Baby 670346291): their Experience TV bundles.
   The same pipeline as the toppers, one build for the six:
     1. START and HOST: the approved Botanic Original Revision 18 bundle (hash-checked), changed only by exact, counted replacements;
     2. ENGINE: the shared V3 engine with Ambient's counted patches, then the pillows' own (src/pillow-patches.mjs);
     3. CONTENT: src/content.mjs; what differs between the six stands in src/models.mjs and in OWN of the content;
     4. COLOUR: each pillow's own palette, by role, in the finished file (painter() in src/models.mjs).
   Output per model: dist/<key>/pillow-<key>.js, media/, manifest.json, and standard/data/<key>.C.json for the Classic View. The published name pillow-tv-<hash>.js is given by make.sh.
   Usage: node pillows/build-pillows.mjs [key ...] */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { patchHostHome } from '../botanic-dual-plush/v3/src/host-home.mjs';
import { content, alts, FORBIDDEN } from './src/content.mjs';
import { MODELS, painter } from './src/models.mjs';
import { patchPillow, patchPillowHost } from './src/pillow-patches.mjs';
import { patchEngine } from '../ambient/src/engine-patches.mjs';
import { liveCss } from '../ambient/src/live-figure.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), REPO = path.join(HERE, '..');
const AMB = path.join(REPO, 'ambient');
const HOST = { src: 'botanic-dual-plush/experience/dist/tv2/botanic-tv-98b1fc000afb7b52177f.js', sha256: '98b1fc000afb7b52177f' };
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');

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

function build(KEY) {
const M = MODELS[KEY], LIVE = M.live, DIST = path.join(HERE, 'dist', KEY), MEDIA = path.join(HERE, 'source', KEY), paint = painter(KEY);
fs.mkdirSync(path.join(DIST, 'media'), { recursive: true });
/* ---------- content ---------- */
const IMG = {}, SHARED = path.join(HERE, 'source', 'shared'), at = (f) => (fs.existsSync(path.join(MEDIA, f)) ? path.join(MEDIA, f) : path.join(SHARED, f));
for (const d of [SHARED, MEDIA]) for (const f of fs.readdirSync(d)) { const m = /^([\w-]+)\.(webp|jpg)$/.exec(f); if (m) IMG[m[1]] = f; }

function forbidden(C) {   /* the words of the customer's screens only: no addresses, ids or colours */
  const words = []; const walk = (o, k) => { if (typeof o === 'string') { if (!['src', 'img', 'thumb', 'poster', 'file', 'url', 'key', 'pic', 'pos', 'id', 'kind', 'role', 'k'].includes(k)) words.push(/^(alt|figAlt|heroAlt)$/.test(k) ? o.replace(/orthopaedic /gi, '') : o); }   /* "orthopaedic" may stand in a picture's description only (owner) */ else if (Array.isArray(o)) o.forEach((x) => walk(x, k)); else if (o && typeof o === 'object') for (const [a, b] of Object.entries(o)) walk(b, a); };
  walk(C, '');
  const hits = []; for (const re of FORBIDDEN) for (const w of words) if (re.test(w)) hits.push(re + ' in ' + JSON.stringify(w.slice(0, 90)));
  if (hits.length) throw new Error('words held by the briefs are in the content:\n' + hits.join('\n'));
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
      case 'film': return !!C.film;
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
  const C = content(KEY), models = Object.fromEntries(Object.entries(MODELS).map(([k, m]) => [k, m.url]));
  C.fit.items.forEach((it) => { if (it.more) it.more = [].concat(it.more).map((m) => { if (!models[m.model]) throw new Error('no address for ' + m.model); return { text: m.text, to: { k: 'external', url: models[m.model] } }; }); });
  forbidden(C); routes(C);
  const used = new Set();
  const pic = (k) => { const f = IMG[k]; if (!f) throw new Error('no picture for key ' + k); used.add(f); return '__BASE__' + f; };
  const PK = new Set(['src', 'img', 'thumb', 'poster', 'bandPhoto', 'selPhoto', 'heroPhoto', 'classicPhoto', 'pic']);
  const walk = (o) => { if (Array.isArray(o)) return o.forEach(walk); if (!o || typeof o !== 'object') return; for (const [k, v] of Object.entries(o)) { if (typeof v === 'string') { if (PK.has(k)) o[k] = pic(v); } else walk(v); } };
  walk(C);
  C.coverTex = [0, 1, 2, 3].map((i) => pic('cv' + i));
  return { C, used: [...used] };
}

/* ---------- the engine ---------- */
function engine(C) {
  const V3 = path.join(REPO, 'botanic-dual-plush', 'v3', 'src'), read = (...p) => fs.readFileSync(path.join(...p), 'utf8');
  let e = read(V3, 'engine.js');
  e = once(e, '__CSS__', JSON.stringify(css(read(V3, 'engine.css')) + css(read(AMB, 'source', 'skin-ambient.css') + '\n' + liveCss('.lvf', 'u') + read(AMB, 'src', 'ambient.css') + read(HERE, 'src', 'pillows.css'))), 'css');
  e = once(e, '__DATA__', JSON.stringify(JSON.stringify(C)), 'data');
  const i0 = e.indexOf('    var STD = null, STDL = false;'), i1 = e.indexOf('    /* ---------- start: test addresses ?ddat=<route json> ---------- */');
  if (i0 < 0 || i1 < i0) throw new Error('the standard kit of the V3 engine is not where expected');
  e = e.slice(0, i0) + read(HERE, 'src', 'standard-view.js') + '\n' + e.slice(i1);
  e = once(e, 'H.attach({ S: S, go: go, draw: draw, drawPrice: drawPrice, D: D, art: art, pick: pick });',
    'H.attach({ S: S, go: go, draw: draw, drawPrice: drawPrice, D: D, art: stdArt, pick: stdPick, calc: stdCalc });', 'attach');
  e = patchPillow(patchEngine(e, once), once);
  e = once(e, '  /* BOTANIC EXPERIENCE, VERSION 3', '  /* A PILLOW on the shared V3 engine: every change is a counted patch of ambient/src/engine-patches.mjs and pillows/src/pillow-patches.mjs.\n     BOTANIC EXPERIENCE, VERSION 3', 'engine header');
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

  start = onceRe(start, /^\/\*[\s\S]*?\*\/\n/, `/* ${M.name} (natural latex pillow) Experience TV. Built by pillows/build-pillows.mjs from the approved Botanic Original Revision 18 start and host
   (${path.basename(HOST.src)}, sha256 ${sha(buf).slice(0, 16)}) and the shared V3 engine. Ecwid stays the executor: options, price, bag and
   checkout are the shop's own. Starts only on the listed product, never on phones. ?ddtv=off switches it off. */\n`, 'header');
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
    if (inStd) return '<div class="ddtv-sw__t"><p class="ddtv-info__h">You are in the Classic View</p><p>The full page: every detail, every question in a menu and the drop-down selectors beside the text. Prefer a guided screen? The Interactive View shows the same pillow and the same choices.</p></div>';
    var tv = '<div class="ddtv-info__c"><b>Interactive View</b>The guided way: explore the answers and make your choices in one screen.</div>',
        sd = '<div class="ddtv-info__c"><b>Classic View</b>The full page: drop-down selectors beside the text and all the information in menus.</div>';
    return '<p class="ddtv-info__h">You are in the Interactive View</p><div class="ddtv-info__g">' + tv + sd + '</div><p>' + BOTH + '</p>';
  }\n`, 'info words');
  host = onceRe(host, /to\.textContent = 'Open the Standard (Product View|Module)';/, "to.textContent = 'Open the Classic View';", 'button 1');
  host = onceRe(host, /bk\.textContent = 'Open the (Optimised Preview|Compact Module)';/, "bk.textContent = 'Open the Interactive View';", 'button 2');
  /* H5. the shop's own picture gallery is kept in the page, out of sight, under the television (as Bio); the television has its own gallery */
  host = once(host, 'html.ddtv-on .product-details__sidebar,html.ddtv-on .details-product-share{', 'html.ddtv-on .product-details__gallery,html.ddtv-on .product-details__sidebar,html.ddtv-on .details-product-share{', 'gallery');
  /* H6. the page around the television in the Ambient palette (the host's rules themselves are unchanged) */
  const PAL = [['#6E8601', '#234C68'], ['#566901', '#2D5E7D'], ['#FBFBED', '#F7FAFB'], ['#D6CFBC', '#D2E4EA'], ['#FEFEF6', '#FFFFFF'], ['#384442', '#2D5E7D'], ['#2E3633', '#234C68'],
    ['rgba(24,29,27,.96)', 'rgba(35,76,104,.96)'], ['rgba(251,251,237,.88)', 'rgba(247,250,251,.88)'], ['rgba(46,54,51,.86)', 'rgba(35,76,104,.86)'], ['rgba(251,251,237,.5)', 'rgba(247,250,251,.5)'], ['rgba(254,254,246,.42)', 'rgba(255,255,255,.42)']];
  const iCss = host.indexOf('var PAGE_CSS ='), jCss = host.indexOf('function pageStyle()');
  if (iCss < 0 || jCss < iCss) throw new Error('PAGE_CSS not found');
  let pageCss = host.slice(iCss, jCss);
  for (const [a, b] of PAL) pageCss = pageCss.split(a).join(b);
  { const OK = new Set(['#234C68', '#2D5E7D', '#F7FAFB', '#D2E4EA', '#DDEBED', '#FFFFFF', '#6E91AA', '#008CB4']);
    const left = (pageCss.match(/#[0-9A-Fa-f]{6}\b/g) || []).filter((c) => !OK.has(c.toUpperCase()));
    if (left.length) throw new Error('page colours not mapped to the Ambient palette: ' + [...new Set(left)].join(' ')); }
  host = host.slice(0, iCss) + pageCss + host.slice(jCss);
  /* H7. the Classic View's order card and "ready" bag button (Botanic green) in the Ambient palette */
  for (const NAME of ['DDO_CSS = ', 'DDG_CSS = ']) {
    const i = host.indexOf(NAME), j = host.indexOf("';\n", i); if (NAME === 'DDG_CSS = ' && i < 0) continue; if (i < 0 || j < 0) throw new Error(NAME + 'not found');
    const DDO = { '#3E6B1F': '#234C68', '#2F5416': '#2D5E7D', 'rgba(62,107,31,.28)': 'rgba(35,76,104,.28)', '#26331A': '#234C68', 'rgba(38,51,26,.10)': 'rgba(35,76,104,.10)',
      '#33412A': '#2D5E7D', '#D5DCC8': '#DDEBED', '#4B5440': '#2D5E7D', '#5A5A44': '#2D5E7D', '#8A9477': '#D2E4EA', '#4B4732': '#2D5E7D', '#C9DDA8': '#D2E4EA' };
    let blk = host.slice(i, j); for (const [f, t] of Object.entries(DDO)) blk = blk.split(f).join(t);
    if (/#(3E6B1F|2F5416|26331A|33412A|4B5440|4B4732|C9DDA8)|rgba\((62,107,31|38,51,26)/.test(blk)) throw new Error('a Botanic colour is left in ' + NAME);
    host = host.slice(0, i) + blk + host.slice(j);
  }
  /* H8. the Classic View's guided selection in the order of the briefs: size, depth, firmness, cover */
  host = once(host, "var STD_ORDER = ['size', 'firmness', 'depth', 'cover'];", "var STD_ORDER = " + JSON.stringify([...(M.support ? ['firmness'] : []), 'cover']).replace(/"/g, "'") + ";", 'std order');
  host = patchPillowHost(host, once, M);
  host = onceRe(host, /\/\* Botanic (Dual Plush )?Experience: the host of the television/, '/* Pillow Experience: the host of the television (Botanic Revision 18 host, reused; see pillows/build-pillows.mjs for every change)', 'host header');
  return { start, host, parentSha: sha(buf) };
}

/* ---------- build ---------- */
const { C, used } = compile();
const { start, host, parentSha } = startHost();
let js = paint(start + engine(C) + '})();\n' + host);
js = once(js, '__VERSION__', sha(js).slice(0, 10), 'version');
/* publication names: the media host stores a file as <stem>-<first 20 hex of its sha256>.<ext>; a job publishes it as <key>.<ext> */
const pub = new Map();
/* one picture, one address: what Ambient already serves keeps Ambient's name, everything else is pillow-<hash> (the same picture on two pillows is one file) */
const AMB_LIVE = new Set(JSON.parse(fs.readFileSync(path.join(REPO, 'toppers', 'fixtures', 'ambient-media.json'), 'utf8')).files);
for (const f of used) { const h = sha(fs.readFileSync(at(f))), end = `-${h.slice(0, 20)}${path.extname(f)}`; pub.set(f, (AMB_LIVE.has('ambient' + end) ? 'ambient' : 'pillow') + end); }
for (const [f, to] of pub) js = js.split('__BASE__' + f).join('__BASE__' + to);
if (new RegExp('__BASE__(?!(ambient|pillow)-[0-9a-f]{20}\\.(webp|jpg))').test(js.split("split('__BASE__')").join(''))) throw new Error('a picture is left without its published name');
{ let cj = paint(JSON.stringify(C)); for (const [f, to] of pub) cj = cj.split('__BASE__' + f).join('__BASE__' + to);
  fs.mkdirSync(path.join(HERE, 'standard', 'data'), { recursive: true }); fs.writeFileSync(path.join(HERE, 'standard', 'data', KEY + '.C.json'), cj); fs.writeFileSync(path.join(HERE, 'standard', 'data', KEY + '.alts.json'), JSON.stringify(alts(KEY), null, 1)); }
const name = `pillow-tv-${sha(js).slice(0, 20)}.js`;
for (const f of fs.readdirSync(DIST)) if (/-tv-[0-9a-f]{20}\.js$/.test(f)) fs.unlinkSync(path.join(DIST, f));
fs.writeFileSync(path.join(DIST, name), js);
for (const f of fs.readdirSync(path.join(DIST, 'media'))) if (![...pub.values()].includes(f)) fs.unlinkSync(path.join(DIST, 'media', f));
for (const [f, to] of pub) fs.copyFileSync(at(f), path.join(DIST, 'media', to));
const nq = C.topics.reduce((n, t) => n + t.qs.length, 0);
const manifest = { model: 'pillow', key: KEY, product: LIVE, tv: name, bytes: Buffer.byteLength(js), sha256: sha(js), parent: { src: HOST.src, sha256: parentSha },
  media: Object.fromEntries([...pub].map(([f, to]) => [f, to])), topics: C.topics.length, questions: nq, gallery: C.gallery.length, studies: C.studies.length };
fs.writeFileSync(path.join(DIST, 'manifest.json'), JSON.stringify(manifest, null, 1));
console.log(`${KEY}: ${name} (${(js.length / 1024).toFixed(0)} KB) · ${C.topics.length} topics · ${nq} questions · ${C.gallery.length} photos · ${C.studies.length} studies · ${pub.size} media files`);

}
for (const k of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(MODELS)) build(k);
