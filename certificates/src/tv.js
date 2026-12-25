/* Quality & Certificates in the Interactive View: one button in the model's own menu, one panel under it. Shared by every model; the texts and the
   colours are filled in by certificates/apply.py. It only reads: no option, price or choice is touched. */
window.__DDCERT = function (R) {
  'use strict';
  var HTML = __HTML__, CSS = __CSS__, busy = 0, opener = null;
  function q(s) { return R.querySelector(s); }
  function place() {   /* the engine draws its menu again on every screen, so the button is put back when it is missing */
    if (busy) return; busy = 1;
    if (!q('#ddq-css')) { var st = document.createElement('style'); st.id = 'ddq-css'; st.textContent = CSS; R.appendChild(st); }
    [].forEach.call(R.querySelectorAll('.nav,.onav,#hd .vw'), function (n) {
      var vw = n.classList.contains('vw'), nav = n.classList.contains('nav') || n.classList.contains('onav');
      if (vw && n.parentNode.querySelector('.nav,.onav')) return;
      if ((vw ? n.parentNode : n).querySelector('[data-cert]')) return;
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-cert', ''); b.setAttribute('aria-expanded', 'false'); b.textContent = 'Certificates';
      b.className = n.classList.contains('onav') ? 'on1' : nav ? 'nv' : 'dcb'; if (nav) n.appendChild(b); else n.parentNode.insertBefore(b, n);
    });
    busy = 0;
  }
  function close(back) { var p = q('.ddq'); if (!p) return; p.remove(); [].forEach.call(R.querySelectorAll('[data-cert]'), function (b) { b.setAttribute('aria-expanded', 'false'); }); if (back) { var b = q('[data-cert]'); [].forEach.call(R.querySelectorAll('[data-cert]'), function (x) { if (x.offsetParent) b = x; }); if (b) b.focus(); } }
  function open(b) {
    var st = q('.st'), hd = b.closest('header') || b.parentNode, p = document.createElement('section'), top = hd.getBoundingClientRect().bottom - st.getBoundingClientRect().top;
    p.className = 'ddq'; p.dataset.v = 'q'; p.setAttribute('aria-label', 'Quality and certificates'); p.style.top = Math.round(top) + 'px'; p.innerHTML = HTML; st.appendChild(p); b.setAttribute('aria-expanded', 'true'); p.querySelector('.ddq-x').focus({ preventScroll: true });
  }
  R.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('button,a') : null; if (!t) return;
    if (t.hasAttribute('data-cert')) { e.stopImmediatePropagation(); e.preventDefault(); if (q('.ddq')) close(1); else open(t); return; }
    var p = t.closest('.ddq');
    if (p) { e.stopImmediatePropagation(); e.preventDefault(); if (t.classList.contains('ddq-x')) close(1); else if (t.dataset.ddq) { p.dataset.v = t.dataset.ddq; [].forEach.call(p.querySelectorAll('[data-ddq]'), function (x) { x.setAttribute('aria-pressed', x.dataset.ddq === t.dataset.ddq); }); p.scrollTop = 0; } return; }
    close();
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && q('.ddq')) { e.stopPropagation(); close(1); } }, true);
  if (window.MutationObserver) new MutationObserver(place).observe(R, { childList: true, subtree: true });
  setTimeout(place, 0);
};
