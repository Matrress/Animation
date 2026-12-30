    /* ---------- the two steps: a size of one collection, then only the depths made for that collection ---------- */
    var COLL = [{ id: 'baby', name: 'Baby Cot', for: 'Cots and cot beds', cm: [10, 12], re: /baby|cot/i }, { id: 'junior', name: 'Junior', for: 'Junior and single beds', cm: [14, 16], re: /junior/i }];
    function collOf(z) { return z ? (COLL[1].re.test(z.name) ? COLL[1] : COLL[0]) : null; }
    function depthFits(z, d) { return !z || !d || collOf(z).cm.indexOf(d.cm) >= 0; }
    function factCard() { return '<div class="fct"><b>' + esc(C.fact.h) + '</b><p>' + rich(C.fact.b) + '</p>' + btn('lk', a(C.fact.to), 'Why Medium? ' + IC.ch) + '</div>'; }
    function sizeScreen() {
      var h = '<div class="szg">' + COLL.map(function (g) {
        return '<section class="szc ' + g.id + '"><header><h2>' + g.name + '</h2><p>' + g.for + ' <i>/</i> ' + g.cm.join(' or ') + ' cm deep</p></header><div class="sz">' + D.sizes.filter(function (z) { return collOf(z) === g; }).map(function (z) { var k = z.dims.join('x'), on = !!S.size && S.size.dims.join('x') === k;
          return btn('zt' + (on ? ' on' : ''), 'data-pick="size" data-v="' + k + '" aria-pressed="' + on + '" aria-label="' + g.name + ', ' + z.dims[0] + ' by ' + z.dims[1] + ' centimetres"', '<i class="rd">' + (on ? IC.ok : '') + '</i><b>' + z.dims[0] + ' × ' + z.dims[1] + ' <em>cm</em></b><small>' + inch(z.dims[0]) + ' × ' + inch(z.dims[1]) + ' in</small>'); }).join('') + '</div></section>'; }).join('') + '</div>';
      if (!D.sizes.length) h += '<p class="note">The sizes appear as soon as the shop has loaded its options.</p>';
      return h + '<div class="szn">' + '<div class="fct"><b>Measure inside the frame</b><p>Length and width of the cot or bed. The mattress should <b>fit snugly, with no gaps at the sides or ends</b>.</p>' + btn('lk', a({ k: 'study', i: 2 }), 'See How ' + IC.ch) + '</div>' + factCard() + '</div>';
    }
    function inch(cm) { return (cm / 2.54).toFixed(1); }
    function depthScreen() {
      var g = collOf(S.size), L = D.depths.filter(function (d) { return !g || g.cm.indexOf(d.cm) >= 0; }), h = '';
      if (!g) h += '<div class="dpq"><p><b>Choose your size first.</b> Baby Cot comes in 10 and 12 cm, Junior in 14 and 16 cm.</p>' + btn('fb dk', a({ k: 'step', role: 'size' }), 'Choose Size ' + IC.ch) + '</div>';
      h += '<div class="dpg n' + L.length + '">' + L.map(function (d) { var w = M.depths[d.cm] || {}, on = !!S.depth && S.depth.cm === d.cm, i = '<span class="dpa">' + sketch({ kind: 'depth', cm: d.cm, label: d.cm + ' cm deep, drawn to scale' }, esc) + '</span><span class="dph"><b>' + d.cm + ' cm</b>' + (g ? '<i class="rd">' + (on ? IC.ok : '') + '</i>' : '') + '</span><span class="dpk">' + inch(d.cm) + ' in <i>/</i> ' + esc(w.coll) + '</span>' + (g ? '<span class="dpn">' + esc(w.note) + '</span>' : '');
        return g ? btn('lv dpc' + (on ? ' on' : ''), 'data-pick="depth" data-v="' + d.cm + '" aria-pressed="' + on + '"', i) : '<div class="lv dpc still">' + i + '</div>'; }).join('') + '</div>';
      return h + '<div class="szn"><div class="fct"><b>Check your cot or bed</b><p>Follow its instructions on the <b>maximum mattress depth</b>. A deeper mattress is not automatically a better one.</p>' + btn('lk', a({ k: 'study', i: 1 }), 'Compare Depths ' + IC.ch) + '</div>' + factCard() + '</div>';
    }
