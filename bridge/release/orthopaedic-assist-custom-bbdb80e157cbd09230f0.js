/* Custom Made: the owner's statement beside the shop's own selectors and its Add to Bag, on every mattress and topper and every screen, phones included. The shop's label "In stock" reads "Made to order" there (any other
   label, such as "Out of stock", stays; pillows keep theirs). No option, price or button is touched. The words of each product come from custom/words.py. Loaded as an "assist" file beside the television and on phones. ?ddtv=off: nothing. */
(function (w, d) {
  if (/[?&]ddtv=off\b/.test(w.location.search) || w.__ddCustom) return; w.__ddCustom = 1;
  var W = {"831592302": ["mattress", "size, depth, firmness and cover", "#42423A", "#E5E3D4"], "775209252": ["mattress and topper", "size, depth, firmness mix and covers", "#382F2A", "#F1E7DC"], "644897086": ["mattress", "size, depth, firmness and cover", "#154963", "#D8E9F4"], "775209253": ["mattress and topper", "size, firmness mix and covers", "#26445B", "#E2F0FA"], "644846882": ["mattress", "size, depth and cover", "#3C2313", "#E7E3E2"], "644710849": ["mattress", "size, depth, firmness and cover", "#234C68", "#DDEBED"], "830495507": ["mattress", "size, depth, firmness and cover", "#134A70", "#DCECF7"], "876311857": ["mattress", "size and depth", "#1F5A8A", "#E1EFFA"], "647618428": ["topper", "size, height, firmness and cover", "#154963", "#D8E9F4"], "644988233": ["topper", "size, height, firmness mix and cover", "#154963", "#D8E9F4"], "830537767": ["topper", "size, height and cover", "#134A70", "#DCECF7"], "645573429": ["topper", "size and height", "#234C68", "#DDEBED"]};   /* product id: [what it is, what it is made to, ink, ground] */
  var SEAL = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17.5L17.5 3 21 6.500 6.500 21z"/><path d="M7 13.500l1.800 1.800M10 10.500l2.600 2.600M13 7.500l1.800 1.800"/></svg>';
  var CSS = '.ddcm{--k:#003B60;--p:#EEF5F9;color:var(--k)!important;font-family:var(--f,inherit)!important;text-align:left!important;box-sizing:border-box!important}.ddcm *{box-sizing:border-box!important;font-family:inherit!important;color:inherit!important;margin:0!important;letter-spacing:normal!important;text-transform:none!important}' +
    '.ddcm.t{display:flex!important;gap:11px!important;align-items:flex-start!important;margin:4px 0 18px!important;padding:12px 13px!important;border-radius:12px!important;background:var(--p)!important;border-left:3px solid var(--k)!important}.ddcm.t svg{flex:none!important;margin-top:1px!important}' +
    '.ddcm.t b{display:block!important;font-size:17px!important;line-height:1.25!important;font-weight:700!important}.ddcm.t p{font-size:14px!important;line-height:1.45!important;margin-top:4px!important}' +
    '.ddcm.b{margin:0 0 10px!important;font-size:14px!important;line-height:1.45!important}.ddcm.b b{font-weight:700!important}';
  function open() {   /* a choice of the shop that is not made yet */
    return [].some.call(d.querySelectorAll('.details-product-option'), function (o) { var s = o.querySelector('select'), r = o.querySelectorAll('input[type=radio]');
      return s ? s.selectedIndex < 0 || /^\s*please\s+choose/i.test((s.options[s.selectedIndex] || {}).text || '') : r.length ? ![].some.call(r, function (x) { return x.checked; }) : false; });
  }
  function put(cls, at, html, col, f) {
    var e = d.querySelector('.ddcm.' + cls); if (!e) { e = d.createElement('div'); e.className = 'ddcm ' + cls; }
    if (e.nextElementSibling !== at) at.parentNode.insertBefore(e, at);
    if (e.__h !== html) { e.__h = html; e.innerHTML = html; }
    if (col[0]) e.style.setProperty('--k', col[0]); if (col[1]) e.style.setProperty('--p', col[1]); if (f) e.style.setProperty('--f', f);
  }
  var MADE = 'Made to order', was = null;
  function label(n) {   /* the shop's own words are changed in place, so that it can still write its other labels; given back on every other product */
    var e, t; if (!n) { if (was && was.data === MADE) was.data = was.__in; was = null; return; }
    e = n.querySelector('.details-product-purchase__place span'); t = e && e.firstChild; while (t && !(t.nodeType === 3 && t.data.trim())) t = t.nextSibling;   /* empty pieces of text stand around it */
    if (t && /^\s*in stock\s*$/i.test(t.data)) { t.__in = t.data; t.data = MADE; was = t; }
  }
  function tick() {
    var n = d.querySelector('[class*="ecwid-productBrowser-ProductPage-"]'), m = n && /ProductPage-(\d+)/.exec(n.className), X = m && W[m[1]], old, o, a, t, f, col;
    label(X && n); if (!X) { old = d.querySelectorAll('.ddcm'); [].forEach.call(old, function (e) { e.parentNode.removeChild(e); }); return; }
    a = n.querySelector('#ddtv-pointer');   /* a page with no television (the Ambient topper): never held back, and on a computer its own text already says Custom Made */
    if (a && !/-tv-/.test(a.getAttribute('data-ddtv-tv') || '')) { d.documentElement.classList.add('ddtv-go'); if (Math.min(w.screen.width, w.screen.height) >= 600) return; }
    if (!d.getElementById('ddcm-css')) { t = d.createElement('style'); t.id = 'ddcm-css'; t.textContent = CSS; d.head.appendChild(t); }
    o = n.querySelector('.details-product-option'); a = n.querySelector('.details-product-purchase__add-to-bag'); col = [X[2], X[3]];
    t = o && o.querySelector('.product-details-module__title'); f = t ? w.getComputedStyle(t).fontFamily : '';
    if (o) put('t', o, SEAL + '<div><b>Custom Made for You</b><p>One ' + X[0] + ', for one home: yours. We make it after you order, to the ' + X[1] + ' you choose.</p></div>', col, f);
    if (a) put('b', a, open() ? '<b>Custom Made.</b> Complete your choices and we make your ' + X[0] + ' to them.' : '<b>Custom Made to your choices.</b> Please check them once more: this is how we make your ' + X[0] + '.', col, f);
  }
  function safe() { try { tick(); } catch (e) { /* the shop stays as it is */ } }
  d.addEventListener('change', function () { setTimeout(safe, 0); }, true); w.setInterval(safe, 600); safe();
})(window, document);
