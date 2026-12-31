/* Divine DunlopDreams site language layer 1.6
   The site's own code sections and any section not yet translated in the editor are written in English. On a page of another language this file replaces
   each English text by its translation (found by fingerprint), keeps internal links inside the language and follows what the sections' scripts add later.
   English pages never load it. A text without a translation stays as it is. Logos, icons, the shop and products are left alone.
   Pictures that hold English words are exchanged for the same picture in the language (__PICS__: file of the shop: file of the language), shop cards included; made by i18n/tools/pictures.py.
   Built per language by i18n/tools/site.py, which fills __LANG__, __DICT__ (fingerprint: text), __BLOCKS__ (whole sentence: its pieces) __RULES__ (texts with numbers)
   __CSS__ (room for longer words) and __SEO__ (page: English title, title, description), used only while the shop still serves the English title. */
(function (w, d) {
  if (w.__ddSiteLang) return; w.__ddSiteLang = 1;
  var L = '__LANG__', T = __DICT__, B = __BLOCKS__, S = __SEO__, G = __PICS__, R = __RULES__.map(function (r) { return [new RegExp(r[0]), r[1]]; });
  if ((d.documentElement.getAttribute('lang') || '').slice(0, 2).toLowerCase().replace(/^n[bn]$/, 'no') !== L) return;
  /* the first section brings its own words for eight languages and falls back to the visitor's browser. Here it starts from its English like every other
     section, so all languages, those eight included, take their words from one dictionary and one glossary. */
  var F = w.fetch, OWN = /(\/divine-hero\/[^?#]*\/)(sheets|i18n)\/[a-z]{2}\.(html|json)/;
  if (F) w.fetch = function (u) { var a = [].slice.call(arguments), m = typeof u === 'string' && OWN.exec(u); if (m && m[2] === 'i18n') return Promise.reject(new Error('words come from the language file')); if (m) a[0] = u.replace(OWN, '$1sheets/en.html'); return F.apply(w, a); };
  /* on a slow line the section may already have taken the browser's language, a different one from the page: its English is put back, its copy from the page
     itself and its panels from its own English file. Copy and panels have the same elements in every language, so texts go back in place and nothing is rebuilt. */
  var other = 0, paired = 0;
  function back(a, b) { if (a.length !== b.length) return; [].forEach.call(a, function (e, i) { var T3 = function (x) { return [].filter.call(x.childNodes, function (n) { return n.nodeType === 3 && n.nodeValue.trim(); }); }, o = T3(b[i]), n = T3(e); n.forEach(function (x, k) { x.nodeValue = o[k] ? o[k].nodeValue : ''; });
    if (o.length > n.length) o.slice(n.length).forEach(function (x) { e.appendChild(d.createTextNode(x.nodeValue)); }); ['aria-label', 'alt'].forEach(function (k) { if (b[i].getAttribute(k)) e.setAttribute(k, b[i].getAttribute(k)); }); e.removeAttribute('lang'); }); }
  function read(u, f) { F.call(w, u).then(function (r) { return r.text(); }).then(function (t) { f(new DOMParser().parseFromString(t, 'text/html')); }).catch(function () {}); }
  function first() { var h = d.querySelector('[data-ddh-lang]'), P = '[id^="ddh-sheet-"]', Q = '[data-ddh-copy],[data-ddh-t]', m; if (!h || !F) return;
    if (h.getAttribute('data-ddh-lang') !== L) { other = 1; h.setAttribute('data-ddh-lang', L); read(w.location.pathname, function (o) { o = o.querySelectorAll('.ddh ' + Q.split(',').join(',.ddh ')); var n = h.querySelectorAll(Q); if (o.length === n.length) [].forEach.call(n, function (e, i) { e.innerHTML = o[i].innerHTML; e.removeAttribute('lang'); }); }); }
    if (other && !paired && d.querySelector(P) && (m = h.querySelector('.ddh__img'))) { paired = 1; read(m.getAttribute('src').replace(/assets\/[^\/]*$/, 'sheets/en.html'), function (o) { [].forEach.call(d.querySelectorAll(P), function (e) { var b = o.getElementById(e.id); if (b) back(e.querySelectorAll('*'), b.querySelectorAll('*')); }); }); } }
  var SKIP = 'script,style,noscript,textarea,select,[contenteditable],[translate="no"],[data-dd-site-lang="off"],[id*="borika" i],[class*="borika" i],[class*="chat-widget"],[data-ddtv-product],.ddtv,.ec-store,.ecwid,[class^="ddb"]:not(p.ddb-line),[class*=" ddb"],[id^="tile-header"],[id^="tile-announcement"]';
  /* the shop's own area is left alone, except the collection guides: our code, shown inside it */
  var GUIDE = '.ddc,.ddc-ov,[class^="ddc__"],[class*=" ddc__"]';
  function off(e) { var s = e.closest(SKIP); return s && !(s.matches('.ec-store,.ecwid') && e.closest(GUIDE)); }
  /* the language switcher keeps its own addresses; the shop puts a "lang-" class on <body> too, which is not a switcher */
  var SWITCH = '[class*="language"]:not(html):not(body),[class*="lang-"]:not(html):not(body),[id*="borika" i],[class*="borika" i]';
  var done = new WeakMap(), HOST = /^https?:\/\/(www\.)?divinedunlop\.com(?=\/|$|\?|#)/i, PRE = /^\/([a-z]{2}|report-abuse)(?=\/|$|\?|#)/;
  var NUM = /^[\d\s.,\u00d7\u2013+\u2032\u2033/\u00b3-]*((kg|cm|mm|st|lb|ft|in|m)\b[\d\s.,\u00d7\u2013+\u2032\u2033/\u00b3-]*)*$/;
  /* legal pages keep one language, the original, until their reviewed translation is in the editor; only their links are followed */
  var LEGAL = /terms|privacy|shipping|return|refund|legal/i.test(w.location.pathname);
  function norm(t) { return t.replace(/\s+/g, ' ').replace(/^ | $/g, ''); }
  function id(t) { for (var a = 0xdeadbeef, b = 0x41c6ce57, i = 0, c; i < t.length; i++) { c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); }
  function find(t) { var v = norm(t), k, i, m; if (!/[A-Za-z]{2}/.test(v)) return null; k = id(v); if (T.hasOwnProperty(k)) return T[k]; if ((k = sentences(v)) != null) return k;
    for (i = 0; i < R.length; i++) if ((m = R[i][0].exec(v))) return R[i][1].replace(/\$(\d)(!?)/g, function (x, n, tr) { var g = m[+n] || ''; return tr ? (find(g) || g) : g; }); return list(v); }
  /* joined texts: sentences and lists are translated part by part, and only when every part is known */
  function sentences(v) { var s = v.match(/[^.!?]+[.!?]+(?=\s|$)/g), o = [], i, x; if (!s || s.length < 2 || norm(s.join('')) !== v) return null; for (i = 0; i < s.length; i++) { if ((x = find(s[i])) == null) return null; o.push(x); } return o.join(' '); }
  function list(v) { var s = /^(.+?)( [\u00b7+] )(.+)$/.exec(v), o; if (!s) return null; o = [s[1], s[3]].map(function (t) { var y = find(t); return y != null ? y : NUM.test(t) ? t : null; }); return o[0] != null && o[1] != null ? o[0] + s[2] + o[1] : null; }
  function put(n, v) { var s = n.nodeValue, a = /^\s*/.exec(s)[0], z = /\s*$/.exec(s)[0], r = a + v + z; if (r !== s) n.nodeValue = r; done.set(n, r); }
  function pieces(e) { var o = [], k = d.createTreeWalker(e, 4), n; while ((n = k.nextNode())) if (norm(n.nodeValue) && !n.parentElement.closest(e.closest('svg') ? 'script,style' : 'script,style,svg')) o.push(n); return o; }
  /* in a drawing only its written labels are translated, never a logo or an icon */
  function label(p) { return !p.closest('svg') || !!p.closest('text'); }
  function text(n) { if (LEGAL || done.get(n) === n.nodeValue || !/[A-Za-z]{2}/.test(n.nodeValue)) return; var p = n.parentElement, e, i, P, b, v; if (!p || off(p) || !label(p)) return;
    /* the first section has its own dictionary: only exact texts are touched here (wording repairs, or its English where it lacks a language) */
    if (p.closest('[data-ddh-t]')) { v = T[id(norm(n.nodeValue))]; if (v != null) put(n, v); return; }
    /* a sentence that is cut by bold words is translated as a whole where the dictionary has it so */
    for (e = p, i = 0; e && i < 3 && e.childNodes.length < 14; e = e.parentElement, i++) { if (e.textContent.length > 700) break; b = B[id(norm(e.textContent))]; if (b) { P = pieces(e); if (P.length === b.length) { P.forEach(function (x, j) { put(x, b[j]); }); return; } } }
    v = find(n.nodeValue); if (v != null) put(n, v); }
  var AT = ['alt', 'aria-label', 'placeholder', 'title', 'data-label', 'data-title'];
  /* the shop writes the addresses of its product cards and of the path above a product without the language; they open the same place, in the language of the page */
  var CARD = /^(https?:\/\/(?:www\.)?divinedunlop\.com)?\/((?:products(?:\/(?!(?:account|cart|checkout|search|pages)\b)[a-z0-9][a-z0-9-]*)?)?)(?=$|[?#\/])/i;
  function card(e) { var v = e.tagName === 'A' && e.closest('.grid-product,.ec-breadcrumbs') && e.getAttribute('href'), t = v && v.replace(CARD, '$1/' + L + '/$2'); if (t && t !== v) e.setAttribute('href', t); }
  /* a picture with English words gives its place to the same picture in this language; if that one does not arrive, the shop's own returns */
  var HOME = 'https://media.divinedunlop.com/ddtv/', FILE = /([\w-]+?)(?:-\d+x\d+)?\.(?:webp|jpe?g|png)(?=$|[?#\s,])/i, kept = new WeakMap();
  function pic(e) { if (e.tagName !== 'IMG' && e.tagName !== 'SOURCE' || kept.get(e) === 1 || e.closest('.ddtv,[data-ddtv-product]')) return; var o = ['src', 'srcset'].map(function (k) { return e.getAttribute(k); }), m = FILE.exec(o[0] || '') || FILE.exec(o[1] || ''), g = m && G.hasOwnProperty(m[1]) && G[m[1]], big, small; if (!g) return;
    big = HOME + g[0]; small = HOME + (g[1] || g[0]); var set = w.innerWidth <= 800 || e.closest('.ec-store') ? small + ' 1x, ' + big + ' 2x' : big;
    if (e.tagName === 'IMG') e.addEventListener('error', function () { kept.set(e, 1); var p = e.parentElement; [].forEach.call(p && p.tagName === 'PICTURE' ? p.querySelectorAll('source') : [], function (x) { var y = kept.get(x); kept.set(x, 1); if (y) x.setAttribute('srcset', y); }); if (o[1] != null) e.setAttribute('srcset', o[1]); else e.removeAttribute('srcset'); if (o[0] != null) e.setAttribute('src', o[0]); }, { once: true });
    else kept.set(e, o[1]); e.setAttribute('srcset', set); if (o[0] != null) e.setAttribute('src', small); }
  function attrs(e) { var i, v, t; card(e); pic(e); var x = e.closest('script,style,.ec-store,[data-ddtv-product],[translate="no"],[id^="tile-header"]'); if (x && !(x.matches('.ec-store') && e.closest(GUIDE))) return; if (!LEGAL) for (i = 0; i < AT.length; i++) if ((v = e.getAttribute(AT[i]))) { t = find(v); if (t != null && t !== v) e.setAttribute(AT[i], t); }
    if (e.tagName === 'A' && (v = e.getAttribute('href')) && !e.closest(SWITCH)) { t = v.replace(HOST, ''); if ((t !== v || v.charAt(0) === '/') && v.slice(0, 2) !== '//') { if (!t || t.charAt(0) !== '/') t = '/' + t; if (!PRE.test(t) && !/\.(pdf|jpe?g|png|webp|xml|json|mp4)([?#]|$)/i.test(t)) e.setAttribute('href', '/' + L + (t === '/' ? '/' : t)); } } }
__PAINTED__  function walk(r) { if (r.nodeType === 3) return text(r); if (r.nodeType !== 1 && r.nodeType !== 9) return; var k = d.createTreeWalker(r, 5), n = r.nodeType === 1 ? r : k.nextNode(), a = []; for (; n; n = k.nextNode()) a.push(n); a.forEach(function (x) { if (x.nodeType === 3) text(x); else if (x.nodeType === 1) attrs(x); }); }
  /* title and description for search engines: whatever is set in the editor wins, the page's own English is replaced */
  function meta(q, v) { [].forEach.call(d.querySelectorAll(q), function (m) { if (m.getAttribute('content') !== v) m.setAttribute('content', v); }); }
  function title() { if (LEGAL) return; var s = S[w.location.pathname.replace(/^\/[a-z]{2}(?=\/|$)/, '').replace(/\/$/, '') || '/'], v;
    if (s && norm(d.title) === norm(s[0])) { d.title = s[1]; meta('meta[property="og:title"],meta[name="twitter:title"]', s[1]); meta('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]', s[2]); return; }
    v = s ? null : find(d.title); if (v) d.title = v; }
  var q = [], busy = 0; function flush() { busy = 0; var a = q; q = []; a.forEach(function (n) { if (n.isConnected) walk(n); }); painted(); }
  function start() { var c = __CSS__, e; if (c) { e = d.createElement('style'); e.textContent = c; (c.indexOf('@font-face') < 0 ? d.head : d.documentElement).appendChild(e); /* a companion font must stand after every other sheet */ } walk(d.body); title(); d.documentElement.setAttribute('data-dd-site-lang', L);
    new MutationObserver(function (M) { M.forEach(function (m) { if (m.type === 'childList') [].forEach.call(m.addedNodes, function (n) { q.push(n); }); else q.push(m.target); }); if (!busy && q.length) { busy = 1; Promise.resolve().then(flush); } }).observe(d.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'alt', 'href', 'src', 'srcset'] });
    painted(); first(); [].forEach.call(d.querySelectorAll('.ddh'), function (h) { new MutationObserver(first).observe(h, { childList: true, attributes: true, attributeFilter: ['data-ddh-lang'] }); });
    /* the shop changes the title by itself when the visitor moves between products */
    new MutationObserver(title).observe(d.head, { subtree: true, childList: true, characterData: true });
    /* sections that fit their lines to the width measure once more */
    [60, 900, 2500].forEach(function (t) { setTimeout(function () { title(); try { w.dispatchEvent(new Event('resize')); } catch (e) {} }, t); }); }
  if (d.body && d.readyState !== 'loading') start(); else d.addEventListener('DOMContentLoaded', start);
})(window, document);
