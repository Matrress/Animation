/* Divine DunlopDreams Collection — optional enhancement for the one-screen collection map (.ddc).
   The description HTML works on its own: every tile is a real link to its model page, and that is how it behaves with the script too:
   one click or one tap on the picture, the name or the button opens the model. There is no floating preview any more.
   The hover effect is pure CSS (see ddc.css). This script only marks the component as enhanced and mounts the decision navigator
   (nav.js) when the description carries its .ddc__nv block.
   Ecwid renders category descriptions itself and recreates them on every in-store navigation, so the script runs from the site-wide custom code
   (see INSTALL.md), re-scans on Ecwid.OnPageLoaded and on DOM changes, and initialises each .ddc once.
   Vanilla JS, no globals except window.DDC. */
(function () {
  'use strict';
  var VERSION = '3.15.0';
  if (window.DDC && window.DDC.version) { window.DDC.scan(); return; }

  function init(root) {
    if (root.getAttribute('data-ddc')) return;
    if (!root.querySelector('.ddc__tiles') || !root.querySelector('.ddc__row')) return;
    root.setAttribute('data-ddc', VERSION);
    root.classList.add('ddc--js');
    if (window.DDCNav) window.DDCNav.mount(root);   // the decision navigator (mattress collection only: needs its .ddc__nv block)
  }

  function scan() {
    if (window.DDCNav) window.DDCNav.gc();
    var list = document.querySelectorAll('.ddc:not([data-ddc])');
    for (var i = 0; i < list.length; i++) init(list[i]);
  }

  var queued = false;
  function soon() { if (queued) return; queued = true; (window.requestAnimationFrame || setTimeout)(function () { queued = false; scan(); }); }

  window.DDC = { version: VERSION, scan: scan };
  if (window.MutationObserver) new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true });
  function hook() {
    if (window.Ecwid && window.Ecwid.OnPageLoaded && window.Ecwid.OnPageLoaded.add) { window.Ecwid.OnPageLoaded.add(function () { soon(); }); return true; }
    return false;
  }
  if (!hook()) { var tries = 0, t = setInterval(function () { if (hook() || ++tries > 60) clearInterval(t); }, 500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
})();
