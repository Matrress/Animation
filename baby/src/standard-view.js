    /* ---------- Baby & Junior: the Classic View kit ----------
       The pickers of the Classic View (size, then the depths of that size's collection), with the markup and class names of the approved Standard View, filled
       with the shop's own options. A press goes to the host (data-pk / data-k), which sets the shop's own dropdown; nothing here sets a price. */
    var STD_CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    function stdBtn(role, key, on, cls, inner) {
      return '<button type="button" class="pk-c ' + cls + '" data-pk="' + role + '" data-k="' + esc(key) + '" aria-pressed="' + on + '">' + (on ? '<em class="pk-ok">' + STD_CHECK + 'Selected</em>' : '') + inner + '</button>';
    }
    function stdPick(r) {
      if (!D.sizes.length) readOptions();
      var g = collOf(S.size);
      if (r === 'size') {
        if (!D.sizes.length) return '';
        return COLL.map(function (c) { return '<div class="bbg"><p class="bbh"><b>' + c.name + '</b> ' + c.for + ', ' + c.cm.join(' or ') + ' cm deep</p><div class="pk-sizes" role="group" aria-label="' + c.name + ' sizes">' + D.sizes.filter(function (z) { return collOf(z) === c; }).map(function (z) { var k = z.dims.join('x');
          return stdBtn('size', k, !!S.size && S.size.dims.join('x') === k, 'pk-sz', '<b>' + z.dims[0] + ' × ' + z.dims[1] + ' cm</b><small>' + inch(z.dims[0]) + ' × ' + inch(z.dims[1]) + ' in</small>'); }).join('') + '</div></div>'; }).join('') +
          '<p class="pk-now">' + (S.size ? 'Your size: <b>' + g.name + ' ' + S.size.dims.join(' × ') + ' cm</b>.' : 'No size chosen yet.') + ' The same choice as the shop\'s Size selector beside this text.</p>';
      }
      if (r === 'depth') {
        var L = D.depths.filter(function (d) { return !g || g.cm.indexOf(d.cm) >= 0; }); if (!L.length) return '';
        return '<div class="pk-row ' + (g ? 'pk-n2' : 'pk-n4') + '">' + L.map(function (d) { var w = M.depths[d.cm] || {}, on = !!S.depth && S.depth.cm === d.cm, i = '<span class="pk-art">' + sketch({ kind: 'depth', cm: d.cm, label: d.cm + ' cm deep, drawn to scale' }, esc) + '</span><span class="pk-dh"><b>' + d.cm + ' cm<i>' + inch(d.cm) + ' in</i></b><small>' + esc(w.coll) + '</small></span><span class="pk-dn">' + esc(w.note) + '</span>';
          return g ? stdBtn('depth', String(d.cm), on, 'pk-dp pk-dpp', i) : '<div class="pk-c pk-dp pk-dpp pk-dpf">' + i + '</div>'; }).join('') + '</div>' +
          '<p class="pk-now">' + (!g ? '<b>Choose your size first.</b> Baby Cot comes in 10 and 12 cm, Junior in 14 and 16 cm.' : S.depth && depthFits(S.size, S.depth) ? 'Your depth: <b>' + S.depth.cm + ' cm</b>. The same choice as the shop\'s Height selector.' : 'For ' + g.name + ', choose <b>' + g.cm.join(' or ') + ' cm</b>.') + '</p>';
      }
      return '';
    }
    function stdArt() { return ''; }
    function stdCalc() { return ''; }
