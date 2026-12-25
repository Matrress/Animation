    /* ---------- Touch the Bed: the parts of the bed under the finger ---------- */
    function tb() { if (!S.tb) S.tb = { p: '', g: S.g[0] != null && S.g[1] != null ? S.g.slice() : [0, 1] }; return S.tb; }
    function tbNames() { return tb().g.map(function (k) { return GN[k].title; }); }
    function touchPanel() {
      var t = C.touch, s = tb(), p = s.p, P = t.parts, g = s.g, key = pairKey(g[0], g[1]), h = '<div class="tbt" role="group" aria-label="' + esc(t.title) + '">' + ['L', 'T', 'J', 'R'].map(function (x) { return btn('tbb' + (p === x ? ' on' : ''), 'data-tb="' + x + '" aria-pressed="' + (p === x) + '"', esc(P[x].n)); }).join('') + '</div><div class="tbi" aria-live="polite">';
      if (!p) h += '<h2>' + esc(t.intro.h) + '</h2><p>' + rich(t.intro.b) + '</p>';
      else { h += '<h2>' + esc(P[p].h) + '</h2><p>' + rich(P[p].b) + '</p>';
        if (P[p].pts) h += '<ul class="tbl">' + P[p].pts.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul>';
        if (p === 'L' || p === 'R') { var i = p === 'L' ? 0 : 1; h += '<div class="tbg" role="group" aria-label="' + esc(P[p].n) + '">' + GN.map(function (x, k) { return btn('pg' + (g[i] === k ? ' on' : ''), 'data-tbg="' + i + ':' + k + '" aria-pressed="' + (g[i] === k) + '"', '<i class="gsw g' + k + '"></i><b>' + esc(x.title) + '</b><span>' + esc(x.range) + '</span>'); }).join('') + '</div><p class="tbn">' + rich(t.grades[g[i]]) + '</p>'; }
        if (p === 'J') h += btn('fb', 'data-tbs', esc(t.swap)); }
      h += '</div><div class="tbe"><p>' + (key ? '<b>' + esc(t.left) + ':</b> ' + esc(GN[g[0]].title) + ' <i>/</i> <b>' + esc(t.right) + ':</b> ' + esc(GN[g[1]].title) : esc(t.same)) + '</p>' + (key && key in D.firmMod ? btn('fb dk', 'data-tbp', esc(t.choose) + ' ' + IC.ch) : btn('fb dk', a({ k: 'fit' }), 'Is It for Me? ' + IC.ch)) + '</div>';
      return h;
    }
    function touchBoard() { var s = tb(); return '<div class="tbs' + (s.p ? ' p' + s.p : '') + '"><div class="tbw">' + touchScene(C.touch, s.g, esc, tbNames()) + ['L', 'R', 'T', 'J'].map(function (x) { return btn('tbh h' + x, 'data-tb="' + x + '" aria-label="' + esc(C.touch.parts[x].n) + '"', ''); }).join('') + '</div><p class="tbc">' + esc(C.touch.note) + '</p></div>'; }
    function touchClick(el) {
      var s, v = el.getAttribute('data-tb'), q;
      if (v) { s = tb(); s.p = s.p === v ? '' : v; }
      else if ((v = el.getAttribute('data-tbg'))) { s = tb(); q = v.split(':'); s.g[+q[0]] = +q[1]; }
      else if (el.hasAttribute('data-tbs')) { s = tb(); s.g.reverse(); }
      else if (el.hasAttribute('data-tbp')) { s = tb(); q = pairKey(s.g[0], s.g[1]); if (!q) return true; S.sw = false; S.g = s.g.slice(); S.hold = ''; S.auto = false; S.fs = q; choose('firmness', q, { stay: true }); go({ k: 'step', role: 'firmness' }); return true; }
      else return false;
      var b = $('.tbs'), f = R.activeElement, at = f && (f.getAttribute('data-tb') || f.getAttribute('data-tbg')), n = f && f.classList.contains('tbh');   /* only what changes is drawn again, so the lights and the topper can move */
      b.className = 'tbs' + (s.p ? ' p' + s.p : ''); $('.tbs .lay').innerHTML = touchLayers(s.g); tbNames().forEach(function (t, i) { $(i ? '.tbs .nR' : '.tbs .nL').textContent = t; }); $('.m-study .sic').innerHTML = touchPanel(); fit();
      if (!n) { f = at && $('.sic [data-tb="' + at + '"],.sic [data-tbg="' + at + '"]') || $('.sic [data-tbs]'); if (f) f.focus({ preventScroll: true }); }
      return true;
    }
