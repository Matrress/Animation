#!/usr/bin/env node
/* BOTANIC DUAL PLUSH — Experience TV build.
   Derives the Dual Plush television from the published Botanic Original television (source/botanic-tv-2b5c47ed4c007268dca3.js),
   so the protected architecture (loader contract, Shadow DOM, Ecwid binding, bag and checkout path) is inherited unchanged.
   Every change is an explicit, asserted patch: a patch whose anchor is not found exactly as often as expected stops the build.
   Output: dist/botanic-dual-plush-tv-<20 hex>.js (the name the site loader accepts: /^[a-z][a-z0-9-]{0,45}-[0-9a-f]{20}\.js$/).
   Usage: node build.mjs            (no dependencies; Node 18+) */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import * as C from './src/content.mjs';
import { TV_PATCHES, HOST_PATCHES, TEXT_SWEEP } from './src/patches.tv.mjs';
import { PALETTE, RGBA, TOPIC_COLOURS } from './src/palette.mjs';
import { applyRev16 } from './src/rev16.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'source/botanic-tv-2b5c47ed4c007268dca3.js');
const SRC_SHA = '2b5c47ed4c007268dca33bef3e1abc7e872970d549a5a3b46eb48422464c2be0';
const NATIVE = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/native-options.json'), 'utf8'));
const THEME = fs.readFileSync(path.join(ROOT, 'src/theme.css'), 'utf8');
const ANALYTICS = fs.readFileSync(path.join(ROOT, 'src/analytics.js'), 'utf8');
const MODEL = 'botanic-dual-plush';

const fail = (m) => { console.error('BUILD STOPPED: ' + m); process.exit(1); };
const src = fs.readFileSync(SRC, 'utf8');
if (crypto.createHash('sha256').update(src).digest('hex') !== SRC_SHA) fail('the Botanic source bundle is not the reviewed one (sha256 differs)');

/* ---------- 1. the three literals of the bundle: CSS, MARKUP, DATA ---------- */
const lines = src.split('\n');
function litIndex(name) { const i = lines.findIndex((l) => l.startsWith('  var ' + name + ' = "')); if (i < 0) fail('literal ' + name + ' not found'); return i; }
function readLit(name) { const l = lines[litIndex(name)]; return JSON.parse(l.slice(l.indexOf('"'), l.lastIndexOf('"') + 1)); }
function writeLit(name, value) { lines[litIndex(name)] = '  var ' + name + ' = ' + JSON.stringify(value) + ';'; }
let CSS = readLit('CSS'), MARKUP = readLit('MARKUP');
const D = JSON.parse(readLit('DATA'));

/* ---------- 2. the native options: the only source for sizes, depths, mixes, covers, finishes ---------- */
const opt = (re) => { const o = NATIVE.options.find((x) => re.test(x.name)); if (!o) fail('native option ' + re + ' missing'); return o; };
const oSize = opt(/^size$/i), oDepth = opt(/^depth$/i), oFirm = opt(/^firmness$/i), oCover = opt(/^covers$/i), oFinish = opt(/^cover finish$/i);
const purchasable = (o) => o.choices.filter((c) => !/contact\s+us/i.test(c.text));
const dims = (t) => { const m = String(t).match(/(\d{2,3})\s*[x×]\s*(\d{2,3})/); return m ? [+m[1], +m[2]] : null; };
const sizes = purchasable(oSize).map((c) => { const d = dims(c.text); if (!d) fail('size without dimensions: ' + c.text);
  const name = c.text.replace(/[:–-]?\s*\d{2,3}\s*[x×]\s*\d{2,3}.*$/, '').replace(/\s+$/, '');
  return { label: c.text, dims: d, mod: c.priceModifier, name: name || c.text }; });
