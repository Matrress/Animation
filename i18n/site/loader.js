/* Readable form; the pasted form is loader.min.html (the owner's shortened version, live since 31 Dec 2026) and goes out only through ddtv-loader/field.py.
   The wait of 6 s is for a slow line: with 1.5 s it took the old file written in the field, and a visitor saw an older Italian (found 31 Dec 2026).
   __BAKED__ stays with Italian alone: every further language comes from the pointer, because the field has no room for a list.
   The one line in the shop's site-wide code field, for every language. __BAKED__ is the list of files known when it was pasted; the pointer on the media
   server (ddtv/site-langs.js) names the newer ones, so new wording and new languages need no new paste. Only names of our own language files are accepted. */
(function (w, d) {
  var m = /^\/([a-z]{2})(?:\/|$)/i.exec(w.location.pathname), l = m && m[1].toLowerCase(), H = 'https://media.divinedunlop.com/ddtv/', B = __BAKED__, went = 0;
  if (!l || w.__ddLangLoader) return; w.__ddLangLoader = 1; d.documentElement.setAttribute('data-dd-lang-loader', '1');
  function add(u, f) { var s = d.createElement('script'); s.src = u; s.async = true; if (f) s.onload = s.onerror = f; (d.head || d.documentElement).appendChild(s); }
  function go() { if (went) return; went = 1; var P = w.__ddLangs, n = P && Object.prototype.hasOwnProperty.call(P, l) ? P[l] : B[l]; if (typeof n !== 'string' || !/^site-[a-z]{2}-[0-9a-f]{20}\.js$/.test(n) || n.slice(5, 7) !== l) n = B[l]; if (n) add(H + n); }
  add(H + 'site-langs.js?t=' + Math.floor(Date.now() / 6e5), go); setTimeout(go, 6000);
})(window, document);
