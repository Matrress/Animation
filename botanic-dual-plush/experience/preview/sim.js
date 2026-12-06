/* LIVE PREVIEW ONLY — a simulated Ecwid storefront for the Botanic Dual Plush test product.
   It imitates the parts of Ecwid the real television and phone layer talk to: the five option dropdowns (same texts, same
   price modifiers as the shop on the day of the snapshot), the price Ecwid shows, Ecwid's own Add to Bag button and the
   Ecwid JS events. Nothing here talks to a server: no order, no payment, no cart in the real shop. */
(function (w, d) {
  'use strict';
  var P = w.__SIM, cbs = { page: [], opt: [], cart: [] }, bag = [];
  var mode = (/[?&]mode=(tv|phone|std)\b/.exec(location.search) || [, 'tv'])[1];
  if (mode === 'phone') {   // the phone layer starts only on a phone-sized screen: the preview frame tells it so
    try { ['width', 'availWidth'].forEach(function (k) { Object.defineProperty(w.screen, k, { get: function () { return 390; } }); });
      ['height', 'availHeight'].forEach(function (k) { Object.defineProperty(w.screen, k, { get: function () { return 844; } }); }); } catch (e) {}
  }
  function money(n) { var s = String(Math.round(n)); return '£' + (s.length > 3 ? s.slice(0, -3) + ' ' + s.slice(-3) : s); }
  function sels() { return [].slice.call(d.querySelectorAll('.details-product-option select')); }
  function total() { var t = P.base; sels().forEach(function (s, i) { var c = P.options[i].choices[s.selectedIndex - 1]; if (c) t += c.priceModifier; }); return t; }
  function missing() { return sels().map(function (s, i) { return s.selectedIndex > 0 ? null : P.options[i].name; }).filter(Boolean); }
  function refresh() {
    var t = total(); d.querySelector('.details-product-price__value').textContent = money(t);
    sels().forEach(function (s) { var f = s.closest('.form-control'); f.classList.toggle('form-control--empty', s.selectedIndex < 1); f.querySelector('.form-control__text').value = s.selectedIndex > 0 ? s.options[s.selectedIndex].text : ''; });
  }
  function fire(list, arg) { list.slice().forEach(function (f) { try { f(arg); } catch (e) { console.error(e); } }); }
  function toast(m) { var t = d.getElementById('sim-toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 4200); }
  function drawBag() { d.getElementById('sim-count').textContent = bag.length;
    d.getElementById('sim-lines').innerHTML = bag.length ? bag.map(function (b, i) { return '<li><b>Botanic Dual Plush (test)</b><span>' + b.lines.map(function (l) { return l.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }).join('<br>') + '</span><em>' + money(b.price) + '</em><button type="button" data-rm="' + i + '">Remove</button></li>'; }).join('') : '<li class="none">Your simulated bag is empty.</li>'; }
  w.Ecwid = {
    OnPageLoaded: { add: function (f) { cbs.page.push(f); setTimeout(function () { f({ type: 'PRODUCT', productId: P.productId }); }, 60); } },
    OnProductSelectedOptionsChanged: { add: function (f) { cbs.opt.push(f); } },
    OnCartChanged: { add: function (f) { cbs.cart.push(f); } },
    getTrackingConsent: function () { return { userResponse: 'UNDEFINED' }; },   // no consent given in the preview: analytics stays in memory only
    openPage: function (p) { if (p === 'cart') { drawBag(); d.getElementById('sim-cart').hidden = false; } }
  };
  d.addEventListener('change', function (e) { if (e.target.matches && e.target.matches('.details-product-option select')) { refresh(); fire(cbs.opt, {}); } }, true);
  d.addEventListener('click', function (e) {
    var b = e.target.closest('.sim-bag');
    if (b) { var m = missing(); if (m.length) { toast('Please choose: ' + m.join(', ')); return; }
      bag.push({ lines: sels().map(function (s, i) { return P.options[i].name + ': ' + s.value; }), price: total() });
      drawBag(); fire(cbs.cart, { productsQuantity: bag.length }); toast('Added to the simulated bag. No order is created in the preview.'); return; }
    var rm = e.target.closest('[data-rm]'); if (rm) { bag.splice(+rm.getAttribute('data-rm'), 1); drawBag(); fire(cbs.cart, { productsQuantity: bag.length }); return; }
    if (e.target.closest('#sim-open-bag')) { w.Ecwid.openPage('cart'); return; }
    if (e.target.closest('#sim-close') || e.target.id === 'sim-cart') { d.getElementById('sim-cart').hidden = true; return; }
    if (e.target.closest('#sim-checkout')) toast('Checkout is switched off in the preview. In the shop, Ecwid takes over from here.');
  });
  refresh(); drawBag();
  var src = mode === 'tv' || mode === 'std' ? P.tv : mode === 'phone' ? P.phone : null;   // Revision 05: the Standard tab loads the television too and opens its standard view, which is where the live selectors, the gallery and the topic bar belong
  d.documentElement.setAttribute('data-sim-mode', mode);
  if (src) { var s = d.createElement('script'); s.src = src; d.body.appendChild(s); }
  /* PREVIEW ONLY. Safari plays a film only from a host that answers HTTP range requests; the preview's file host may not. So here each film is
     fetched once and played from memory. The shop's own media host (media.divinedunlop.com) is a normal web server and needs none of this. */
  function pv(v) {
    if (v.__pv || !w.fetch || !w.URL) return;
    var rc = v.getBoundingClientRect(); if (rc.bottom < -w.innerHeight || rc.top > w.innerHeight * 2.5) return;   // only films near the screen
    var u = v.currentSrc || v.getAttribute('src') || (v.querySelector('source') || {}).src; if (!u || /^(blob|data):/.test(u) || !/\.mp4(\?|#|$)/.test(u)) return; v.__pv = 1;
    fetch(u).then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) {
      if (!b) return; var play = !v.paused || v.autoplay, t = v.currentTime || 0; v.removeAttribute('src');
      [].slice.call(v.querySelectorAll('source')).forEach(function (x) { x.parentNode.removeChild(x); });
      v.src = URL.createObjectURL(b); try { v.load(); v.currentTime = t; } catch (e) {} if (play) { var r = v.play(); if (r && r.catch) r.catch(function () {}); }
    }).catch(function () { v.__pv = 0; });
  }
  function pvAll(root) { try { [].slice.call(root.querySelectorAll('video')).forEach(pv); } catch (e) {} }
  setInterval(function () { pvAll(d); var h = d.getElementById('ddtv-experience'); if (h && h.shadowRoot) pvAll(h.shadowRoot); }, 700);
})(window, document);
