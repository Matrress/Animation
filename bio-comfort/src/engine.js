  /* BIO COMFORT EXPERIENCE TV, BC06 (owner's design baseline, 13 Dec 2026). One engine for Bio Comfort and Bio Comfort Dual Plush.
     Header (Select & Buy · Interactive View · Classic View) · Explore band (12 topics + All Topics) · left: the questions of the topic ·
     centre: Quick Answer / Full Explanation with its figure · right: View Gallery, Start Here / Your Selection, price, Add To Bag.
     Reading never selects; selecting never forces reading. Every choice, the step in progress and the place in the reading are kept
     while the customer moves between topics, the gallery, the studies and the two views.
     Ecwid stays the executor: the host (below) sets the shop's own dropdowns, reads the shop's own price and presses the shop's own
     Add to Bag, only when the customer presses ours. Sizes, depths and fabrics are read from the shop's own options, never typed here.
     Placeholders (__X__) are filled in by bio-comfort/build-bio.mjs. */
  window.__DDTVX_TV = function (R, H) {
    'use strict';
    var CSS = __CSS__, LOGO = __LOGO__;
    var C = JSON.parse(__DATA__.split('__BASE__').join(window.__DDTVX_CONFIG.base));
    var M = C.model, STEPS = M.steps, ROLES = STEPS.map(function (s) { return s.role; });
    /* what the customer walks through: a step that belongs to another (the cover finish inside Covers) has no step of its own */
    var NAV = STEPS.filter(function (s) { return !s.into; }), NAVR = NAV.map(function (s) { return s.role; });
    function navRole(r) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].role === r) return STEPS[i].into || r; return r; }
    function navTitle(s) { return s.nav ? s.nav.title : s.title; }
    function navDone(s) { if (keyOf(s.role) == null) return false; for (var i = 0; i < STEPS.length; i++) if (STEPS[i].into === s.role && keyOf(STEPS[i].role) == null) return false; return true; }
    var KEY = 'ddtv-bio:' + M.key;

    R.innerHTML = '<style>' + CSS + '</style><div class="bc" id="bc"><div class="st" id="st" role="application" aria-roledescription="Interactive product guide" aria-label="' + esc(M.full) + ', 100% natural latex mattress: interactive product guide">' +
      '<header class="hd" id="hd"></header><nav class="band" id="band" aria-label="Explore"></nav><div class="sv" id="sv" hidden></div>' +
      '<div class="lt" id="lt"></div><main class="ct" id="ct"></main><aside class="rt" id="rt" aria-label="Your selection"></aside>' +
      '<div class="mv" id="mv" hidden></div><div class="hm" id="hm" hidden></div><div class="ov" id="ov" hidden></div><div class="toast" id="toast" role="status" aria-live="polite"></div></div></div>';
    var W = R.querySelector('#bc'), ST = R.querySelector('#st');
    function $(s) { return R.querySelector(s); }
    function $$(s) { return [].slice.call(R.querySelectorAll(s)); }
    function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    /* the book's emphasis: **word** is Chillax 600 */
    function rich(s) { return esc(s).replace(/\*\*([\s\S]+?)\*\*/g, '<b>$1</b>'); }
    function plain(s) { return String(s || '').replace(/\*\*/g, ''); }
    function pad(n) { return (n < 10 ? '0' : '') + n; }

    /* ---------- the stage: the 1440 x 1120 frame of the book, scaled to the space the page gives it ---------- */
    function fit() {
      /* the Welcome screen is the 1560 x 930 frame of BC08; the reading and the steps keep the 1440 x 1120 frame of the book */
      var home = !!(S && S.at && S.at.k === 'home'), BW = home ? 1560 : 1440, BH = home ? 930 : 1120;
      var w = W.clientWidth || (R.host && R.host.clientWidth) || BW, vh = window.innerHeight || BH;
      var u = Math.max(0.42, Math.min(1, w / BW, Math.max(vh - 8, 560) / BH));
      W.style.setProperty('--u', u.toFixed(4) + 'px');
      ST.style.width = Math.round(BW * u) + 'px'; ST.style.height = Math.round(BH * u) + 'px';
    }
    if (window.ResizeObserver) { try { new ResizeObserver(fit).observe(W); } catch (e) { /* the resize event does it */ } }
    window.addEventListener('resize', fit);

    /* ---------- icons ---------- */
    var IC = {
      ch: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5l5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      bk: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      ok: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor"/><path d="M5.6 10.4l2.9 2.9 5.9-6.1" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      ps: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 4.5v11M13.5 4.5v11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
      pl: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 4.5l9 5.5-9 5.5z" fill="currentColor"/></svg>',
      x: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
    };

    /* ---------- the shop's options -> the television's data (D). The host maps both sides with the same keys. ---------- */
    var COVER = [['Cotton', 'Light and breathable', 'Cotton'], ['Cotton & Wool', 'Two different faces', 'Cotton & Wool'], ['Aloe Vera Blend', 'Cotton and viscose', 'Aloe Vera Blend'], ['Cashmere', 'With silver ions', 'Cashmere + Silver Ions']];
    var D = { sizes: [], depths: [], covers: [], mixes: [], finishes: [] };
    function title(s) { return String(s).toLowerCase().replace(/(^|[\s(\/–-])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); }
    function readOptions() {
      if (!H.options) return;
      var got = false;
      D.sizes = H.options('size').map(function (o) {
        var m = /(\d{2,3})\s*[x×]\s*(\d{2,3})/.exec(o.text); if (!m) return null;
        var name = o.text.slice(0, m.index).replace(/[\s–-]+$/, '').trim();
        return { dims: [+m[1], +m[2]], name: name, text: o.text };
      }).filter(Boolean);
      D.depths = H.options('depth').map(function (o) { var m = /(\d{2})\s*cm/i.exec(o.text); return m ? { cm: +m[1], name: (M.depthNames && M.depthNames[m[1]]) || '', text: o.text, mod: o.mod } : null; }).filter(Boolean);
      D.covers = [];
      H.options('cover').forEach(function (o) {
        var t = o.text, k = /cashmere|silver/i.test(t) ? 3 : /aloe/i.test(t) ? 2 : /wool/i.test(t) ? 1 : /cotton/i.test(t) ? 0 : -1;
        if (k >= 0) D.covers[k] = { i: k, name: COVER[k][0], desc: COVER[k][1], button: COVER[k][2], text: t, mod: o.mod };
      });
      D.firms = H.options('firmness').map(function (o) { return o.text; });
      D.firmMod = {}; H.options('firmness').forEach(function (o) { if (o.key != null) D.firmMod[o.key] = o.mod; });
      D.finishes = [];
      H.options('finish').forEach(function (o) {   /* Cover Finish (Dual Plush): the host keys it 0 = separate covers, 1 = one shared cover */
        var t = o.text, k = /under\s+one|one\s+cover|shared/i.test(t) ? 1 : /separate/i.test(t) ? 0 : -1;
        if (k >= 0) D.finishes[k] = { i: k, name: k ? 'One Shared Cover' : 'Separate Covers', text: t, mod: o.mod };
      });
      got = D.sizes.length > 0;
      return got;
    }
    readOptions();

    /* ---------- state ---------- */
    var S = { view: 'tv', at: { k: 'home' }, hp: null, ht: 0, ret: null, kg: '', cm: '', bagged: '', pick: {}, edit: {} };
    ROLES.forEach(function (r) { S[r] = null; });
    try {   /* the reading place and the guide's inputs are kept for this visit (the choices themselves live in the shop's own dropdowns) */
      var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (saved && saved.at) { S.at = saved.at; S.view = saved.view === 'std' ? 'std' : 'tv'; S.kg = saved.kg || ''; S.cm = saved.cm || ''; S.ret = saved.ret || null; S.hp = saved.hp || null; S.ht = saved.ht || 0; }
    } catch (e) { /* private mode: start at the beginning */ }
    function keep() { try { sessionStorage.setItem(KEY, JSON.stringify({ at: S.at, view: S.view, kg: S.kg, cm: S.cm, ret: S.ret, hp: S.hp, ht: S.ht })); } catch (e) { /* nothing to keep */ } }

    var QS = [];   /* every question in reading order */
    C.topics.forEach(function (t, ti) { t.qs.forEach(function (q, qi) { QS.push({ t: ti, q: qi }); }); });
    function qOf(at) { var t = C.topics[at.t]; return t && t.qs[at.q]; }
    function flat(at) { for (var i = 0; i < QS.length; i++) if (QS[i].t === at.t && QS[i].q === at.q) return i; return 0; }

    /* ---------- the choices ---------- */
    function stepOf(role) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].role === role) return STEPS[i]; return null; }
    function keyOf(role) {
      var v = S[role]; if (v == null) return null;
      if (role === 'size') return v.dims ? v.dims.join('x') : null;
      if (role === 'depth') return String(v.cm);
      if (role === 'firmness') return String(v);
      if (role === 'cover' || role === 'finish') return v.i != null ? String(v.i) : null;
      return String(v);
    }
    function sizeText(v) { return v ? (v.name ? v.name + ' ' : '') + v.dims[0] + ' × ' + v.dims[1] + ' cm' : ''; }
    function valueText(role) {
      var v = S[role]; if (v == null) return '';
      if (role === 'size') return sizeText(v);
      if (role === 'depth') return v.cm + ' cm';
      if (role === 'cover') return v.name;
      if (role === 'finish') return v.name || '';
      if (role === 'firmness') { var b = bandOf(v); return b && b.show ? b.show : String(v); }
      return String(v);
    }
    /* a firmness band's value is the host's own key for the shop's label (Bio: Soft / Medium / Firm; Dual: Medium + Soft / Firm + Medium) */
    function fkey(b) { return b.key || b.name; }
    /* ---------- the price policy (the Botanic rules): the shop's own texts drive every price shown; the television only labels them ---------- */
    function shopNow() { var p = null; try { p = H.shop ? H.shop(S) : null; } catch (e) { p = null; } return p && p.cur && p.cur !== '…' ? p : null; }
    function pnum(t) {   /* the number inside a shop price text: £1 003 · £1,003.50 · 1.003,50 € */
      var x = String(t || '').replace(/[\s\u00a0\u202f]/g, '').replace(/[^\d.,]/g, ''); if (!x) return NaN;
      var c = x.lastIndexOf(','), d = x.lastIndexOf('.'), k = Math.max(c, d); if (k < 0) return +x;
      if ((c >= 0 && d >= 0) || x.length - k - 1 <= 2) return +(x.slice(0, k).replace(/[.,]/g, '') + '.' + x.slice(k + 1));
      return +x.replace(/[.,]/g, '');
    }
    function sym() { var p = shopNow(), m = p && String(p.cur).match(/^[^\d]*/); return m && m[0].trim() ? m[0].trim() : '£'; }
    function money(v) { var n = Math.abs(v), t = n.toFixed(2).split('.'); return sym() + t[0].replace(/\B(?=(\d{3})+$)/g, ',') + '.' + t[1]; }
    /* the share of the list price the shop asks today (0.85 with 15% off); null while the shop shows no earlier price */
    function factor() { var p = shopNow(); if (!p || !p.old) return null; var a = pnum(p.old), b = pnum(p.cur); return a > 0 && b > 0 && b < a ? b / a : null; }
    function offPct() { var f = factor(); return f ? Math.round((1 - f) * 100) : 0; }
    /* a choice's price on its card: "Included", or "+ £195.50 15% off included" (the shop's list modifier after the shop's offer) */
    function delta(mod) {
      if (mod == null || mod !== mod) return '';
      if (!mod) return 'Included <small>in the starting price</small>';
      var f = factor(); return '+ ' + money(mod * (f || 1)) + ' <small>' + (f ? offPct() + '% off included' : 'list price') + '</small>';
    }
    function dtext(mod) { return mod == null || mod !== mod ? '' : '<span class="pd" data-mod="' + mod + '">' + delta(mod) + '</span>'; }
    function firmMod(b) { return D.firmMod ? D.firmMod[fkey(b)] : undefined; }
    function bandOf(v) { var B = M.firmness.bands; for (var i = 0; i < B.length; i++) if (fkey(B[i]) === v) return B[i]; return null; }
    function chosen() { return ROLES.filter(function (r) { return keyOf(r) != null; }); }
    function missing() { return STEPS.filter(function (s) { return keyOf(s.role) == null; }); }
    function signature() { return missing().length ? '' : ROLES.map(function (r) { return r + '=' + keyOf(r); }).join('|'); }
    function choose(role, v, o) {
      S[role] = v; S.bagged = S.bagged && S.bagged === signature() ? S.bagged : S.bagged;
      try { H.after(); } catch (e) { /* the shop catches up on its next look */ }
      draw();
      toast(stepOf(role).title.replace(/^Choose /, '') + ': ' + valueText(role) + (missing().length ? '' : ' / Your selection is complete'));
      /* one choice leads to the next: on a step, the next open step (or the review when all are chosen) follows by itself */
      var nr = navRole(role), part = nr !== role || STEPS.some(function (x) { return x.into === role; });   /* a step made of two choices moves on when both are made */
      if (S.at.k === 'step' && navRole(S.at.role) === nr && !(o && o.stay) && !(part && !navDone(stepOf(nr)))) {
        clearTimeout(choose.t);
        choose.t = setTimeout(function () { if (S.at.k === 'step' && navRole(S.at.role) === nr) go(nextAfter(nr)); }, 700);
      }
    }
    function nextAfter(role) {
      var i = NAVR.indexOf(navRole(role));
      for (var j = 1; j <= NAV.length; j++) { var x = NAV[(i + j) % NAV.length]; if (!navDone(x)) return { k: 'step', role: x.role }; }
      return { k: 'review' };
    }

    /* the firmness guide: the parent Botanic rule, limited to this model's outcomes (owner, 13 Dec)
       - 'botanic-original' (Bio Comfort): DDFirmnessCore of the approved Botanic Original start, weight and height; Extra Firm does not
         exist in Bio, so where Botanic would say Extra Firm the customer is offered individual guidance
       - 'botanic-dual' (Bio Comfort Dual Plush): the Botanic Dual Plush rule by weight, under 60 kg Light, under 95 kg Safe; the third
         Botanic mix (Extra Firm + Firm) does not exist in Bio, so 95 kg and over is individual guidance
       The limits are the parent's own (weight 30–250 kg, height 120–230 cm); a value outside them is also individual guidance. */
    function num(v) { var n = parseFloat(String(v).replace(',', '.')); return isFinite(n) && n > 0 ? n : null; }
    function suggestion() {
      var F = M.firmness, kg = num(S.kg), cm = num(S.cm), L = (window.DDFirmnessCore && DDFirmnessCore.limits) || { weight: [30, 250], height: [120, 230] };
      if (kg == null) return null;
      kg = Math.round(kg);
      if (kg < L.weight[0] || kg > L.weight[1]) return { outside: true };
      if (F.rule === 'botanic-dual') return kg < 60 ? { i: 0 } : kg < 95 ? { i: 1 } : { outside: true };
      if (cm == null) return null;
      cm = Math.round(cm);
      if (cm < L.height[0] || cm > L.height[1] || !window.DDFirmnessCore) return { outside: true };
      var d = DDFirmnessCore.recommend(kg, cm).display, k = { 'SOFT': 0, 'MEDIUM': 1, 'FIRM': 2 }[d];
      return k == null ? { outside: true } : { i: k };
    }

    /* ---------- navigation ---------- */
    function go(at, opts) {
      opts = opts || {};
      if (opts.remember !== false && S.at.k !== at.k && /^(gal|study|big)$/.test(at.k) && !/^(gal|study|big)$/.test(S.at.k)) S.ret = S.at;
      S.at = at; keep(); draw();
      var h = $(at.k === 'home' ? '#hm h1' : '#ct h1, #ct h2, #ov h1, #ov h2'); if (h && opts.focus !== false) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) { /* older browser */ } }
      var c = $('#ct'); if (c) c.scrollTop = 0;
    }
    function back() { if (S.ret) { var r = S.ret; S.ret = null; go(r, { remember: false }); } else go({ k: 'home' }); }
    function firstOpenStep() { for (var i = 0; i < NAV.length; i++) if (!navDone(NAV[i])) return NAV[i].role; return 'review'; }
    function route(r) {   /* the book's links, compiled to routes by the build */
      if (!r) return null;
      if (r.k === 'std') { S.view = 'std'; return { k: 'q', t: r.t, q: r.q, tab: 'fe' }; }
      return r;
    }

    /* ---------- drawing ---------- */
    function btn(cls, attrs, html) { return '<button type="button" class="' + cls + '" ' + attrs + '>' + html + '</button>'; }
    function a(at) { return "data-go='" + esc(JSON.stringify(at)) + "'"; }

    function header() {
      var tv = S.view === 'tv';
      return '<img class="logo" src="' + LOGO + '" alt="Divine DunlopDreams">' +
        '<div class="nm"><p class="n1">' + esc(M.name) + '</p><p class="n2">' + rich(M.sub) + '</p></div>' +
        btn('sb', a({ k: 'step', role: firstOpenStep() }), 'Select &amp; Buy') +
        '<div class="vw" role="group" aria-label="View">' +
        btn('vt' + (tv ? ' on' : ''), 'data-view="tv" aria-pressed="' + tv + '"', 'Interactive View') +
        btn('vt' + (!tv ? ' on' : ''), 'data-view="std" aria-pressed="' + !tv + '"', 'Classic View') + '</div>';
    }
    function band() {
      var cur = S.at.k === 'q' ? S.at.t : -1, h = '<a class="ex" href="#explore" ' + a({ k: 'home' }) + ' aria-label="Explore: the overview">Explore</a>' + btn('tb all' + (S.at.k === 'all' ? ' on' : ''), a({ k: 'all' }) + (S.at.k === 'all' ? ' aria-current="page"' : ''), 'All Topics');
      C.topics.forEach(function (t, i) { h += btn('tb' + (i === cur ? ' on' : ''), a({ k: 'q', t: i, q: 0, tab: 'qa' }) + (i === cur ? ' aria-current="true"' : ''), esc(t.title)); });
      return h;
    }

    /* the figure of an answer: the drawing from the book (no words in it) with its words as live text, and its links */
    function figure(f, title, cls) {
      if (!f) return '';
      var h = '<div class="fig ' + (cls || '') + '" style="width:calc(var(--u)*' + f.w + ');height:calc(var(--u)*' + f.h + ')">';
      h += '<img src="' + f.src + '" alt="' + esc(f.alt || ('Illustration: ' + plain(title))) + '" draggable="false" style="left:calc(var(--u)*' + f.img.x + ');top:calc(var(--u)*' + f.img.y + ');width:calc(var(--u)*' + f.img.w + ');height:calc(var(--u)*' + f.img.h + ')">';
      (f.links || []).forEach(function (l) {
        if (!l.to) return;
        h += '<button type="button" class="hot" ' + a(l.to) + ' aria-label="' + esc(l.label || 'Open') + '" style="left:calc(var(--u)*' + l.x + ');top:calc(var(--u)*' + l.y + ');width:calc(var(--u)*' + l.w + ');height:calc(var(--u)*' + l.h + ')"></button>';
      });
      (f.labels || []).forEach(function (l) {
        h += '<span class="lb' + (l.bold ? ' b' : '') + '" style="left:calc(var(--u)*' + l.x + ');top:calc(var(--u)*' + l.y + ');font-size:calc(var(--u)*' + l.size + ')">' + rich(l.text) + '</span>';
      });
      return h + '</div>';
    }

    /* ----- the reading screens (Experience TV) ----- */
    function leftTopic() {
      var t = C.topics[S.at.t], h = '<h2 class="lh">' + esc(t.title) + '</h2><p class="ls">Choose A Question</p>';
      var list = function (from, to) {
        var s = '<ul class="ql' + (to - from > 5 ? ' dn' : '') + '">';   /* seven or more questions: slightly slimmer buttons, so the list never reaches the film */
        for (var i = from; i <= to; i++) s += '<li>' + btn('qb' + (i === S.at.q ? ' on' : ''), a({ k: 'q', t: S.at.t, q: i, tab: 'qa' }) + (i === S.at.q ? ' aria-current="true"' : ''), '<span>' + esc(t.qs[i].label) + '</span>' + IC.ch) + '</li>';
        return s + '</ul>';
      };
      if (t.groups) {
        var g = 0; t.groups.forEach(function (gr, i) { if (S.at.q >= gr.from && S.at.q <= gr.to) g = i; });
        h += '<ul class="gl">'; t.groups.forEach(function (gr, i) { h += '<li>' + btn('gb' + (i === g ? ' on' : ''), a({ k: 'q', t: S.at.t, q: gr.from, tab: 'qa' }), '<span>' + esc(gr.name) + '</span>' + IC.ch) + '</li>'; }); h += '</ul>';
        h += list(t.groups[g].from, t.groups[g].to);
      } else h += list(0, t.qs.length - 1);
      (t.extras || []).forEach(function (x) { h += btn('xb', a(x.to), '<span>' + esc(x.text) + '</span>' + IC.ch); });
      h += '<div class="lf"><p>In This Topic</p><p class="b">' + (S.at.q + 1) + ' of ' + t.qs.length + ' questions</p></div>';
      return h;
    }
    function tabs(qa) {
      return '<div class="tabs" role="tablist" aria-label="Answer">' +
        btn('tab' + (qa ? ' on' : ''), 'role="tab" aria-selected="' + qa + '" ' + a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'qa' }), 'Quick Answer' + (qa ? IC.ok : IC.ch)) +
        btn('tab' + (!qa ? ' on' : ''), 'role="tab" aria-selected="' + !qa + '" ' + a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'fe' }), 'Full Explanation' + (!qa ? IC.ok : IC.ch)) + '</div>';
    }
    function linkRow(q, part) {
      var p = q[part]; if (!p.closer && !p.gallery) return '';   /* nothing to link to: no empty row */
      return '<div class="lr"><p class="ql2">' + esc(q.label) + '</p>' +
        (p.closer ? btn('cl', a(p.closer), 'Take A Closer Look') : '<span></span>') +
        (p.gallery ? btn('vg', a(p.gallery), 'View Gallery' + IC.ch) : '<span></span>') + '</div>';
    }
    function facts(f) {   /* the short facts of an answer that has no drawing: a few tiles, each a real text */
      if (!f || !f.length) return '';
      return '<ul class="fx n' + f.length + '">' + f.map(function (x) { return '<li><b>' + rich(x.k) + '</b><span>' + rich(x.v) + '</span></li>'; }).join('') + '</ul>';
    }
    function centreQuestion() {
      var q = qOf(S.at), qa = S.at.tab !== 'fe', h = tabs(qa) + '<h1 class="tt">' + esc(q.title) + '</h1>';
      if (qa) {
        h += '<p class="lead">' + rich(q.lead) + '</p>' + (q.note && !/Synchroniser/.test(q.lead) ? '<p class="lead nt">' + rich(q.note) + '</p>' : '') + figure(q.qa.fig, q.title) + facts(q.qa.facts) + linkRow(q, 'qa');
        h += '<div class="parts">' + q.qa.parts.map(function (p) { return btn('pt', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'fe' }), esc(p)); }).join('') + '</div>';
        h += '<div class="ft">' + btn('fb', a({ k: 'all' }), 'All Topics') + btn('fb pri', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'fe' }), 'Full Explanation' + IC.ch) + '</div>';
      } else {
        h += (q.note ? '<p class="lead">' + rich(q.note) + '</p>' : '') + figure(q.fe.fig, q.title, 'fe') + linkRow(q, 'fe');
        h += '<div class="secs' + (q.fe.secs.length > 4 ? ' c2' : '') + '">' + q.fe.secs.map(function (s) { return '<section><h3>' + esc(s.h) + '</h3><p>' + rich(s.b) + '</p></section>'; }).join('') + '</div>';
        var n = QS[flat(S.at) + 1], nx = n ? C.topics[n.t].qs[n.q] : null;
        h += '<div class="ft">' + btn('fb', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'qa' }), 'Quick Answer') +
          (nx ? btn('fb pri', a({ k: 'q', t: n.t, q: n.q, tab: 'qa' }), 'Next <i>/</i> ' + esc(nx.label) + IC.ch) : btn('fb pri', a({ k: 'all' }), 'All Topics' + IC.ch)) + '</div>';
      }
      return h;
    }

    /* ----- All Topics (TV) / All Questions (Standard View) ----- */
    function allTopics() {
      var std = S.view === 'std', h = '<div class="ah"><h1 class="tt">' + (std ? 'All Questions' : 'All Topics') + '</h1><p class="ls">Open Any Question</p>' + btn('fb sm', a({ k: 'gal', i: -1 }), 'View Gallery') + '</div><div class="cols">';
      var cols = C.topics.length === 11 ? [[0, 1, 2], [3, 4, 5], [6, 8, 9], [7, 10]] : [[0, 1, 2], [3, 4, 5], [6, 8], [7, 9, 10, 11]];   /* Bio Comfort has eleven topics: Ventilation · Covers & Care · Quality and Natural Support · Delivery keep every column the same height */
      cols.forEach(function (col) {
        h += '<div class="col">';
        col.forEach(function (ti) {
          var t = C.topics[ti]; if (!t) return;
          h += '<section class="tg" style="flex:' + (t.qs.length + 1.25) + ' 1 0"><h2>' + esc(t.title) + '</h2><ol>';
          t.qs.forEach(function (q, qi) { h += '<li>' + btn('ab', a({ k: 'q', t: ti, q: qi, tab: std ? 'fe' : 'qa' }), '<i>' + pad(qi + 1) + '</i><span>' + esc(q.label) + '</span>' + IC.ch) + '</li>'; });
          h += '</ol></section>';
        });
        h += '</div>';
      });
      return h + '</div>';
    }

    /* ----- Gallery: all views, one view, the enlarged view ----- */
    function gallery() {
      var i = S.at.i, G = C.gallery, h;
      if (i < 0) {
        h = '<div class="gh"><h1 class="tt">Gallery</h1>' + btn('fb sm on', 'aria-pressed="true"', 'All ' + G.length + ' Views') + btn('fb sm', a(S.ret || { k: 'all' }), 'Browse Questions') + btn('xc', 'data-back aria-label="Close the gallery"', IC.x) + '</div><ul class="gg">';
        G.forEach(function (g, k) { h += '<li>' + btn('gt', a({ k: 'gal', i: k }), '<span class="im"><img src="' + g.img.src + '" alt="" loading="lazy" draggable="false"></span><span>' + esc(g.title) + '</span>') + '</li>'; });
        return h + '</ul>';
      }
      var g = G[i];
      h = '<div class="gh"><h1 class="tt">Gallery</h1>' + btn('fb sm', a({ k: 'gal', i: -1 }), 'All ' + G.length + ' Views') + btn('fb sm', a(g.about), 'Read About This Image') + btn('xc', 'data-back aria-label="Close the gallery"', IC.x) + '</div>';
      h += '<div class="gv">' + btn('nv', a({ k: 'gal', i: (i + G.length - 1) % G.length }) + ' aria-label="Previous view"', 'Prev') +
        '<button type="button" class="gm" ' + a({ k: 'big', i: i }) + ' aria-label="Enlarge ' + esc(g.title) + '"><img src="' + g.img.src + '" alt="' + esc(g.alt) + '" draggable="false"></button>' +
        btn('nv', a({ k: 'gal', i: (i + 1) % G.length }) + ' aria-label="Next view"', 'Next') + '</div>';
      h += '<div class="gc"><p><b>' + (i + 1) + ' / ' + G.length + '</b><span>' + esc(g.title) + '</span></p>' + btn('fb sm', a({ k: 'big', i: i }), 'Enlarge') + '</div>';
      h += '<ul class="gs" aria-label="All views">';
      G.forEach(function (x, k) { h += '<li>' + btn('st2' + (k === i ? ' on' : ''), a({ k: 'gal', i: k }) + ' aria-label="' + esc(x.title) + '"' + (k === i ? ' aria-current="true"' : ''), '<img src="' + x.img.src + '" alt="" loading="lazy" draggable="false">') + '</li>'; });
      h += '</ul><div class="ga"><p>' + esc(g.aboutTitle) + '</p>' + btn('fb pri', a(g.about), 'Explore This Topic') + '</div>';
      return h;
    }
    function enlarged() {   /* the picture, what it shows, and three ways out: the gallery, the topic it belongs to, and the close button */
      var g = C.gallery[S.at.i];
      return '<div class="bgh"><h1>' + esc(g.title) + '</h1>' + btn('fb sm', a(g.about), 'Read About This Image') + btn('fb pri sm', a({ k: 'gal', i: S.at.i }), 'Return To Gallery') + btn('xc', 'data-back aria-label="Close the enlarged view"', IC.x) + '</div>' +
        '<div class="bgi"><img class="bgp" src="' + g.img.src + '" alt="" draggable="false"><img class="bgl" src="' + (g.big || g.img).src + '" alt="' + esc(g.alt) + '" draggable="false"></div>' +
        '<p class="bgc">' + esc(g.alt) + '</p>';
    }

    /* ----- A Closer Look: the nine studies ----- */
    function study() {
      var s = C.studies[S.at.i], n = C.studies.length;
      var h = '<div class="sh"><img class="logo" src="' + LOGO + '" alt=""><p class="n1">' + esc(M.name) + '</p><p class="nn">' + rich(M.sub.replace(/ In One System$/, '')) + '</p><p class="kk">A Closer Look</p><p class="no">' + pad(S.at.i + 1) + ' <i>/</i> ' + pad(n) + '</p>' +
        btn('cx', 'data-back aria-label="Close A Closer Look"', IC.x) + '</div>';
      h += '<h1 class="stt">' + esc(s.title) + '</h1><p class="ssub">' + rich(s.sub) + '</p>' + figure(s.fig, s.title, 'sf');
      h += '<div class="si n' + s.items.length + '">' + s.items.map(function (it) { return '<section><p class="kk"><i>' + esc(it.num) + '</i>' + esc(it.kicker) + '</p><h3>' + esc(it.heading) + '</h3><p>' + rich(it.body) + '</p></section>'; }).join('') + '</div>';
      h += '<div class="sft"><p>' + esc(s.foot) + '</p>' + (s.explore ? btn('fb', a(s.explore), 'Explore This Topic') : '') +
        btn('fb pri', a({ k: 'study', i: (S.at.i + 1) % n }), S.at.i + 1 < n ? 'Next Study' : 'First Study') + '</div>';
      return h;
    }

    /* ----- Select & Buy: one step at a time ----- */
    function aboutCol(links) {
      var h = '<h2 class="ah2">About Your Choice</h2><ul class="ql sm">';
      (links || []).forEach(function (l) { h += '<li>' + btn('qb', a(l.to), '<span>' + esc(l.text) + '</span>' + IC.ch) + '</li>'; });
      h += '</ul><div class="lthumb"><img src="' + C.thumb + '" alt="" draggable="false"></div>' + btn('fb sm wide', a({ k: 'gal', i: 0 }), 'View Gallery');
      return h;
    }
    function depthNote(cm) {   /* the drawings are to the same scale; the dashed line is the other depth */
      var all = D.depths.map(function (d) { return d.cm; }), lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
      if (all.length < 2) return '';
      return cm > lo ? (cm - lo) + ' cm deeper than ' + lo + ' cm (dashed line)' : 'Dashed line: ' + hi + ' cm, for comparison';
    }
    /* the visual selection of Botanic (Original for Bio Comfort, Dual Plush for Bio Comfort Dual Plush): one short instruction, a rank of dots
       and bars on the cards, a ring that becomes a tick, and the whole card is the control */
    var HAND = '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M11 13V6.5a1.7 1.7 0 013.4 0V12m0-1.5a1.7 1.7 0 013.4 0V13m0-1.2a1.7 1.7 0 013.4 0v6.2c0 3.6-2.5 6-6 6h-1.2c-2 0-3.5-.9-4.6-2.4L6.2 17c-.6-1 .3-2.2 1.4-1.8L11 16.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    function tapHint(lead, rest) { return '<p class="tap">' + HAND + '<span><b>' + esc(lead) + '</b>' + (rest ? ' ' + esc(rest) : '') + '</span></p>'; }
    function dots(n) { var d = '', i; for (i = 0; i < n; i++) d += '<i></i>'; return '<span class="rd" aria-hidden="true">' + d + '</span>'; }
    function bars(n, total) { var b = '', i; for (i = 0; i < total; i++) b += '<i' + (i < n ? ' class="f"' : '') + '></i>'; return '<span class="rb" aria-hidden="true">' + b + '</span>'; }
    function rankHtml(n, total) { return '<span class="rk">' + dots(n) + bars(n, total) + '</span>'; }
    function ring(on) { return '<span class="rdo' + (on ? ' on' : '') + '" aria-hidden="true">' + (on ? IC.ok : '') + '</span>'; }
    function stepHead(t, right) { return '<div class="sth"><h1 class="sh1">' + esc(t) + '</h1><p class="stn">' + esc(right) + '</p></div>'; }
    function plainWord(t, w) { return String(t || '').replace(new RegExp('\\s*' + w + '$', 'i'), ''); }
    function fabricRows() {   /* each fabric as the fabric itself, the texture, the name, the price */
      var h = '<div class="cv">';
      D.covers.forEach(function (c) {
        if (!c) return; var on = S.cover && S.cover.i === c.i, tx = C.coverTex && C.coverTex[c.i];
        h += btn('ccard' + (on ? ' on' : ''), 'data-pick="cover" data-v="' + c.i + '" aria-pressed="' + on + '" aria-label="' + esc(c.button) + '"',
          (tx ? '<span class="ctx"><img src="' + tx + '" alt="" draggable="false"></span>' : '') + '<span class="cxt"><span class="fn">' + esc(c.name) + '</span><span class="fr">' + esc(c.desc) + '</span>' + dtext(c.mod) + '</span>' + ring(on));
      });
      return h + '</div>';
    }
    var FIN = [   /* two flat parts, each in its own cover / both under one cover (line drawings of the arrangement) */
      '<svg viewBox="0 0 120 64" aria-hidden="true"><rect x="12" y="8" width="96" height="16" rx="5"/><rect x="12" y="32" width="96" height="24" rx="5"/></svg>',
      '<svg viewBox="0 0 120 64" aria-hidden="true"><rect x="6" y="5" width="108" height="54" rx="9"/><rect x="16" y="13" width="88" height="14" rx="4" class="in"/><rect x="16" y="32" width="88" height="19" rx="4" class="in"/></svg>'];
    function stepScreen() {
      var tv = S.view === 'tv', role = navRole(S.at.role), i = NAVR.indexOf(role), s = NAV[i] || NAV[0], P = C.stepPages[role] || {}, h = '', foot;
      var prev = i > 0 ? { k: 'step', role: NAVR[i - 1] } : (S.ret || { k: 'q', t: 0, q: 0, tab: 'qa' });
      var next = i < NAV.length - 1 ? { k: 'step', role: NAVR[i + 1] } : { k: 'review' };
      var nextName = i < NAV.length - 1 ? navTitle(NAV[i + 1]).replace(/^Choose /, '') : 'Review';
      var hasFinish = STEPS.some(function (x) { return x.into === role; });
      if (s.kind === 'size') {
        h += '<div class="sbh"><h2 class="ct3 f">Width × Length In Cm</h2><span class="pill">Custom Made To Order <i>/</i> ' + D.sizes.length + ' Sizes</span></div>' +
          tapHint('Tap a size to select it.', 'Your size is ticked, added to Your Selection, and the shop’s price appears.') + '<div class="sz">';
        D.sizes.forEach(function (z) { var on = S.size && S.size.dims.join('x') === z.dims.join('x'); h += btn('zc' + (on ? ' on' : ''), 'data-pick="size" data-v="' + z.dims.join('x') + '" aria-pressed="' + on + '" aria-label="' + esc(sizeText(z)) + '"', ring(on) + '<span class="sn">' + esc(z.name) + '</span><span class="sd">' + z.dims[0] + ' × ' + z.dims[1] + '</span>'); });
        if (D.sizes.length) h += C.contactUrl ? '<a class="zc more" href="' + esc(C.contactUrl) + '" target="_blank" rel="noopener"><span class="sn">Contact Us</span><span class="sd">More Sizes</span></a>' : btn('zc more', a({ k: 'guide', from: 'size' }), '<span class="sn">Contact Us</span><span class="sd">More Sizes</span>');
        if (!D.sizes.length) h += '<p class="ci">The sizes appear as soon as the shop has loaded its options.</p>';
        h += '</div>';
      } else if (s.kind === 'depth') {
        var cur = S.depth ? S.depth.cm : (D.depths[0] && D.depths[0].cm);
        h += '<div class="dpw"><div class="dfig big" aria-hidden="true">' + ((C.depthFig && C.depthFig[cur]) || '') + '</div><div class="dpr">' + tapHint('Tap a depth to select it.') + '<div class="dp">';
        D.depths.forEach(function (d, di) {   /* the whole row chooses; the drawing shows the real difference in thickness */
          var on = S.depth && S.depth.cm === d.cm;
          h += btn('dc' + (on ? ' on' : ''), 'data-pick="depth" data-v="' + d.cm + '" aria-pressed="' + on + '"',
            rankHtml(di + 1, D.depths.length) + '<span class="dtx"><span class="dh">' + d.cm + ' cm</span><span class="dn">' + esc(d.name) + '</span></span>' + dtext(d.mod) + ring(on));
        });
        h += '</div></div></div><div class="dpn"><h3 class="ct3">The Finished Depth</h3><p class="ci">' + esc(depthNote(cur)) + '. Check your bed rails and fitted sheet against the finished <b>depth</b>.</p></div>';
      } else if (s.kind === 'firmness') {
        var sg = suggestion();
        h += '<h3 class="ct3 f">Find Your Firmness</h3>' +
          '<div class="inp"><label><span>Body Weight (kg)</span><input type="number" inputmode="decimal" min="20" max="250" id="kg" value="' + esc(S.kg) + '"></label>' +
          '<label><span>Height (cm)</span><input type="number" inputmode="decimal" min="100" max="240" id="cm" value="' + esc(S.cm) + '"></label>' +
          '<p class="hlp">Type your weight and height: the recommended firmness is selected for you.</p></div>' +
          '<h3 class="ct3">Compare Firmness Options</h3>' + tapHint('Tap a firmness to select it.', 'Or type your details above: the recommended one is selected for you, and you can still choose any other.') + '<div class="fc">';
        M.firmness.bands.forEach(function (b, k, B) {
          var sug = sg && !sg.outside && sg.i === k;
          var on = S.firmness === fkey(b);   /* the whole card chooses */
          h += btn('fcard f' + k + (sug ? ' sug' : '') + (on ? ' on' : ''), 'data-pick="firmness" data-v="' + esc(fkey(b)) + '" aria-pressed="' + on + '"',
            ring(on) + dots(k + 1) + '<span class="fn">' + esc(b.name) + '</span>' + bars(k + 1, B.length) + '<span class="hr"></span><span class="fr">' + esc(b.label) + '</span>' + dtext(firmMod(b)) + (sug ? '<span class="fs">Suggested For You</span>' : ''));
        });
        h += '</div><div class="sgr"><p class="sgt">' + (sg ? (sg.outside ? 'Outside The Guide <i>/</i> Individual Guidance' : 'Suggested For You <i>/</i> ' + esc(M.firmness.bands[sg.i].name)) : 'Suggested For You <i>/</i> enter your weight and height') + '</p>' + btn('fb sm', a({ k: 'guide', from: 'firmness' }), 'Outside The Guide?') + '</div>';
      } else if (s.kind === 'mix') {   /* Dual Plush: two approved mattress + topper mixes, guided by weight alone */
        var sm = suggestion(), B = M.firmness.bands;
        h += '<h3 class="ct3 f">Find Your Mix</h3>' +
          '<div class="inp one"><label><span>Body Weight (kg)</span><input type="number" inputmode="decimal" min="20" max="250" id="kg" value="' + esc(S.kg) + '"></label>' +
          '<p class="hlp">Type your weight: the recommended mix is selected for you.</p></div>' +
          '<h3 class="ct3">Latex Mattress First <i>/</i> Latex Topper Second</h3>' + tapHint('Tap a mix to select it.', 'Or type your weight above: the recommended one is selected for you, and you can still choose the other.') + '<div class="mx">';
        B.forEach(function (b, k) {
          var on = S.firmness === fkey(b), sug = sm && !sm.outside && sm.i === k;
          h += btn('mc' + (on ? ' on' : '') + (sug ? ' sug' : ''), 'data-pick="firmness" data-v="' + esc(fkey(b)) + '" aria-pressed="' + on + '"',
            ring(on) + dots(k + 1) + '<span class="fn">' + esc(b.title) + '</span><span class="fr sub">' + esc(plainWord(b.mattress, 'mattress') + ' + ' + plainWord(b.topper, 'topper')) + '</span>' + bars(k + 1, B.length) + '<span class="hr"></span><span class="fr">' + esc(b.label) + '</span>' + dtext(firmMod(b)) +
            (sug ? '<span class="fs">Suggested For You</span>' : ''));
        });
        h += '</div><div class="sgr"><p class="sgt">' + (sm ? (sm.outside ? 'Outside The Guide <i>/</i> Individual Guidance' : 'Suggested For You <i>/</i> ' + esc(B[sm.i].title)) : 'Suggested For You <i>/</i> enter your weight') + '</p>' + btn('fb sm', a({ k: 'guide', from: 'firmness' }), 'Outside The Guide?') + '</div>';
      } else if (s.kind === 'cover') {
        h += '<h3 class="ct3 f">Choose Your Fabric</h3>' + tapHint('Tap a fabric to select it.', hasFinish ? 'Then choose the finish below.' : '') + fabricRows();
        if (hasFinish) {   /* Dual Plush: the fabric and its finish are one step, as in Botanic Dual Plush */
          h += '<h3 class="ct3">Choose Your Finish</h3>' + tapHint('Tap a finish to select it.') + '<div class="mx fin">';
          [0, 1].forEach(function (k) {
            var f = D.finishes[k]; if (!f) return;
            var on = S.finish && S.finish.i === k;
            h += btn('mc fn2' + (on ? ' on' : ''), 'data-pick="finish" data-v="' + k + '" aria-pressed="' + on + '"',
              '<span class="ffig">' + FIN[k] + '<span class="ftag">' + (k ? 'One cover' : 'Two covers') + '</span></span><span class="cxt"><span class="fn">' + esc(f.name) + '</span><span class="fr">' + (k ? 'Topper and mattress under one outer cover.' : 'Topper and mattress, each in its own cover.') + '</span>' + dtext(f.mod) + '</span>' + ring(on));
          });
          if (!D.finishes.length) h += '<p class="ci">The cover finishes appear as soon as the shop has loaded its options.</p>';
          h += '</div>';
        } else h += '<p class="ci">Each <b>fabric</b> is removable and washable at up to 40°C.</p>';
      }
      var chips = '';
      if (tv && (P.about || []).length) chips = '<ul class="chp2">' + P.about.map(function (l) { return '<li>' + btn('fb sm', a(l.to), esc(l.text)) + '</li>'; }).join('') + '</ul>';
      foot = '<div class="ft">' + (tv ? btn('fb', a({ k: 'home' }), 'Overview') : btn('fb', a(prev), 'Back')) + btn('fb pri ctr', a(next), i < NAV.length - 1 ? 'Next <i>/</i> ' + esc(nextName) : 'Review Selection') + '</div>';
      return { head: stepHead(navTitle(s), (tv ? 'Custom Made To Order / ' : '') + 'Step ' + (i + 1) + ' of ' + NAV.length), left: tv ? '' : aboutCol(P.about), centre: h + chips + foot };
    }
    function rowMod(role) {   /* the shop's own list modifier of the chosen option (undefined for the size, which carries the starting price) */
      if (role === 'depth') return S.depth ? S.depth.mod : undefined;
      if (role === 'cover') return S.cover ? S.cover.mod : undefined;
      if (role === 'finish') return S.finish ? S.finish.mod : undefined;
      if (role === 'firmness') { var b = (M.firmness.bands || []).filter(function (x) { return fkey(x) === S.firmness; })[0]; return b ? firmMod(b) : undefined; }
      return undefined;
    }
    function rowPrice(role) { var m = rowMod(role); return m == null || m !== m ? '' : '<span class="rpm" data-mod="' + m + '">' + delta(m) + '</span>'; }
    function sumHtml() {   /* what the shop will charge: its earlier price, its offer, the total (the shop's own texts) */
      var p = shopNow(); if (missing().length || !p) return '';
      return '<div class="sum" id="sum">' + (p.old ? '<span>Before discount</span><b>' + esc(p.old) + '</b><span>' + esc(p.save ? p.save.pct + '% off, applied by the shop' : p.badge || 'Offer applied by the shop') + '</span><b>' + (p.save ? '− ' + esc(p.save.amount) : '') + '</b>' : '') +
        '<b class="tot">Total</b><b class="tot">' + esc(p.cur) + '</b></div><p class="rl sn">The bag and checkout show the final price from the shop.</p>';
    }
    function reviewScreen() {
      var P = C.stepPages.review || {}, h = '<h2 class="ct2">' + esc(M.reviewTitle) + '</h2>' + figure(C.reviewFig, M.reviewTitle, 'rv') + '<table class="rvt"><tbody>';
      STEPS.forEach(function (s) { h += '<tr><th scope="row">' + esc(s.title.replace(/^Choose /, '')) + '</th><td>' + (valueText(s.role) ? esc(valueText(s.role)) + rowPrice(s.role) : '<em>Not chosen yet</em>') + '</td><td>' + btn('ed', a({ k: 'step', role: s.role }), keyOf(s.role) != null ? 'Edit' : 'Choose') + '</td></tr>'; });
      h += '</tbody></table>' + sumHtml() + '<p class="rl">' + esc(M.reviewLine.replace('{depth}', S.depth ? S.depth.cm + ' cm' : '23 cm or 26 cm')) + '</p><p class="rl">Custom made to order. 20 Days Delivery from your confirmed order.</p>';
      h += '<div class="ft">' + btn('fb', a({ k: 'step', role: ROLES[ROLES.length - 1] }), 'Back') + btn('fb pri', a(S.ret && S.ret.k === 'q' ? S.ret : { k: 'q', t: 0, q: 0, tab: 'qa' }), 'Back To Your Mattress') + '</div>';
      return { head: stepHead('Review', 'Order Review'), left: aboutCol(P.about), centre: h };
    }
    function guideScreen() {
      var P = C.stepPages.guide || {};
      var h = '<h2 class="ct2">Let Us Check Your Fit</h2><p class="gl1">Your details fall outside the automatic guide for this model. We have kept your choices so far.</p>' +
        figure(C.guideFig, 'Individual guidance', 'gd') +
        '<p class="gl2">Tell us your weight, <b>height</b>, usual <b>sleeping position</b> and how your current bed feels. For two sleepers, give us each person’s details separately.</p>' +
        '<div class="ft">' + btn('fb', a({ k: 'step', role: 'firmness' }), 'Check My Details') + (C.contactUrl ? '<a class="fb pri" href="' + esc(C.contactUrl) + '" target="_blank" rel="noopener">Ask For Advice</a>' : btn('fb pri', 'data-advice', 'Ask For Advice')) + '</div>';
      return { head: stepHead('Individual Guidance', (S.view === 'tv' ? 'Custom Made To Order / ' : '') + 'Step ' + (NAVR.indexOf('firmness') + 1) + ' of ' + NAV.length), left: aboutCol(P.about), centre: h };
    }

    /* ----- Standard View: one page per question, the topics in a list ----- */
    function stdLeft() {
      var h = '<h2 class="lh std">Product Details</h2><ul class="ql std">';
      C.topics.forEach(function (t, i) { var on = S.at.k === 'q' && S.at.t === i; h += '<li>' + btn('qb' + (on ? ' on' : ''), a({ k: 'q', t: i, q: 0, tab: 'fe' }) + (on ? ' aria-current="true"' : ''), '<span>' + esc(t.title) + '</span>' + IC.ch) + '</li>'; });
      return h + '</ul><div class="lf"><p class="b">Classic View</p><p>Choose any section.</p></div>';
    }
    function stdCentre() {
      var q = qOf(S.at), t = C.topics[S.at.t];
      var h = '<div class="sdh">' + btn('fb sm', a({ k: 'all' }), 'All Questions') + '</div><p class="tk">' + esc(t.title) + '</p><h1 class="tt">' + esc(q.title) + '</h1><p class="lead">' + rich(q.lead) + '</p>' +
        figure(q.fe.fig, q.title, 'fe') + '<div class="secs' + (q.fe.secs.length > 4 ? ' c2' : '') + '">' + q.fe.secs.map(function (s) { return '<section><h3>' + esc(s.h) + '</h3><p>' + rich(s.b) + '</p></section>'; }).join('') + '</div>';
      h += '<div class="lr std">' + (q.fe.closer || q.qa.closer ? btn('cl', a(q.fe.closer || q.qa.closer), 'Take A Closer Look') : '') + (q.fe.gallery || q.qa.gallery ? btn('vg', a(q.fe.gallery || q.qa.gallery), 'View Gallery' + IC.ch) : '') + '</div>';
      h += '<ul class="chips">' + t.qs.map(function (x, i) { return '<li>' + btn('chp' + (i === S.at.q ? ' on' : ''), a({ k: 'q', t: S.at.t, q: i, tab: 'fe' }) + (i === S.at.q ? ' aria-current="true"' : ''), esc(x.label)) + '</li>'; }).join('') + '</ul>';
      return h;
    }
    function stdBar() {
      var cur = S.at.k === 'step' ? S.at.role : S.at.k;
      return '<p class="svt">Custom Made To Order</p><div class="svb" role="tablist">' + NAV.map(function (s) { var on = navRole(cur) === s.role; return btn('svs' + (on ? ' on' : ''), 'role="tab" aria-selected="' + on + '" ' + a({ k: 'step', role: s.role }), esc(navTitle(s).replace(/^Choose /, ''))); }).join('') +
        btn('svs' + (cur === 'review' ? ' on' : ''), 'role="tab" aria-selected="' + (cur === 'review') + '" ' + a({ k: 'review' }), 'Review') + '</div>';
    }

    /* ----- the right column: gallery, Start Here / Your Selection, price, Add To Bag ----- */
    function right() {
      var n = NAV.filter(navDone).length, onStep = S.at.k === 'step' ? navRole(S.at.role) : null, done = !missing().length;
      var h = '<button type="button" class="rth" ' + a({ k: 'gal', i: 0 }) + ' aria-label="View gallery, ' + C.gallery.length + ' views"><span class="im"><img src="' + C.thumb + '" alt="" draggable="false"></span><span class="rg"><b>View Gallery</b><span>' + C.gallery.length + ' views' + IC.ch + '</span></span></button>';
      h += '<div class="sc"><p class="s1">' + (n ? 'Your Selection' : 'Start Here') + '</p><p class="s2">' + esc(M.selLine || 'Customise Your Mattress') + '</p><p class="s3">' + (done ? 'Check your choices below.' : 'Choose any step below.') + '</p></div><ol class="sl">';
      NAV.forEach(function (s, i) {
        var has = navDone(s), cur = onStep === s.role, nt = s.nav || s, own = STEPS.filter(function (x) { return x.into === s.role; });
        var vt = valueText(s.role) + own.map(function (x) { return keyOf(x.role) != null ? ' / ' + valueText(x.role) : ''; }).join('');
        h += '<li>' + btn('sr' + (cur ? ' cur' : '') + (has ? ' done' : ''), a({ k: 'step', role: s.role }) + (cur ? ' aria-current="step"' : ''),
          '<span class="nu">' + (has && !cur ? IC.ok : (i + 1)) + '</span><span class="tx"><b>' + esc(cur ? nt.title : has ? nt.done : nt.title) + '</b><span>' + esc(cur ? 'Choosing now' : has || (own.length && keyOf(s.role) != null) ? vt : nt.hint) + '</span></span>' + IC.ch) + '</li>';
      });
      h += '</ol><p class="pg">' + n + ' of ' + NAV.length + ' selected</p><div class="bars" aria-hidden="true">' + NAV.map(function (s) { return '<i' + (navDone(s) ? ' class="on"' : '') + '></i>'; }).join('') + '</div>';
      h += '<div class="pr" id="price">' + priceHtml() + '</div>';
      h += btn('rs', a({ k: 'review' }), 'Review Selection') + bagHtml();
      return h;
    }
    function priceHtml() {
      if (!S.size) return '<p class="p1">Your Price</p><p class="p2">Choose a size to see the price.</p>';
      var p = shopNow(), all = !missing().length, n = chosen().length;
      var lab = all ? 'Your price' : n <= 1 && !S.depth && !S.firmness ? 'Starting price' : 'Price so far';
      if (!p) return '<p class="p1">' + (all ? 'Your price' : 'Price so far') + '</p><p class="p0 wt">The shop is updating the price…</p><p class="p2">' + esc(S.size.name || sizeText(S.size)) + ' <i>/</i> Price incl. taxes</p>';
      var off = p.save ? p.save.pct + '% off included' : p.badge || '';
      var note = all ? '' : (S.size.name || sizeText(S.size)) + (S.depth ? ', ' + S.depth.cm + ' cm' : '');
      return '<p class="p1">' + lab + '</p><p class="p0">' + esc(p.cur) + (p.old ? ' <s>' + esc(p.old) + '</s>' : '') + '</p>' + (off ? '<p class="pb">' + esc(off) + '</p>' : '') +
        '<p class="p2">' + esc(note || (S.size.name || sizeText(S.size))) + ' <i>/</i> Price incl. taxes</p>';
    }
    function bagHtml() {
      var m = missing(), sig = signature();
      if (m.length) return '<button type="button" class="bag" disabled aria-disabled="true"><b>Add To Bag</b><span>Complete your selection first</span></button>';
      if (S.bagged && S.bagged === sig) return btn('bag ok', 'data-bag="checkout"', '<b>Go To Checkout</b><span>Added to your bag</span>');
      return btn('bag ok', 'data-bag="add"', '<b>Add To Bag</b>' + (S.bagged ? '<span>Your new choice is not in the bag yet</span>' : ''));
    }

    /* ----- Welcome (BC08): the first screen. The product, two points on the photo, the core in three words (Comfort / Adaptation /
       Support) and Your Selection with the shop's own choices, all at once. A point answers here (Quick Answer); In Depth opens the
       same question in the television; Explore brings the customer back with the point still open. ----- */
    var HM = C.home;
    function hpOf(id) {
      var all = HM.points.concat(HM.core.points, [HM.link]);
      for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
      return null;
    }
    function deep(to) { return { k: 'q', t: to.t, q: to.q, tab: 'fe' }; }
    function pin(p, on) {
      return '<svg class="ld" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="' + p.x + '" y1="' + p.y + '" x2="' + p.lx + '" y2="' + p.ly + '" vector-effect="non-scaling-stroke"/></svg>' +
        '<i class="dot' + (on ? ' on' : '') + '" style="left:' + p.x + '%;top:' + p.y + '%" aria-hidden="true"></i>' +
        btn('pin' + (on ? ' on' : ''), 'data-hp="' + p.id + '" aria-pressed="' + on + '" aria-label="' + esc(p.label) + ': quick answer" style="left:' + p.lx + '%;top:' + p.ly + '%"', esc(p.label) + ' <i>' + (on ? '&minus;' : '+') + '</i>');
    }
    /* one capsule, outlined as the owner drew it (the square tile, the head and its opening) and lifted out of the photo as an excerpt */
    function extract(src) {   /* the one capsule, in two pale tones that follow its real shapes: the head (the donut with its opening) and the foundation it stands on; the capsule shows through, nothing is outlined */
      var O = 'M148 184a214 141 -5 1 0 428 0a214 141 -5 1 0 -428 0Z', Hh = 'M306 173a77 51 -4 1 0 154 0a77 51 -4 1 0 -154 0Z', B = 'M272 22L612 167L398 357L86 252Z', W = 'M263 -14L667 158L405 391L36 267Z';
      return '<svg class="xtr" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs>' +
        '<filter id="xs" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.4"/></filter>' +
        '<mask id="xv"><rect width="1200" height="800" fill="#fff"/><path d="' + W + '" fill="#000" filter="url(#xs)" stroke="#000" stroke-width="6" stroke-linejoin="round"/></mask>' +
        '<mask id="xw"><rect width="1200" height="800" fill="#000"/><path d="' + W + '" fill="#fff" filter="url(#xs)"/><path d="' + B + '" fill="#000" filter="url(#xs)" stroke="#000" stroke-width="3" stroke-linejoin="round"/></mask>' +
        '<mask id="xb"><rect width="1200" height="800" fill="#000"/><path d="' + B + '" fill="#fff" filter="url(#xs)" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><path d="' + O + '" fill="#000" filter="url(#xs)"/></mask>' +
        '<mask id="xh"><rect width="1200" height="800" fill="#000"/><path d="' + O + '" fill="#fff" filter="url(#xs)"/><path d="' + Hh + '" fill="#000" filter="url(#xs)"/></mask></defs>' +
        '<rect width="1200" height="800" fill="#fff" fill-opacity=".22" mask="url(#xv)"/>' +
        '<rect width="1200" height="800" fill="#B7D7F0" fill-opacity=".30" mask="url(#xw)" style="mix-blend-mode:multiply"/>' +
        '<rect width="1200" height="800" fill="#D3E8F7" fill-opacity=".34" mask="url(#xb)" style="mix-blend-mode:multiply"/>' +
        '<rect width="1200" height="800" fill="#AAD3F0" fill-opacity=".26" mask="url(#xh)" style="mix-blend-mode:multiply"/></svg>';
    }
    function homeCard() {
      var p = S.hp ? hpOf(S.hp) : null, t = HM.tabs[S.ht] || HM.tabs[0];
      if (p) return '<p class="hk">' + esc(p.kicker) + '</p><h2 class="hh2">' + esc(p.title) + '</h2><p class="hb">' + rich(p.body) + '</p>' +
        '<div class="hl">' + btn('hlk', a(deep(p.to)), 'Read In Depth <i>+</i>') + btn('hlk2', 'data-hp-close', 'Back To ' + esc(t.name)) + '</div>';
      return '<p class="hk">' + esc(t.kicker) + '</p><h2 class="hh2">' + esc(t.title) + '</h2><p class="hb">' + rich(t.body) + '</p>' +
        '<div class="hl">' + btn('hlk', a(t.link.to), esc(t.link.label) + ' <i>+</i>') + '</div>';
    }
    function home() {
      var p = S.hp ? hpOf(S.hp) : null, t = HM.tabs[S.ht] || HM.tabs[0], img = p && p.img;
      var h = '<header class="oh"><img class="ologo" src="' + LOGO + '" alt=""><p class="obr">Divine DunlopDreams</p>' +
        '<nav class="onav" aria-label="Experience">' + btn('on1 on', 'aria-current="page" ' + a({ k: 'home' }), 'Explore') + btn('on1', a({ k: 'gal', i: -1 }), 'Gallery') + btn('on1', a({ k: 'all' }), 'All Topics') + '</nav>' +
        '<div class="ovw" role="group" aria-label="View">' + btn('ov1 on', 'data-view="tv" aria-pressed="true"', 'Interactive View') + btn('ov1', 'data-view="std" aria-pressed="false"', 'Classic View') + '</div></header>';
      h += '<section class="hero"><div class="htx"><p class="hkk">' + esc(HM.kicker) + '</p><h1 class="ht1">' + HM.title.map(esc).join(' <br>') + '</h1><p class="htg">' + HM.tag.map(esc).join(' <br>') + '</p>' +
        btn('hlink' + (S.hp === HM.link.id ? ' on' : ''), 'data-hp="' + HM.link.id + '" aria-pressed="' + (S.hp === HM.link.id) + '"', esc(HM.link.label) + ' <i>' + (S.hp === HM.link.id ? '&minus;' : '+') + '</i>') + '</div>' +
        '<div class="hph"><img class="hpi" src="' + HM.hero.src + '" alt="' + esc(HM.hero.alt) + '" style="object-position:' + HM.hero.pos + '" draggable="false">' +
        HM.points.map(function (q) { return pin(q, S.hp === q.id); }).join('') + '</div>' +
        btn('hgo', a({ k: 'q', t: 0, q: 0, tab: 'qa' }), '<span class="hp"><b>Explore Deeper</b><i aria-hidden="true">' + IC.ch + '</i></span>') +
        '<div class="nat" role="note"><div class="l"><p class="n1">' + esc(HM.nat.head) + '</p><p class="n2">' + rich(HM.nat.no) + '</p></div><div class="r"><p>' + rich(HM.nat.eu) + '</p><p>' + rich(HM.nat.direct) + '</p><p>' + rich(HM.nat.custom) + '</p></div></div></section>';
      h += '<div class="hbar"><div class="htabs n' + HM.tabs.length + '" role="tablist" aria-label="Inside the core">' + HM.tabs.map(function (x, i) {
        var on = !p && i === S.ht; return btn('htab' + (on ? ' on' : ''), 'role="tab" aria-selected="' + on + '" data-ht="' + i + '"', esc(x.name)); }).join('') + '</div>' +
        '<div class="hmode">' + btn('hm1 on', 'aria-pressed="true" data-hp-stay', 'Quick Answer') + btn('hm1', a(deep(p ? p.to : t.depth)), 'In Depth <i>+</i>') + '</div></div>';
      h += '<section class="low"><div class="limg' + (img ? ' fit' : '') + '">' + (img ? '<img src="' + img.src + '" alt="' + esc(img.alt) + '" draggable="false">' :
        '<img src="' + HM.core.src + '" alt="' + esc(HM.core.alt) + '" draggable="false">' + extract(HM.core.src) + HM.core.points.map(function (q) { return pin(q, S.hp === q.id); }).join('')) + '</div>' +
        '<div class="card" aria-live="polite">' + homeCard() + '</div></section>';
      return h + '<aside class="sel" aria-label="Your Selection">' + selPanel() + '</aside>';
    }
    /* the choices as the shop lists them, as simple dropdowns; firmness as words to tap, with the guide one tap away */
    function optsOf(role) {
      if (role === 'size') return D.sizes.map(function (z) { return { v: z.dims.join('x'), t: sizeText(z) }; });
      if (role === 'depth') return D.depths.map(function (d) { return { v: String(d.cm), t: d.cm + ' cm' + (d.name ? ' / ' + d.name : '') }; });
      if (role === 'cover') return D.covers.filter(Boolean).map(function (c) { return { v: String(c.i), t: c.name }; });
      if (role === 'finish') return D.finishes.filter(Boolean).map(function (f) { return { v: String(f.i), t: f.name }; });
      return [];
    }
    function mixLine(b) {
      var w = function (x) { var m = /^(\S+)\s+(.*)$/.exec(x); return m ? '<b>' + esc(m[1]) + '</b> ' + esc(m[2].toLowerCase()) : esc(x); };
      return w(b.mattress) + ' <i>+</i> ' + w(b.topper);
    }
    function selPanel() {
      var nx = missing()[0], nxr = nx ? nx.role : null, h = '<h2 class="ysh">Your Selection</h2><p class="ysub">' + esc(HM.selLine) + '</p>' +
        '<div class="sim">' + btn('simb', a({ k: 'gal', i: -1 }) + ' aria-label="Open the gallery"', '<img src="' + HM.selImg.src + '" alt="' + esc(HM.selImg.alt) + '" draggable="false">') + '</div><div class="srows">';
      STEPS.forEach(function (s) {
        var lab = s.title.replace(/^Choose /, ''), next = nxr === s.role;
        if (s.kind === 'firmness' || s.kind === 'mix') {
          var B = M.firmness.bands, b = S.firmness ? bandOf(S.firmness) : null;
          h += '<div class="srow fm' + (next ? ' nx' : '') + '"><p class="sl1">' + esc(lab) + '</p>' + btn('shelp', a({ k: 'step', role: s.role }), 'Help Me Choose') +
            '<div class="sfo" role="group" aria-label="' + esc(lab) + '">' + B.map(function (x) {
              var on = S.firmness === fkey(x); return btn('sf' + (on ? ' on' : ''), 'data-pick="firmness" data-v="' + esc(fkey(x)) + '" aria-pressed="' + on + '"', esc(x.title || x.name)); }).join('') + '</div>' +
            (s.kind === 'mix' ? '<p class="smix">' + (b ? mixLine(b) : 'Choose a mix: mattress and topper together') + '</p>' : '') + '</div>';
          return;
        }
        var k = keyOf(s.role), o = optsOf(s.role);
        if (s.kind === 'cover' && C.coverTex) {   /* the fabrics as the fabrics themselves, as in the cover step */
          h += '<div class="srow cvr' + (next ? ' nx' : '') + '"><p class="sl1">' + esc(lab) + '</p><span class="yv">' + (k != null ? esc(valueText(s.role)) : '<em>Choose</em>') + '</span><div class="swr" role="group" aria-label="' + esc(lab) + '">' +
            D.covers.filter(Boolean).map(function (c) { var on = S.cover && S.cover.i === c.i, tx = C.coverTex[c.i];
              return btn('sw' + (on ? ' on' : ''), 'data-pick="cover" data-v="' + c.i + '" aria-pressed="' + on + '" aria-label="' + esc(c.name) + '" title="' + esc(c.name) + '"', (tx ? '<img src="' + tx + '" alt="" draggable="false">' : esc(c.name))); }).join('') + '</div></div>';
          return;
        }
        h += '<label class="srow' + (next ? ' nx' : '') + '"><span class="sl1">' + esc(lab) + '</span><span class="yv">' + (k != null ? esc(valueText(s.role)) : '<em>Choose</em>') + '</span><span class="spl" aria-hidden="true">+</span>' +
          '<select data-sel="' + s.role + '" aria-label="' + esc(lab) + '">' + (k == null ? '<option value="" selected disabled>Choose ' + esc(lab.toLowerCase()) + '</option>' : '') +
          o.map(function (x) { return '<option value="' + esc(x.v) + '"' + (x.v === String(k) ? ' selected' : '') + '>' + esc(x.t) + '</option>'; }).join('') + '</select></label>';
      });
      return h + '</div>' + btn('srev', a({ k: 'review' }), 'Review Your Choices <i>+</i>') + '<div class="spr" id="price">' + priceHtml() + '</div>' + bagHtml();
    }

    /* ---------- the whole screen ---------- */
    function draw() {
      if (!D.sizes.length) readOptions();
      var k = S.at.k, std = S.view === 'std', lt = $('#lt'), ct = $('#ct'), ov = $('#ov'), sv = $('#sv');
      if (k === 'q' && !qOf(S.at)) S.at = { k: 'q', t: 0, q: 0, tab: 'qa' };
      if ((k === 'gal' || k === 'big') && !C.gallery[S.at.i] && S.at.i !== -1) S.at = { k: 'gal', i: -1 };
      if (k === 'study' && !C.studies[S.at.i]) S.at = { k: 'study', i: 0 };
      if (k === 'step' && ROLES.indexOf(S.at.role) < 0) S.at = { k: 'step', role: ROLES[0] };
      if (k === 'step' && navRole(S.at.role) !== S.at.role) S.at = { k: 'step', role: navRole(S.at.role) };   /* the cover finish is part of Covers */
      if (k === 'home' && std) S.at = { k: 'q', t: 0, q: 0, tab: 'fe' };   /* the Welcome screen belongs to Experience TV */
      k = S.at.k;
      W.className = 'bc v-' + S.view + ' k-' + k;
      var hmEl = $('#hm');
      hmEl.hidden = k !== 'home';
      if (k === 'home') {
        ov.hidden = true; ov.innerHTML = ''; sv.hidden = true; lt.innerHTML = ''; ct.innerHTML = ''; $('#rt').innerHTML = ''; $('#band').innerHTML = ''; $('#hd').innerHTML = '';
        hmEl.innerHTML = home(); micro(); fit(); return;
      }
      hmEl.innerHTML = '';
      $('#hd').innerHTML = header();
      $('#band').innerHTML = std ? '' : band();
      $('#band').hidden = std;
      var stepLike = k === 'step' || k === 'review' || k === 'guide';
      sv.hidden = !(std && stepLike); sv.innerHTML = std && stepLike ? stdBar() : '';
      ov.hidden = !(k === 'study' || k === 'big');
      ov.innerHTML = k === 'study' ? study() : k === 'big' ? enlarged() : '';
      if (k === 'big') { var bl = $('.bgl'); if (bl) { var ok = function () { bl.classList.add('on'); }; if (bl.complete && bl.naturalWidth) ok(); else bl.addEventListener('load', ok); if (bl.decode) bl.decode().then(ok, function () { /* shown on load */ }); } }
      ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', k === 'study' ? 'A Closer Look' : 'Enlarged view');
      var L = '', Ce = '', head = '';
      if (k === 'q') { L = std ? stdLeft() : leftTopic(); Ce = std ? stdCentre() : centreQuestion(); }
      else if (k === 'all') { Ce = allTopics(); }
      else if (k === 'gal') Ce = gallery();
      /* a study and the enlarged view cover the whole stage; nothing is drawn under them */
      else if (stepLike) { var o = k === 'step' ? stepScreen() : k === 'review' ? reviewScreen() : guideScreen(); head = o.head; L = o.left; Ce = o.centre; }
      if (stepLike && !std) { lt.innerHTML = ''; ct.innerHTML = '<div class="sthw">' + head + '</div>' + Ce; }   /* Select & Buy: one wide card, as in Botanic */
      else { lt.innerHTML = (head ? '<div class="sthw">' + head + '</div>' : '') + L; ct.innerHTML = Ce; }
      W.classList.toggle('wide', k === 'all' || k === 'gal');
      W.classList.toggle('steps', stepLike);
      $('#rt').innerHTML = right();
      micro();
      fit();
    }
    /* ---------- the micro films: small, muted, beside the questions they belong to; the same element stays while the topic stays ---------- */
    var MVB = /^https:\/\/media\.divinedunlop\.com\//.test(window.__DDTVX_CONFIG.base || '') ? C.micro.prod : window.__DDTVX_CONFIG.base;
    var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function microFor() {
      if (S.view !== 'tv' || S.at.k !== 'q') return null;
      var r = C.micro.rules, i, x;
      for (i = 0; i < r.length; i++) { x = r[i]; if (x.t === S.at.t && (x.from == null || (S.at.q >= x.from && S.at.q <= x.to))) return x.film; }
      return null;
    }
    function micro() {
      var el = $('#mv'), key = microFor(), v;
      if (!key) { if (el._k) { v = el.querySelector('video'); if (v) v.pause(); el.innerHTML = ''; el._k = null; } el.hidden = true; return; }
      if (el._k !== key) {
        var f = C.micro.films[key];
        el.innerHTML = '<video src="' + esc(MVB + f.file) + '" data-file="' + esc(f.file) + '" muted loop playsinline preload="metadata" tabindex="-1" aria-label="' + esc(f.alt) + '"></video>' +
          btn('mvb', 'data-mv aria-label="' + (REDUCED ? 'Play' : 'Pause') + ' the short film" aria-pressed="' + (REDUCED ? 'false' : 'true') + '"', REDUCED ? IC.pl : IC.ps) + '<p>' + esc(f.cap) + '</p>';
        el._k = key; v = el.querySelector('video'); v.muted = true;
        if (!REDUCED) { var p = v.play(); if (p && p.catch) p.catch(function () { /* the browser may hold it back: the button plays it */ }); }
      }
      el.hidden = false;
    }
    function drawPrice() {   /* the shop's price changed (an offer arrived or ended): the price, each choice's price on its card and the review lines follow */
      var p = $('#price'); if (p) p.innerHTML = priceHtml();
      $$('[data-mod]').forEach(function (e) { e.innerHTML = delta(+e.getAttribute('data-mod')); });
      var m = $('#sum'); if (m) { var t = document.createElement('div'); t.innerHTML = sumHtml(); var n = t.querySelector('.sum'); if (n) m.innerHTML = n.innerHTML; }
    }

    function toast(m) { var t = $('#toast'); t.textContent = m; t.className = 'toast on'; clearTimeout(toast.t); toast.t = setTimeout(function () { t.className = 'toast'; }, 2600); }

    /* ---------- input ---------- */
    R.addEventListener('click', function (e) {
      var el = e.target.closest ? e.target.closest('button,a') : null; if (!el || !R.contains(el)) return;
      var g = el.getAttribute('data-go');
      if (g) { e.preventDefault(); var at = route(JSON.parse(g)); if (at.k === 'gal' && at.i == null) at.i = -1; go(at); return; }
      if (el.hasAttribute('data-view')) { var v = el.getAttribute('data-view'); if (v !== S.view) { S.view = v; if (S.at.k === 'home') S.at = { k: 'q', t: 0, q: 0, tab: 'fe' }; if (S.at.k === 'q') S.at.tab = v === 'std' ? 'fe' : S.at.tab; keep(); draw(); } return; }
      var hp = el.getAttribute('data-hp');
      if (hp) { S.hp = S.hp === hp ? null : hp; keep(); draw(); var f = $('[data-hp="' + hp + '"]'); if (f) f.focus({ preventScroll: true }); return; }
      if (el.hasAttribute('data-hp-close')) { S.hp = null; keep(); draw(); var f2 = $('.htab.on'); if (f2) f2.focus({ preventScroll: true }); return; }
      var ht = el.getAttribute('data-ht');
      if (ht != null) { S.ht = +ht; S.hp = null; keep(); draw(); var f3 = $('[data-ht="' + ht + '"]'); if (f3) f3.focus({ preventScroll: true }); return; }
      if (el.hasAttribute('data-hp-stay')) return;
      if (el.hasAttribute('data-mv')) { var mv = $('#mv video'); if (mv) { if (mv.paused) { mv.play(); el.setAttribute('aria-pressed', 'true'); el.setAttribute('aria-label', 'Pause the short film'); el.innerHTML = IC.ps; } else { mv.pause(); el.setAttribute('aria-pressed', 'false'); el.setAttribute('aria-label', 'Play the short film'); el.innerHTML = IC.pl; } } return; }
      if (el.hasAttribute('data-back')) { back(); return; }
      var pk = el.getAttribute('data-pick');
      if (pk) {
        var v2 = valueOf(pk, el.getAttribute('data-v'));
        if (v2 != null) { choose(pk, v2); if (S.at.k === 'home') { var f4 = $('[data-pick="' + pk + '"][data-v="' + el.getAttribute('data-v') + '"]'); if (f4) f4.focus({ preventScroll: true }); } }
        return;
      }
      var bg = el.getAttribute('data-bag');
      if (bg === 'add') { var ok = false; try { ok = H.addToBag(signature()); } catch (er) { ok = false; } toast(ok ? 'Adding to your bag…' : 'The shop is not ready yet. Please try again in a moment.'); return; }
      if (bg === 'checkout') { try { H.checkout(); } catch (er) { /* the shop's own cart link remains */ } return; }
      if (el.hasAttribute('data-advice')) { toast('Please contact us: our team will check your details with you.'); return; }
    });
    function valueOf(pk, val) {
      var i;
      if (pk === 'size') for (i = 0; i < D.sizes.length; i++) { if (D.sizes[i].dims.join('x') === val) return D.sizes[i]; }
      if (pk === 'depth') for (i = 0; i < D.depths.length; i++) { if (String(D.depths[i].cm) === val) return Object.assign({ i: i }, D.depths[i]); }
      if (pk === 'firmness') return val || null;
      if (pk === 'cover') return D.covers[+val] || null;
      if (pk === 'finish') return D.finishes && D.finishes[+val] ? Object.assign({}, D.finishes[+val]) : null;
      return null;
    }
    /* the Welcome dropdowns: the same choice as a step, the focus stays on the dropdown */
    R.addEventListener('change', function (e) {
      var t = e.target, role = t && t.getAttribute && t.getAttribute('data-sel'); if (!role) return;
      var v = valueOf(role, t.value); if (v == null) return;
      choose(role, v); var n = $('[data-sel="' + role + '"]'); if (n) n.focus({ preventScroll: true });
    });
    R.addEventListener('input', function (e) {
      var t = e.target; if (!t || (t.id !== 'kg' && t.id !== 'cm')) return;
      S[t.id] = t.value; keep();
      clearTimeout(R.__t); R.__t = setTimeout(function () {
        var pos = t.selectionStart, id = t.id;
        if (S.at.k === 'step' && S.at.role === 'firmness') {   /* the recommended option is selected for the customer, who can still choose any other */
          var sg2 = suggestion(), b2 = sg2 && !sg2.outside ? M.firmness.bands[sg2.i] : null;
          if (b2 && S.firmness !== fkey(b2)) choose('firmness', fkey(b2), { stay: true });
        }
        draw();
        var n = $('#' + id); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(pos, pos); } catch (er) { /* number inputs */ } }
      }, 350);
    });
    /* keys: on the document, so they also work before anything inside the television has the focus (a page opened on a study);
       only while the television is shown, and never while the customer types or works in the shop's own fields */
    document.addEventListener('keydown', function (e) {
      var t = e.composedPath ? e.composedPath()[0] : e.target, D0 = document;
      if (t && !(R.contains(t) || t === R.host || t === D0.body || t === D0.documentElement)) return;
      if (!R.host || !R.host.isConnected || !R.host.getClientRects().length) return;
      if (e.key === 'Escape' && (S.at.k === 'study' || S.at.k === 'big')) { e.preventDefault(); if (S.at.k === 'big') go({ k: 'gal', i: S.at.i }, { remember: false }); else back(); }
      else if (e.key === 'Escape' && S.at.k === 'gal') { e.preventDefault(); back(); }
      if ((S.at.k === 'gal' && S.at.i >= 0) && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !(t && /INPUT|TEXTAREA|SELECT/.test(t.tagName))) {
        e.preventDefault(); var n = C.gallery.length; go({ k: 'gal', i: (S.at.i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n });
      }
    });

    /* ---------- start ---------- */
    (function () {
      var q = function (k) { var m = location.search.match(new RegExp('[?&]' + k + '=([^&]+)')); return m ? decodeURIComponent(m[1]) : null; };
      if (q('ddview') === 'std' || q('mode') === 'std') S.view = 'std';
      if (q('ddat')) { try { S.at = JSON.parse(q('ddat')); } catch (e) { /* keep */ } }
    })();
    draw();
    H.attach({ S: S, D: D, draw: draw, drawPrice: drawPrice });
    return { S: S, draw: draw, go: go, C: C };
  };
