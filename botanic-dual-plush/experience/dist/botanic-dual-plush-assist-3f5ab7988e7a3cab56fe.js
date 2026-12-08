/* DDTV assist (Revision 15) - keeps the shop's own selector within reach while the customer reads, at every width, and asks a phone
   visitor to turn the phone sideways. One file for both models (Botanic Original and Botanic Dual Plush).
   It works only on a product page that carries the DDTV pointer, only touches the shop's own selector column, and adds no order or
   payment behaviour: choosing and Add to Bag stay the shop's own controls. Plain ES5, no library, no storage beyond one sessionStorage flag. */
(function (w, d) {
  'use strict';
  if (w.__ddAssist) return; w.__ddAssist = 1;

  var H = d.documentElement, RAF = w.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
  var st = { bg: '', on: false, side: false, open: false, hint: false, hintT: 0, hintGone: false, seen: 0 };
  var el = {};      // bar, scrim, handle, hint
  var timer = 0, scrollQ = 0;

  /* ---------- small helpers ---------- */
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || d).querySelectorAll(s)); }
  function box(e) { return e ? e.getBoundingClientRect() : { left: 0, right: 0, top: 0, bottom: 0, width: 0, height: 0 }; }
  function cls(e, c, on) { if (!e) return; if (e.classList) { if (on) e.classList.add(c); else e.classList.remove(c); } }
  function phone() { var s = w.screen || {}; return Math.min(s.width || 9999, s.height || 9999) < 600; }
  function portrait() { return (w.innerHeight || 0) > (w.innerWidth || 0); }
  function vh() { return w.innerHeight || H.clientHeight || 700; }
  function money() { var e = $('.details-product-price__value'); var t = e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; return t; }
  function put(e, t) { if (e && e.textContent !== t) e.textContent = t; }
  function flagged() { try { return w.sessionStorage.getItem('ddmHint') === '1'; } catch (e) { return false; } }
  function flag() { try { w.sessionStorage.setItem('ddmHint', '1'); } catch (e) { /* private mode: the card may show again, that is all */ } }

  /* ---------- the page: only a DDTV product page counts ---------- */
  function page() {
    var p = d.getElementById('ddtv-pointer');
    if (!p || p.getAttribute('data-ddtv-v') !== '1') return null;
    var sb = $('.product-details__sidebar'), ds = $('.product-details__description'), pd = $('.product-details');
    if (!sb || !ds || !pd) return null;
    if (!pd.contains(sb) || !pd.contains(ds)) return null;
    return { pd: pd, sb: sb, ds: ds, opts: $('.product-details__product-options', sb), price: $('.product-details__product-price-row', sb), act: $('.product-details__action-panel', sb) };
  }

  /* ---------- the five choices, read from the shop's own selectors ---------- */
  function options(P) {
    var out = [];
    $$('.details-product-option', P.sb).forEach(function (o) {
      var s = $('select', o), chosen = false, nm = '';
      if (s) chosen = s.selectedIndex > 0 && s.value !== ''; else chosen = !!$('input:checked', o);
      if (!s && !$('input', o)) return;   // free-text options are not a choice
      var t = $('.details-product-option__title', o); nm = t ? (t.textContent || '').replace(/\s+/g, ' ').trim() : '';
      if (!nm) { var m = /details-product-option--([A-Z][A-Z0-9-]*)/.exec(o.className || ''); nm = m ? m[1].replace(/-/g, ' ') : 'option'; }
      nm = nice(nm);
      out.push({ el: o, name: nm, chosen: chosen });
    });
    return out;
  }
  function nice(t) {   // "Select Mattress Depth" and "FIRMNESS BY BODY WEIGHT" read as one short word on the button
    var l = String(t).toLowerCase();
    if (/finish/.test(l)) return 'Cover finish';
    if (/size|dimension/.test(l)) return 'Size';
    if (/depth|height|thick/.test(l)) return 'Depth';
    if (/firm/.test(l)) return 'Firmness';
    if (/cover/.test(l)) return 'Covers';
    return l.charAt(0).toUpperCase() + l.slice(1);
  }
  function nextOpt(L) { for (var i = 0; i < L.length; i++) if (!L[i].chosen) return L[i]; return null; }

  /* ---------- CSS: every rule hangs on a class this file sets, so nothing applies elsewhere ---------- */
  function css() {
    if ($('#ddm-css')) return;
    var c =
      /* A. beside the text (desktop, tablet, phone held sideways): the shop's column stays on screen and scrolls inside itself, so its last choices and Add to Bag are never cut off */
      'html.ddm-side .product-details .product-details__sidebar{position:-webkit-sticky!important;position:sticky!important;top:12px!important;max-height:calc(var(--ddm-vh,100vh) - 24px)!important;overflow-y:auto!important;overflow-x:hidden!important;-webkit-overflow-scrolling:touch;scrollbar-width:thin;box-sizing:border-box;align-self:flex-start}' +
      'html.ddm-side .product-details .product-details__sidebar::-webkit-scrollbar{width:6px}html.ddm-side .product-details .product-details__sidebar::-webkit-scrollbar-thumb{background:rgba(56,54,38,.35);border-radius:6px}' +
      'html.ddm-side.ddm-p2 .product-details__sidebar .product-details__product-price-row{position:-webkit-sticky;position:sticky;top:0;z-index:4;background:var(--ddm-bg,#fff)}' +
      'html.ddm-side.ddm-p1 .product-details__sidebar .product-details__action-panel{position:-webkit-sticky;position:sticky;bottom:0;z-index:4;background:var(--ddm-bg,#fff);box-shadow:0 -10px 14px -10px rgba(56,54,38,.28)}' +
      /* B. narrow and upright: a slim bar at the bottom; it lifts the shop's own column up as a sheet, nothing is copied */
      '#ddm-bar{position:fixed;left:0;right:0;bottom:0;z-index:1450;display:none;align-items:center;gap:12px;padding:9px 14px calc(9px + env(safe-area-inset-bottom,0px));background:#2A2924;color:#F4F1DC;box-shadow:0 -6px 22px rgba(0,0,0,.28);font:600 14px/1.25 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-sizing:border-box}' +
      'html.ddm-bar-on #ddm-bar{display:flex}html.ddm-bar-on body{padding-bottom:76px!important}' +
      '#ddm-bar .ddm-i{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:3px}' +
      '#ddm-bar .ddm-c{font-size:12.5px;font-weight:600;color:#D8D4B8;letter-spacing:.01em}' +
      '#ddm-bar .ddm-p{font-size:17px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '#ddm-bar .ddm-dots{display:flex;gap:4px;margin-top:1px}#ddm-bar .ddm-dots i{width:18px;height:4px;border-radius:2px;background:rgba(244,241,220,.28)}#ddm-bar .ddm-dots i.on{background:#CACA4A}' +
      '#ddm-bar button{flex:none;font:700 15px/1.1 inherit;font-family:inherit;border:0;border-radius:10px;padding:13px 16px;min-height:46px;background:#A7A93B;color:#1d1c14;cursor:pointer;max-width:48vw;-webkit-tap-highlight-color:transparent}' +
      '#ddm-bar button:focus-visible,#ddm-hint button:focus-visible,#ddm-handle button:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
      '#ddm-scrim{position:fixed;left:0;top:0;right:0;bottom:0;z-index:1469;background:rgba(20,19,12,.5)}' +
      'html.ddm-open.ddm-dock .product-details .product-details__sidebar{position:fixed!important;left:0!important;right:0!important;top:auto!important;bottom:0!important;width:auto!important;max-width:none!important;max-height:calc(var(--ddm-vh,100vh) * .88)!important;margin:0!important;padding:0 16px calc(18px + env(safe-area-inset-bottom,0px))!important;float:none!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch;background:var(--ddm-bg,#fff);border-radius:18px 18px 0 0;box-shadow:0 -12px 44px rgba(0,0,0,.38);z-index:1470;box-sizing:border-box;animation:ddm-up .22s ease-out}' +
      'html.ddm-open.ddm-dock.ddm-wide .product-details .product-details__sidebar{left:auto!important;right:0!important;top:0!important;bottom:0!important;width:min(380px,52vw)!important;max-height:none!important;border-radius:18px 0 0 18px;animation-name:ddm-in}' +
      'html.ddm-open.ddm-dock .product-details .product-details__description{margin-top:var(--ddm-h,0)!important}' +
      '#ddm-handle{position:-webkit-sticky;position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 -16px 6px;padding:12px 16px 10px;background:var(--ddm-bg,#fff);border-bottom:1px solid rgba(56,54,38,.14);font:700 14px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#2A2924;letter-spacing:.04em;text-transform:uppercase}' +
      '#ddm-handle .ddm-ht2{display:flex;flex-direction:column;gap:3px}#ddm-handle .ddm-hp{font-size:18px;letter-spacing:0;text-transform:none;color:#2A2924}#ddm-handle button{font:700 14px/1 system-ui,sans-serif;border:1.5px solid #2A2924;background:transparent;color:#2A2924;border-radius:9px;padding:9px 14px;min-height:40px;cursor:pointer;letter-spacing:0;text-transform:none}' +
      '.ddm-flash{outline:3px solid #A7A93B!important;outline-offset:4px;border-radius:8px;transition:outline-color .4s}' +
      '@keyframes ddm-up{from{transform:translateY(36px);opacity:.4}to{transform:none;opacity:1}}@keyframes ddm-in{from{transform:translateX(36px);opacity:.4}to{transform:none;opacity:1}}' +
      /* C. phone, upright: ask for the turn once, never in the way */
      '#ddm-hint{position:fixed;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:1455;display:none;align-items:center;gap:13px;padding:13px 14px;background:#F4F1DC;color:#2A2924;border:1.5px solid #2A2924;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.3);font:500 14px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-sizing:border-box}' +
      'html.ddm-hint-on #ddm-hint{display:flex}html.ddm-bar-on #ddm-hint{bottom:calc(88px + env(safe-area-inset-bottom,0px))}' +
      '#ddm-hint b{display:block;font-size:15.5px;margin-bottom:2px}' +
      '#ddm-hint .ddm-ph{flex:none;width:34px;height:34px}#ddm-hint .ddm-ph svg{width:34px;height:34px;display:block;animation:ddm-turn 2.6s ease-in-out infinite}' +
      '#ddm-hint button{flex:none;font:700 14px/1 system-ui,sans-serif;border:0;border-radius:9px;padding:11px 13px;min-height:42px;background:#2A2924;color:#F4F1DC;cursor:pointer}' +
      '@keyframes ddm-turn{0%,18%{transform:rotate(0)}48%,78%{transform:rotate(-90deg)}100%{transform:rotate(0)}}' +
      '@media (prefers-reduced-motion:reduce){#ddm-hint .ddm-ph svg,html.ddm-open.ddm-dock .product-details .product-details__sidebar{animation:none!important}}';
    var s = d.createElement('style'); s.id = 'ddm-css'; s.textContent = c; (d.head || H).appendChild(s);
  }

  /* ---------- a solid background for the pinned parts: the nearest real colour behind the selector column ---------- */
  function ground(P) {
    var e = P.sb, c;
    while (e && e.nodeType === 1) { c = w.getComputedStyle(e).backgroundColor; if (c && c !== 'transparent' && !/rgba\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(c)) return c; e = e.parentElement; }
    return '#fff';
  }

  /* ---------- the bar, the scrim, the card ---------- */
  function build() {
    if (el.bar) return;
    var b = d.createElement('div'); b.id = 'ddm-bar'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Your selection');
    b.innerHTML = '<div class="ddm-i"><span class="ddm-c"></span><span class="ddm-p"></span><span class="ddm-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></div><button type="button"></button>';
    var hn = d.createElement('div'); hn.id = 'ddm-hint'; hn.setAttribute('role', 'status');
    hn.innerHTML = '<span class="ddm-ph" aria-hidden="true"><svg viewBox="0 0 34 34"><rect x="10" y="3" width="14" height="28" rx="3.2" fill="none" stroke="#2A2924" stroke-width="2.2"/><circle cx="17" cy="27" r="1.3" fill="#2A2924"/></svg></span>' +
      '<span class="ddm-ht"><b>Turn your phone sideways</b>The selector then stays beside the text, so you can choose as you read.</span><button type="button">Got it</button>';
    d.body.appendChild(b); d.body.appendChild(hn);
    el.bar = b; el.hint = hn;
    b.querySelector('button').addEventListener('click', function () { if (st.open) close(); else open(true); });
    hn.querySelector('button').addEventListener('click', function () { flag(); hideHint(); });
  }
  function unbuild() {
    ['bar', 'scrim', 'hint', 'handle'].forEach(function (k) { if (el[k] && el[k].parentNode) el[k].parentNode.removeChild(el[k]); el[k] = null; });
  }

  /* ---------- the sheet: the shop's own selector column lifted over the page, no copies ---------- */
  function open(go) {
    var P = page(); if (!P || st.side || st.open) return;
    var L = options(P), nx = nextOpt(L), h = box(P.ds).top - box(P.sb).top;   // exactly the room the column leaves behind
    H.style.setProperty('--ddm-h', Math.round(h * 100) / 100 + 'px');
    var sc = d.createElement('div'); sc.id = 'ddm-scrim'; sc.setAttribute('aria-hidden', 'true'); sc.addEventListener('click', function () { close(); });
    P.pd.insertBefore(sc, P.sb); el.scrim = sc;   // in the column's own stacking layer, so the column stays above it
    st.open = true; cls(H, 'ddm-open', true); cls(H, 'ddm-wide', (w.innerWidth || 0) > (w.innerHeight || 0));
    var hd = d.createElement('div'); hd.id = 'ddm-handle'; hd.innerHTML = '<span class="ddm-ht2"><span>Your selection</span><b class="ddm-hp"></b></span><button type="button" aria-label="Close the selector">Done ✕</button>';
    hd.querySelector('button').addEventListener('click', function () { close(); });
    P.sb.insertBefore(hd, P.sb.firstChild); el.handle = hd;
    P.sb.setAttribute('role', 'dialog'); P.sb.setAttribute('aria-label', 'Your selection');
    hideHint();
    if (go) RAF(function () {
      var t = nx ? nx.el : P.act; if (!t) return;
      try { P.sb.scrollTop = Math.max(0, box(t).top - box(P.sb).top - 56 + P.sb.scrollTop); } catch (e) { /* the sheet simply opens at the top */ }
      cls(t, 'ddm-flash', true); setTimeout(function () { cls(t, 'ddm-flash', false); }, 1700);
    });
    var cb = el.handle.querySelector('button'); try { cb.focus({ preventScroll: true }); } catch (e) { /* older browser */ }
    refresh();
  }
  function close(keepFocus) {
    if (!st.open) return;
    var P = page(); st.open = false; cls(H, 'ddm-open', false); cls(H, 'ddm-wide', false); H.style.removeProperty('--ddm-h');
    if (el.handle && el.handle.parentNode) el.handle.parentNode.removeChild(el.handle); el.handle = null;
    if (el.scrim && el.scrim.parentNode) el.scrim.parentNode.removeChild(el.scrim); el.scrim = null;
    if (P) { P.sb.removeAttribute('role'); P.sb.removeAttribute('aria-label'); P.sb.scrollTop = 0; }
    if (!keepFocus && el.bar) { var b = el.bar.querySelector('button'); try { b.focus({ preventScroll: true }); } catch (e) { /* ok */ } }
    refresh();
  }

  /* ---------- the turn-your-phone card ---------- */
  function showHint() { if (st.hint || !el.hint) return; st.hint = true; cls(H, 'ddm-hint-on', true); clearTimeout(st.hintT); st.hintT = setTimeout(hideHint, 14000); }
  function hideHint() { st.hintGone = true; if (!st.hint) return; st.hint = false; cls(H, 'ddm-hint-on', false); clearTimeout(st.hintT); }   // faded or closed: not again until the phone has been turned and turned back

  /* ---------- one pass: read the page, set the mode, update the bar ---------- */
  function refresh(full) {
    var P = page();
    if (!P) { if (st.on) off(); return; }
    var sr = box(P.sb), dr = box(P.ds);
    if (sr.height < 40 || dr.height < 200) { if (st.on) off(); return; }          // the television is showing instead of the standard page
    if (!st.on) { css(); build(); st.on = true; st.seen = Date.now(); cls(H, 'ddm-on', true); }
    var V = vh(); H.style.setProperty('--ddm-vh', V + 'px');

    /* geometry: is the shop's column beside the text? (measured only while the sheet is closed, because the sheet moves the column) */
    if (!st.open) st.side = (sr.left > dr.left + 60 && dr.width > 120);
    cls(H, 'ddm-side', st.side); cls(H, 'ddm-dock', !st.side);
    if (st.side) { if (st.open) close(true); cls(H, 'ddm-p2', V >= 720); cls(H, 'ddm-p1', V >= 560); }
    else { cls(H, 'ddm-p2', false); cls(H, 'ddm-p1', false); }
    if (full || !st.bg) { if (st.side || !st.open) { st.bg = ground(P); H.style.setProperty('--ddm-bg', st.bg); } }
    cls(H, 'ddm-wide', st.open && (w.innerWidth || 0) > (w.innerHeight || 0));

    /* the bar: upright and narrow, once the shop's choices have scrolled out of view */
    var L = options(P), nx = nextOpt(L), n = 0, i, show = false;
    for (i = 0; i < L.length; i++) if (L[i].chosen) n++;
    if (!st.side && !st.open) {
      var top = P.opts ? box(P.opts) : sr, bot = P.act ? box(P.act) : sr;
      var inView = (top.bottom > 40 && top.top < V - 40) || (bot.bottom > 40 && bot.top < V - 40);
      show = !inView && !cfgOpen();
    }
    cls(H, 'ddm-bar-on', show);
    if (el.handle) { var pr2 = money(); put(el.handle.querySelector('.ddm-hp'), pr2 && !/^£?0(\.00)?$/.test(pr2) ? pr2 : (nx ? 'Choose to see your price' : pr2)); }
    if (el.bar) {
      put(el.bar.querySelector('.ddm-c'), L.length ? (n + ' of ' + L.length + ' chosen') : 'Your selection');
      var pr = money(); put(el.bar.querySelector('.ddm-p'), pr && !/^£?0(\.00)?$/.test(pr) ? pr : (nx ? 'Choose to see your price' : pr));
      var dots = el.bar.querySelectorAll('.ddm-dots i'); for (i = 0; i < dots.length; i++) cls(dots[i], 'on', i < n);
      var bt = el.bar.querySelector('button'); put(bt, nx ? 'Choose ' + nx.name.toLowerCase() : 'Review and add to bag');
      bt.setAttribute('aria-label', (nx ? 'Choose ' + nx.name.toLowerCase() : 'Review your selection and add to bag') + ', ' + n + ' of ' + L.length + ' chosen');
    }
    /* the card: a phone, upright, with the bar showing or the shop's choices in view; never while the sheet is open, never after "Got it" */
    if (!portrait()) st.hintGone = false;   // turned sideways: the next upright spell may ask again (unless "Got it" was pressed)
    var wantHint = phone() && portrait() && !st.open && !st.hintGone && !flagged() && (Date.now() - st.seen > 1800) && !cfgOpen();
    if (wantHint) showHint(); else if (st.hint && (!phone() || !portrait() || st.open)) hideHint();
  }
  function cfgOpen() { var c = $('#cfg'); if (!c) return false; var r = box(c); return r.width > 40 && r.height > 40 && w.getComputedStyle(c).display !== 'none'; }
  function off() {
    close(true); hideHint(); st.on = false; st.hintGone = false;
    ['ddm-on', 'ddm-side', 'ddm-dock', 'ddm-p1', 'ddm-p2', 'ddm-bar-on', 'ddm-open', 'ddm-wide', 'ddm-hint-on'].forEach(function (c) { cls(H, c, false); });
    ['--ddm-vh', '--ddm-bg', '--ddm-h'].forEach(function (v) { H.style.removeProperty(v); });
    st.bg = ''; unbuild();
  }

  /* ---------- keep it current: scrolling, turning, resizing, the shop re-drawing, choices changing ---------- */
  function soon() { if (scrollQ) return; scrollQ = 1; RAF(function () { scrollQ = 0; try { refresh(false); } catch (e) { /* never break the page */ } }); }
  function slow() { clearTimeout(timer); timer = setTimeout(function () { try { refresh(true); } catch (e) { /* never break the page */ } }, 120); }
  w.addEventListener('scroll', soon, { passive: true });
  w.addEventListener('resize', slow);
  w.addEventListener('orientationchange', function () { setTimeout(slow, 250); });
  if (w.visualViewport) w.visualViewport.addEventListener('resize', slow);
  d.addEventListener('change', function (ev) {
    var t = ev.target; if (!t || !st.on) return;
    slow();
    if (st.open && t.closest && t.closest('.details-product-option')) setTimeout(function () {   // after a choice in the sheet, show the next one
      var P = page(); if (!P) return; var nx = nextOpt(options(P)); if (!nx) return;
      try { P.sb.scrollTop = Math.max(0, box(nx.el).top - box(P.sb).top - 56 + P.sb.scrollTop); } catch (e) { /* stays put */ }
      cls(nx.el, 'ddm-flash', true); setTimeout(function () { cls(nx.el, 'ddm-flash', false); }, 1500);
    }, 380);
  }, true);
  d.addEventListener('click', function (ev) {   // Add to Bag / Add More: the shop answers next, so the sheet steps aside
    var t = ev.target; if (!st.open || !t || !t.closest) return;
    if (t.closest('.details-product-purchase__add-to-bag, .details-product-purchase__add-more')) setTimeout(function () { close(true); }, 60);
    if (t.closest('#cfg-cta')) close(true);
  }, true);
  d.addEventListener('keydown', function (ev) { if (st.open && (ev.key === 'Escape' || ev.keyCode === 27)) { close(); } });
  try {   // the shop re-drawing the page; our own bar, card and sheet header are not news
    new MutationObserver(function (rs) {
      for (var i = 0; i < rs.length; i++) { var t = rs[i].target; if (t && t.nodeType === 3) t = t.parentNode;
        if (t && t.closest && t.closest('#ddm-bar,#ddm-hint,#ddm-scrim,#ddm-handle')) continue; slow(); return; }
    }).observe(d.body, { childList: true, subtree: true, characterData: true });
  } catch (e) { /* the scroll and resize passes still run */ }
  var iv = setInterval(function () { try { refresh(true); } catch (e) { /* ok */ } }, 1500); iv = iv;   // a slow safety pass, in case the shop moves things without an event
  slow();
})(window, document);
