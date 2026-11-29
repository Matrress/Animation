/* ===== the television: the Optimised Preview (same scheme as Botanic TV, for the Baby & Junior mattress) =====
   Explore (the information, by topic) and Select & Buy (Size and Depth only) are different jobs: nothing is shown twice.
   The pictures of the mattress live in the "Your mattress" card, always beside the text, and follow the topic. */
var TV = null;
var hooksPlace = null, SHOWN = '';
var DRAW_SLIDE = DATA.slides.length;                  /* the index of the "your size" drawing in the picture card: after the photographs */
function rich(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
function ico(name) {
  var p = {
    bag: '<path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    list: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    size: '<path d="M3 16l9 4 9-4"/><path d="M3 11l9 4 9-4-9-4-9 4z"/>',
    depth: '<path d="M12 3v18"/><path d="M8 7l4-4 4 4"/><path d="M8 17l4 4 4-4"/>',
    tag: '<path d="M4 4h8l8 8-8 8-8-8V4z"/><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    play: '<path d="M8 5l11 7-11 7V5z" fill="currentColor"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    zoom: '<circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5 5M10.500 8v5M8 10.500h5"/>',
    prev: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="M9 5l7 7-7 7"/>'
  };
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (p[name] || '') + '</svg>';
}
function bleaf(moon) { if (moon) { return '<span class="bleaf moon" aria-hidden="true"></span>'; } return '<span class="bleaf" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 24 24"><path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z" fill="currentColor"/><path d="M5 19C9 14 12 11 16 8" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/></svg></span>'; }
function nat(name) {
  var p = {
    leaf: '<path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z"/><path d="M5 19c4-5 7-8 11-11"/>',
    drop: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>',
    cotton: '<circle cx="12" cy="8.500" r="3"/><circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/><circle cx="12" cy="13" r="3"/><path d="M12 16v5M9 21h6"/>',
    tree: '<path d="M12 21v-6"/><path d="M12 15c-4 0-6-2.500-6-5.500 0-2 1.500-3.500 3-4 .5-1.500 2-2.500 3-2.500s2.500 1 3 2.500c1.500.5 3 2 3 4 0 3-2 5.500-6 5.500z"/>',
    wind: '<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 14h15a3 3 0 1 1-3 3"/><path d="M3 19h6"/>',
    sprout: '<path d="M12 21v-9"/><path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6z"/><path d="M12 14c0-3 2.500-5 6-5 0 3-2.500 5-6 5z"/>',
    moon: '<path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500z"/>',
    heart: '<path d="M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.600A4 4 0 0 1 19 10c0 5.500-7 10-7 10z"/>',
    layers: '<path d="M3 8l9-4 9 4-9 4-9-4z"/><path d="M3 12l9 4 9-4"/><path d="M3 16l9 4 9-4"/>',
    box: '<path d="M3 8l9-4 9 4v8l-9 4-9-4V8z"/><path d="M3 8l9 4 9-4M12 12v8"/>',
    gift: '<rect x="3" y="9" width="18" height="11" rx="1"/><path d="M12 9v11M3 13h18"/><path d="M12 9c-2-4-6-3-5 0M12 9c2-4 6-3 5 0"/>',
    zip: '<path d="M12 3v14"/><path d="M10 5h4M10 8h4M10 11h4"/><rect x="9" y="14" width="6" height="7" rx="1.500"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    thermo: '<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6l8-3z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>',
    ruler: '<rect x="3" y="8" width="18" height="8" rx="1.500"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>',
    wash: '<path d="M4 9h16l-1.500 10h-13L4 9z"/><path d="M8 9V6M12 9V4M16 9V6"/><path d="M9 14c1 1 2 1 3 0s2-1 3 0"/>'
  };
  return '<svg class="nt" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (p[name] || p.leaf) + '</svg>';
}
function hx(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
function phasesHtml() { return '<div class="moonrow"><svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 144 24\' class=\'moonsvg\' role=\'img\' aria-label=\'Moon phases: from a thin crescent to the full moon\' width=\'144\' height=\'24\'><circle cx=\'12\' cy=\'12\' r=\'9\' fill=\'none\' stroke=\'#504A51\' stroke-opacity=\'.45\' stroke-width=\'1.2\'/><path d=\'M12 3A9 9 0 0 1 12 21A5 9 0 0 0 12 3z\' fill=\'#504A51\'/><circle cx=\'42\' cy=\'12\' r=\'9\' fill=\'none\' stroke=\'#504A51\' stroke-opacity=\'.45\' stroke-width=\'1.2\'/><path d=\'M42 3A9 9 0 0 1 42 21A3.4 9 0 0 0 42 3z\' fill=\'#504A51\'/><circle cx=\'72\' cy=\'12\' r=\'9\' fill=\'none\' stroke=\'#504A51\' stroke-opacity=\'.45\' stroke-width=\'1.2\'/><path d=\'M72 3A9 9 0 0 1 72 21z\' fill=\'#504A51\'/><circle cx=\'102\' cy=\'12\' r=\'9\' fill=\'none\' stroke=\'#504A51\' stroke-opacity=\'.45\' stroke-width=\'1.2\'/><path d=\'M102 3A9 9 0 0 1 102 21A4.6 9 0 0 1 102 3z\' fill=\'#504A51\'/><circle cx=\'132\' cy=\'12\' r=\'9\' fill=\'none\' stroke=\'#504A51\' stroke-opacity=\'.45\' stroke-width=\'1.2\'/><circle cx=\'132\' cy=\'12\' r=\'9\' fill=\'#504A51\'/></svg><p>Night after night, as your child grows.</p></div>'; }
function leaf() { return '<svg class="lf" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z" fill="currentColor"/></svg>'; }

/* a mattress drawn in proportion, in isometric view: width, length and depth in cm */
function isoSvg(L, W, Hh, o) {
  o = o || {};
  var COS = 0.8660254, SIN = 0.5, VBW = 640, VBH = o.h || 340;
  var S = Math.min((VBW - 150) / ((L + W) * COS), (VBH - 70) / ((L + W) * SIN + Hh * 1.4));
  function pt(x, y, z, cx, cy) { return [VBW / 2 + ((x - cx) - (y - cy)) * COS * S, VBH / 2 + 14 + ((x - cx) + (y - cy)) * SIN * S - z * S]; }
  function pts(a) { return a.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
  var cx = L / 2, cy = W / 2;
  var A = pt(0, 0, 0, cx, cy), B = pt(L, 0, 0, cx, cy), C = pt(L, W, 0, cx, cy), D = pt(0, W, 0, cx, cy);
  var A2 = pt(0, 0, Hh, cx, cy), B2 = pt(L, 0, Hh, cx, cy), C2 = pt(L, W, Hh, cx, cy), D2 = pt(0, W, Hh, cx, cy);
  var qd = '', qn = Math.max(4, Math.round(L / 16));
  for (var i = 1; i < qn; i++) { var a = pt(L * i / qn, 0, Hh, cx, cy), b = pt(L * i / qn, W, Hh, cx, cy); qd += 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1); }
  var off = 16, nL = [-SIN, COS], nW = [SIN, COS];
  function mv(p, n) { return [p[0] + n[0] * off, p[1] + n[1] * off]; }
  function ln(a, b) { return 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1); }
  var dL1 = mv(D, nL), dL2 = mv(C, nL), dW1 = mv(C, nW), dW2 = mv(B, nW), dH1 = [D[0] - off, D[1]], dH2 = [D2[0] - off, D2[1]];
  var dims = ln(dL1, dL2) + ln(dW1, dW2) + ln(dH1, dH2) + ln(D, dL1) + ln(C, dL2) + ln(C, dW1) + ln(B, dW2) + ln(D, dH1) + ln(D2, dH2);
  function lab(p, n, dx, dy, a, b2) { var x = (p[0] + n[0] * dx).toFixed(1), y = p[1] + n[1] * dy; return '<text x="' + x + '" y="' + y.toFixed(1) + '" text-anchor="middle" class="d1">' + a + '</text><text x="' + x + '" y="' + (y + 14).toFixed(1) + '" text-anchor="middle" class="d2">' + b2 + '</text>'; }
  var labs = o.nolab ? '' :
    lab([(D[0] + C[0]) / 2, (D[1] + C[1]) / 2], nL, 44, 36, L + ' cm', inch(L) + ' in') + lab([(C[0] + B[0]) / 2, (C[1] + B[1]) / 2], nW, 44, 36, W + ' cm', inch(W) + ' in') +
    '<text x="' + (D[0] - off - 8).toFixed(1) + '" y="' + (((D[1] + D2[1]) / 2) - 2).toFixed(1) + '" text-anchor="end" class="d1">' + Hh + ' cm</text><text x="' + (D[0] - off - 8).toFixed(1) + '" y="' + (((D[1] + D2[1]) / 2) + 12).toFixed(1) + '" text-anchor="end" class="d2">' + inch(Hh) + ' in</text>';
  return '<svg class="iso" viewBox="0 0 ' + VBW + ' ' + VBH + '" role="img" aria-label="' + esc(o.label || ('Mattress, ' + W + ' by ' + L + ' centimetres, ' + Hh + ' centimetres deep, drawn in proportion')) + '">' +
    '<polygon class="fr" points="' + pts([B, C, C2, B2]) + '"/><polygon class="fl" points="' + pts([C, D, D2, C2]) + '"/><polygon class="ft" points="' + pts([A2, B2, C2, D2]) + '"/>' +
    '<path class="qu" d="' + qd + '"/><path class="dm" d="' + dims + '"/>' + labs + '</svg>';
}

/* ---------- the pictures: crops of the approved photos by CSS, no new files ---------- */
function slideHtml(s, i) {
  var src = DATA.images[s.img], pos = s.pos || '50%', k = s.k || 1, oy = s.oy || '50%';
  return '<div class="sl' + (s.fit === 'contain' ? ' ct' : '') + '" data-open="' + i + '" role="button" tabindex="-1" aria-label="Enlarge: ' + esc(s.label) + '"><img src="' + src.src + '"' + (src.srcset ? ' srcset="' + src.srcset + '" sizes="320px"' : '') + ' alt="' + esc(s.alt) + '" loading="lazy" decoding="async" draggable="false" style="--p:' + pos + ';--k:' + k + ';--oy:' + oy + '"><span class="slc">' + esc(s.label) + '</span><span class="zm" aria-hidden="true">' + ico('zoom') + '</span></div>';
}
function drawingSlideHtml() {
  var z = X.S.size && sizeByKey(X.S.size), h = X.S.height && heightByKey(X.S.height);
  return '<div class="sl dr"><div class="drw">' + isoSvg(z ? z.l : 120, z ? z.w : 60, h ? h.cm : 10, { h: 300, nolab: true }) + '</div><span class="slc">' + (z && h ? z.w + ' × ' + z.l + ' cm · ' + h.cm + ' cm deep' : 'Your size · example') + '</span></div>';
}
function mineSliderHtml() {
  var n = DATA.slides.length + 1;
  return '<div class="slider" data-slider="mine"><div class="slv" tabindex="0" role="group" aria-label="Pictures of the mattress. Swipe or use the arrow keys.">' + DATA.slides.map(slideHtml).join('') + drawingSlideHtml() + '</div><div class="sld">' +
    Array.apply(null, Array(n)).map(function (x, i) { return '<button type="button" class="dot" data-dot="' + i + '" aria-label="Picture ' + (i + 1) + ' of ' + n + '"></button>'; }).join('') + '</div></div>';
}
function wireSliders(R, U) {
  $$('[data-slider]', R).forEach(function (sl) {
    if (sl.__w) { return; } sl.__w = 1;
    var v = $('.slv', sl), dots = $$('.dot', sl), mine = sl.getAttribute('data-slider') === 'mine';
    function cur() { return Math.max(0, Math.min(dots.length - 1, Math.round(v.scrollLeft / (v.clientWidth || 1)))); }
    function go(i) { i = Math.max(0, Math.min(dots.length - 1, i)); try { v.scrollTo({ left: i * v.clientWidth, behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { v.scrollLeft = i * v.clientWidth; } }
    function mark() { var n = cur(); dots.forEach(function (d, k) { d.className = 'dot' + (k === n ? ' on' : ''); }); if (mine && U) { U.slide = n; } }
    dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); }); });
    v.addEventListener('scroll', function () { win.requestAnimationFrame(mark); }, { passive: true });
    v.addEventListener('keydown', function (e) { var k = e.key; if (k === 'ArrowRight') { e.preventDefault(); go(cur() + 1); } else if (k === 'ArrowLeft') { e.preventDefault(); go(cur() - 1); } });
    v.addEventListener('click', function (e) { var s = e.target.closest ? e.target.closest('[data-open]') : null; if (s && !v.__moved && mine) { var host = R; openGallery(host, +s.getAttribute('data-open')); } v.__moved = false; });
    var drag = null;
    v.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && e.button === 0) { drag = { x: e.clientX, s: v.scrollLeft, m: false }; } });
    win.addEventListener('pointermove', function (e) { if (!drag) { return; } var dx = e.clientX - drag.x; if (!drag.m && Math.abs(dx) > 4) { drag.m = true; v.__moved = true; v.classList.add('drag'); } if (drag.m) { v.scrollLeft = drag.s - dx; } });
    win.addEventListener('pointerup', function () { if (!drag) { return; } var m = drag.m; drag = null; if (m) { v.classList.remove('drag'); go(cur()); } });
    if (mine && U) { v.scrollLeft = (U.slide || 0) * v.clientWidth; mark(); }
  });
}

