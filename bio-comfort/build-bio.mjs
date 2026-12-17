#!/usr/bin/env node
/* Builds the Bio Experience TV bundles (BC06) from three verified parts:
     1. START and HOST: taken from the approved, published Botanic Revision 18 bundle of the parent model (hash-checked below), so the
        proven Ecwid binding (options, price, bag, checkout, folding of the description, phone exclusion, ?ddtv=off) is reused, not rewritten.
        Only these are changed in them, each by an exact, counted replacement: the product list and assets of the config, the page
        colours (Botanic olive -> BC06 blue), the words of the box under the television, and one new read-only call (options) that lets
        the television list the shop's own sizes, depths and fabrics.
     2. ENGINE: src/engine.js + src/engine.css (the BC06 design).
     3. CONTENT: source/<model>/book.json (extracted from the owner's BC06 book by tools/extract-bc06.py) + src/models.mjs.
   Output: dist/<model>-tv-<20 hex>.js, the media it uses (dist/media/), dist/manifest.json.
   Usage: node bio-comfort/build-bio.mjs [model ...]      (default: both models) */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { MODELS, HOME_SHARED, MICRO } from './src/models.mjs';
import { patchHostHome } from '../botanic-dual-plush/v3/src/host-home.mjs';
import { SYNCHRONISER, SYNCHRONISER_NOTE, DUAL_NOTE, CERTIFICATES, DELIVERY, DUAL_WHY, WHO, OPENING, HERO, HEADER_SUB } from './src/content.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), REPO = path.join(HERE, '..');
const DIST = path.join(HERE, 'dist');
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

