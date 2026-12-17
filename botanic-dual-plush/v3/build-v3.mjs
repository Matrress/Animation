#!/usr/bin/env node
/* Botanic Experience, Version 3: the build.
   node v3/build-v3.mjs            -> v3/dist/<model>-tv-r19-<sha20>.js + v3/dist/v3-<media> + v3/dist/manifest.json
   For each model:
   - START (configuration, the firmness core, the selection rules) and HOST (the Ecwid binding: options, price, bag, checkout, the Classic
     View with its Standard Module) are taken from the published Revision 18 bundle, hash-checked, and changed only where listed below.
   - ENGINE: v3/src/engine.js + engine.css, with the model's V3 book (source/<model>/book.json, made by tools/extract-v3.py) compiled to C.
   Host changes (each must apply exactly once, or the build stops):
     1. options(role): a read-only call that lists the shop's own choices of an option (as in Bio Comfort BC06).
     2. The start-up animation ("ignition") is no longer started: the Overview with its preview film is the start (Master Protocol).
        firstTime() answers false, so the Standard Module's own copy of the start-up never plays either. The standard files are unchanged.
     3. The names of the two views: Interactive View / Classic View (V3), in the buttons and the box between the television and the page. */
import { patchHostHome } from './src/host-home.mjs';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { MODELS, FABRICS, CLIPS, PREVIEW_POSTERS } from './src/models.mjs';
import { applyContent } from './src/content-r192.mjs';
import { applyAmendments } from './src/content-r194.mjs';
import { LAYERS, PICTURE, DP as LAYERS_MODEL } from './src/layers-r195.mjs';
import { applyVideos, TAB_VIDEO } from './src/video-map.mjs';
const SUPPLIED = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'source', 'rev192', 'content.json'), 'utf8'));

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');            // /home/user/Animation
const DIST = path.join(HERE, 'dist');
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
function once(s, a, b, what) { const i = s.indexOf(a); if (i < 0 || s.indexOf(a, i + 1) >= 0) throw new Error('host patch "' + what + '": expected exactly one match'); return s.slice(0, i) + b + s.slice(i + a.length); }
function onceRe(s, re, b, what) { const m = s.match(new RegExp(re.source, re.flags.replace('g', '') + 'g')); if (!m || m.length !== 1) throw new Error('patch "' + what + '": expected exactly one match, found ' + (m ? m.length : 0)); return s.replace(re, b); }

/* Revision 19.1: the finish drawings exactly as the published Revision 18 bundle carries them (FIN = {sep, one}); null where it has none */
function fin18(src) {
  const i = src.indexOf(' FIN = {'); if (i < 0) return null;
  let k = src.indexOf('{', i), d = 0, q = false;
  for (let j = k; j < src.length; j++) {
    const c = src[j];
    if (q) { if (c === '\\') j++; else if (c === '"') q = false; continue; }
    if (c === '"') q = true; else if (c === '{') d++; else if (c === '}' && --d === 0) { const f = JSON.parse(src.slice(k, j + 1)); if (!Object.keys(f).length) return null; if (!f.sep || !f.one) throw new Error('finish drawings incomplete');
      /* Revision 19.2 (owner): the drawings are outlines only, no fill */
      ['sep', 'one'].forEach((n) => { f[n].body = f[n].body.replace(/ fill=\\"#[0-9A-Fa-f]{3,8}\\"/g, ' fill=\\"none\\"').replace(/ fill="#[0-9A-Fa-f]{3,8}"/g, ' fill="none"'); });
      return f; }
  }
  throw new Error('finish drawings not closed');
}

/* "Nu" -> calc(var(--u)*N): every length of the stage is in units of the book's 1560 x 960 frame */
function css(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[\s:(,\-])(-?\d*\.?\d+)u\b/g, (m, p, n) => p + 'calc(var(--u)*' + n + ')').replace(/\s*\n\s*/g, '').replace(/\s{2,}/g, ' ');
}

