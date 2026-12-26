    /* ---------- Partners: the Classic View kit ----------
       The pickers of the Classic View (pair, size, depth, cover, finish), with the markup and class names of the approved Standard View, filled with the
       shop's own options. A press goes to the host (data-pk / data-k), which sets the shop's own dropdown; nothing here sets a price. */
    var STD_CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    var STD_FAM = [{ id: 'double', name: 'Double', c: '#55514B', lo: 0, hi: 149 }, { id: 'king', name: 'King', c: '#2F2E2C', lo: 150, hi: 179 }, { id: 'superking', name: 'Super King', c: '#55514B', lo: 180, hi: 199 }, { id: 'emperor', name: 'Emperor', c: '#2F2E2C', lo: 200, hi: 9999 }];
    function stdFamOf(z) { for (var k = 0; k < STD_FAM.length; k++) if (z.dims[0] >= STD_FAM[k].lo && z.dims[0] <= STD_FAM[k].hi) return STD_FAM[k]; return STD_FAM[STD_FAM.length - 1]; }
    function stdFamSizes(g) { return D.sizes.filter(function (z) { return stdFamOf(z) === g; }); }
    function stdInch(cm) { return (cm / 2.54).toFixed(1); }
    function stdPlain(m) { return delta(m).replace(/<[^>]+>/g, ''); }
    function stdBtn(role, key, on, cls, inner, st) {
      return '<button type="button" class="pk-c ' + cls + '" data-pk="' + role + '" data-k="' + esc(key) + '" aria-pressed="' + on + '"' + (st ? ' style="' + st + '"' : '') + '>' + (on ? '<em class="pk-ok">' + STD_CHECK + 'Selected</em>' : '') + inner + '</button>';
    }
    function stdAsk(t) { return ' <a href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener">' + t + '</a>'; }
    function stdSec(o) { return '<span class="pk-art">' + duo(Object.assign({ mode: 'section', body: 0, a: { g: S.g[0] == null ? 0 : S.g[S.sw ? 1 : 0] }, b: { g: S.g[1] == null ? 1 : S.g[S.sw ? 0 : 1] } }, o), esc) + '</span>'; }
    function stdPick(r, ui) {
      if (!D.sizes.length) readOptions(); syncPair();
      if (r === 'firmness') {
        var B = M.firmness.bands.filter(function (b) { return b.key in D.firmMod; }); if (!B.length) return '';
        return '<div class="pk-row pk-n3">' + B.map(function (b) { return stdBtn('firmness', b.key, S.firmness === b.key, 'pk-fm pk-dpp', stdSec({ a: { g: b.g[0] }, b: { g: b.g[1] }, label: b.title }) + '<b>' + esc(b.title) + '</b><span class="pk-dk">' + esc(b.show) + '</span><small>' + stdPlain(D.firmMod[b.key]) + '</small>'); }).join('') + '</div>' +
          '<p class="pk-now">' + (S.firmness ? 'Your pair: <b>' + esc(valueText('firmness')) + '</b>.' : 'No pair chosen yet.') + ' Either of you can take either side. You both match one firmness?' + stdAsk('Ask us first.') + '</p>';
      }
      if (r === 'size') {
        var cur = S.size, fam = (ui && ui.fam) ? STD_FAM.filter(function (x) { return x.id === ui.fam; })[0] : (cur ? stdFamOf(cur) : null), fams = STD_FAM.filter(function (g) { return stdFamSizes(g).length; });
        if (!fams.length) return '';
        if (!fam || fams.indexOf(fam) < 0) fam = fams[0];
        var h = '<div class="pk-fams" role="group" aria-label="Size families">' + fams.map(function (g) { var n = stdFamSizes(g).length, on = fam === g;
          return '<button type="button" class="pk-fam" data-pk="fam" data-k="' + g.id + '" aria-pressed="' + on + '" style="--g:' + g.c + '"><b>' + esc(g.name) + '</b><small><strong>' + n + '</strong> ' + (n === 1 ? 'size' : 'sizes') + '</small>' + (cur && stdFamOf(cur) === g ? '<em class="pk-mine">' + STD_CHECK + esc(cur.name || g.name) + '</em>' : '') + '</button>'; }).join('') + '</div>';
        h += '<div class="pk-sizes" role="group" aria-label="' + esc(fam.name) + ' sizes">' + stdFamSizes(fam).map(function (z) { var k = z.dims.join('x'), on = !!cur && cur.dims.join('x') === k, t = '<b>' + esc(z.name || fam.name) + '</b><span>' + z.dims[0] + ' × ' + z.dims[1] + ' cm</span><small>' + (z.ask ? 'Price on request' : 'Two of ' + z.dims[0] / 2 + ' × ' + z.dims[1] + ' cm') + '</small>';
          return z.ask ? '<a class="pk-c pk-sz pk-ask" href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener">' + t + '</a>' : stdBtn('size', k, on, 'pk-sz', t, '--g:' + fam.c); }).join('') + '</div>';
        return h + '<p class="pk-now">' + (cur ? 'Your size: <b>' + esc(sizeText(cur)) + '</b>.' : 'No size chosen yet.') + ' The same choice as the shop\'s SIZES selector beside this text.' + stdAsk('Need a different size? Contact us.') + '</p>';
      }
      if (r === 'depth') {
        if (!D.depths.length) return '';
        return '<div class="pk-row pk-n2">' + D.depths.map(function (d) { var w = M.depths[d.cm] || {};
          return stdBtn('depth', String(d.cm), !!S.depth && S.depth.cm === d.cm, 'pk-dp pk-dpp', stdSec({ core: w.core, dims: 1, label: w.line }) + '<span class="pk-dh"><b>' + d.cm + ' cm<i>' + stdInch(d.cm) + ' in</i></b><small>' + stdPlain(d.mod) + '</small></span><span class="pk-dk">' + esc(w.line || '') + '</span><span class="pk-dn">' + esc(w.note || '') + '</span>'); }).join('') + '</div>' +
          '<p class="pk-now">' + (S.depth ? 'Your depth: <b>' + S.depth.cm + ' cm</b>.' : 'No depth chosen yet.') + ' Both sides are always the same height. The same choice as the shop\'s DEPTH selector.</p>';
      }
      if (r === 'cover') {
        if (!D.covers.filter(Boolean).length) return '';
        var c = S.cover;
        return '<div class="pk-row pk-n4">' + D.covers.filter(Boolean).map(function (x) { var on = !!c && c.i === x.i, tx = (D18.covers[x.i] || {}).img;
          return stdBtn('cover', String(x.i), on, 'pk-cv', '<span class="pk-tex"' + (tx ? ' style="background-image:url(' + esc(tx) + ')"' : '') + ' role="img" aria-label="' + esc(x.name) + '"></span><b>' + esc(x.name) + '</b>' + (x.mod != null ? '<small>' + stdPlain(x.mod) + '</small>' : '')); }).join('') + '</div>' +
          '<p class="pk-now">' + (c ? 'Your cover: <b>' + esc(c.name) + '</b>.' : 'Tap a fabric to choose it.') + ' The same choice as the shop\'s COVER selector.</p>';
      }
      if (r === 'finish') {
        if (!D.finishes.filter(Boolean).length) return '';
        return '<div class="pk-row pk-n3">' + D.finishes.filter(Boolean).map(function (f) { var w = M.finishes[f.i];
          return stdBtn('finish', String(f.i), !!S.finish && S.finish.i === f.i, 'pk-dp pk-dpp', stdSec({ finish: f.i, lift: f.i === 2 ? 0 : 12, label: w.name }) + '<span class="pk-dh"><b>' + esc(w.short) + '</b><small>' + (w.rec ? 'Recommended' : stdPlain(f.mod)) + '</small></span><span class="pk-dn">' + esc(w.line) + '</span>'); }).join('') + '</div>' +
          '<p class="pk-now">' + (S.finish ? 'Your finish: <b>' + esc(M.finishes[S.finish.i].short) + '</b>.' : 'No finish chosen yet.') + ' The same choice as the shop\'s COVER FINISH selector.</p>';
      }
      return '';
    }
    function stdArt() { return ''; }
    /* two weights, one answer: the same rule as the television (recOf), built once and only its words follow */
    function stdCalc(what, el) {
      if (what === 'html') return '<div class="dc2">' + PN.map(function (n, i) { return '<label><span>' + n + ', weight in kg</span><input type="text" inputmode="decimal" maxlength="5" autocomplete="off" data-dc="' + i + '"></label>'; }).join('') + '<div class="dc2r" aria-live="polite"></div></div>';
      if (what === 'wire') { el.addEventListener('input', function (e) { var i = e.target.getAttribute('data-dc'); if (i == null) return; S.p[+i].kg = e.target.value; S.p[+i].st = S.p[+i].lb = ''; keep(); stdCalc('sync', el); }); return ''; }
      [].slice.call(el.querySelectorAll('[data-dc]')).forEach(function (n) { var v = S.p[+n.getAttribute('data-dc')].kg; if (n !== document.activeElement && n.value !== v) n.value = v; });
      var L = pairLine(), out = el.querySelector('.dc2r'), html = '<b>' + esc(L.h) + '</b><p>' + esc(L.rec ? (S.firmness === L.rec ? 'It is selected.' : 'Choose it in the cards below.') : L.t) + (L.ask ? stdAsk('Contact Us') : '') + '</p>' + (L.rec && S.firmness !== L.rec ? '<button type="button" class="dc2b" data-pk="firmness" data-k="' + esc(L.rec) + '">Choose ' + esc(L.rec) + '</button>' : '');
      if (out && out.__h !== html) { out.__h = html; out.innerHTML = html; }
      return '';
    }
