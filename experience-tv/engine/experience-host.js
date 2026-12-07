/* Botanic Experience: the host of the television on the Ecwid product page.
 *
 * Ecwid is the executor. This file mounts the approved television (built from docs/tv-preview by tools/build-experience.mjs)
 * above Ecwid's own product block, in its own Shadow DOM, and binds it to the shop:
 *   - a choice on the television is set on Ecwid's own dropdown, exactly as a customer would (value + input + change);
 *   - a choice in Ecwid's dropdown appears on the television (OnProductSelectedOptionsChanged, change events, a slow poll);
 *   - the price texts (price, struck price, discount note) are read from what Ecwid shows; nothing is computed here;
 *   - Add to Bag on the television presses Ecwid's own Add to Bag, only when the customer presses it; Go to Checkout opens Ecwid's cart.
 * Nothing in the store is written, no text of the description is changed, Ecwid's own options and button never leave the page.
 * ?ddtv=off switches everything off. Only listed products start it. Phones get the phone layer, never this file's television.
 *
 * Exposes window.DDTVX (mount, unmount, state, version) for the tests and for support.
 */
(function (global, doc) {
  'use strict';
  if (/[?&]ddtv=off\b/.test((global.location && global.location.search) || '')) return;
  if (global.DDTVX) return;

  var CFG = global.__DDTVX_CONFIG || {};                         // set by the build (products, phone limit, assets base)
  var PRODUCTS = (global.__ddtvAllow || CFG.products || []).map(Number);
  var PHONE_MAX_SHORT_SIDE = CFG.phoneMaxShortSide || 600;
  var ROLE = { size: /^\s*size\b/i, depth: /depth|height/i, firmness: /firmness/i, cover: /cover/i };
  var ROLES = ['size', 'depth', 'firmness', 'cover'];
  var host = null, app = null, mo = null, poll = null, pending = null, bagAt = 0, lastPid = null, foldBtn = null, infoBox = null;

  function txt(n) { return n ? (n.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  var ro;   /* a ResizeObserver on the shop's column and the page width: a re-laid column or a scrollbar that comes and goes re-centres the television (declared, not assigned: mount can run before this line) */
  var ignited = false;   /* the start-up has played in this page load (in memory, so a fresh load plays it again) */
  var AP = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>';
  var AN = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>';
  var AX = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var HIDE = { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', 'clip-path': 'inset(50%)', opacity: '0', 'pointer-events': 'none', margin: '0', padding: '0', border: '0' };
  function isPhone() { var s = global.screen || {}; return Math.min(s.width || 9999, s.height || 9999) < PHONE_MAX_SHORT_SIDE; }
  function fire(node, type) { var ev; try { ev = new Event(type, { bubbles: true, cancelable: true }); } catch (e) { ev = doc.createEvent('Event'); ev.initEvent(type, true, true); } node.dispatchEvent(ev); }

  /* ---------- the shop's own product block (the visible copy: Ecwid can keep two on slow phones) ---------- */
  function shopRoot() {
    var c = doc.querySelectorAll('.product-details');
    for (var i = 0; i < c.length; i++) if (c[i].offsetParent || c[i].getClientRects().length) return c[i];
    return c[0] || null;
  }
  function selectFor(role) {
    var r = shopRoot(); if (!r) return null;
    var bs = r.querySelectorAll('.details-product-option');
    for (var i = 0; i < bs.length; i++) {
      var t = txt(bs[i].querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label'));
      if (ROLE[role].test(t)) return bs[i].querySelector('select');
    }
    return null;
  }
  function chosenText(sel) {
    if (!sel || sel.selectedIndex < 0) return null;
    var o = sel.options[sel.selectedIndex], t = txt(o);
    if (!t || o.disabled || /^please\s+choose/i.test(t) || /contact\s+us/i.test(t)) return null;
    return t;
  }

  /* ---------- how a shop label maps onto the television's data (D) ---------- */
  function dimsOf(t) { var m = String(t || '').match(/(\d{2,3})\s*[x×]\s*(\d{2,3})/); return m ? [+m[1], +m[2]] : null; }
  function cmOf(t) { var m = String(t || '').match(/(\d{2})\s*cm/i); return m ? m[1] : null; }
  function firmOf(t) { t = String(t || ''); return /extra/i.test(t) ? 'Extra Firm' : /\bfirm\b/i.test(t) ? 'Firm' : /medium/i.test(t) ? 'Medium' : /soft/i.test(t) ? 'Soft' : null; }
  function coverOf(t) { t = String(t || ''); return /cashmere|silver/i.test(t) ? 3 : /aloe/i.test(t) ? 2 : /wool/i.test(t) ? 1 : /cotton/i.test(t) ? 0 : -1; }
  /* the same key for both sides, so a difference is a real difference */
  function shopKey(role, t) {
    if (t == null) return null;
    if (role === 'size') { var d = dimsOf(t); return d ? d.join('x') : null; }
    if (role === 'depth') return cmOf(t);
    if (role === 'firmness') return firmOf(t);
    var c = coverOf(t); return c < 0 ? null : String(c);
  }
  function tvKey(role, S) {
    var v = S[role]; if (v == null) return null;
    if (role === 'size') return v.dims ? v.dims.join('x') : null;
    if (role === 'depth') return String(v.cm);
    if (role === 'firmness') return String(v);
    return v.i != null ? String(v.i) : null;
  }
  function tvValue(role, key, D) {
    var i;
    if (role === 'size') { for (i = 0; i < D.sizes.length; i++) if (D.sizes[i].dims.join('x') === key) return D.sizes[i]; return null; }
    if (role === 'depth') { for (i = 0; i < D.depths.length; i++) if (String(D.depths[i].cm) === key) return Object.assign({ i: i }, D.depths[i]); return null; }
    if (role === 'firmness') return key;
    var k = +key; return D.covers[k] ? Object.assign({ i: k }, D.covers[k]) : null;
  }

  /* ---------- the television's side of the binding (A = { S, draw, D } given by the television when it starts) ---------- */
  var A = null, busy = false;
  function readShop() { var o = {}; ROLES.forEach(function (r) { o[r] = shopKey(r, chosenText(selectFor(r))); }); return o; }

  /* the shop changed (or the price arrived): bring the television up to date, never the other way round in the same step */
  function pull() {
    if (!A || busy) return;
    var shop = readShop(), S = A.S, changed = false;
    ROLES.forEach(function (r) {
      if (tvKey(r, S) === shop[r]) return;
      if (shop[r] == null) { S[r] = null; changed = true; return; }
      var v = tvValue(r, shop[r], A.D); if (v == null) return;
      S[r] = v; if (S.pick) S.pick[r] = null; if (S.edit) S.edit[r] = false; changed = true;
    });
    /* a change of the choices draws the whole screen; a change of the price alone draws only what shows a price (the screen does not blink
       while the shop's price arrives a moment after a choice) */
    var ps = priceSig(), priceChanged = ps !== pull.ps; if (priceChanged) pull.ps = ps;
    if (changed || priceChanged) { busy = true; try { if (!changed && A.drawPrice) A.drawPrice(); else A.draw(); } finally { busy = false; } }
  }

  /* the television changed: set the shop's own dropdowns, the way a customer would */
  function push() {
    if (!A || busy) return;
    var shop = readShop(), S = A.S;
    ROLES.forEach(function (r) {
      var want = tvKey(r, S);
      if (want == null || want === shop[r]) return;
      var sel = selectFor(r); if (!sel) return;
      for (var i = 0; i < sel.options.length; i++) {
        if (shopKey(r, txt(sel.options[i])) === want && !sel.options[i].disabled) {
          sel.selectedIndex = i; fire(sel, 'input'); fire(sel, 'change');
          return;
        }
      }
    });
  }

  /* ---------- price: Ecwid's own texts ---------- */

  /* the number inside one of Ecwid's price texts: £1 003 · £1,003.50 · 1.003,50 € */
  function ddNum(t) {
    var s = String(t || '').replace(/[\s\u00a0\u202f]/g, '').replace(/[^\d.,]/g, ''); if (!s) return NaN;
    var c = s.lastIndexOf(','), d = s.lastIndexOf('.'), k = Math.max(c, d); if (k < 0) return +s;
    var frac = s.length - k - 1;
    if ((c >= 0 && d >= 0) || frac <= 2) return +(s.slice(0, k).replace(/[.,]/g, '') + '.' + s.slice(k + 1));
    return +s.replace(/[.,]/g, '');
  }
  /* { amount: '£100', pct: 10 } when the shop shows an earlier, higher price; otherwise null */
  function ddSave(cur, old) {
    var a = ddNum(old), b = ddNum(cur); if (!(a > b) || !(b > 0)) return null;
    var diff = a - b, c = String(cur), pre = (c.match(/^[^\d]*/) || [''])[0].replace(/[\s\u00a0]+$/, ''), post = pre ? '' : ((c.match(/[^\d]*$/) || [''])[0]);
    var sep = /\d[\s\u00a0\u202f]\d{3}/.test(c) ? ' ' : /\d,\d{3}/.test(c) ? ',' : '';
    var two = /[.,]\d{2}\s*[^\d]*$/.test(c) || Math.abs(diff - Math.round(diff)) > 0.004, n = two ? diff.toFixed(2) : String(Math.round(diff));
    var parts = n.split('.'); parts[0] = parts[0].replace(/\B(?=(\d{3})+$)/g, sep || '');
    return { amount: pre + parts.join('.') + post, pct: Math.round(diff / a * 100) };
  }
  function priceTexts() {
    var r = shopRoot(); if (!r) return null;
    var cur = txt(r.querySelector('.details-product-price__value'));
    /* the struck earlier price and the discount note exist only while the store has a promotion; whatever its kind (a percentage, an
       amount, a sale price), the television shows the shop's own texts and nothing else */
    var old = txt(r.querySelector('.details-product-price-compare__container s, .details-product-price-compare__container del, .details-product-price-compare__price, .product-details__product-price s, .product-details__product-price del'));
    var badge = txt(r.querySelector('.product-details__product-price-discount, .details-product-price-compare__discount'));
    old = old && old !== cur ? old : '';
    return { cur: cur, old: old, badge: badge, save: ddSave(cur, old) };
  }
  function priceSig() { var p = priceTexts(); return p ? p.cur + '|' + p.old + '|' + p.badge : ''; }
  /* what the television shows: nothing before a size, Ecwid's texts after it, a quiet ellipsis while Ecwid is still updating */
  function shop(S) {
    if (!S.size) return null;
    var p = priceTexts(); if (!p || !p.cur) return null;
    if (/^[^\d]*0([.,]0+)?[^\d]*$/.test(p.cur.replace(/[\s\u00a0]/g, ''))) return { cur: '…', old: '', badge: '' };   /* Ecwid is still updating (its base price is zero): never show a zero */
    return p;
  }

  /* ---------- the bag: Ecwid's own button, pressed only by the customer ---------- */
  function shopBagButton() {
    var r = shopRoot(); if (!r) return null;
    var b = r.querySelectorAll('button');
    for (var i = 0; i < b.length; i++) if (/add\s+to\s+(bag|cart)/i.test(txt(b[i]))) return b[i];
    return null;
  }
  function addToBag(sig) {
    push();
    var b = shopBagButton(); if (!b) return false;
    bagAt = Date.now(); addToBag.sig = sig;
    b.click();
    return true;
  }
  function onCart() {
    if (!A || !bagAt || Date.now() - bagAt > 15000) return;
    bagAt = 0; A.S.bagged = addToBag.sig; A.draw();
  }
  function checkout() { if (global.Ecwid && global.Ecwid.openPage) global.Ecwid.openPage('cart'); }

  /* ---------- the long description: still in the page (it is the indexed text), folded under the television ---------- */
  var PAGE_CSS = 'html.ddtv-on .product-details__sidebar,html.ddtv-on .details-product-share{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;opacity:0!important;pointer-events:none!important;border:0!important;margin:0!important;padding:0!important}' +
    /* owner, 26 Nov: the row "Home / Store / Collection" with its two arrows and the 100 px the page leaves above it are not needed with the television
       (the site menu and the logo already lead everywhere); the row stays in the page for readers and search engines, only not shown;
       the standard view gives the page back exactly as the shop made it */
    /* owner, 26 Nov: the shop's own product title (a draft name on the test product) is not shown above the television; it stays in the page */
    'html.ddtv-on .product-details__product-title{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;opacity:0!important;pointer-events:none!important;border:0!important;padding:0!important;margin:0!important}' +
    'html.ddtv-on .product-details__top{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;opacity:0!important;pointer-events:none!important;border:0!important;padding:0!important;margin:0!important}' +
    /* owner, 4 Dec (Round LVII): the television stands directly under the site menu, no white strip between them */
    'html.ddtv-on #tile-product-details .ins-tile__wrap{margin-top:0!important}' +
    /* owner, 26 Nov: no peek and no fade ("snow"): folded, the text is simply not shown (it stays in the page); one centred button opens it */
    'html.ddtv-on:not(.ddtv-desc-open) .product-details__description{max-height:0;overflow:hidden;padding:0!important;margin:0!important}' +
    /* owner, 26 Nov: where the two views meet, a short information block says what each is for (so nobody does the choosing twice);
       rounded boxes, no pills; a button is only drawn where it does something; the colours are the television's */
    '.ddtv-info{display:block!important;clear:both!important;float:none!important;box-sizing:border-box!important;max-width:100%!important;margin:18px 0 10px!important;padding:16px 18px!important;border:1px solid #D6CFBC!important;border-left:4px solid #6E8601!important;border-radius:14px!important;background:#FBFBED!important;color:#2E3633!important;font:400 15px/1.55 Chillax,"Helvetica Neue",Arial,sans-serif!important}' +
    '.ddtv-info p{margin:0 0 8px!important;color:#2E3633!important;font:inherit!important}' +
    '.ddtv-info .ddtv-info__h{margin:0 0 10px!important;font:700 17px/1.3 Chillax,"Helvetica Neue",Arial,sans-serif!important}' +
    '.ddtv-info__g{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))!important;gap:10px!important;margin:0 0 10px!important}' +
    '.ddtv-info__c{margin:0!important;padding:10px 14px!important;border:1px solid #D6CFBC!important;border-radius:12px!important;background:#FEFEF6!important}' +
    '.ddtv-info__c b{display:block;margin:0 0 2px;font-weight:700}' +
    '.ddtv-info__a{display:flex!important;flex-wrap:wrap!important;gap:10px!important;margin:12px 0 0!important}' +
    '.ddtv-btn,.ddtv-fold,#ddtv-back{display:inline-block!important;float:none!important;box-sizing:border-box!important;width:auto!important;max-width:100%!important;margin:0!important;padding:11px 20px!important;border-radius:12px!important;font:700 15px/1.2 Chillax,"Helvetica Neue",Arial,sans-serif!important;text-align:center!important;cursor:pointer!important}' +
    '.ddtv-btn,#ddtv-back{border:1.5px solid #6E8601!important;background:#6E8601!important;color:#FFFFFF!important}' +
    '.ddtv-btn:hover,#ddtv-back:hover{background:#566901!important;border-color:#566901!important}' +
    '.ddtv-fold{border:1.5px solid #384442!important;background:#FEFEF6!important;color:#2E3633!important}' +
    '.ddtv-fold:hover{background:#384442!important;color:#FBFBED!important}' +
    'html.ddtv-classic #ddtv-info{display:none!important}' +
    '#ddtv-backbox.ddtv-info{display:flex!important;flex-wrap:wrap!important;align-items:center!important;justify-content:space-between!important;gap:10px 22px!important;margin:6px 0 18px!important;padding:14px 18px!important}#ddtv-backbox .ddtv-sw__t{flex:1 1 360px;min-width:0}#ddtv-backbox .ddtv-sw__t p{margin:0 0 4px!important;line-height:1.5!important}#ddtv-backbox .ddtv-info__a{margin:0!important;flex:0 0 auto}#ddtv-backbox .ddtv-info__h{margin:0 0 4px!important}' +
    /* owner, 26-27 Nov: the gallery of the standard module: dots that can be tapped, and its enlargement (a picture at most 70 % of the screen, no field behind it, a close X; Esc and a tap outside close it) */
    '.dd-gal__dot:focus-visible{outline:2px solid #6E8601;outline-offset:2px}' +
    '#ddtv-lb{position:fixed;inset:0;z-index:2147483000;box-sizing:border-box;background:rgba(24,29,27,.96);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-family:Chillax,"Helvetica Neue",Arial,sans-serif}' +
    '#ddtv-lb .ddtv-lb__b{flex:none;position:relative;width:auto;height:auto;max-width:90vw;max-height:82vh;display:flex;align-items:center;justify-content:center;background:none}#ddtv-lb img{display:block;width:auto;height:auto;max-width:90vw;max-height:82vh;object-fit:contain;background:none;-webkit-user-drag:none;user-select:none}#ddtv-lb .ddtv-lb__b.cut img{filter:drop-shadow(0 14px 16px rgba(0,0,0,.45))}#ddtv-lb .ddtv-lb__b.whole img{border-radius:12px}' +
    '#ddtv-lb .ddtv-lb__t{flex:none;color:rgba(251,251,237,.88);font:600 12px/16px Chillax,"Helvetica Neue",Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase}#ddtv-lb .ddtv-lb__d{flex:none;display:flex;justify-content:center;height:15px}' +
    '#ddtv-lb .ddtv-lb__d i{all:unset;box-sizing:content-box;width:7px;height:7px;padding:4px;background:rgba(254,254,246,.42) content-box;border-radius:50%;cursor:pointer}#ddtv-lb .ddtv-lb__d i.on{background-color:#FBFBED}' +
    '#ddtv-lb button{all:unset;box-sizing:border-box;position:absolute;top:-12px;right:-12px;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:rgba(46,54,51,.86);color:#FBFBED;cursor:pointer;border:1.5px solid rgba(251,251,237,.5);z-index:2}#ddtv-lb button:hover{background:#FBFBED;color:#2E3633}#ddtv-lb button:focus-visible{outline:2px solid #FBFBED;outline-offset:2px}' +
    '#ddtv-lb button[data-s="p"],#ddtv-lb button[data-s="n"]{top:50%;margin-top:-23px;right:auto}#ddtv-lb button[data-s="p"]{left:max(12px,env(safe-area-inset-left))}#ddtv-lb button[data-s="n"]{right:max(12px,env(safe-area-inset-right))}' +
    'html.ddtv-on,html.ddtv-on body{overflow-x:hidden}@supports (overflow:clip){html.ddtv-on,html.ddtv-on body{overflow-x:clip}}' +
    '#ddtv-experience{display:block;width:100%;margin:0 0 24px;clear:both}' +
    'html.ddtv-classic #ddtv-experience{display:none}';

  function pageStyle() {
    if (doc.getElementById('ddtv-page-css')) return;
    var st = doc.createElement('style'); st.id = 'ddtv-page-css'; st.textContent = PAGE_CSS; (doc.head || doc.documentElement).appendChild(st);
    /* owner, 26 Nov (iPad): Safari holds back the page's style updates while a stylesheet link added to the head is still loading, so the television stood
       with the shop's top row, sidebar and old description around it until the font host answered. The font is therefore fetched as a print-media link in the
       body (never render-blocking) and switched on when it has arrived; the page's own rules are inline text and do not wait for any network. */
    if (CFG.fontCss && !doc.getElementById('ddtv-font')) { var l = doc.createElement('link'); l.id = 'ddtv-font'; l.rel = 'stylesheet'; l.media = 'print'; l.onload = function () { l.media = 'all'; }; l.href = CFG.fontCss; (doc.body || doc.head || doc.documentElement).appendChild(l); }
  }
  var BOTH = 'Both show the same mattress and the same choices, so you only need one of them.';
  function infoHtml(inStd) {
    if (inStd) return '<div class="ddtv-sw__t"><p class="ddtv-info__h">You are in the Standard Module</p><p>The full page: every detail, every question in a menu and the drop-down selectors beside the text. Prefer a quicker, guided screen? The Compact Module shows the same mattress and the same choices in one screen.</p></div>';
    var tv = '<div class="ddtv-info__c"><b>Compact Module</b>The quick, guided way: explore the information and make your choices in one screen.</div>',
        sd = '<div class="ddtv-info__c"><b>Standard Module</b>The full page: drop-down selectors beside the text and all the information in menus.</div>';
    return '<p class="ddtv-info__h">You are in the Compact Module</p><div class="ddtv-info__g">' + tv + sd + '</div><p>' + BOTH + '</p>';
  }
  function ensureFold() {
    if (doc.documentElement.classList.contains('ddtv-classic')) return;   // the standard view has its own block and no fold
    var d = doc.querySelector('.product-details__description'); if (!d) return;
    if (infoBox && infoBox.parentNode && infoBox.nextSibling === d) return;
    if (!infoBox) {
      infoBox = doc.createElement('div'); infoBox.id = 'ddtv-info'; infoBox.className = 'ddtv-info'; infoBox.setAttribute('role', 'region'); infoBox.setAttribute('aria-label', 'Two ways to view this mattress');
      infoBox.innerHTML = infoHtml(false) + '<div class="ddtv-info__a"></div>';
      var to = doc.createElement('button'); to.type = 'button'; to.className = 'ddtv-btn'; to.id = 'ddtv-to-standard'; to.textContent = 'Open the Standard Product View'; to.onclick = classic;
      foldBtn = doc.createElement('button'); foldBtn.type = 'button'; foldBtn.className = 'ddtv-fold';
      foldBtn.onclick = function () { var on = doc.documentElement.classList.toggle('ddtv-desc-open'); foldBtn.setAttribute('aria-expanded', String(on)); foldBtn.textContent = on ? 'Fold the description' : 'Read the full description'; if (fallback) inlineApply(true); };
      var a = infoBox.querySelector('.ddtv-info__a'); a.appendChild(to); a.appendChild(foldBtn);
    }
    var open = doc.documentElement.classList.contains('ddtv-desc-open');
    foldBtn.setAttribute('aria-expanded', String(open)); foldBtn.textContent = open ? 'Fold the description' : 'Read the full description';
    d.parentNode.insertBefore(infoBox, d);
  }

  /* the classic view: the shop's own page, the television steps aside; one button brings it back */
  function classic() {
    if (!host) return; var wasStd = doc.documentElement.classList.contains('ddtv-classic') || !classic.done; classic.done = true;   /* the page's first draw is the start, not a step: no scrolling */
    if (fallback) inlineApply(false);
    doc.documentElement.classList.remove('ddtv-on', 'ddtv-desc-open');
    doc.documentElement.classList.add('ddtv-classic');
    if (infoBox && infoBox.parentNode) infoBox.parentNode.removeChild(infoBox); infoBox = null; foldBtn = null;
    if (!doc.getElementById('ddtv-backbox')) {
      var r = shopRoot(); if (!r) return;
      var bx = doc.createElement('div'); bx.id = 'ddtv-backbox'; bx.className = 'ddtv-info'; bx.setAttribute('role', 'region'); bx.setAttribute('aria-label', 'Two ways to view this mattress');
      bx.innerHTML = infoHtml(true) + '<div class="ddtv-info__a"></div>';
      var bk = doc.createElement('button'); bk.id = 'ddtv-back'; bk.type = 'button'; bk.textContent = 'Open the Optimised Preview'; bk.onclick = tvOn;
      bx.querySelector('.ddtv-info__a').appendChild(bk); r.parentNode.insertBefore(bx, r);
    }
    if (!wasStd) try { global.scrollTo && global.scrollTo(0, Math.max(0, (doc.getElementById('ddtv-backbox').getBoundingClientRect().top + (global.pageYOffset || 0)) - 80)); } catch (e) { /* the page stays where it is */ }
  }
  function tvOn() {
    doc.documentElement.classList.remove('ddtv-classic');
    doc.documentElement.classList.add('ddtv-on');
    var bx = doc.getElementById('ddtv-backbox'); if (bx && bx.parentNode) bx.parentNode.removeChild(bx);
    if (A) { A.S.view = 'tv'; A.draw(); }
    ensureFold();
    try { var hy = host ? host.getBoundingClientRect().top + (global.pageYOffset || 0) : 0; global.scrollTo(0, Math.max(0, hy - 8)); } catch (e) { /* the page stays where it is */ }   /* the Compact Module opens at its own top, wherever the visitor was in the Standard Module */
    /* the television's start-up plays the first time the visitor opens the Compact Module (never in automated browsers or with ?ignite=0) */
    if (!ignited && !(global.navigator && global.navigator.webdriver) && !/ignite=0/.test(global.location.search)) { ignited = true; try { global.__ignite && global.__ignite(); } catch (e) { /* the module simply opens without it */ } }
  }

  /* The approved design is drawn for the whole width of the screen (its own maximum is 1440 px, centred); the shop's column is
     narrower (1120 px). The television therefore takes the page's full width and the design centres itself, as approved. */
  /* full width (the television spans the whole screen whatever column the shop puts it in). Owner, 27 Nov (iPad): after a choice the television was
     pushed to the right by ~270 px. The old code measured the host against the VIEWPORT (getBoundingClientRect) and only on 'resize'; on an iPad the
     viewport itself moves (the toolbar, the rubber-band bounce, zoom) and the shop re-lays its columns after a choice, so a measurement taken at the
     wrong moment, or never retaken, left the television off-centre. Now the position is taken in DOCUMENT coordinates (the offset chain, which no
     scrolling, bounce or zoom can disturb), it is re-checked whenever the shop's page changes or anything resizes, and the page cannot scroll sideways. */
  function docLeft(el) { var x = 0; for (var e = el; e; e = e.offsetParent) x += e.offsetLeft || 0; return x; }
  function bleed() {
    if (!host || !host.parentNode) return;
    var cw = doc.documentElement.clientWidth || global.innerWidth;
    var cur = parseFloat(host.style.marginLeft) || 0, natural = docLeft(host) - cur;
    var vv = global.visualViewport, r = host.getBoundingClientRect(), sx = global.pageXOffset || 0;
    /* the box measurement is exact to the sub-pixel, but only to be trusted when the viewport is plain (no zoom, no offset) and agrees with the offsets */
    if ((!vv || (Math.abs(vv.scale - 1) < 0.001 && !vv.offsetLeft)) && Math.abs((r.left + sx - cur) - natural) < 2) natural = r.left + sx - cur;
    host.style.maxWidth = 'none';
    if (host.style.width !== cw + 'px') host.style.width = cw + 'px';
    if (Math.abs(-natural - cur) > 0.5) host.style.marginLeft = (-natural) + 'px';
  }
  var onResize = function () { clearTimeout(onResize.t); onResize.t = setTimeout(bleed, 60); };

  /* ---------- mount and unmount (Ecwid swaps product pages without reloading) ---------- */
  function schedule() { if (pending) return; pending = setTimeout(function () { pending = null; pull(); ensureFold(); galScan(); loopScan(); stdLive(); bleed(); }, 80); }
  function mount(pid) {
    if (host && doc.body.contains(host)) return host;
    if (isPhone() && !global.__ddtvForceTv) return null;
    var pd = shopRoot(); if (!pd || !pd.parentNode) return null;
    pageStyle();
    /* first of all: from this moment the shop's own top row (the path Home / Store / ..., the title, the 100 px above) is hidden, so the loader's
       hold can pass the job on without a gap and nothing shows while the television is built (on a slow tablet that takes seconds) */
    doc.documentElement.classList.add('ddtv-on');
    try {
    host = doc.createElement('div'); host.id = 'ddtv-experience'; host.setAttribute('data-ddtv', 'tv');
    pd.parentNode.insertBefore(host, pd);
    var R = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    app = global.__DDTVX_TV(R, {   // the television, built from the approved design
      shop: shop, addToBag: addToBag, checkout: checkout, classic: classic, after: push,
      firstTime: function () { if (ignited) return false; ignited = true; return true; },   // owner, 27 Nov: the start-up plays at the start of every fresh page load (not only once per tab session); the shop's own page changes within that load do not replay it
      attach: function (api) { A = api; pull.ps = priceSig(); pull(); }
    });
    } catch (err) { unmount(); return null; }   // if the television cannot be built, the shop's page is given back whole
    bleed(); global.addEventListener('resize', onResize); global.addEventListener('orientationchange', onResize);
    if (global.visualViewport) global.visualViewport.addEventListener('resize', onResize);
    if (global.ResizeObserver) { try { ro = new global.ResizeObserver(onResize); ro.observe(doc.documentElement); if (host.parentNode) ro.observe(host.parentNode); } catch (e) { ro = null; } }
    ensureFold();
    mo = new MutationObserver(schedule);
    mo.observe(pd, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'selected', 'disabled'] });
    doc.addEventListener('change', onNativeChange, true); doc.addEventListener('focusin', stdFocus, true); doc.addEventListener('pointerdown', stdFocus, true);
    poll = setInterval(function () { if (!doc.hidden) { keep(); pull(); } }, 1500);
    lastPid = pid;
    galScan(); loopScan();
    keep();
    return host;
  }
  /* the page's state is asserted, not assumed: if the shop's own script ever removes the style or the class while the television is on, it is put back within a moment */
  function keep() {
    var cl = doc.documentElement.classList; if (!host || !A) return;
    if (!doc.getElementById('ddtv-page-css')) pageStyle();
    galScan(); loopScan();
    if (A.S && A.S.view === 'tv' && !cl.contains('ddtv-classic')) {
      if (!cl.contains('ddtv-on')) cl.add('ddtv-on');
      if (!inForce()) { adopt(); fallback = true; }
      if (fallback) inlineApply(true);
    }
  }
  function onNativeChange(e) { if (e.target && e.target.closest && e.target.closest('.details-product-option')) schedule(); }
  function unmount() {
    if (mo) mo.disconnect(); mo = null; clearInterval(poll); poll = null;
    doc.removeEventListener('change', onNativeChange, true); doc.removeEventListener('focusin', stdFocus, true); doc.removeEventListener('pointerdown', stdFocus, true); global.removeEventListener('resize', onResize);
    global.removeEventListener('orientationchange', onResize); if (global.visualViewport) global.visualViewport.removeEventListener('resize', onResize); if (ro) ro.disconnect(); ro = null;
    if (host && host.parentNode) host.parentNode.removeChild(host);
    if (infoBox && infoBox.parentNode) infoBox.parentNode.removeChild(infoBox);
    if (fallback) inlineApply(false); fallback = false;
    host = null; app = null; A = null; foldBtn = null; infoBox = null;
    doc.documentElement.classList.remove('ddtv-on', 'ddtv-desc-open', 'ddtv-classic');
    var bx = doc.getElementById('ddtv-backbox'); if (bx && bx.parentNode) bx.parentNode.removeChild(bx);
  }

  function onPage(page) {
    var pid = page && page.type === 'PRODUCT' ? Number(page.productId) : null;
    if (pid != null && PRODUCTS.indexOf(pid) >= 0) { if (lastPid !== pid) unmount(); var tries = 0; (function go() { if (!mount(pid) && ++tries < 40 && !isPhone()) setTimeout(go, 150); })(); }
    else unmount();
  }
  /* The id of the product page on screen (the class Ecwid puts on it); used when Ecwid announced the page before this file ran. */
  function currentProductId() {
    var n = doc.querySelector('[class*="ecwid-productBrowser-ProductPage-"]');
    var m = n && /ecwid-productBrowser-ProductPage-(\d+)/.exec(String(n.className));
    return m ? Number(m[1]) : null;
  }
  var booted = false;
  function boot() {
    if (booted) return; booted = true;
    var E = global.Ecwid;
    E.OnPageLoaded.add(onPage);
    if (E.OnProductSelectedOptionsChanged) E.OnProductSelectedOptionsChanged.add(function () { schedule(); });
    if (E.OnCartChanged) E.OnCartChanged.add(onCart);
    var id = currentProductId(); if (id == null && global.__ddtvPage) id = Number(global.__ddtvPage.productId);
    if (id != null) onPage({ type: 'PRODUCT', productId: id });
  }
  (function waitEcwid(n) {
    if (global.Ecwid && global.Ecwid.OnPageLoaded) { boot(); return; }
    if (n < 300) setTimeout(function () { waitEcwid(n + 1); }, 100);
  })(0);

  /* the page's rules are checked, not assumed: if the stylesheet is in the page but not in force (a browser that holds style updates), the same rules
     are also given as a constructable sheet, which does not depend on the head */
  var adopted, fallback;   // (declared, not assigned here: boot() above has already mounted and may have set them)
  function inForce() {
    try {
      var t = doc.querySelector('.product-details__top'); if (t) return global.getComputedStyle(t).width === '1px';
      if (infoBox && infoBox.isConnected) return global.getComputedStyle(infoBox).borderLeftWidth === '4px';
    } catch (e) { /* cannot tell: leave it */ }
    return true;
  }
  function adopt() { if (adopted) return; try { var sh = new global.CSSStyleSheet(); sh.replaceSync(PAGE_CSS); doc.adoptedStyleSheets = (doc.adoptedStyleSheets || []).concat([sh]); adopted = true; } catch (e) { /* an older browser: nothing more to try */ } }
  /* insurance by effect, not by cause (owner, 26 Nov, iPad: the television stood with the shop's top row, sidebar and old description around it until
     something made Safari apply the page's rules): if the rules are not in force while the television is on, the same hiding is also written on the elements
     themselves; it is taken back with the classic view and with unmount */
  function inlineApply(on) {
    var each = function (sel, props, set) { var n = doc.querySelectorAll(sel); for (var i = 0; i < n.length; i++) for (var k in props) { if (set) n[i].style.setProperty(k, props[k], 'important'); else n[i].style.removeProperty(k); } };
    each('.product-details__top,.product-details__product-title,.product-details__sidebar,.details-product-share', HIDE, on);
    each('#tile-product-details .ins-tile__wrap', { 'margin-top': '0' }, on);
    each('.product-details__description', { 'max-height': '0', overflow: 'hidden', padding: '0', margin: '0' }, on && !doc.documentElement.classList.contains('ddtv-desc-open'));
  }

  /* ===== the gallery of the standard module (owner, 26 Nov). The module's markup (.dd-gal) is a plain slider that works without script; the engine makes the dots
     tappable, adds the arrows and a mouse drag, and opens the picture large (a lightbox) with a close button, Esc and a tap outside. ===== */
  var lb, lbKey, lbFrom;
  function lbClose() {
    if (!lb) return; if (lb.parentNode) lb.parentNode.removeChild(lb); lb = null; doc.removeEventListener('keydown', lbKey, true); doc.documentElement.style.overflow = '';
    if (lbFrom && lbFrom.focus) try { lbFrom.focus({ preventScroll: true }); } catch (e) { /* none */ } lbFrom = null;
  }
  function lbShow(items, i, from) {
    i = (i + items.length) % items.length; var it = items[i]; lbFrom = from || lbFrom;
    if (!lb) {
      lb = doc.createElement('div'); lb.id = 'ddtv-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Picture');
      lb.addEventListener('click', function (e) { var t = e.target.closest ? e.target.closest('button,i') : null; if (t) { var ds = t.getAttribute('data-s'); if (ds === 'p') lbShow(items, lb.__i - 1); else if (ds === 'n') lbShow(items, lb.__i + 1); else if (t.tagName === 'BUTTON') lbClose(); else lbShow(items, +t.getAttribute('data-i')); return; } if (e.target === lb || (e.target.classList && e.target.classList.contains('ddtv-lb__b'))) lbClose(); });
      var sx = null; lb.addEventListener('pointerdown', function (e) { sx = e.clientX; }); lb.addEventListener('pointerup', function (e) { if (sx == null) return; var dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 60) lbShow(items, lb.__i + (dx < 0 ? 1 : -1)); });
      lbKey = function (e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); lbClose(); } else if (e.key === 'ArrowRight') { e.preventDefault(); lbShow(items, lb.__i + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); lbShow(items, lb.__i - 1); } };
      doc.addEventListener('keydown', lbKey, true); doc.documentElement.style.overflow = 'hidden'; (doc.body || doc.documentElement).appendChild(lb);
    }
    lb.__i = i; var dots = ''; for (var k = 0; k < items.length; k++) dots += '<i data-i="' + k + '"' + (k === i ? ' class="on"' : '') + '></i>';
    lb.innerHTML = '<div class="ddtv-lb__b' + (it.cut ? ' cut' : ' whole') + '"><img alt=""><button type="button" data-s="x" aria-label="Close the picture">' + AX + '</button></div><div class="ddtv-lb__t"></div><div class="ddtv-lb__d">' + dots + '</div>' + (items.length > 1 ? '<button type="button" data-s="p" aria-label="Previous picture">' + AP + '</button><button type="button" data-s="n" aria-label="Next picture">' + AN + '</button>' : '');
    lb.querySelector('img').src = it.url; lb.querySelector('img').setAttribute('alt', it.alt || ''); lb.querySelector('.ddtv-lb__t').textContent = it.label || '';
    var c = lb.querySelector('button'); if (c && c.focus) try { c.focus({ preventScroll: true }); } catch (e) { /* none */ }
  }
  function galWire(g) {
    var v = g.querySelector('.dd-gal__v'); if (!v) return; g.setAttribute('data-ddg', '1');
    var sl = v.querySelectorAll('.dd-gal__s'), dots = g.querySelectorAll('.dd-gal__dot'), n = sl.length, raf = 0, drag = null, moved = false, cur = 0;
    var items = []; for (var k = 0; k < n; k++) { var im = sl[k].querySelector('img'); items.push({ url: im ? (im.currentSrc || im.src) : '', alt: im ? im.getAttribute('alt') : '', label: g.getAttribute('data-label') || '', cut: /\bdd-cut\b/.test(sl[k].className) }); }
    var show = function (i) { cur = i; for (var d = 0; d < dots.length; d++) dots[d].className = 'dd-gal__dot' + (d === i ? ' on' : ''); };
    var go = function (i, smooth) { i = Math.max(0, Math.min(n - 1, i)); v.scrollTo({ left: i * v.clientWidth, behavior: smooth ? 'smooth' : 'auto' }); show(i); };
    show(0);
    for (var d = 0; d < dots.length; d++) (function (d2) { dots[d2].setAttribute('role', 'button'); dots[d2].setAttribute('tabindex', '0'); dots[d2].setAttribute('aria-label', 'Picture ' + (d2 + 1) + ' of ' + n); dots[d2].addEventListener('click', function () { go(d2, true); }); dots[d2].addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(d2, true); } }); })(d);
    g.removeAttribute('aria-hidden'); var dw = g.querySelector('.dd-gal__d'); if (dw) dw.removeAttribute('aria-hidden');
    v.addEventListener('scroll', function () { if (raf) return; raf = global.requestAnimationFrame(function () { raf = 0; var i = Math.max(0, Math.min(n - 1, Math.round(v.scrollLeft / (v.clientWidth || 1)))); if (i !== cur) show(i); }); });
    v.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button !== 0) return; drag = { x: e.clientX, s: v.scrollLeft, i: cur }; moved = false; });
    v.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x; if (!moved && Math.abs(dx) > 5) { moved = true; v.className += ' dd-drag'; try { v.setPointerCapture(e.pointerId); } catch (x) { /* none */ } } if (moved) v.scrollLeft = drag.s - dx; });
    var end = function (e) { if (!drag) return; var dd = drag, dx = e.clientX - dd.x; drag = null; v.__moved = moved; if (!moved) return; v.className = v.className.replace(/\s*dd-drag/, ''); var t = Math.round(v.scrollLeft / (v.clientWidth || 1)); if (t === dd.i && Math.abs(dx) > 40) t = dd.i + (dx < 0 ? 1 : -1); go(t, true); };
    v.addEventListener('pointerup', end); v.addEventListener('pointercancel', end);
    v.addEventListener('click', function (e) { if (v.__moved) { v.__moved = false; return; } var s = e.target.closest ? e.target.closest('.dd-gal__s') : null; if (!s) return; if (e.target.closest('summary')) e.preventDefault(); var i = 0; while ((s = s.previousElementSibling)) i++; lbShow(items, i, e.target); });
  }
  /* ===== Revision 04: THE LIVE LAYER OF THE STANDARD MODULE. The shop's description holds the text; the television (already on the page)
     fills its drawings and pickers, keeps them in step with the shop's own dropdowns, and, when the customer opens a dropdown beside the text,
     brings the topic of that choice into view. A picker never orders anything: it sets the shop's dropdown, as the customer would. ===== */
  var stdFam = null, stdSig = '';
  var STD_SEC = { size: 'bp-size', depth: 'bp-height', firmness: 'bp-firmness', cover: 'bp-covers' };

  /* ===== Revision 08: THE GUIDED SELECTION. The television guides the visitor from one choice to the next; so does the Standard Module.
     Whatever the visitor chooses first (a picker beside the text, or the shop's own dropdown), the next choice still to make opens,
     comes into view and is marked "Step n of 4". When the four choices are made, the page leads to Add to Bag. Nothing is ordered: the
     visitor presses Add to Bag. ===== */
  var STD_ORDER = ['size', 'firmness', 'depth', 'cover'];
  var STD_ASK = { size: 'Choose your size', depth: 'Choose your depth', firmness: 'Choose your firmness', cover: 'Choose your cover' };
  function stdClearNext() { var o = doc.querySelectorAll('.dd-next'); for (var i = 0; i < o.length; i++) { o[i].classList.remove('dd-next'); o[i].removeAttribute('data-dd-step'); } }
  /* Owner, 7 Dec: selecting is a PROCESS first, automation second. While the customer chooses (focus on the shop's dropdown, or a card of the module), the module shows the place of that
     choice; when the choice is confirmed the chosen card winks once (a confirmation); only after that does the page move on to the next choice. */
  function stdRoleOf(sel) {
    var o = sel && sel.closest ? sel.closest('.details-product-option') : null; if (!o) return null;
    var t = txt(o.querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label'));
    for (var r in ROLE) if (ROLE[r].test(t)) return r; return null;
  }
  function stdFlash(role) {
    var c = role ? doc.querySelector('#bp-top [data-pk="' + role + '"][aria-pressed="true"]') : null; if (!c) return null;
    c.classList.remove('dd-flash'); void c.offsetWidth; c.classList.add('dd-flash'); clearTimeout(c.__fl); c.__fl = setTimeout(function () { c.classList.remove('dd-flash'); }, 1500); return c;
  }
  function stdAdvance(e) {
    if (!doc.documentElement.classList.contains('ddtv-classic') || !stdTop()) return;
    var o = e && e.target && e.target.closest ? e.target.closest('.details-product-option') : null; if (!o) return;
    var role = stdRoleOf(e.target);
    clearTimeout(stdAdvance.t); clearTimeout(stdAdvance.n); clearTimeout(stdAdvance.r);
    stdAdvance.t = setTimeout(function () {      // after the television has caught up with the shop's choice: first the confirmation, here, at the place of the choice
      var c = stdFlash(role), sec = role ? doc.getElementById(STD_SEC[role]) : null;
      if (c && sec) { stdOpen(sec); var rc = c.getBoundingClientRect(), vh = global.innerHeight || 800; if (rc.top < stdOff() || rc.bottom > vh - 10) stdScrollTo(sec); }
      stdAdvance.n = setTimeout(function () {    // then, once the customer has seen it, the next step
        var shop = readShop(), done = 0, next = null, r;
        for (var i = 0; i < STD_ORDER.length; i++) { r = STD_ORDER[i]; if (shop[r]) done++; else if (!next) next = r; }
        stdClearNext(); try { stdOrder(); } catch (x) { /* extra */ }
        if (next) {
          var el = doc.getElementById(STD_SEC[next]); if (!el) return;
          el.classList.add('dd-next'); el.setAttribute('data-dd-step', 'Next: ' + STD_ASK[next] + ' · ' + done + ' of ' + STD_ORDER.length + ' chosen');
          stdOpen(el); stdScrollTo(el); stdHit(el);
          // on a tablet the native picker closes after the choice and the page may be put back where it was; once the picker has gone, make sure the next topic is really in view
          try { if (e.target && e.target.blur) e.target.blur(); } catch (x) { /* extra */ }
          stdAdvance.r = setTimeout(function () { var rc2 = el.getBoundingClientRect(), vh2 = global.innerHeight || 800; if (rc2.top < stdOff() - 6 || rc2.top > vh2 * 0.45) stdScrollTo(el); }, 650);
        } else {
          var bag = doc.getElementById('ddtv-order') || doc.querySelector('.details-product-purchase__add-to-bag') || doc.querySelector('.details-product-purchase');
          if (bag) { try { bag.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (x) { bag.scrollIntoView(); } stdHit(bag); }
        }
      }, 1100);
    }, 260);
  }

  /* ===== Revision 09: YOUR ORDER. When every choice of the shop is made, the shop's own Add to Bag turns green and a short card under it says that the
     order is ready for Checkout and Place Your Order. Until then a quiet line says what is still to choose. Nothing is pressed or ordered here:
     the customer presses Add to Bag. ===== */
  var DDO_CSS = 'button.dd-ready{background:#3E6B1F!important;color:#fff!important;border-color:#fff!important;box-shadow:0 0 0 3px #fff,0 0 0 6px #3E6B1F!important;animation:ddoGlow 1.7s ease-out 1}' +
    'button.dd-ready:hover,button.dd-ready:focus-visible{background:#2F5416!important;color:#fff!important}button.dd-ready .form-control__button-text::before{content:"\\2713\\00a0"}' +
    '@keyframes ddoGlow{0%{box-shadow:0 0 0 3px #fff,0 0 0 3px #3E6B1F}45%{box-shadow:0 0 0 3px #fff,0 0 0 13px rgba(62,107,31,.28)}100%{box-shadow:0 0 0 3px #fff,0 0 0 6px #3E6B1F}}' +
    '#ddtv-order{margin:12px 0 0;font-family:inherit;color:#26331A}#ddtv-order .ddo__c{background:#fff;border:1.5px solid #3E6B1F;border-radius:12px;padding:12px 14px;box-shadow:0 6px 18px rgba(38,51,26,.10)}' +
    '#ddtv-order .ddo__h{display:flex;gap:10px;align-items:flex-start}#ddtv-order .ddo__t{flex:none;width:26px;height:26px;border-radius:8px;background:#3E6B1F;color:#fff;display:grid;place-items:center}' +
    '#ddtv-order b{display:block;font-size:16px;font-weight:600;line-height:1.25;letter-spacing:.005em}#ddtv-order p{margin:3px 0 0;font-size:14px;font-weight:400;line-height:1.45;color:#33412A}#ddtv-order p strong{font-weight:700}' +
    '#ddtv-order .ddo__p{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:10px 0 0;padding-top:9px;border-top:1px solid #D5DCC8}#ddtv-order .ddo__p span{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#4B5440;margin-right:auto}#ddtv-order .ddo__p s{font-size:14px;font-weight:500;color:#5A5A44}#ddtv-order .ddo__p b{display:inline;font-size:22px;font-weight:700;color:#26331A}#ddtv-order .ddo__s{margin:4px 0 0;font-size:13px;color:#33412A}#ddtv-order .ddo__s strong{color:#2F5416}' +
    '#ddtv-order ol{list-style:none;display:flex;gap:6px;margin:11px 0 0;padding:0}#ddtv-order li{flex:1 1 0;min-width:0;text-align:center;padding:6px 4px;border-radius:8px;border:1.5px solid #8A9477;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#4B5440;background:#fff;line-height:1.2}' +
    '#ddtv-order li.on{background:#3E6B1F;border-color:#3E6B1F;color:#fff}#ddtv-order .ddo__hint{margin:0;font-size:13px;font-weight:500;color:#4B4732}' +
    '@media (prefers-reduced-motion:reduce){button.dd-ready{animation:none}}';
  function ddEsc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var DDO_WORDS = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
  function stdOrder() {
    var old = doc.getElementById('ddtv-order'), btn = doc.documentElement.classList.contains('ddtv-classic') ? shopBagButton() : null;
    if (!btn) { if (old && old.parentNode) old.parentNode.removeChild(old); return; }
    if (!doc.getElementById('ddtv-order-css')) { var st = doc.createElement('style'); st.id = 'ddtv-order-css'; st.textContent = DDO_CSS; (doc.head || doc.documentElement).appendChild(st); }
    var r = shopRoot(), os = r ? r.querySelectorAll('.details-product-option') : [], n = 0, done = 0, miss = [], i, o, s, ok, t;
    for (i = 0; i < os.length; i++) {
      o = os[i]; s = o.querySelector('select');
      if (s) ok = !!chosenText(s); else if (o.querySelector('input[type=radio]')) ok = !!o.querySelector('input[type=radio]:checked'); else continue;
      n++; if (ok) done++; else { t = txt(o.querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label')); miss.push(t.charAt(0).toUpperCase() + t.slice(1).toLowerCase()); }
    }
    var ready = n > 0 && !miss.length, h = '', pt = ready ? priceTexts() : null, pr = '';
    if (pt && pt.cur) pr = '<div class="ddo__p"><span>Your price</span>' + (pt.old ? '<s>' + ddEsc(pt.old) + '</s>' : '') + '<b>' + ddEsc(pt.cur) + '</b></div>' + (pt.old ? '<p class="ddo__s">' + (pt.save ? '<strong>You save ' + ddEsc(pt.save.amount) + ' (' + pt.save.pct + '%)</strong>' : '<strong>Promotion applied</strong>') + (!pt.save && pt.badge ? ' &middot; ' + ddEsc(pt.badge) : '') + '. The discount is already in this price.</p>' : '');
    btn.classList.toggle('dd-ready', ready);
    if (ready) h = '<div class="ddo__c"><div class="ddo__h"><span class="ddo__t" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><div><b>Your order is ready</b><p>All ' + (DDO_WORDS[n] || n) + ' choices are made. Press <strong>Add to Bag</strong>, then go on to Checkout and Place Your Order.</p></div></div>' + pr + '<ol aria-label="Your order, step by step"><li class="on">Choices</li><li>Add to Bag</li><li>Checkout</li><li>Place order</li></ol></div>';
    else if (done) h = '<p class="ddo__hint">Still to choose: ' + miss.join(' &middot; ') + '</p>';
    if (!h) { if (old && old.parentNode) old.parentNode.removeChild(old); return; }
    if (!old) { old = doc.createElement('div'); old.id = 'ddtv-order'; old.setAttribute('role', 'status'); old.setAttribute('aria-live', 'polite'); }
    var anchor = btn.closest('.details-product-purchase__add-to-bag') || btn;
    if (old.previousElementSibling !== anchor) anchor.insertAdjacentElement('afterend', old);
    if (old.__h !== h) { old.__h = h; old.innerHTML = h; }
  }
  function stdTop() { return doc.getElementById('bp-top'); }
  /* Owner, 7 Dec: the shop prices each size as a whole, so its list shows every size as "(+£797)", which reads as a fee. In the Standard Module the list shows the size alone;
     the real price is in the price line above and in the order card. Display only: the option's value, and the shop's own price, are not touched. */
  var STD_FEE = /\s*\(\s*[+\-\u2212]\s*£\s*[\d.,\s\u00a0]+\)\s*$/;
  function stdTidySizes() {
    var sel = selectFor('size'); if (!sel) return;
    for (var i = 0; i < sel.options.length; i++) { var o = sel.options[i], t = o.textContent || '';
      if (STD_FEE.test(t)) { if (!o.hasAttribute('data-dd-raw')) o.setAttribute('data-dd-raw', t); o.textContent = t.replace(STD_FEE, ''); } }
  }
  function stdLive(force) {
    try { stdOrder(); } catch (e) { /* the order card is an extra */ }
    var top = stdTop(); if (!top || !A || !A.art || !A.pick) return;
    if (!top.__ddw) { top.__ddw = 1; top.addEventListener('click', stdClick); doc.addEventListener('change', stdAdvance, true); doc.addEventListener('wheel', stdStop, { passive: true }); doc.addEventListener('touchmove', stdStop, { passive: true }); }
    top.classList.add('dd-live');
    stdTidySizes();
    var sig = JSON.stringify(readShop()) + '|' + stdFam;
    if (!force && sig === stdSig && top.__ddd) return; stdSig = sig; top.__ddd = 1;
    var a = top.querySelectorAll('[data-dd-art]'), i, h;
    for (i = 0; i < a.length; i++) { try { h = A.art(a[i].getAttribute('data-dd-art')); } catch (e) { h = ''; } if (h) { a[i].innerHTML = h; a[i].classList.add('on'); } }
    var p = top.querySelectorAll('[data-dd-pick]');
    for (i = 0; i < p.length; i++) { try { h = A.pick(p[i].getAttribute('data-dd-pick'), { fam: stdFam }); } catch (e) { h = ''; } if (h) { p[i].innerHTML = h; p[i].classList.add('on'); } }
    // the firmness calculator (Round LXIV): built and wired ONCE, so that typing and sliding are never interrupted by a redraw; afterwards it only follows the shared body
    var c = top.querySelectorAll('[data-dd-calc]');
    for (i = 0; i < c.length; i++) { try { if (!A.calc) break;
      if (!c[i].__ddc) { h = A.calc('html'); if (!h) continue; c[i].innerHTML = h; c[i].classList.add('on'); c[i].__ddc = 1; A.calc('wire', c[i]); }
      A.calc('sync', c[i]); } catch (e) { /* the calculator is an extra: the pickers below keep working without it */ } }
  }
  function setNative(r, k) {
    var sel = selectFor(r); if (!sel) return false;
    for (var i = 0; i < sel.options.length; i++) if (shopKey(r, txt(sel.options[i])) === k && !sel.options[i].disabled) { if (sel.selectedIndex !== i) { sel.selectedIndex = i; fire(sel, 'input'); fire(sel, 'change'); } return true; }
    return false;
  }
  function stdOff() { var b = doc.getElementById('bp-bar'); return (b ? b.offsetHeight : 0) + 18; }
  function stdScrollTo(el) { if (!el) return; var y = el.getBoundingClientRect().top + (global.pageYOffset || 0) - stdOff(); try { global.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); } catch (e) { global.scrollTo(0, Math.max(0, y)); } }
  function stdOpen(el) { for (var e = el; e && e !== doc.body; e = e.parentNode) if (e.tagName === 'DETAILS') e.open = true;
    if (el && el.classList && el.classList.contains('bp-tw')) { var dd = el.querySelector(':scope > details'); if (dd) dd.open = true; } }   // Revision 07: a preview card (film or photograph) sits outside its section; opening the card's id opens the section below it
  function stdStop() { clearTimeout(stdAdvance.n); clearTimeout(stdAdvance.r); }   // the customer is steering: a pending step forward must not take the page back
  function stdJump(id) { var el = doc.getElementById(id); if (!el) return; stdStop(); stdOpen(el); stdScrollTo(el); stdHit(el); }
  function stdHit(el) { el.classList.add('dd-hit'); clearTimeout(el.__hit); el.__hit = setTimeout(function () { el.classList.remove('dd-hit'); }, 1700); }
  function stdClick(e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-pk],[data-dd-jump],[data-dd-top],[data-dd-compact],[data-dd-yt]') : null; if (!t) return;
    if (t.hasAttribute('data-dd-jump')) { e.preventDefault(); stdJump(t.getAttribute('data-dd-jump')); return; }
    if (t.hasAttribute('data-dd-top')) { e.preventDefault(); stdScrollTo(doc.getElementById('bp-top-head')); return; }
    if (t.hasAttribute('data-dd-compact')) { e.preventDefault(); tvOn(); return; }
    if (t.hasAttribute('data-dd-yt')) {   // Revision 07: the full film loads only now, in the privacy-enhanced player; the plain YouTube link stays under it in case the shop blocks embedded players
      e.preventDefault(); var yid = t.getAttribute('data-dd-yt'), yb = doc.createElement('div'); yb.className = 'bp-ytp';
      yb.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + yid + '?autoplay=1&rel=0&playsinline=1" title="The full film" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><a href="https://www.youtube.com/watch?v=' + yid + '" target="_blank" rel="noopener">Open the film on YouTube</a>';
      t.parentNode.replaceChild(yb, t); return;
    }
    var r = t.getAttribute('data-pk'), k = t.getAttribute('data-k');
    if (r === 'fam') { stdFam = k; stdLive(true); return; }
    if (setNative(r, k)) schedule();
  }
  /* the customer opens a dropdown beside the text: the topic of that choice comes into view, open, and answers the choice being made */
  function stdFocus(e) {
    if (!doc.documentElement.classList.contains('ddtv-classic')) return;
    var o = e.target && e.target.closest ? e.target.closest('.details-product-option') : null; if (!o || !stdTop()) return;
    var t = txt(o.querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label'));
    for (var r in ROLE) if (ROLE[r].test(t)) {
      var el = doc.getElementById(STD_SEC[r]); if (!el) return;
      if (stdFocus.r === r && Date.now() - stdFocus.t < 1500) return; stdFocus.r = r; stdFocus.t = Date.now();
      stdOpen(el); var rc = el.getBoundingClientRect(), vh = global.innerHeight || 800;
      if (rc.top < stdOff() - 4 || rc.top > vh * 0.4) stdScrollTo(el);
      stdHit(el); return;
    }
  }
  function galScan() { var g = doc.querySelectorAll('.dd-gal:not([data-ddg])'); for (var i = 0; i < g.length; i++) { try { galWire(g[i]); } catch (e) { g[i].setAttribute('data-ddg', 'x'); } } }
  /* Films of the Standard Module (owner, 6 Dec): the short film of a topic and the preview at the top only play, in their own frame, while they are on screen.
     They never open: no controls, no big-screen button. Nothing is downloaded until the frame comes near the screen; with "reduce motion" on, the first picture is shown and nothing moves. */
  var loopIO = null, calmMotion = false; try { calmMotion = !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
  function loopPlay(v, on) {
    try {
      if (on) { if (!v.getAttribute('src') && v.getAttribute('data-src')) v.setAttribute('src', v.getAttribute('data-src') + (calmMotion ? '#t=0.4' : ''));
        if (!calmMotion) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
      else if (v.getAttribute('src')) v.pause();
    } catch (e) {}
  }
  function loopScan() {
    var vs = doc.querySelectorAll('video.dd-loop:not([data-ddl])'); if (!vs.length) return;
    for (var i = 0; i < vs.length; i++) { var v = vs[i]; v.setAttribute('data-ddl', '1'); v.muted = true;
      if (global.IntersectionObserver) { if (!loopIO) loopIO = new global.IntersectionObserver(function (es) { for (var j = 0; j < es.length; j++) loopPlay(es[j].target, es[j].isIntersecting); }, { rootMargin: '160px 0px' }); loopIO.observe(v); }
      else loopPlay(v, true); }
  }

  /* ?ddtv=debug (kept for the tab, ?ddtv=nodebug ends it): a small read-out in the corner with what the page is doing, for a screenshot from a device that cannot be inspected */
  (function debugPanel() {
    var q = global.location.search, on = false;
    try { if (/[?&]ddtv=debug\b/.test(q)) global.sessionStorage.setItem('ddtvDebug', '1'); if (/[?&]ddtv=nodebug\b/.test(q)) global.sessionStorage.removeItem('ddtvDebug'); on = global.sessionStorage.getItem('ddtvDebug') === '1'; } catch (e) { on = /[?&]ddtv=debug\b/.test(q); }
    if (!on) return;
    var b = doc.createElement('pre'); b.id = 'ddtv-debug';
    b.setAttribute('style', 'position:fixed;left:6px;bottom:6px;z-index:2147483647;margin:0;padding:6px 8px;max-width:94vw;background:rgba(0,0,0,.82);color:#9f9;font:11px/1.35 Menlo,monospace;white-space:pre-wrap;pointer-events:none;border-radius:6px');
    var vis = function (sel) { var e = doc.querySelector(sel); if (!e) return '-'; var r = e.getBoundingClientRect(), cs = global.getComputedStyle(e); return (r.width > 2 && r.height > 2 && cs.visibility !== 'hidden' && cs.opacity !== '0') ? 'SHOWN ' + Math.round(r.height) : 'hidden'; };
    setInterval(function () {
      if (!b.parentNode) (doc.body || doc.documentElement).appendChild(b);
      var f = doc.getElementById('ddtv-font'), pc = doc.getElementById('ddtv-page-css'), e = doc.getElementById('ddtv-early'), h = doc.getElementById('ddtv-experience');
      b.textContent = 'ddtv ' + (CFG.version || 'dev') + '  t=' + Math.round(global.performance ? global.performance.now() : 0) + ' ms  ' + global.innerWidth + 'x' + global.innerHeight + ' screen ' + (global.screen && global.screen.width) + 'x' + (global.screen && global.screen.height) + '\n' +
        'html: ' + doc.documentElement.className.replace(/\s+/g, ' ') + '\n' +
        'page css: ' + (pc ? (pc.sheet ? pc.sheet.cssRules.length + ' rules' : 'NO SHEET') : 'MISSING') + '  in force: ' + (infoBox ? inForce() : 'n/a') + '  adopted: ' + adopted + '  inline: ' + fallback + '  early: ' + (e ? 'yes' : 'no') + '\n' +
        'font link: ' + (f ? 'media=' + f.media + (f.sheet ? ' loaded' : ' loading') : 'none') + '  fonts: ' + (doc.fonts ? doc.fonts.status : '?') + '\n' +
        'top row: ' + vis('.product-details__top') + '   title: ' + vis('.product-details__product-title') + '\n' +
        'sidebar: ' + vis('.product-details__sidebar') + '   description: ' + vis('.product-details__description') + '\n' +
        'host: ' + (h ? Math.round(h.getBoundingClientRect().height) : 'none') + '  A: ' + (A ? 'set' : 'null') + '  view: ' + (A && A.S ? A.S.view : '-') + '  hidden: ' + doc.hidden;
    }, 700);
  })();

  global.DDTVX = {
    version: CFG.version || 'dev', mount: mount, unmount: unmount, pull: pull, push: push,
    state: function () { return { shop: readShop(), tv: A ? ROLES.reduce(function (o, r) { o[r] = tvKey(r, A.S); return o; }, {}) : null, price: priceTexts(), mounted: !!host } },
    _test: { shopKey: shopKey, onPage: onPage, isPhone: isPhone, currentProductId: currentProductId }
  };
})(window, document);