const depths = oDepth.choices.map((c) => {
  const cm = (c.text.match(/(\d{2})\s*cm/i) || [])[1]; if (!cm) fail('depth without cm: ' + c.text);
  const comp = c.text.replace(/^.*?cm\.?\s*-\s*/, '').replace(/\s+(Balanced|Deep).*$/i, '').replace(/\s+/g, ' ').trim();   // quoted from the shop's own option
  const name = (c.text.match(/(Balanced Plush Depth|Deep Plush Comfort)/i) || [])[1] || (cm + ' cm');
  const inch = (cm / 2.54).toFixed(1);
  const desc = (/balanced/i.test(name) ? 'The balanced profile of the mattress-and-topper system.' : 'A deeper system with more natural latex, for a deeper comfort profile.') + ' As listed in the shop: ' + comp + '.';
  const dp = C.DEPTHS.find((x) => x.cm === +cm); if (!dp) fail('depth ' + cm + ' cm is not an approved Dual Plush depth');
  const mm = c.text.match(/(\d{2})\s*cm\.?\s*latex\s*mattress\s*\+\s*(\d{1,2})\s*cm\.?\s*latex\s*topper/i);   // C3: the shop's text must say the same composition
  if (!mm || +mm[1] !== dp.mat || +mm[2] !== dp.top) fail('the shop\'s depth ' + cm + ' cm does not state ' + dp.mat + ' + ' + dp.top + ' cm: ' + c.text);
  const desc2 = dp.mat + ' cm support mattress + ' + dp.top + ' cm comfort topper. ' + (/balanced/i.test(name) ? 'A balanced profile with a clear sense of support.' : 'More natural latex above and below, for a deeper comfort.');
  return { cm, inch: 'cm · ' + inch + ' in', name, desc: desc2, mat: dp.mat, top: dp.top, mod: c.priceModifier, native: c.text };
});
if (oFirm.choices.length !== C.MIXES.length) fail('the shop has ' + oFirm.choices.length + ' firmness options, the television knows ' + C.MIXES.length);
const tests = [/medium\W+soft/i, /^\W*2\W*firm\W+medium/i, /extra\s*firm\W+firm/i];
C.MIXES.forEach((m, i) => { if (!tests[i].test(oFirm.choices[i].text)) fail('firmness option ' + (i + 1) + ' is not ' + m.key + ': ' + oFirm.choices[i].text);
  if (oFirm.choices[i].priceModifier !== m.mod) fail('mix ' + m.key + ' modifier differs from the shop'); });
const covers = D.covers.map((c, i) => Object.assign({}, c, { mod: oCover.choices[i].priceModifier }));
if (!/cotton$/i.test(oCover.choices[0].text) || !/wool/i.test(oCover.choices[1].text) || !/aloe/i.test(oCover.choices[2].text) || !/cashmere/i.test(oCover.choices[3].text)) fail('cover order differs');
C.FINISHES.forEach((f, i) => { const t = oFinish.choices[i].text; if (!(i === 0 ? /separate/i : /under one cover/i).test(t)) fail('finish ' + i + ' is not ' + f.name + ': ' + t); });
/* Custom Made: the figure is shown only when the five option sets are free combinations (no Ecwid combinations restrict them) */
const counts = [sizes.length, depths.length, oFirm.choices.length, oCover.choices.length, oFinish.choices.length];
const total = counts.reduce((a, b) => a * b, 1);
if (NATIVE.combinations !== 0) fail('the product has combinations: the 1,056 figure must be re-validated');
if (total !== 1056) fail('configuration count is ' + total + ', the approved copy says 1,056');

