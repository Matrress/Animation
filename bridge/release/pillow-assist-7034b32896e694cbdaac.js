/* The pillows: "Pillow Only" or "Pillow + Case". One small layer for every screen, phones included: it stands in the place of the shop's own case selector and in the
   Pillow Case section of the Classic View. It only presses the shop's own selector; names of the cases and their prices are read from it, nothing is typed here.
   If it cannot find the selector it does nothing and the shop's selector stays as it is. ?ddtv=off: nothing. Loaded as an "assist" file beside the television and alone on phones. */
(function (w, d) {
  if (/[?&]ddtv=off\b/.test(w.location.search) || w.__ddCase) return; w.__ddCase = 1;
  var NAMES = ['Pillow Only', 'Natural Cotton', 'Aloe Vera Blend', 'Cashmere & Silver Ions'], pics = {}, OK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var CSS = '.ddk{--k:#003B60;--p:#E3F4FB;margin:0 0 6px!important;color:var(--k)!important;font-family:var(--f,inherit)!important;text-align:left!important}.ddk *{box-sizing:border-box!important;font-family:inherit!important;letter-spacing:normal!important;text-transform:none!important;max-height:none!important}.ddk p{margin:0 0 8px!important;font-size:16px!important;font-weight:700!important;line-height:1.3!important;color:var(--k)!important}.ddk .s{margin:14px 0 8px!important;font-size:15px!important}.ddk>div{display:grid!important;gap:8px!important;grid-template-columns:repeat(2,minmax(0,1fr))!important}.ddk>.f{grid-template-columns:repeat(3,minmax(0,1fr))!important}.ddk button{position:relative!important;display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:2px!important;width:100%!important;min-height:44px!important;margin:0!important;padding:12px!important;border:1.5px solid var(--k)!important;border-radius:12px!important;background:#fff!important;color:var(--k)!important;font:inherit!important;text-align:left!important;cursor:pointer!important;-webkit-appearance:none!important;appearance:none!important}.ddk button:focus-visible{outline:3px solid var(--k)!important;outline-offset:3px!important}.ddk b,.ddk span,.ddk em{display:block!important;color:inherit!important;font-style:normal!important}.ddk b{font-size:16px!important;font-weight:700!important;line-height:1.2!important}.ddk span{font-size:14px!important;font-weight:400!important;line-height:1.3!important}.ddk em{margin-top:auto!important;padding-top:6px!important;font-size:15px!important;font-weight:700!important;line-height:1.2!important}.ddk button[aria-pressed=true]{background:var(--k)!important;color:#fff!important}.ddk i{position:absolute!important;top:8px!important;right:8px!important;display:grid!important;place-items:center!important;width:22px!important;height:22px!important;border-radius:50%!important;background:#fff!important;color:var(--k)!important}.ddk .m b{padding-right:24px!important}.ddk .f button{padding:6px 6px 10px!important}.ddk .f img{display:block!important;position:static!important;min-height:0!important;max-width:100%!important;width:100%!important;height:64px!important;margin:0 0 6px!important;border-radius:8px!important;object-fit:cover!important}.ddk .f b{padding:0 4px!important;font-size:14px!important}.ddk .f em{padding:4px 4px 0!important;font-size:14px!important}.ddk .f button:not([aria-pressed=true]):hover,.ddk .m button:not([aria-pressed=true]):hover{background:var(--p)!important}#bp-top .ddk .f img{height:96px!important}[data-ddk-on]>.product-details-module__title,[data-ddk-on] .form-control--select{position:absolute!important;visibility:hidden!important;width:1px!important;height:1px!important;overflow:hidden!important;margin:0!important}.ddk{container-type:inline-size}@container (max-width:290px){.ddk>.m,.ddk>.f{grid-template-columns:minmax(0,1fr)!important}.ddk .f button{display:grid!important;grid-template-columns:52px minmax(0,1fr)!important;column-gap:8px!important;padding:6px!important;align-items:center!important}.ddk .f img{grid-row:1/3!important;width:52px!important;height:44px!important;margin:0!important}.ddk .f b{padding:0 26px 0 0!important}.ddk .f em{padding:0!important;margin:0!important}.ddk em{padding-top:2px!important}}';   /* !important: the shop's own rules for buttons and pictures are stronger than a class */
  function txt(e) { return ((e && e.textContent) || '').replace(/\s+/g, ' ').trim(); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function kind(t) { return /cashmere|silver/i.test(t) ? 3 : /aloe/i.test(t) ? 2 : /cotton/i.test(t) ? 1 : /without|no\s+pillow|select/i.test(t) ? 0 : -1; }
  function field() {
    var o = d.querySelectorAll('.details-product-option'), i, s, k, r;
    for (i = 0; i < o.length; i++) if (/case|cover/i.test(txt(o[i].querySelector('.details-product-option__title,.product-details-module__title'))) && (s = o[i].querySelector('select'))) {
      r = { box: o[i], sel: s, c: [], now: -1 };
      [].forEach.call(s.options, function (p, n) { var t = txt(p), m = /\(\s*\+\s*([^)]+)\)\s*$/.exec(t); k = p.disabled || /^please\s+choose/i.test(t) ? -1 : kind(t); if (k >= 0 && !r.c[k]) r.c[k] = { n: n, add: m ? '+ ' + m[1].trim() : '' }; if (n === s.selectedIndex) r.now = k; });
      return r.c[0] && (r.c[1] || r.c[2] || r.c[3]) ? r : null;
    }
    return null;
  }
  function set(F, k) {
    w.__ddCaseSeen = 1; if (!F.c[k] || F.sel.selectedIndex === F.c[k].n) return;
    F.sel.selectedIndex = F.c[k].n; ['input', 'change'].forEach(function (n) { F.sel.dispatchEvent(new Event(n, { bubbles: true })); });
  }
  function num(t) { return +String(t).replace(/[^\d.]/g, '') || 0; }
  function html(F, all, P) {
    var has = F.now > 0, low = F.c.slice(1).filter(Boolean).sort(function (a, b) { return num(a.add) - num(b.add); })[0], b = function (key, on, inner) { return '<button type="button" data-ddk="' + key + '" aria-pressed="' + on + '">' + (on ? '<i>' + OK + '</i>' : '') + inner + '</button>'; };
    var h = '<p>With or Without a Case?</p><div class="m">' + b(0, F.now === 0, '<b>Pillow Only</b><span>Without a case</span><em>No extra cost</em>') + b('case', has, '<b>Pillow + Case</b><span>One of three fabrics, with a zip</span><em>' + (has ? esc(F.c[F.now].add) : low && low.add ? 'from ' + esc(low.add) : '') + '</em>') + '</div>';
    if (has || all) h += '<p class="s">' + (has ? 'Choose the Fabric' : 'The Three Cases You Can Add') + '</p><div class="f">' + [1, 2, 3].map(function (k) { return F.c[k] ? b(k, F.now === k, (P[k] ? '<img src="' + esc(P[k]) + '" alt="">' : '') + '<b>' + esc(NAMES[k]) + '</b><em>' + esc(F.c[k].add) + '</em>') : ''; }).join('') + '</div>';
    return h;
  }
  function draw(e, F, all, P, col) {
    var h = html(F, all, P), a; if (e.__h === h) return; a = d.activeElement && e.contains(d.activeElement) ? d.activeElement.getAttribute('data-ddk') : null;
    e.__h = h; e.innerHTML = h; if (col[0]) e.style.setProperty('--k', col[0]); if (col[1]) e.style.setProperty('--p', col[1]); if (col[2]) e.style.setProperty('--f', col[2]);
    if (a != null && (a = e.querySelector('[data-ddk="' + a + '"]'))) a.focus({ preventScroll: true });
  }
  function bg(s) { var e = d.querySelector(s), c = e && w.getComputedStyle(e).backgroundColor; return c && !/, 0\)$|transparent/.test(c) ? c : ''; }
  function make(cls) { var e = d.createElement('div'); e.className = 'ddk'; e.setAttribute('role', 'group'); e.setAttribute('aria-label', 'With or without a pillow case'); return e; }
  function tick() {
    var ptr = d.getElementById('ddtv-pointer'), id = ptr && ptr.getAttribute('data-ddtv-model') === 'pillow' && ptr.getAttribute('data-ddtv-product'), F, e, pk, P, col; if (!id || !(F = field())) return;
    if (!d.getElementById('ddk-css')) { e = d.createElement('style'); e.id = 'ddk-css'; e.textContent = CSS; d.head.appendChild(e); }
    pk = d.querySelector('#bp-top [data-dd-pick="cover"]');
    if (!pics[id] && pk) { e = pk.querySelectorAll('.dd-cov img'); if (e.length === 4) pics[id] = [].map.call(e, function (x) { return x.getAttribute('src'); }); }
    P = pics[id] || []; col = [bg('#bp-top .dd-hd__t'), bg('#bp-top .dd-key li')]; e = F.box.querySelector('.product-details-module__title'); if (e) col[2] = w.getComputedStyle(e).fontFamily;   /* the shop's own font */
    e = F.box.querySelector('.ddk'); if (!e) { e = make(); F.box.insertBefore(e, F.box.firstChild); } draw(e, F, false, P, col); F.box.setAttribute('data-ddk-on', '');
    if (pk) { e = pk.querySelector('.ddk'); if (!e) { pk.innerHTML = ''; pk.classList.add('on'); e = pk.appendChild(make()); } draw(e, F, true, P, col); }
  }
  function safe() { try { tick(); } catch (e) { /* the shop's own selector is still there */ } }
  d.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.ddk [data-ddk]'), F, k; if (!b || !(F = field())) return; k = b.getAttribute('data-ddk');
    if (k === 'case') { if (F.now < 1) set(F, F.c[1] ? 1 : F.c[2] ? 2 : 3); } else set(F, +k);
    safe(); setTimeout(safe, 60);
  });
  d.addEventListener('change', function () { setTimeout(safe, 0); }, true); w.setInterval(safe, 500); safe();
})(window, document);
