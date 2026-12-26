/* Revision 19.7 (17 Dec 2026): the Classic View's way home. Botanic Dual Plush and both Bio models (Revision 19.8 adds Bio Comfort, whose ids are bp-*).
   A small Home icon at the start of the sticky topic bar and the name in the header both open the Interactive View at its start (the Overview).
   Nothing in the description changes: the host adds the icon to the bar, and the page's own style stays untouched (one small style element of its own).
   Shared by botanic-dual-plush/v3/build-v3.mjs and bio-comfort/build-bio.mjs; `once` is the builder's exact-one-match replacer. */
export function patchHostHome(host, once) {
  /* 1. a press on [data-dd-home] (the icon or the name): the Interactive View, at its start */
  host = once(host, "closest('[data-pk],[data-dd-jump],[data-dd-top],[data-dd-compact],[data-dd-yt]')", "closest('[data-pk],[data-dd-jump],[data-dd-top],[data-dd-compact],[data-dd-home],[data-dd-yt]')", 'home 1');
  host = once(host, "if (t.hasAttribute('data-dd-compact')) { e.preventDefault(); tvOn(); return; }",
    "if (t.hasAttribute('data-dd-compact')) { e.preventDefault(); tvOn(); return; }\n    if (t.hasAttribute('data-dd-home')) { e.preventDefault(); tvOn(); try { if (A && A.go) A.go({ k: 'home' }); } catch (er) { /* the television stays where it is */ } return; }", 'home 2');
  /* 2. the icon and the name, added while the Classic View is open */
  host = once(host, '  function stdLive(force) {\n', `  function stdHome() {
    if (!doc.documentElement.classList.contains('ddtv-classic')) return;
    var top = stdTop(); if (!top) return; var bar = top.querySelector('#bdp-bar,#bp-bar') || doc.getElementById('bdp-bar') || doc.getElementById('bp-bar'); if (!bar) return;
    if (!doc.getElementById('ddhome-css')) {
      var st = doc.createElement('style'); st.id = 'ddhome-css';
      st.textContent = '#bdp-bar a.bdp-home,#bp-bar a.bdp-home{display:inline-flex;align-items:center;justify-content:center;width:32px;height:27px;padding:0;border-radius:8px;background:var(--lime);border-color:var(--lime);color:#2C2A1E!important}#bdp-bar a.bdp-home svg,#bp-bar a.bdp-home svg{width:18px;height:18px}.dd-title[data-dd-home]{cursor:pointer}.dd-title[data-dd-home]:hover{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:6px}';
      doc.head.appendChild(st);
    }
    if (!bar.querySelector('.bdp-home')) {
      var h = doc.createElement('a'); h.className = 'bdp-home'; h.href = '#' + top.id; h.setAttribute('data-dd-home', '1'); h.setAttribute('aria-label', 'Home: the start of the Interactive View'); h.title = 'Home';
      h.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 11.4L12 4.2l8.4 7.2" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.2 10v9h4.1v-5.2h3.4V19h4.1v-9" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      bar.insertBefore(h, bar.firstChild);
    }
    var t = top.querySelector('.dd-title');
    if (t && !t.hasAttribute('data-dd-home')) {
      t.setAttribute('data-dd-home', '1'); t.setAttribute('role', 'link'); t.setAttribute('tabindex', '0'); t.title = 'Open the Interactive View';
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); t.click(); } });
    }
  }
  function stdLive(force) {
    try { stdHome(); } catch (e) { /* the Home icon is an extra */ }
`, 'home 3');
  return host;
}