/* ---------- CSS: frame units -> calc(var(--u) * n) ---------- */
function css() {
  let s = fs.readFileSync(path.join(HERE, 'src/engine.css'), 'utf8');
  s = s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(?<![\w.#-])(-?\d+(?:\.\d+)?)u\b/g, (m, n) => `calc(var(--u)*${n})`);
  return s.replace(/\s*\n\s*/g, '').replace(/\s*([{};,])\s*/g, '$1');
}


/* the owner's own pictures for the Welcome screen and the cover step (bio-comfort/assets), content-addressed like the book's media */
const ASSETS = path.join(HERE, 'assets'), assetPaths = new Map();
function assetName(key, file) {
  const buf = fs.readFileSync(path.join(ASSETS, file)), name = `${key}-${sha(buf).slice(0, 16)}${path.extname(file)}`;
  assetPaths.set(name, path.join(ASSETS, file)); return name;
}
/* Depth: the owner's line drawing (body on a mattress, assets/depth-body-outline.svg) with the mattress made as deep as the option.
   Measured in the drawing: the mattress side is 350 units tall; that is 23 cm, so 1 cm = 15.22 units (the drawing's own y scale is
   1.109 per local unit). The other depth is a dashed line, so the two can be compared. */
function depthFigure(cm, other) {
  let s = fs.readFileSync(path.join(ASSETS, 'depth-body-outline.svg'), 'utf8');
  s = s.slice(s.indexOf('<svg'));
  const px = 350 / 23, d = (cm - 23) * px / 1.109, y = (c) => (820 + (c - 23) * px).toFixed(1);
  s = s.replace(/<svg width="100%" height="100%" /, '<svg class="dsvg" role="img" aria-label="' + cm + ' cm mattress depth under a sleeping body" ');
  s = once(s, 'L294.282,1275.41L2489.8,1285.48', `L294.282,${(1275.41 + d).toFixed(2)}L2489.8,${(1285.48 + d).toFixed(2)}`, 'depth bottom');
  s = once(s, 'fill:rgb(57,57,57);', 'fill:#154963;', 'depth background');
  s = once(s, 'viewBox="0 0 2732 918"', 'viewBox="40 60 2692 858"', 'depth frame');
  const mark = `<g aria-hidden="true"><line x1="106" y1="${y(other)}" x2="2606" y2="${y(other)}" style="stroke:#9EC6F2;stroke-width:5;stroke-dasharray:22 18;opacity:.55"/>` +
    `<line x1="2680" y1="508" x2="2680" y2="${y(cm)}" style="stroke:#9EC6F2;stroke-width:7"/><line x1="2650" y1="508" x2="2710" y2="508" style="stroke:#9EC6F2;stroke-width:7"/>` +
    `<line x1="2650" y1="${y(cm)}" x2="2710" y2="${y(cm)}" style="stroke:#9EC6F2;stroke-width:7"/>` +
    `<text x="2560" y="${(+y(cm) - 40).toFixed(1)}" text-anchor="end" style="fill:#fff;font:600 96px Chillax,Arial,sans-serif">${cm} cm</text></g>`;
  return s.replace(/<\/svg>\s*$/, mark + '</svg>').replace(/\s*\n\s*/g, ' ');
}

/* ---------- content: the book compiled to what the engine draws ---------- */
/* The Synchroniser is always named for what it is: natural latex, seven zones (owner, 14 Dec). The first mention in a text is made explicit
   unless the words already stand beside it; drawing labels and the titles of questions are left as the book has them. */
function syn(s) {
  if (typeof s !== 'string') return s;
  const i = s.indexOf('Synchroniser'); if (i < 0) return s;
  const before = s.slice(Math.max(0, i - 34), i).replace(/\*\*/g, ''), after = s.slice(i, i + 60).replace(/\*\*/g, '');
  const needNat = !/natural latex\s+(seven[- ]zone\s+)?$/i.test(before) && !/natural latex/i.test(before.slice(-30)), needSeven = !/seven[- ]zone/i.test(before.slice(-24)) && !/seven[- ]zone/i.test(after);
  let pre = (needNat ? 'natural latex ' : '') + (needSeven ? 'seven-zone ' : '');
  if (!pre) return s;
  if (/(^|[.!?]\s+)(\*\*)?$/.test(s.slice(0, i))) pre = pre[0].toUpperCase() + pre.slice(1);
  return s.slice(0, i) + pre + s.slice(i);
}

/* Channels (owner correction, 14 Dec): every capsule is a channel with a capsule round it, and the channel runs the full depth of the core,
   open at the top surface and at the underside, across the whole core, edge to edge. It is the strongest ventilation route of the core.
   The drawings are redrawn for this (tools/open-channels.py); these are the sentences that said "opening" or left it unsaid.
   Each change replaces one exact sentence of the book; if a sentence is not there, the build stops, so nothing is changed by accident. */
const CHANNEL_TEXT = [
  { t: 2, q: 0, at: 'qa', from: 'gives each **capsule head** room to respond to **pressure**.', to: 'gives each **capsule head** room to respond to **pressure**. A **channel** runs through **every capsule**, from the top surface to the underside.' },
  { t: 2, q: 1, at: 'qa', from: 'The **circular opening** gives air space within the **natural latex**. It is the most visible part of a much finer network of **pores** and channels.',
    to: 'The **central channel** runs the **full depth** of the **natural latex** core, from the top surface to the underside, through every capsule. It is the largest part of a much finer network of **pores** and channels.' },
  { t: 2, q: 1, at: 0, from: 'A moulded channel is large enough to see. The **open cells**', to: 'A moulded channel is large enough to see. It runs **straight through** the core, **open at the top** and **open at the underside**, from edge to edge of the mattress. The **open cells**' },
  { t: 7, q: 0, at: 'qa', from: 'Air has space inside the **open cells** of the **natural latex**, in the **central channels** and between the **capsule heads**.',
    to: 'Air has space inside the **open cells** of the **natural latex**, between the **capsule heads** and, above all, in the **central channels**, each running the **full depth**, from the top surface to the underside.' },
  { t: 7, q: 0, at: 0, from: 'The **central openings** and spaces between heads are visible features of the moulded design.', to: 'The **central channels** run through the whole core and are its strongest ventilation route. The spaces between heads are visible features of the moulded design.' },
  { t: 7, q: 1, at: 'qa', from: 'The larger openings you can see in the core are **moulded channels**.', to: 'The larger openings you can see in the core are **moulded channels**, running from the top surface right through to the underside.' },
  { t: 7, q: 1, at: 1, from: 'The larger **central openings** are a second scale of space. Trace one opening to its **rim**, then look for the **gap** beyond it.',
    to: 'The larger **central channels** are a second scale of space. Follow one from its **rim** down through the core to the underside, then look for the **gap** beside it.' }
];
function channelText(book) {
  for (const c of CHANNEL_TEXT) {
    const q = book.topics[c.t].questions[c.q];
    if (c.at === 'qa') { if (!q.qa.lead.includes(c.from)) throw new Error('channel text: sentence not found in ' + q.label); q.qa.lead = q.qa.lead.replace(c.from, c.to); }
    else { const sec = q.fe.sections[c.at]; if (!sec.body.includes(c.from)) throw new Error('channel text: sentence not found in ' + q.label + ' / ' + sec.heading); sec.body = sec.body.replace(c.from, c.to); }
  }
  const it = book.studies[6].items[1];
  const from = 'It gives air a path into the core as the latex compresses and **recovers**.';
  if (!it.body.includes(from)) throw new Error('channel text: study sentence not found');
  it.body = it.body.replace(from, 'The channel runs the **full depth** of the core to the underside, giving air a path right through as the latex compresses and **recovers**.');
}

function compile(model, book) {
  channelText(book);
  const routes = new Map();   // book page -> route
  book.topics.forEach((t, ti) => t.questions.forEach((q, qi) => {
    routes.set(q.qa.page, { k: 'q', t: ti, q: qi, tab: 'qa' });
    routes.set(q.fe.page, { k: 'q', t: ti, q: qi, tab: 'fe' });
    if (q.standardPage) routes.set(q.standardPage, { k: 'std', t: ti, q: qi });
  }));
  const sp = book.special;
  if (sp['All Topics']) routes.set(sp['All Topics'].page, { k: 'all' });
  if (sp['Standard View / All Questions']) routes.set(sp['Standard View / All Questions'].page, { k: 'all' });
  (book.gallery || []).forEach((g, i) => { routes.set(g.page, { k: 'gal', i }); if (g.enlargedPage) routes.set(g.enlargedPage, { k: 'big', i }); });
  if (sp.Gallery) routes.set(sp.Gallery.page, { k: 'gal', i: -1 });
  (book.studies || []).forEach((s, i) => routes.set(s.page, { k: 'study', i }));
  const stepPages = {};
  for (const sec of ['Select & Buy / TV', 'Select & Buy / Standard']) {
    if (!sp[sec]) continue;
    sp[sec].children.forEach((c, i) => {
      const st = model.steps.find((s) => s.page.replace('Experience TV', '') === c.title.replace(/^(Experience TV|Standard View)/, ''));
      routes.set(c.page, st ? { k: 'step', role: st.role } : /Review$/.test(c.title) ? { k: 'review' } : { k: 'step', role: model.steps[0].role });
    });
  }
  if (sp['Individual Guidance']) sp['Individual Guidance'].children.forEach((c) => routes.set(c.page, { k: 'guide' }));
  /* "Saved Choices" pages show the kept selection while reading: they lead back into the reading and the steps they name */
  const byTitle = new Map(); book.topics.forEach((t, ti) => t.questions.forEach((q, qi) => byTitle.set(q.qa.title, { k: 'q', t: ti, q: qi, tab: 'qa' })));
  if (sp['Saved Choices']) sp['Saved Choices'].children.forEach((c) => {
    const d = sp['Saved Choices'].dump[c.page]; const h = d && d.lines.find((l) => l.size >= 30);
    const r = h && byTitle.get(h.text.replace(/\*\*/g, '').replace(/\s+\?/, '?'));
    routes.set(c.page, r || (/Resume/.test(c.title) ? { k: 'step', role: 'cover' } : { k: 'gal', i: -1 }));
  });
  const R = (p) => (p == null ? null : routes.get(p) || null);
  const media = new Set();
  /* The line drawings of the core are used with their channels opened (assets/core, made by tools/open-channels.py): every capsule is
     a channel with a capsule round it, open at the top and at the underside, not a jar with a bottom. Photographs are used as they are. */
  const src = (n) => {
    const fixed = path.join(ASSETS, 'core', n.replace(/\.\w+$/, '.png'));
    if (fs.existsSync(fixed)) { n = assetName(model.key, 'core/' + n.replace(/\.\w+$/, '.png')); }
    media.add(n); return '__BASE__' + n;
  };
  const titleOf = (r) => {
    if (!r) return 'Open';
    if (r.k === 'gal') return r.i < 0 ? 'Open the gallery' : 'View in the gallery: ' + book.gallery[r.i].title;
    if (r.k === 'big') return 'Enlarge: ' + book.gallery[r.i].title;
    if (r.k === 'study') return 'A Closer Look: ' + book.studies[r.i].name;
    if (r.k === 'q' || r.k === 'std') return 'Read: ' + book.topics[r.t].questions[r.q].label;
    return 'Open';
  };
  const fig = (f, alt) => f && {
    src: src(f.src), w: f.w, h: f.h, img: f.img, alt,
    labels: f.labels.map((l) => ({ x: l.x, y: l.y, size: l.size, bold: l.bold, text: l.text })),
    links: f.links.map((l) => ({ x: l.x, y: l.y, w: l.w, h: l.h, to: R(l.to), label: titleOf(R(l.to)) })).filter((l) => l.to)
  };
  const rowTo = (row, re) => { const r = (row || []).find((x) => re.test(x.text)); return r ? R(r.to) : null; };
  const altOf = (f, title) => {   // the figure's own words name what it shows; otherwise the question
    const w = (f && f.labels || []).map((l) => l.text.replace(/\*\*/g, '')).filter((t) => t.length > 2);
    return (w.length ? w.slice(0, 4).join(', ') : 'Illustration') + ' (' + title + ')';
  };
  const topics = book.topics.map((t, ti) => {
    const own = new Set(t.questions.flatMap((q) => [q.qa.page, q.fe.page]));
    const first = t.questions[0].qa;
    const qs = t.questions.map((q) => ({
      label: q.label, title: q.qa.title, lead: syn(q.qa.lead),
      note: /Synchroniser/.test(q.qa.title + q.label + t.title) && !/Dual/.test(model.full) ? 'The **Synchroniser**: **seven zones** of **100% natural latex**.' : undefined,
      qa: { fig: fig(q.qa.figure, altOf(q.qa.figure, q.qa.title)), parts: q.qa.parts.filter((p) => p !== 'All Topics' && p !== 'Full Explanation'), closer: rowTo(q.qa.row, /Closer/), gallery: rowTo(q.qa.row, /Gallery/) },
      fe: { fig: fig(q.fe.figure, altOf(q.fe.figure, q.fe.title)), secs: q.fe.sections.map((s) => ({ h: s.heading, b: syn(s.body) })), closer: rowTo(q.fe.row, /Closer/), gallery: rowTo(q.fe.row, /Gallery/) }
    }));
    /* groups (Natural Support): the group buttons are the left links that lead to the topic's own questions above the list */
    /* groups (Natural Support): the group buttons stand above the question list and lead forward to the first question of each group;
       the question list below them starts again from a smaller number. A plain topic's list only ever goes forward. */
    let groups = null;
    const ownL = first.left.filter((l) => own.has(l.to)).sort((a, b) => a.y - b.y);
    let cut = -1;
    for (let i = 1; i < ownL.length; i++) if (R(ownL[i].to).q < R(ownL[i - 1].to).q) { cut = i; break; }
    if (cut > 0) {
      const gl = ownL.slice(0, cut), starts = [0].concat(gl.map((l) => R(l.to).q));
      const named = new Map(gl.map((l) => [R(l.to).q, l.text]));
      const back = t.questions.map((q) => q.qa.left.find((l) => own.has(l.to) && R(l.to).q === 0 && l.y < ownL[cut].y)).find(Boolean);
      groups = starts.map((s, i) => ({ from: s, to: (starts[i + 1] || t.questions.length) - 1, name: s === 0 ? (back ? back.text : t.title) : named.get(s) }));
    }
    const extras = first.left.filter((l) => !own.has(l.to) && R(l.to)).map((l) => ({ text: l.text, to: R(l.to) }));
    t.questions.forEach((q) => q.qa.left.forEach((l) => { if (!own.has(l.to) && R(l.to) && !extras.some((x) => x.text === l.text)) extras.push({ text: l.text, to: R(l.to) }); }));
    return { title: t.title, qs, groups, extras };
  });
  const gallery = book.gallery.map((g) => {
    const about = g.actions.find((a) => /Read About/.test(a.text)) || g.actions.find((a) => /Explore/.test(a.text));
    return { title: g.title, img: { src: src(g.image.src), w: g.image.w, h: g.image.h }, big: g.enlarged ? { src: src(g.enlarged.src) } : null,
      about: R(about && about.to), aboutTitle: g.about, alt: g.title + ', ' + model.full + ', 100% natural latex mattress' };
  });
  applyContent(topics, model);
  gallery.forEach((g) => { if (g.about && g.about.k === 'q') g.aboutTitle = topics[g.about.t].qs[g.about.q].title; });   // the view's topic button names the question as it now reads
  /* the owner's capsule photographs (14 Dec): appended to the gallery, so the book's own links to its views stay valid */
  for (const x of HOME_SHARED.extraGallery) {
    const q = topics[x.to.t].qs[x.to.q];
    gallery.push({ title: x.title, img: { src: '__BASE__' + assetName(model.key, x.file), w: x.w, h: x.h }, big: null,
      about: { k: 'q', t: x.to.t, q: x.to.q, tab: 'qa' }, aboutTitle: q.title, alt: x.alt });
  }
  const studies = book.studies.map((s) => ({
    name: s.name, title: s.title, sub: syn(s.subtitle), fig: fig(s.figure, altOf(s.figure, s.title)), items: s.items.map((it) => Object.assign({}, it, { body: syn(it.body) })), foot: s.foot,
    explore: R((s.actions.find((a) => /Explore/.test(a.text)) || {}).to)
  }));
  for (const sec of ['Select & Buy / TV']) {
    if (!sp[sec]) continue;
    sp[sec].children.forEach((c) => {
      const r = R(c.page); const key = r.k === 'step' ? r.role : r.k;
      const d = sp[sec].dump[c.page];
      const left = d.lines.filter((l) => l.x < 300 && l.y > 400 && l.y < 840);
      stepPages[key] = { about: d.links.filter((l) => l.x < 300 && l.y > 380 && l.y < 840).map((l) => {
        const t = left.find((x) => Math.abs(x.y - (l.y + l.h / 2 - 10)) < 22); return t && R(l.to) ? { text: t.text.replace(/\*\*/g, ''), to: R(l.to) } : null; }).filter(Boolean) };
    });
  }
  if (sp['Individual Guidance']) {
    const pg = sp['Individual Guidance'].children[0].page, d = sp['Individual Guidance'].dump[pg];
    const left = d.lines.filter((l) => l.x < 300 && l.y > 400 && l.y < 840);
    stepPages.guide = { about: d.links.filter((l) => l.x < 300 && l.y > 380 && l.y < 840).map((l) => {
      const t = left.find((x) => Math.abs(x.y - (l.y + l.h / 2 - 10)) < 22); return t && R(l.to) ? { text: t.text.replace(/\*\*/g, ''), to: R(l.to) } : null; }).filter(Boolean) };
  }
  const q0 = topics[0].qs[0];
  const C = {
    model: { key: model.key, name: model.name, full: model.full, sub: model.sub, steps: model.steps.map(({ role, kind, title, done, hint }) => ({ role, kind, title, done, hint })),
      firmness: model.firmness, depthNames: model.depthNames || null, reviewLine: model.reviewLine, reviewTitle: model.reviewTitle, selLine: model.selLine || null },
    topics, gallery, studies, stepPages,
    thumb: gallery[0].img.src, reviewFig: q0.fe.fig,
    guideFig: book.guide ? fig(book.guide.figure, 'Local contact and shared support') : null,
    contactUrl: model.contactUrl || null
  };
  /* Welcome / Overview: the points lead to questions of the book; titles and short answers come from the book unless the owner wrote them */
  const qOf = (to) => { const t = topics[to.t], q = t && t.qs[to.q]; if (!q) throw new Error('Welcome: no question ' + JSON.stringify(to)); return { t, q }; };
  const pathOf = (to) => { const { t } = qOf(to); const g = t.groups && t.groups.find((x) => to.q >= x.from && to.q <= x.to); return t.title + (g && g.name !== t.title ? ' / ' + g.name : ''); };
  const pic = (o) => o && { src: '__BASE__' + assetName(model.key, o.file), alt: o.alt };
  const ans = (p) => { const { q } = qOf(p.to); return { id: p.id, label: p.label, x: p.x, y: p.y, lx: p.lx, ly: p.ly, kicker: pathOf(p.to), title: p.title || q.title,
    body: p.body || q.lead, to: { k: 'q', t: p.to.t, q: p.to.q, tab: 'qa' }, img: pic(p.img) }; };
  const H0 = model.home, HS = HOME_SHARED;
  C.home = {
    kicker: H0.kicker, title: H0.title, tag: H0.tag, hero: Object.assign(pic(H0.hero), { pos: H0.hero.pos }),
    points: H0.points.map(ans), link: ans(H0.link), selLine: H0.selLine, selImg: pic(H0.selImg), nat: Object.assign({}, H0.nat, H0.nat.img ? { img: pic(H0.nat.img) } : {}),
    core: Object.assign(pic(HS.core), { points: HS.core.points.map(ans) }),
    tabs: HS.tabs.map((x) => Object.assign({}, x, (H0.tabPatch || {})[x.name])).map((x) => ({ name: x.name, kicker: x.kicker, title: x.title, body: x.body || H0.tabBody,
      link: { label: x.link.label, to: Object.assign({ k: 'q', tab: 'qa' }, x.link.to) }, depth: Object.assign({ k: 'q', tab: 'qa' }, x.depth) }))
  };
  C.micro = { films: MICRO.films, rules: MICRO.rules, prod: 'https://media.divinedunlop.com/videos/' };
  if (/Dual/.test(model.full)) moveWhy(C);
  if (!/Dual/.test(model.full)) moveSynchroniser(C);   // Bio Comfort: the Synchroniser is part of the product, not a menu topic (owner, 14 Dec)
  C.coverTex = HS.covers.map((f) => '__BASE__' + assetName(model.key, f));
  if (model.depthNames) { const ds = Object.keys(model.depthNames).map(Number); C.depthFig = {}; ds.forEach((cm) => { C.depthFig[cm] = depthFigure(cm, ds.find((x) => x !== cm) || cm); }); }
  /* owner, 16 Dec: the opening text, and "Organic" instead of "Natural" in every title */
  C.home.opening = OPENING[/Dual/.test(model.full) ? 'dual' : 'bio']; C.topics[0].qs[0].lead = C.home.opening;
  { const hr = HERO[/Dual/.test(model.full) ? 'dual' : 'bio']; C.home.hx = hr; C.home.hsub = HEADER_SUB; C.home.selHead = H0.selHead || ''; C.home.dual = /Dual/.test(model.full); }   /* owner, 17 Dec: the Welcome title is his line, not the name again */
  organicTitles(C);
  JSON.stringify(C).replace(/__BASE__([\w.-]+)/g, (m, n) => { media.add(n); return m; });
  return { C, media: [...media], routes };
}


/* "Natural" -> "Organic" in titles (owner, 16 Dec): the product's own titles, subtitles, kickers and labels, not the sentences of the answers.
   Whole-word, both cases only where the field is a product line (sub, kicker, selLine, review line); only the capitalised word in a heading. */
function organicTitles(C) {
  const HEAD = new Set(['title', 'name', 'label', 'aboutTitle', 'h', 'hint', 'done', 'reviewTitle', 'full', 'text', 'alt']), LINE = new Set(['sub', 'kicker', 'selLine', 'reviewLine', 'head']);
  const log = [];
  const walk = (o, key) => {
    if (Array.isArray(o)) { o.forEach((v, i) => { if (typeof v === 'string' && key === 'title') o[i] = fix(v, true); else walk(v, key); }); return; }
    if (!o || typeof o !== 'object') return;
    for (const [k, v] of Object.entries(o)) {
      if (typeof v === 'string') { if (HEAD.has(k)) o[k] = fix(v, true); else if (LINE.has(k)) o[k] = fix(v, false); }
      else walk(v, k);
    }
  };
  /* kept as they are: the raw-material steps of the origin diagram (Natural Rubber, Natural Dunlop), the two origin questions that explain natural latex, and "Natural Sleep" */
  const KEEP = /^Natural (Rubber|Dunlop)$|(Where Does|What Does) Natural Latex|Natural Sleep/;
  const fix = (v, headOnly) => { if (KEEP.test(v) || (!headOnly && /\.$/.test(v))) return v; const n = v.replace(headOnly ? /\bNatural\b/g : /\bNatural\b/g, 'Organic').replace(headOnly ? /(?!)/g : /\bnatural\b/g, 'organic'); if (n !== v) log.push(v + '  =>  ' + n); return n; };
  walk(C, '');
  if (process.env.ORGANIC_LOG) fs.writeFileSync(process.env.ORGANIC_LOG, (fs.existsSync(process.env.ORGANIC_LOG) ? fs.readFileSync(process.env.ORGANIC_LOG, 'utf8') : '') + '== ' + C.model.key + '\n' + [...new Set(log)].join('\n') + '\n');
}

/* The Synchroniser is not a topic of the menu (owner, 14 Dec). Its four questions go where it belongs: the construction with the capsules (Capsule Core),
   the adaptation of the mattress to the body (Cloud Comfort) and the ventilation. The topic is taken out and every link that pointed into it or past it follows. */
function moveSynchroniser(C) {
  const T = C.topics, S = 5;
  if (!/^Synchroniser/.test(T[S].title) || T[S].qs.length !== 4) throw new Error('the Synchroniser topic is not where it was expected');
  const q = T[S].qs, MOVED = { 0: [2, 6], 1: [4, 6], 2: [4, 7], 3: [7, 4] };
  [[0, 2], [1, 4], [2, 4], [3, 7]].forEach(([i, to]) => { if (T[to].qs.length !== MOVED[i][1]) throw new Error('Synchroniser: topic ' + to + ' does not end where expected'); T[to].qs.push(q[i]); });
  T.splice(S, 1);
  const walk = (o) => {
    if (Array.isArray(o)) return o.forEach(walk);
    if (!o || typeof o !== 'object') return;
    if (typeof o.t === 'number' && typeof o.q === 'number' && (o.k === 'q' || o.k === undefined) && !('film' in o)) {
      if (o.t === S) { const m = MOVED[o.q] || MOVED[0]; o.t = m[0]; o.q = m[1]; } else if (o.t > S) o.t -= 1;
    }
    Object.keys(o).forEach((k) => walk(o[k]));
  };
  walk(C.topics); walk(C.gallery); walk(C.studies); walk(C.stepPages); walk(C.home); walk(C.guideFig);
  C.micro.rules = C.micro.rules.filter((r) => r.t !== S).map((r) => Object.assign({}, r, r.t > S ? { t: r.t - 1 } : {})).concat([{ film: 'zones', t: 2, from: 6, to: 6 }]);
}

/* The owner's own wording (src/content.mjs) replaces the book's questions in place; new questions go to the end of a topic. */
function applyContent(topics, model) {
  const dual = /Dual/.test(model.full), fill = (s) => s && s.replace(/\{name\}/g, model.full);
  const list = [].concat(dual ? DUAL_WHY : SYNCHRONISER, CERTIFICATES, DELIVERY);
  const keepSetUp = dual ? Object.assign({}, topics[11].qs[2], { label: 'Topper On Top' }) : null;   // Dual Plush: where the two pieces go is its own, so it stays
  const before = topics.map((t) => t.qs.slice());   // the book's own questions, for the pictures the new ones keep
  if (dual) {   // "Why Dual Plush?" replaces "Why Bio Comfort?": its capsule questions move to the topics they belong to, "Made To Order" is Delivery's
    const old = topics[1].qs;
    topics[3].qs.push(old[0], old[1]); topics[4].qs.push(old[2]); topics[6].qs.push(old[4]);
    topics[1] = { title: 'Why Dual Plush?', qs: [], groups: topics[1].groups, extras: topics[1].extras };
  }
  for (const o of list) {
    const [t, i] = o.at, T = topics[t];
    if (!T) throw new Error('content: no topic ' + t);
    const old = o.add ? null : T.qs[i];
    if (o.add ? i !== T.qs.length : !old) throw new Error(`content: question ${t}/${i} does not fit (${T.qs.length} questions)`);
    const keep = t === 5;   // the Synchroniser keeps the book's gallery link
    const src = o.inherit ? before[o.inherit[0]][o.inherit[1]] : null;
    const q = { label: o.label, title: o.title, lead: fill(o.lead), note: undefined,
      qa: { fig: src ? src.qa.fig : null, facts: src ? undefined : o.facts,   // a picture and the fact tiles do not both fit the Quick Answer frame
         parts: o.parts, closer: src ? src.qa.closer : null, gallery: src ? src.qa.gallery : keep && old ? old.qa.gallery : null },
      fe: { fig: src ? src.fe.fig : null, secs: o.secs.map((s) => ({ h: s.h, b: fill(s.b) })), closer: src ? src.fe.closer : null, gallery: src ? src.fe.gallery : keep && old ? old.fe.gallery : null } };
    if (o.add) T.qs.push(q); else T.qs[i] = q;
  }
  { const w = WHO[dual ? 'dual' : 'bio'], q = topics[w.at[0]].qs[w.at[1]];   // the first question of "Who Is It For?": the buyer, then the book's own words
    q.label = w.label; q.title = w.title; q.lead = w.lead; q.qa.fig = null; q.fe.fig = null; q.qa.facts = w.facts;   // text first: the buyer is described in words, with three fact tiles q.qa.parts = w.parts;
    q.fe.secs = w.secs.map((s) => ({ h: s.h, b: s.b })); }
  if (dual) topics[11].qs.push(keepSetUp);
  if (!dual) { const sc = topics[SYNCHRONISER_NOTE.at[0]].qs[SYNCHRONISER_NOTE.at[1]].fe.secs; sc[sc.length - 1].b += ' ' + SYNCHRONISER_NOTE.sec.b; }   // one sentence added to the last section: the page has no room for a further section
  if (dual) { const q = topics[DUAL_NOTE.at[0]].qs[DUAL_NOTE.at[1]]; q.fe.secs.push({ h: DUAL_NOTE.sec.h, b: DUAL_NOTE.sec.b }); }
}

/* Dual Plush: the book's links to the five old "Why Bio Comfort?" questions follow them to their new places */
function moveWhy(C) {
  const MOVED = { 0: [3, 5], 1: [3, 6], 2: [4, 6], 3: [11, 0], 4: [6, 5] };
  const walk = (o) => {
    if (Array.isArray(o)) return o.forEach(walk);
    if (!o || typeof o !== 'object') return;
    if (o.k === 'q' && o.t === 1 && typeof o.q === 'number') { const m = MOVED[o.q]; if (!m) throw new Error('Why: no new place for question ' + o.q); o.t = m[0]; o.q = m[1]; }
    Object.keys(o).forEach((k) => walk(o[k]));
  };
  walk(C.gallery); walk(C.studies); walk(C.stepPages); walk(C.guideFig);   // not the topics or the Welcome screen: they already speak the new numbers
}

/* ---------- the bundle ---------- */
function bundle(model, C) {
  const hostPath = path.join(REPO, model.host.src), hostBuf = fs.readFileSync(hostPath);
  if (!sha(hostBuf).startsWith(model.host.sha256)) throw new Error('the parent bundle is not the approved one: ' + model.host.src);
  const src = hostBuf.toString('utf8');
  const iEngine = src.indexOf('\n  /* Revision 17: THE EXPERIENCE TV AS APPROVED');
  const iHost = src.search(/\/\* Botanic (Dual Plush )?Experience: the host of the television/);
  if (iEngine < 0 || iHost < 0) throw new Error('cannot find the engine / host boundaries in ' + model.host.src);
  let start = src.slice(0, iEngine), host = src.slice(iHost);
  if (!/\}\)\(\);\s*$/.test(src.slice(0, iHost))) throw new Error('unexpected end of the start part');

  /* START: our header and config (products: live + test; no Standard kit or certificate logos: BC06 draws its own) */
  start = onceRe(start, /^\/\*[\s\S]*?\*\/\n/, `/* ${model.full} Experience TV (BC06). Built by bio-comfort/build-bio.mjs from the approved Botanic Revision 18 start and host
   (${path.basename(model.host.src)}, sha256 ${sha(hostBuf).slice(0, 16)}) and the BC06 engine. Ecwid stays the executor: options, price,
   bag and checkout are the shop's own. Starts only on the listed products, never on phones. ?ddtv=off switches it off. */\n`, 'header');
  start = onceRe(start, /window\.__DDTVX_CONFIG = window\.__DDTVX_CONFIG \|\| \{[\s\S]*?\};/,
    `window.__DDTVX_CONFIG = window.__DDTVX_CONFIG || { version: "__VERSION__", products: ${JSON.stringify([model.live, model.test].filter(Boolean))}, phoneMaxShortSide: 600,\n    base: base, fontCss: "https://api.fontshare.com/v2/css?f[]=chillax@400,500,600&display=swap" };`, 'config');

  /* HOST: one read-only call more for the television: the shop's own choices of an option (text only, enabled only) */
  host = once(host, 'shop: shop, addToBag: addToBag, checkout: checkout,',
    "options: function (role) { var s = ROLE[role] ? selectFor(role) : null; if (!s) return []; var o = [], i, t; for (i = 0; i < s.options.length; i++) { t = txt(s.options[i]); if (!t || s.options[i].disabled || /^please\\s+choose/i.test(t) || /contact\\s+us/i.test(t)) continue; var b = t.replace(/\\s*\\([+\u2212-][^)]*\\)\\s*$/, ''), m = /\\(\\s*([+\u2212-])\\s*([^)]*)\\)\\s*$/.exec(t), v = m && !/%/.test(m[2]) ? ddNum(m[2]) : NaN; o.push({ text: b, mod: m && v === v ? (m[1] === '+' ? v : -v) : (m ? null : 0), key: role === 'firmness' ? shopKey('firmness', b) : null }); } return o; },\n      shop: shop, addToBag: addToBag, checkout: checkout,", 'options');
  /* the shop's own picture gallery is not left under the television (Botanic hides it the same way: kept in the page, out of sight);
     the television carries its own gallery of the same pictures */
  host = once(host, 'html.ddtv-on .product-details__sidebar,html.ddtv-on .details-product-share{', 'html.ddtv-on .product-details__gallery,html.ddtv-on .product-details__sidebar,html.ddtv-on .details-product-share{', 'gallery');
  /* the page around the television in the BC06 colours (the host's rules themselves are unchanged) */
  const PAL = [['#6E8601', '#006591'], ['#566901', '#004F72'], ['#FBFBED', '#F4F9FC'], ['#D6CFBC', '#CFE0EC'], ['#FEFEF6', '#FFFFFF'], ['#384442', '#154963'], ['#2E3633', '#154963'], ['rgba(24,29,27,.96)', 'rgba(21,73,99,.96)'], ['rgba(251,251,237,.88)', 'rgba(255,255,255,.88)'], ['rgba(46,54,51,.86)', 'rgba(21,73,99,.86)'],
    /* the Dual Plush host's own page colours (its olive back-box button, dark text and hover; seen live on 16 Dec) and the two cream veils */
    ['#A7A93B', '#006591'], ['#4B4732', '#004F72'], ['#2C2A1E', '#154963'], ['#383626', '#154963'], ['rgba(254,254,246,.42)', 'rgba(255,255,255,.42)'], ['rgba(251,251,237,.5)', 'rgba(244,249,252,.5)']];
  const iCss = host.indexOf('var PAGE_CSS ='), jCss = host.indexOf('function pageStyle()');
  let pageCss = host.slice(iCss, jCss);
  for (const [a, b] of PAL) pageCss = pageCss.split(a).join(b);
  { const BIO = new Set(['#CFE0EC', '#006591', '#F4F9FC', '#154963', '#FFFFFF', '#004F72']);   /* only approved Bio tokens may remain */
    const left = (pageCss.match(/#[0-9A-Fa-f]{6}\b/g) || []).filter((c) => !BIO.has(c.toUpperCase()));
    if (left.length) throw new Error('page colours not mapped to Bio: ' + [...new Set(left)].join(' ')); }
  host = host.slice(0, iCss) + pageCss + host.slice(jCss);
  /* the words of the box between the television and the shop's own page, in the BC06 names (Experience TV / Standard View are both inside the television) */
  host = onceRe(host, /function infoHtml\(inStd\) \{[\s\S]*?\n  \}\n/, `function infoHtml(inStd) {
    if (inStd) return '<div class="ddtv-sw__t"><p class="ddtv-info__h">You are on the shop page</p><p>Every option of this mattress in the shop\\'s own selectors. The Interactive View shows the same choices with the explanations beside them.</p></div>';
    return '<p class="ddtv-info__h">${model.full}: the full description</p><p>The Interactive View above holds every answer, and the Classic View lists the same answers plainly. The complete written description and the shop page stay available here.</p>';
  }\n`, 'info words');
  /* the two parent hosts name these buttons differently (Botanic: Standard Product View / Optimised Preview; Dual: Standard / Compact Module) */
  host = onceRe(host, /to\.textContent = 'Open the Standard (Product View|Module)';/, "to.textContent = 'Open the shop page';", 'button 1');
  host = onceRe(host, /bk\.textContent = 'Open the (Optimised Preview|Compact Module)';/, "bk.textContent = 'Open the Interactive View';", 'button 2');
  /* the Classic View's order card and "ready" bag button (the host's DDO_CSS, Botanic green): the approved Bio tokens instead (16 Dec) */
  for (const NAME of ['DDO_CSS = ', 'DDG_CSS = ']) { const i = host.indexOf(NAME), j = host.indexOf("';\n", i); if (NAME === 'DDG_CSS = ' && i < 0) continue; if (i < 0 || j < 0) throw new Error(NAME + 'not found');
    const DDO = { '#3E6B1F': '#006591', '#2F5416': '#004F72', 'rgba(62,107,31,.28)': 'rgba(0,101,145,.28)', '#26331A': '#154963', 'rgba(38,51,26,.10)': 'rgba(21,73,99,.10)',
      '#33412A': '#26445B', '#D5DCC8': '#D8E9F4', '#4B5440': '#3D5A70', '#5A5A44': '#5C7A91', '#8A9477': '#9CC7E2', '#4B4732': '#3D5A70', '#C9DDA8': '#C9DFEE' };
    let blk = host.slice(i, j); for (const [f, t] of Object.entries(DDO)) blk = blk.split(f).join(t);
    if (/#(3E6B1F|2F5416|26331A|33412A|4B5440|4B4732|C9DDA8)|rgba\((62,107,31|38,51,26)/.test(blk)) throw new Error('a Botanic colour is left in ' + NAME);
    host = host.slice(0, i) + blk + host.slice(j); }
  /* the Classic View (16 Dec, the owner's Standard View instruction): Bio Comfort Dual Plush has a fixed depth (28 cm) and no depth selector in
     the shop, so the Botanic Dual Plush guided order skips the depth step */
  host = host.split("' of 5 chosen").join("' of ' + STD_ORDER.length + ' chosen");   // the guided selection counts the model's own steps (Bio Dual: four)
  if (/STD_ORDER = \['size', 'depth', 'firmness', 'cover', 'finish'\];/.test(host)) host = once(host, "STD_ORDER = ['size', 'depth', 'firmness', 'cover', 'finish'];", "STD_ORDER = ['size', 'firmness', 'cover', 'finish'];", 'dual std order');
  host = patchHostHome(host, once);   /* owner, 17 Dec (Revision 19.8: both Bio models): Home icon and the name lead home in the Classic View (Dual Plush only) */
  host = onceRe(host, /\/\* Botanic (Dual Plush )?Experience: the host of the television/, `/* ${model.full} Experience: the host of the television (Botanic Revision 18 host, reused; see build-bio.mjs for every change)`, 'host header');

  let engine = fs.readFileSync(path.join(HERE, 'src/engine.js'), 'utf8');
  const logo = 'data:image/webp;base64,' + fs.readFileSync(path.join(HERE, 'src/logo.webp')).toString('base64');
  engine = once(engine, '/*__STANDARD_VIEW__*/', fs.readFileSync(path.join(HERE, 'src/standard-view.js'), 'utf8'), 'standard view');
  engine = once(engine, '__CSS__', JSON.stringify(css()), 'css');
  engine = once(engine, '__LOGO__', JSON.stringify(logo), 'logo');
  engine = once(engine, '__DATA__', JSON.stringify(JSON.stringify(C)), 'data');
  let out = start + engine + '})();\n' + host;
  const version = sha(out).slice(0, 10);
  out = once(out, '__VERSION__', version, 'version');
  return out;
}

const want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(MODELS);
const manifest = fs.existsSync(path.join(DIST, 'manifest.json')) ? JSON.parse(fs.readFileSync(path.join(DIST, 'manifest.json'), 'utf8')) : {};
for (const key of want) {
  const model = MODELS[key]; if (!model) throw new Error('unknown model ' + key);
  const book = JSON.parse(fs.readFileSync(path.join(HERE, 'source', key, 'book.json'), 'utf8'));
  const { C, media } = compile(model, book);
  if (process.env.DUMP_C) fs.writeFileSync(process.env.DUMP_C + '/' + key + '.C.json', JSON.stringify(C, null, 1));
  let js = bundle(model, C);
  /* publication names: the media host stores a file as <stem>-<first 20 hex of its sha256>.<ext> (the bridge's content-addressed publisher),
     so the bundle names every picture that way: stem = the model key, hash = the file's own bytes. A job publishes it as <key>.<ext>. */
  const pub = new Map();
  for (const m of media) {
    const buf = fs.readFileSync(assetPaths.get(m) || path.join(HERE, 'source', key, 'media', m));
    pub.set(m, { to: `${key}-${sha(buf).slice(0, 20)}${path.extname(m)}`, from: assetPaths.get(m) || path.join(HERE, 'source', key, 'media', m) });
  }
  for (const [m, v] of pub) js = js.split(m).join(v.to);
  { /* the Classic View's description generator (standard/build-standard.mjs) reads the same content, under the published picture names */
    let cj = JSON.stringify(C); for (const [m, v] of pub) cj = cj.split(m).join(v.to);
    fs.mkdirSync(path.join(HERE, 'standard', 'data'), { recursive: true }); fs.writeFileSync(path.join(HERE, 'standard', 'data', key + '.C.json'), cj); }
  const name = `${key}-tv-${sha(js).slice(0, 20)}.js`;
  for (const f of fs.readdirSync(DIST)) if (new RegExp('^' + key + '-tv-[0-9a-f]{20}\\.js$').test(f)) fs.unlinkSync(path.join(DIST, f));
  fs.writeFileSync(path.join(DIST, name), js);
  for (const v of pub.values()) fs.copyFileSync(v.from, path.join(DIST, 'media', v.to));
  const nq = C.topics.reduce((n, t) => n + t.qs.length, 0);
  manifest[key] = { tv: name, bytes: js.length, media: [...pub.values()].map((v) => v.to), topics: C.topics.length, questions: nq, gallery: C.gallery.length, studies: C.studies.length, host: model.host };
  console.log(`${key}: ${name} (${(js.length / 1024).toFixed(0)} KB) · ${C.topics.length} topics · ${nq} questions · ${C.gallery.length} views · ${C.studies.length} studies · ${media.length} media files`);
}
fs.writeFileSync(path.join(DIST, 'manifest.json'), JSON.stringify(manifest, null, 1));
{ const keep = new Set(Object.values(manifest).flatMap((v) => v.media));   // no stale pictures of earlier builds in dist/media
  for (const f of fs.readdirSync(path.join(DIST, 'media'))) if (!keep.has(f)) fs.unlinkSync(path.join(DIST, 'media', f)); }