/* ---------- 3. DATA: the Dual Plush content over the shared engineering chapters ---------- */
const deep = (o, fn) => typeof o === 'string' ? fn(o) : Array.isArray(o) ? o.map((x) => deep(x, fn)) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, deep(v, fn)])) : o;
const rename0 = (s) => s.replace(/including size, height, firmness level and cover material/g, 'including size, depth, firmness mix and covers').replace(/Botanic Original/g, 'Botanic Dual Plush').replace(/\bBotanic\b(?! Dual)/g, 'Botanic Dual Plush').replace(/Botanic Dual Plush Dual Plush/g, 'Botanic Dual Plush').replace(/Botanic Dual Plush mattress\b/g, 'Botanic Dual Plush').replace(/Size, height, firmness and cover selection are/g, 'Size, depth, firmness mix and covers are');
/* Revision 07: the owner asked for human language. The inherited Botanic sentences that sound like a machine are said plainly (the facts are unchanged). */
const PLAIN = [
  [/a natural material used with engineering precision/g, 'a natural material made with great precision'],
  [/Adaptation is the fine tuning regulated according to your body weight and proportions/g, 'Adaptation is the fine tuning, matched to your body weight and proportions'],
  [/This is why the firmness regulation system is based on body weight – it ensures that both forces are correctly calibrated for your specific load/g, 'This is why firmness is chosen by body weight – it makes sure both forces are in the right balance for your own load'],
  [/allows us to regulate it through clear anatomical and orthopaedic rules/g, 'allows us to shape it by clear anatomical and orthopaedic rules'],
  [/combined with engineered ventilation channels/g, 'combined with built-in ventilation channels'],
  [/far more engineering accuracy than other foams/g, 'far more accuracy than other foams'],
  [/Engineered for deep, natural sleep/g, 'Made for deep, natural sleep'],
  [/your firmness regulation and your natural sleep comfort/g, 'your firmness and your natural sleep comfort'],
  [/Firmness regulates Support\./g, 'Firmness sets the Support.']
];
const rename = (s) => PLAIN.reduce((t, [re, to]) => t.replace(re, to), rename0(s));
const chap = (id) => D.chapters.find((c) => c.id === id);
const keep = (id, fn) => { const c = deep(chap(id), rename); if (fn) fn(c); return c; };
const drop = (c, ...ids) => { c.panels = c.panels.filter((p) => !ids.includes(p.id)); };
const KG = /\b\d+\s*(–|-|to)?\s*\d*\s*kg\b/i;

const certs = keep('certs'), warr = keep('warranty');
const quality = { id: 'quality', label: 'Quality', head: C.QUALITY.head, media: 'Durability under pressure', panels: [
  { id: 'overview', kind: 'quality', label: 'Overview', title: C.QUALITY.head.title, sub: C.QUALITY.head.sub, groups: [] },
  { id: 'warranty', kind: 'numerals', label: 'Warranty & Durability', items: C.QUALITY.warranty },
  (() => {   // Revision 01, C8: Botanic's conditions, but its '2 cm = more than 12 % of the height' is the Original's arithmetic (2 cm is 8.7 % of 23 cm, 7.1 % of 28 cm): the 2 cm threshold stays, the percentage is held back for the owner (CONFLICTS C8a)
    const c = JSON.parse(JSON.stringify(warr.panels.find((p) => p.id === 'conditions')));
    const t = c.groups[0].blocks[0], before = t.t; t.t = t.t.replace(' – equivalent to more than 12% of the total mattress height', '');
    if (t.t === before) { console.error('BUILD STOPPED: the warranty conditions text changed; review C8a'); process.exit(1); }
    return Object.assign(c, { label: 'Warranty conditions' }); })(),
  Object.assign({}, certs.panels.find((p) => p.id === 'bodies'), { label: 'Certificates & Standards' }),
  { id: 'origin', kind: 'points', label: 'Origin & Manufacturing', title: 'Natural Latex, Made In Europe', items: C.QUALITY.origin, video: 'benefits' },   // Revision 03: the origin film (latex milk to foam)
  Object.assign({}, warr.panels.find((p) => p.id === 'covers'), { label: 'Covers and warranty' })
] };
/* Revision 02, task 15: each topic opens with Dual Plush; the inherited general panels follow (one renamed where the new lead takes its place) */
const dpFirst = (c) => { const X = C.DP_FIRST[c.id]; if (!X) return c; if (X.head) c.head = Object.assign({}, c.head, X.head);
  if (X.general) { const g = c.panels.find((p) => p.id === X.general.from); if (!g) fail('general panel ' + X.general.from + ' missing in ' + c.id); g.id = X.general.id; g.label = X.general.label; }
  c.panels.unshift(...X.panels); if (C.VIDEOS[c.id]) c.panels[0].film = c.id; return c; };   // Revision 03: the topic's film opens its first part
