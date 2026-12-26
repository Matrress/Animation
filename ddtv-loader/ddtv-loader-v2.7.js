/* Divine DunlopDreams Experience TV site loader, version 2.7 (one loader for every model).
   Changes from 2.6, everything else is the same code path:
   1. Model registry: Bio Comfort (live 644897086, test 881153238) and Bio Comfort Dual Plush (live 775209253) are added.
      Each model carries the colour of the quiet field shown while its television loads (Botanic and Baby keep #f7f7ee).
   2. A pointer on channel "test" loads only for a visitor who opened the page with ?ddtv=test, on a live product too.
      This lets a new model be checked on its live product before anyone else sees it. Live pointers work exactly as before.
   3. A product page whose description is drawn without a pointer is given back at once (2.6 kept it hidden up to ~25 s),
      so listing a model before its description carries a pointer never hides that product page.
   4. A page once given back stays shown until the visitor leaves the listed products. In 2.6 the page watcher could hide it
      again for 30 s when Ecwid drew the product and announced the page in the same step.
   ?ddtv=off switches everything off. Only file names of the form <model prefix><name>-<20 hex>.js from the media host load. */
(function (w, d) {
  var B = 'https://media.divinedunlop.com/ddtv/',
    F = '#f7f7ee',
    BIO = 'linear-gradient(180deg,#F5FAFD 0%,#FFFFFF 55%,#F4F9FC 100%)',
    M = {
      'botanic': { p: 'botanic-', l: [831592302], t: [876405767], c: F },
      'botanic-dual-plush': { p: 'botanic-dual-plush-', l: [775209252], t: [881185369], c: F },
      'baby': { p: 'baby-', l: [], t: [876311857], c: F },
      'bio-comfort': { p: 'bio-comfort-', l: [644897086], t: [881153238], c: BIO },
      'bio-comfort-dual-plush': { p: 'bio-comfort-dual-plush-', l: [775209253], t: [], c: BIO }
    },
    NAME = /^[a-z][a-z0-9-]{0,45}-[0-9a-f]{20}\.js$/, MODEL = /^[a-z0-9-]{1,40}$/,
    q = w.location.search, s = w.screen || {}, H, tm, on = 0, done = 0, seq = 0, seen = {}, ST, i;
  if (/[?&]ddtv=off\b/.test(q) || w.__ddtvLoader) return;
  w.__ddtvLoader = 1; w.__ddtvLoaderVersion = '2.7';
  try { if (/[?&]ddtv=test\b/.test(q)) w.sessionStorage.setItem('ddtvTest', '1'); } catch (e) {}
  function testOn() { try { return w.sessionStorage.getItem('ddtvTest') === '1'; } catch (e) { return false; } }
  function ids() { var r = [], m; for (m in M) if (M.hasOwnProperty(m)) r = r.concat(M[m].l, testOn() ? M[m].t : []); return r; }
  function modelOf(id) { var m; for (m in M) if (M.hasOwnProperty(m) && (M[m].l.indexOf(id) >= 0 || M[m].t.indexOf(id) >= 0)) return m; return null; }
  function allowed(m, id) { return M.hasOwnProperty(m) && (M[m].l.indexOf(id) >= 0 || (testOn() && M[m].t.indexOf(id) >= 0)); }
  function ph() { var p = Math.min(s.width || 9999, s.height || 9999) < 600; if (/[?&]ddtv=tv\b/.test(q)) p = false; if (/[?&]ddtv=phone\b/.test(q)) p = true; return p; }
  function free() { clearTimeout(tm); done = 1; if (H) H.classList.add('ddtv-go'); }
  function arm() { if (H && !ph() && !done) H.classList.remove('ddtv-go'); }
  function see() {
    var f = 0, L = ids();
    for (i = 0; i < L.length; i++) if (d.getElementsByClassName('ecwid-productBrowser-ProductPage-' + L[i]).length) f = 1;
    if (f && !on) { on = 1; arm(); clearTimeout(tm); if (!done) tm = setTimeout(free, 30000); } else if (!f && on) { on = 0; done = 0; clearTimeout(tm); arm(); }
    if (on && d.getElementById('ddtv-experience')) free();
  }
  function sel(L, x) { return L.map(function (k) { return 'html:not(.ddtv-go):has(.ecwid-productBrowser-ProductPage-' + k + ') ' + x; }).join(); }
  function early() {
    var L = ids(), css = sel(L, ':is(.product-details__top,.product-details__product-title)') + '{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%)!important;opacity:0!important}' +
      sel(L, '#tile-product-details .ins-tile__wrap') + '{margin-top:14px!important}' +
      sel(L, '.product-details') + '{visibility:hidden;max-height:min(120vh,1250px);overflow:hidden}', byC = {}, k, m;
    for (i = 0; i < L.length; i++) { m = modelOf(L[i]); k = M[m].c; (byC[k] = byC[k] || []).push(L[i]); }
    for (k in byC) if (byC.hasOwnProperty(k)) css += sel(byC[k], '.product-details::before') + '{content:"";display:block;visibility:visible;min-height:min(100vh,1100px);border-radius:14px;background:' + k + '}';
    return css;
  }
  ST = d.createElement('style'); ST.id = 'ddtv-early'; ST.textContent = early();
  (function ini() {
    if (!d.documentElement) return setTimeout(ini, 5);
    H = d.documentElement; (d.head || H).appendChild(ST);
    if (ph()) free();
    new MutationObserver(see).observe(H, { childList: true, subtree: true });
    see();
  })();
  function pg() { var n = d.querySelector('[class*="ecwid-productBrowser-ProductPage-"]'), m = n && /ProductPage-(\d+)/.exec(n.className); return m ? { n: n, id: +m[1] } : null; }
  function drawnWithout(n) { var x = n.querySelector('.product-details__description'); return !!(x && (x.textContent || '').replace(/\s+/g, '').length > 40); }
  function use(e, id) {
    var a = function (k) { return e.getAttribute('data-ddtv-' + k) || ''; }, m = a('model'), ch = a('channel'), L, n;
    function bad() { H.setAttribute('data-ddtv-load', 'failed'); free(); }
    if (a('v') !== '1' || a('product') !== String(id) || !MODEL.test(m) || ['live', 'test'].indexOf(ch) < 0 || !allowed(m, id)) return free();
    if (ch === 'test' && !testOn()) return free();
    L = (ph() ? a('phone') : a('tv')).split(' ');
    if (L.length > 4) return free();
    for (i = 0; i < L.length; i++) if (!NAME.test(L[i]) || L[i].indexOf(M[m].p) !== 0) return free();
    w.__ddtvPage = { type: 'PRODUCT', productId: id };
    w.__ddtvAllow = w.__ddtvAllow || []; if (w.__ddtvAllow.indexOf(id) < 0) w.__ddtvAllow.push(id);
    for (i = 0; i < L.length; i++) if (!seen[L[i]]) { seen[L[i]] = 1; n = d.createElement('script'); n.async = false; n.src = B + L[i]; n.onerror = bad; d.head.appendChild(n); }
  }
  function go(id) {
    var me = ++seq, n = 0;
    (function t() {
      if (me !== seq) return;
      var p = pg(), e = p && p.id === id && p.n.querySelector('#ddtv-pointer');
      if (e) return use(e, id);
      if (p && p.id === id && drawnWithout(p.n)) return free();
      if (++n < 170 && (!p || p.id === id)) setTimeout(t, 150); else if (p && p.id === id) free();
    })();
  }
  (function wait(n) {
    if (w.Ecwid && w.Ecwid.OnPageLoaded) {
      w.Ecwid.OnPageLoaded.add(function (g) { if (g && g.type === 'PRODUCT') try { go(+g.productId); } catch (e) { free(); } });
      var p = pg(); if (p) try { go(p.id); } catch (e) { free(); }
      return;
    }
    if (n < 300) setTimeout(function () { wait(n + 1); }, 100);
  })(0);
})(window, document);