fs.mkdirSync(DIST, { recursive: true });
const manifest = { built: new Date().toISOString(), models: {} };
const usedMedia = new Set();

for (const key of Object.keys(MODELS)) {
  const M = MODELS[key];
  const book = JSON.parse(fs.readFileSync(path.join(HERE, 'source', key, 'book.json'), 'utf8'));
  const dump = JSON.parse(fs.readFileSync(path.join(HERE, 'source', key, 'dump.json'), 'utf8'));
  const PG = {}; dump.pages.forEach((p) => { PG[p.page] = p; });
  const special = book.special;
  /* Revision 19.2: the owner's content revision (source/rev192/content.json + his Preview corrections), checked entry by entry */
  const crep = applyContent(key, book, M.live, SUPPLIED);
  /* Revision 19.4: the owner's Review V3 (Dual Plush), targeted route amendments on top of Revision 19.2/19.3 */
  crep.amend = applyAmendments(key, book);

  /* ---------- the parent bundle (Revision 18) ---------- */
  const hostBuf = fs.readFileSync(path.join(ROOT, M.host.src));
  if (!sha(hostBuf).startsWith(M.host.sha256)) throw new Error('the parent bundle is not the published Revision 18: ' + M.host.src);
  const src = hostBuf.toString('utf8');
  const iEngine = src.indexOf('\n  /* Revision 17: THE EXPERIENCE TV AS APPROVED');
  const iHost = src.search(/\/\* Botanic (Dual Plush )?Experience: the host of the television/);
  if (iEngine < 0 || iHost < 0) throw new Error('cannot find the engine / host boundaries in ' + M.host.src);
  let start = src.slice(0, iEngine), host = src.slice(iHost);
  const engine18 = src.slice(iEngine, iHost);
  const dI = engine18.indexOf('var D = JSON.parse("');
  if (dI < 0) throw new Error('cannot find the Revision 18 product data');
  let dJ = dI + 19, dK = dJ + 1; while (dK < engine18.length && engine18[dK] !== '"') dK += engine18[dK] === '\\' ? 2 : 1;
  /* the Revision 18 data names its pictures with __BASE__; the standard drawings take them as they are (they never load them here) */
  const D18all = JSON.parse(JSON.parse(engine18.slice(dJ, dK + 1)));
  const D18 = {}; ['sizes', 'depths', 'covers', 'finishes', 'mixes', 'firmness', 'product', 'specialist'].forEach((k) => { if (D18all[k] !== undefined) D18[k] = D18all[k]; });

  start = onceRe(start, /^\/\*[\s\S]*?\*\/\n/, `/* ${M.name.join(' ')} Experience, Revision 19.2 (the owner's V3 book, 15 Dec 2026, with his corrections of the same day, the select-module corrections from his iPad and his content revision of the Preview and topic copy). Built by v3/build-v3.mjs from the published Revision 18
   start and host (${path.basename(M.host.src)}, sha256 ${sha(hostBuf).slice(0, 16)}) and the V3 engine. Ecwid stays the executor: options, price,
   bag and checkout are the shop's own; the Classic View is the shop page with its Standard Module, unchanged. Never on phones. ?ddtv=off switches it off. */\n`, 'header');

  /* HOST 1: the shop's own choices of an option, read only */
  host = once(host, 'shop: shop, addToBag: addToBag, checkout: checkout,',
    "options: function (role) { var s = ROLE[role] ? selectFor(role) : null; if (!s) return []; var o = [], i, t; for (i = 0; i < s.options.length; i++) { t = txt(s.options[i]); if (!t || s.options[i].disabled || /^please\\s+choose/i.test(t) || /contact\\s+us/i.test(t)) continue; var b = t.replace(/\\s*\\([+−-][^)]*\\)\\s*$/, ''), m = /\\(\\s*([+−-])\\s*([^)]*)\\)\\s*$/.exec(t), v = m && !/%/.test(m[2]) ? ddNum(m[2]) : NaN; o.push({ text: b, mod: m && v === v ? (m[1] === '+' ? v : -v) : (m ? null : 0), key: role === 'firmness' ? shopKey('firmness', b) : null }); } return o; },\n      shop: shop, addToBag: addToBag, checkout: checkout,", 'options');
  /* HOST 2: no start-up animation */
  host = onceRe(host, /if \(!ignited && !\(global\.navigator && global\.navigator\.webdriver\)[^\n]*__ignite\(\);[^\n]*\n/,
    '/* Version 3: the start-up animation is not played; the Overview with its preview film is the start */\n', 'no ignition');
  host = onceRe(host, /firstTime: function \(\) \{ if \(ignited\) return false; ignited = true; return true; \},[^\n]*\n/,
    'firstTime: function () { return false; },   // Version 3: no start-up animation\n', 'firstTime');
  /* HOST 4 (17 Dec): Botanic Dual Plush only: the Classic View's Home icon and its name lead to the Interactive View's start */
  if (key === 'botanic-dual-plush') host = patchHostHome(host, once);
  /* HOST 3: the two views' names */
  host = onceRe(host, /function infoHtml\(inStd\) \{[\s\S]*?\n  \}\n/, `function infoHtml(inStd) {
    if (inStd) return '<div class="ddtv-sw__t"><p class="ddtv-info__h">You are in the Classic View</p><p>The full page: every detail, every question in a menu and the drop-down selectors beside the text. Prefer a guided screen? The Interactive View shows the same mattress and the same choices.</p></div>';
    var tv = '<div class="ddtv-info__c"><b>Interactive View</b>The guided way: explore the answers and make your choices in one screen.</div>',
        sd = '<div class="ddtv-info__c"><b>Classic View</b>The full page: drop-down selectors beside the text and all the information in menus.</div>';
    return '<p class="ddtv-info__h">You are in the Interactive View</p><div class="ddtv-info__g">' + tv + sd + '</div><p>' + BOTH + '</p>';
  }\n`, 'info words');
  host = onceRe(host, /to\.textContent = 'Open the Standard (Product View|Module)';/, "to.textContent = 'Open the Classic View';", 'button 1');
  host = onceRe(host, /bk\.textContent = 'Open the (Optimised Preview|Compact Module)';/, "bk.textContent = 'Open the Interactive View';", 'button 2');
  host = onceRe(host, /\/\* Botanic (Dual Plush )?Experience: the host of the television/, `/* ${M.name.join(' ')} Experience: the host of the television (Revision 18 host, reused; see v3/build-v3.mjs for every change)`, 'host header');
  if (/__ignite\s*\(/.test(host)) throw new Error('the host still starts the ignition');

  /* ---------- media: the book's pictures, content-addressed, flat beside the bundle ---------- */
  const MEDIA = path.join(HERE, 'source', key, 'media');
  const MEDIA195 = path.join(HERE, 'source', key, 'media-r195');   /* Revision 19.5: the cleaned exploded view of Dual Plush (src/layers-r195.mjs) */
  const MEDIA193 = path.join(HERE, 'source', key, 'media-r193');   /* Revision 19.3: the drawings with their old green fills moved to the owner's palette (tools/recolor-r193.py); the sources stay as they are */
  function media(file) {
    if (!file) return null;
    let p = path.join(MEDIA195, file); if (!fs.existsSync(p)) p = path.join(MEDIA193, file); if (!fs.existsSync(p)) p = path.join(MEDIA, file);
    if (!fs.existsSync(p)) throw new Error('missing medium ' + file + ' (' + key + ')');
    /* published as <stem>-<sha256 first 20 hex>.webp, the name the media publisher of the bridge gives it */
    const mm = /^([a-z]+)-[0-9a-f]{16}(-[a-z0-9]+)?\.(webp)$/.exec(file); if (!mm) throw new Error('unexpected medium name ' + file);
    const out = 'v3-' + mm[1] + (mm[2] || '') + '-' + sha(fs.readFileSync(p)).slice(0, 20) + '.' + mm[3]; usedMedia.add(out);
    if (!fs.existsSync(path.join(DIST, out))) fs.copyFileSync(p, path.join(DIST, out));
    return '__BASE__' + out;
  }

  function posterOf(id) {
    const p = path.join(HERE, 'source', 'rev193', 'posters', id + '.webp'); if (!fs.existsSync(p)) throw new Error('missing film poster ' + id);
    const out = 'v3-p-' + sha(fs.readFileSync(p)).slice(0, 20) + '.webp'; usedMedia.add(out);
    if (!fs.existsSync(path.join(DIST, out))) fs.copyFileSync(p, path.join(DIST, out));
    return '__BASE__' + out;
  }

  /* ---------- the book's pages -> the engine's routes ---------- */
  const T = book.topics;
  const band = T.map((t, i) => (t.band ? i : -1)).filter((i) => i >= 0);
  const tIndex = (title) => T.findIndex((t) => t.title === title);
  const route = {};
  route[special['Overview / Comfort']] = { k: 'home', ht: 0 };
  route[special['Overview / Adaptation']] = { k: 'home', ht: 1 };
  route[special['Overview / Support']] = { k: 'home', ht: 2 };
  route[special['Model Film']] = { k: 'film' };
  (book.film.pages || []).forEach((p) => { route[p] = { k: 'film' }; });
  route[special['Topic Index 1']] = { k: 'all', p: 0 };
  route[special['Topic Index 2']] = { k: 'all', p: 1 };
  M.steps.forEach((s) => { route[special[s.title]] = { k: 'step', role: s.role }; });
  route[special['Review']] = { k: 'review' };
  if (special['Completed Choices']) route[special['Completed Choices']] = { k: 'review' };
  route[special['Gallery']] = { k: 'gal', i: -1 };
  book.gallery.forEach((g, i) => { route[g.page] = { k: 'gal', i }; });
  route[special['Classic View']] = { k: 'classic' };
  route[special['Is It for Me?']] = { k: 'fit' };
  book.closer.forEach((c, i) => { route[c.page] = { k: 'study', i }; });
  T.forEach((t, ti) => t.questions.forEach((q, qi) => {
    route[q.page] = { k: 'q', t: ti, q: qi, tab: 'qa' };
    (q.dd || []).forEach((d, di) => { if (!route[d.page]) route[d.page] = { k: 'q', t: ti, q: qi, tab: 'dd', p: di }; });
  }));
  /* Revision 19: the book's evidence page (Research & Sources) gets a screen of its own, reached by the topic's own "Read the Studies" */
  const evPage = dump.pages.find((pg) => pg.lines.some((l) => l.size >= 36 && /Read the Evidence/.test(l.plain)));
  if (evPage) route[evPage.page] = { k: 'research' };
  const lost = new Set();
  const R = (to) => { if (to == null) return null; const r = route[to]; if (!r) lost.add(to); return r || null; };

  /* the text of a link drawn on a page (the book's links carry no text of their own) */
  function linkText(pn, l) {
    const ls = (PG[pn].lines || []).filter((x) => x.x >= l.x - 4 && x.x <= l.x + l.w && x.y >= l.y - 4 && x.y <= l.y + l.h && x.plain !== '>');
    return ls.sort((a, b) => a.y - b.y || a.x - b.x).map((x) => x.plain).join(' ').replace(/\s*>\s*$/, '').trim();
  }
  function button(b) {
    if (!b) return null;
    const r = R(b.to); if (!r) return null;
    const text = String(b.text || '').replace(/\s*>\s*$/, '');
    return r.k === 'film' ? { film: true, text } : { text, to: r };
  }

  /* a figure of the book: its picture as a medium, its live words, its links as routes; a topic clip or the model's own preview film is marked */
  function fig(f) {
    if (!f) return null;
    const o = { src: media(f.src), w: f.w, h: f.h, labels: (f.labels || []).map((l) => ({ x: l.x, y: l.y, size: l.size, text: l.text, light: !!l.light })), links: [] };
    (f.links || []).forEach((l) => { const r = R(l.to); if (r && r.k !== 'film') o.links.push({ x: l.x, y: l.y, w: l.w, h: l.h, to: r }); });
    const hs = (f.photos || []).map((p) => p.slice(0, 16));
    const clip = hs.find((h) => CLIPS[h]); if (clip) o.clip = clip;
    if (hs.some((h) => PREVIEW_POSTERS[h] === key)) o.preview = true;
    return o;
  }

  /* ---------- the reading ---------- */
  const support = tIndex('Support');
  const topics = T.map((t, ti) => ({
    title: t.title,
    bandAs: t.band ? ti : (t.title === '7-Zone' ? support : -1),
    page: 0,
    qs: t.questions.map((q) => ({
      label: q.label, title: q.title, lead: q.lead, fig: fig(q.fig), figAlt: q.title,
      row: (q.row || []).map(button).filter(Boolean),
      dd: (q.dd || []).map((d) => ({ h: d.h, b: d.b, fig: fig(d.fig) }))
    }))
  }));
  /* Revision 19.2: the short films in every topic whose subject they show */
  const vkey = applyVideos(topics, CLIPS, crep);
  /* All Topics: the book's two index pages, rows of four */
  const index = [special['Topic Index 1'], special['Topic Index 2']].map((pn, p) => {
    const heads = PG[pn].lines.filter((l) => l.size >= 21 && l.y > 150).sort((a, b) => a.y - b.y || a.x - b.x);
    const rows = [];
    heads.forEach((h) => { const ti = tIndex(h.plain.replace(/\*\*/g, '').trim()); if (ti < 0) throw new Error('index heading not a topic: ' + h.plain); topics[ti].page = p;
      let r = rows.find((x) => Math.abs(x.y - h.y) < 20); if (!r) rows.push(r = { y: h.y, t: [] }); r.t.push(ti); });
    return rows.map((r) => r.t);
  });
  const listed = index.flat().flat();
  if (listed.length !== topics.length) throw new Error('the index lists ' + listed.length + ' topics, the book has ' + topics.length);

  /* ---------- the Overview ---------- */
  const O = book.overview, o0 = O[0];
  const b0 = o0.band[0];
  const home = {
    kicker: o0.kicker, title: o0.title.map((l) => ({ t: l.t, size: l.size, bold: (l.fonts || []).some((f) => /b$/i.test(f)) })), text: o0.text,
    deeper: R(o0.actions[1].to), fitLabel: o0.actions[2].text,
    video: { x: o0.video.x, y: o0.video.y, w: o0.video.w, h: o0.video.h },
    band: o0.band.map((b, i) => (i === 0 ? { text: b.text.replace(/\s*From the Rubber Tree\s*$/, ''), sub: (b.sub || '').replace(/\s*>\s*$/, ''), to: R(b.to) } : { text: b.text, to: R(b.to) })),
    bandPhoto: media(o0.bandPhoto.src),
    tabs: O.map((o, i) => ({
      name: o.tabs[i].text, title: o.q.title, body: o.q.body,
      img: { src: media(o.q.img.src), alt: o.q.title }, clip: TAB_VIDEO[i] ? vkey[TAB_VIDEO[i]] : null, imgTo: R(o.q.imgLink[0].to), imgLabel: o.q.imgLink[0].text,
      explore: { text: o.q.more[0].text, to: R(crep.reuse[i] != null ? crep.reuse[i] : o.q.more[0].to) }, depth: R(o.tabs[4].to)
    }))
  };
  if (!b0.sub) throw new Error('the band\'s first entry has no second line');

  /* ---------- gallery, A Closer Look, Is It for Me? ---------- */
  const bandExtra = [];
  const gallery = book.gallery.map((g) => ({ caption: g.caption, title: g.title, img: media(g.img.src), thumb: media(g.thumb.src), alt: g.title, about: R(g.about) }));
  const studies = book.closer.map((c) => ({ kicker: c.kicker, title: c.title, fig: fig(c.fig), alt: c.title, items: c.items, cta: button(c.cta) }));
  /* Revision 19.5 (Botanic Dual Plush only): the exploded view as A Closer Look 08, one more photo at the end of the gallery (so no gallery number moves),
     and a link to it on the row of "What Goes into Your Latex Mattress?" */
  if (key === LAYERS_MODEL) {
    if (studies.length !== 7 || gallery.length !== 12) throw new Error('the layers (Revision 19.5) expect 7 studies and 12 photos, found ' + studies.length + ' / ' + gallery.length);
    studies.push({
      kicker: LAYERS.kicker, title: LAYERS.title, sub: LAYERS.sub, alt: LAYERS.alt,
      fig: { src: media(PICTURE.src), w: PICTURE.w, h: PICTURE.h, labels: [], links: [] },
      layers: { pill: LAYERS.pill, groups: LAYERS.groups.map((g) => Object.assign({}, g)), bands: LAYERS.items.reduce((a, it) => a.concat(it.bands.map((b) => ({ num: it.num, y0: b[0], y1: b[1] }))), []), chips: LAYERS.chips.slice() },
      items: LAYERS.items.map((it) => ({ num: it.num, h: it.h, b: it.b })),
      cta: { text: LAYERS.cta.text, to: LAYERS.cta.to }
    });
    gallery.push({ caption: LAYERS.gallery.caption, title: LAYERS.gallery.caption, img: media(PICTURE.src), thumb: media(PICTURE.thumb), alt: LAYERS.alt, about: LAYERS.gallery.about });
    const qrow = topics[0].qs[1].row;
    if (qrow.length !== 2 || qrow[1].to.k !== 'study') throw new Error('the row of topic 0, question 1 is not the expected two links');
    qrow.push({ text: LAYERS.link.text, to: LAYERS.link.to });
    /* Revision 19.6: Combined Comfort (Why Dual Plush?, and its mirror under What to Expect) shows the same picture as a compact board with its four buttons;
       and the topic bar gets one more section, Dual Plush Concept, after Why Dual Plush?, which opens the screen */
    [[1, 2], [7, 1]].forEach(([ti, qi]) => { const q = topics[ti].qs[qi]; if (q.label !== 'Combined Comfort') throw new Error('expected Combined Comfort at ' + ti + '.' + qi + ', found ' + q.label); q.lay = 1; });
    bandExtra.push({ after: tIndex('Why Dual Plush?'), text: LAYERS.concept.text, to: LAYERS.concept.to });
  }
  const F = book.fit;
  const fit = { kicker: F.kicker, title: F.title, img: fig(F.img), alt: F.title, items: F.items, how: button(F.buttons[1]), choose: button(F.buttons[2]) };

  /* ---------- Select & Buy: the step pages' own links and words ---------- */
  const stepPages = {};
  M.steps.forEach((s) => {
    const pn = special[s.title], pg = PG[pn], P = {};
    const bottom = (pg.links || []).filter((l) => l.y > 780 && l.y < 840 && l.x < 1150).map((l) => ({ text: linkText(pn, l), to: R(l.to) })).filter((l) => l.text && l.to);
    P.links = bottom;
    if (s.kind === 'depth') {
      const sf = book.stepFigs['Choose Depth'];
      if (sf) {   /* the picture only (the depth rows are the shop's own, drawn live): the left part of the figure */
        const cut = Math.min(...(sf.links || []).map((l) => l.x).filter((x) => x > 300).concat([sf.w])) - 14;
        const cropped = cropFig(sf, cut, key);
        P.fig = { src: media(cropped), w: cut, h: 340, labels: [], links: [] }; P.alt = 'The finished depth, cover included';
      }
      const head = pg.lines.find((l) => l.size >= 24 && l.y > 600 && l.y < 680);
      P.head = head ? head.plain : '';
      P.text = pg.lines.filter((l) => l.size >= 21 && l.size < 24 && l.y > 680 && l.y < 790 && l.x < 900).sort((a, b) => a.y - b.y).map((l) => l.plain).join(' ');
      const cmp = (pg.links || []).find((l) => l.y > 620 && l.y < 680 && l.x > 700 && l.x < 1150);
      if (cmp) P.compare = { text: linkText(pn, cmp), to: R(cmp.to) };
      const syn = (pg.links || []).find((l) => l.y > 450 && l.y < 620 && l.x > 560 && l.x < 1150 && R(l.to) && R(l.to).k !== 'step');
      if (syn) P.syn = { text: linkText(pn, syn), to: R(syn.to) };
    }
    if (s.kind === 'mix' || s.kind === 'firmness') {
      const ord = (pg.links || []).find((l) => l.y > 690 && l.y < 780 && l.x < 1150);
      if (ord) P.order = { text: linkText(pn, ord), to: R(ord.to) };
    }
    stepPages[s.kind] = P;
  });

  /* the evidence page: each source with its year and subject, what it found, its address; the limit of the claim; the page's own buttons */
  let research = null;
  if (evPage) {
    const pn = evPage.page, L = evPage.lines;
    const heads = L.filter((l) => l.size >= 23 && l.size < 30 && l.y > 200 && l.y < 740).sort((a, b) => a.y - b.y);
    const items = heads.map((h) => {
      const text = L.filter((l) => l.size >= 19 && l.size < 23 && l.x < 1100 && l.y > h.y + 20 && l.y < h.y + 120).sort((a, b) => a.y - b.y).map((l) => l.text).join(' ');
      const ln = (evPage.links || []).find((l) => l.uri && Math.abs(l.y - (h.y + 29)) < 40);
      if (!ln || !/^https:\/\//.test(ln.uri)) throw new Error('evidence entry without a source address: ' + h.plain);
      return { h: h.plain, text, url: ln.uri };
    });
    const note = L.filter((l) => l.size >= 20 && l.size < 23 && l.y > 740 && l.y < 820).map((l) => l.text).join(' ');
    const buttons = (evPage.links || []).filter((l) => l.y > 800 && l.to != null).map((l) => ({ text: linkText(pn, l), to: R(l.to) })).filter((b) => b.text && b.to);
    research = { title: L.find((l) => l.size >= 36).plain, items, note, buttons };
    if (items.length < 1 || !note) throw new Error('the evidence page did not read: ' + JSON.stringify(research));
  }

  /* Revision 19.3: every topic film plays in its place from the start, so each carries its first frame as a poster (source/rev193/posters/<V#>.webp, published like the book's pictures) */
  const clips = {}; Object.keys(CLIPS).forEach((h) => { clips[h] = Object.assign({}, CLIPS[h], { poster: posterOf(CLIPS[h].id) }); });
  const poster = media(o0.video.poster.src);
  const C = {
    model: { key, name: M.name, sub: M.sub, palette: M.palette, steps: M.steps, depths: M.depths, firmness: M.firmness, finishes: M.finishes || [], film: { youtube: M.film.youtube }, contactUrl: M.contactUrl },
    topics, band, bandExtra, index, gallery, studies, fit, home, selPhoto: media(book.selection.photo.src),
    /* Revision 19.1: a cut-out that is taller than the rail's photo band is shown whole (contained), never cropped */
    selCut: book.selection.photo.pw / book.selection.photo.ph < 2.5,
    film: { poster, preview: M.film.preview, secs: M.film.secs }, clips, fabrics: FABRICS, stepPages, research
  };
  if (lost.size) console.warn(`  ${key}: book pages with no screen of their own (links to them are left out): ${[...lost].sort((a, b) => a - b).join(', ')}`);

  /* ---------- the engine ---------- */
  let eng = fs.readFileSync(path.join(HERE, 'src', 'engine.js'), 'utf8');
  const cssText = css(fs.readFileSync(path.join(HERE, 'src', 'engine.css'), 'utf8'));
  eng = once(eng, '__CSS__', JSON.stringify(cssText), 'css');
  eng = once(eng, '__DATA__', JSON.stringify(JSON.stringify(C)), 'data');
  eng = once(eng, '__D18__', JSON.stringify(D18), 'd18');
  eng = once(eng, '__FIN__', JSON.stringify(fin18(src)), 'fin');
  if (!/\}\)\(\);\s*$/.test(engine18)) throw new Error('unexpected end of the Revision 18 engine part');
  const bundle = start + '\n' + eng + '})();\n' + host;   /* the start opens the wrapper that the Revision 18 engine part closed */
  const hash = sha(bundle).slice(0, 20);
  const name = `${key}-tv-r19-${hash}.js`;   /* Revision 19 (the V3 book with the owner's 15 Dec corrections); the site loader v2.6 takes this name as it is */
  fs.readdirSync(DIST).filter((f) => (f.startsWith(key + '-tv-v3-') || f.startsWith(key + '-tv-r19-')) && f.endsWith('.js')).forEach((f) => fs.unlinkSync(path.join(DIST, f)));
  fs.writeFileSync(path.join(DIST, name), bundle);
  fs.writeFileSync(path.join(DIST, `${key}-c.json`), JSON.stringify(C, null, 1));
  manifest.models[key] = { content: crep, file: name, bytes: bundle.length, parent: path.basename(M.host.src), stdUrl: (start.match(/stdUrl: base \+ "([^"]+)"/) || [])[1] || null,
    topics: topics.length, entries: topics.reduce((n, t) => n + t.qs.length, 0), gallery: gallery.length, studies: studies.length, lostPages: [...lost].sort((a, b) => a - b) };
  console.log(`${key}: ${name} (${(bundle.length / 1024).toFixed(1)} KB), ${topics.length} topics, ${manifest.models[key].entries} entries, ${gallery.length} photos`);
}

/* the depth step's picture without the rows beside it (the rows are drawn live from the shop's own depths) */
function cropFig(sf, cut, key) {
  const srcP = path.join(HERE, 'source', key, 'media', sf.src);
  const out = sf.src.replace(/\.webp$/, '') + '-l' + cut + '.webp';
  const outP = path.join(HERE, 'source', key, 'media', out);
  if (!fs.existsSync(outP)) {
    const py = `from PIL import Image\nim=Image.open(${JSON.stringify(srcP)})\ns=im.width/${sf.w}\nim.crop((0,0,int(${cut}*s),int(340*s))).save(${JSON.stringify(outP)},'WEBP',quality=82,method=6)\n`;
    const r = require_child().spawnSync('python3', ['-c', py], { encoding: 'utf8' });
    if (r.status !== 0) throw new Error('crop failed: ' + r.stderr);
  }
  return out;
}
function require_child() { return CHILD; }
import * as CHILD from 'node:child_process';

let mb = 0; usedMedia.forEach((f) => { mb += fs.statSync(path.join(DIST, f)).size; });
fs.readdirSync(DIST).filter((f) => f.startsWith('v3-') && !usedMedia.has(f)).forEach((f) => fs.unlinkSync(path.join(DIST, f)));
manifest.media = { files: usedMedia.size, bytes: mb };
fs.writeFileSync(path.join(DIST, 'manifest.json'), JSON.stringify(manifest, null, 1));
console.log(`media: ${usedMedia.size} files, ${(mb / 1024).toFixed(0)} KB`);
