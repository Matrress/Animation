/* Words on the front pictures (owner, 26 Dec 2026): the pictures carry no lettering, so the words are real text that a translation can replace.
   Coordinates are in the 2000 x 1500 space of the front picture; `len` is the width of the face the word lies on: a longer word is squeezed into it. */
import { words as heights } from './heights-drawing.mjs';
const INK = '#16527A';
export const FRONT_LABELS = {
  'bio-support-dual': { main: [{ t: 'MEDIUM', x: 628, y: 874, a: 13.4, size: 92, len: 478, c: INK }, { t: 'FIRM', x: 782, y: 1056, a: 15.6, size: 92, len: 312, c: INK }], heights },
  'partners-topper': { main: [{ t: 'MEDIUM', x: 634, y: 1126, a: 0, size: 44, len: 190, c: '#111111', mid: 1 }, { t: 'FIRM', x: 1348, y: 1126, a: 0, size: 44, len: 116, c: '#111111', mid: 1 }] }
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function labelsSvg(words, fit, attrs) {
  return `<svg ${attrs || ''} viewBox="0 0 2000 1500" preserveAspectRatio="xMidYMid ${fit}" aria-hidden="true" focusable="false">` + words.map((w) =>
    `<text style="transform:translate(${w.x}px,${w.y}px) rotate(${w.a}deg)!important;transform-origin:0 0!important" text-anchor="${w.mid ? 'middle' : w.end ? 'end' : 'start'}"${w.len ? ` textLength="${w.len}" lengthAdjust="spacing"` : ''} fill="${w.c}" font-family="Chillax, 'Helvetica Neue', Arial, sans-serif" font-weight="${w.w || 600}" font-size="${w.size}">${esc(w.t)}</text>`).join('') + '</svg>';
}
/* the runtime for pictures the script draws (the television, inside its shadow root, and the enlarged picture): appended to the engine as text */
export const RUNTIME = `
    function frontLabels(root) {
      var L = C.frontLabels; if (!L || !root || !window.MutationObserver) return;
      var names = L.map(function (f) { return f.pic.split('/').pop(); }), NS = 'http://www.w3.org/2000/svg';
      function place(img) {
        var s = img.__frl, p = img.parentNode; if (!p) return;
        var w = img.offsetWidth, h = img.offsetHeight, cs = getComputedStyle(img), fit = cs.objectFit, pos = cs.objectPosition.split(' ');
        var k = fit === 'cover' ? Math.max(w / 2000, h / 1500) : Math.min(w / 2000, h / 1500);
        var at = function (v, free) { return v && v.indexOf('%') > 0 ? free * parseFloat(v) / 100 : (parseFloat(v) || free / 2); };
        s.style.cssText = 'position:absolute;pointer-events:none;overflow:hidden;margin:0;left:' + img.offsetLeft + 'px;top:' + img.offsetTop + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + cs.borderRadius;
        s.setAttribute('viewBox', '0 0 ' + (w || 1) + ' ' + (h || 1));
        s.firstChild.setAttribute('style', 'transform:translate(' + at(pos[0], w - 2000 * k) + 'px,' + at(pos[1], h - 1500 * k) + 'px) scale(' + k + ')!important;transform-origin:0 0!important');
      }
      function add(img) {
        var p = img.parentNode, src = img.getAttribute('src') || '', n = -1; for (var q = 0; q < names.length; q++) if (src.indexOf(names[q]) >= 0) n = q;
        if (img.__frl && img.__frln !== n) { if (img.__frl.parentNode) img.__frl.parentNode.removeChild(img.__frl); img.__frl = null; }
        if (img.__frl || !p || n < 0) return;
        if (img.nextElementSibling && img.nextElementSibling.getAttribute('data-frl') !== null) return;
        var s = document.createElementNS(NS, 'svg'), g = document.createElementNS(NS, 'g'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('data-frl', 'js'); s.appendChild(g);
        L[n].words.forEach(function (d) {
          var t = document.createElementNS(NS, 'text'), a = { style: 'transform:translate(' + d.x + 'px,' + d.y + 'px) rotate(' + d.a + 'deg)!important;transform-origin:0 0!important', 'text-anchor': d.mid ? 'middle' : d.end ? 'end' : 'start', fill: d.c, 'font-family': "Chillax, 'Helvetica Neue', Arial, sans-serif", 'font-weight': d.w || 600, 'font-size': d.size };
          if (d.len) { a.textLength = d.len; a.lengthAdjust = 'spacing'; }
          Object.keys(a).forEach(function (n) { t.setAttribute(n, a[n]); }); t.textContent = d.t; g.appendChild(t);
        });
        if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
        p.insertBefore(s, img.nextSibling); img.__frl = s; img.__frln = n; place(img); img.addEventListener('load', function () { place(img); });
        if (window.ResizeObserver) new ResizeObserver(function () { place(img); }).observe(img);
      }
      function scan() { var l = root.querySelectorAll('img'); for (var i = 0; i < l.length; i++) add(l[i]); }
      new MutationObserver(scan).observe(root === document ? document.documentElement : root, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] }); scan();
    }
`;
