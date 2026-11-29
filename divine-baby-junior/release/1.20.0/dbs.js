/* Divine DunlopDreams · mattress selector and presentation (dbs) 1.1.0
 *
 * Turns a static, readable block (marked with data-dbs) into two equal cubes side by side: the selection on the
 * left (buttons for type, size and height, a summary) and the presentation on the right (tabs and panels; pressing
 * a selection button opens the matching panel, e.g. a size opens the dimensioned drawing). Everything is in
 * centimetres and inches. The choice is copied into Ecwid's own option dropdowns, so Ecwid keeps the price,
 * the cart and the checkout.
 *
 * Safe by design:
 *  - acts only on elements marked [data-dbs]; every element it creates lives inside them;
 *  - changes Ecwid's dropdowns only because the customer acted (picked a size or height, or pressed "Show every
 *    price"). To show the other height's price it selects that combination in Ecwid's own dropdowns, waits for Ecwid's
 *    price to change, then puts the customer's selection back. While it does this (about a second, or a few seconds
 *    for every price) it hides Ecwid's price and blocks Ecwid's Add to Bag button and dropdowns, so nothing wrong can be
 *    bought. Every price shown comes from Ecwid; none is typed in;
 *  - without this script the static block stays a complete, readable list;
 *  - no MutationObserver; a short, bounded poll waits for Ecwid to render the page.
 *
 * Markup contract (see description.html):
 *   [data-dbs data-ecwid-size="size" data-ecwid-height="height"]
 *     .dbs-group[data-group="range"]  li[data-set="cot"]
 *     .dbs-group[data-group="size"]   ul[data-sizes="cot"]  li[data-range="cot" data-w="60" data-l="120"]  (cm)
 *     .dbs-group[data-group="height"] li[data-h="12"]                                                       (cm)
 *     [data-panel="size|height|detail|..." data-title="Size"]  articles shown in the presentation cube, as tabs
 * Each li holds <span class="dbs-cm"> and <span class="dbs-in"> text. Any model with width x length x height works.
 */
