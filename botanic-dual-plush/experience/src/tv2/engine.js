/* Revision 17: THE EXPERIENCE TV AS APPROVED ON 12 DEC (design proposal O01–O11, D01–D10, R1, R2, tablet), for both models.
   Header · Explore band (two rows + All topics) · left: the parts of the topic · centre: Quick answer / Full explanation ·
   right: Your selection. Select & Buy runs as cards, one step at a time; reading never selects, selecting never forces reading.
   Ecwid stays the executor: the host (below) sets the shop's own dropdowns, reads the shop's own price and presses the shop's own
   Add to Bag, only when the customer presses ours. Placeholders (__X__) are filled in by build-tv2.mjs. */
window.__DDTVX_TV = function (R, H) {
  'use strict';
  var M = __MODEL__, CSS = __CSS__, C = __CONTENT__, FIN = __FIN__, LOGO = __LOGO__, THEME = __THEME__;
  var D = JSON.parse(__DATA__.split('__BASE__').join(window.__DDTVX_CONFIG.base));
  var DP = M === 'dp';
  R.innerHTML = '<style>' + CSS + '</style><div class="tv2 m-' + M + '"><div class="tv" role="application" aria-label="' + esc(THEME.name + ' ' + THEME.model) + ' Experience TV">' +
    '<header class="hd" id="hd"></header><nav class="band" id="band" aria-label="Explore"></nav><div class="body" id="body"></div></div>' +
    '<div class="zoom" id="zoom" hidden role="dialog" aria-modal="true" aria-label="Enlarged photo"></div><div class="toast" id="toast" role="status" aria-live="polite"></div></div>';
  var W = R.querySelector('.tv2');
  function $(s) { return R.querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- icons (currentColor) ---------- */
  var IC = {
    ch: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    back: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    jump: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ok: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="var(--act)"/><path d="M6 10.3l2.6 2.6L14.2 7.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    todo: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2.4" opacity=".7"/></svg>',
    cur: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="10" cy="10" r="3.6" fill="currentColor"/></svg>',
    cam: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="5.5" width="16" height="11" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M7 5.5l1.3-2h3.4l1.3 2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="10" cy="11" r="3" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    grid: '<svg viewBox="0 0 20 20" aria-hidden="true" width="16" height="16"><g fill="currentColor"><rect x="2.5" y="2.5" width="6.5" height="6.5" rx="1.5"/><rect x="11" y="2.5" width="6.5" height="6.5" rx="1.5"/><rect x="2.5" y="11" width="6.5" height="6.5" rx="1.5"/><rect x="11" y="11" width="6.5" height="6.5" rx="1.5"/></g></svg>',
    play: '<svg viewBox="0 0 20 20" aria-hidden="true" width="16" height="16"><circle cx="10" cy="10" r="9" fill="currentColor"/><path d="M8 6.3v7.4l6-3.7z" fill="#fff"/></svg>',
    zoom: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12.6 12.6L17 17M8.5 6v5M6 8.5h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    close: '<svg viewBox="0 0 20 20" aria-hidden="true" width="16" height="16"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    edit: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 17l1-4 9-9 3 3-9 9z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    bag: '<svg viewBox="0 0 20 20" aria-hidden="true" width="16" height="16"><path d="M4 7h12l-1 10H5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M7.5 7V5.5a2.5 2.5 0 015 0V7" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    help: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M7.7 7.7a2.4 2.4 0 114 1.9c-1 .6-1.7 1.1-1.7 2.2M10 14.3v.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    zip: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v16M8 4h4M8 7h4M8 10h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="7.5" y="12" width="5" height="5" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
  };

  /* ---------- the state ---------- */
  var S = { view: 'tv', mode: 'read', g: C.band[0][0], s: null, ans: 'quick', part: 0, step: null, cmp: {}, covDec: 'fabric', gal: { i: 0, from: null }, trail: null, ret: null,
    size: null, depth: null, firmness: null, cover: null, finish: null, bagged: null, pick: {}, edit: {}, fam: null, weight: null, height: null, editing: null, changed: null, last: null };
  S.s = C.groups[S.g].subs[0].id;
  var HIST = [];

  /* ---------- the four steps ---------- */
  var STEPS = DP
    ? [{ id: 'size', label: 'Size', roles: ['size'] }, { id: 'depth', label: 'Depth', roles: ['depth'] }, { id: 'firmness', label: 'Firmness mix', short: 'Firmness mix', roles: ['firmness'] }, { id: 'covers', label: 'Covers', roles: ['cover', 'finish'] }]
    : [{ id: 'size', label: 'Size', roles: ['size'] }, { id: 'depth', label: 'Depth', roles: ['depth'] }, { id: 'firmness', label: 'Firmness', roles: ['firmness'] }, { id: 'cover', label: 'Cover', roles: ['cover'] }];
  function stepOf(id) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return STEPS[i]; return null; }
  function stepIx(id) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return i; return -1; }
  function stepDone(st) { return st.roles.every(function (r) { return S[r] != null; }); }
  function doneCount() { return STEPS.filter(stepDone).length; }
  function stepOfRole(r) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].roles.indexOf(r) >= 0) return STEPS[i]; return null; }
  /* the questions that help with a step (opening one never selects anything) */
  var QS = DP ? {
    size: [['discover', 'Custom made'], ['discover', 'At a glance'], ['delivery', 'Made to order'], ['delivery', 'What to expect']],
    depth: [['guide', 'Why depth matters'], ['guide', 'Covers and depth'], ['discover', 'At a glance'], ['quality', 'Warranty conditions']],
    firmness: [['guide', 'How the mix works'], ['guide', 'Two related firmnesses'], ['guide', 'What firmness means'], ['why', 'Your weight decides']],
    covers: [['guide', 'One cover or two?'], ['guide', 'Covers and depth'], ['guide', 'Zip and washing'], ['guide', 'Cover system']],
    review: [['delivery', 'Made to order'], ['delivery', 'Delivery journey'], ['quality', 'Warranty & durability'], ['guide', 'Covers and depth']]
  } : {
    size: [['discover', 'Custom made'], ['discover', 'At a glance'], ['delivery', 'Made to order'], ['delivery', 'What to expect']],
    depth: [['discover', 'Custom made'], ['discover', 'At a glance'], ['comfort', 'Who it is for'], ['warranty', 'Conditions']],
    firmness: [['discover', 'Who it is for'], ['comfort', 'Who it is for'], ['comfort', 'How density works'], ['support', 'Bearing force']],
    cover: [['hygiene', 'Zip and washing'], ['warranty', 'Covers and warranty'], ['hygiene', 'Cleaner sleep'], ['ventilation', 'Airflow']],
    review: [['delivery', 'Made to order'], ['delivery', 'Delivery journey'], ['warranty', 'Warranty + gift'], ['hygiene', 'Zip and washing']]
  };
  /* an answer that belongs to a choice offers "Open in <step>" (R2) */
  var LINK = DP ? { 'guide/why-depth-matters': ['depth'], 'guide/covers-and-depth': ['covers', 'fabric'], 'guide/how-the-mix-works': ['firmness'], 'guide/two-related-firmnesses': ['firmness'],
    'guide/what-firmness-means': ['firmness'], 'guide/one-cover-or-two': ['covers', 'finish'], 'guide/zip-and-washing': ['covers', 'fabric'], 'guide/cover-system': ['covers', 'fabric'],
    'hygiene/zip-and-washing': ['covers', 'fabric'], 'why/your-weight-decides': ['firmness'], 'discover/custom-made': ['size'] }
    : { 'hygiene/zip-and-washing': ['cover'], 'warranty/covers-and-warranty': ['cover'], 'discover/custom-made': ['size'], 'benefits/custom-made': ['size'], 'comfort/who-it-is-for': ['firmness'], 'support/bearing-force': ['firmness'] };

  function subOf(g, label) { var G = C.groups[g]; if (!G) return null; for (var i = 0; i < G.subs.length; i++) if (G.subs[i].label === label || G.subs[i].id === label) return G.subs[i]; return null; }
  function grp() { return C.groups[S.g]; }
  function sub() { return subOf(S.g, S.s) || grp().subs[0]; }
  function bandOf(g) { return C.groups[g] && C.groups[g].under ? C.groups[g].under : g; }
  function labelOf(g) { var L = C.groups[g].label; return g === 'delivery' ? 'Delivery · 20 days' : g === 'zones' ? '7-Zone' : L; }

  /* ---------- selection, prices (Ecwid's texts drive every shown price) ---------- */
  var SHORT = ['Organic Cotton', 'Cotton / Wool', 'Aloe Vera Blend', 'Cashmere + Silver'];
  function selOf() {
    var o = { size: S.size ? { key: S.size.label, label: S.size.dims[0] + ' × ' + S.size.dims[1] + ' cm' } : null, firmness: S.firmness ? { key: S.firmness, label: S.firmness } : null,
      depth: S.depth ? { key: S.depth.i, label: S.depth.cm + ' cm' } : null, cover: S.cover ? { key: S.cover.i, label: SHORT[S.cover.i] } : null };
    if (DP) o.finish = S.finish ? { key: S.finish.i, label: S.finish.short } : null;
    return o;
  }
  function sig() { return DDRules.signature(selOf()); }
  function inch(cm) { return (cm / 2.54).toFixed(1); }
  function shop() { try { return H.shop ? H.shop(S) : null; } catch (e) { return null; } }
  function num(t) {
    var s = String(t || '').replace(/[\s  ]/g, '').replace(/[^\d.,]/g, ''); if (!s) return NaN;
    var c = s.lastIndexOf(','), d = s.lastIndexOf('.'), k = Math.max(c, d); if (k < 0) return +s;
    if ((c >= 0 && d >= 0) || s.length - k - 1 <= 2) return +(s.slice(0, k).replace(/[.,]/g, '') + '.' + s.slice(k + 1));
    return +s.replace(/[.,]/g, '');
  }
  function cur() { var sh = shop(), m = sh && String(sh.cur).match(/^[^\d]*/); return m && m[0].trim() ? m[0].trim() : '£'; }
  function money(v) { var n = Math.abs(v), t = n.toFixed(2).split('.'); return cur() + t[0].replace(/\B(?=(\d{3})+$)/g, ',') + '.' + t[1]; }
  /* the share of the list price the shop asks today (0.8 with 20% off); null while the shop shows no earlier price */
  function factor() { var sh = shop(); if (!sh || !sh.old) return null; var a = num(sh.old), b = num(sh.cur); return a > 0 && b > 0 && b < a ? b / a : null; }
  function offPct() { var f = factor(); return f ? Math.round((1 - f) * 100) : 0; }
  function delta(mod) {   // a choice's price on a card: "Included" or "+ £124.80" (after the shop's offer when there is one)
    if (!mod) return 'Included <small>in the starting price</small>';
    var f = factor(); return '+ ' + money(mod * (f || 1)) + ' <small>' + (f ? offPct() + '% off included' : 'list price') + '</small>';
  }
  function modOf(role, v) { if (!v) return 0; if (role === 'firmness') { if (!DP) return 0; var m = mixOf(v); return m ? m.mod : 0; } return v.mod || 0; }
  function mixOf(key) { if (!DP) return null; for (var i = 0; i < D.mixes.length; i++) if (D.mixes[i].key === key) return D.mixes[i]; return null; }

  /* ---------- Original firmness by body weight (DDFirmnessCore bands) ---------- */
  var B = window.DDFirmnessCore ? DDFirmnessCore.bands : { softMax: 48, mediumMax: 87, firmMax: 114, extraFirmMin: 115 };
  function st(kg) { var lb = Math.round(kg * 2.20462), s = Math.floor(lb / 14); return s + ' st ' + (lb - s * 14) + ' lb'; }
  /* owner, 12 Dec: the ranges shown are the description's own (Medium 49–83 kg); the calculator's bands stay as they are */
  B = { softMax: 48, mediumMax: 83, firmMax: 114, extraFirmMin: 115 };
  var FIRMS = [['Soft', 'Up to ' + B.softMax + ' kg', 'up to ' + st(B.softMax), 'soft'], ['Medium', (B.softMax + 1) + '–' + B.mediumMax + ' kg', st(B.softMax + 1) + ' – ' + st(B.mediumMax), 'medium'],
    ['Firm', (B.mediumMax + 1) + '–' + B.firmMax + ' kg', st(B.mediumMax + 1) + ' – ' + st(B.firmMax), 'firm'], ['Extra Firm', B.extraFirmMin + ' kg and over', st(B.extraFirmMin) + ' and over', 'xfirm']];
  function firmRec() {
    if (DP) { if (S.weight == null) return null; return S.weight < 60 ? D.mixes[0].key : S.weight < 95 ? D.mixes[1].key : D.mixes[2].key; }
    if (S.weight == null || S.height == null || !window.DDFirmnessCore) return null;
    var r = DDFirmnessCore.recommend(S.weight, S.height); return { 'SOFT': 'Soft', 'MEDIUM': 'Medium', 'FIRM': 'Firm', 'EXTRA FIRM': 'Extra Firm' }[r.display] || null;
  }

  /* ---------- size families ---------- */
  var SGRP = [{ id: 'single', name: 'Single', lo: 0, hi: 100 }, { id: 'smalldouble', name: 'Small Double', lo: 101, hi: 129 }, { id: 'double', name: 'Double', lo: 130, hi: 149 },
    { id: 'king', name: 'King', lo: 150, hi: 179 }, { id: 'superking', name: 'Super King', lo: 180, hi: 199 }, { id: 'emperor', name: 'Emperor', lo: 200, hi: 9999 }];
  function sgOf(s) { for (var k = 0; k < SGRP.length; k++) if (s.dims[0] >= SGRP[k].lo && s.dims[0] <= SGRP[k].hi) return SGRP[k]; return SGRP[SGRP.length - 1]; }
  function sgSizes(g) { return D.sizes.filter(function (s) { return sgOf(s) === g; }); }

  /* ---------- values as words ---------- */
  function val(role) {
    var v = S[role]; if (v == null) return null;
    if (role === 'size') return v.name + ' · ' + v.dims[0] + ' × ' + v.dims[1] + ' cm';
    if (role === 'depth') return v.cm + ' cm · ' + v.name;
    if (role === 'firmness') { if (DP) { var m = mixOf(v); return m ? m.mix : v; } var f = FIRMS.filter(function (x) { return x[0] === v; })[0]; return v + (f ? ' · ' + f[1] : ''); }
    if (role === 'cover') return DP ? SHORT[v.i] : v.name;
    if (role === 'finish') return v.name;
    return '';
  }
  function rowVal(st) {
    if (DP && st.id === 'covers') { if (!S.cover && !S.finish) return null; return (S.cover ? SHORT[S.cover.i] : 'Fabric to choose') + ' · ' + (S.finish ? (S.finish.i === 0 ? 'separate covers' : 'one shared cover') : 'finish to choose'); }
    return val(st.roles[0]);
  }
  var TODO = DP ? { size: 'Choose your size', depth: '23 cm or 28 cm', firmness: 'Compare three mixes', covers: 'Fabric and finish' } : { size: 'Choose', depth: 'Choose', firmness: 'Choose', cover: 'Choose' };

  /* ---------- the regions: written only when their HTML changes (a playing film never restarts, nothing blinks) ---------- */
  /* Revision 18: Title Case for every title and label (the old rule: "Removable Cover"); the model's key words in bold, once per
     paragraph, from its own key-word scheme (Round LIX, 4 Dec 2026); the texts themselves are never changed, only wrapped */
  var TERMS = ((D.terms && D.terms.bold) || []).slice().sort(function (a, b) { return b.length - a.length; });
  var TRX = TERMS.length ? new RegExp('(^|[^A-Za-z0-9-])(' + TERMS.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')(?![A-Za-z0-9])', 'g') : null;
  var UNIT = /^(cm|kg|mm|in|st|lb|x|×|vs\.?|°c)$/i;
  function tc(t) { var pv = ''; return t.split(/(\s+)/).map(function (w) { if (!w.trim()) return w; var p = pv; pv = w; if (UNIT.test(w) && (!/^(in|x)$/i.test(w) || /[\d″"]$/.test(p))) return w; return w.replace(/(^|[-\/(“"‘+&])([a-z])/g, function (m, a, c) { return a + c.toUpperCase(); }); }).join(''); }
  function texts(el, skip) { var out = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n; while ((n = w.nextNode())) { if (skip && n.parentNode.closest(skip) && el.contains(n.parentNode.closest(skip))) continue; out.push(n); } return out; }
  function polish(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('h1,h2,h3,h4,.tp,.at,.ctop .tab > span,.shead .tab,.chips button,.pb .x,.fb,.hb,.rb,.opt b,.fams b,.ln b,.dec b,.choose,.vg,.adj b,.rvr .k').forEach(function (el) {
      texts(el, 'small,.k,.rd,i,svg,.pos').forEach(function (n) { var v = tc(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; });
      if (el.tagName === 'H1') el.classList.toggle('q', /\?\s*$/.test(el.textContent));
    });
    if (!TRX) return;
    root.querySelectorAll('.blocks p,.lead,.card .ds,.step p,td,.note span,.chgbox span,.out,.adj span,.fact p').forEach(function (el) {
      if (el.__kw) return; el.__kw = 1; var done = {};
      texts(el, 'b,strong,button,a,small').forEach(function (n) {
        var t = n.nodeValue, out = [], last = 0, m; TRX.lastIndex = 0;
        while ((m = TRX.exec(t))) { var k = m[2].toLowerCase(), at = m.index + m[1].length; if (done[k]) continue; done[k] = 1; out.push(t.slice(last, at)); out.push([m[2]]); last = at + m[2].length; }
        if (!out.length) return; out.push(t.slice(last));
        var f = document.createDocumentFragment(); out.forEach(function (x) { if (typeof x === 'string') { if (x) f.appendChild(document.createTextNode(x)); } else { var b = document.createElement('b'); b.className = 'kw'; b.textContent = x[0]; f.appendChild(b); } });
        n.parentNode.replaceChild(f, n);
      });
    });
  }
  var LASTH = {};
  function put(sel, html) { var el = $(sel); if (!el) return null; if (LASTH[sel] !== html) { el.innerHTML = html; LASTH[sel] = html; polish(el); } return el; }

  /* ---------- header and band ---------- */
  function header() {
    return '<img src="' + LOGO + '" alt="Divine DunlopDreams" width="36" height="36"><p class="brand">' + esc(THEME.name) + '<em>' + esc(THEME.model) + '</em></p><span class="hsub">' + esc(THEME.sub) + '</span><span class="hsp"></span>' +
      '<button type="button" class="hb p" data-a="buy">' + IC.bag + 'Select &amp; Buy</button><button type="button" class="hb on" aria-current="true">Experience TV</button><button type="button" class="hb" data-a="classic">Standard view</button>';
  }
  function band() {
    var on = S.mode === 'read' ? bandOf(S.g) : null;
    var row = function (ids, last) { return '<div class="row">' + ids.map(function (g, i) { return '<button type="button" class="tp' + (last && i === ids.length - 1 ? ' w2' : '') + '" data-a="grp" data-v="' + g + '"' + (g === on ? ' aria-current="true"' : '') + '>' + esc(labelOf(g)) + '</button>'; }).join('') + '</div>'; };
    return '<div class="bl"><span class="cap">Explore</span><button type="button" class="at" data-a="all" aria-pressed="' + (S.mode === 'all') + '">' + IC.grid + 'All topics</button></div><div class="rows">' + row(C.band[0]) + row(C.band[1], true) + '</div>';
  }

  /* ---------- right column: Your selection ---------- */
  function right() {
    var sh = shop(), done = doneCount(), all = done === STEPS.length, gal = S.mode === 'gallery';
    var h = '<span class="cap">Your selection</span><button type="button" class="pp" data-a="gal" data-v="-1" aria-label="Open the gallery"><img src="' + esc(C.photo) + '" alt="' + esc(THEME.name + ' ' + THEME.model) + '"></button>' +
      '<button type="button" class="vg" data-a="gal" data-v="-1" aria-pressed="' + gal + '">' + IC.cam + (gal ? 'Gallery open' : 'View gallery') + '<small>' + C.gallery.length + ' photos</small></button>';
    var relStep = S.mode === 'read' && LINK[S.g + '/' + S.s] ? LINK[S.g + '/' + S.s][0] : null;
    STEPS.forEach(function (st, i) {
      var ok = stepDone(st), isCur = S.mode === 'step' && S.step === st.id, v = rowVal(st), cls = isCur ? 'cur' : ok ? 'ok' : 'todo';
      var shown = isCur ? (S.cmp[st.id] != null && !ok ? 'Comparing' : (v ? v : 'Choosing now')) : (v || TODO[st.id]);
      h += '<button type="button" class="opt ' + cls + (relStep === st.id ? ' rel' : '') + '" data-a="step" data-v="' + st.id + '"><span class="n">0' + (i + 1) + '</span><span class="t"><b>' + esc(st.label) + '</b><span>' + esc(shown) + '</span></span>' + (isCur ? IC.cur : ok ? IC.ok : IC.todo) + '</button>';
    });
    h += '<div class="prg"><span class="cap">' + done + ' of ' + STEPS.length + (DP ? ' steps complete' : ' selected') + '</span><div class="seg">' + STEPS.map(function (st) { return '<i class="' + (stepDone(st) ? 'done' : S.mode === 'step' && S.step === st.id ? 'on' : '') + '"></i>'; }).join('') + '</div></div>';
    h += '<div class="price" id="price">' + priceHtml(sh, done, all) + '</div>';
    var face = DDRules.bagFace(selOf(), S.bagged || '', DDRules.ORDER_SHOP || DDRules.ORDER);
    h += '<button type="button" class="rb" data-a="review"' + (S.mode === 'review' ? ' aria-pressed="true"' : '') + '>' + (S.mode === 'review' ? 'Reviewing now' : 'Review selection') + '</button>';
    if (face.face === 'checkout') h += '<button type="button" class="rb p" data-a="checkout">' + IC.bag + 'Go to Checkout</button><p class="rnote ok">Added to your bag</p>';
    else h += '<button type="button" class="rb p' + (face.ready ? ' ready' : '') + '" data-a="bag"' + (face.enabled ? '' : ' disabled') + '>' + IC.bag + 'Add to Bag</button><p class="rnote' + (face.enabled ? ' ok' : '') + '">' +
      esc(face.enabled ? face.guide : 'Choose ' + (STEPS.length - done) + ' more ' + (STEPS.length - done === 1 ? 'step' : 'steps') + ' to add it to your bag') + '</p>';
    return h;
  }
  function priceHtml(sh, done, all) {
    if (!S.size) return '<span class="cap">Your price</span><p class="wait">Choose a size to see the price.</p>';
    if (!sh || !sh.cur || sh.cur === '…') return '<span class="cap">' + (all ? 'Your price' : 'Price so far') + '</span><p class="wait">The shop is updating the price…</p>';
    var lab = all ? 'Your price' : done <= 1 && !S.depth && !S.firmness ? 'Starting price' : 'Price so far';
    var note = all ? '' : S.size.name + (S.depth ? ', ' + S.depth.cm + ' cm' : '');
    var off = sh.save ? sh.save.pct + '% off included' : sh.badge || '';
    return '<span class="cap">' + lab + '</span><b>' + (sh.old ? '<s>' + esc(sh.old) + '</s>' : '') + esc(sh.cur) + '</b><span>' + esc([note, off].filter(Boolean).join(' · ')) + '</span>';
  }

  /* ---------- left column ---------- */
  function trailHtml() {
    if (!S.trail) return '';
    return '<div class="trail"><span class="cap">Where you came from</span><b>' + esc(S.trail.label) + '</b><span>' + esc(S.trail.sub || '') + '</span><button type="button" data-a="trailback">' + IC.back.replace('<svg', '<svg width="14" height="14"') + ' Return there</button></div>';
  }
  function leftRead() {
    var G = grp(), subs = G.subs, cur = sub(), idx = subs.indexOf(cur);
    var h = '<h2 class="lt">' + esc(labelOf(G.id)) + '</h2><p class="ls">' + (G.under ? 'Part of Support · choose a part' : 'Choose a part to explore') + '</p>';
    h += subs.map(function (s) { var on = s === cur; return '<button type="button" class="pb" data-a="sub" data-v="' + G.id + '|' + s.id + '"' + (on ? ' aria-current="true"' : '') + '><span class="k">' + esc(s.letter) + '</span><span class="x">' + esc(s.label) + (on ? '<span class="rd">Reading now</span>' : '') + '</span>' + IC.ch + '</button>'; }).join('');
    if (G.id === 'support' && C.groups.zones) h += '<button type="button" class="pb zone" data-a="grp" data-v="zones"><span class="k">7</span><span class="x"><small>Inside Support</small>7-Zone · ' + C.groups.zones.subs.length + ' parts</span>' + IC.ch + '</button>';
    if (G.under) h += '<button type="button" class="pb zone" data-a="grp" data-v="' + G.under + '"><span class="k">' + IC.back.replace('<svg', '<svg width="14" height="14"') + '</span><span class="x"><small>Back to</small>' + esc(C.groups[G.under].label) + '</span>' + IC.ch + '</button>';
    h += trailHtml();
    h += '<div class="lsp"></div><div class="prog"><span class="cap">In this topic</span><b>' + (idx + 1) + ' of ' + subs.length + ' parts</b><div class="seg">' + subs.map(function (s, i) { return '<i class="' + (i === idx ? 'on' : '') + '"></i>'; }).join('') + '</div></div>';
    return h;
  }
  function leftQs(key, title, subt) {
    var items = (QS[key] || []).map(function (q) { var s = subOf(q[0], q[1]); return s ? [q[0], s] : null; }).filter(Boolean);
    return '<h2 class="lt">' + esc(title) + '</h2><p class="ls">' + esc(subt) + '</p>' + items.map(function (it) {
      return '<button type="button" class="pb q" data-a="q" data-v="' + it[0] + '|' + it[1].id + '"><span class="k">?</span><span class="x"><small>' + esc(C.groups[it[0]].label) + '</small>' + esc(it[1].label) + '</span>' + IC.ch + '</button>'; }).join('') +
      '<div class="lsp"></div><div class="rhelp"><span class="cap">Reading help</span><b>Never changes a choice</b></div>';
  }

  /* ---------- the centre: an answer ---------- */
  var DONE = {};
  function visHtml(v, cls, s) {
    if (!v) return '';
    if (v.t === 'film') {
      var yt = (v.key === 'discover' && D.videos && D.videos.youtube) ? '<button type="button" class="yt" data-a="yt">' + IC.play + 'Watch the full film</button>' : '';
      return '<div class="vis film ' + cls + '"><video src="' + esc(v.url) + '" muted loop playsinline autoplay preload="metadata" aria-label="Film: ' + esc(s ? s.label : '') + '"></video>' + yt + '<span class="lbl">Film · ' + esc(s ? s.label : '') + '</span></div>';
    }
    if (v.t === 'fin') return '<div class="vis ' + cls + '" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;background:none">' + finFig(0) + finFig(1) + '</div>';
    if (v.t === 'stack') return '<div class="vis ' + cls + '" style="background:var(--tint)"><div class="stack"><i class="tpi">Topper · comfort</i><i class="mti">Mattress · support</i></div></div>';
    var g = v.g != null && v.g >= 0 ? C.gallery[v.g] : null;
    return '<div class="vis ' + cls + (v.cut ? ' cut' : '') + '"><img src="' + esc(v.url) + '" alt="' + esc(g ? g.alt : '') + '" loading="lazy">' + (g ? '<span class="lbl">' + esc(g.label) + '</span><button type="button" class="ph" data-a="gal" data-v="' + v.g + '">' + IC.cam + 'View photo ' + (v.g + 1) + ' / ' + C.gallery.length + '</button>' : '') + '</div>';
  }
  function finFig(i) { var f = FIN[i === 0 ? 'sep' : 'one']; return '<div class="fin"><span class="badge">' + (i === 0 ? 'Two covers' : 'One cover') + '</span><svg viewBox="' + f.vb + '" role="img" aria-label="' + (i === 0 ? 'Drawing: the topper above the mattress, each in its own cover' : 'Drawing: the topper and the mattress inside one shared cover') + '">' + f.body + '</svg></div>'; }
  function blocksHtml(bl) {
    var two = bl.some(function (b) { return b.col === 2; }), h = '', run = [];
    function flush() { if (!run.length) return; if (run.length >= 2) h += '<div class="facts" style="grid-column:1/-1">' + run.map(function (b) { return '<div class="fact"><h3>' + esc(b.h) + '</h3></div>'; }).join('') + '</div>'; else h += secHtml(run[0]); run = []; }
    function secHtml(b) { return '<div class="sec c' + b.col + '"><h3>' + esc(b.h) + '</h3>' + b.ps.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>'; }
    bl.forEach(function (b) {
      if (b.t === 'sec' && !b.ps.length && b.h.length < 32) { run.push(b); return; }
      flush();
      if (b.t === 'sec') h += secHtml(b);
      else if (b.t === 'p') h += '<p class="c' + b.col + '">' + esc(b.text) + '</p>';
      else if (b.t === 'cap') h += '<p class="capl c' + b.col + '">' + esc(b.text) + '</p>';
      else if (b.t === 'steps') h += '<div class="steps" style="grid-column:1/-1' + (b.row ? ';grid-template-columns:repeat(' + b.rows.length + ',minmax(0,1fr))' : '') + '">' + b.rows.map(function (r) { return '<div class="step"><span class="n">' + esc(r.n) + '</span><h4>' + esc(r.h) + (r.tag ? '<small>' + esc(r.tag) + '</small>' : '') + '</h4>' + r.ps.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>'; }).join('') + '</div>';
      else if (b.t === 'zones') h += '<div class="facts" style="grid-column:1/-1;grid-template-columns:repeat(7,minmax(0,1fr))">' + b.rows.map(function (z, i) { return '<div class="fact" style="padding:10px"><p class="capl" style="margin:0">' + pad(i + 1) + '</p><h3 style="font-size:14px">' + esc(z[0]) + '</h3><p>' + esc(z[1]) + '</p></div>'; }).join('') + '</div>';
      else if (b.t === 'table') h += '<table class="t" style="grid-column:1/-1"><thead><tr>' + b.head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' + b.rows.map(function (r) {
        var mine = S.depth && new RegExp('^' + S.depth.cm + '\\s*cm').test(String(r[0])); return '<tr' + (mine ? ' class="mine"' : '') + '>' + r.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    });
    flush();
    return '<div class="blocks' + (two ? ' two' : '') + '">' + h + '</div>';
  }
  /* the picture of an answer: the approved photograph or film of its page; the topic's film leads its first answer; a drawing where
     the page is a drawing (the owner's cover drawings, the topper above the mattress); never the same picture twice on one screen */
  function visOf(s, pg, isQuick) {
    var G = grp(), v = pg.vis;
    if (s.id === 'one-cover-or-two' && FIN && FIN.sep) return { t: 'fin' };
    if (isQuick && G.film && G.subs[0] === s && (!v || v.t !== 'film')) return { t: 'film', url: G.film, key: G.id };
    if (!v && G.film && isQuick) return { t: 'film', url: G.film, key: G.id };
    if (!v && DP && (pg.labels || []).some(function (l) { return /topper/i.test(l); }) && (pg.labels || []).some(function (l) { return /mattress/i.test(l); })) return { t: 'stack' };
    return v;
  }
  var ADJ = (function () { var r = null; C.allOrder.forEach(function (g) { (C.groups[g].subs || []).forEach(function (x) { if (!r && x.id === 'adjustable-beds' && x.quick && x.quick.vis && x.quick.vis.url) r = { g: g, s: x.id, url: x.quick.vis.url, lead: x.quick.lead || 'The flexible natural latex follows a compatible adjustable base.' }; }); }); return r; })();
  function centreRead() {
    var G = grp(), s = sub(), subs = G.subs, si = subs.indexOf(s), n = s.parts.length, full = S.ans === 'full', pi = Math.min(S.part, n - 1), pg = full ? s.parts[pi] : s.quick;
    DONE[G.id + '/' + s.id] = 1;
    var h = '<div class="ctop" role="tablist"><button type="button" role="tab" class="tab" data-a="ans" data-v="quick" aria-selected="' + !full + '"><i class="dot"></i><span>Quick Answer<small>The short version</small></span></button>' +
      '<button type="button" role="tab" class="tab" data-a="ans" data-v="full" aria-selected="' + full + '"><i class="dot"></i><span>Full Explanation<small>' + (n > 1 ? n + ' parts, step by step' : 'The whole answer') + '</small></span></button><span class="tsp"></span>' +
      '<span class="pos">' + (full ? esc(s.label) + ' · ' + (n > 1 ? 'Part <b>' + (pi + 1) + ' of ' + n + '</b>' : '<b>one part</b>') : esc(labelOf(G.id)) + ' · <b>' + esc(s.label) + '</b>') + '</span></div>';
    h += '<div class="cx" id="cx">';
    h += '<h1 class="h1">' + esc(full ? (pg.title || pg.name) : (pg.title || s.label)) + '</h1>';
    var lead = full ? '' : s.quick.lead, bl = pg.blocks.slice();
    if (!full && !lead && bl[0] && bl[0].t === 'p') { lead = bl[0].text; bl.shift(); }
    if (lead) h += '<p class="lead">' + esc(lead) + '</p>';
    if (full && n > 1) h += '<div class="chips" role="group" aria-label="Parts of this answer">' + s.parts.map(function (p, i) { return '<button type="button" data-a="part" data-v="' + i + '"' + (i === pi ? ' aria-current="true"' : '') + '><i>' + (i + 1) + '</i>' + esc(p.name) + '</button>'; }).join('') + '</div>';
    h += visHtml(visOf(s, pg, !full), full ? 'vf' : 'vq', s);
    h += blocksHtml(bl);
    if (G.id === 'discover' && !full && ADJ && ADJ.url !== ((visOf(s, pg, true) || {}).url)) h += '<button type="button" class="adj" data-a="q" data-v="' + ADJ.g + '|' + ADJ.s + '"><img src="' + esc(ADJ.url) + '" alt="' + esc(THEME.name + ' ' + THEME.model) + ' bending on an adjustable bed" loading="lazy"><span><small>Good to know</small><b>Suitable For Adjustable Beds</b>' + esc(ADJ.lead) + '</span>' + IC.ch + '</button>';
    var lk = LINK[G.id + '/' + s.id];
    if (lk) { var stp = stepOf(lk[0]); h += '<p class="note box">' + IC.help.replace('<svg', '<svg width="16" height="16"') + '<span>Reading this answer never changes your selection. <b>' + esc(stp.label) + '</b>: ' + esc(rowVal(stp) || 'not chosen yet') + '.</span></p>'; }
    h += '</div>';
    /* the footer: local Previous / Next */
    var nx = subs[si + 1], ng = nextGroup(), f = '<div class="cfoot">';
    if (!full) {
      f += '<button type="button" class="fb ghost" data-a="back">' + IC.back + (HIST.length ? 'Back' : 'All topics') + '</button><span class="fsp"></span>';
      if (lk) f += '<button type="button" class="fb ret" data-a="openstep" data-v="' + lk[0] + '|' + (lk[1] || '') + '">Open in ' + esc(stepOf(lk[0]).label) + IC.jump + '</button>';
      f += nx ? '<button type="button" class="fb q" data-a="sub" data-v="' + G.id + '|' + nx.id + '"><small>Next question</small>&nbsp;' + esc(nx.label) + '</button>' : ng ? '<button type="button" class="fb q" data-a="grp" data-v="' + ng + '"><small>Next topic</small>&nbsp;' + esc(labelOf(ng)) + IC.jump + '</button>' : '';
      f += '<button type="button" class="fb p" data-a="ans" data-v="full">Full explanation' + IC.next + '</button>';
    } else {
      f += pi > 0 ? '<button type="button" class="fb" data-a="part" data-v="' + (pi - 1) + '">' + IC.back + 'Part ' + pi + ': ' + esc(s.parts[pi - 1].name) + '</button>' : '<button type="button" class="fb" data-a="ans" data-v="quick">' + IC.back + 'Quick answer</button>';
      f += '<span class="fsp"></span>';
      if (lk) f += '<button type="button" class="fb ret" data-a="openstep" data-v="' + lk[0] + '|' + (lk[1] || '') + '">Open in ' + esc(stepOf(lk[0]).label) + IC.jump + '</button>';
      if (pi < n - 1) f += '<button type="button" class="fb p" data-a="part" data-v="' + (pi + 1) + '">Part ' + (pi + 2) + ': ' + esc(s.parts[pi + 1].name) + IC.next + '</button>';
      else f += nx ? '<button type="button" class="fb q" data-a="sub" data-v="' + G.id + '|' + nx.id + '"><small>Next question</small>&nbsp;' + esc(nx.label) + IC.jump + '</button>' : ng ? '<button type="button" class="fb q" data-a="grp" data-v="' + ng + '"><small>Next topic</small>&nbsp;' + esc(labelOf(ng)) + IC.jump + '</button>' : '';
    }
    return h + f + '</div>';
  }
  function nextGroup() { var o = C.allOrder, i = o.indexOf(S.g); for (var k = i + 1; k < o.length; k++) if (o[k] !== 'guide' || DP) return o[k]; return null; }

  /* ---------- All topics: a readable index, every part opens directly ---------- */
  function centreAll() {
    var n = 0, groups = C.allOrder.map(function (g, i) { var G = C.groups[g]; n += g === 'guide' || g === 'expect' ? 0 : G.subs.length;
      return '<div class="grp' + (g === 'guide' ? ' guide' : g === 'zones' ? ' zones' : '') + '"><h3><i>' + (g === 'guide' ? '+' + G.subs.length : pad(i + 1)) + '</i>' + esc(labelOf(g)) + (G.under ? ' · in Support' : '') + '<small>' + G.subs.length + '</small></h3>' +
        G.subs.map(function (s) { var here = S.last && S.last.g === g && S.last.s === s.id; return '<a role="button" tabindex="0" data-a="sub" data-v="' + g + '|' + s.id + '"><i>' + esc(s.letter) + '</i>' + esc(s.label) + (here ? '<em>' + (S.last.ans === 'full' ? 'Part ' + (S.last.part + 1) : 'Quick answer') + '</em>' : '') + IC.ch + '</a>'; }).join('') + '</div>'; }).join('');
    var lastS = S.last && subOf(S.last.g, S.last.s);
    var h = '<div class="allh"><h1 class="h1">All topics</h1><p>' + (DP ? 'Every question in its topic, plus help for your selection. Open any part directly.' : 'Choose any part to open it directly.') + '</p>' +
      (lastS ? '<div class="cont"><span>You were reading</span><b>' + esc(labelOf(S.last.g)) + ' · ' + esc(lastS.label) + '</b><button type="button" data-a="cont">Continue</button></div>' : '') + '</div>';
    return h + '<div class="grid' + (DP ? ' c4' : '') + '">' + groups + '</div>';
  }

  /* ---------- the gallery ---------- */
  function centreGallery() {
    var L = C.gallery, i = Math.max(0, Math.min(S.gal.i, L.length - 1)), g = L[i], fr = S.gal.from, rel = g.topic && subOf(g.topic.g, g.topic.s);
    var back = fr ? '<button type="button" class="fb ret" data-a="galback">' + IC.back + (fr.mode === 'step' ? 'Back to your choice' : 'Back to my topic') + '<small>&nbsp;' + esc(fr.label || '') + '</small></button>' : '';
    var h = '<div class="galh"><h1 class="h1">Gallery</h1><span>' + esc(THEME.name + ' ' + THEME.model) + '</span><span class="tsp" style="flex:1"></span>' + back + '</div>';
    h += '<div class="gstage"><img src="' + esc(g.url) + '" alt="' + esc(g.alt) + '" data-a="zoom" style="cursor:zoom-in"><button type="button" class="gnav l" data-a="galgo" data-v="' + ((i - 1 + L.length) % L.length) + '" aria-label="Previous photo">' + IC.back + '</button><button type="button" class="gnav r" data-a="galgo" data-v="' + ((i + 1) % L.length) + '" aria-label="Next photo">' + IC.next + '</button></div>';
    h += '<div class="gcap"><span class="no">' + pad(i + 1) + ' / ' + pad(L.length) + '</span><div><h3>' + esc(g.label) + '</h3><p>' + esc(g.alt) + '</p></div><span class="tsp" style="flex:1"></span><button type="button" class="fb" data-a="zoom">' + IC.zoom + 'Enlarge photo</button></div>';
    h += '<div class="thumbs">' + L.map(function (x, j) { return '<button type="button" data-a="galgo" data-v="' + j + '" aria-label="Photo ' + (j + 1) + ': ' + esc(x.label) + '"' + (j === i ? ' aria-current="true"' : '') + ' style="background-image:url(\'' + esc(x.url) + '\')"></button>'; }).join('') + '</div>';
    if (rel) h += '<div class="rel"><div><span class="cap">Related topic</span><b>' + esc(labelOf(g.topic.g)) + ' · ' + esc(rel.label) + '</b></div><span class="fsp"></span><button type="button" class="fb p" data-a="galtopic">Explore this topic' + IC.next + '</button></div>';
    return h;
  }
  function zoomHtml() {
    var L = C.gallery, i = S.gal.i, g = L[i];
    return '<div class="zb"><span><b>' + esc(g.label) + '</b> &nbsp;' + (i + 1) + ' of ' + L.length + '</span><span class="keep">' + (S.size ? 'Your selection is kept · ' + esc(S.size.name) : 'Nothing is chosen by looking') + '</span><button type="button" data-a="zprev" aria-label="Previous photo">' + IC.back.replace('<svg', '<svg width="16" height="16"') + '</button><button type="button" data-a="znext" aria-label="Next photo">' + IC.next.replace('<svg', '<svg width="16" height="16"') + '</button><button type="button" data-a="zclose">' + IC.close + ' Close enlargement</button></div><img src="' + esc(g.url) + '" alt="' + esc(g.alt) + '"><p class="zb" style="justify-content:center;opacity:.75;margin:10px 0 0">Closing returns to photo ' + (i + 1) + ' in the gallery · Esc</p>';
  }

  /* ---------- Select & Buy: one step at a time, as cards ---------- */
  function stepHead(title, pos) { return '<div class="shead"><span class="tab" aria-selected="true"><i class="dot"></i>' + esc(title) + '</span><span class="tsp"></span><span class="pos">' + pos + '</span></div>'; }
  function card(o) {   // o: role, key, on, cmp, badge, badgeCls, fig, title, sp, pr, ds, choose
    return '<div class="card' + (o.on ? ' sel' : o.cmp ? ' cmp' : '') + '">' + '<div class="bdgs">' + (o.badge ? '<span class="badge' + (o.badgeCls || '') + '">' + esc(o.badge) + '</span>' : '') + (o.on ? '<span class="badge ok">Chosen</span>' : o.cmp ? '<span class="badge">Comparing</span>' : '') + '</div>' +
      '<button type="button" class="face" data-a="cmp" data-v="' + o.step + '|' + esc(o.key) + '"' + (o.href ? '' : ' data-r="' + o.role + '"') + ' aria-label="' + esc(o.title) + ': double-click to choose">' + (o.fig || '') + '<h3>' + esc(o.title) + '</h3>' + (o.sp ? '<p class="sp">' + o.sp + '</p>' : '') + (o.ds ? '<p class="ds">' + esc(o.ds) + '</p>' : '') + (o.pr ? '<p class="pr">' + o.pr + '</p>' : '') + '</button>' +
      (o.href ? '<a class="choose" href="' + esc(o.href) + '" target="_blank" rel="noopener">' + esc(o.choose) + IC.jump.replace('<svg', '<svg width="16" height="16"') + '</a>' : '<button type="button" class="choose" data-a="choose" data-v="' + o.role + '|' + esc(o.key) + '"' + (o.on ? ' aria-pressed="true"' : '') + '>' + (o.on ? IC.ok.replace('<svg', '<svg width="18" height="18"') + ' Chosen' : esc(o.choose)) + '</button>') + '</div>';
  }
  function stepFoot(st) {
    var i = stepIx(st.id), prev = STEPS[i - 1], next = STEPS[i + 1], f = '<div class="cfoot">';
    if (S.ret) f += '<button type="button" class="fb ret" data-a="ret">' + IC.back + 'Back to ' + esc(S.ret.label) + '</button>';
    else if (S.editing) f += '<button type="button" class="fb ret" data-a="review">' + IC.back + 'Back to review <small>&nbsp;keep as it is</small></button>';
    else if (prev) f += '<button type="button" class="fb" data-a="step" data-v="' + prev.id + '">' + IC.back + esc(prev.label) + '</button>';
    f += '<span class="fsp"></span>';
    if (!stepDone(st) && !S.editing) f += '<button type="button" class="fb ghost" data-a="skip" style="color:var(--ink3)">Skip for now</button>';
    f += next ? '<button type="button" class="fb" data-a="step" data-v="' + next.id + '">' + esc(next.label) + IC.next + '</button>' : '<button type="button" class="fb" data-a="review">Review' + IC.next + '</button>';
    return f + '</div>';
  }
  /* Revision 18: the selection is one mechanism: each choice opens the next open step until the cycle is complete; the rail shows
     where the customer is and every step stays open to change at any stage */
  function chainHtml() {
    var cur = S.mode === 'step' ? S.step : S.mode === 'review' ? 'review' : null, nx = firstOpen();
    var h = '<div class="chain" role="list" aria-label="Your selection, step by step">' + STEPS.map(function (st, i) {
      var ok = stepDone(st), on = cur === st.id, v = rowVal(st);
      return (i ? '<span class="ar" aria-hidden="true">' + IC.next + '</span>' : '') + '<button type="button" role="listitem" class="ln' + (on ? ' cur' : ok ? ' ok' : nx === st.id ? ' nx' : '') + '" data-a="step" data-v="' + st.id + '"' + (on ? ' aria-current="step"' : '') + '><i>' + (ok && !on ? IC.ok : (i + 1)) + '</i><b>' + esc(st.id === 'firmness' ? 'Firmness' : st.label) + '</b><span>' + esc(on && !ok ? 'Choosing now' : v || (nx === st.id ? 'Next' : 'Open')) + '</span></button>';
    }).join('') + '<span class="ar" aria-hidden="true">' + IC.next + '</span><button type="button" role="listitem" class="ln rv' + (cur === 'review' ? ' cur' : doneCount() === STEPS.length ? ' ok' : '') + '" data-a="review"><i>' + (doneCount() === STEPS.length ? IC.ok : (STEPS.length + 1)) + '</i><b>Review</b><span>' + doneCount() + ' of ' + STEPS.length + '</span></button></div>';
    return h + '<p class="hint">' + IC.help.replace('<svg', '<svg width="15" height="15"') + '<span>Each choice opens the next step. <b>Double-click</b> an option to choose it at once. Click any step to change it.</span></p>';
  }
  function zipLine() {
    var lead = 'Every cover is zip-off and comes away from the latex core, so you can wash it at 40°C at most.', sub = DP ? '' : String(D.coverSub || '');
    if (/zip-off/i.test(sub)) return sub.replace(/Every cover is zip-off, washable at 40\s*°C( at most)?/i, 'Every cover zips off the latex core, can be washed at 40°C at most');
    return lead + (sub ? ' ' + sub : '');
  }
  function rule(t) { return '<p class="note">' + IC.help.replace('<svg', '<svg width="16" height="16"') + '<span>' + t + '</span></p>'; }
  function pos(st) { var i = stepIx(st.id); return 'Step <b>' + (i + 1) + ' of ' + STEPS.length + '</b>' + (DP ? (st.id === 'covers' ? ' · two decisions' : ' · decision ' + (i + 1) + ' of 5') : ''); }
  function centreStep() {
    var st = stepOf(S.step), id = st.id, h = '';
    if (id === 'size') h = sizeStep(st);
    else if (id === 'depth') h = depthStep(st);
    else if (id === 'firmness') h = DP ? mixStep(st) : firmStep(st);
    else h = coverStep(st);
    return h + stepFoot(st);
  }
  function sizeStep(st) {
    var fam = S.fam ? SGRP.filter(function (g) { return g.id === S.fam; })[0] : S.size ? sgOf(S.size) : null;
    var h = stepHead('Choose size', pos(st)) + '<div class="cx" id="cx">' + chainHtml() + '<h1 class="h1 q">How big is your bed?</h1><p class="lead">Choose your size. Every size is shown in centimetres and in inches. ' + esc(D.why && D.why.size || 'Every mattress is made to your confirmed specification.') + '</p>';
    h += '<div class="fams" role="group" aria-label="Size families">' + SGRP.map(function (g) { var n = sgSizes(g).length; return n ? '<button type="button" data-a="fam" data-v="' + g.id + '"' + (fam === g ? ' aria-current="true"' : '') + '><b>' + esc(g.name) + '</b><i>' + n + (n === 1 ? ' size' : ' sizes') + '</i></button>' : ''; }).join('') + '</div>';
    if (!fam) h += rule('Open a size family to see its sizes. Reading an answer never selects an option.');
    else { var L = sgSizes(fam); h += '<div class="stiles n' + Math.min(L.length, 3) + '">' + L.map(function (s) { var k = s.dims.join('x'), on = !!S.size && S.size.dims.join('x') === k, cm = S.cmp.size === k;
      return '<div class="stile' + (on ? ' sel' : cm ? ' cmp' : '') + '">' + (on ? '<span class="badge ok">Chosen</span>' : '') + '<button type="button" class="face" data-a="cmp" data-v="size|' + k + '" data-r="size" aria-label="' + esc(s.name) + ': double-click to choose"><span class="tn">' + esc(s.name) + '</span><span class="tcm">' + s.dims[0] + ' × ' + s.dims[1] + ' <small>cm</small></span><span class="tin">' + inch(s.dims[0]) + ' × ' + inch(s.dims[1]) + ' <small>in</small></span></button>' +
        '<button type="button" class="choose" data-a="choose" data-v="size|' + k + '"' + (on ? ' aria-pressed="true"' : '') + '>' + (on ? IC.ok.replace('<svg', '<svg width="18" height="18"') + ' Chosen' : 'Choose ' + esc(s.name)) + '</button></div>'; }).join('') + '</div>'; }
    return h + rule('The price appears in Your selection as soon as a size is chosen. Depth, firmness and cover follow in the next steps.') + '</div>';
  }
  function depthFig(d) {
    if (DP) { var t = +d.top, m = +d.mat; return '<div class="dfig"><div class="mix" style="width:100%;margin:0"><div class="tl" style="min-height:' + (t * 7) + 'px">Topper <b>' + t + ' cm</b></div><div class="ml" style="min-height:' + (m * 6) + 'px">Mattress <b>' + m + ' cm</b></div></div></div>'; }
    var hpx = Math.round(+d.cm * 4.6);
    return '<div class="dfig"><div style="display:flex;align-items:flex-end;gap:10px;height:130px;width:100%;padding:0 8px"><div style="flex:1;height:' + hpx + 'px;border-radius:12px;background:repeating-linear-gradient(90deg,#F4EFDF 0 10px,#EBE3CB 10px 12px);border:2px solid var(--ink2)"></div><div style="position:relative;width:46px;height:' + hpx + 'px;border-left:2px solid var(--ink2)"><b style="position:absolute;left:8px;top:50%;transform:translateY(-50%);font-size:14px;white-space:nowrap">' + d.cm + ' cm</b></div></div></div>';
  }
  function depthStep(st) {
    var h = stepHead('Choose depth', pos(st)) + '<div class="cx" id="cx">' + chainHtml() + '<h1 class="h1">Choose your depth</h1><p class="lead">' + esc(DP ? D.depthSub : 'All three depths are made from the same organic Dunlop latex. Compare them here; nothing is chosen until you press Choose.') + '</p>';
    h += '<div class="cards' + (DP ? ' c2' : '') + '">' + D.depths.map(function (d, i) { var on = !!S.depth && String(S.depth.cm) === String(d.cm);
      return card({ step: 'depth', role: 'depth', key: String(d.cm), on: on, cmp: S.cmp.depth === String(d.cm), fig: depthFig(d), title: d.name, sp: 'H ' + d.cm + ' cm (' + inch(+d.cm) + '″)' + (DP ? ' · ' + d.mat + ' cm mattress + ' + d.top + ' cm topper' : ''), ds: d.desc, pr: delta(d.mod), choose: 'Choose ' + d.cm + ' cm' }); }).join('') + '</div>';
    h += rule('Reading an answer never selects an option.' + (S.size ? ' Your size stays selected while you read.' : ''));
    if (DP) h += rule('The topper always lies above the mattress, at both depths.');
    return h + '</div>';
  }
  function recName(rec) { if (!rec) return ''; if (!DP) return rec; var m = mixOf(rec); return m ? m.mix : rec; }
  function recLine(rec) {
    if (!rec) return DP ? 'Type your weight: the mix recommended for your body is selected for you. You can still choose any other mix.' : 'Type your weight and height: the firmness recommended for your body is selected for you. You can still choose any other firmness.';
    var nxs = STEPS[stepIx(S.step) + 1], who = DP ? S.weight + ' kg' : S.weight + ' kg · ' + S.height + ' cm', mine = S.firmness === rec;
    if (!DP && rec === 'Extra Firm') return '<b class="rk">Recommended by the Dunlop regulation for ' + who + ': Extra Firm.</b> Extra Firm is our specialist model; open it from its card, or choose another firmness here outside the regulation.';
    return '<b class="rk">Recommended by the Dunlop regulation for ' + who + ': ' + esc(recName(rec)) + '.</b> ' + (mine ? 'It is selected for you. ' : !S.firmness ? 'It is being selected for you now. ' : 'You chose ' + esc(recName(S.firmness)) + ', outside the regulation for your body. ') + 'You can choose any other ' + (DP ? 'mix' : 'firmness') + ' below.' + (mine && nxs ? ' <button type="button" class="go" data-a="step" data-v="' + nxs.id + '">Continue to ' + esc(nxs.label) + IC.next + '</button>' : '');
  }
  function calcHtml() {
    var rec = firmRec();
    return '<div class="calc"><label>Body weight (kg)<input type="number" inputmode="decimal" min="30" max="250" id="cw" value="' + (S.weight == null ? '' : S.weight) + '" placeholder="kg"></label>' + (DP ? '' : '<label>Height (cm)<input type="number" inputmode="decimal" min="120" max="230" id="chh" value="' + (S.height == null ? '' : S.height) + '" placeholder="cm"></label>') +
      '<p class="out" id="cout">' + recLine(rec) + '</p></div>';
  }
  function firmCards() {
    var rec = firmRec();
    return FIRMS.map(function (c) { var dd = (D.firmness.cards || []).filter(function (x) { return x.key === c[3]; })[0] || {}, on = S.firmness === c[0];
      if (c[0] === 'Extra Firm') return card({ step: 'firmness', role: 'firmness', key: c[0], cmp: S.cmp.firmness === c[0], badge: rec === c[0] ? 'Recommended' : 'Specialist', title: c[0], sp: c[1] + ' · ' + c[2], ds: (D.specialist && D.specialist.note || '') + '. ' + (D.specialist && D.specialist.label || ''), href: D.specialist && D.specialist.url, choose: 'Specialist model' });
      return card({ step: 'firmness', role: 'firmness', key: c[0], on: on, cmp: S.cmp.firmness === c[0], badge: rec === c[0] ? 'Recommended' : on && rec ? 'Your own choice' : '', title: c[0], sp: c[1] + ' · ' + c[2], ds: dd.desc, pr: 'Included <small>same price</small>', choose: 'Choose ' + c[0] }); }).join('');
  }
  function firmStep(st) {
    var h = stepHead('Choose firmness', pos(st)) + '<div class="cx" id="cx">' + chainHtml() + '<h1 class="h1">Choose your firmness</h1><p class="lead">' + esc(D.firmness.sub) + '</p>' + calcHtml();
    h += '<div class="cards c4" id="fcards">' + firmCards() + '</div>';
    return h + rule('One firmness per person: use your own weight only. Comparing or opening help never chooses a firmness.') + '</div>';
  }
  function mixFig(m) {
    var LV = { 'Soft': 1, 'Medium': 2, 'Firm': 3, 'Extra Firm': 4 }, sq = function (n) { return '<span class="sq">' + [1, 2, 3, 4].map(function (k) { return '<i class="' + (k <= n ? 'f' : '') + '"></i>'; }).join('') + '</span>'; };
    var d = S.depth || D.depths[1];
    return '<div class="mix"><div class="tl" style="min-height:' + Math.max(44, +d.top * 7) + 'px">Topper <b>' + esc(m.topper) + '</b>' + sq(LV[m.topper]) + '</div><div class="ml" style="min-height:' + Math.max(84, +d.mat * 5) + 'px">Mattress <b>' + esc(m.mattress) + '</b>' + sq(LV[m.mattress]) + '</div></div>';
  }
  function mixCards() {
    var rec = firmRec();
    return D.mixes.map(function (m) { return card({ step: 'firmness', role: 'firmness', key: m.key, on: S.firmness === m.key, cmp: S.cmp.firmness === m.key, badge: rec === m.key ? 'Recommended' : S.firmness === m.key && rec ? 'Your own choice' : '', title: m.mix, fig: mixFig(m), sp: '<b style="color:var(--ink)">' + esc(m.range) + '</b> · ' + esc(m.rangeSt), ds: m.desc, pr: delta(m.mod), choose: 'Choose ' + m.mix }); }).join('');
  }
  function mixStep(st) {
    var d = S.depth;
    var h = stepHead('Firmness mix', pos(st)) + '<div class="cx" id="cx">' + chainHtml() + '<h1 class="h1">Compare the three mixes</h1><p class="lead">Each approved pair puts a softer topper above a firmer support mattress.' + (d ? ' Shown at your ' + d.cm + ' cm depth: a ' + d.top + ' cm topper above a ' + d.mat + ' cm mattress.' : '') + '</p>' + calcHtml();
    h += '<div class="cards" id="fcards">' + mixCards() + '</div>';
    return h + rule('Squares show the order Soft, Medium, Firm, Extra Firm. They are not a measurement.') + rule(esc(D.rangeNote || '')) + rule('Comparing or opening help never chooses a mix. Your other choices stay as they are.') + '</div>';
  }
  function fabricCards() {
    return '<div class="cards c4">' + D.covers.map(function (c, i) { var on = !!S.cover && S.cover.i === i;
      return card({ step: 'cover', role: 'cover', key: String(i), on: on, cmp: S.cmp.cover === String(i), fig: '<div class="fab" style="background-image:url(\'' + esc(c.img) + '\')" role="img" aria-label="' + esc(c.name) + ' fabric"></div>', title: c.name, sp: esc(c.tag), ds: c.line || '', pr: delta(c.mod), choose: 'Choose' }); }).join('') + '</div>';
  }
  function zipNote() {
    var z = DP ? subOf('guide', 'Zip and washing') : subOf('hygiene', 'Zip and washing'), zg = DP ? 'guide' : 'hygiene';
    return '<div class="chgbox">' + IC.zip + '<span><b>The zip.</b> ' + esc(zipLine()) +
      (z ? ' <button type="button" class="fb ghost" style="min-height:0;padding:0;text-decoration:underline;color:var(--acc)" data-a="q" data-v="' + zg + '|' + z.id + '">Read: Zip and washing</button>' : '') + '</span></div>';
  }
  function coverStep(st) {
    if (!DP) {
      var h = stepHead('Choose cover', pos(st)) + '<div class="cx" id="cx">' + chainHtml() + '<h1 class="h1">Choose your cover</h1><p class="lead">Four natural fabrics. Compare them here; nothing is chosen until you press Choose.</p>' + fabricCards() + zipNote();
      return h + rule('Reading an answer never selects an option. Your other choices stay as they are.') + '</div>';
    }
    var dec = S.covDec === 'finish' ? 'finish' : 'fabric';
    var h2 = stepHead('Covers', pos(st)) + '<div class="cx" id="cx">' + chainHtml() + '<h1 class="h1">Choose your covers</h1><p class="lead">' + esc(D.coverSub) + '</p>';
    h2 += '<div class="dec" role="tablist"><button type="button" role="tab" data-a="covdec" data-v="fabric"' + (dec === 'fabric' ? ' aria-current="true"' : '') + '>' + (S.cover ? IC.ok : IC.todo) + '<span><b>1 Fabric</b> · ' + esc(S.cover ? SHORT[S.cover.i] : dec === 'fabric' ? 'choosing now' : 'open') + '</span><span class="sw">' + D.covers.map(function (c) { return '<i style="background-image:url(\'' + esc(c.img) + '\')"></i>'; }).join('') + '</span></button>' +
      '<button type="button" role="tab" data-a="covdec" data-v="finish"' + (dec === 'finish' ? ' aria-current="true"' : '') + '>' + (S.finish ? IC.ok : IC.todo) + '<span><b>2 Finish</b> · ' + esc(S.finish ? S.finish.name : dec === 'finish' ? 'choosing now' : 'open') + '</span></button></div>';
    if (dec === 'fabric') h2 += fabricCards() + zipNote();
    else {
      var lift = -1; C.gallery.forEach(function (g, i) { if (/hands|lift/i.test(g.url + ' ' + g.label)) lift = lift < 0 ? i : lift; });
      h2 += '<div class="cards c2">' + D.finishes.map(function (f, i) { return card({ step: 'finish', role: 'finish', key: String(i), on: !!S.finish && S.finish.i === i, cmp: S.cmp.finish === String(i) || (S.ret && S.ret.fin === i), badge: i === 0 ? 'Recommended' : '', fig: finFig(i), title: f.name, ds: f.body, pr: 'Same price <small>no change</small>', choose: 'Choose ' + f.name.toLowerCase() }); }).join('') + '</div>';
      if (lift >= 0) h2 += '<p class="note">' + IC.cam.replace('<svg', '<svg width="16" height="16"') + '<span>See it on a photograph: <button type="button" class="fb ghost" style="min-height:0;padding:0;text-decoration:underline;color:var(--ink)" data-a="gal" data-v="' + lift + '">' + esc(C.gallery[lift].label) + ' · ' + (lift + 1) + ' / ' + C.gallery.length + '</button></span></p>';
      h2 += rule(esc(D.finishNote || 'Both finishes keep your other choices.'));
    }
    return h2 + '</div>';
  }

  /* ---------- the review: every choice with Edit; Changed / Kept after an edit ---------- */
  function centreReview() {
    var all = doneCount() === STEPS.length, sh = shop(), ch = S.changed;
    var h = stepHead(DP ? 'Review your system' : 'Review your mattress', DP ? doneCount() + ' of 4 steps · <b>5 decisions</b>' : (doneCount() === 4 ? 'All <b>4 of 4</b> chosen' : '<b>' + doneCount() + ' of 4</b> chosen')) + '<div class="cx" id="cx">' + chainHtml() + '<h1 class="h1">Your ' + esc(THEME.name + ' ' + THEME.model) + '</h1>';
    if (ch) h += '<div class="chgbox">' + IC.ok + '<span><b>You changed the ' + esc(ch.label.toLowerCase()) + (ch.from ? ' from ' + esc(ch.from) : '') + ' to ' + esc(ch.to) + '.</b> Your other choices are kept.' + (ch.d ? ' The price ' + (ch.d > 0 ? 'rises' : 'falls') + ' by ' + money(Math.abs(ch.d) * (factor() || 1)) + (factor() ? ' after the ' + offPct() + '% off.' : ' (list price).') : '') + '</span></div>';
    else h += '<p class="lead">Check each choice. Edit opens that choice only; the others stay as they are.</p>';
    var rows = [['1', 'Size', 'size', S.size ? S.size.name + ' · ' + S.size.dims[0] + ' × ' + S.size.dims[1] + ' cm' : null, S.size ? inch(S.size.dims[0]) + '″ × ' + inch(S.size.dims[1]) + '″' : '', S.size ? money(S.size.mod) : ''],
      ['2', 'Depth', 'depth', S.depth ? S.depth.cm + ' cm · ' + S.depth.name : null, S.depth ? (DP ? S.depth.top + ' cm topper above a ' + S.depth.mat + ' cm mattress' : 'H ' + S.depth.cm + ' cm (' + inch(+S.depth.cm) + '″)') : '', S.depth ? (S.depth.mod ? '+ ' + money(S.depth.mod) : 'Included') : ''],
      ['3', DP ? 'Firmness mix' : 'Firmness', 'firmness', S.firmness ? (DP ? (mixOf(S.firmness) || {}).mix : S.firmness) : null, S.firmness ? (DP ? 'Topper ' + (mixOf(S.firmness) || {}).topper + ' above Mattress ' + (mixOf(S.firmness) || {}).mattress : (FIRMS.filter(function (x) { return x[0] === S.firmness; })[0] || [])[1] + ' body weight') : '', S.firmness ? (modOf('firmness', S.firmness) ? '+ ' + money(modOf('firmness', S.firmness)) : 'Included') : '']];
    if (DP) rows.push(['4a', 'Cover fabric', 'cover', S.cover ? S.cover.name : null, S.cover ? 'Zip-off, washable at 40°C' : '', S.cover ? (S.cover.mod ? '+ ' + money(S.cover.mod) : 'Included') : ''], ['4b', 'Cover finish', 'finish', S.finish ? S.finish.name : null, S.finish ? (S.finish.i === 0 ? 'Mattress and topper each in their own cover' : 'Mattress and topper in one shared cover') : '', S.finish ? 'Included' : '']);
    else rows.push(['4', 'Cover', 'cover', S.cover ? S.cover.name : null, S.cover ? 'Zip-off, washable at 40°C' : '', S.cover ? (S.cover.mod ? '+ ' + money(S.cover.mod) : 'Included') : '']);
    h += '<div class="rv">' + rows.map(function (r) { var c = ch && ch.role === r[2], todo = r[3] == null;
      return '<div class="rvr' + (c ? ' chg' : '') + (todo ? ' todo' : '') + '"><span class="no">' + r[0] + '</span><span class="k">' + r[1] + '</span><span class="v"><b>' + esc(todo ? 'Not chosen yet' : r[3]) + '</b><span>' + esc(r[4]) + '</span></span>' +
        (ch && !todo ? '<span class="mk' + (c ? ' c' : '') + '">' + (c ? 'Changed' : 'Kept') + '</span>' : '<span></span>') + '<span class="pm">' + esc(r[5]) + '</span><button type="button" class="ed" data-a="edit" data-v="' + r[2] + '">' + IC.edit + (todo ? 'Choose' : 'Edit') + '</button></div>'; }).join('') + '</div>';
    if (all && sh && sh.cur && sh.cur !== '…') {
      h += '<div class="sum">' + (sh.old ? '<span>Before discount</span><b>' + esc(sh.old) + '</b><span>' + esc(sh.save ? sh.save.pct + '% off, applied by the shop' : sh.badge || 'Offer applied by the shop') + '</span><b>' + (sh.save ? '− ' + esc(sh.save.amount) : '') + '</b>' : '') + '<b class="tot">Total</b><b class="tot">' + esc(sh.cur) + '</b></div>';
    }
    h += '<p class="note box">' + IC.ok.replace('<svg', '<svg width="18" height="18"') + '<span><b>Made to order.</b> Delivery in 20 days. Suitable for adjustable beds. The bag and checkout show the final price from the shop.</span></p></div>';
    h += '<div class="cfoot"><button type="button" class="fb" data-a="reading">' + IC.back + 'Back to reading</button><span class="fsp"></span><span class="fb ghost" style="color:var(--ink3)">Add to Bag is in Your selection' + IC.next + '</span></div>';
    return h;
  }

  /* ---------- draw ---------- */
  var CXKEY = '';
  function draw0() {
    put('#hd', header());
    put('#band', band());
    var body = $('#body'), mode = S.mode, left = '', centre = '', wide = false, key;
    if (mode === 'read') { left = leftRead(); centre = '<div class="cc">' + centreRead() + '</div>'; key = 'r/' + S.g + '/' + S.s + '/' + S.ans + '/' + S.part; S.last = { g: S.g, s: S.s, ans: S.ans, part: S.part }; }
    else if (mode === 'all') { wide = true; centre = '<div class="all">' + centreAll() + '</div>'; key = 'all'; }
    else if (mode === 'gallery') { wide = true; centre = '<div class="gal">' + centreGallery() + '</div>'; key = 'gal'; }
    else if (mode === 'step') { left = leftQs(S.step === 'cover' || S.step === 'covers' ? S.step : S.step, 'Questions about ' + (S.step === 'firmness' && DP ? 'the mix' : S.step === 'covers' ? 'covers' : stepOf(S.step).label.toLowerCase()), 'Open an answer; your choices stay'); centre = '<div class="cc">' + centreStep() + '</div>'; key = 's/' + S.step + '/' + S.covDec; }
    else { left = leftQs('review', 'Before you buy', 'Answers people check last'); centre = '<div class="cc">' + centreReview() + '</div>'; key = 'rv'; }
    var html = (wide ? '' : '<aside class="lc" aria-label="Parts">' + left + '</aside>') + centre + '<aside class="rc" aria-label="Your selection">' + right() + '</aside>';
    body.className = 'body' + (wide ? ' wide' : '');
    var cx0 = $('#cx'), keep = cx0 && key === CXKEY ? cx0.scrollTop : 0, changed = LASTH['#body'] !== html;
    put('#body', html);
    if (changed) { var cx = $('#cx'); if (cx) cx.scrollTop = keep; }
    CXKEY = key;
    var z = $('#zoom'); if (S.zoom) { put('#zoom', S.yt ? ytHtml() : zoomHtml()); z.hidden = false; } else if (!z.hidden) { z.hidden = true; put('#zoom', ''); }
  }
  function ytHtml() { var id = String(D.videos.youtube).slice(3); return '<div class="zb"><b>The full film</b><button type="button" data-a="zclose">' + IC.close + ' Close the film</button></div><iframe src="https://www.youtube-nocookie.com/embed/' + esc(id) + '?autoplay=1&rel=0&playsinline=1" title="' + esc(THEME.name + ' ' + THEME.model) + ': the full film" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen style="width:min(94vw,1300px);aspect-ratio:16/9;border:0;border-radius:12px;background:#000"></iframe>'; }
  function draw() { try { draw0(); } catch (e) { if (window.console) console.error('[ddtv2] draw', e); } if (H.after) H.after(); }

  /* ---------- navigation ---------- */
  function snap() { return { mode: S.mode, g: S.g, s: S.s, ans: S.ans, part: S.part, step: S.step, covDec: S.covDec, gal: { i: S.gal.i, from: S.gal.from } }; }
  function restore(o) { S.mode = o.mode; S.g = o.g; S.s = o.s; S.ans = o.ans; S.part = o.part; S.step = o.step; S.covDec = o.covDec; S.gal = { i: o.gal.i, from: o.gal.from }; }
  function go(fn) { HIST.push(snap()); if (HIST.length > 40) HIST.shift(); fn(); S.zoom = false; draw(); }
  function openSub(g, s, ans) { S.mode = 'read'; S.g = g; S.s = s; S.ans = ans || 'quick'; S.part = 0; }
  function where(o) {   // a short name for a place, for the trail and the back buttons
    if (o.mode === 'step') { var st = stepOf(o.step); return { label: st ? st.label : 'your choice', sub: 'Select & Buy · step ' + (stepIx(o.step) + 1) + ' of 4' }; }
    if (o.mode === 'review') return { label: 'Review', sub: 'Select & Buy' };
    if (o.mode === 'gallery') return { label: 'Gallery', sub: 'Photo ' + (o.gal.i + 1) + ' of ' + C.gallery.length };
    if (o.mode === 'all') return { label: 'All topics', sub: '' };
    var s = subOf(o.g, o.s), G = C.groups[o.g]; return { label: labelOf(o.g) + ' › ' + (s ? s.label : ''), sub: o.ans === 'full' && s ? s.parts[o.part].name + ' · part ' + (o.part + 1) + ' of ' + s.parts.length : 'Quick answer' };
  }
  function firstOpen() { for (var i = 0; i < STEPS.length; i++) if (!stepDone(STEPS[i])) return STEPS[i].id; return null; }
  function openStep(id, dec) { S.mode = 'step'; S.step = id; S.cmp = {}; if (dec) S.covDec = dec; else if (id === 'covers') S.covDec = S.cover && !S.finish ? 'finish' : 'fabric'; }
  function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('on'); }, 2600); }

  /* choosing: the shop's dropdown is set by the host (H.after = push); the next open step follows after a short confirmation */
  function choose(role, key) {
    var before = S[role], label = role === 'finish' ? 'Cover finish' : role === 'cover' ? (DP ? 'Cover fabric' : 'Cover') : (stepOfRole(role) || {}).label || role, from = val(role);
    var v = null, i;
    if (role === 'size') { for (i = 0; i < D.sizes.length; i++) if (D.sizes[i].dims.join('x') === key) v = D.sizes[i]; }
    else if (role === 'depth') { for (i = 0; i < D.depths.length; i++) if (String(D.depths[i].cm) === key) v = Object.assign({ i: i }, D.depths[i]); }
    else if (role === 'firmness') v = key;
    else if (role === 'cover') v = D.covers[+key] ? Object.assign({ i: +key }, D.covers[+key]) : null;
    else if (role === 'finish') v = D.finishes[+key] ? Object.assign({ i: +key }, D.finishes[+key]) : null;
    if (v == null) return;
    S[role] = v; if (S.pick) S.pick[role] = null; if (S.edit) S.edit[role] = false; S.cmp = {};
    var was = S.editing; S.editing = null;
    if (was) { S.changed = { role: role, label: label, from: before ? from : '', to: val(role), d: modOf(role, v) - modOf(role, before) }; }
    toast((label) + ': ' + val(role) + '. The shop\'s option is set.');
    draw();
    clearTimeout(choose.t);
    choose.t = setTimeout(function () {
      if (S.mode !== 'step') return;
      if (was) { if (DP && role === 'cover' && !S.finish) { S.covDec = 'finish'; } else S.mode = 'review'; draw(); return; }
      if (DP && role === 'cover') { S.covDec = 'finish'; if (S.ret) { draw(); return; } draw(); return; }
      if (S.ret) { draw(); return; }
      var nx = firstOpen(); if (nx) openStep(nx); else { S.mode = 'review'; S.changed = null; }
      draw();
    }, 700);
  }

  /* the calculator's result becomes the selection (not Extra Firm: that is the specialist model); the typing field keeps its focus */
  function autoRec(fid) {
    var rec = firmRec(); if (!rec || S.mode !== 'step' || (!DP && rec === 'Extra Firm') || S.firmness === rec) return;
    var f = $('#' + fid), at = f ? f.selectionStart : null;
    S.firmness = rec; if (S.pick) S.pick.firmness = null; S.cmp = {};
    toast((DP ? 'Firmness mix' : 'Firmness') + ': ' + recName(rec) + ', recommended by the Dunlop regulation. The shop\'s option is set.');
    draw();
    var g = $('#' + fid); if (g && document.activeElement !== g) { try { g.focus({ preventScroll: true }); if (at != null) g.setSelectionRange(at, at); } catch (e) {} }
  }

  var DBL = { v: '', t: 0 };
  /* ---------- clicks ---------- */
  R.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-a]') : null; if (!t || !W.contains(t) || t.disabled) return;
    var a = t.getAttribute('data-a'), v = t.getAttribute('data-v') || '', p = v.split('|');
    if (t.tagName === 'A' && t.getAttribute('href')) return;
    e.preventDefault();
    switch (a) {
      case 'grp': go(function () { S.trail = null; openSub(p[0], C.groups[p[0]].subs[0].id); }); break;
      case 'sub': go(function () { openSub(p[0], p[1]); }); break;
      case 'all': go(function () { S.mode = 'all'; S.trail = null; }); break;
      case 'cont': go(function () { if (S.last) openSub(S.last.g, S.last.s, S.last.ans), S.part = S.last.part; }); break;
      case 'ans': S.ans = v; S.part = 0; draw(); break;
      case 'part': S.ans = 'full'; S.part = +v; draw(); break;
      case 'back': if (HIST.length) { restore(HIST.pop()); S.zoom = false; draw(); } else go(function () { S.mode = 'all'; }); break;
      case 'q': { var here = snap(), w = where(here); go(function () { S.trail = { label: w.label, sub: w.sub, snap: here }; openSub(p[0], p[1]); }); break; }
      case 'trailback': { var tr = S.trail; S.trail = null; if (tr) go(function () { restore(tr.snap); }); break; }
      case 'openstep': { var h0 = snap(), s0 = subOf(h0.g, h0.s); go(function () { S.ret = { label: s0 ? s0.label : 'your answer', snap: h0, fin: p[1] === 'finish' ? 0 : null }; openStep(p[0], p[1] || null); }); break; }
      case 'ret': { var r0 = S.ret; S.ret = null; if (r0) go(function () { restore(r0.snap); }); break; }
      case 'gal': { var h1 = snap(), w1 = where(h1); go(function () { S.gal = { i: +v >= 0 ? +v : (S.gal.i || 0), from: h1.mode === 'gallery' ? S.gal.from : Object.assign(h1, { label: w1.label }) }; S.mode = 'gallery'; }); break; }
      case 'galgo': S.gal.i = +v; draw(); break;
      case 'galback': { var fr = S.gal.from; if (fr) go(function () { restore(fr); }); break; }
      case 'galtopic': { var g = C.gallery[S.gal.i], h2 = snap(); if (g && g.topic) go(function () { S.trail = { label: 'Gallery', sub: 'Photo ' + (h2.gal.i + 1) + ' of ' + C.gallery.length, snap: h2 }; openSub(g.topic.g, g.topic.s); }); break; }
      case 'zoom': S.zoom = true; S.yt = false; draw(); break;
      case 'zprev': S.gal.i = (S.gal.i - 1 + C.gallery.length) % C.gallery.length; draw(); break;
      case 'znext': S.gal.i = (S.gal.i + 1) % C.gallery.length; draw(); break;
      case 'zclose': S.zoom = false; S.yt = false; draw(); break;
      case 'yt': S.zoom = true; S.yt = true; draw(); break;
      case 'buy': go(function () { S.ret = null; S.editing = null; var nx = firstOpen(); if (nx) openStep(nx); else { S.mode = 'review'; } }); break;
      case 'step': go(function () { S.editing = S.mode === 'review' ? null : S.editing; openStep(v); }); break;
      case 'skip': { var i = stepIx(S.step); go(function () { var nx = null; for (var k = i + 1; k < STEPS.length; k++) if (!stepDone(STEPS[k])) { nx = STEPS[k].id; break; } if (nx) openStep(nx); else S.mode = 'review'; }); break; }
      case 'fam': S.fam = v; draw(); break;
      case 'cmp': { var now = Date.now(), r1 = t.getAttribute('data-r'); if (r1 && DBL.v === v && now - DBL.t < 450) { DBL.v = ''; choose(r1, p[1]); break; } DBL.v = v; DBL.t = now; S.cmp = {}; S.cmp[p[0] === 'cover' ? 'cover' : p[0]] = p[1]; draw(); break; }
      case 'choose': choose(p[0], p[1]); break;
      case 'covdec': S.covDec = v; S.cmp = {}; draw(); break;
      case 'review': go(function () { S.mode = 'review'; S.editing = null; if (!S.changed || HIST.length && HIST[HIST.length - 1].mode !== 'step') S.changed = S.changed; }); break;
      case 'edit': { var st = stepOfRole(v); go(function () { S.editing = v; S.changed = null; openStep(st.id, v === 'finish' ? 'finish' : v === 'cover' && DP ? 'fabric' : null); }); break; }
      case 'reading': go(function () { S.changed = null; if (S.last) { openSub(S.last.g, S.last.s, S.last.ans); S.part = S.last.part; } else openSub(C.band[0][0], C.groups[C.band[0][0]].subs[0].id); }); break;
      case 'bag': { var sg = sig(); if (!sg) { toast('Choose every step first.'); break; } if (!(H.addToBag && H.addToBag(sg))) toast('The shop\'s Add to Bag is not ready yet. Please try again in a moment.'); else toast('Adding to your bag…'); break; }
      case 'checkout': if (H.checkout) H.checkout(); break;
      case 'classic': if (H.classic) H.classic(); break;
    }
  });
  R.addEventListener('keydown', function (e) {
    var t = e.target; if (t && t.tagName === 'A' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); t.click(); return; }
    if (S.zoom && e.key === 'Escape') { S.zoom = false; S.yt = false; draw(); return; }
    if ((S.mode === 'gallery' || S.zoom) && !S.yt && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !(t && /INPUT|TEXTAREA/.test(t.tagName))) { S.gal.i = (S.gal.i + (e.key === 'ArrowLeft' ? -1 : 1) + C.gallery.length) % C.gallery.length; draw(); }
  });
  document.addEventListener('keydown', function (e) { if (S.zoom && e.key === 'Escape') { S.zoom = false; S.yt = false; draw(); } });
  /* the weight (and height) for guidance: only the guidance and the cards change, the field keeps the finger */
  R.addEventListener('input', function (e) {
    var t = e.target; if (!t || (t.id !== 'cw' && t.id !== 'chh')) return;
    var n = parseFloat(t.value); if (t.id === 'cw') S.weight = isFinite(n) && n >= 30 && n <= 250 ? Math.round(n) : null; else S.height = isFinite(n) && n >= 120 && n <= 230 ? Math.round(n) : null;
    var rec = firmRec(), o = $('#cout'), fc = $('#fcards');
    if (o) { o.innerHTML = recLine(rec); polish(o); }
    if (fc) { fc.innerHTML = DP ? mixCards() : firmCards(); polish(fc); }
    clearTimeout(autoRec.t); autoRec.t = setTimeout(function () { autoRec(t.id); }, 900);
  });

  /* ---------- the Standard Module asks for its drawings and pickers: they come from the standard file, loaded only when it is opened ---------- */
  var STD = null, STDL = false;
  function stdLoad() {
    if (STD || STDL || !window.__DDTVX_CONFIG.stdUrl) return; STDL = true;
    window.__ddtvStdReady = function (make) {
      try {
        var box = document.implementation.createHTMLDocument('').body;   // an inert document: nothing in it loads or plays
        make(box, { shop: H.shop, addToBag: function () { return false; }, checkout: H.checkout, classic: function () {}, after: function () {}, firstTime: function () { return false; }, attach: function (api) { STD = api; } });
      } catch (e) { if (window.console) console.warn('[ddtv2] standard drawings unavailable', e); }
      if (H.stdReady) H.stdReady();
    };
    var s = document.createElement('script'); s.async = true; s.src = window.__DDTVX_CONFIG.stdUrl; document.head.appendChild(s);
  }
  function stdSync() { if (!STD || !STD.S) return; ['size', 'depth', 'firmness', 'cover', 'finish'].forEach(function (r) { STD.S[r] = S[r]; }); }
  function art(k) { if (!STD) { stdLoad(); return ''; } stdSync(); return STD.art ? STD.art(k) : ''; }
  function pick(r, ui) { if (!STD) { stdLoad(); return ''; } stdSync(); return STD.pick ? STD.pick(r, ui) : ''; }

  /* ---------- test addresses: ?ddg=<group>&dds=<part>&dda=full&ddp=<n> · ?ddstep=<step> · ?ddmode=all|gallery|review · ?demo=1 ---------- */
  (function url() {
    var q = function (k) { var m = location.search.match(new RegExp('[?&]' + k + '=([^&]+)')); return m ? decodeURIComponent(m[1]) : null; };
    if (q('demo')) { S.size = D.sizes[12]; S.depth = Object.assign({ i: 1 }, D.depths[1]); S.firmness = DP ? D.mixes[1].key : 'Medium'; }
    if (q('ddg') && C.groups[q('ddg')]) { S.g = q('ddg'); S.s = q('dds') && subOf(S.g, q('dds')) ? subOf(S.g, q('dds')).id : C.groups[S.g].subs[0].id; if (q('dda') === 'full') { S.ans = 'full'; S.part = +(q('ddp') || 0); } }
    if (q('ddstep') && stepOf(q('ddstep'))) openStep(q('ddstep'), q('dddec'));
    if (q('ddmode')) S.mode = q('ddmode');
    if (S.mode === 'gallery') S.gal.i = +(q('ddgi') || 0);
  })();

  draw();
  H.attach({ S: S, draw: draw, drawPrice: draw, D: D, art: art, pick: pick });
  return { S: S, draw: draw };
};
