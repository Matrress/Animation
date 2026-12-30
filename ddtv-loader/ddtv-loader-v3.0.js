/* Divine DunlopDreams Experience TV site loader, version 3.0 (one loader for the present and the future models).
   The six live models keep their registry entry and behave as in 2.9.
   New: a model that is NOT in the registry needs no new paste. Its own page names it, in the pointer of the product description:
     <div id="ddtv-pointer" hidden aria-label="ddtv-pointer-live" data-ddtv-v="1" data-ddtv-model="partners" data-ddtv-channel="live"
          data-ddtv-product="830495507" data-ddtv-tv="partners-tv-<20 hex>.js" data-ddtv-phone="" data-ddtv-field="#F7FAFB"></div>
   It opens only when every point holds:
     - the product number in the pointer is the number of the page (a copied description opens nothing);
     - neither the model nor the product belongs to the registry (nobody can take over a registered model or page);
     - each file is <model>-tv|phone|assist-...-<20 hex>.js, from the media host only, four at most;
     - channel "test" opens only after ?ddtv=test.
   data-ddtv-field is the colour of the quiet field while the television loads (six hex digits; optional). One model name may serve
   several products (toppers, pillows): each page carries its own number. A page without a pointer is never held.
   Unchanged: ?ddtv=off switches everything off; a page once given back stays shown. Baby left the registry: the new rule covers it. */
(function (w, d) {
  var B = 'https://media.divinedunlop.com/ddtv/',
    F = '#f7f7ee',
    BIO = 'linear-gradient(180deg,#F5FAFD 0%,#FFFFFF 55%,#F4F9FC 100%)',
    NEW = 'html.ddtv-new:not(.ddtv-go) ',
    M = {
      'botanic': { l: [831592302], t: [876405767], c: F },
      'botanic-dual-plush': { l: [775209252], t: [881185369], c: F },
      'bio-comfort': { l: [644897086], t: [881153238], c: BIO },
      'bio-comfort-dual-plush': { l: [775209253], t: [], c: BIO },
      'orthopaedic': { l: [644846882], t: [], c: '#F7F7F7' },
      'ambient': { l: [644710849], t: [], c: '#F7FAFB' }
    },
    NAME = /^[a-z][a-z0-9-]{0,45}-[0-9a-f]{20}\.js$/, MODEL = /^[a-z0-9-]{1,40}$/,
    q = w.location.search, s = w.screen || {}, H, tm, on = 0, done = 0, seq = 0, seen = {}, ST, i;
  if (/[?&]ddtv=off\b/.test(q) || w.__ddtvLoader) return;
  w.__ddtvLoader = 1; w.__ddtvLoaderVersion = '3.0';
  try { if (/[?&]ddtv=test\b/.test(q)) w.sessionStorage.setItem('ddtvTest', '1'); } catch (e) {}
  function testOn() { try { return w.sessionStorage.getItem('ddtvTest') === '1'; } catch (e) { return false; } }
  function ids() { var r = [], m; for (m in M) if (M.hasOwnProperty(m)) r = r.concat(M[m].l, testOn() ? M[m].t : []); return r; }
  function modelOf(id) { var m; for (m in M) if (M.hasOwnProperty(m) && (M[m].l.indexOf(id) >= 0 || M[m].t.indexOf(id) >= 0)) return m; return null; }
  function allowed(m, id) { return M.hasOwnProperty(m) ? M[m].l.indexOf(id) >= 0 || (testOn() && M[m].t.indexOf(id) >= 0) : !modelOf(id); }
  /* the files a pointer opens on this page, or null when anything is out of order */
  function files(e, id) {
    var a = function (k) { return e.getAttribute('data-ddtv-' + k) || ''; }, m = a('model'), ch = a('channel'), L, r;
    if (a('v') !== '1' || a('product') !== String(id) || !MODEL.test(m) || !(ch === 'live' || (ch === 'test' && testOn())) || !allowed(m, id)) return null;
    L = (ph() ? a('phone') : a('tv')).split(' ');
    if (L.length > 4) return null;
    for (i = 0; i < L.length; i++) { r = L[i].slice(m.length); if (!NAME.test(L[i]) || L[i].indexOf(m + '-') !== 0 || !(M.hasOwnProperty(m) || /^-(tv|phone|assist)-/.test(r))) return null; }
    return L;
  }
  function ph() { var p = Math.min(s.width || 9999, s.height || 9999) < 600; if (/[?&]ddtv=tv\b/.test(q)) p = false; if (/[?&]ddtv=phone\b/.test(q)) p = true; return p; }
  function free() { clearTimeout(tm); done = 1; if (H) H.classList.add('ddtv-go'); }
  function arm() { if (H && !ph() && !done) H.classList.remove('ddtv-go'); }
  function see() {
    var f = 0, L = ids(), e, p, c;
    for (i = 0; i < L.length; i++) if (d.getElementsByClassName('ecwid-productBrowser-ProductPage-' + L[i]).length) f = 1;
    if (!f && (e = d.getElementById('ddtv-pointer')) && (p = pg()) && p.n.contains(e) && !modelOf(p.id) && files(e, p.id)) {
      f = 1; c = e.getAttribute('data-ddtv-field'); H.style.setProperty('--ddtv-field', /^#[0-9a-f]{6}$/i.test(c) ? c : '#F7FAFB'); H.classList.add('ddtv-new');
    } else H.classList.remove('ddtv-new');
    if (f && !on) { on = 1; arm(); clearTimeout(tm); if (!done) tm = setTimeout(free, 30000); } else if (!f && on) { on = 0; done = 0; clearTimeout(tm); arm(); }
    if (on && d.getElementById('ddtv-experience')) free();
  }
  function sel(L, x, own) { return L.map(function (k) { return 'html:not(.ddtv-go):has(.ecwid-productBrowser-ProductPage-' + k + ') ' + x; }).concat(own ? [] : NEW + x).join(); }
  function early() {
    var L = ids(), css = sel(L, ':is(.product-details__top,.product-details__product-title)') + '{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%)!important;opacity:0!important}' +
      sel(L, '#tile-product-details .ins-tile__wrap') + '{margin-top:14px!important}' +
      sel(L, '.product-details') + '{visibility:hidden;max-height:min(120vh,1250px);overflow:hidden}', byC = {}, k, m;
    for (i = 0; i < L.length; i++) { m = modelOf(L[i]); k = M[m].c; (byC[k] = byC[k] || []).push(L[i]); }
    k = '{content:"";display:block;visibility:visible;min-height:min(100vh,1100px);border-radius:14px;background:';
    css += NEW + '.product-details::before' + k + 'var(--ddtv-field)}';
    for (m in byC) if (byC.hasOwnProperty(m)) css += sel(byC[m], '.product-details::before', 1) + k + m + '}';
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
    var L = files(e, id), n;
    function bad() { H.setAttribute('data-ddtv-load', 'failed'); free(); }
    if (!L) return free();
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
