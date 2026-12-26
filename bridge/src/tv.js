/* The bridge in the Interactive View: "Healthy Sleep" (how this product helps the body, five aspects on one picture) and "Our Models" (the way to every other product).
   One button in the menu on every screen, two on the opening screen. Shared by every model; words, picture and colours are filled in by bridge/apply.py. It only reads: no option, price or choice is touched. */
window.__DDBODY = function (R) {
  'use strict';
  var HTML = __HTML__, CSS = __CSS__, busy = 0, from = null;
  function q(s) { return R.querySelector(s); }
  function all(s, f, p) { [].forEach.call((p || R).querySelectorAll(s), f); }
  function make(cls, act, text) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('data-ddb', act); b.innerHTML = text; return b; }
  function place() {   /* the engine draws its menu and its opening picture again on every return, so each button is put back when it is missing */
    if (busy) return; busy = 1;
    if (!q('#ddb-css')) { var st = document.createElement('style'); st.id = 'ddb-css'; st.textContent = CSS; R.appendChild(st); }
    all('.nav,.onav,#hd .vw', function (n) {
      var vw = n.classList.contains('vw'), on = n.classList.contains('onav');
      if (vw && n.parentNode.querySelector('.nav,.onav')) return;
      var c = n.querySelector('[data-cert]') || vw && n.parentNode.querySelector('[data-cert]'); if (!c || c.parentNode.querySelector('[data-ddb="body"]')) return;
      var b = make((on ? 'on1' : vw ? 'dcb' : 'nv') + ' ddb-n', 'body', 'Healthy Sleep'); b.setAttribute('aria-expanded', String(!!q('.ddb'))); c.parentNode.insertBefore(b, c); n.classList.add('ddb-6');
    });
    var go = q('.ddi-go'), h = go ? go.parentNode : q('.m-home .pvw'), w;
    if (h) {
      if (!go) all('.pvw *', function (x) { if (!x.children.length && /^touch the bed$/i.test(x.textContent.trim())) go = x; });
      var g = h.querySelector('.ddb-go'); if (!g) { g = make('ddb-go', 'body', 'Healthy Sleep'); h.appendChild(g); }
      if (go && !g.hasAttribute('data-at')) { var a = h.getBoundingClientRect(), c2 = go.getBoundingClientRect(); w = a.width || 1; if (c2.width) { g.setAttribute('data-at', '');
        if (h.closest('.hph') || !go.classList.contains('ddi-go')) { g.style.right = ((a.right - c2.right) / w * 100) + '%'; g.style.top = ((c2.bottom - a.top) / (a.height || 1) * 100 + 2) + '%'; }   /* no room beside it: under it */
        else { g.style.right = ((a.right - c2.left) / w * 100 + 1.3) + '%'; g.style.top = ((c2.top - a.top) / (a.height || 1) * 100) + '%'; } } }
    }
    var l = q('.m-home .ovt .olk') || q('.hero .htx .hlink'), m = l && l.parentNode;
    if (m && !m.querySelector('.ddb-m')) {
      var o = make(l.className + ' ddb-m', 'models', 'Our Models '), i = l.querySelector('i,svg'); if (i) o.appendChild(i.cloneNode(true)); l.parentNode.insertBefore(o, l.nextSibling);
      if (getComputedStyle(l).position === 'absolute') { o.style.left = ((l.offsetLeft + l.offsetWidth) / (m.clientWidth || 1) * 100 + 6) + '%'; } else l.classList.add('ddb-l');
    }
    if (q('.ddb') && (q('.ddq') || q('.ddi'))) close();
    busy = 0;
  }
  function mark(v) { all('.ddb-n', function (b) { b.setAttribute('aria-expanded', String(v)); }); }
  function close(back) { var p = q('.ddb'); if (!p) return; p.remove(); mark(false); if (back) { var b = null; all('[data-ddb="' + (from || 'body') + '"]', function (x) { if (!b && x.offsetWidth) b = x; }); if (b) b.focus({ preventScroll: true }); } }
  function tab(p, t) { p.dataset.t = t; all('.ddb-h [data-ddb]', function (x) { if (x.hasAttribute('aria-pressed')) x.setAttribute('aria-pressed', String(x.getAttribute('data-ddb') === t)); }, p); p.scrollTop = 0; }
  function view(p, v) { p.dataset.v = v; all('.ddb-a button', function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-ddb') === 'v' + v)); }, p); }
  function open(t) {
    all('.ddq .ddq-x,.ddi [data-ddi="x"]', function (x) { x.click(); });
    var st = q('.st'), c = q('[data-cert]'), hd = c && c.closest('header') || q('#hd') || q('header') || c.parentNode, p = document.createElement('section'); from = t;
    p.className = 'ddb'; p.setAttribute('aria-label', 'Healthy sleep and our models'); p.style.top = Math.round(hd.getBoundingClientRect().bottom - st.getBoundingClientRect().top) + 'px'; p.innerHTML = HTML; st.appendChild(p); tab(p, t); view(p, 'o'); mark(true); p.querySelector('.ddb-x').focus({ preventScroll: true });
  }
  R.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('button,a') : null; if (!t) return; var p = q('.ddb'), a = t.getAttribute('data-ddb'), inside = p && p.contains(t);
    if (!inside && !a) { close(); return; }   /* any other button works as before; the panel only steps aside */
    e.stopImmediatePropagation(); if (t.tagName !== 'A') e.preventDefault();
    if (!inside) { if (p && p.dataset.t === a) close(1); else { close(); open(a); } }
    else if (a === 'x') close(1); else if (a === 'body' || a === 'models') tab(p, a); else if (a) view(p, a.slice(1));
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && q('.ddb')) { e.stopPropagation(); close(1); } }, true);
  if (window.MutationObserver) new MutationObserver(place).observe(R, { childList: true, subtree: true });
  setTimeout(place, 0);
};
