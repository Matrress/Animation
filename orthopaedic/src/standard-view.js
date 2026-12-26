    /* ---------- Orthopaedic Coconut Coir: the Classic View kit (19 Dec 2026) ----------
       The Classic View is the product page itself (the description written by orthopaedic/standard/build-standard.mjs, laid out as
       the approved Botanic / Bio Standard View). The host's own machinery runs it: topic bar, jump links, order card, next-step
       guidance and the two-way sync with the shop's selectors. This block gives the host the pickers for this model's three
       choices (size, depth, cover), with the same markup and class names as Botanic and Bio, filled with the shop's own options.
       A picker press goes to the host (data-pk / data-k), which sets the shop's own dropdown; nothing here sets a price or an option.
       Firmness is not a choice of this mattress: both faces are Extra Firm (Revision 08), so there is no firmness picker or calculator. */
    var STD_CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    var STD_FAM = [   /* the Botanic size families (same widths), in the coconut palette of the owner's Affinity master */
      { id: 'single', name: 'Single', c: '#594030', lo: 0, hi: 100 }, { id: 'smalldouble', name: 'Small Double', c: '#543620', lo: 101, hi: 129 },
      { id: 'double', name: 'Double', c: '#3C2313', lo: 130, hi: 149 }, { id: 'king', name: 'King', c: '#200D03', lo: 150, hi: 179 },
      { id: 'superking', name: 'Super King', c: '#3C2313', lo: 180, hi: 199 }, { id: 'emperor', name: 'Emperor', c: '#200D03', lo: 200, hi: 9999 }];
    function stdFamOf(z) { for (var k = 0; k < STD_FAM.length; k++) if (z.dims[0] >= STD_FAM[k].lo && z.dims[0] <= STD_FAM[k].hi) return STD_FAM[k]; return STD_FAM[STD_FAM.length - 1]; }
    function stdFamSizes(g) { return D.sizes.filter(function (z) { return stdFamOf(z) === g; }); }
    function stdInch(cm) { return (cm / 2.54).toFixed(1); }
    function stdPlain(m) { return delta(m).replace(/<[^>]+>/g, ''); }
    function stdBtn(role, key, on, cls, inner, st) {
      return '<button type="button" class="pk-c ' + cls + '" data-pk="' + role + '" data-k="' + esc(key) + '" aria-pressed="' + on + '"' + (st ? ' style="' + st + '"' : '') + '>' +
        (on ? '<em class="pk-ok">' + STD_CHECK + 'Selected</em>' : '') + inner + '</button>';
    }
    function stdDepthIcon(cm) {   /* the Botanic edge drawing of the mattress at its real thickness, in the coconut colours */
      var hi = Math.max.apply(null, D.depths.map(function (d) { return d.cm; }).concat([cm])), t = cm * 0.95, T = hi * 0.95, L = [24, 40], F = [100, 60], R2 = [176, 40], B = [100, 20];
      var ink = '#200D03', top = '#FAF7ED', sl = '#F3E8C9', sr = '#E7E3E2', sw = 'stroke="' + ink + '" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
      var pt = function (q, dy) { return q[0] + ' ' + (q[1] + (dy || 0)); };
      return '<svg viewBox="0 0 200 ' + Math.round(70 + T) + '" role="img" aria-label="Mattress edge, ' + cm + ' cm thick"><title>Mattress edge, ' + cm + ' cm thick</title>' +
        (cm < hi ? '<path d="M' + pt(L, T) + 'L' + pt(F, T) + 'L' + pt(R2, T) + 'M' + pt(L, t) + 'V' + (L[1] + T) + 'M' + pt(F, t) + 'V' + (F[1] + T) + 'M' + pt(R2, t) + 'V' + (R2[1] + T) + '" fill="none" stroke="#D1C3B8" stroke-width="1.8" stroke-dasharray="4 4" stroke-linecap="round"/>' : '') +
        '<path d="M' + pt(L) + 'L' + pt(F) + 'L' + pt(F, t) + 'L' + pt(L, t) + 'Z" fill="' + sl + '" ' + sw + '/>' +
        '<path d="M' + pt(F) + 'L' + pt(R2) + 'L' + pt(R2, t) + 'L' + pt(F, t) + 'Z" fill="' + sr + '" ' + sw + '/>' +
        '<path d="M' + pt(L) + 'L' + pt(B) + 'L' + pt(R2) + 'L' + pt(F) + 'Z" fill="' + top + '" ' + sw + '/></svg>';
    }
    function stdContact() { return M.contactUrl ? ' <a href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener">Need a different size? Contact us.</a>' : ''; }
    function stdPick(r, ui) {
      if (!D.sizes.length) readOptions();
      if (r === 'size') {
        var cur = S.size, fam = (ui && ui.fam) ? STD_FAM.filter(function (x) { return x.id === ui.fam; })[0] : (cur ? stdFamOf(cur) : null), fams = STD_FAM.filter(function (g) { return stdFamSizes(g).length; });
        if (!fams.length) return '';
        if (!fam || fams.indexOf(fam) < 0) fam = fams[0];
        var h = '<div class="pk-fams" role="group" aria-label="Size families">' + fams.map(function (g) { var n = stdFamSizes(g).length, on = fam === g;
          return '<button type="button" class="pk-fam" data-pk="fam" data-k="' + g.id + '" aria-pressed="' + on + '" style="--g:' + g.c + '"><b>' + esc(g.name) + '</b><small><strong>' + n + '</strong> ' + (n === 1 ? 'size' : 'sizes') + '</small>' + (cur && stdFamOf(cur) === g ? '<em class="pk-mine">' + STD_CHECK + esc(cur.name || g.name) + '</em>' : '') + '</button>'; }).join('') + '</div>';
        h += '<div class="pk-sizes" role="group" aria-label="' + esc(fam.name) + ' sizes">' + stdFamSizes(fam).map(function (z) { var k = z.dims.join('x'), on = !!cur && cur.dims.join('x') === k;
          return stdBtn('size', k, on, 'pk-sz', '<b>' + esc(z.name || fam.name) + '</b><span>' + z.dims[0] + ' × ' + z.dims[1] + ' cm</span><small>' + stdInch(z.dims[0]) + ' × ' + stdInch(z.dims[1]) + ' in</small>', '--g:' + fam.c); }).join('') + '</div>';
        return h + '<p class="pk-now">' + (cur ? 'Your size: <b>' + esc(sizeText(cur)) + '</b>.' : 'No size chosen yet.') + ' The same choice as the shop\'s SIZE selector beside this text.' + stdContact() + '</p>';
      }
      if (r === 'depth') {
        if (!D.depths.length) return '';
        /* Revision 10: the owner's three cutaway pictures are the buttons (picture, title and price difference, core, layers, note); the press is
           the same data-pk="depth" as before, the host sets the shop's own DEPTH select */
        return '<div class="pk-row pk-dpr">' + D.depths.map(function (d) { var on = !!S.depth && String(S.depth.cm) === String(d.cm), w = (M.depths && M.depths[d.cm]) || {};
          return stdBtn('depth', String(d.cm), on, 'pk-dp' + (w.pic ? ' pk-dpp' : ''),
            '<span class="pk-art">' + (w.pic ? '<img src="' + esc(w.pic) + '" alt="" loading="lazy" decoding="async">' : stdDepthIcon(d.cm)) + '</span>' +
            '<span class="pk-dh"><b>' + esc(w.name || d.cm + ' cm') + '<i>' + stdInch(d.cm) + ' in</i></b>' + (d.mod != null ? '<small>' + stdPlain(d.mod) + '</small>' : '') + '</span>' +
            (w.core ? '<span class="pk-dk">' + esc(w.core) + '</span>' : (w.line ? '<span class="pk-dk">' + esc(w.line) + '</span>' : '')) +
            (w.layers && w.layers.length ? '<span class="pk-dy">' + w.layers.map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '</span>' : '') +
            (w.note ? '<span class="pk-dn">' + esc(w.note) + '</span>' : '')); }).join('') + '</div>' +
          '<p class="pk-now">' + (S.depth ? 'Your depth: <b>' + S.depth.cm + ' cm</b>.' : 'No depth chosen yet.') + ' Every depth has two usable Extra Firm sides: the Coconut Deck Side and, turned over, the Extra Firm Safe Side. The same choice as the shop\'s DEPTH selector.</p>';
      }
      if (r === 'cover') {
        if (!D.covers.filter(Boolean).length) return '';
        var c = S.cover;
        return '<div class="pk-row pk-n4">' + D.covers.filter(Boolean).map(function (x) { var on = !!c && c.i === x.i, tx = (D18.covers[x.i] || {}).img;
          return stdBtn('cover', String(x.i), on, 'pk-cv', '<span class="pk-tex"' + (tx ? ' style="background-image:url(' + esc(tx) + ')"' : '') + ' role="img" aria-label="' + esc(x.name) + '"></span><b>' + esc(x.name) + '</b>' + (x.mod != null ? '<small>' + stdPlain(x.mod) + '</small>' : '')); }).join('') + '</div>' +
          '<p class="pk-now">' + (c ? 'Your cover: <b>' + esc(c.name) + '</b>.' : 'Tap a fabric to choose it.') + ' The same choice as the shop\'s COVERS selector.</p>';
      }
      return '';
    }
    function stdArt() { return ''; }
    function stdCalc() { return ''; }