const chapters = [
  Object.assign({ media: null }, C.WHY),
  { id: 'discover', label: 'Discover', head: { title: C.PRODUCT.name, sub: null }, media: null, panels: C.DISCOVER_PANELS },
  keep('comfort', (c) => { drop(c, 'who'); c.panels.forEach((p) => { if (p.groups) p.groups = p.groups.filter((g) => !g.blocks.some((b) => KG.test(b.t || ''))); }); }),
  keep('benefits', (c) => drop(c, 'custom')),
  keep('support'),
  keep('adaptation'),
  keep('zones', (c) => { drop(c, 'detail'); c.panels.forEach((p) => (p.items || []).forEach((it) => { if (it.note && KG.test(it.note)) delete it.note; })); c.panels.unshift(C.ZONES_DP); }),
  keep('ventilation'),
  keep('hygiene'),
  quality,
  keep('delivery', (c) => { const s = (o) => deep(o, (t) => t.replace(/size, height, firmness level and cover material/g, 'size, depth, firmness mix, cover and cover finish').replace(/Size, height, firmness and cover selection/g, 'Size, depth, firmness mix and covers').replace(/firmness level/g, 'firmness mix')); c.panels = s(c.panels); c.head = s(c.head); }),
  { id: 'firmness', label: 'Firmness', head: { title: 'Choose Your Dual Plush Firmness Mix', sub: C.FIRM_SUB }, media: null, panels: C.FIRMNESS_PANELS },
  { id: 'height', label: 'Depth', head: { title: 'Choose Your Dual Plush Depth', sub: C.DEPTH_SUB }, media: null, panels: C.HEIGHT_PANELS },
  keep('covers', (c) => { drop(c, 'fit', 'inner'); c.head.sub = C.COVER_SUB; c.panels.forEach((p) => (p.groups || []).forEach((g) => { g.blocks = g.blocks.filter((b) => !/height added/i.test(b.a || '') && !/2 cm/.test(b.t || '') && !/2 cm/.test(b.b || '')); }));
    c.panels.push(...C.COVERS_EXTRA); })
];
chapters.forEach(dpFirst);
/* the covers' care panel says "zip-off, washable"; nothing about the 2 cm of the Original's cover is kept */

const curated = {};
Object.entries(D.curated).forEach(([k, v]) => { if (!/^(discover|firmness|height|benefits\/custom|comfort\/who|covers\/fit|covers\/inner|warranty|certs|zones\/detail)\b/.test(k)) curated[k] = deep(v, rename); });
Object.entries(C.DP_FIRST).forEach(([cid, X]) => { if (X.general && curated[cid + '/' + X.general.from]) { curated[cid + '/' + X.general.id] = curated[cid + '/' + X.general.from]; delete curated[cid + '/' + X.general.from]; } X.panels.forEach((p) => { delete curated[cid + '/' + p.id]; }); });
curated['quality/conditions'] = JSON.parse(JSON.stringify(D.curated['warranty/conditions']).split('Structural indentations (12%)').join('Structural indentations (2 cm)'));   // C8a
curated['quality/warranty'] = { title: 'Warranty and Durability', third: C.QUALITY.lifespan };
Object.assign(curated, {
  'discover/intro': { title: '{Botanic} Dual Plush – Organic Latex Mattress + Latex Topper', bold: C.HERO_BOLD },
  'discover/custommade': { title: '{1,056} Possibilities. Precision Made Simple.', sub: 'For us, customisation is the definition of luxury.' },
  'firmness/choose': { kicker: 'Firmness Chosen For Your Body', kicker2: 'Three approved mixes', title: 'Which [firmness mix] suits your body?', sub: C.FIRM_SUB },
  'delivery/yours': D.curated['delivery/yours']
});


const NEW = Object.assign({}, D, {
  product: { name: C.PRODUCT.name, intro: C.PRODUCT.intro },
  images: C.GALLERY.map((g) => g.url),   // Revision 03: the stand-in standard view shows the new gallery only; the shop's main picture serves the category list (as in Botanic)
  keyFeatures: C.FEATURES, features: C.FEATURES, reviewFacts: C.REVIEW_FACTS,
  firmness: { notice: D.firmness.notice, sub: C.FIRM_SUB, decision2: '', cards: [], guide: C.RANGE_NOTE },
  mixes: C.MIXES, rangeNote: C.RANGE_NOTE, dpDepths: C.DEPTHS, pillars: C.PILLARS, quality: C.QUALITY, zonesDp: C.ZONES_DP, whyPhoto: C.MEDIA['dual-plush-g-hands'].url,
  finishes: C.FINISHES, finishNote: C.FINISH_NOTE,
  depths, covers, sizes,
  coverFacts: { height: 'Zip-off · washable at 40°C' },
  depthSub: C.DEPTH_SUB, coverSub: C.COVER_SUB,
  why: { size: 'Every system is made to your confirmed specification – not supplied from stock.', firmness: C.FIRM_SUB, depth: C.DEPTH_SUB, cover: C.COVER_SUB, finish: C.FINISH_NOTE },
  hero: C.HERO, facts: C.FACTS, factsTitle: 'Your Configuration at a Glance', factsNote: 'Mattress and topper are selected together as one system.',
  chapters, curated,
  photo: C.MEDIA['dual-plush-g-covered'].url, photoW: C.MEDIA['dual-plush-g-covered'].w, photoH: C.MEDIA['dual-plush-g-covered'].h,   // Revision 03: the new covered cut-out
  videos: { ...C.VIDEOS, youtube: 'yt:' + C.YOUTUBE_ID }, gallery: C.GALLERY.map(({ src: _s, ...g }) => g),
  ignition: Object.assign({}, D.ignition, C.IGNITION),
  terms: Object.assign({}, D.terms, { model: MODEL, bold: C.TERMS_BOLD, tones: { green: '#C8CA62', sky: '#D9D3A6' } }),
  custom: Object.assign({}, C.CUSTOM, { counts }),
  specialist: D.specialist
});