(function () {
  'use strict';
  if (window.__dbsLoaded) { return; }
  window.__dbsLoaded = 1;

  var NS = 'http://www.w3.org/2000/svg';
  var COS = 0.8660254, SIN = 0.5;
  var VBW = 640, VBH = 380;
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (text != null) { e.textContent = text; } return e; }
  function svg(tag, cls) { var e = document.createElementNS(NS, tag); if (cls) { e.setAttribute('class', cls); } return e; }
  function inch(cm) { return (Math.round(cm / 2.54 * 10) / 10).toFixed(1); }
  function fire(node, type) {
    var e;
    try { e = new Event(type, { bubbles: true }); } catch (x) { e = document.createEvent('Event'); e.initEvent(type, true, true); }
    node.dispatchEvent(e);
  }

  /* ---------- Ecwid's own option controls ---------- */
  function findSelect(name) {
    var want = String(name || '').toLowerCase().split('|');   /* "height|depth": the shop's option may be called either */
    var blocks = $$('.details-product-option');
    for (var i = 0; i < blocks.length; i++) {
      var t = $('.details-product-option__title', blocks[i]);
      var txt = t ? t.textContent.replace(/[*\s]+$/, '').replace(/^\s+/, '').toLowerCase() : '';
      if (want.indexOf(txt) > -1) { var s = $('select', blocks[i]); if (s) { return s; } }
    }
    return null;
  }
  function optText(o) { return (o.text || o.label || '').replace(/\s+/g, ' '); }
  function parseSize(txt) {
    var m = /(\d{2,3})\s*[x×]\s*(\d{2,3})/i.exec(txt);
    return m ? { a: +m[1], b: +m[2] } : null;
  }
  function parseHeight(txt) {
    var m = /(\d{1,2}(?:\.\d)?)\s*cm/i.exec(txt);
    return m ? +m[1] : null;
  }
  function selectedText(sel) { return sel && sel.selectedIndex > -1 ? optText(sel.options[sel.selectedIndex]) : ''; }
  function setSelect(sel, test) {
    for (var i = 0; i < sel.options.length; i++) {
      if (test(optText(sel.options[i]))) {
        if (sel.selectedIndex !== i) { sel.selectedIndex = i; fire(sel, 'input'); fire(sel, 'change'); }
        return true;
      }
    }
    return false;
  }
  function readPrice() {
    var e = $('.details-product-price__value');
    var t = e ? e.textContent.replace(/\s+/g, ' ').replace(/^\s|\s$/g, '') : '';
    return /\d/.test(t) && !/^[^\d]*0(?:[.,]0+)?$/.test(t) ? t : '';
  }
  function nativeAddToBag(root) {
    var all = $$('button');
    for (var i = 0; i < all.length; i++) {
      if (root.contains(all[i])) { continue; }
      if (/add to (bag|cart)/i.test(all[i].textContent) && !/more/i.test(all[i].textContent)) { return all[i]; }
    }
    return null;
  }

  /* ---------- one selector ---------- */
  function init(root) {
    if (root.__dbs) { return; }
    root.__dbs = 1;

    var sizes = $$('[data-w]', root).map(function (li) {
      return { li: li, w: +li.getAttribute('data-w'), l: +li.getAttribute('data-l'), range: li.getAttribute('data-range') };
    });
    var heights = $$('[data-h]', root).map(function (li) { return { li: li, h: +li.getAttribute('data-h'), range: li.getAttribute('data-range') }; });   /* a depth with data-range belongs to that collection only */
    var ranges = $$('[data-set]', root).map(function (li) { return { li: li, key: li.getAttribute('data-set') }; });
    if (!sizes.length || !heights.length) { return; }

    var nameSize = root.getAttribute('data-ecwid-size') || 'size';
    var nameHeight = root.getAttribute('data-ecwid-height') || 'height|depth';
    var maxL = 0, maxW = 0, maxH = 0, big = sizes[0];
    sizes.forEach(function (s) { if (s.w * s.l > big.w * big.l) { big = s; } if (s.l > maxL) { maxL = s.l; } if (s.w > maxW) { maxW = s.w; } });
    heights.forEach(function (h) { if (h.h > maxH) { maxH = h.h; } });
    var S = Math.min((VBW - 100) / ((maxL + maxW) * COS), (VBH - 80) / ((maxL + maxW) * SIN + maxH));

    var state = { range: null, size: null, h: null, unit: 'cm', synced: 'none' };
    try { var u = window.localStorage.getItem('dbs-unit'); if (u === 'in' || u === 'cm') { state.unit = u; } } catch (e1) { /* storage may be blocked */ }
    var busy = false;
    var tvOn = function () { return !!document.getElementById('ddtv-experience') && document.documentElement.classList.contains('ddtv-on'); }, wasTv = false;
    var prices = {}, gone = {}, probing = false;                         /* prices: combination -> the text Ecwid showed */
    var mx = $('[data-matrix]', root), mxNote = $('.dbs-pnote', root), mxBtns = [], loadBtn = null;

    /* upgrade the static lists into radio buttons */
    function upgrade(group, items, labelledBy) {
      var ul = items[0].li.parentNode;
      $$('ul', group).forEach(function (u2) { u2.setAttribute('role', 'radiogroup'); u2.setAttribute('aria-labelledby', labelledBy); });
      items.forEach(function (it) {
        var b = el('button', 'dbs-btn'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false'); b.tabIndex = -1;
        if (it.h) { var g = el('span', 'dbs-glyph'); g.setAttribute('aria-hidden', 'true'); g.style.height = (it.h * 2.4) + 'px'; b.appendChild(g); }
        while (it.li.firstChild) { b.appendChild(it.li.firstChild); }
        if (it.w || it.h) { var pr = el('span', 'dbs-pr'); pr.hidden = true; b.appendChild(pr); it.pr = pr; }
        it.li.appendChild(b); it.btn = b;
      });
      return ul;
    }
    var groups = {};
    $$('.dbs-group', root).forEach(function (g, i) {
      var lab = $('.dbs-gl', g); if (lab) { lab.id = lab.id || ('dbs-gl-' + i + '-' + Math.round(Math.random() * 1e6)); }
      groups[g.getAttribute('data-group')] = { el: g, label: lab ? lab.id : '' };
    });
    if (ranges.length) { upgrade(groups.range.el, ranges, groups.range.label); }
    upgrade(groups.size.el, sizes, groups.size.label);
    upgrade(groups.height.el, heights, groups.height.label);

    /* head: units switch */
    var head = el('div', 'dbs-head');
    head.appendChild(el('p', 'dbs-ht', 'Show first'));
    var units = el('div', 'dbs-units'); units.setAttribute('role', 'radiogroup'); units.setAttribute('aria-label', 'Units shown first');
    ['cm', 'in'].forEach(function (k) {
      var b = el('button', 'dbs-u', k === 'cm' ? 'cm' : 'inches'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('data-unit', k);
      b.addEventListener('click', function () { state.unit = k; try { window.localStorage.setItem('dbs-unit', k); } catch (e2) { /* ignore */ } render(); });
      units.appendChild(b);
    });
    head.appendChild(units);
    var left = $('.dbs-controls', root) || root;
    left.className += ' dbs-cube dbs-sel';
    left.insertBefore(head, left.firstChild);

    /* the drawing */
    var stageWrap = el('div', 'dbs-stage-wrap');
    var stage = el('div', 'dbs-stage');
    var s = svg('svg', 'dbs-svg'); s.setAttribute('viewBox', '0 0 ' + VBW + ' ' + VBH); s.setAttribute('role', 'img'); s.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    var ghost = svg('polygon', 'dbs-ghost'), dims = svg('path', 'dbs-dim');
    var fR = svg('polygon', 'dbs-fr'), fL = svg('polygon', 'dbs-fl'), fT = svg('polygon', 'dbs-ft'), quilt = svg('path', 'dbs-quilt');
    [ghost, fR, fL, fT, quilt, dims].forEach(function (n) { s.appendChild(n); });
    stage.appendChild(s);
    function label(cls) { var l = el('div', 'dbs-lab ' + cls); l.appendChild(el('span', 'dbs-cm')); l.appendChild(el('span', 'dbs-in')); stage.appendChild(l); return l; }
    var labL = label('dbs-lab--l'), labW = label('dbs-lab--w'), labH = label('dbs-lab--h');
    stageWrap.appendChild(stage);
    var legend = el('p', 'dbs-leg', 'Dashed outline: the largest size, ' + big.w + ' × ' + big.l + ' cm (' + inch(big.w) + ' × ' + inch(big.l) + ' in). Drawn to scale.');
    stageWrap.appendChild(legend);

    /* summary */
    var sum = el('div', 'dbs-sum'); sum.setAttribute('aria-live', 'polite');
    var sumK = el('p', 'dbs-sk', 'Your choice'), sumV = el('p', 'dbs-sv'), sumV2 = el('p', 'dbs-sv2'), sumSt = el('p', 'dbs-st');
    var sumRow = el('div', 'dbs-row'), sumPrice = el('p', 'dbs-price'), cta = el('button', 'dbs-cta', 'Add to bag'); cta.type = 'button';
    var see = el('button', 'dbs-see'); see.type = 'button'; see.hidden = true;
    [sumK, sumV, sumV2, sumSt].forEach(function (n) { sum.appendChild(n); });
    sumRow.appendChild(sumPrice); sumRow.appendChild(cta); sum.appendChild(sumRow);
    left.appendChild(sum);
    cta.addEventListener('click', function () { var b = nativeAddToBag(root); if (b) { b.click(); } });

    /* the presentation cube: tabs and panels */
    var panels = $$('[data-panel]', root).map(function (p, i) { return { el: p, key: p.getAttribute('data-panel'), title: p.getAttribute('data-title') || p.getAttribute('data-panel'), i: i }; });
    var pres = el('div', 'dbs-pres dbs-cube'), tabs = el('div', 'dbs-tabs'), pbody = el('div', 'dbs-pbody');
    tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Presentation');
    var uid = 'dbs' + Math.round(Math.random() * 1e6);
    panels.forEach(function (pn) {
      var t = el('button', 'dbs-tab', pn.title); t.type = 'button'; t.setAttribute('role', 'tab'); t.id = uid + '-t' + pn.i; t.setAttribute('aria-controls', uid + '-p' + pn.i);
      pn.el.id = uid + '-p' + pn.i; pn.el.setAttribute('role', 'tabpanel'); pn.el.setAttribute('aria-labelledby', t.id);
      t.addEventListener('click', function () { openPanel(pn.key); });
      t.addEventListener('keydown', function (e) {
        var k = e.key || e.keyCode, d = 0;
        if (k === 'ArrowRight' || k === 39) { d = 1; } else if (k === 'ArrowLeft' || k === 37) { d = -1; } else if (k === 'Home') { d = -99; } else if (k === 'End') { d = 99; } else { return; }
        var n = d === -99 ? 0 : d === 99 ? panels.length - 1 : (pn.i + d + panels.length) % panels.length;
        e.preventDefault(); panels[n].tab.focus(); openPanel(panels[n].key);
      });
      pn.tab = t; tabs.appendChild(t); pbody.appendChild(pn.el);
    });
    pres.appendChild(tabs); pres.appendChild(pbody);
    if (panels.length) { root.appendChild(pres); root.insertBefore(see, pres); }   /* phones: the button sits between the two cubes */
    see.addEventListener('click', function () { try { pres.scrollIntoView(reduce ? undefined : { behavior: 'smooth', block: 'start' }); } catch (e3) { pres.scrollIntoView(); } });
    function panelByKey(k) { for (var i = 0; i < panels.length; i++) { if (panels[i].key === k) { return panels[i]; } } return null; }
    function openPanel(key) {
      var found = panelByKey(key); if (!found) { return; }
      see.hidden = false; see.textContent = 'See the ' + found.title.toLowerCase() + ' view';
      panels.forEach(function (pn) { var on = pn === found; pn.el.hidden = !on; pn.tab.setAttribute('aria-selected', on ? 'true' : 'false'); pn.tab.tabIndex = on ? 0 : -1; });
    }
    var sizePanel = panelByKey('size');
    if (sizePanel) { var after = $('.dbj-tt', sizePanel.el); sizePanel.el.insertBefore(stageWrap, after ? after.nextSibling : sizePanel.el.firstChild); }
    else { (panels.length ? pres : left).appendChild(stageWrap); }

    /* geometry */
    var cur = { L: 0, W: 0, H: 0 };
    function pt(x, y, z, cx, cy) { return [VBW / 2 + ((x - cx) - (y - cy)) * COS * S, VBH / 2 + 12 + ((x - cx) + (y - cy)) * SIN * S - z * S]; }
    function pts(a) { return a.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
    function put(node, p, ox, oy) { node.style.left = ((p[0] + ox) / VBW * 100).toFixed(2) + '%'; node.style.top = ((p[1] + oy) / VBH * 100).toFixed(2) + '%'; }
    function draw(L, W, H) {
      cur.L = L; cur.W = W; cur.H = H;
      var cx = L / 2, cy = W / 2;
      var A = pt(0, 0, 0, cx, cy), B = pt(L, 0, 0, cx, cy), C = pt(L, W, 0, cx, cy), D = pt(0, W, 0, cx, cy);
      var A2 = pt(0, 0, H, cx, cy), B2 = pt(L, 0, H, cx, cy), C2 = pt(L, W, H, cx, cy), D2 = pt(0, W, H, cx, cy);
      fT.setAttribute('points', pts([A2, B2, C2, D2]));
      fR.setAttribute('points', pts([B, C, C2, B2]));
      fL.setAttribute('points', pts([C, D, D2, C2]));
      var qd = '', qn = Math.max(4, Math.round(L / 16));       /* wide transverse quilting lines on the top face */
      for (var qi = 1; qi < qn; qi++) { var qa = pt(L * qi / qn, 0, H, cx, cy), qb = pt(L * qi / qn, W, H, cx, cy); qd += 'M' + qa[0].toFixed(1) + ' ' + qa[1].toFixed(1) + 'L' + qb[0].toFixed(1) + ' ' + qb[1].toFixed(1); }
      quilt.setAttribute('d', qd);
      var g = []; [[0, 0], [maxL, 0], [maxL, maxW], [0, maxW]].forEach(function (q) { g.push(pt(q[0], q[1], 0, maxL / 2, maxW / 2)); });
      ghost.setAttribute('points', pts(g));
      var o = 18;                                    /* dimension lines, offset from the edges */
      var nL = [-SIN, COS], nW = [SIN, COS];
      function off(p, n) { return [p[0] + n[0] * o, p[1] + n[1] * o]; }
      var dL1 = off(D, nL), dL2 = off(C, nL), dW1 = off(C, nW), dW2 = off(B, nW), dH1 = [D[0] - o, D[1]], dH2 = [D2[0] - o, D2[1]];
      function line(a, b) { return 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1); }
      dims.setAttribute('d', line(dL1, dL2) + line(dW1, dW2) + line(dH1, dH2) + line(D, dL1) + line(C, dL2) + line(C, dW1) + line(B, dW2) + line(D, dH1) + line(D2, dH2));
      put(labL, [(D[0] + C[0]) / 2, (D[1] + C[1]) / 2], nL[0] * 52, nL[1] * 40);
      put(labW, [(C[0] + B[0]) / 2, (C[1] + B[1]) / 2], nW[0] * 52, nW[1] * 40);
      put(labH, [(D[0] + D2[0]) / 2, (D[1] + D2[1]) / 2], -58, 0);
    }
    var raf = 0;
    function go(L, W, H) {
      if (raf) { window.cancelAnimationFrame(raf); raf = 0; }
      if (reduce || !window.requestAnimationFrame) { draw(L, W, H); return; }
      var f = { L: cur.L, W: cur.W, H: cur.H }, t0 = null, dur = 440;
      function step(t) {
        if (t0 === null) { t0 = t; }
        var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        draw(f.L + (L - f.L) * e, f.W + (W - f.W) * e, f.H + (H - f.H) * e);
        raf = k < 1 ? window.requestAnimationFrame(step) : 0;
      }
      raf = window.requestAnimationFrame(step);
    }

    /* state helpers */
    function sizeObj() { for (var i = 0; i < sizes.length; i++) { if (sizes[i].li === state.size) { return sizes[i]; } } return null; }
    function heightObj() { for (var i = 0; i < heights.length; i++) { if (heights[i].li === state.h) { return heights[i]; } } return null; }
    function fits(h, rk) { return !h.range || !rk || h.range === rk; }                 /* does this depth belong to the collection? */
    function heightsIn(rk) { return heights.filter(function (h) { return fits(h, rk); }); }
    function firstOfRange(r) { for (var i = 0; i < sizes.length; i++) { if (sizes[i].range === r) { return sizes[i]; } } return sizes[0]; }
    function rangeName() { for (var i = 0; i < ranges.length; i++) { if (ranges[i].key === state.range) { var nm = $('.dbs-cm', ranges[i].li); return (nm ? nm.textContent : '').replace(/^\s|\s$/g, ''); } } return ''; }

    /* Ecwid's own Height dropdown: the other collection's depths are switched off, and one that does not fit the size is cleared.
       (Ecwid itself has only the valid variations; this keeps its dropdown honest too.) */
    function enforceNative(rk) {
      var hs = findSelect(nameHeight); if (!hs || probing) { return; }
      var z = sizeObj(), key = z ? z.range : null;
      for (var i = 0; i < hs.options.length; i++) {
        var o = hs.options[i], v = parseHeight(optText(o)), ho = null;
        heights.forEach(function (h) { if (h.h === v) { ho = h; } });
        var off = !!(key && ho && ho.range && ho.range !== key);
        if (off) { if (!o.disabled) { o.disabled = true; o.setAttribute('data-ddx-off', '1'); } }
        else if (o.hasAttribute('data-ddx-off')) { o.disabled = false; o.removeAttribute('data-ddx-off'); }
      }
      var cur = hs.options[hs.selectedIndex];
      if (cur && cur.hasAttribute('data-ddx-off') && /^please\s+choose/i.test(optText(hs.options[0]))) { busy = true; try { hs.selectedIndex = 0; fire(hs, 'input'); fire(hs, 'change'); } finally { busy = false; } }
    }
    function setLab(l, cm, inn) {
      $('.dbs-cm', l).textContent = cm; $('.dbs-in', l).textContent = inn;
    }
    function render() {
      root.setAttribute('data-unit', state.unit);
      $$('.dbs-u', root).forEach(function (b) { var on = b.getAttribute('data-unit') === state.unit; b.setAttribute('aria-checked', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
      ranges.forEach(function (r) { var on = r.key === state.range; r.btn.setAttribute('aria-checked', on ? 'true' : 'false'); r.btn.tabIndex = on || (!state.range && r === ranges[0]) ? 0 : -1; });
      var shown = state.range || (ranges.length ? ranges[0].key : null);
      $$('[data-sizes]', root).forEach(function (ul) { ul.hidden = shown ? ul.getAttribute('data-sizes') !== shown : false; });
      var firstVisible = null;
      sizes.forEach(function (z) {
        var on = z.li === state.size; z.btn.setAttribute('aria-checked', on ? 'true' : 'false');
        if (!firstVisible && (!shown || z.range === shown)) { firstVisible = z; }
      });
      sizes.forEach(function (z) { z.btn.tabIndex = (z.li === state.size || (!sizeObj() && z === firstVisible)) ? 0 : -1; });
      var firstH = null;
      heights.forEach(function (h) {
        var vis = fits(h, shown); h.li.hidden = !vis;                                  /* only the depths of the chosen collection */
        if (vis && !firstH) { firstH = h; }
        var on = h.li === state.h; h.btn.setAttribute('aria-checked', on ? 'true' : 'false');
      });
      heights.forEach(function (h) { h.btn.tabIndex = (h.li === state.h || (!heightObj() && h === firstH)) ? 0 : -1; });
      enforceNative(shown);

      $$('[data-ht]', root).forEach(function (n) { var hv = heightObj(); n.className = n.className.replace(/\s*is-on/, '') + (hv && +n.getAttribute('data-ht') === hv.h ? ' is-on' : ''); });
      var z = sizeObj() || firstOfRange(shown), hin = heightsIn(shown), h = heightObj() || hin[Math.min(1, hin.length - 1)] || heights[0];
      var pending = !sizeObj() || !heightObj();
      root.setAttribute('data-pending', pending ? 'true' : 'false');
      go(z.l, z.w, h.h);
      setLab(labL, z.l + ' cm', inch(z.l) + ' in');
      setLab(labW, z.w + ' cm', inch(z.w) + ' in');
      setLab(labH, h.h + ' cm', inch(h.h) + ' in');
      s.setAttribute('aria-label', (rangeName() ? rangeName() + ' mattress, ' : 'Mattress, ') + z.w + ' by ' + z.l + ' centimetres (' + inch(z.w) + ' by ' + inch(z.l) + ' inches), ' + h.h + ' centimetres (' + inch(h.h) + ' inches) deep' + (pending ? '. Example only: choose a size and a depth.' : '.'));

      if (pending) {
        sumV.textContent = 'Select a collection, a size and a depth.';
        sumV2.textContent = 'The drawing shows an example until you choose.';
        sumSt.textContent = '';
      } else {
        sumV.textContent = (rangeName() ? rangeName() + ' · ' : '') + z.w + ' × ' + z.l + ' cm · ' + h.h + ' cm';
        sumV2.textContent = inch(z.w) + ' × ' + inch(z.l) + ' in · ' + inch(h.h) + ' in · Medium';
        if (state.unit === 'in') { var a = sumV.textContent; sumV.textContent = sumV2.textContent.replace(' · Medium', ''); sumV2.textContent = a + ' · Medium'; }
        sumSt.textContent = state.synced === 'ok' ? 'Selected in the options on this page.' : state.synced === 'nomatch' ? 'This combination is not in the options yet. Please choose it in the options on this page.' : 'Please choose the same size and depth in the options on this page.';
      }
      sumSt.setAttribute('data-state', pending ? 'none' : state.synced);
      cta.hidden = !(state.synced === 'ok' && !pending && nativeAddToBag(root));
      renderPrices();
    }

    /* ---------- prices: always read from Ecwid, never typed in ---------- */
    function pkey(z, h) { return z.w + 'x' + z.l + '|' + h.h; }
    function numOf(t) { var n = parseFloat(String(t).replace(/,/g, '').replace(/[^\d.]/g, '')); return isNaN(n) ? null : n; }
    function rawPrice() { var e = $('.details-product-price__value'); return e ? e.textContent : ''; }
    function matchSize(z) { return function (t) { var m = parseSize(t); return !!m && ((m.a === z.w && m.b === z.l) || (m.a === z.l && m.b === z.w)); }; }
    function matchHeight(h) { return function (t) { return parseHeight(t) === h.h; }; }
    function indexIn(sel, test) { for (var i = 0; i < sel.options.length; i++) { if (test(optText(sel.options[i]))) { return i; } } return -1; }
    /* Ecwid also holds the blocked combinations as Out of stock variations: a price is never taken from one, and it never goes into the tables */
    function soldOut() { var r = $('.product-details') || document.body; return !nativeAddToBag(root) && /out\s+of\s+stock|sold\s+out/i.test(r.textContent || ''); }
    function remember(p) { var z = sizeObj(), h = heightObj(); if (z && h && p && !soldOut()) { prices[pkey(z, h)] = p; } }
    function missingCombos(only) {
      var list = []; sizes.forEach(function (z) { if (only && z !== only) { return; } heightsIn(z.range).forEach(function (h) { if (!prices[pkey(z, h)] && !gone[pkey(z, h)]) { list.push({ z: z, h: h }); } }); });
      return list;
    }
    function highlightMatrix() {
      var z = sizeObj(), hh = heightObj();
      mxBtns.forEach(function (c) { c.b.setAttribute('aria-pressed', (z && hh && c.z === z && c.h === hh) ? 'true' : 'false'); });
    }
    function selectCombo(z, h) {
      if (probing) { return; }
      state.size = z.li; state.range = z.range || state.range; state.h = h.li; sync(); render();
    }
    function buildMatrix() {
      if (!mx || mx.__built) { return; }
      mx.__built = true;
      var order = ranges.length ? ranges.map(function (r) { return r.key; }) : [''];
      order.forEach(function (rk) {
        var g = el('div', 'dbs-mx-g'), rn = null;
        ranges.forEach(function (r) { if (r.key === rk) { rn = r; } });
        if (rn) { g.appendChild(el('p', 'dbs-mx-t', ($('.dbs-cm', rn.li) || {}).textContent || '')); }
        var hin = heightsIn(rk);
        var hd = el('div', 'dbs-mx-r dbs-mx-h'); hd.style.setProperty('--n', String(hin.length));
        hd.appendChild(el('span', 'dbs-mx-k', 'Width × length'));
        hin.forEach(function (h) { var hc = el('span', 'dbs-mx-s'); hc.appendChild(el('span', 'dbs-mx-cm', h.h + ' cm')); hc.appendChild(el('span', 'dbs-mx-in', inch(h.h) + ' in')); hd.appendChild(hc); });
        g.appendChild(hd);
        sizes.forEach(function (z) {
          if ((z.range || '') !== rk) { return; }
          var row = el('div', 'dbs-mx-r'), lab = el('span', 'dbs-mx-s');
          row.style.setProperty('--n', String(hin.length));
          lab.appendChild(el('span', 'dbs-mx-cm', z.w + ' × ' + z.l + ' cm')); lab.appendChild(el('span', 'dbs-mx-in', inch(z.w) + ' × ' + inch(z.l) + ' in'));
          row.appendChild(lab);
          hin.forEach(function (h) {
            var b = el('button', 'dbs-mx-b'); b.type = 'button';
            b.addEventListener('click', function () { selectCombo(z, h); });
            mxBtns.push({ z: z, h: h, b: b }); row.appendChild(b);
          });
          g.appendChild(row);
        });
        mx.appendChild(g);
      });
      loadBtn = el('button', 'dbs-loadall', 'Show every price'); loadBtn.type = 'button';
      loadBtn.addEventListener('click', function () {
        readCombos(missingCombos(), function (i, n) { loadBtn.textContent = 'Reading prices from the store… ' + i + ' of ' + n; }, function () { renderPrices(); render(); });
      });
      mx.parentNode.insertBefore(loadBtn, mxNote || mx.nextSibling); loadBtn.hidden = true;
      window.setTimeout(function auto(n) {
        n = n || 0;
        if (probing || tvOn() || (window.__ddProbe && window.__ddProbe !== 'dbs')) { wasTv = wasTv || tvOn(); window.setTimeout(function () { auto(n); }, 1000); return; }     /* while the television is on it reads the prices, not this selector */
        if (wasTv) { wasTv = false; if (typeof fromNative === 'function') { fromNative(); } }                                                                                         /* back in the Standard view: take over Ecwid's current selection */
        if (missingCombos().length && n < 4) { loadBtn.click(); window.setTimeout(function () { auto(n + 1); }, 1200); }
      }, document.getElementById('ddtv-pointer') ? 5000 : 1500);   /* every price is read once, so none is hidden behind a button */
    }
    function renderPrices() {
      sizes.forEach(function (z) {
        if (!z.pr) { return; }
        var best = '', bestN = null, n = 0, same = true, first = '';
        heightsIn(z.range).forEach(function (h) {
          var p = prices[pkey(z, h)]; if (!p) { return; }
          n++; if (!first) { first = p; } else if (p !== first) { same = false; }
          var v = numOf(p); if (v !== null && (bestN === null || v < bestN)) { bestN = v; best = p; }
        });
        z.pr.hidden = !best; z.pr.textContent = best ? ((n > 1 && !same ? 'from ' : '') + best) : '';
      });
      var sz = sizeObj();
      heights.forEach(function (h) {
        if (!h.pr) { return; }
        var p = sz && fits(h, sz.range) ? prices[pkey(sz, h)] : ''; h.pr.hidden = !p; h.pr.textContent = p || '';
      });
      var known = 0;
      mxBtns.forEach(function (c) {
        var p = prices[pkey(c.z, c.h)]; if (p) { known++; }
        c.b.textContent = gone[pkey(c.z, c.h)] ? 'Not available' : (p || '…'); c.b.disabled = !!gone[pkey(c.z, c.h)]; c.b.setAttribute('data-known', p ? 'true' : 'false');
        c.b.setAttribute('aria-label', c.z.w + ' by ' + c.z.l + ' centimetres, ' + c.h.h + ' centimetres deep' + (p ? ', ' + p : ': reading the price from the store'));
      });
      var nGone = 0; mxBtns.forEach(function (c) { if (gone[pkey(c.z, c.h)]) { nGone++; } });
      if (loadBtn) { loadBtn.hidden = true; }
      if (mxNote) { mxNote.textContent = known ? 'These prices are read from the store, not typed into this page.' : 'Reading every price from the store…'; }
      highlightMatrix();
    }
    /* Select each combination in Ecwid's own dropdowns, wait for Ecwid's price to change, remember it, then put the
       customer's selection back. Ecwid changes its price in one step, 250 to 480 ms after the change. */
    function readCombos(list, progress, finish, tries) {
      var ss = findSelect(nameSize), hs = findSelect(nameHeight), buy = nativeAddToBag(root);
      list = list.filter(function (c) { return ss && hs && indexIn(ss, matchSize(c.z)) > -1 && indexIn(hs, matchHeight(c.h)) > -1; });
      if (window.__ddProbe && window.__ddProbe !== 'dbs' && (tries || 0) < 90) { window.setTimeout(function () { readCombos(list, progress, finish, (tries || 0) + 1); }, 700); return; }   /* one reader at a time */
      if (probing || !ss || !hs || !buy || !list.length) { if (finish) { finish(false); } return; }
      window.__ddProbe = 'dbs'; probing = true; root.setAttribute('data-probing', 'true'); root.setAttribute('aria-busy', 'true');
      var box = $('.details-product-price'), blocks = [ss, hs].map(function (s0) { return s0.closest ? s0.closest('.details-product-option') : null; });
      var keep = { s: ss.selectedIndex, h: hs.selectedIndex, raw: rawPrice(), vis: box ? box.style.visibility : '', pe: buy.style.pointerEvents, bp: blocks.map(function (x) { return x ? x.style.pointerEvents : ''; }) };
      if (box) { box.style.visibility = 'hidden'; }
      buy.style.pointerEvents = 'none';
      blocks.forEach(function (x) { if (x) { x.style.pointerEvents = 'none'; } });
      busy = true;
      var i = 0;
      function leave() {
        if (box) { box.style.visibility = keep.vis; }
        buy.style.pointerEvents = keep.pe;
        blocks.forEach(function (x, k) { if (x) { x.style.pointerEvents = keep.bp[k]; } });
        busy = false; probing = false; window.__ddProbe = 0; root.setAttribute('data-probing', 'false'); root.removeAttribute('aria-busy');
        if (finish) { finish(true); }
      }
      function restore() {
        var s2 = findSelect(nameSize), h2 = findSelect(nameHeight);
        try {
          if (s2 && s2.selectedIndex !== keep.s) { s2.selectedIndex = keep.s; fire(s2, 'input'); fire(s2, 'change'); }
          if (h2 && h2.selectedIndex !== keep.h) { h2.selectedIndex = keep.h; fire(h2, 'input'); fire(h2, 'change'); }
        } catch (e4) { /* leave the dropdowns as they are */ }
        var w = 0;                                    /* keep Ecwid's price hidden until it shows the customer's price again */
        (function settle() { if (rawPrice() === keep.raw || w >= 1200) { leave(); return; } w += 40; window.setTimeout(settle, 40); }());
      }
      function next() {
        if (i >= list.length) { restore(); return; }
        var c = list[i++], s2 = findSelect(nameSize), h2 = findSelect(nameHeight);
        if (!s2 || !h2) { restore(); return; }
        var zi = indexIn(s2, matchSize(c.z)), hi = indexIn(h2, matchHeight(c.h)), before = rawPrice(), t = 0;
        s2.selectedIndex = zi; h2.selectedIndex = hi;
        fire(s2, 'input'); fire(s2, 'change'); fire(h2, 'input'); fire(h2, 'change');
        (function wait() {
          var raw = rawPrice(), p = readPrice();
          if ((raw !== before && p) || t >= 900) {      /* changed, or (same price as the last one) waited long enough */
            if (p && soldOut()) { gone[pkey(c.z, c.h)] = 1; } else if (p) { prices[pkey(c.z, c.h)] = p; }
            if (progress) { progress(i, list.length); }
            renderPrices(); next(); return;
          }
          t += 25; window.setTimeout(wait, 25);
        }());
      }
      next();
    }
    /* after the customer has chosen a size and a height, also read the price of the other height of that size */
    function readMissingForSize() {
      var z = sizeObj(); if (!z || probing) { return; }
      var list = missingCombos(z); if (!list.length) { return; }
      window.setTimeout(function () { readCombos(list, null, function () { renderPrices(); render(); }); }, 150);
    }

    /* push the choice into Ecwid's dropdowns, then show Ecwid's price */
    /* Ecwid updates its price a moment after the dropdown changes: wait until the price has changed and settled
       (or, when the new price equals the old one, until enough time has passed) before showing it */
    var poll = 0;
    function pricePoll(before, last, t) {
      if (t === 0 && poll) { window.clearTimeout(poll); }
      var p = readPrice();
      if (p && state.synced === 'ok' && p !== before) { sumPrice.textContent = p; sumRow.setAttribute('data-has-price', 'true'); poll = 0; remember(p); renderPrices(); readMissingForSize(); return; }
      if (p && state.synced === 'ok' && p === before && t >= 800) { sumPrice.textContent = p; sumRow.setAttribute('data-has-price', 'true'); poll = 0; remember(p); renderPrices(); readMissingForSize(); return; }
      if (t < 2400) { poll = window.setTimeout(function () { pricePoll(before, p, t + 40); }, 40); }
      else { sumPrice.textContent = ''; sumRow.setAttribute('data-has-price', 'false'); poll = 0; }
    }
    function sync() {
      var z = sizeObj(), h = heightObj();
      var ss = findSelect(nameSize), hs = findSelect(nameHeight), ok = true, any = false, before = readPrice();
      busy = true;
      try {
        if (z && ss) { any = true; ok = setSelect(ss, function (t) { var m = parseSize(t); return !!m && ((m.a === z.w && m.b === z.l) || (m.a === z.l && m.b === z.w)); }) && ok; }
        if (h && hs) { any = true; ok = setSelect(hs, function (t) { var m = parseHeight(t); return m === h.h; }) && ok; }
      } finally { busy = false; }
      var haveBoth = z && h && ss && hs;
      state.synced = !any ? 'none' : (ok && haveBoth ? 'ok' : (ok ? 'none' : 'nomatch'));
      if (state.synced === 'ok') { pricePoll(before, '', 0); } else { sumPrice.textContent = ''; sumRow.setAttribute('data-has-price', 'false'); }
    }
    function choose(kind, it) {
      if (probing) { return; }
      if (kind === 'range') {
        state.range = it.key;
        var z = sizeObj(); if (!z || z.range !== it.key) { state.size = null; }
        var hq = heightObj(); if (hq && !fits(hq, it.key)) { state.h = null; }
      } else if (kind === 'size') {
        state.size = it.li; state.range = it.range || state.range;
        var hq2 = heightObj(); if (hq2 && !fits(hq2, state.range)) { state.h = null; }
      }
      else { state.h = it.li; }
      sync(); render();
      openPanel(kind === 'range' ? 'size' : (!state.h ? 'height' : (!state.size ? 'size' : (kind === 'height' ? 'height' : 'size'))));   /* complete the configuration: show the other choice */
    }

    /* events: click and arrow keys on every radio group */
    function wire(items, kind) {
      items.forEach(function (it) {
        it.btn.addEventListener('click', function () { choose(kind, it); });
        it.btn.addEventListener('keydown', function (e) {
          var k = e.key || e.keyCode, dir = 0;
          if (k === 'ArrowRight' || k === 'ArrowDown' || k === 39 || k === 40) { dir = 1; }
          else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 37 || k === 38) { dir = -1; }
          else if (k === 'Home') { dir = -99; } else if (k === 'End') { dir = 99; } else { return; }
          var list = items.filter(function (x) { return !x.li.hidden && !x.li.parentNode.hidden; });
          var i = list.indexOf(it), n = dir === -99 ? 0 : dir === 99 ? list.length - 1 : (i + dir + list.length) % list.length;
          e.preventDefault(); list[n].btn.focus(); choose(kind, list[n]);
        });
      });
    }
    wire(ranges, 'range'); wire(sizes, 'size'); wire(heights, 'height');

    /* follow the customer when they use Ecwid's own dropdowns */
    function fromNative() {
      if (busy) { return; }
      var ss = findSelect(nameSize), hs = findSelect(nameHeight), changed = false;
      var m = ss ? parseSize(selectedText(ss)) : null;
      if (m) { sizes.forEach(function (z) { if ((m.a === z.w && m.b === z.l) || (m.a === z.l && m.b === z.w)) { state.size = z.li; state.range = z.range || state.range; changed = true; } }); }
      var hv = hs ? parseHeight(selectedText(hs)) : null;
      if (hv !== null) { heights.forEach(function (h) { if (h.h === hv) { state.h = h.li; changed = true; } }); }
      var zq = sizeObj(), hq3 = heightObj(); if (zq && hq3 && !fits(hq3, zq.range)) { state.h = null; changed = true; }
      if (changed) { openPanel(m ? 'size' : 'height'); state.synced = (sizeObj() && heightObj() && ss && hs) ? 'ok' : 'none'; if (state.synced === 'ok') { pricePoll(readPrice(), '', 0); } render(); }
    }
    document.addEventListener('change', function (e) { var t = e.target; if (tvOn() || (window.__ddProbe && window.__ddProbe !== 'dbs')) { return; } if (t && t.tagName === 'SELECT' && t.closest && t.closest('.details-product-option')) { fromNative(); } }, true);

    root.className += ' dbs--on';
    openPanel(panels.length ? panels[0].key : '');
    var h0 = heightsIn(ranges.length ? ranges[0].key : null); draw(big.l, big.w, (h0[Math.min(1, h0.length - 1)] || heights[0]).h);
    fromNative();
    buildMatrix();
    render();
  }

  /* ---------- zoom: the photographs of the gallery, large, on a matte white veil (no frame, no colour) ---------- */
  var zoomOn = null;
  function zoomOpen(list, start) {
    if (zoomOn) { return; }
    var i = start, prevFocus = document.activeElement, html = document.documentElement, was = html.style.overflow;
    var v = el('div'); v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Photographs, enlarged');
    v.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.985);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font-family:DBJChillax,system-ui,sans-serif;color:#504A51';
    var im = el('img'); im.style.cssText = 'display:block;max-width:min(94vw,1500px);max-height:84vh;width:auto;height:auto;object-fit:contain;border:0;border-radius:0;box-shadow:none;margin:0;touch-action:pan-y';
    var cap = el('p'); cap.style.cssText = 'position:absolute;left:0;right:0;bottom:18px;margin:0;text-align:center;font-size:15px;line-height:1.4;font-weight:600;letter-spacing:.02em';
    function btn(lbl, path, pos, text) {
      var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', lbl);
      b.style.cssText = 'position:absolute;' + pos + ';' + (text ? 'min-width:46px;padding:0 18px;gap:8px;font:600 16px/1 inherit;' : 'width:46px;padding:0;') + 'height:46px;border-radius:10px;border:1px solid ' + (text ? '#504A51' : 'rgba(80,74,81,.18)') + ';background:' + (text ? '#504A51' : '#fff') + ';color:' + (text ? '#fff' : '#504A51') + ';display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 12px rgba(80,74,81,.10)';
      b.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>' + (text ? '<span>' + text + '</span>' : '');
      return b;
    }
    var bc = btn('Close', 'M6 6l12 12M18 6L6 18', 'right:18px;top:18px', 'Close'), bp = btn('Previous photograph', 'M15 5l-7 7 7 7', 'left:18px;top:50%;margin-top:-23px'), bn = btn('Next photograph', 'M9 5l7 7-7 7', 'right:18px;top:50%;margin-top:-23px');
    [im, cap, bc, bp, bn].forEach(function (n) { v.appendChild(n); });
    function show(k) { i = (k + list.length) % list.length; im.src = list[i].src; im.alt = list[i].alt; cap.textContent = list[i].label + ' · ' + (i + 1) + ' of ' + list.length; }
    function close() { document.removeEventListener('keydown', key, true); if (v.parentNode) { v.parentNode.removeChild(v); } html.style.overflow = was; zoomOn = null; if (prevFocus && prevFocus.focus) { try { prevFocus.focus({ preventScroll: true }); } catch (e6) { /* ok */ } } }
    function key(e) { var k = e.key; if (k === 'Escape') { e.preventDefault(); close(); } else if (k === 'ArrowRight') { e.preventDefault(); show(i + 1); } else if (k === 'ArrowLeft') { e.preventDefault(); show(i - 1); } }
    bc.addEventListener('click', close); bp.addEventListener('click', function () { show(i - 1); }); bn.addEventListener('click', function () { show(i + 1); });
    v.addEventListener('click', function (e) { if (e.target === v) { close(); } });
    var x0 = null;
    v.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    v.addEventListener('pointerup', function (e) { if (x0 !== null && Math.abs(e.clientX - x0) > 50) { show(i + (e.clientX < x0 ? 1 : -1)); } x0 = null; });
    document.addEventListener('keydown', key, true);
    html.style.overflow = 'hidden'; document.body.appendChild(v); zoomOn = v; show(i);
    try { bc.focus({ preventScroll: true }); } catch (e7) { /* ok */ }
  }

  /* ---------- picture carousel ([data-dbg]): the slides already swipe by CSS scroll-snap; this adds dots, mouse drag and arrow keys ---------- */
  function initCarousel(fig) {
    if (fig.__dbg) { return; }
    var v = $('.dbj-car__v', fig), slides = $$('.dbj-car__s', fig), d = $('.dbj-car__d', fig);
    if (!v || slides.length < 2 || !d) { return; }
    fig.__dbg = 1;
    var dots = [], raf = 0;
    function cur() { return Math.max(0, Math.min(slides.length - 1, Math.round(v.scrollLeft / (v.clientWidth || 1)))); }
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      var x = i * v.clientWidth;
      try { v.scrollTo({ left: x, behavior: reduce ? 'auto' : 'smooth' }); } catch (e5) { v.scrollLeft = x; }
    }
    function mark() {
      var n = cur();
      dots.forEach(function (b, k) { b.className = 'dbj-car__dot' + (k === n ? ' on' : ''); b.setAttribute('aria-current', k === n ? 'true' : 'false'); });
    }
    slides.forEach(function (s, i) {
      var b = el('button', 'dbj-car__dot'); b.type = 'button'; b.setAttribute('aria-label', 'Picture ' + (i + 1) + ' of ' + slides.length);
      b.addEventListener('click', function () { go(i); });
      d.appendChild(b); dots.push(b);
    });
    v.addEventListener('scroll', function () { if (!raf) { raf = window.requestAnimationFrame(function () { raf = 0; mark(); }); } }, { passive: true });
    v.addEventListener('keydown', function (e) {
      var k = e.key || e.keyCode;
      if (k === 'ArrowRight' || k === 39) { e.preventDefault(); go(cur() + 1); } else if (k === 'ArrowLeft' || k === 37) { e.preventDefault(); go(cur() - 1); }
    });
    /* mouse drag (touch and trackpads scroll natively) */
    var drag = null;
    v.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button !== 0) { return; } drag = { x: e.clientX, s: v.scrollLeft, moved: false }; });
    window.addEventListener('pointermove', function (e) {
      if (!drag) { return; }
      var dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 4) { drag.moved = true; v.__moved = true; v.className += ' dbj-drag'; }
      if (drag.moved) { v.scrollLeft = drag.s - dx; }
    });
    window.addEventListener('pointerup', function () {
      if (!drag) { return; }
      var was = drag.moved; drag = null;
      if (was) { v.className = v.className.replace(/\s*dbj-drag/, ''); go(cur()); }
    });
    /* a click (not a drag) on a picture opens it large */
    function zoomList() { return slides.map(function (sl) { var im = $('img', sl), lb = $('.dbj-car__c', sl); return { src: im.getAttribute('src'), alt: im.getAttribute('alt') || '', label: lb ? lb.textContent : '' }; }); }
    v.addEventListener('click', function (e) { if (v.__moved) { v.__moved = false; return; } var sl = e.target.closest ? e.target.closest('.dbj-car__s') : null; if (sl) { zoomOpen(zoomList(), slides.indexOf(sl)); } });
    var zb = el('button', 'dbj-car__z'); zb.type = 'button'; zb.setAttribute('aria-label', 'Enlarge the pictures');
    zb.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M10.5 8v5M8 10.5h5"/></svg>';
    zb.addEventListener('click', function () { zoomOpen(zoomList(), cur()); });
    fig.appendChild(zb);
    fig.className += ' dbj-car--on';
    mark();
  }

  /* ---------- start: after Ecwid has rendered the page; bounded polling, no observers ---------- */
  var timer = 0;
  function scan() { $$('[data-dbs]').forEach(init); $$('[data-dbg]').forEach(initCarousel); }
  function kick() {
    if (timer) { window.clearInterval(timer); }
    var n = 0; scan();
    timer = window.setInterval(function () { n++; scan(); if (n > 40) { window.clearInterval(timer); timer = 0; } }, 300);
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', kick); } else { kick(); }
  var tries = 0;
  (function hook() {
    if (window.Ecwid && window.Ecwid.OnPageLoaded && window.Ecwid.OnPageLoaded.add) { window.Ecwid.OnPageLoaded.add(function () { kick(); }); return; }
    if (tries++ < 50) { window.setTimeout(hook, 200); }
  }());
}());