/* ---------- the films (the shop's own natural-latex films, trimmed to the part that suits this page) ---------- */
function vcardHtml(key) {
  var v = DATA.videos[key];
  return '<div class="vcard"><div class="vbox"><video class="vid" muted loop playsinline preload="none" poster="' + v.poster + '" data-vkey="' + key + '" data-src="' + v.url + '" data-end="' + (v.end || 0) + '" aria-label="' + esc(v.label) + '"></video>' +
    '<button type="button" class="vplay" data-play="' + key + '">' + ico('play') + '<span>Watch the film</span></button></div><p class="vcap">' + esc(v.label) + '</p></div>';
}
function wireVideos(R) {
  $$('video.vid', R).forEach(function (v) {
    if (v.__w) { return; } v.__w = 1;
    var end = +v.getAttribute('data-end') || 0;
    if (reduce) { return; }                                  /* reduced motion: the poster stays, the viewer presses the button */
    v.src = v.getAttribute('data-src');
    v.addEventListener('timeupdate', function () { if (end && v.currentTime >= end) { v.currentTime = 0.05; } });
    var pl = v.play && v.play(); if (pl && pl.catch) { pl.catch(function () { /* the browser holds autoplay: the poster stays */ }); }
  });
}
function openFilm(R, key) {
  var vm = $('#vmodal', R), fv = $('#vfull', R), v = DATA.videos[key], end = v.end || 0;
  fv.poster = v.poster; fv.src = v.url; vm.hidden = false; vm.setAttribute('data-key', key); if (hooksPlace) { hooksPlace(); }
  fv.ontimeupdate = function () { if (end && fv.currentTime >= end) { fv.pause(); fv.currentTime = 0.05; } };
  var p = fv.play && fv.play(); if (p && p.catch) { p.catch(function () { /* the viewer presses play */ }); }
  $('.vclose', vm).focus();
}
var BADIMG = {};                                             /* pictures that could not be loaded, even after asking again: the large gallery skips them */
function openGallery(R, i, dir) {
  var gm = $('#gmodal', R), n = DATA.slides.length, k = 0, im = $('#gimg', R); dir = dir || 1; i = (i + n) % n;
  while (BADIMG[DATA.slides[i].img] && k < n) { i = (i + dir + n) % n; k++; }
  if (k >= n) { im.onerror = null; gm.hidden = true; return; }                              /* nothing can be shown: the gallery closes instead of staying empty */
  var s = DATA.slides[i], src = DATA.images[s.img], full = src.full || src.src, tried = 0;
  gm.setAttribute('data-i', i); gm.hidden = false; if (hooksPlace) { hooksPlace(); }
  im.onerror = function () {
    tried++;
    if (tried === 1) { im.src = full.replace(/-1600\.webp/, '-800.webp') + '?r=1'; return; }    /* asked again: the smaller size, a new address */
    if (tried === 2) { im.src = full + '?r=2'; return; }
    BADIMG[s.img] = 1; im.onerror = null; openGallery(R, i + dir, dir);                      /* still not: this one is skipped */
  };
  im.src = full; im.alt = s.alt;
  $('#gcap', R).textContent = s.label + ' · ' + (i + 1) + ' of ' + n;
  var f = $('.gclose', gm); if (f && f.focus) { try { f.focus({ preventScroll: true }); } catch (e) { /* ok */ } }
}
function closeGallery(R) { var gm = $('#gmodal', R); if (gm && !gm.hidden) { gm.hidden = true; $('#gimg', R).onerror = null; $('#gimg', R).removeAttribute('src'); } }
function closeFilm(R) { var vm = $('#vmodal', R), fv = $('#vfull', R); if (!vm || vm.hidden) { return; } try { fv.pause(); } catch (e) { /* ok */ } fv.removeAttribute('src'); fv.load(); vm.hidden = true; }

