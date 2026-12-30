    /* ---------- the pillows: the Classic View kit ----------
       Two simple choices drawn with the class names of the approved Classic View: Medium or Firm (only where the shop has it) and the pillow case.
       A press goes to the host (data-pk / data-k), which sets the shop's own dropdown; nothing here sets a price. */
    var STD_CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    function stdPlain(m) { return delta(m).replace(/<[^>]+>/g, ''); }
    function stdBtn(role, key, on, cls, inner) {
      return '<button type="button" class="pk-c ' + cls + '" data-pk="' + role + '" data-k="' + esc(key) + '" aria-pressed="' + on + '">' + (on ? '<em class="pk-ok">' + STD_CHECK + 'Selected</em>' : '') + inner + '</button>';
    }
    function stdPick(r) {
      if (!D.covers.length) readOptions();
      if (r === 'firmness') {
        var B = M.firmness.bands.filter(function (b) { return b.key in D.firmMod; }); if (!B.length) return '';
        return '<div class="pk-row pk-n2">' + B.map(function (b) { return stdBtn('firmness', b.key, S.firmness === b.key, 'pk-fm', '<span class="pl-a"><img src="' + esc(b.pic) + '" alt=""></span><b>' + esc(b.title) + '</b><span class="pk-dk">' + esc(b.show) + '</span><span class="pk-dk">' + esc(b.label) + '</span><small>' + stdPlain(D.firmMod[b.key]) + '</small>'); }).join('') + '</div>' +
          '<p class="pk-now">' + (S.firmness ? 'Your choice: <b>' + esc(S.firmness) + '</b>.' : 'Tap one to choose it. If you are not sure, take Medium.') + ' The same choice as the shop\'s FIRMNESS selector.</p>';
      }
      if (r === 'cover') {
        return '';   /* "Pillow Only" or "Pillow + Case" is drawn by case.js, the same on every screen */
        if (!D.covers.length) return '';
        var c = S.cover;
        return '<div class="pk-row pk-n4">' + D.covers.filter(Boolean).map(function (x) { var tx = (D18.covers[x.i] || {}).img;
          return stdBtn('cover', String(x.i), !!c && c.i === x.i, 'pk-cv', '<span class="pk-tex"' + (tx ? ' style="background-image:url(' + esc(tx) + ')"' : '') + ' role="img" aria-label="' + esc(x.name) + '"></span><b>' + esc(x.name) + '</b><small>' + (x.i ? stdPlain(x.mod) : 'Pillow only') + '</small>'); }).join('') + '</div>' +
          '<p class="pk-now">' + (c ? 'Your choice: <b>' + esc(c.name) + '</b>.' : 'Tap one to choose it.') + ' The same choice as the shop\'s pillow case selector.</p>';
      }
      return '';
    }
    function stdArt() { return ''; }
    function stdCalc() { return ''; }
