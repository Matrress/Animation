    /* ---------- Look Inside: the mattress comes apart, goes together, and each part answers the finger ---------- */
    function insidePanel() {
      var t = C.inside, P = t.parts, p = S.li || '', h = '<div class="tbt" role="group" aria-label="' + esc(t.title) + '">' + ['C', 'Z', 'K', 'V'].map(function (x, i) { return btn('tbb' + (p === x ? ' on' : ''), 'data-li="' + x + '" aria-pressed="' + (p === x) + '"', '<i>' + (i + 1) + '</i>' + esc(P[x].s)); }).join('') + '</div><div class="tbi" aria-live="polite">', q = p ? P[p] : t.intro;
      h += '<h2>' + esc(q.h) + '</h2><p>' + rich(q.b) + '</p>' + (q.pts ? '<ul class="tbl">' + q.pts.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul>' : '');
      return h + '</div><div class="tbe">' + (p ? btn('fb', a(q.more.to), esc(q.more.text) + ' ' + IC.ch) : '') + btn('fb dk', a({ k: 'step', role: 'size' }), 'Choose Your Size ' + IC.ch) + '</div>';
    }
    function insideState() { return 'tbs' + (S.li ? ' apart p' + S.li : S.la ? ' apart' : ''); }
    function insideBoard() { return '<div class="' + insideState() + (S.li || S.la ? '' : ' in') + '"><div class="tbw">' + insideScene(C.inside, esc, 1) + ['K', 'V', 'C', 'Z'].map(function (x) { return btn('tbh h' + x, 'data-li="' + x + '" tabindex="-1" aria-label="' + esc(C.inside.parts[x].n) + '"', ''); }).join('') + '</div></div>' + btn('fb dk tba', 'data-li="A"', C.inside.act[S.li || S.la ? 1 : 0]); }
    function insideClick(el) {
      var v = el.getAttribute('data-li'); if (!v) return false;
      if (v === 'A') { S.la = !(S.li || S.la); S.li = ''; } else { S.li = S.li === v ? '' : v; S.la = true; }
      $('.tbs').className = insideState(); $('.tba').textContent = C.inside.act[S.la ? 1 : 0]; $('.m-study .sic').innerHTML = insidePanel(); fit();   /* only what changes is drawn again, so the layers can move */
      if (v !== 'A' && !el.classList.contains('tbh')) { var f = $('.sic [data-li="' + v + '"]'); if (f) f.focus({ preventScroll: true }); }
      return true;
    }