/* ---------- the content blocks ---------- */
function blocksHtml(groups) {
  return groups.map(function (g) {
    return (g.h ? '<h4 class="gh4">' + esc(g.h) + '</h4>' : '') + g.blocks.map(function (b) {
      if (b.k === 'seal') { return '<div class="seal">' + nat('shield') + '<div><b>' + esc(b.t) + '</b><span>' + esc(b.d) + '</span></div></div>'; }
      if (b.k === 'li') { return '<ul class="bl">' + b.t.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul>'; }
      return '<p class="bp">' + rich(b.t) + '</p>';
    }).join('');
  }).join('');
}
function sizeCardHtml(z) {
  var avail = shopHas('size', sizeKey(z)), cheapest = '', n = 0, same = true, first = '', best = null;
  heightsFor(z).forEach(function (h) { var p = priceOf(z, h); if (!p) { return; } n++; if (!first) { first = p; } else if (p !== first) { same = false; } var v = numOf(p); if (v !== null && (best === null || v < best)) { best = v; cheapest = p; } });
  var on = X.S.size === sizeKey(z);
  return '<button type="button" class="card sz' + (on ? ' on' : '') + '" data-pick-size="' + sizeKey(z) + '"' + (avail === false ? ' disabled' : '') + ' aria-pressed="' + (on ? 'true' : 'false') + '">' +
    '<span class="cm">' + z.w + ' × ' + z.l + ' cm</span><span class="in">' + inch(z.w) + ' × ' + inch(z.l) + ' in</span>' +
    (cheapest ? '<span class="pr">' + (n > 1 && !same ? 'from ' : '') + esc(cheapest) + '</span>' : (avail === false || X.autoDone ? '' : '<span class="pr dim">…</span>')) + (avail === false ? '<span class="na">Not available yet</span>' : sel(on)) + '</button>';
}
/* a small sketch of the zip along the side of the cover (a drawing, not a photograph) */
function heroImg(key, alt, cls) {
  var s = DATA.images[key]; return s ? '<img class="hi-' + cls + '" src="' + s.src + '"' + (s.srcset ? ' srcset="' + s.srcset + '" sizes="340px"' : '') + ' alt="' + esc(alt) + '" loading="lazy" decoding="async" draggable="false">' : '';
}
function heroPicHtml() {
  var want = ['cot', 'pillow', 'top'], id = '', s = null, i, k;
  for (i = 0; i < want.length && !id; i++) { if (want[i] !== SHOWN) { id = want[i]; } }
  for (k = 0; k < DATA.slides.length; k++) { if (DATA.slides[k].id === id) { s = DATA.slides[k]; } }
  var src = s && DATA.images[s.img]; if (!src) { return ''; }
  return '<figure class="ph heropic"><div class="crop"><img src="' + src.src + '"' + (src.srcset ? ' srcset="' + src.srcset + '" sizes="420px"' : '') + ' alt="' + esc(s.alt) + '" loading="lazy" decoding="async" draggable="false"></div><figcaption>' + esc(s.label) + '</figcaption></figure>';
}
function zipArt() {
  var top = '', bot = '', i, x;
  for (i = 0; i < 17; i++) { x = 14 + i * 12; top += '<rect x="' + x + '" y="21" width="8" height="9" rx="2"/>'; bot += '<rect x="' + (x + 6) + '" y="30" width="8" height="9" rx="2"/>'; }
  for (i = 0; i < 11; i++) { x = 232 + i * 12; top += '<rect x="' + x + '" y="17" width="8" height="9" rx="2"/>'; bot += '<rect x="' + (x + 2) + '" y="34" width="8" height="9" rx="2"/>'; }
  return '<svg class="zsk" viewBox="0 0 372 60" role="img" aria-label="A zip" preserveAspectRatio="xMidYMid meet"><rect x="2" y="6" width="368" height="15" rx="4" fill="#E9F8EC" stroke="#504A51" stroke-opacity=".5"/><rect x="2" y="39" width="368" height="15" rx="4" fill="#E9F8EC" stroke="#504A51" stroke-opacity=".5"/><g fill="#504A51">' + top + bot + '<rect x="206" y="14" width="30" height="32" rx="7"/></g><rect x="214" y="44" width="14" height="14" rx="4" fill="#504A51"/><rect x="217" y="48" width="8" height="6" rx="2" fill="#fff"/></svg>';
}
function pricesMatrixHtml() {
  var out = '', total = 0;
  DATA.groups.forEach(function (g) {
    var hs = DATA.heights.filter(function (h) { return h.g == null || h.g === g.key; });
    out += '<div class="mx"><p class="mxt">' + esc(g.name) + ' · ' + hs.map(function (h) { return h.cm; }).join(' / ') + ' cm deep</p><div class="mxr mxh" style="--n:' + hs.length + '"><span class="mxk">Width × length</span>' + hs.map(function (h) { return '<span class="mxs"><b>' + h.cm + ' cm</b><i>' + inch(h.cm) + ' in</i></span>'; }).join('') + '</div>';
    DATA.sizes.filter(function (z) { return z.g === g.key; }).forEach(function (z) {
      out += '<div class="mxr" style="--n:' + hs.length + '"><span class="mxs"><b>' + z.w + ' × ' + z.l + ' cm</b><i>' + inch(z.w) + ' × ' + inch(z.l) + ' in</i></span>' +
        hs.map(function (h) {
          total++;
          var p = priceOf(z, h), on = X.S.size === sizeKey(z) && X.S.height === String(h.cm), gone = !!X.gone[pkey(z, h)];
          if (gone) { return '<span class="mxb un">Not available</span>'; }
          return '<button type="button" class="mxb' + (p ? '' : ' un') + '" data-pair="' + sizeKey(z) + ',' + h.cm + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (X.probing ? ' disabled' : '') + '>' + (p ? esc(p) : '…') + '</button>';
        }).join('') + '</div>';
    });
    out += '</div>';
  });
  var miss = missingCombos().length;
  out += '<p class="bn">' + (miss ? 'Reading every price from the store…' : 'Every price is read from the store, never typed into this page. Press one to choose that size and depth.') + '</p>';
  return out;
}

/* ---------- the parts (panels) of the explore mode ---------- */
function panelHtml(ch, p) {
  var k = p.kind;
  if (k === 'hero') {
    return '<div class="hero2"><div class="hero2t"><div class="h2txt"><h3 class="h3x">A <b>natural environment</b> for your child</h3><p class="lead">' + esc(DATA.product.intro) + '</p></div></div><figure class="hpic">' + heroImg('g_pillow', 'Your child asleep on a pillow, on the mattress', 'pillow') + '</figure></div>' +
      '<div class="hero2b"><ul class="keys">' + DATA.keyFeatures.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul><figure class="hpic">' + heroImg('milk', 'Natural latex milk running from the cut in a rubber tree into the collecting bowl', 'milk') + '</figure></div>';
  }
  if (k === 'facts') {
    return '<div class="facts">' + DATA.facts.map(function (f) { return '<div class="fact"><p class="fl">' + esc(f.l) + '</p><p class="fv">' + esc(f.v) + '</p>' + (f.pills && f.pills.length ? '<p class="pills">' + f.pills.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</p>' : '') + '</div>'; }).join('') + '</div>';
  }
  if (k === 'read') { return '<div class="read">' + blocksHtml(p.groups) + '</div>' + (p.moons ? phasesHtml() : ''); }
  if (k === 'points') { return '<div class="pts">' + p.items.map(function (it, i) { return '<div class="pt"><span class="pn">' + nat(it.ic || ['leaf', 'drop', 'cotton', 'sprout'][i % 4]) + '</span><b>' + esc(it.t) + '</b><p>' + esc(it.d) + '</p></div>'; }).join('') + '</div>'; }
  if (k === 'flow') { return '<ol class="flow">' + p.steps.map(function (s, i) { return '<li><span class="pn">' + nat(['layers', 'wind', 'sprout', 'sun'][i % 4]) + '</span>' + esc(s) + '</li>'; }).join('') + '</ol><p class="bp fc">' + esc(p.close) + '</p>'; }
  if (k === 'video') { return '<div class="vrow">' + vcardHtml(p.video) + '<div class="read">' + p.text.map(function (t) { return '<p class="bp">' + rich(t) + '</p>'; }).join('') + '</div></div>'; }
  if (k === 'duo') {
    return '<div class="cols2">' + p.cols.map(function (c) {
      return '<div class="colc"><p class="eyebrow">' + leaf() + esc(c.kicker) + '</p><h4 class="gh4">' + esc(c.h) + '</h4><p class="bp s">' + esc(c.d) + '</p><ul class="bl">' + c.list.map(function (t) { return '<li>' + rich(t) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>';
  }
  if (k === 'cover') {
    return '<div class="zipart">' + zipArt() + '<p>The cover opens with a zip along the side, so the one-piece latex core can be seen.</p></div><div class="read cvr">' + p.text.map(function (t) { return '<p class="bp">' + rich(t) + '</p>'; }).join('') + '</div><div class="facts f3"><div class="fact fx"><div><p class="fl">Fabric</p><p class="fv">100% cotton</p></div><span class="cotton" role="img" aria-label="Cotton bolls on the quilted cotton cover"></span></div><div class="fact"><p class="fl">Finish</p><p class="fv">Wide transverse quilting waves</p></div><div class="fact"><p class="fl">Closure</p><p class="fv">Zip along the side</p></div></div>';
  }
  return '';
}

/* ---------- the pieces of the screen ---------- */
function chapterOf(id) { for (var i = 0; i < DATA.chapters.length; i++) { if (DATA.chapters[i].id === id) { return DATA.chapters[i]; } } return DATA.chapters[0]; }
function flat() { var a = []; DATA.chapters.forEach(function (c) { c.panels.forEach(function (p, i) { a.push({ c: c, p: p, i: i }); }); }); return a; }
var STEPS = [{ id: 'size', n: 'Size', icon: 'size' }, { id: 'depth', n: 'Depth', icon: 'depth' }];
function sel(on) { return '<span class="sel">' + (on ? '✓ Selected' : 'Select') + '</span>'; }
function stepValue(id) {
  if (id === 'size') { var z = X.S.size && sizeByKey(X.S.size); return z ? z.w + ' × ' + z.l + ' cm' : ''; }
  return X.S.height ? X.S.height + ' cm' : '';
}
function stepDone(id) { return id === 'size' ? X.S.size != null : X.S.height != null; }
function nextStep() { for (var i = 0; i < STEPS.length; i++) { if (!stepDone(STEPS[i].id)) { return STEPS[i]; } } return null; }
function slideIx(id) { for (var i = 0; i < DATA.slides.length; i++) { if (DATA.slides[i].id === id) { return i; } } return 0; }
/* Explore: the picture follows the topic. Select & Buy: the depth step opens the pictures of the depths; the others show the chosen size drawn in proportion */
function slideFor(U) { return U.mode === 'buy' ? DRAW_SLIDE : (DATA.topicSlide[U.topic] || 0); }

function chbarHtml(U) {
  var seen = U.seen || {};
  var ex = '<section class="card2 explore" aria-label="Explore"><p class="lab">' + leaf() + 'Explore</p><div class="chips">' + DATA.chapters.map(function (c) {
    return '<button type="button" class="chip' + (U.mode === 'explore' && U.topic === c.id ? ' on' : '') + (seen[c.id] ? ' seen' : '') + '" data-topic="' + c.id + '" aria-pressed="' + (U.mode === 'explore' && U.topic === c.id ? 'true' : 'false') + '"><i class="dotc"></i>' + esc(c.label) + '</button>'; }).join('') + '<button type="button" class="chip tile" id="allbtn" aria-pressed="' + (U.all ? 'true' : 'false') + '" aria-label="All topics: the whole list">' + ico('list') + 'All topics</button></div></section>';
  var buy = '<section class="card2 order" aria-label="Select and Buy: your order"><p class="lab">' + leaf() + 'Select &amp; Buy · Your order</p><div class="steps">' + STEPS.map(function (s, i) {
    var on = U.mode === 'buy' && U.step === s.id, v = stepValue(s.id);
    return '<button type="button" class="stp' + (on ? ' on' : '') + (stepDone(s.id) ? ' done' : '') + '" data-step="' + s.id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + ico(s.icon) + '<span class="st1">Select ' + s.n.toLowerCase() + '</span><span class="st2">' + (v ? esc(v) : 'Tap to select') + '</span>' + (v ? '<span class="st3">Change</span>' : '') + '<span class="num">' + (i + 1) + '</span></button>';
  }).join('') + '<button type="button" class="rev' + (U.mode === 'buy' && U.step === 'review' ? ' on' : '') + (complete() ? ' ready' : '') + '" data-step="review">' + ico('bag') + '<span class="st1">Review</span><span class="st2">Your order</span></button></div>' +
    '<button type="button" class="allpr' + (U.mode === 'buy' && U.step === 'prices' ? ' on' : '') + '" data-step="prices">' + ico('tag') + '<span>All sizes and prices</span></button></section>';
  return ex + buy;
}
function railHtml(U) {
  if (U.mode === 'explore') {
    var ch = chapterOf(U.topic);
    return '<p class="lab">' + leaf() + 'In this topic</p><div class="tree"><div class="tnode on"><i class="dotc"></i><b>' + esc(ch.label) + '</b><span>' + ch.panels.length + ' parts in this topic</span></div><div class="kids">' +
      ch.panels.map(function (p, i) { return '<button type="button" class="kid' + (U.part === i ? ' on' : '') + '" data-part="' + i + '" aria-current="' + (U.part === i ? 'true' : 'false') + '"><span class="ltr">' + String.fromCharCode(65 + i) + '</span>' + esc(p.label) + '</button>'; }).join('') + '</div></div><p class="hint">Tap a part to move between them, forward or back.</p>';
  }
  var nm = { size: ['Select your size', 'size'], depth: ['Select your depth', 'depth'], review: ['Review', 'bag'], prices: ['All prices', 'tag'] }[U.step];
  var st = U.step === 'review' ? (complete() ? 'Ready to order' : 'Still to choose: ' + missing().join(' · ')) : U.step === 'prices' ? 'Every size and depth' : (stepDone(U.step) ? stepValue(U.step) : 'Not chosen yet');
  return '<p class="lab">' + leaf() + 'You are choosing</p><div class="tree"><div class="tnode on step">' + ico(nm[1]) + '<b>' + nm[0] + '</b><span>' + esc(st) + '</span></div></div><p class="hint">' +
    (U.step === 'size' ? 'Select a size: every size is in centimetres and inches, straight from the shop. You can start with the depth instead.' : U.step === 'depth' ? 'Select a depth: 10 or 12 cm for Baby Cot, 14 or 16 cm for Junior. You can start with the depth, or with the size.' : U.step === 'prices' ? 'Each price is read from the shop.' : 'Check your order, then add it to the bag.') + '</p>';
}
/* one big block per collection: Baby Cot (mint green) above, Junior (grey) below, each with its own sizes and depths */
function grpHtml(g, inner, withPic) {
  var hs = DATA.heights.filter(function (h) { return h.g == null || h.g === g.key; }), ns = DATA.sizes.filter(function (z) { return z.g === g.key; }).length, pi = DATA.images[g.key === 'cot' ? 'pcot' : 'pjun'], cm = hs.map(function (h) { return h.cm; });
  if (withPic && pi) { inner = inner.replace('<div class="cards">', '<div class="cards cp">').replace(/<\/div>\s*$/, '<figure class="cpic"><img src="' + pi.src + '" alt="' + esc(g.name) + ': the two depths, ' + cm.join(' cm and ') + ' cm, side by side" loading="lazy" decoding="async"></figure></div>'); }
  return '<section class="grp g-' + g.key + '" aria-label="' + esc(g.name) + '"><div class="gh">' + nat(g.key === 'cot' ? 'moon' : 'sprout') + '<div><h4 class="gt">' + esc(g.name).replace(/ (\S+)$/, ' <b>$1</b>') + '</h4><p class="gs">' + esc(g.sub) + '</p></div></div><p class="gm">' + ns + ' sizes · ' + cm.join(' or ') + ' cm deep</p>' + inner + '<div class="gfoot"><img class="glogo" src="' + DATA.logo + '" alt="Bio Dunlop" width="118" height="46"></div></section>';
}
function buyStageHtml(U) {
  var idx = { size: 1, depth: 2, review: 3, prices: 0 }[U.step];
  var head = function (q, sub) { return '<div class="banner">' + bleaf() + '<p class="crumb">' + leaf() + 'Select here · ' + (idx ? 'Step ' + idx + ' of 3 · ' : '') + { size: 'Size', depth: 'Depth', review: 'Review', prices: 'All prices' }[U.step] + '</p><h3 class="h3q">' + q + '</h3><p class="sub">' + sub + '</p></div>'; };
  var body = '', act = '';
  if (U.step === 'size') {
    body = head('Select your <b>size</b>', 'What size is your child\'s cot or bed? Every size is shown in centimetres and in inches.');
    body += DATA.groups.map(function (g) {
      return grpHtml(g, '<p class="selh">Select a size</p><div class="cards">' + DATA.sizes.filter(function (z) { return z.g === g.key; }).map(sizeCardHtml).join('') + '</div>');
    }).join('') + '<p class="need">Cot and bed sizes differ between manufacturers: measure the <b>inside</b> of the frame.</p>';
    act = '<button type="button" class="btn" data-next="depth">Select your depth</button>';
  } else if (U.step === 'depth') {
    var z = X.S.size && sizeByKey(X.S.size), gs = z ? DATA.groups.filter(function (g) { return g.key === z.g; }) : DATA.groups;
    body = head('Select your <b>depth</b>', (z ? esc(groupByKey(z.g).name) + ' comes in ' + heightsFor(z).map(function (h) { return h.cm; }).join(' or ') + ' cm. ' : 'Baby Cot comes in 10 or 12 cm, Junior in 14 or 16 cm. ') + 'Length and width stay the same: check the maximum mattress depth your cot or bed allows, because a deeper mattress is not automatically a better one.');
    body += gs.map(function (g) {
      return grpHtml(g, '<p class="selh">Select a depth</p><div class="hcards">' + DATA.heights.filter(function (h) { return h.g == null || h.g === g.key; }).map(function (h) {
        var p = z ? priceOf(z, h) : fromDepth(h, g), on = X.S.height === String(h.cm), av = shopHas('height', String(h.cm));
        return '<button type="button" class="card hc' + (on ? ' on' : '') + '" data-pick-height="' + h.cm + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (av === false ? ' disabled' : '') + '>' + depthImg(h) + '<span class="cm">' + h.cm + ' cm</span><span class="in">' + inch(h.cm) + ' in</span>' + (p ? '<span class="pr">' + (z ? '' : 'from ') + esc(p) + '</span>' : (X.autoDone ? '' : '<span class="pr dim">…</span>')) + '<span class="dsc">' + esc(h.desc) + '</span>' + sel(on) + '</button>'; }).join('') + '</div>');
    }).join('');
    act = '<button type="button" class="btn ghost" data-next="size">Select your size</button><button type="button" class="btn" data-next="review"' + (complete() ? '' : ' disabled') + '>Review</button>';
  } else if (U.step === 'prices') {
    body = head('Every <b>size</b> and <b>depth</b>, one price each', 'Each price is read from the store. Press one to choose that size and depth.') + '<div class="pm">' + pricesMatrixHtml() + '</div>';
    act = '<button type="button" class="btn ghost" data-next="size">Back to Size</button>';
  } else {
    var fc = bagFace();
    body = head('Review <b>your order</b>', 'Everything you have chosen, with the price the store shows.');
    body += '<div class="pick"><ul class="rv">' + ORDER.map(function (o) { return '<li><span>' + o[1] + '</span><b>' + (chosenLabel(o[0]) ? esc(chosenLabel(o[0])) : '<i>Not chosen yet</i>') + '</b><button type="button" class="chg" data-step="' + (o[0] === 'size' ? 'size' : 'depth') + '">' + (chosenLabel(o[0]) ? 'Change' : 'Select') + '</button></li>'; }).join('') + '</ul>' +
      '<div class="rvp"><span>Price</span><b>' + (complete() && (priceChosen() || priceNow()) ? esc(priceChosen() || priceNow()) : '<i>Choose a size and a depth</i>') + '</b></div><p class="bp s">' + esc(fc.guide) + '</p>' +
      '<p class="bp s incl">Every mattress is <b>Medium</b> firmness with a <b>100% cotton</b> cover. Both are explained in Explore; there is nothing to select.</p></div>';
    act = '<button type="button" class="btn ' + (fc.face === 'checkout' ? 'co' : 'add') + '" data-bag="1"' + (fc.enabled ? '' : ' disabled') + '>' + fc.text + '</button>';
  }
  return { head: '', body: body, strip: '', act: act };
}
function exploreStageHtml(U) {
  var ch = chapterOf(U.topic), p = ch.panels[U.part] || ch.panels[0], all = flat(), at = -1; SHOWN = (DATA.slides[slideFor(U)] || {}).id || '';
  all.forEach(function (x, i) { if (x.c.id === ch.id && x.p.id === p.id) { at = i; } });
  var nx = all[at + 1];
  var crumb = '<p class="crumb">' + leaf() + '<span class="cl">' + esc(ch.label) + '</span><span class="ltr s">' + String.fromCharCode(65 + (ch.panels.indexOf(p))) + '</span><span class="cl">' + esc(p.label) + '</span></p>';
  var banner = '<div class="banner">' + bleaf(ch.moon) + '<h3 class="h3q">' + (p.title ? hx(p.title) : esc(ch.label)) + '</h3><p class="sub">' + esc(ch.head) + '</p></div>';
  var body = (p.kind === 'hero' ? '' : banner) + '<div class="panel" data-kind="' + p.kind + '">' + panelHtml(ch, p) + '</div>';
  var strip = '<ul class="natbar">' + [['leaf', 'A natural environment for your child'], ['drop', '100% natural latex core'], ['cotton', '100% cotton cover']].map(function (a) { return '<li>' + nat(a[0]) + esc(a[1]) + '</li>'; }).join('') + '</ul>';
  return { head: crumb, body: body, strip: p.kind === 'hero' ? '' : strip, act: nx ? '<button type="button" class="btn dark" data-goto="' + nx.c.id + ':' + nx.i + '">Next: ' + esc(nx.p.label) + '</button>' : '<button type="button" class="btn" data-open-buy="size">Select &amp; Buy: select your size</button>' };
}
function mineHtml(U) {
  var done = ORDER.filter(function (o) { return X.S[o[0]] != null; }).length, ns = nextStep(), fc = bagFace();
  var zz = X.S.size && sizeByKey(X.S.size), sum = [zz ? zz.w + ' × ' + zz.l + ' cm' : '', X.S.height ? X.S.height + ' cm deep' : ''].filter(Boolean).join(' · '), s3 = sum ? '<span class="s3">' + esc(sum) + '</span>' : '';
  var prompt = complete() ? '<button type="button" class="start ok" data-step="review"><span class="s1">Ready</span><span class="s2">Review your order</span>' + s3 + ico('arrow') + '</button>' :
    '<button type="button" class="start" data-step="' + ns.id + '"><span class="s1">Start here</span><span class="s2">Select your ' + ns.n.toLowerCase() + '</span>' + s3 + ico('arrow') + '</button>';
  var pc = priceChosen() || (X.probing ? '' : priceNow()), none = cheapestAll(), price = (X.S.size && X.S.height && pc) ? '<b class="pv">' + esc(pc) + '</b><p class="bp s">The store\'s own price for this size and depth.</p>' : (X.S.size && X.S.height ? '<b class="pv">…</b><p class="bp s">Reading the price from the store…</p>' : '<b class="pv">' + (none ? 'from ' + esc(none) : '…') + '</b><p class="bp s">' + (X.S.size ? 'Choose a depth for your price.' : 'Choose a size and a depth for your price.') + '</p>');
  var seg = ORDER.map(function (o) { return '<i class="' + (X.S[o[0]] != null ? 'on' : '') + '"></i>'; }).join('');
  return '<p class="lab">' + leaf() + 'Your selection</p>' + prompt + '<div class="prog">' + seg + '</div><p class="pl"><span>' + done + ' of ' + ORDER.length + '</span><span>Your choices</span></p>' +
    '<div class="pricec"><p class="lab2">Price</p>' + price + '</div>' +
    '<div class="picc"><p class="lab2">Your mattress</p>' + mineSliderHtml() + '</div>' +
    '<button type="button" class="bag' + (fc.ready ? ' ready' : '') + (fc.face === 'checkout' ? ' co' : '') + '" data-bag="1"' + (fc.enabled ? '' : ' disabled') + '>' + ico('bag') + '<span>' + fc.text + '</span></button><p class="guide" aria-live="polite">' + esc(fc.guide) + '</p>' +
    '<div class="brandc"><img src="' + DATA.logo + '" alt="Bio Dunlop" width="120" height="47"></div>';
}
function allHtml() {
  return '<div class="allw"><div class="allh"><p class="lab">' + leaf() + 'All topics</p><button type="button" class="closebtn" data-close-all aria-label="Close the list">' + ico('close') + '<span>Close</span></button></div><div class="allg">' + DATA.chapters.map(function (c) {
    return '<div class="allc"><b>' + esc(c.label) + '</b>' + c.panels.map(function (p, i) { return '<button type="button" data-goto="' + c.id + ':' + i + '"><span class="ltr s">' + String.fromCharCode(65 + i) + '</span>' + esc(p.label) + '</button>'; }).join('') + '</div>'; }).join('') + '</div></div>';
}

/* ---------- build the television ---------- */
function buildTv(R, hooks) {
  R.innerHTML = '<style>' + TV_CSS + '</style>' + TV_MARKUP.replace('{{bag}}', ico('bag')).replace('{{list}}', ico('list')).replace(/\{\{close\}\}/g, ico('close')).replace('{{prev}}', ico('prev')).replace('{{next}}', ico('next'));
  var W = $('.ddx', R), U = { view: 'tv', mode: 'explore', topic: 'discover', part: 0, step: 'size', seen: { discover: 1 }, all: false, slide: 0 };
  $('.brand', W).innerHTML = DATA.product.brand.map(function (b) { return b[0] === 's' ? '<span>' + esc(b[1]) + '</span>' : '<' + b[0] + '>' + esc(b[1]) + '</' + b[0] + '>'; }).join(' ');
  $('.brand', W).setAttribute('aria-label', DATA.product.name);
  var el = { chbar: $('#chbar', R), rail: $('#rail', R), stageh: $('#stageh', R), answer: $('#answer', R), act: $('#act', R), mine: $('#mine', R), all: $('#all', R), galbtn: $('#galbtn', R), toast: $('#toast', R) };
  function toast(t) { el.toast.textContent = t; el.toast.classList.add('on'); win.clearTimeout(toast.t); toast.t = win.setTimeout(function () { el.toast.classList.remove('on'); }, 2600); }
  function drawLive() {                                    /* the choices and the price changed: the stage and its films are not redrawn */
    el.chbar.innerHTML = chbarHtml(U); el.mine.innerHTML = mineHtml(U); wireSliders(R, U); alignHero();
  }
  var FILL = { origin: ['core', 'open'], healthy: ['cot', 'pillow'], comfort: ['top', 'pillow'], firmness: ['top', 'cot'], ventilation: ['open', 'quilt'], cover: ['open', 'zip'], benefits: ['pillow', 'cot'], delivery: ['open', 'pillow'], collections: ['nursery', 'cot'], care: ['cot', 'closed'], discover: ['open', 'cot'] };
  function fillGap() {                                      /* a photograph in the empty part of the stage: shown whole, at its own proportions */
    var old = $('.fillpic', R); if (old && old.parentNode) { old.parentNode.removeChild(old); }
    var review = U.mode === 'buy' && U.step === 'review'; if (U.mode !== 'explore' && !review) { return; }
    var lastEl = el.answer.lastElementChild, gap = el.act.getBoundingClientRect().top - (lastEl ? lastEl.getBoundingClientRect().bottom : 0) - 14, aw = el.answer.getBoundingClientRect().width, w = Math.min(aw, Math.floor((gap - 8) * 4 / 3)); if (w < 300) { return; }
    var shown = DATA.slides[slideFor(U)] ? DATA.slides[slideFor(U)].id : '', want = review ? ['cot', 'top'] : (FILL[U.topic] || ['open']), id = '', i, k;
    for (i = 0; i < want.length && !id; i++) { if (want[i] !== shown) { id = want[i]; } }
    for (k = 0; k < DATA.slides.length; k++) { if (DATA.slides[k].id === id) { var sl = DATA.slides[k], src = DATA.images[sl.img]; if (!src) { return; }
      el.answer.insertAdjacentHTML('beforeend', '<figure class="fillpic" style="width:' + w + 'px"><img src="' + src.src + '"' + (src.srcset ? ' srcset="' + src.srcset + '" sizes="720px"' : '') + ' alt="' + esc(sl.alt) + '" loading="lazy" decoding="async" draggable="false"><figcaption>' + esc(sl.label) + '</figcaption></figure>'); return; } }
  }
  function placeModals() {                                  /* the viewers cover the visible part of the screen, so their Close is always in view */
    var mon = $('.monitor', R); if (!mon) { return; } var r = mon.getBoundingClientRect(), vh = win.innerHeight || 800, top = Math.max(0, -r.top), bot = Math.min(r.height, vh - r.top), h = Math.max(260, bot - top);
    ['#all', '#gmodal', '#vmodal'].forEach(function (q) { var m = $(q, R); if (m && !m.hidden) { m.style.top = top + 'px'; m.style.height = h + 'px'; m.style.bottom = 'auto'; } });
  }
  function draw() {
    el.chbar.innerHTML = chbarHtml(U); el.rail.innerHTML = railHtml(U);
    var st = U.mode === 'buy' ? buyStageHtml(U) : exploreStageHtml(U);
    el.stageh.innerHTML = st.head; el.answer.innerHTML = st.body; el.act.innerHTML = st.strip + st.act; el.mine.innerHTML = mineHtml(U);
    el.galbtn.setAttribute('aria-pressed', U.mode === 'buy' ? 'true' : 'false'); $('.stage', R).setAttribute('data-mode', U.mode); fillGap(); placeModals();
    el.all.hidden = !U.all; if (U.all) { el.all.innerHTML = allHtml(); placeModals(); }
    $$('[data-view]', R).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-view') === U.view ? 'true' : 'false'); });
    wireSliders(R, U); wireVideos(R); alignHero(); win.requestAnimationFrame(alignHero);
  }
  function alignHero() {                                    /* row 1 = from the top of Start here to the bottom of Price; row 2 = the Your mattress card: measured, so that every edge meets */
    var h1 = $('.hero2', R), h2 = $('.hero2b', R); if (!h1 || !h2) { return; }
    var st = $('.mine .start', R), pc = $('.mine .pricec', R), pm = $('.mine .picc', R); if (!st || !pc || !pm) { return; }
    var s = st.getBoundingClientRect(), p = pc.getBoundingClientRect(), m = pm.getBoundingClientRect(), ans = el.answer.getBoundingClientRect(), mine = el.mine.getBoundingClientRect(), cols = '', hp = $$('.hpic', R);
    if (mine.left < ans.right - 4) { h1.style.height = h2.style.height = h2.style.marginTop = h1.style.gridTemplateColumns = h2.style.gridTemplateColumns = ''; hp.forEach(function (e) { e.style.height = e.style.width = e.style.aspectRatio = ''; }); return; }
    cols = 'minmax(0,1fr) ' + Math.round(s.width) + 'px';
    h1.style.height = Math.round(p.bottom - s.top) + 'px'; h2.style.marginTop = Math.round(m.top - p.bottom) + 'px'; h2.style.height = Math.round(m.bottom - m.top) + 'px';
    h1.style.gridTemplateColumns = h2.style.gridTemplateColumns = cols;
    hp.forEach(function (e) { e.style.width = Math.round(s.width) + 'px'; e.style.height = '100%'; e.style.aspectRatio = 'auto'; });
  }
  function patchPrice() {                                  /* the prices arrived while the customer was reading: only the price card changes, nothing flickers */
    var tmp = doc.createElement('div'); tmp.innerHTML = mineHtml(U); var np = $('.pricec', tmp), op = $('.pricec', el.mine);
    if (np && op) { op.innerHTML = np.innerHTML; } else { live(); }
    alignHero();
  }
  function live() { if (U.mode === 'buy') { draw(); } else { drawLive(); } }
  function go(mode, o) { U.mode = mode; if (o) { for (var k in o) { U[k] = o[k]; } } if (mode === 'explore') { U.seen[U.topic] = 1; } U.slide = slideFor(U); U.all = false; draw(); }
  function choose(role, key) {
    if (X.probing) { X.S[role] = key; X.last = role; X.queued = true; go('buy', { step: X.S.size == null ? 'size' : X.S.height == null ? 'depth' : 'review' }); return; }
    var prev = rawPrice(); X.S[role] = key; X.last = role; push();
    go('buy', { step: X.S.size == null ? 'size' : X.S.height == null ? 'depth' : 'review' });         /* complete the configuration: the other choice, or the review */
    if (X.S.size && X.S.height) {
      awaitPrice(prev, function () { live(); var zz = sizeByKey(X.S.size), miss = zz ? missingCombos(zz) : []; if (miss.length) { win.setTimeout(function () { readCombos(miss, null, function () { live(); }); }, 150); } });
    }
  }
  W.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('button') : null; if (!t || t.disabled) { return; }
    var v;
    if ((v = t.getAttribute('data-topic'))) { go('explore', { topic: v, part: 0 }); return; }
    if ((v = t.getAttribute('data-part'))) { go('explore', { part: +v }); return; }
    if ((v = t.getAttribute('data-goto'))) { var a = v.split(':'); go('explore', { topic: a[0], part: +a[1] }); return; }
    if ((v = t.getAttribute('data-step'))) { go('buy', { step: v }); return; }
    if ((v = t.getAttribute('data-open-buy'))) { go('buy', { step: v }); return; }
    if ((v = t.getAttribute('data-next'))) { go('buy', { step: v }); return; }
    if ((v = t.getAttribute('data-pick-size'))) { choose('size', v); return; }
    if ((v = t.getAttribute('data-pick-height'))) { choose('height', v); return; }
    if ((v = t.getAttribute('data-pair'))) { var pr = v.split(','); X.S.size = pr[0]; X.S.height = pr[1]; var prev = rawPrice(); push(); U.slide = DRAW_SLIDE; draw(); awaitPrice(prev, function () { live(); }); return; }
    if (t.hasAttribute('data-readall')) { readCombos(missingCombos(), null, function () { live(); }); draw(); return; }
    if ((v = t.getAttribute('data-play'))) { openFilm(R, v); return; }
    if (t.classList.contains('vclose')) { closeFilm(R); return; }
    if (t.hasAttribute('data-bag')) { var f = bagFace(); if (f.face === 'checkout') { openCart(); } else if (f.enabled) { if (addToBag()) { toast('Added to your bag'); } else { toast('The store\'s bag button is not ready yet. Please try again in a moment.'); } } live(); return; }
    if (t.hasAttribute('data-close-all')) { U.all = false; draw(); return; }
    if ((v = t.getAttribute('data-view'))) { if (v === 'std') { hooks.classic(); } return; }
    if (t.id === 'galbtn') { go(U.mode === 'buy' ? 'explore' : 'buy', { step: nextStep() ? nextStep().id : 'review' }); return; }
    if (t.id === 'allbtn') { U.all = !U.all; draw(); return; }
  });
  $('#vmodal', R).addEventListener('click', function (e) { if (e.target === this) { closeFilm(R); } });
  R.addEventListener('error', function (e) { var t = e.target; if (!t || t.nodeName !== 'IMG' || t.id === 'gimg' || t.__r) { return; } t.__r = 1; var u = t.currentSrc || t.src; if (!u) { return; } t.removeAttribute('srcset'); t.removeAttribute('sizes'); t.src = u.replace(/-1600\.webp/, '-800.webp') + (u.indexOf('?') < 0 ? '?r=1' : ''); }, true);
  var gmEl = $('#gmodal', R);
  gmEl.addEventListener('click', function (e) {
    if (e.target === this) { closeGallery(R); return; }
    var b = e.target.closest ? e.target.closest('button') : null; if (!b) { return; }
    var cur = +gmEl.getAttribute('data-i') || 0;
    if (b.classList.contains('gclose')) { closeGallery(R); } else if (b.classList.contains('gprev')) { openGallery(R, cur - 1, -1); } else if (b.classList.contains('gnext')) { openGallery(R, cur + 1, 1); } 
  });
  W.addEventListener('keydown', function (e) {
    if (!$('#gmodal', R).hidden && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { openGallery(R, (+gmEl.getAttribute('data-i') || 0) + (e.key === 'ArrowRight' ? 1 : -1), e.key === 'ArrowRight' ? 1 : -1); return; } if (e.key === 'Escape') { if (!$('#gmodal', R).hidden) { closeGallery(R); } else if (!$('#vmodal', R).hidden) { closeFilm(R); } else if (U.all) { U.all = false; draw(); } } });
  if (win.ResizeObserver) { try { new win.ResizeObserver(function () { alignHero(); }).observe(el.mine); } catch (e1) { /* the draws keep it aligned */ } } if (doc.fonts && doc.fonts.ready) { doc.fonts.ready.then(function () { alignHero(); }); } win.addEventListener('resize', alignHero);
  hooksPlace = placeModals; win.addEventListener('scroll', placeModals, true); win.addEventListener('resize', placeModals);
  win.setTimeout(function autoRead(n) {                      /* every price is read from the store, so that none is ever hidden behind a button; a combination that did not answer is asked again */
    n = n || 0; if (!TV) { return; } if (X.probing) { win.setTimeout(function () { autoRead(n); }, 800); return; }
    var miss = missingCombos(), hostEl = R.host || R; if (!miss.length) { X.autoDone = true; hostEl.setAttribute('data-prices', 'ready'); return; }
    readCombos(miss, null, function () {
      if (missingCombos().length && n < 3) { win.setTimeout(function () { autoRead(n + 1); }, 500); return; }
      X.autoDone = true; hostEl.setAttribute('data-prices', 'ready'); afterProbe(function () { if (U.mode === 'buy') { draw(); } else { patchPrice(); } });
    });
  }, 1200);
  X.hooks.draw = function () { if (TV && !X.probing && !X.foreign()) { live(); } }; X.hooks.prices = function () { if (TV && !X.probing && !X.foreign()) { live(); } }; X.hooks.state = function () { if (TV && !X.probing && !X.foreign()) { live(); } };
  draw();
  TV = { R: R, W: W, U: U, draw: draw, live: live, go: go };
  return TV;
}
