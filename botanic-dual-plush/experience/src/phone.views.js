  /* ===== BOTANIC DUAL PLUSH (Revision 01, C2): the phone steps. No weight or height input: the three approved mixes are shown with
     their composition, their recommended range and the combined-comfort logic, and the customer chooses. ===== */
  function mixOf(k) { return D.mixes.filter(function (m) { return m.k === k; })[0] || null; }
  function stack(top, mat, mx, w) {   // the system in proportion: topper over mattress, the firmness as pore density
    var R = { 'Soft': 3, 'Medium': 2.4, 'Firm': 1.8, 'Extra Firm': 1.3 }, k = 3.1, W = w || 150, ht = top * k, hm = mat * k, y = 4, id = 'p' + Math.round(Math.random() * 1e6);
    var pat = function (n, f) { var r = R[f] || 2; return '<pattern id="' + id + n + '" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="' + r + '" fill="#C9C19A"/></pattern>'; };
    return '<svg class="dp-stack" viewBox="0 0 ' + (W + 4) + ' ' + (ht + hm + 12) + '" aria-hidden="true"><defs>' + pat('a', mx && mx.topper) + pat('b', mx && mx.mattress) + '</defs>' +
      '<rect x="2" y="' + y + '" width="' + W + '" height="' + ht + '" rx="5" fill="#F2EFD9" stroke="#4B4732" stroke-width="1.4"/><rect x="4" y="' + (y + 2) + '" width="' + (W - 4) + '" height="' + (ht - 4) + '" rx="4" fill="url(#' + id + 'a)"/>' +
      '<rect x="2" y="' + (y + ht + 3) + '" width="' + W + '" height="' + hm + '" rx="5" fill="#E7E2C4" stroke="#4B4732" stroke-width="1.4"/><rect x="4" y="' + (y + ht + 5) + '" width="' + (W - 4) + '" height="' + (hm - 4) + '" rx="4" fill="url(#' + id + 'b)"/></svg>';
  }
  function depthNow() { var c = chosen('depth'); var k = c ? dKey(c.label) : '23'; return D.depths.filter(function (x) { return x.cm === k; })[0] || D.depths[0]; }
  function bodyFirm() {
    var o = S.native.options.firmness, cur = chosen('firmness'), curK = cur ? fKey(cur.label) : '', dp = depthNow(), h = '<p class="gx-desc dp-comb">' + esc(D.combined) + '</p><div class="dp-mixes">';
    D.mixes.forEach(function (m) {
      var ch = o.choices.filter(function (x) { return fKey(x.label) === m.k; })[0]; if (!ch) return;
      h += '<button class="gx-card dp-mix" data-act="pick" data-role="firmness" data-value="' + esc(ch.value) + '" aria-pressed="' + (curK === m.k) + '" aria-label="' + esc(m.mix + ': ' + m.mattress + ' mattress with a ' + m.topper + ' topper, ' + m.range) + '">' +
        '<span class="dp-mt"><b>' + esc(m.mix) + '</b><i>' + esc(m.mattress + ' + ' + m.topper) + '</i></span>' + stack(dp.top, dp.mat, m, 110) + '<span class="dp-rg">' + esc(m.range) + '</span><span class="dp-ds">' + esc(m.desc) + '</span>' + (m.mod ? '<em>+£' + m.mod + ' in the shop</em>' : '') + '</button>';
    });
    return h + '</div><p class="gx-desc">' + esc(D.rangeNote) + '</p>';
  }
  function bodyDepth() {
    var o = S.native.options.depth, cur = chosen('depth'), curK = cur ? dKey(cur.label) : '', mx = chosen('firmness') ? mixOf(fKey(chosen('firmness').label)) : null, h = '<div class="dp-depths">';
    D.depths.forEach(function (x) {
      var ch = o.choices.filter(function (c) { return dKey(c.label) === x.cm; })[0]; if (!ch) return;
      h += '<button class="gx-bar dp-depth" data-act="pick" data-role="depth" data-value="' + esc(ch.value) + '" aria-pressed="' + (curK === x.cm) + '">' + stack(x.top, x.mat, mx, 120) + '<span class="n"><b>' + x.cm + ' cm</b> ' + esc(x.mat + ' + ' + x.top + ' cm') + '</span><span class="dp-ds">' + esc(x.name) + '</span></button>';
    });
    var sel = D.depths.filter(function (x) { return x.cm === curK; })[0];
    return h + '</div><p class="gx-desc">' + esc(sel ? sel.desc : D.depthSub) + '</p>';
  }
  var PAT = { cotton: 'p-cotton', wool: 'p-wool', aloe: 'p-aloe', cashmere: 'p-cash' };
  function bodyCover() {   // two stages in one step: the fabric, then the Cover Finish (Covers is done only when both are chosen)
    var o = S.native.options.cover, cur = opt('cover'), curK = cur ? cKey(cur.label) : '', h = '<p class="dp-stage">1 · Fabric</p><div class="gx-2">';
    D.covers.forEach(function (c) {
      var ch = o.choices.filter(function (x) { return cKey(x.label) === c.key; })[0]; if (!ch) return;
      h += '<button class="gx-cov" data-act="pick" data-role="cover" data-value="' + esc(ch.value) + '" aria-pressed="' + (curK === c.key) + '"><svg viewBox="0 0 64 64" preserveAspectRatio="none" aria-hidden="true"><rect width="64" height="64" fill="url(#' + PAT[c.key] + ')"/></svg>' + (c.img ? '<img src="' + esc(c.img) + '" alt="" loading="lazy" decoding="async">' : '') + '<span>' + esc(c.name) + '</span></button>';
    });
    h += '</div>';
    var fo = S.native.options.finish, fc = opt('finish');
    if (fo && cur) {
      h += '<p class="dp-stage">2 · Cover Finish</p><div class="dp-fins">' + D.finishes.map(function (f, i) {
        var ch = fo.choices.filter(function (x) { return (i ? /under\s+one|one\s+cover|shared/i : /separate/i).test(x.label); })[0]; if (!ch) return '';
        return '<button class="gx-card dp-fin' + (i ? '' : ' rec') + '" data-act="pick" data-role="finish" data-value="' + esc(ch.value) + '" aria-pressed="' + !!(fc && fc.value === ch.value) + '"><span class="dp-fs dp-fs' + i + '"><i></i><i></i></span><b>' + esc(f.name) + '</b><small>' + esc(f.tag) + '</small></button>';
      }).join('') + '</div><p class="gx-desc">' + esc(D.finishNote) + '</p>';
    } else h += '<p class="gx-desc">' + esc(D.coverSub) + '</p>';
    return h;
  }
  function bodyReview() {
    var mx = chosen('firmness') ? mixOf(fKey(chosen('firmness').label)) : null, dp = depthNow();
    var h = '<div class="dp-rvs">' + stack(dp.top, dp.mat, mx, 200) + '</div><ul class="gx-rv">';
    STEPS.forEach(function (r) { var c = chosen(r); h += '<li><span>' + NAMES[r] + '</span><b>' + (c ? esc(label(r)) : 'Not chosen yet') + '</b><button data-act="go" data-step="' + r + '">' + (c ? 'Change' : 'Choose') + '</button></li>'; });
    h += '</ul>'; D.reviewFacts.forEach(function (f) { h += '<p class="gx-desc">' + esc(f) + '</p>'; });
    return h;
  }
  function patchFirm() {}