/* the leftovers check: Original-only facts must not survive in the Dual Plush content */
const LEFT = [/\b(24|26)\s?cm\b/, /\b16\s*\+\s*7\b/, /\b7 cm topper/i, /20 \/ 24/, /three heights/i, /Botanic Original/, /one correct level/i, /two mattresses/i];
const leftovers = [];
(function scan(o, p) { if (typeof o === 'string') { LEFT.forEach((re) => { if (re.test(o) && !new RegExp('^chapters\\.0\\.panels\\.' + C.WHY.panels.findIndex((x) => x.id === 'compare') + '\\.').test(p) && p !== 'hero.note') leftovers.push(p + ': ' + o.slice(0, 90)); }); }
  else if (o && typeof o === 'object') Object.entries(o).forEach(([k, v]) => scan(v, p ? p + '.' + k : k)); })({ chapters: NEW.chapters, curated: NEW.curated, hero: NEW.hero, facts: NEW.facts, why: NEW.why }, '');
if (leftovers.length) { console.error(leftovers.join('\n')); fail(leftovers.length + ' Original-only facts left in the content'); }

/* Revision 04, point 7: the standard module carries all the television's information; the description builder reads the same chapters */
fs.writeFileSync(path.join(ROOT, 'ecwid/tv-content.json'), JSON.stringify({ chapters: NEW.chapters, curated: NEW.curated, covers: NEW.covers, finishes: NEW.finishes, mixes: NEW.mixes, depths: NEW.depths, sizes: NEW.sizes, quality: NEW.quality, zonesDp: NEW.zonesDp, coverFacts: NEW.coverFacts }, null, 1));
/* ---------- 4. palette: the Dual Plush colours over the same tokens (no new geometry) ---------- */
const recolour = (s) => { Object.entries(PALETTE).forEach(([a, b]) => { s = s.split(a).join(b).split(a.toLowerCase()).join(b); }); RGBA.forEach(([a, b]) => { s = s.split(a).join(b); }); return s; };
CSS = recolour(CSS).replace(/border-radius: 999px/g, "border-radius: 8px") + "\n" + THEME;   /* Revision 06: rounded squares, no pills */
MARKUP = recolour(MARKUP).split('Botanic: the full film').join('Botanic Dual Plush: the film')
  .split('choose your size, depth, firmness and cover').join('choose your size, depth, firmness mix, cover and cover finish')
  .split('aria-label="Botanic Original 100% Organic Latex Mattress, Dunlop Technology"><b>Botanic</b> <i>Original</i> <span>100%</span> <b class="ol">Organic Latex</b> <span>Mattress</span>')
  .join('aria-label="Botanic Dual Plush, Organic Latex Mattress and Latex Topper, Dunlop Technology"><b>Botanic</b> <i>Dual Plush</i> <b class="ol">Organic Latex</b> <span>Mattress + Topper</span>');
if (/Botanic(?! Dual)/.test(MARKUP.replace(/botanic-/g, ''))) console.warn('note: markup still names Botanic: ' + (MARKUP.match(/.{40}Botanic(?! Dual).{40}/) || [''])[0]);
writeLit('CSS', CSS); writeLit('MARKUP', MARKUP);
writeLit('DATA', recolour(JSON.stringify(NEW)));

