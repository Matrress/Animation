/* Look Inside in the Interactive View: the mattress comes apart, goes together, and each part answers. One button on the opening picture, one panel under the menu.
   Shared by every model; pictures, texts and colours are filled in by look-inside/build.py. It only reads: no option, price or choice is touched. */
window.__DDINSIDE = function (R) {
  'use strict';
  var D = __DATA__, CSS = __CSS__, busy = 0, S = {};
  function q(s) { return R.querySelector(s); }
  function all(s, f) { [].forEach.call(R.querySelectorAll(s), f); }
  function place() {   /* the engine draws its opening picture again on every return, so the button is put back when it is missing */
    if (busy) return; busy = 1;
    if (!q('#ddi-css')) { var st = document.createElement('style'); st.id = 'ddi-css'; st.textContent = CSS; R.appendChild(st); }
    var h = q('.m-home .pvw, .pvw, .hph'); if (h && !h.querySelector('[data-ddi="open"]')) { var b = document.createElement('button'); b.type = 'button'; b.className = 'ddi-go'; b.setAttribute('data-ddi', 'open'); b.textContent = 'Look Inside'; h.appendChild(b); }
    if (q('.ddi') && q('.ddq')) q('.ddi').remove();   /* certificates opened from the menu take its place */
    busy = 0;
  }
  function close(back) { var p = q('.ddi'); if (!p) return; p.remove(); if (back) { var b = q('[data-ddi="open"]'); if (b) b.focus({ preventScroll: true }); } }
  function rich() {
    var p = q('.ddi'), P = S.p < 0 ? D.intro : D.parts[S.p], sc = p.querySelector('.ddi-m');
    p.querySelector('.ddi-t').innerHTML = P; sc.classList.toggle('ddi-ap', S.ap); sc.classList.toggle('ddi-sel', S.p >= 0);
    [].forEach.call(p.querySelectorAll('.ddi-l'), function (l) { l.classList.toggle('ddi-on', S.p >= 0 && l.getAttribute('data-p').split(' ').indexOf(String(S.p)) >= 0); });
    [].forEach.call(p.querySelectorAll('.ddi-o'), function (o) { o.classList.toggle('ddi-on', o.getAttribute('data-o') === String(S.p)); });
    [].forEach.call(p.querySelectorAll('[data-ddi^="p"]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ddi') === 'p' + S.p); });
    [].forEach.call(p.querySelectorAll('[data-ddi^="s"]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ddi') === 's' + S.s); });
    p.querySelector('[data-ddi="a"]').textContent = S.ap ? 'Put It Together' : 'Take It Apart';
  }
  function open(b) {
    var st = q('.st'), hd = q('#hd') || q('header'), nv = q('[data-cert]'), p = document.createElement('section'), box = nv && nv.closest('header') || hd || nv.parentNode;
    S = { p: -1, s: 0, ap: false }; p.className = 'ddi'; p.setAttribute('aria-label', 'Look inside'); p.style.top = Math.round(box.getBoundingClientRect().bottom - st.getBoundingClientRect().top) + 'px';
    p.innerHTML = D.html; st.appendChild(p); rich(); p.querySelector('[data-ddi="a"]').focus({ preventScroll: true });
    if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) setTimeout(function () { if (q('.ddi') === p && !S.ap && S.p < 0) { S.ap = true; rich(); } }, 750);   /* it opens by itself once, to show what it can do */
  }
  function inside(P, x, y) { var i, j, c = false; for (i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
  function touch(e) {   /* which layer lies under the finger: the highest one first */
    var m = q('.ddi-m'), r = m.getBoundingClientRect(), k = 1200 / r.width, x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k, L = [].slice.call(m.querySelectorAll('.ddi-l')).reverse(), i, l, h, t;
    for (i = 0; i < L.length; i++) { l = L[i]; h = +l.getAttribute('data-h'); t = y - (l.getBoundingClientRect().top - r.top) * k; if (l.getAttribute('data-p') && inside([[34, 262], [742, 8], [1166, 120], [1166, 120 + h], [470, 432 + h], [34, 262 + h]], x, t)) return +l.getAttribute('data-p').split(' ')[0]; }
    return -1;
  }
  R.addEventListener('click', function (e) {
    var c = e.target.closest, t = c ? e.target.closest('button,a') : null, p = e.target.closest && e.target.closest('.ddi'), v = t && t.getAttribute('data-ddi'), n;
    if (v === 'open') { e.stopImmediatePropagation(); e.preventDefault(); close(); open(t); return; }
    if (!p) { if (t) close(); return; }
    e.stopImmediatePropagation(); e.preventDefault();
    if (v === 'x') close(1);
    else if (v === 'buy') { close(); var b = null; all('.nav .nv, .onav button, #hd button', function (x) { if (!b && /select|buy/i.test(x.textContent)) b = x; }); if (!b) all('.st button', function (x) { if (!b && x.offsetWidth && /choose/i.test(x.textContent)) b = x; }); if (b) b.click(); }
    else if (v === 'a') { S.ap = !S.ap; S.p = -1; rich(); }
    else if (v && v[0] === 's') { S.s = +v.slice(1); p.querySelector('.ddi-w').innerHTML = D.stacks[S.s]; p.querySelector('.ddi-m').classList.toggle('ddi-ap', S.ap); void p.offsetWidth; S.ap = true; rich(); }
    else if (v && v[0] === 'p') { n = +v.slice(1); S.p = S.p === n ? -1 : n; S.ap = true; rich(); }
    else if (!t && e.target.closest('.ddi-m')) { n = touch(e); if (n >= 0) { S.p = S.p === n ? -1 : n; S.ap = true; rich(); } }
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && q('.ddi')) { e.stopPropagation(); close(1); } }, true);
  if (window.MutationObserver) new MutationObserver(place).observe(R, { childList: true, subtree: true });
  setTimeout(place, 0);
};
