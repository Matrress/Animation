  /* BOTANIC EXPERIENCE, VERSION 3 (the owner's V3 books, 15 Dec 2026). One engine for Botanic Dual Plush and Botanic Original.
     Overview (the first screen: the model's preview film, the band, Comfort / Adaptation / Support, Your Selection) · the reading
     (two rows of topics, the questions, Quick Answer / Deep Dive) · A Closer Look · Gallery · the full film · Select & Buy · Review.
     Inherited from the Bio Comfort engine (BC06): one stage in frame units, one state object that keeps the reading place, the entry
     point of the gallery and A Closer Look, and every choice, while the customer moves between screens and the two views.
     Ecwid stays the executor: the host (below) sets the shop's own dropdowns, reads the shop's own price and presses the shop's own
     Add to Bag, only when the customer presses ours. Sizes, depths and fabrics are read from the shop's own options, never typed here;
     no price is calculated here. Reading never selects; a suggestion never selects.
     Placeholders (__X__) are filled in by v3/build-v3.mjs. */
  window.__DDTVX_TV = function (R, H) {
    'use strict';
    var CSS = __CSS__;
    var C = JSON.parse(__DATA__.split('__BASE__').join(window.__DDTVX_CONFIG.base));
    var D18 = __D18__;
    var FIN = __FIN__;   /* Revision 19.1: the Dual Plush finish drawings of Revision 18 (Two covers / One cover), as published there */   /* the Revision 18 product data, used only to hand the Classic View's own drawings the objects they know */
    var M = C.model, STEPS = M.steps, ROLES = STEPS.reduce(function (a, s) { a.push(s.role); if (s.also) a.push(s.also); return a; }, []);
    var KEY = 'ddtv-v3:' + M.key, DP = M.key === 'botanic-dual-plush';
    var BW = 1560, BH = 960;

    R.innerHTML = '<style>' + CSS + '</style><div class="v3" id="v3" style="' + Object.keys(M.palette).map(function (k) { return '--' + k + ':' + M.palette[k]; }).join(';') + '">' +
      '<div class="st" id="st" role="application" aria-roledescription="Interactive product guide" aria-label="' + esc(M.name.join(' ')) + ': interactive product guide">' +
      '<header class="hd" id="hd"></header><div class="mn" id="mn"></div><aside class="rt" id="rt" aria-label="Your Selection"></aside>' +
      '<div class="ov" id="ov" hidden></div><div class="toast" id="toast" role="status" aria-live="polite"></div></div></div>';
    var W = R.querySelector('#v3'), ST = R.querySelector('#st');
    function $(s) { return R.querySelector(s); }
    function $$(s) { return [].slice.call(R.querySelectorAll(s)); }
    function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    /* the book's emphasis: **word** is Chillax 600 */
    function rich(s) { return esc(s).replace(/\*\*([\s\S]+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<span class="pbr"></span>'); }   /* Revision 19.2: a line break in the copy is a paragraph break */
    function plain(s) { return String(s || '').replace(/\*\*/g, ''); }
    function pad(n) { return (n < 10 ? '0' : '') + n; }

    /* ---------- the stage: the 1560 x 960 frame of the book, scaled to the width the page gives it ---------- */
    /* Revision 19: a tablet held upright gets its own composition, 1166 units wide (the menu on a second row, Your Selection under the
       screen, A Closer Look stacked), so its text is about a third larger than the 1560 frame scaled down; the phone has its own file */
    var PW = 1166;
    function portrait(w) { return w < 1100 && (window.innerHeight || 0) > (window.innerWidth || 0) * 1.05; }
    function stageHeight(pt) {
      if (!pt) return BH;
      var k = S && S.at ? S.at.k : 'home';
      return k === 'study' ? 1520 : (k === 'all' || k === 'research') ? 1040 : 1346;
    }
    function fit() {
      var w = W.clientWidth || (R.host && R.host.clientWidth) || BW, pt = portrait(w), bw = pt ? PW : BW;
      W.classList.toggle('pt', pt);
      var u = Math.max(0.42, Math.min(1, w / bw));
      W.style.setProperty('--u', u.toFixed(4) + 'px');
      ST.style.width = Math.round(bw * u) + 'px'; ST.style.height = Math.round(stageHeight(pt) * u) + 'px';
      if (pt) {   /* upright: the stage ends under the lowest card of this screen */
        var top = ST.getBoundingClientRect().top, low = 0;
        [].slice.call(R.querySelectorAll('#mn > *, #rt')).forEach(function (e) { if (e.hidden) return; var b = e.getBoundingClientRect(); if (b.height) low = Math.max(low, b.bottom - top); });
        if (low) ST.style.height = Math.round(Math.max(low + 26 * u, (S.at.k === 'research' ? 1040 : 960) * u)) + 'px';
      }
    }
    if (window.ResizeObserver) { try { new ResizeObserver(fit).observe(W); } catch (e) { /* the resize event does it */ } }
    window.addEventListener('resize', fit);

    var IC = {
      ch: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5l5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      hm: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 11.4L12 4.2l8.4 7.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.2 10v9h4.1v-5.2h3.4V19h4.1v-9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      bk: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      ok: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor"/><path d="M5.6 10.4l2.9 2.9 5.9-6.1" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      pl: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4l10 6-10 6z" fill="currentColor"/></svg>',
      x: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
      cam: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6.5A1.5 1.5 0 014.5 5h2l1-1.5h5L13.5 5h2A1.5 1.5 0 0117 6.5v8A1.5 1.5 0 0115.5 16h-11A1.5 1.5 0 013 14.5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="10" cy="10.5" r="2.8" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
      tap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11.5V5.2a1.7 1.7 0 013.4 0v5.3m0-1.3a1.7 1.7 0 013.4 0v1.6m0-.6a1.7 1.7 0 013.2.8v4.2c0 3.6-2.5 6.3-6 6.3h-.6c-2.1 0-3.6-.9-4.8-2.6L4.6 15a1.6 1.6 0 012.5-2l1.9 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.4 4.6l-1.6-1M3.6 7.6H1.8M14.6 4.6l1.6-1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
    };

    /* ---------- the shop's options -> the television's data (D). The host maps both sides with the same keys. ---------- */
    var D = { sizes: [], depths: [], covers: [], finishes: [] };
    function readOptions() {
      if (!H.options) return false;
      D.sizes = H.options('size').map(function (o) {
        var m = /(\d{2,3})\s*[x×]\s*(\d{2,3})/.exec(o.text); if (!m) return null;
        var name = o.text.slice(0, m.index).replace(/[\s:–-]+$/, '').trim();
        return { dims: [+m[1], +m[2]], name: name, text: o.text, mod: o.mod };
      }).filter(Boolean);
      D.depths = H.options('depth').map(function (o) { var m = /(\d{2})\s*cm/i.exec(o.text); return m ? { cm: +m[1], text: o.text, mod: o.mod } : null; }).filter(Boolean);
      D.covers = [];
      H.options('cover').forEach(function (o) {
        var t = o.text, k = /cashmere|silver/i.test(t) ? 3 : /aloe/i.test(t) ? 2 : /wool/i.test(t) ? 1 : /cotton/i.test(t) ? 0 : -1;
        if (k >= 0) D.covers[k] = { i: k, name: C.fabrics[k], text: t, mod: o.mod };
      });
      D.finishes = [];
      if (DP) H.options('finish').forEach(function (o) {   /* the host keys it 0 = separate covers, 1 = one shared cover */
        var t = o.text, k = /under\s+one|one\s+cover|shared/i.test(t) ? 1 : /separate/i.test(t) ? 0 : -1;
        if (k >= 0) D.finishes[k] = { i: k, name: M.finishes[k].name, text: t, mod: o.mod };
      });
      D.firmMod = {};   /* the shop's modifier of each firmness, by the host's own key (Revision 18: the Power Mix +£88) */
      H.options('firmness').forEach(function (o) { if (o.key) D.firmMod[o.key] = o.mod; });
      return D.sizes.length > 0;
    }
    readOptions();

    /* ---------- state ---------- */
    var S = { view: 'tv', at: { k: 'home' }, ht: 0, ret: null, from: null, kg: '', cm: '', bagged: '' };
    ROLES.forEach(function (r) { S[r] = null; });
    try {   /* the reading place and the guide's inputs are kept for this visit (the choices themselves live in the shop's own dropdowns) */
      var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (saved && saved.at) { S.at = saved.at; S.ht = saved.ht || 0; S.kg = saved.kg || ''; S.cm = saved.cm || ''; S.ret = saved.ret || null; S.from = saved.from || null; }
    } catch (e) { /* private mode: start at the beginning */ }
    function keep() { try { sessionStorage.setItem(KEY, JSON.stringify({ at: S.at, ht: S.ht, kg: S.kg, cm: S.cm, ret: S.ret, from: S.from })); } catch (e) { /* nothing to keep */ } }

    function qOf(at) { var t = C.topics[at.t]; return t && t.qs[at.q]; }

    /* ---------- the choices ---------- */
    function stepOf(role) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].role === role || STEPS[i].also === role) return STEPS[i]; return null; }
    function keyOf(role) {
      var v = S[role]; if (v == null) return null;
      if (role === 'size') return v.dims ? v.dims.join('x') : null;
      if (role === 'depth') return String(v.cm);
      if (role === 'firmness') return String(v);
      return v.i != null ? String(v.i) : null;
    }
    function bandOf(v) { var B = M.firmness.bands; for (var i = 0; i < B.length; i++) if (B[i].key === v) return B[i]; return null; }
    function sizeText(v) { return v ? (v.name ? v.name + ' / ' : '') + v.dims[0] + ' × ' + v.dims[1] + ' cm' : ''; }
    function valueText(role) {
      var v = S[role]; if (v == null) return '';
      if (role === 'size') return sizeText(v);
      if (role === 'depth') { var d = M.depths[v.cm]; return v.cm + ' cm' + (DP && d ? ' / ' + d.short : ''); }
      if (role === 'firmness') { var b = bandOf(v); return b ? (DP ? b.title + ' / ' + b.show : b.title) : String(v); }
      return v.name || '';
    }
    /* a step's line in Your Selection and the review: the confirmed value(s), or what is still open */
    function stepValue(s) {
      if (s.also) { var a = valueText(s.role), b = valueText(s.also); return a && b ? a + ' / ' + b : a ? a + ' / choose the finish' : b ? 'Choose the fabric / ' + b : ''; }
      return valueText(s.role);
    }
    function stepDone(s) { return keyOf(s.role) != null && (!s.also || keyOf(s.also) != null); }
    function missing() { return STEPS.filter(function (s) { return !stepDone(s); }); }
    function signature() { return missing().length ? '' : ROLES.map(function (r) { return r + '=' + keyOf(r); }).join('|'); }
    function choose(role, v, opts) {
      opts = opts || {};
      S[role] = v;
      try { H.after(); } catch (e) { /* the shop catches up on its next look */ }
      draw();
      var s = stepOf(role);
      toast(opts.toast || (s.title.replace(/^Choose /, '') + ': ' + valueText(role) + (missing().length ? '' : ' / Your selection is complete')));
      if (opts.stay) return;
      /* a choice on a step leads to the next open step (or the review when all are made); the order stays free */
      if (S.at.k === 'step' && stepDone(s) && stepOf(S.at.role) === s) {
        clearTimeout(choose.t);
        choose.t = setTimeout(function () { if (S.at.k === 'step' && stepOf(S.at.role) === s) go(nextAfter(s)); }, 750);
      }
    }
    function nextAfter(s) {
      var i = STEPS.indexOf(s), open = missing();
      for (var j = 1; j <= STEPS.length; j++) { var n = STEPS[(i + j) % STEPS.length]; if (open.indexOf(n) >= 0) return { k: 'step', role: n.role }; }
      return { k: 'review' };
    }

    /* the guide: the rules already in force (Revision 18). A suggestion is shown, never chosen.
       - 'dual': by weight, under 60 kg Light Mix, under 95 kg Safe Mix, then Power Mix; limits 30–250 kg
       - 'original': DDFirmnessCore of the approved start, by weight and height; limits 30–250 kg, 120–230 cm */
    function num(v) { var n = parseFloat(String(v).replace(',', '.')); return isFinite(n) && n > 0 ? n : null; }
    function suggestion() {
      var kg = num(S.kg), cm = num(S.cm), L = (window.DDFirmnessCore && DDFirmnessCore.limits) || { weight: [30, 250], height: [120, 230] };
      if (kg == null) return null;
      kg = Math.round(kg);
      if (kg < L.weight[0] || kg > L.weight[1]) return { outside: true };
      if (M.firmness.rule === 'dual') return { i: kg < 60 ? 0 : kg < 95 ? 1 : 2 };
      if (cm == null) return null;
      cm = Math.round(cm);
      if (cm < L.height[0] || cm > L.height[1] || !window.DDFirmnessCore) return { outside: true };
      var d = DDFirmnessCore.recommend(kg, cm).display, k = { 'SOFT': 0, 'MEDIUM': 1, 'FIRM': 2, 'EXTRA FIRM': 3 }[d];
      return k == null ? { outside: true } : { i: k, specialist: k === 3 };
    }

    /* ---------- the shop's price: its own texts, nothing calculated here ---------- */
    function shopNow() { var p = null; try { p = H.shop ? H.shop(S) : null; } catch (e) { p = null; } return p && p.cur && p.cur !== '…' ? p : null; }

    /* a choice's price on its card, as in Revision 18: the shop's own modifier of that option; while the shop shows an offer (an earlier
       price struck through), the same share is taken off, as the shop does on the total. Nothing else is calculated here. */
    function moneyNum(t) { var n = parseFloat(String(t || '').replace(/[^\d.]/g, '')); return isFinite(n) ? n : 0; }
    function factor() { var p = shopNow(); if (!p || !p.old) return null; var a = moneyNum(p.old), b = moneyNum(p.cur); return a > 0 && b > 0 && b < a ? b / a : null; }
    function curSym() { var p = shopNow(), m = p && String(p.cur).match(/^[^\d]*/); return m && m[0].trim() ? m[0].trim() : '£'; }
    function money(v) { var t = Math.abs(v).toFixed(2).split('.'); return curSym() + t[0].replace(/\B(?=(\d{3})+$)/g, ',') + '.' + t[1]; }
    function delta(mod) {
      if (mod == null) return '';
      if (!mod) return '<span class="dl0">Included</span>';
      var f = factor(); return '<span class="dl1">' + (mod > 0 ? '+ ' : '− ') + money(mod * (f || 1)) + (f ? ' <small>' + Math.round((1 - f) * 100) + '% off included</small>' : '') + '</span>';
    }

    /* ---------- navigation ---------- */
    var AWAY = /^(gal|big|study|film|fit|research)$/;
    function go(at, opts) {
      opts = opts || {};
      if (at.k === 'classic') { if (H.classic) H.classic(); return; }   /* the book's Classic View page is the shop page itself */
      /* the gallery, A Closer Look, the film and Is It for Me? remember where the customer came from (the real entry, not the book's sample) */
      if (opts.remember !== false && AWAY.test(at.k) && !AWAY.test(S.at.k)) S.ret = S.at;
      if (at.k === 'home' && at.ht != null) S.ht = at.ht;
      /* Revision 19.9 (owner, 19 Dec), Botanic Dual Plush: one press on Watch the Full Film opens the film already playing from YouTube (the press itself is the touch that lets it play with sound) */
      if (DP && at.k === 'film' && at.play == null) at = { k: 'film', play: 1 };
      S.at = at; keep(); draw();
      if (opts.focus !== false) { var h = $('#mn h1, #ov h1'); if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) { /* older browser */ } } }
    }
    function back() { var r = S.ret; S.ret = null; go(r || { k: 'home' }, { remember: false }); }
    function firstOpenStep() { var m = missing(); return m.length ? { k: 'step', role: m[0].role } : { k: 'review' }; }

    /* ---------- drawing helpers ---------- */
    function btn(cls, attrs, html) { return '<button type="button" class="' + cls + '" ' + attrs + '>' + html + '</button>'; }
    function a(at) { return "data-go='" + esc(JSON.stringify(at)) + "'"; }
    function u(n) { return 'calc(var(--u)*' + n + ')'; }
    function link(b, cls, extra) { return b && b.to ? btn(cls, a(b.to), esc(b.text) + (extra || '')) : ''; }

    function header() {
      var k = S.at.k, nav = [['Explore', { k: 'home' }, k === 'home'], ['Gallery', { k: 'gal', i: -1 }, k === 'gal' || k === 'big'], ['All Topics', { k: 'all', p: 0 }, k === 'all' || k === 'q' || k === 'study' || k === 'fit' || k === 'research'],
        ['Select & Buy', firstOpenStep(), k === 'step' || k === 'review']];
      /* Revision 19.8 (owner, 17 Dec): the Home icon leads to the start, so it stands on every screen but the start itself */
      var hi = DP && k !== 'home';
      return (hi ? btn('hmb', a({ k: 'home' }) + ' aria-label="Home: back to the start of the Interactive View" title="Home"', IC.hm) : '') + btn('sig' + (hi ? ' hh' : ''), a({ k: 'home' }) + ' aria-label="' + esc(M.name.join(' ')) + ': back to the Overview"', '<span class="n1">' + esc(M.name[0]) + ' <em>' + esc(M.name[1]) + '</em></span><span class="n2">' + esc(M.sub) + '</span>') +
        '<nav class="nav" aria-label="Experience">' + nav.map(function (n) { return btn('nv' + (n[2] ? ' on' : ''), a(n[1]) + (n[2] ? ' aria-current="page"' : ''), esc(n[0])); }).join('') + '</nav>' +
        '<div class="vw" role="group" aria-label="View">' + btn('vt on', 'aria-pressed="true"', 'Interactive View') + btn('vt', 'data-classic aria-pressed="false"', 'Classic View') + '</div>';
    }

    /* a figure of the book: its picture (rendered without its words) with the words as live text, its markers and links */
    function figure(f, alt, cls, opts) {
      if (!f) return '';
      opts = opts || {};
      var clip = f.clip ? C.clips[f.clip] : null;
      if (clip) return filmBox(f.clip, cls, 'width:' + u(f.w) + ';height:' + u(f.h));   /* Revision 19.3: the film is the figure, playing in its place */
      var gi = opts.nogal ? -1 : galleryOf(f.src);   /* Revision 19.6: a picture that is also a gallery photo opens the gallery at it */
      var h = '<div class="fig ' + (cls || '') + '"' + (gi >= 0 ? ' data-gi="' + gi + '"' : '') + ' style="width:' + u(f.w) + ';height:' + u(f.h) + '">';
      h += '<img src="' + f.src + '" alt="' + esc(alt || '') + '" draggable="false"' + (opts.lazy ? ' loading="lazy"' : '') + '>';
      (f.labels || []).forEach(function (l, i) {
        var mk = /^0\d$/.test(plain(l.text));
        if (mk) h += btn('mk', 'data-mk="' + plain(l.text) + '" aria-label="Point ' + plain(l.text) + '" style="left:' + u(l.x - 13) + ';top:' + u(l.y - 8) + '"', esc(plain(l.text)));
        else h += '<span class="lb' + (l.light ? ' w' : '') + '"' + (/^0\d\s/.test(plain(l.text)) ? ' data-lg="' + plain(l.text).slice(0, 2) + '"' : '') + ' style="left:' + u(l.x) + ';top:' + u(l.y) + ';font-size:' + u(l.size) + '">' + rich(l.text) + '</span>';
      });
      (f.links || []).forEach(function (l) { if (l.to) h += '<button type="button" class="hot" ' + a(l.to) + ' aria-label="Open" style="left:' + u(l.x) + ';top:' + u(l.y) + ';width:' + u(l.w) + ';height:' + u(l.h) + '"></button>'; });
      if (gi >= 0 && !(f.links || []).length) h += btn('gz', a({ k: 'gal', i: gi }) + ' aria-label="Open this picture in the Gallery"', IC.cam + 'Gallery');
      return h + '</div>';
    }
    function galleryOf(src) { for (var i = 0; i < C.gallery.length; i++) { if (C.gallery[i].img === src || C.gallery[i].thumb === src) return i; } return -1; }
    /* Revision 19.3 (owner): a topic's film is shown, playing, where its picture was: no Play Clip button, no loading. The box holds the film's first frame
       (a poster of a few KB) until the player, warmed in the background, is in it; one transparent control over it pauses and resumes (and plays it
       where the browser holds back an autoplay), so the film can always be stopped */
    function filmBox(id, cls, st) {
      var c = C.clips[id];
      return '<div class="fig clip ' + (cls || '') + (c.fit === 'contain' ? ' ct' : '') + '" data-clip="' + esc(id) + '" style="' + st + '"><img class="fp" src="' + c.poster + '" alt="" draggable="false">' +
        '<span class="fcap">' + esc(c.cap) + '</span>' + btn('cpl', 'data-cliptoggle aria-label="Pause or play the short film: ' + esc(c.cap) + '"', '<i>' + IC.pl + '</i>') + '</div>';
    }

    /* ---------- the preview film (V1 / V0): one active player, muted, in place, while it is visible ---------- */
    var PV = { state: 'idle', user: false };   /* idle | playing | paused | ended | error | poster */
    var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var SAVE = !!(navigator.connection && navigator.connection.saveData);
    function preview(box) {   /* box: the place in frame units; the same player for the Overview and Discover */
      var st = PV.state === 'idle' && (REDUCED || SAVE) ? 'poster' : PV.state;
      var lab = st === 'playing' ? 'Pause Preview' : st === 'paused' ? 'Resume Preview' : st === 'ended' ? 'Replay Preview' : st === 'error' ? 'Try Again' : 'Play Preview';
      return '<div class="pv" style="width:' + u(box.w) + ';height:' + u(box.h) + '"><video id="pvv" muted playsinline' + (DP ? ' loop' : '') + ' preload="' + (REDUCED || SAVE ? 'none' : 'auto') + '"' + (REDUCED || SAVE || st === 'error' ? '' : ' src="' + C.film.preview + '"') + ' poster="' + C.film.poster + '" aria-label="' + esc(M.name.join(' ')) + ': a short preview without sound"></video>' +
        (st === 'error' ? '<p class="pve">The preview could not load. The picture and the text stay here.</p>' : '') + '</div>' +
        '<div class="pvb" style="width:' + u(box.w) + '">' + btn('pvc', 'data-pv aria-pressed="' + (st === 'playing') + '"', esc(lab)) + '<span>' + pad(C.film.secs) + ' sec <i>/</i> Sound Off</span></div>';
    }
    var IO = null;
    function wirePreview() {
      var v = $('#pvv'); if (!v) { if (IO) { IO.disconnect(); IO = null; } return; }
      v.addEventListener('playing', function () { setPV('playing'); });
      v.addEventListener('pause', function () { if (!v.ended && v.isConnected && PV.state === 'playing') setPV('paused'); });   /* a player taken off the screen by a move keeps its state */
      v.addEventListener('ended', function () { setPV('ended'); });
      if (DP) v.loop = true;   /* Revision 19.7 (owner, 17 Dec): on Dual Plush the preview film plays on in a loop, not once */
      v.addEventListener('error', function () { setPV('error'); }, true);
      if (PV.state === 'playing' || (PV.state === 'paused' && PV.t)) { v.src = C.film.preview; try { v.currentTime = PV.t || 0; } catch (e) { /* from the start */ } if (PV.state === 'playing') safePlay(v); }
      if (IO) IO.disconnect();
      if (!window.IntersectionObserver) return;
      IO = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && e.intersectionRatio > 0.5) {
            /* muted start in place, when visible; never after the customer paused it, never with reduced motion or data saving */
            /* back in view after the page paused it (not the customer): it carries on from where it stopped */
            if (((PV.state === 'idle' && !PV.user) || (PV.state === 'paused' && PV.auto)) && !REDUCED && !SAVE) uiReady(function () {
              if (!v.isConnected || !((PV.state === 'idle' && !PV.user) || (PV.state === 'paused' && PV.auto))) return;
              if (!v.getAttribute('src')) v.src = C.film.preview; PV.auto = false; safePlay(v);
            });
          } else if (PV.state === 'playing') { try { v.pause(); } catch (er) { /* stopped */ } setPV('paused'); PV.auto = true; }
        });
      }, { threshold: [0, 0.5, 1] });
      IO.observe(v);
    }
    /* Revision 19: the pictures of the first screen come first; the preview film starts after them (at most 2.5 s later) */
    function uiReady(cb) {
      var imgs = $$('#mn img, #rt img').filter(function (i) { return !i.complete; }), n = imgs.length, done = false;
      function go() { if (!done) { done = true; cb(); } }
      if (!n) return go();
      imgs.forEach(function (i) { var f = function () { if (--n <= 0) go(); }; i.addEventListener('load', f, { once: true }); i.addEventListener('error', f, { once: true }); });
      setTimeout(go, 500);   /* Revision 19.3: the preview film is not held back for long: it is on screen almost at once */
    }
    function safePlay(v) {
      v.muted = true;
      var p; try { p = v.play(); } catch (e) { p = null; }
      if (p && p.catch) p.catch(function () { if (PV.state !== 'playing' && PV.state !== 'error' && !v.error) setPV('poster'); });   /* the browser held back the start: the poster and Play Preview (a film that could not load keeps Try Again) */
    }
    function setPV(s) {
      PV.state = s; var v = $('#pvv'); if (v) PV.t = v.currentTime || 0;
      var b = $('[data-pv]'); if (!b) return;
      b.textContent = s === 'playing' ? 'Pause Preview' : s === 'paused' ? 'Resume Preview' : s === 'ended' ? 'Replay Preview' : s === 'error' ? 'Try Again' : 'Play Preview';
      b.setAttribute('aria-pressed', String(s === 'playing'));
      var box = b.closest('.pvw'); if (box) box.classList.toggle('err', s === 'error');
      var pvb = v && v.parentNode, msg = pvb && pvb.querySelector('.pve');   /* the note under a film that could not load, in place */
      if (s === 'error' && pvb && !msg) { msg = document.createElement('p'); msg.className = 'pve'; msg.textContent = 'The preview could not load. The picture and the text stay here.'; pvb.appendChild(msg); }
      if (s !== 'error' && msg) msg.remove();
    }
    function pvButton() {
      var v = $('#pvv'); if (!v) return;
      PV.user = true; PV.auto = false;
      if (PV.state === 'playing') { v.pause(); setPV('paused'); return; }
      if (PV.state === 'ended') { try { v.currentTime = 0; } catch (e) { /* reload */ } }
      if (PV.state === 'error') { v.removeAttribute('src'); v.load(); }
      if (!v.getAttribute('src')) v.src = C.film.preview;
      safePlay(v);
    }
    /* ---------- the topic films (Revision 19.3): muted, looping, in place, from the first moment ---------- */
    var CV = {}, FIO = null, WARM = false;
    function filmPlayer(id) {   /* one warm player per film, kept for the whole visit: a screen that shows it again gets it already loaded */
      var c = C.clips[id], v = CV[id];
      if (v && v.error) { delete CV[id]; v = null; }   /* a player that failed is not kept: the next screen asks the network again */
      if (v && v.isConnected) v = null;   /* already on this screen (the same film twice): a second player, not kept */
      if (!v) {
        v = document.createElement('video'); v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('loop', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', ''); v.setAttribute('aria-label', c.alt);
        v.preload = REDUCED || SAVE ? 'none' : 'auto'; v.poster = c.poster; v.src = c.file;
        if (c.t0) v.addEventListener('loadedmetadata', function () { try { if (!v.__go && v.currentTime < c.t0) v.currentTime = c.t0; } catch (e) { /* from the start */ } }, { once: true });
        v.addEventListener('playing', function () { v.__go = true; if (v.__fig) v.__fig.classList.remove('hold', 'err'); });
        v.addEventListener('error', function () { if (v.__fig) v.__fig.classList.add('hold', 'err'); }, true);
        if (!CV[id]) CV[id] = v;
      }
      return v;
    }
    function filmPlay(v) {
      v.muted = true;
      var p; try { p = v.play(); } catch (e) { p = null; }
      if (p && p.catch) p.catch(function (e) { if (e && e.name !== 'AbortError' && v.__fig) v.__fig.classList.add('hold'); });   /* the browser held the start back: the play sign, one touch */
    }
    function mountFilms() {
      var figs = $$('.fig.clip[data-clip]');
      if (FIO) { FIO.disconnect(); FIO = null; }
      figs.forEach(function (fig) {
        var id = fig.getAttribute('data-clip'); if (!C.clips[id] || fig.querySelector('video')) return;
        var v = filmPlayer(id); v.__fig = fig; v.__user = false; fig.insertBefore(v, fig.querySelector('.fcap'));
        if (REDUCED || SAVE) { fig.classList.add('hold'); return; }   /* reduced motion or data saving: the first frame, and one touch to play */
        fig.classList.remove('hold', 'err'); filmPlay(v);
      });
      if (!figs.length || !window.IntersectionObserver) return;
      FIO = new IntersectionObserver(function (es) {   /* a film out of sight rests (battery); back in sight it carries on, unless the customer stopped it */
        es.forEach(function (e) {
          var v = e.target.querySelector('video'); if (!v) return;
          if (e.isIntersecting) { if (!v.__user && !REDUCED && !SAVE && v.paused) filmPlay(v); } else if (!v.paused) { try { v.pause(); } catch (er) { /* stopped */ } }
        });
      }, { threshold: [0, 0.25] });
      figs.forEach(function (fig) { FIO.observe(fig); });
    }
    function toggleFilm(fig) {
      var v = fig && fig.querySelector('video'); if (!v) return;
      if (v.paused || v.error) { v.__user = false; fig.classList.remove('hold', 'err'); if (v.error) v.load(); filmPlay(v); }
      else { v.__user = true; try { v.pause(); } catch (e) { /* stopped */ } fig.classList.add('hold'); }
    }
    /* warm-up: after the first screen is on, the posters and then each film are fetched in the background, one at a time, so a screen's film starts at once */
    function warmFilms() {
      if (WARM || REDUCED || SAVE) return; WARM = true;
      var net = navigator.connection && navigator.connection.effectiveType; if (net && /(^|-)2g$/.test(net)) return;
      var ids = Object.keys(C.clips).sort(function (x, y) { return C.clips[x].id < C.clips[y].id ? -1 : 1; });
      ids.forEach(function (id) { var im = new Image(); im.src = C.clips[id].poster; });
      var i = 0;
      function next() {
        if (i >= ids.length) return;
        var id = ids[i++], v = filmPlayer(id);
        var go = function () { setTimeout(next, 120); }, to = setTimeout(go, 6000);
        v.addEventListener('canplaythrough', function () { clearTimeout(to); go(); }, { once: true });
        v.addEventListener('error', function () { clearTimeout(to); go(); }, { once: true });
        try { v.load(); } catch (e) { go(); }
      }
      next();
    }

    /* ----- the right column: Your Selection, on every screen but All Topics and A Closer Look ----- */
    function right() {
      var onStep = S.at.k === 'step' ? stepOf(S.at.role) : null, n = STEPS.length - missing().length, light = S.at.k === 'q';
      var h = '<div class="ysh' + (light ? ' lt' : '') + '"><h2>Your Selection</h2>' + (light ? '' : '<p>' + (n ? n + ' of ' + STEPS.length + ' Chosen' : 'Start with Any Step') + '</p>') + '</div>';
      h += btn('yph' + (C.selCut ? ' cut' : ''), a({ k: 'gal', i: -1 }) + ' aria-label="View the gallery, ' + C.gallery.length + ' photos"', '<img src="' + C.selPhoto + '" alt="" draggable="false" fetchpriority="high">') +
        (light ? '' : btn('ygl', a({ k: 'gal', i: -1 }), 'View Gallery <i>/</i> ' + C.gallery.length + ' Photos'));
      h += '<ol class="ys">';
      STEPS.forEach(function (s, i) {
        var has = stepDone(s), val = stepValue(s), cur = onStep === s;
        h += '<li>' + btn('yr' + (cur ? ' cur' : '') + (has ? ' done' : ''), a({ k: 'step', role: s.role }) + (cur ? ' aria-current="step"' : ''),
          '<span class="nu">' + pad(i + 1) + '</span><span class="tx"><b>' + esc(s.title) + '</b>' + (light && !val ? '' : '<span>' + esc(val || s.hint) + '</span>') + '</span>' + (has ? '<em>Edit</em>' : IC.ch)) + '</li>';
      });
      h += '</ol><div class="yp" id="price">' + priceHtml(light) + '</div>';
      h += btn('yrv', a({ k: 'review' }), 'Review Selection') + bagHtml();
      return h;
    }
    function priceHtml(light) {
      var p = shopNow();
      if (!S.size) return (light ? '' : '<p class="p1">Your Price</p>') + '<p class="p2">Choose a size to see the price.</p>';
      var all = !missing().length;
      if (!p) return '<p class="p1">' + (all ? 'Your Price' : 'Price So Far') + '</p><p class="p2">The shop is updating the price…</p>';
      return '<p class="p1">' + (all ? 'Your Price' : 'Price So Far') + '</p><p class="p0">' + esc(p.cur) + (p.old ? ' <s>' + esc(p.old) + '</s>' : '') + '</p>' +
        (p.old ? '<p class="pb">' + esc(p.save ? p.save.pct + '% off, applied by the shop' : p.badge || 'Offer applied by the shop') + '</p>' : '') +
        '<p class="p2">' + (all ? 'Incl. taxes. The bag shows the final price.' : 'Incl. taxes. Complete every step for your price.') + '</p>';
    }
    function bagHtml() {
      var m = missing(), sig = signature();
      if (m.length) return '<button type="button" class="bag" disabled aria-disabled="true" title="Still to choose: ' + esc(m.map(function (s) { return s.title.replace(/^Choose /, ''); }).join(', ')) + '">Add to Bag</button>';
      if (S.bagged && S.bagged === sig) return btn('bag ok', 'data-bag="checkout"', 'Go to Checkout');
      return btn('bag ok', 'data-bag="add"', 'Add to Bag');
    }

    /* Revision 19.11 (owner, 25 Dec), Botanic Dual Plush: a Look Inside button on the opening film, as on the other models; it opens the module that already exists (A Closer Look, How Is Dual Plush Built?) */
    function lookInside() {
      if (!DP) return '';
      var i; for (i = 0; i < C.studies.length; i++) { if (C.studies[i].layers) return btn('pvl', a({ k: 'study', i: i }), 'Look Inside'); }
      return '';
    }
    /* ----- Overview: the first screen ----- */
    function home() {
      var O = C.home, t = O.tabs[S.ht] || O.tabs[0];
      var h = '<section class="ovm"><div class="ovt' + (plain(O.text).length > 160 ? ' tight' : '') + '" style="width:' + u(O.video.x - 26 - 56) + '"><p class="kk' + (O.kicker.length > 40 ? ' kl' : '') + '">' + esc(O.kicker) + '</p><h1 class="ott">' + O.title.map(function (l) {
        return '<span style="font-size:' + u(l.size) + ';font-weight:' + (l.bold ? 600 : 400) + '">' + esc(l.t) + '</span>'; }).join('') + '</h1>' +
        '<p class="otx' + (plain(O.text).length > 160 ? ' l1' : '') + '">' + rich(O.text) + '</p><div class="oac">' + btn('fb dk', 'data-film', IC.pl + 'Watch the Full Film') + btn('fb ed', a(O.deeper), 'Explore Deeper<span class="ec">' + IC.ch + '</span>') + '</div>' +
        btn('olk', a({ k: 'fit' }), esc(O.fitLabel) + ' ' + IC.ch) + '</div>' +
        '<div class="pvw" style="left:' + u(O.video.x - 26) + ';top:' + u(O.video.y - 104) + '">' + preview(O.video) + lookInside() + '</div></section>';
      h += '<nav class="oband" aria-label="About ' + esc(M.name.join(' ')) + '">' + O.band.map(function (b, i) {
        return i === 0 ? btn('ob o0', a(b.to), '<img src="' + O.bandPhoto + '" alt="" draggable="false"><span><b>' + esc(b.text) + '</b><small>' + esc(b.sub) + ' ' + IC.ch + '</small></span>') : btn('ob', a(b.to), '<b>' + esc(b.text) + '</b>');
      }).join('') + '</nav>';
      h += '<section class="olow"><div class="otabs" role="tablist" aria-label="Comfort, Adaptation and Support">' + O.tabs.map(function (x, i) {
        var on = i === S.ht; return btn('otab' + (on ? ' on' : ''), 'role="tab" aria-selected="' + on + '" data-ht="' + i + '"', esc(x.name)); }).join('') + '</div>' +
        '<div class="omode">' + btn('om on', 'aria-pressed="true"', 'Quick Answer') + btn('om', a(t.depth), 'In Depth') + '</div>' +
        '<div class="olim">' + (t.clip && C.clips[t.clip] ? filmBox(t.clip, 'oim', '') : btn('oim', a(t.imgTo), '<img src="' + t.img.src + '" alt="' + esc(t.img.alt) + '" draggable="false" fetchpriority="high">')) + btn('olk2', a(t.imgTo), esc(t.imgLabel) + ' ' + IC.ch) + '</div>' +
        '<div class="ocard' + (plain(t.body).length > 300 ? ' l2' : plain(t.body).length > 210 ? ' l1' : '') + '" role="tabpanel" aria-live="polite"><h2>' + esc(t.title) + '</h2><p>' + rich(t.body) + '</p>' + btn('olk3', a(t.explore.to), esc(t.explore.text) + ' ' + IC.ch) + '</div></section>';
      return h;
    }

    /* ----- the reading: two rows of topics, the questions of the topic, Quick Answer / Deep Dive ----- */
    function band() {
      var cur = S.at.k === 'q' ? C.topics[S.at.t].bandAs : -1, X = C.bandExtra || [], cells = [];
      C.band.forEach(function (ti) {
        var t = C.topics[ti], on = ti === cur;
        cells.push(btn('tb' + (on ? ' on' : ''), a({ k: 'q', t: ti, q: 0, tab: 'qa' }) + (on ? ' aria-current="true"' : ''), esc(t.title)));
        X.forEach(function (x) { if (x.after === ti) cells.push(btn('tb ex', a(x.to), esc(x.text))); });   /* a section that opens its own screen (Dual Plush Concept) */
      });
      cells.push(btn('tb gv', a({ k: 'gal', i: -1 }), 'View Gallery'));
      return '<nav class="band' + (cells.length > 12 ? ' b7' : '') + '" aria-label="Topics">' + cells.join('') + '</nav>';
    }
    /* Revision 19.10 (owner, 20 Dec), Botanic Dual Plush: a topic's picture or film (not wide: up to 1.55 to 1) is drawn as large as its place allows, with the text beside it instead of
       under it. scaleFig scales a figure whole (size, words, markers, hot spots) so nothing on it moves against the picture. */
    function scaleFig(f, bw, bh) {
      var k = Math.min(bw / f.w, bh / f.h, 1.7), r = function (n) { return Math.round(n * k * 10) / 10; }, o = {}, i;
      for (i in f) { if (Object.prototype.hasOwnProperty.call(f, i)) o[i] = f[i]; }
      o.w = r(f.w); o.h = r(f.h);
      if (f.labels) o.labels = f.labels.map(function (l) { var c = {}, j; for (j in l) { if (Object.prototype.hasOwnProperty.call(l, j)) c[j] = l[j]; } c.x = r(l.x); c.y = r(l.y); if (l.size != null) c.size = r(l.size); return c; });
      if (f.links) o.links = f.links.map(function (l) { var c = {}, j; for (j in l) { if (Object.prototype.hasOwnProperty.call(l, j)) c[j] = l[j]; } c.x = r(l.x); c.y = r(l.y); c.w = r(l.w); c.h = r(l.h); return c; });
      return o;
    }
    function reading() {
      var t = C.topics[S.at.t], q = qOf(S.at), dd = S.at.tab === 'dd', p = Math.min(S.at.p || 0, q.dd.length - 1);
      var h = band() + '<div class="lc"><h2 class="lh">' + esc(t.title) + '</h2>' + (S.at.t === 0 && !DP ? btn('lk cmo', a({ k: 'step', role: 'size' }), 'Custom Made to Order ' + IC.ch) : '') + '<ul class="ql' + (t.qs.length > 7 ? ' dn' : '') + '">';
      t.qs.forEach(function (x, i) { var on = i === S.at.q; h += '<li>' + btn('qb' + (on ? ' on' : ''), a({ k: 'q', t: S.at.t, q: i, tab: 'qa' }) + (on ? ' aria-current="true"' : ''), '<span>' + esc(x.label) + '</span>' + IC.ch) + '</li>'; });
      h += '</ul>' + btn('fb sm all', a({ k: 'all', p: C.topics[S.at.t].page || 0 }), 'All Topics') + '</div>';
      var fig = dd && q.dd[p].fig ? q.dd[p].fig : q.fig;
      var side = DP && !(q.lay && !dd) && fig && fig.w / fig.h <= 1.55;   /* Revision 19.10: the picture or film large on the left, the text beside it */
      if (side) fig = scaleFig(fig, 400, fig.preview ? 292 : 322);
      h += '<div class="cc' + (side ? ' sd' : '') + '"><div class="tabs" role="tablist" aria-label="Answer">' + btn('tab' + (!dd ? ' on' : ''), 'role="tab" aria-selected="' + !dd + '" ' + a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'qa' }), 'Quick Answer') +
        btn('tab' + (dd ? ' on' : ''), 'role="tab" aria-selected="' + dd + '" ' + a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: 0 }) + (q.dd.length ? '' : ' disabled'), 'Deep Dive') + '</div>';
      h += '<h1 class="qt">' + esc(q.title) + '</h1>';
      h += '<div class="qf' + (q.lay && !dd ? ' lq' : '') + '">' + (q.lay && !dd ? layerCompact() : fig && fig.preview ? '<div class="pvw in">' + preview({ w: fig.w, h: fig.h }) + '</div>' : figure(fig, q.figAlt, 'qa')) + '</div>';
      h += '<div class="row' + (q.row.length === 1 ? ' one' : '') + '">' + q.row.map(function (b, i) {
        if (b.film) return btn('fb dk', 'data-film', IC.pl + esc(b.text));
        return b.to ? btn('fb' + (q.row.length === 1 ? ' wide' : ''), a(b.to), esc(b.text) + ' ' + IC.ch) : '';
      }).join('') + '</div>';
      if (!dd) {
        h += (side ? '<div class="sc">' : '') + '<p class="lead">' + rich(q.lead) + '</p>' + (side ? '</div>' : '');
        h += '<div class="ft">' + (q.dd.length ? btn('fb dk', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: 0 }), 'Read the Full Answer ' + IC.ch) : '<span></span>') + btn('fb', a({ k: 'fit' }), 'Is It for Me?') + '</div>';
      } else {
        var part = q.dd[p];
        h += (side ? '<div class="sc">' : '') + '<div class="part"><h2>' + esc(part.h) + '</h2><p class="pn">' + (p + 1) + ' / ' + q.dd.length + '</p></div><p class="body' + (/\n/.test(part.b) ? ' two' : '') + '">' + rich(part.b) + '</p>' + (side ? '</div>' : '');
        h += '<div class="ft">' + (p > 0 ? btn('fb', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: p - 1 }), 'Previous') : btn('fb', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'qa' }), 'Quick Answer')) +
          (p + 1 < q.dd.length ? btn('fb dk', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: p + 1 }), 'Next <i>/</i> ' + esc(q.dd[p + 1].h)) : btn('fb dk', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'qa' }), 'Back to ' + esc(q.label))) + '</div>';
      }
      return h + '</div>';
    }

    /* ----- All Topics: two pages, as the book's index ----- */
    function allTopics() {
      var p = S.at.p || 0, P = C.index[p];
      var h = '<div class="ah"><h1>All Topics <i>/</i> ' + (p + 1) + ' of ' + C.index.length + '</h1>' + btn('fb', a({ k: 'study', i: 0 }), 'A Closer Look') + btn('fb', a({ k: 'fit' }), 'Is It for Me?') +
        btn('fb', a({ k: 'all', p: (p + 1) % C.index.length }), p ? 'Previous Topics' : 'More Topics') + '</div><div class="cols">';
      P.forEach(function (row) {
        h += '<div class="arow">';
        row.forEach(function (ti) {
          var t = C.topics[ti];
          h += '<section class="tg"><h2>' + esc(t.title) + '</h2><ol>' + t.qs.map(function (q, qi) { return '<li>' + btn('ab', a({ k: 'q', t: ti, q: qi, tab: 'qa' }), '<span>' + esc(q.label) + '</span>' + IC.ch) + '</li>'; }).join('') + '</ol></section>';
        });
        h += '</div>';
      });
      return h + '</div>';
    }

    /* ----- Gallery: the grid, one photo, the enlarged photo ----- */
    function backLabel() { return S.ret ? 'Back to My Topic' : 'Back to Overview'; }
    function gallery() {
      var i = S.at.i, G = C.gallery, h;
      if (i < 0) {
        h = '<div class="gh"><h1>Gallery</h1>' + btn('fb', 'data-back', esc(backLabel())) + '</div><ul class="gg' + (G.length > 12 ? ' dg' : '') + '">';
        G.forEach(function (g, k) { h += '<li>' + btn('gt', a({ k: 'gal', i: k }), '<span class="im"><img src="' + g.thumb + '" alt="" loading="lazy" draggable="false"></span><span class="cp">' + esc(g.caption) + '</span>') + '</li>'; });
        return h + '</ul>';
      }
      var g = G[i], P = (i + G.length - 1) % G.length, N = (i + 1) % G.length;
      /* Revision 19.6: a side arrow each side of the photo, a strip of all the photos under it (the one shown is marked) and a way back to the selection */
      h = '<div class="gh"><h1>' + esc(g.title) + '</h1>' + btn('fb', 'data-back', esc(backLabel())) + btn('fb', a({ k: 'gal', i: -1 }), 'All Photos') + '</div>';
      h += btn('gx pr', a({ k: 'gal', i: P }) + ' aria-label="Previous photo: ' + esc(G[P].title) + '"', IC.bk + '<span>Prev</span>');
      h += btn('gm', a({ k: 'big', i: i }) + ' aria-label="Enlarge Photo: ' + esc(g.title) + '"', '<img src="' + g.img + '" alt="' + esc(g.alt) + '" draggable="false">');
      h += btn('gx nx', a({ k: 'gal', i: N }) + ' aria-label="Next photo: ' + esc(G[N].title) + '"', '<span>Next</span>' + IC.ch);
      h += '<ul class="gs" aria-label="All photos">' + G.map(function (x, k) {
        return '<li>' + btn('gsb' + (k === i ? ' on' : ''), a({ k: 'gal', i: k }) + ' aria-label="' + esc(x.title) + '"' + (k === i ? ' aria-current="true"' : ''), '<img src="' + x.thumb + '" alt="" loading="lazy" draggable="false">') + '</li>'; }).join('') + '</ul>';
      h += '<div class="gn"><p>' + (i + 1) + ' / ' + G.length + '</p>' + btn('fb', a({ k: 'big', i: i }), 'Enlarge Photo') +
        (g.about ? btn('fb', a(g.about), 'Read About It') : '') + btn('fb dk', a(firstOpenStep()), 'Continue Your Selection ' + IC.ch) + '</div>';
      return h;
    }
    function enlarged() {
      var g = C.gallery[S.at.i];
      return '<div class="bgh"><h1>' + esc(g.title) + '</h1>' + btn('fb', a({ k: 'gal', i: S.at.i }), 'All Photos') + btn('xc', 'data-close aria-label="Close the enlarged photo"', IC.x) + '</div>' +
        '<div class="bgi"><img src="' + g.img + '" alt="' + esc(g.alt) + '" draggable="false"></div>';
    }

    /* ----- A Closer Look 08, the exploded view (Revision 19.5): the picture has no words in it; the numbers, the two group names, the six layer bands and the
       five chips are live text. A number, a band and its point in the list light together (hover, focus, touch); the 888 x 642 card is laid out in frame units */
    function layerBoard(s) {
      var L = s.layers, f = s.fig, PX = 120, PY = 12, PW = 744, K = PW / f.w, PH = f.h * K;   /* the picture sits right of a 120-unit gutter that holds the bracket, the group names and the numbers */
      var h = '<div class="lyb" style="width:' + u(888) + ';height:' + u(642) + '"><img class="lyp" src="' + f.src + '" alt="' + esc(s.alt) + '" draggable="false" style="left:' + u(PX) + ';top:' + u(PY) + ';width:' + u(PW) + ';height:' + u(PH) + '">';
      var seen = {};
      L.bands.forEach(function (b) {   /* every band of a selection is a button of that selection: a touch or a click on either lights both */
        var y0 = PY + b.y0 * K, y1 = PY + b.y1 * K;
        h += '<button type="button" class="bd" data-mk="' + b.num + '" tabindex="-1" aria-hidden="true" style="left:' + u(PX + 10) + ';top:' + u(y0) + ';width:' + u(PW - 20) + ';height:' + u(y1 - y0) + '"></button>';
      });
      L.groups.forEach(function (g) {
        var y0 = PY + g.y0 * K + 4, y1 = PY + g.y1 * K - 4;
        h += '<div class="gb" style="top:' + u(y0) + ';height:' + u(y1 - y0) + '"></div><p class="gl" style="top:' + u(y0) + ';height:' + u(y1 - y0) + '">' + esc(g.label) + '</p>';
      });
      L.bands.forEach(function (b) {
        var mid = PY + (b.y0 + b.y1) / 2 * K, first = !seen[b.num], it = nameOf(s, b.num); seen[b.num] = 1;
        h += '<i class="ld" style="top:' + u(mid) + ';left:' + u(88) + ';width:' + u(PX + 14 - 88) + '"></i>' +
          (first ? btn('mk', 'data-mk="' + b.num + '" aria-label="' + esc(it.h) + '" style="left:' + u(58) + ';top:' + u(mid - 15) + '"', esc(b.num))
            : '<span class="mk ek" data-mk="' + b.num + '" aria-hidden="true" style="left:' + u(58) + ';top:' + u(mid - 15) + '">' + esc(b.num) + '</span>');   /* the same number again on the selection's second band: it lights with it */
      });
      h += '<ul class="chs" aria-label="' + esc(L.pill) + '" style="top:' + u(PY + PH + 14) + '">' + L.chips.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>';
      return h;
    }
    function nameOf(s, num) { for (var i = 0; i < s.items.length; i++) { if (s.items[i].num === num) return s.items[i]; } return { h: num }; }
    /* the same picture and the same four selections as a compact board, for Combined Comfort: the picture left with its numbers, the four buttons right */
    function layerCompact() {
      var s = null, i; for (i = 0; i < C.studies.length; i++) { if (C.studies[i].layers) s = C.studies[i]; }
      if (!s) return '';
      var L = s.layers, f = s.fig, PH = 233, K = PH / f.h, PW = f.w * K, PX = 40, seen = {};
      var h = '<div class="lyb lyc" style="width:' + u(700) + ';height:' + u(233) + '"><img class="lyp" src="' + f.src + '" alt="' + esc(s.alt) + '" draggable="false" style="left:' + u(PX) + ';top:0;width:' + u(PW) + ';height:' + u(PH) + '">';
      L.bands.forEach(function (b) {
        var y0 = b.y0 * K, y1 = b.y1 * K;
        h += '<button type="button" class="bd" data-mk="' + b.num + '" tabindex="-1" aria-hidden="true" style="left:' + u(PX + 4) + ';top:' + u(y0) + ';width:' + u(PW - 8) + ';height:' + u(y1 - y0) + '"></button>';
      });
      L.bands.forEach(function (b) {
        var mid = (b.y0 + b.y1) / 2 * K, first = !seen[b.num]; seen[b.num] = 1;
        h += '<i class="ld" style="top:' + u(mid) + ';left:' + u(26) + ';width:' + u(PX + 8 - 26) + '"></i>' +
          (first ? btn('mk', 'data-mk="' + b.num + '" aria-label="' + esc(nameOf(s, b.num).h) + '" style="left:' + u(4) + ';top:' + u(mid - 10) + '"', esc(b.num))
            : '<span class="mk ek" data-mk="' + b.num + '" aria-hidden="true" style="left:' + u(4) + ';top:' + u(mid - 10) + '">' + esc(b.num) + '</span>');
      });
      h += '<ol class="lyl" style="left:' + u(PX + PW + 24) + ';width:' + u(700 - PX - PW - 24) + '">' + s.items.map(function (it) {
        return '<li>' + btn('lyi', 'data-mk="' + it.num + '"', '<b>' + esc(it.num) + '</b><span>' + esc(it.h) + '</span>') + '</li>'; }).join('') + '</ol></div>';
      return h;
    }

    /* ----- A Closer Look ----- */
    function study() {
      var s = C.studies[S.at.i], n = C.studies.length;
      var L = s.layers;
      var h = '<div class="sh' + (s.sub ? ' hs' : '') + '"><p class="kk">' + esc(s.kicker) + '</p><h1>' + esc(s.title) + '</h1>' + (s.sub ? '<p class="sb">' + rich(s.sub) + '</p>' : '') + btn('fb', 'data-back', esc(backLabel())) + '</div>';
      h += '<div class="sfig' + (L ? ' lay' : '') + '">' + (L ? layerBoard(s) : figure(s.fig, s.alt, 'sf', { nogal: true })) + '</div><div class="sic"><ol class="si' + (L ? ' six' : '') + '">' + s.items.map(function (it) {
        return '<li data-it="' + esc(it.num) + '"><p class="no">' + esc(it.num) + '</p><h2>' + esc(it.h) + '</h2><p>' + rich(it.b) + '</p></li>'; }).join('') + '</ol>';
      if (s.cta) h += (s.cta.film ? btn('fb dk cta', 'data-film', IC.pl + esc(s.cta.text)) : btn('fb dk cta', a(s.cta.to), esc(s.cta.text) + ' ' + IC.ch));
      h += '</div><div class="sn">' + btn('lk', a({ k: 'gal', i: -1 }), 'View Gallery ' + IC.ch) + '<nav aria-label="A Closer Look">' + C.studies.map(function (x, k) {
        var on = k === S.at.i; return btn('sno' + (on ? ' on' : ''), a({ k: 'study', i: k }) + ' aria-label="' + esc(x.title) + '"' + (on ? ' aria-current="true"' : ''), pad(k + 1)); }).join('') + '</nav>' +
        btn('lk', a(firstOpenStep()), 'Your Selection ' + IC.ch) + '</div>';
      return h;
    }

    /* ----- Is It for Me? ----- */
    function fitScreen() {
      var F = C.fit;
      var h = '<p class="kk2">' + esc(F.kicker) + '</p><h1 class="ft1">' + esc(F.title) + '</h1>' + figure(F.img, F.alt, 'fitf');
      h += '<div class="fi">' + F.items.map(function (it, i) { return '<section class="' + (i === F.items.length - 1 ? 'alt' : '') + '"><h2>' + esc(it.h) + '</h2><p>' + rich(it.b) + '</p></section>'; }).join('') + '</div>';
      h += '<div class="ft">' + btn('fb', 'data-back', esc(S.ret ? 'Back to My Topic' : 'Back to Overview')) + link(F.how, 'fb') + link(F.choose, 'fb dk') + '</div>';
      return h;
    }

    /* ----- Research & Sources: the book's evidence page; each source opens on its own site, the limit of the claim stays in view ----- */
    function research() {
      var E = C.research, h = '<div class="rsh"><p class="kk2">Research &amp; Sources</p><h1>' + esc(E.title) + '</h1></div><ol class="rsl">';
      E.items.forEach(function (it) {
        h += '<li><div><h2>' + esc(it.h) + '</h2><p>' + rich(it.text) + '</p></div><a class="fb rsa" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer" aria-label="Read Source: ' + esc(it.h) + ' (opens a new tab)">Read Source ' + IC.ch + '</a></li>';
      });
      h += '</ol><p class="rsn">' + rich(E.note) + '</p><div class="ft">';
      E.buttons.forEach(function (b, i) {
        var mine = i === 0 && S.ret && S.ret.k === 'q' && b.to.k === 'q' && S.ret.t === b.to.t && S.ret.q === b.to.q;   /* back to the very part the customer came from */
        h += mine ? btn('fb', 'data-back', esc(b.text)) : link(b, 'fb' + (i ? ' dk' : ''));
      });
      return h + '</div>';
    }

    /* ----- the full film: the model's own film, loaded only when asked for; Close Film returns to the place ----- */
    function film() {
      var where = S.ret && S.ret.k === 'q' ? C.topics[S.ret.t].title : S.ret && S.ret.k === 'study' ? 'A Closer Look' : 'Overview';
      var on = !!S.at.play;
      var h = '<div class="fmh"><h1>' + esc(M.name.join(' ')) + ' <i>/</i> ' + esc(where) + '</h1>' + btn('fb', 'data-back', 'Close Film') + '</div>';
      h += '<div class="fmp">' + (on ? '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(M.film.youtube) + '?autoplay=1&rel=0&playsinline=1&cc_load_policy=1" title="' + esc(M.name.join(' ')) + ': the full film" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>' :
        btn('fmpo', 'data-filmplay aria-label="Play the full film"', '<img src="' + C.film.poster + '" alt="" draggable="false"><span>' + IC.pl + 'Play the Full Film</span>')) + '</div>';
      h += '<div class="fmf"><p>Watch the Full Film <small>The film opens from YouTube with sound and captions.</small></p>' + btn('fb', 'data-back', 'Read the Answer') + '</div>';
      return h;
    }

    /* ----- Select & Buy: one step at a time, in any order; the shop's own options ----- */
    function stepScreen() {
      var s = stepOf(S.at.role), i = STEPS.indexOf(s), P = C.stepPages[s.kind] || {}, h = '';
      h += '<div class="sth"><h1>' + esc(s.title) + '</h1><p>Custom Made to Order <i>/</i> Step ' + (i + 1) + ' of ' + STEPS.length + '</p></div><div class="sbody k-' + s.kind + '">';
      if (s.kind === 'size') {
        h += '<h2 class="s2 szh">Width × Length in cm<span>Custom Made to Order' + (D.sizes.length ? ' <i>/</i> ' + D.sizes.length + ' Sizes' : '') + '</span></h2>' +
          how('<b>Tap a size to select it.</b> Your size is ticked, added to Your Selection, and the shop\'s price appears.') + '<div class="sz">';
        D.sizes.forEach(function (z) { var on = S.size && S.size.dims.join('x') === z.dims.join('x');
          h += btn('zt' + (on ? ' on' : ''), 'data-pick="size" data-v="' + z.dims.join('x') + '" aria-pressed="' + on + '"', '<i class="rd">' + (on ? IC.ok : '') + '</i><span>' + esc(z.name || 'Size') + '</span><b>' + z.dims[0] + ' × ' + z.dims[1] + '</b>'); });
        h += '<a class="zt cu" href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener"><i class="rd"></i><span>Contact Us</span><b>More Sizes</b></a></div>';
        if (!D.sizes.length) h += '<p class="note">The sizes appear as soon as the shop has loaded its options.</p>';
      } else if (s.kind === 'depth') {
        h += '<div class="dl">' + (P.fig ? figure(P.fig, P.alt, 'dfig') : '') + '<div class="dr">' + how('<b>Tap a depth to select it.</b>');
        D.depths.forEach(function (d, n) { var on = S.depth && S.depth.cm === d.cm, w = M.depths[d.cm] || {};
          h += btn('lv ld' + (on ? ' on' : ''), 'data-pick="depth" data-v="' + d.cm + '" aria-pressed="' + on + '"', '<span class="lvg">' + lvDots(n) + lvBar(n, D.depths.length) + '</span><span class="lvx"><b>' + d.cm + ' cm</b><span class="rg">' + esc(w.line || '') + '</span></span><span class="lvr"><em class="pr">' + delta(d.mod) + '</em>' + (on ? IC.ok : '') + '</span>'); });
        h += (P.syn ? btn('lk', a(P.syn.to), esc(P.syn.text) + ' ' + IC.ch) : '') + '</div></div>';
        h += '<div class="dn"><h2>' + esc(P.head || '') + '</h2>' + (P.compare ? btn('fb', a(P.compare.to), esc(P.compare.text)) : '') + '<p>' + rich(P.text || '') + '</p></div>';
      } else if (s.kind === 'mix' || s.kind === 'firmness') {
        var sg = suggestion(), B = M.firmness.bands, mix = s.kind === 'mix';
        h += '<h2 class="s2">' + (mix ? 'Find Your Mix' : 'Find Your Firmness') + '</h2><div class="inp"><label><span>Body Weight (kg)</span><input type="number" inputmode="decimal" min="30" max="250" id="kg" value="' + esc(S.kg) + '"></label>' +
          (mix ? '' : '<label><span>Height (cm)</span><input type="number" inputmode="decimal" min="120" max="230" id="cm" value="' + esc(S.cm) + '"></label>') + '<p class="sgl" aria-live="polite">' + sugLine(sg) + '</p></div>';
        h += '<h3 class="s3">' + (mix ? 'Latex Mattress First <i>/</i> Latex Topper Second' : 'Compare Firmness Options') + '</h3>' +
          how('<b>Tap a ' + (mix ? 'mix' : 'firmness') + ' to select it.</b> Or type your details above: the recommended one is selected for you, and you can still choose any other.') + '<div class="fc n' + B.length + '">';
        B.forEach(function (b, k) {
          var on = S.firmness === b.key, rec = sg && !sg.outside && sg.i === k, spec = !mix && b.key === 'Extra Firm' && D18.specialist;
          var body = lvDots(k) + '<b>' + esc(b.title) + '</b>' + (mix ? '<span class="sh2">' + esc(b.show) + '</span>' : '') + lvBar(k, B.length) + '<span class="rg">' + esc(b.label) + '</span>';
          if (spec) { h += '<a class="lv lf spec' + (rec ? ' sug' : '') + '" href="' + esc(D18.specialist.url) + '" target="_blank" rel="noopener">' + body + '<span class="sp">' + esc(D18.specialist.label) + '</span><em class="tag">' + (rec ? 'Recommended for You' : 'Specialist') + '</em></a>'; return; }
          var md = mix ? D.firmMod[b.key] : null;
          h += btn('lv lf' + (on ? ' on' : '') + (rec ? ' sug' : ''), 'data-pick="firmness" data-v="' + esc(b.key) + '" aria-pressed="' + on + '"', body +
            '<span class="pr">' + (mix ? delta(md) : '<span class="dl0">Included</span> <small>same price</small>') + '</span>' +
            (on ? '<em class="tag on">' + IC.ok + (rec ? ' Recommended for You' : sg && !sg.outside ? ' Your Own Choice' : ' Selected') + '</em>' : rec ? '<em class="tag">Recommended for You</em>' : ''));
        });
        h += '</div>';   /* Revision 19.1: the instruction line above the buttons says it; the paragraph that repeated it is gone */
        h += '<div class="gl2">' + (P.order ? btn('lk', a(P.order.to), esc(P.order.text) + ' ' + IC.ch) : '') + (sg && (sg.outside || sg.specialist) ? '<a class="lk" href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener">Outside the Guide? Ask Us ' + IC.ch + '</a>' : '') + '</div>';
      } else if (s.kind === 'covers' || s.kind === 'cover') {
        h += '<h2 class="s2">Choose Your Fabric</h2>' + how('<b>Tap a fabric to select it.</b>' + (s.also ? ' Then choose the finish below.' : '')) + '<div class="cv">';
        D.covers.forEach(function (c) { if (!c) return; var on = S.cover && S.cover.i === c.i, f18 = (D18.covers || [])[c.i] || {};
          h += btn('cc fab' + (on ? ' on' : ''), 'data-pick="cover" data-v="' + c.i + '" aria-pressed="' + on + '"',
            '<i class="sw"' + (f18.img ? ' style="background-image:url(\'' + esc(f18.img) + '\')"' : '') + '></i><b>' + esc(c.name) + '</b><span>' + delta(c.mod) + '</span>' + (on ? IC.ok : IC.ch)); });
        h += '</div>';
        if (s.also) {
          h += '<h2 class="s2">Choose Your Finish</h2><div class="cv">';
          D.finishes.forEach(function (f) { if (!f) return; var on = S.finish && S.finish.i === f.i;
            var fg = FIN && FIN[f.i ? 'one' : 'sep'];
            h += btn('cc fin' + (fg ? ' fdr' : '') + (on ? ' on' : ''), 'data-pick="finish" data-v="' + f.i + '" aria-pressed="' + on + '"', (fg ? '<i class="fd"><em>' + (f.i ? 'One cover' : 'Two covers') + '</em><svg viewBox="' + fg.vb + '" role="img" aria-label="' + esc(f.name) + ' drawing">' + fg.body + '</svg></i>' : '') + '<b>' + esc(f.name) + '</b><span>' + esc(M.finishes[f.i].line) + (f.mod ? ' ' + delta(f.mod) : '') + '</span>' + (on ? IC.ok : IC.ch)); });
          h += '</div>';
        }
      }
      h += '</div>' + (P.links && P.links.length ? '<div class="slk">' + P.links.map(function (l) { return btn('fb sm', a(l.to), esc(l.text)); }).join('') + '</div>' : '');
      var nx = i + 1 < STEPS.length ? { k: 'step', role: STEPS[i + 1].role } : { k: 'review' };
      h += '<div class="ft">' + btn('fb', a({ k: 'home' }), 'Overview') + btn('fb dk', a(nx), i + 1 < STEPS.length ? 'Next <i>/</i> ' + esc(STEPS[i + 1].title) : 'Review Selection') + '</div>';
      return h;
    }
    /* Revision 19.1: every choice step says plainly that its buttons are chosen by a tap (the owner, 15 Dec: "not just a table of sizes") */
    /* Revision 19.2: the level tiles of the owner's reference (light tile, dots, the name, a segmented bar, the range; dark with white words when chosen).
   The dots and the bar count the position among the options the shop offers: nothing is typed here. */
  function lvDots(i) { var h = '<i class="dots" aria-hidden="true">'; for (var k = 0; k <= i; k++) h += '<s></s>'; return h + '</i>'; }
  function lvBar(i, n) { var h = '<i class="lvb" aria-hidden="true">'; for (var k = 0; k < n; k++) h += '<s' + (k <= i ? ' class="f"' : '') + '></s>'; return h + '</i>'; }
  function how(t) { return '<p class="how">' + IC.tap + '<span>' + t + '</span></p>'; }
    function recName(i) { var b = M.firmness.bands[i]; return b.title + (b.show ? ' / ' + b.show : ''); }
    function sugLine(sg) {
      var mix = M.firmness.rule === 'dual';
      if (!sg) return mix ? 'Type your weight: the recommended mix is selected for you.' : 'Type your weight and height: the recommended firmness is selected for you.';
      if (sg.outside) return 'Your details are outside the guide. Choose by hand, or ask us for personal guidance.';
      var who = Math.round(num(S.kg)) + ' kg' + (mix ? '' : ' / ' + Math.round(num(S.cm)) + ' cm'), b = M.firmness.bands[sg.i], mine = S.firmness === b.key;
      if (sg.specialist) return '<b>Recommended by the Dunlop regulation for ' + who + ': Extra Firm.</b> Extra Firm is our specialist model; open it from its card, or choose another firmness outside the regulation.';
      return '<b>Recommended by the Dunlop regulation for ' + who + ': ' + esc(recName(sg.i)) + '.</b> ' + (mine ? 'It is selected for you. ' : !S.firmness ? 'It is being selected for you now. ' : 'You chose ' + esc(valueText('firmness')) + ', outside the regulation for your body. ') + 'You can choose any other ' + (mix ? 'mix' : 'firmness') + '.';
    }
    /* Revision 18 autoRec: 0.9 s after typing, the recommendation becomes the selection (never the Original's Extra Firm, the specialist
       model); the field keeps its focus and the screen stays on the step. The customer can choose any other card afterwards. */
    function autoRec(fid) {
      var sg = suggestion(); if (!sg || sg.outside || sg.specialist || S.at.k !== 'step' || stepOf(S.at.role).role !== 'firmness') return;
      var b = M.firmness.bands[sg.i]; if (!b || S.firmness === b.key) return;
      var f = $('#' + fid), at = f ? f.selectionStart : null;
      choose('firmness', b.key, { stay: true, toast: (M.firmness.rule === 'dual' ? 'Firmness Mix' : 'Firmness') + ': ' + recName(sg.i) + ', recommended by the Dunlop regulation. The shop\'s option is set.' });
      var g = $('#' + fid); if (g) { try { g.focus({ preventScroll: true }); if (at != null) g.setSelectionRange(at, at); } catch (e) { /* number inputs */ } }
    }
    function reviewScreen() {
      var m = missing(), first = m[0], p = shopNow();
      var h = '<div class="sth"><h1>Review Selection</h1><p>' + esc(M.name.join(' ')) + ' <i>/</i> Custom Made to Order</p></div><div class="rv">';
      STEPS.forEach(function (s) {
        var done = stepDone(s), v = stepValue(s);
        h += '<div class="rr' + (done ? ' done' : '') + (s === first ? ' need' : '') + '"><b>' + esc(s.title) + '</b><span>' + (done ? esc(v) : esc(v || (s.also ? 'Choose both fabric and finish' : 'Choose an option'))) + '</span>' +
          btn('fb sm', a({ k: 'step', role: s.role }), done ? 'Edit' : 'Choose') + '</div>';
      });
      h += '</div>';
      if (m.length) h += '<div class="rs"><h2>Complete Your Selection to See Your Price</h2><p>Still to choose: ' + esc(m.map(function (s) { return s.title.replace(/^Choose /, ''); }).join(', ')) + '.</p></div>';
      else h += '<div class="rs ok"><h2>Your Selection Is Complete</h2><p>Made to order for you, to exactly this specification. Check the details above before adding to your bag.</p>' + (p ? '<p class="rp">' + esc(p.cur) + (p.old ? ' <s>' + esc(p.old) + '</s>' : '') + '</p>' : '') + '</div>';
      h += '<div class="ft">' + btn('fb', a({ k: 'home' }), 'Overview') + btn('fb dk', a(m.length ? { k: 'step', role: m[0].role } : { k: 'step', role: STEPS[0].role }), m.length ? 'Back to Selection' : 'Edit Selection') + '</div>';
      return h;
    }

    /* ---------- the whole screen ---------- */
    function draw() {
      if (!D.sizes.length) readOptions();
      var k = S.at.k;
      if (k === 'q' && !qOf(S.at)) S.at = { k: 'q', t: 0, q: 0, tab: 'qa' };
      if ((k === 'gal' || k === 'big') && !C.gallery[S.at.i] && S.at.i !== -1) S.at = { k: 'gal', i: -1 };
      if (k === 'big' && S.at.i < 0) S.at = { k: 'gal', i: -1 };
      if (k === 'study' && !C.studies[S.at.i]) S.at = { k: 'study', i: 0 };
      if (k === 'step' && !stepOf(S.at.role)) S.at = { k: 'step', role: STEPS[0].role };
      k = S.at.k;
      if (k === 'research' && !C.research) S.at = { k: 'home' }, k = 'home';
      var full = k === 'all' || k === 'study' || k === 'research';
      W.className = 'v3 k-' + k + (full ? ' full' : '') + (M.palette.dsel ? ' dsel' : '') + (DP ? ' dp' : '');
      var pv0 = $('#pvv'); if (pv0 && pv0.getAttribute('src')) PV.t = pv0.currentTime || PV.t || 0;   /* where the preview was, before the screen changes */
      $('#hd').innerHTML = header();
      var html = k === 'home' ? home() : k === 'q' ? reading() : k === 'all' ? allTopics() : (k === 'gal' || k === 'big') ? gallery() : k === 'study' ? study() :
        k === 'fit' ? fitScreen() : k === 'research' ? research() : k === 'film' ? film() : k === 'step' ? stepScreen() : k === 'review' ? reviewScreen() : home();
      var mn = $('#mn'); mn.className = 'mn m-' + k; mn.innerHTML = html;
      var ov = $('#ov'); ov.hidden = k !== 'big'; ov.innerHTML = k === 'big' ? enlarged() : '';
      if (k === 'big') { ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Enlarged photo'); }
      $('#rt').innerHTML = full ? '' : right();
      $('#rt').hidden = full;
      wirePreview();
      mountFilms();
      fit();
    }
    function drawPrice() {   /* the shop's price changed (an offer arrived or ended): only what shows a price follows */
      var p = $('#price'); if (p) p.innerHTML = priceHtml(S.at.k === 'q');
      if (S.at.k === 'review') { var mn = $('#mn'); mn.innerHTML = reviewScreen(); }
    }
    function toast(m) { var t = $('#toast'); t.textContent = m; t.className = 'toast on'; clearTimeout(toast.t); toast.t = setTimeout(function () { t.className = 'toast'; }, 2600); }

    /* ---------- input ---------- */
    R.addEventListener('click', function (e) {
      var gp = e.target.closest && e.target.closest('.fig[data-gi]'); if (gp && !e.target.closest('button,a')) { go({ k: 'gal', i: +gp.getAttribute('data-gi') }); return; }   /* the picture itself, not a control on it */
      var el = e.target.closest ? e.target.closest('button,a') : null; if (!el || !R.contains(el)) return;
      var g = el.getAttribute('data-go');
      if (g) { e.preventDefault(); go(JSON.parse(g)); return; }
      if (el.hasAttribute('data-classic')) { if (H.classic) H.classic(); return; }
      if (el.hasAttribute('data-film')) { go({ k: 'film' }); return; }
      if (el.hasAttribute('data-filmplay')) { var pv = $('#pvv'); if (pv) pv.pause(); S.at.play = 1; draw(); return; }
      if (el.hasAttribute('data-pv')) { pvButton(); return; }
      if (el.hasAttribute('data-cliptoggle')) { toggleFilm(el.closest('.fig')); return; }
      if (el.hasAttribute('data-back')) { back(); return; }
      if (el.hasAttribute('data-close')) { go({ k: 'gal', i: S.at.i }, { remember: false }); return; }
      var ht = el.getAttribute('data-ht');
      if (ht != null) { S.ht = +ht; keep(); var mn = $('#mn'), lo = mn.querySelector('.olow'), tmp = document.createElement('div'); tmp.innerHTML = home(); lo.parentNode.replaceChild(tmp.querySelector('.olow'), lo); mountFilms(); var f3 = $('[data-ht="' + ht + '"]'); if (f3) f3.focus({ preventScroll: true }); return; }
      var mk = el.getAttribute('data-mk');
      if (mk) { markers(mk, true); return; }
      var pk = el.getAttribute('data-pick');
      if (pk) { var v = valueOf(pk, el.getAttribute('data-v')); if (v != null) { choose(pk, v); var f4 = $('[data-pick="' + pk + '"][data-v="' + el.getAttribute('data-v') + '"]'); if (f4) f4.focus({ preventScroll: true }); } return; }
      var bg = el.getAttribute('data-bag');
      if (bg === 'add') { var ok = false; try { ok = H.addToBag(signature()); } catch (er) { ok = false; } if (ok) S.bagged = signature(); toast(ok ? 'Adding to your bag…' : 'The shop is not ready yet. Please try again in a moment.'); return; }
      if (bg === 'checkout') { try { H.checkout(); } catch (er) { /* the shop's own cart link remains */ } return; }
    });
    /* A Closer Look: a marker lights its own words on the figure and its point beside it, on focus, hover or touch */
    function markers(n, on) {
      $$('[data-lg],[data-it],[data-mk]').forEach(function (x) { x.classList.remove('hi'); });
      if (!on) return;
      $$('[data-lg="' + n + '"],[data-it="' + n + '"],[data-mk="' + n + '"]').forEach(function (x) { x.classList.add('hi'); });
    }
    R.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('.six [data-it]'); if (t) markers(t.getAttribute('data-it'), true); });   /* a touch on a point lights its layer */
    R.addEventListener('focusin', function (e) { var m = e.target.getAttribute && e.target.getAttribute('data-mk'); if (m) markers(m, true); });
    R.addEventListener('mouseover', function (e) { var t = e.target.closest && e.target.closest('[data-mk],.six [data-it]'); if (t) markers(t.getAttribute('data-mk') || t.getAttribute('data-it'), true); });
    R.addEventListener('mouseout', function (e) { var t = e.target.closest && e.target.closest('.lyb [data-mk],.six [data-it]'); if (t && !(e.relatedTarget && t.contains && t.contains(e.relatedTarget))) markers('', false); });
    function valueOf(pk, val) {
      var i;
      if (pk === 'size') for (i = 0; i < D.sizes.length; i++) { if (D.sizes[i].dims.join('x') === val) return D.sizes[i]; }
      if (pk === 'depth') for (i = 0; i < D.depths.length; i++) { if (String(D.depths[i].cm) === val) return Object.assign({ i: i }, D.depths[i]); }
      if (pk === 'firmness') return bandOf(val) ? val : null;
      if (pk === 'cover') return D.covers[+val] || null;
      if (pk === 'finish') return D.finishes[+val] ? Object.assign({}, D.finishes[+val]) : null;
      return null;
    }
    R.addEventListener('input', function (e) {
      var t = e.target; if (!t || (t.id !== 'kg' && t.id !== 'cm')) return;
      S[t.id] = t.value; keep();
      clearTimeout(R.__t); R.__t = setTimeout(function () {   /* the recommendation and the cards follow; the field keeps the finger */
        var pos = t.selectionStart, id = t.id, mn = $('#mn'); mn.innerHTML = stepScreen();
        var n = $('#' + id); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(pos, pos); } catch (er) { /* number inputs */ } }
      }, 350);
      clearTimeout(autoRec.t); autoRec.t = setTimeout(function () { autoRec(t.id); }, 900);
    });
    /* keys on the document, only while the television is shown and never while the customer types in a field */
    document.addEventListener('keydown', function (e) {
      var t = e.composedPath ? e.composedPath()[0] : e.target, D0 = document;
      if (t && !(R.contains(t) || t === R.host || t === D0.body || t === D0.documentElement)) return;
      if (!R.host || !R.host.isConnected || !R.host.getClientRects().length) return;
      if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      if (e.key === 'Escape') {
        if (S.at.k === 'big') { e.preventDefault(); go({ k: 'gal', i: S.at.i }, { remember: false }); }
        else if (/^(gal|study|film|fit)$/.test(S.at.k)) { e.preventDefault(); back(); }
      }
      if ((S.at.k === 'gal' && S.at.i >= 0) && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); var n = C.gallery.length; go({ k: 'gal', i: (S.at.i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n }, { remember: false }); }
    });

    /* ---------- the Classic View's own drawings and pickers: from the unchanged standard file, loaded only when it is opened (Revision 17/18) ---------- */
    var STD = null, STDL = false;
    function stdLoad() {
      if (STD || STDL || !window.__DDTVX_CONFIG.stdUrl) return; STDL = true;
      window.__ddtvStdReady = function (make) {
        try {
          var box = document.implementation.createHTMLDocument('').body;   // an inert document: nothing in it loads or plays
          make(box, { shop: H.shop, addToBag: function () { return false; }, checkout: H.checkout, classic: function () {}, after: function () {}, firstTime: function () { return false; }, attach: function (api) { STD = api; } });
        } catch (e) { if (window.console) console.warn('[ddtv3] standard drawings unavailable', e); }
        if (H.stdReady) H.stdReady();
      };
      var s = document.createElement('script'); s.async = true; s.src = window.__DDTVX_CONFIG.stdUrl; document.head.appendChild(s);
    }
    /* the standard file knows the Revision 18 objects: hand it the one with the same key */
    function std18(role) {
      var k = keyOf(role), i, L; if (k == null) return null;
      if (role === 'size') { L = D18.sizes || []; for (i = 0; i < L.length; i++) if (L[i].dims.join('x') === k) return L[i]; return S.size; }
      if (role === 'depth') { L = D18.depths || []; for (i = 0; i < L.length; i++) if (String(L[i].cm) === k) return Object.assign({ i: i }, L[i]); return null; }
      if (role === 'firmness') return S.firmness;
      if (role === 'cover') { L = D18.covers || []; return L[+k] ? Object.assign({ i: +k }, L[+k]) : null; }
      if (role === 'finish') { L = D18.finishes || []; return L[+k] ? Object.assign({ i: +k }, L[+k]) : null; }
      return null;
    }
    function stdSync() { if (!STD || !STD.S) return; ['size', 'depth', 'firmness', 'cover', 'finish'].forEach(function (r) { STD.S[r] = std18(r); }); }
    function art(k) { if (!STD) { stdLoad(); return ''; } stdSync(); return STD.art ? STD.art(k) : ''; }
    function pick(r, ui) { if (!STD) { stdLoad(); return ''; } stdSync(); return STD.pick ? STD.pick(r, ui) : ''; }

    /* ---------- start: test addresses ?ddat=<route json> ---------- */
    (function () {
      var m = location.search.match(/[?&]ddat=([^&]+)/);
      if (m) { try { S.at = JSON.parse(decodeURIComponent(m[1])); } catch (e) { /* keep */ } }
      if (/[?&]ddhome=1/.test(location.search)) S.at = { k: 'home' };
    })();
    draw();
    H.attach({ S: S, go: go, draw: draw, drawPrice: drawPrice, D: D, art: art, pick: pick });
    /* Revision 19.3: the preview film comes first; once it is loaded (or after 3.5 s) the topic films are fetched in the background, one by one */
    setTimeout(function () {
      var pv = $('#pvv');
      if (pv && pv.readyState < 4 && !pv.error && !REDUCED && !SAVE) { var t = setTimeout(warmFilms, 3500); pv.addEventListener('canplaythrough', function () { clearTimeout(t); setTimeout(warmFilms, 300); }, { once: true }); }
      else warmFilms();
    }, 600);
    var app = { S: S, draw: draw, go: go, C: C, PV: PV };
    window.__ddtvApp = app;   /* for the checks and for support: read the state, open a screen (no shop data is changed through it) */
    return app;
  };