/* ---------- 5. the engine patches ---------- */
let js = lines.join('\n');
const head = js.indexOf('(function (global, doc) {');   // the host binding starts here
let tv = js.slice(0, head), host = js.slice(head);
function apply(text, list, where) {
  list.forEach(([name, find, repl, n]) => {
    const want = n == null ? 1 : n;
    const got = typeof find === 'string' ? text.split(find).length - 1 : (text.match(new RegExp(find.source, find.flags.includes('g') ? find.flags : find.flags + 'g')) || []).length;
    if (got !== want && want !== -1) fail(where + ' patch "' + name + '": anchor found ' + got + ' times, expected ' + want);
    text = typeof find === 'string' ? text.split(find).join(repl) : text.replace(new RegExp(find.source, find.flags.includes('g') ? find.flags : find.flags + 'g'), repl);
  });
  return text;
}
tv = apply(tv, TV_PATCHES({ topics: TOPIC_COLOURS }), 'television');
host = apply(host, HOST_PATCHES, 'host');
js = recolour(apply(tv + host, TEXT_SWEEP, 'text'));
/* the literals were recoloured once already; recolour is idempotent for the mapped values (targets are not sources) */
if (!/\}\)\(window, document\);\s*$/.test(js)) fail('bundle end not found: the analytics layer could not be appended');
js = js.replace(/\s*$/, '\n') + ANALYTICS;
if (!js.includes('w.__ddtvA = 1')) fail('analytics layer missing from the bundle');
/* the whole bundle, code included: no Original option text and no body-weight figure other than the one the shop's own Firmness option states */
const KG_OK = ['60 kg', '95 kg', '60–95 kg'];   // C1: the three recommended ranges are the only body-weight figures the bundle may hold
const kg = (js.match(/\b\d{2,3}(?:[–-]\d{2,3})? ?kg\b/g) || []).filter((k) => !KG_OK.includes(k));
const orig = ['Up to 47 kg', 'Balanced Comfort\'', 'Premium Deep Comfort', 'Deep Comfort (+£156)'].filter((t) => js.includes(t));
if (kg.length || orig.length) fail('Original specifications left in the bundle: ' + kg.concat(orig).join(', '));

/* Revision 16 (owner, 12 Dec): What to Expect in the Explore row, 7-Zone inside Support, the four fabric blocks (src/rev16.mjs, shared with Botanic Original) */
try { js = applyRev16(js, MODEL); } catch (e) { fail(e.message); }

/* ---------- 6. name, version, write ---------- */
const hash = crypto.createHash('sha256').update(js).digest('hex');
const ver = hash.slice(0, 10);
js = js.split('__DPVER__').join(ver).split('__DPPRODUCTS__').join(String(NATIVE.product_id));   // the product comes from the model config (src/native-options.json), never hard-coded
const fhash = crypto.createHash('sha256').update(js).digest('hex').slice(0, 20);
const out = path.join(ROOT, 'dist', MODEL + '-tv-' + fhash + '.js');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.readdirSync(path.dirname(out)).filter((f) => f.startsWith(MODEL + '-tv-')).forEach((f) => fs.unlinkSync(path.join(path.dirname(out), f)));
fs.writeFileSync(out, js);
fs.writeFileSync(path.join(ROOT, 'dist', 'build-manifest.json'), JSON.stringify({
  model: MODEL, version: ver, tv: path.basename(out), bytes: Buffer.byteLength(js), sha256: crypto.createHash('sha256').update(js).digest('hex'),
  source: { file: path.basename(SRC), sha256: SRC_SHA }, native: { product: NATIVE.product_id, snapshot_sha256: NATIVE.snapshot_sha256 },
  configurations: { counts: { sizes: counts[0], depths: counts[1], mixes: counts[2], covers: counts[3], finishes: counts[4] }, total },
  gallery: C.GALLERY.map((g) => ({ key: g.key, asset: g.src, url: g.url })), videos: C.VIDEOS
}, null, 2) + '\n');
console.log('built ' + path.relative(ROOT, out) + ' (' + Math.round(Buffer.byteLength(js) / 1024) + ' KB), ' + total + ' configurations');
