    /* ---------- The Classic View (Standard View), 16 Dec 2026: the owner's Standard View parity instruction ----------
       The Classic View is the product page itself, laid out as the approved Botanic Standard View (the description written by
       standard/build-standard.mjs). The host's own Botanic machinery runs it: the topic bar, the jump links, the order card, the next-step
       guidance and the two-way sync with the shop's selectors. This block only gives the host what the Botanic drawing kit gives it on
       Botanic: the pickers (same markup and class names, so the same stylesheet draws them) and the firmness calculator, filled with
       this model's own shop options. A picker press goes to the host (data-pk / data-k), which sets the shop's own dropdown; nothing here
       sets a price or an option by itself. */
    var STD_CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    var STD_FAM = [   /* the Botanic size families (same widths), in the Bio blues */
      { id: 'single', name: 'Single', c: '#006591', lo: 0, hi: 100 }, { id: 'smalldouble', name: 'Small Double', c: '#1A5A86', lo: 101, hi: 129 },
      { id: 'double', name: 'Double', c: '#154963', lo: 130, hi: 149 }, { id: 'king', name: 'King', c: '#26445B', lo: 150, hi: 179 },
      { id: 'superking', name: 'Super King', c: '#3D5A70', lo: 180, hi: 199 }, { id: 'emperor', name: 'Emperor', c: '#5C7A91', lo: 200, hi: 9999 }];
    function stdFamOf(z) { for (var k = 0; k < STD_FAM.length; k++) if (z.dims[0] >= STD_FAM[k].lo && z.dims[0] <= STD_FAM[k].hi) return STD_FAM[k]; return STD_FAM[STD_FAM.length - 1]; }
    function stdFamSizes(g) { return D.sizes.filter(function (z) { return stdFamOf(z) === g; }); }
    function stdInch(cm) { return (cm / 2.54).toFixed(1); }
    function stdBtn(role, key, on, cls, inner, st) {
      return '<button type="button" class="pk-c ' + cls + '" data-pk="' + role + '" data-k="' + esc(key) + '" aria-pressed="' + on + '"' + (st ? ' style="' + st + '"' : '') + '>' +
        (on ? '<em class="pk-ok">' + STD_CHECK + 'Selected</em>' : '') + inner + '</button>';
    }
    function stdDepthIcon(cm) {   /* the Botanic edge drawing of the mattress at its real thickness, in the Bio colours */
      var hi = Math.max.apply(null, D.depths.map(function (d) { return d.cm; }).concat([cm])), t = cm * 0.95, T = hi * 0.95, L = [24, 40], F = [100, 60], R = [176, 40], B = [100, 20];
      var ink = '#154963', top = '#F6FBFE', sl = '#D8E9F4', sr = '#C9DFEE', sw = 'stroke="' + ink + '" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
      var pt = function (q, dy) { return q[0] + ' ' + (q[1] + (dy || 0)); };
      return '<svg viewBox="0 0 200 ' + Math.round(70 + T) + '" role="img" aria-label="Mattress edge, ' + cm + ' cm thick"><title>Mattress edge, ' + cm + ' cm thick</title>' +
        (cm < hi ? '<path d="M' + pt(L, T) + 'L' + pt(F, T) + 'L' + pt(R, T) + 'M' + pt(L, t) + 'V' + (L[1] + T) + 'M' + pt(F, t) + 'V' + (F[1] + T) + 'M' + pt(R, t) + 'V' + (R[1] + T) + '" fill="none" stroke="#83B8DC" stroke-width="1.8" stroke-dasharray="4 4" stroke-linecap="round"/>' : '') +
        '<path d="M' + pt(L) + 'L' + pt(F) + 'L' + pt(F, t) + 'L' + pt(L, t) + 'Z" fill="' + sl + '" ' + sw + '/>' +
        '<path d="M' + pt(F) + 'L' + pt(R) + 'L' + pt(R, t) + 'L' + pt(F, t) + 'Z" fill="' + sr + '" ' + sw + '/>' +
        '<path d="M' + pt(L) + 'L' + pt(B) + 'L' + pt(R) + 'L' + pt(F) + 'Z" fill="' + top + '" ' + sw + '/></svg>';
    }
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
        return h + '<p class="pk-now">' + (cur ? 'Your size: <b>' + esc(sizeText(cur)) + '</b>.' : 'No size chosen yet.') + ' The same choice as the shop\'s SIZE selector beside this text.' +
          ((C.contactUrl || M.contactUrl) ? ' <a href="' + esc((C.contactUrl || M.contactUrl)) + '" target="_blank" rel="noopener">Need a different size? Contact us.</a>' : '') + '</p>';
      }
      if (r === 'depth') {
        if (!D.depths.length) return '';
        return '<div class="pk-row pk-n' + Math.max(2, D.depths.length) + '">' + D.depths.map(function (d) { var on = !!S.depth && String(S.depth.cm) === String(d.cm);
          return stdBtn('depth', String(d.cm), on, 'pk-dp', '<span class="pk-art">' + stdDepthIcon(d.cm) + '</span><b>' + d.cm + ' cm</b><span>' + esc(d.name) + '</span><small>' + stdInch(d.cm) + ' in' + (d.mod != null ? ' · ' + delta(d.mod).replace(/<[^>]+>/g, '') : '') + '</small>'); }).join('') + '</div>' +
          '<p class="pk-now">' + (S.depth ? 'Your depth: <b>' + S.depth.cm + ' cm</b>' + (S.depth.name ? ', ' + esc(S.depth.name) : '') + '.' : 'No depth chosen yet.') + ' The same choice as the shop\'s DEPTH selector.</p>';
      }
      if (r === 'firmness') {
        var B = M.firmness.bands, sm = stdRec(), mix = M.firmness.rule !== 'botanic-original';
        var tag = '<span class="pk-for">For you</span>';
        var cards = B.map(function (b, k) { var on = S.firmness === fkey(b), fy = !!sm && !sm.outside && sm.i === k, mod = firmMod(b), pr = mod ? ' · ' + delta(mod).replace(/<[^>]+>/g, '') : '';
          if (mix) return stdBtn('firmness', fkey(b), on, 'pk-mx pk-fm' + (fy ? ' pk-rec' : ''), (fy ? tag : '') + '<b>' + esc(b.title) + '</b><span>' + esc(b.mattress.replace(/ Mattress$/, '') ? 'Mattress ' + b.mattress.replace(/ Mattress$/, '') + ' · Topper ' + b.topper.replace(/ Topper$/, '') : '') + '</span><small>' + esc(b.label) + pr + '</small>');
          return stdBtn('firmness', fkey(b), on, 'pk-fm' + (fy ? ' pk-rec' : ''), (fy ? tag : '') + '<b>' + esc(b.name) + '</b><span class="pk-kg">' + esc(b.label) + '</span>' + (pr ? '<small>' + pr.slice(3) + '</small>' : '')); }).join('');
        var out = !!sm && sm.outside;
        cards += '<a class="pk-c ' + (mix ? 'pk-mx ' : '') + 'pk-fm pk-xf' + (out ? ' pk-rec' : '') + '" href="' + esc((C.contactUrl || M.contactUrl) || '#') + '" target="_blank" rel="noopener">' + (out ? tag : '') + '<b>Individual Guidance</b><small>' +
          (mix ? '95 kg and over, or outside the guide: we advise you personally. Opens our contact page.' : 'Outside these three levels: we advise you personally. Opens our contact page.') + '</small></a>';
        return '<div class="pk-row pk-n' + (B.length + 1) + '">' + cards + '</div><p class="pk-now">' + (S.firmness ? 'Your ' + (mix ? 'firmness mix' : 'firmness') + ': <b>' + esc(valueText('firmness')) + '</b>.' : (mix ? 'The mix follows your body weight. No mix chosen yet.' : 'Firmness follows your body weight. No firmness chosen yet.')) +
          ' The same choice as the shop\'s FIRMNESS selector.</p>';
      }
      if (r === 'cover') {
        if (!D.covers.filter(Boolean).length) return '';
        var c = S.cover;
        return '<div class="pk-row pk-n4">' + D.covers.filter(Boolean).map(function (x) { var on = !!c && c.i === x.i, tx = C.coverTex && C.coverTex[x.i];
          return stdBtn('cover', String(x.i), on, 'pk-cv', '<span class="pk-tex"' + (tx ? ' style="background-image:url(' + esc(tx) + ')"' : '') + ' role="img" aria-label="' + esc(x.name) + '"></span><b>' + esc(x.button || x.name) + '</b><span>' + esc(x.desc) + '</span>' + (x.mod != null ? '<small>' + delta(x.mod).replace(/<[^>]+>/g, '') + '</small>' : '')); }).join('') + '</div>' +
          (c && M.firmness.rule !== 'botanic-original' ? '<div class="pk-info"><b>' + esc(c.name) + '</b> · ' + esc(c.desc) + '</div>' : '<p class="pk-now">' + (c ? 'Your cover: <b>' + esc(c.name) + '</b>, ' + esc(c.desc) + '.' : 'Tap a fabric to choose it.') + ' The same choice as the shop\'s COVERS selector.</p>');
      }
      if (r === 'finish') {
        if (!D.finishes.filter(Boolean).length) return '';
        var TXT = ['The latex mattress and the latex topper each in its own cover: lift and turn them one by one.', 'Both parts together inside one shared cover: one tidy piece on the bed.'];
        return '<div class="pk-row pk-n2">' + D.finishes.filter(Boolean).map(function (f) { var on = !!S.finish && S.finish.i === f.i;
          return stdBtn('finish', String(f.i), on, 'pk-fn', '<b>' + esc(f.name) + '</b><span class="pk-tag' + (f.i === 0 ? ' rec' : '') + '">' + (f.i === 0 ? 'Recommended construction' : 'Alternative preference') + '</span><small>' + esc(TXT[f.i] || '') + (f.mod ? ' ' + delta(f.mod).replace(/<[^>]+>/g, '') : '') + '</small>'); }).join('') + '</div>' +
          '<p class="pk-now">' + (S.finish ? 'Your cover finish: <b>' + esc(S.finish.name) + '</b>.' : 'No cover finish chosen yet.') + ' The same choice as the shop\'s Cover Finish selector.</p>';
      }
      return '';
    }
    function stdArt() { return ''; }
    /* the firmness calculator of the Botanic Standard View (same markup), on the same body as the television's guide (S.kg, S.cm) */
    var STD_SC = { root: null }, STD_K_LB = 2.2046226218, STD_C_IN = 2.54;
    function stdLim() { return (window.DDFirmnessCore && DDFirmnessCore.limits) || { weight: [30, 250], height: [120, 230] }; }
    function stdStLb(kg) { var lb = Math.round(kg * STD_K_LB), st = Math.floor(lb / 14); return [st, lb - st * 14]; }
    function stdWImp(kg) { var x = stdStLb(kg); return x[0] + ' st ' + x[1] + ' lb'; }
    function stdHImp(cm) { var i = Math.round(cm / STD_C_IN), ft = Math.floor(i / 12); return ft + ' ft ' + (i - ft * 12) + ' in'; }
    function stdInTxt(cm) { return String(Math.round(cm / STD_C_IN * 10) / 10); }
    function stdRec() { return suggestion(); }
    function stdQ(id) { return STD_SC.root ? STD_SC.root.querySelector('#' + id) : null; }
    var STD_WMAX = 180;
    function stdNeedH() { return M.firmness.rule === 'botanic-original'; }
    function stdGuide() {
      var kg = num(S.kg), cm = num(S.cm);
      if (kg == null || (stdNeedH() && cm == null)) return stdNeedH() ? 'Set your weight and height for guidance, or choose directly below. Body proportions refine the result near a boundary.' : 'Set your weight for guidance, or choose directly below.';
      var sm = suggestion(); if (!sm) return '';
      if (sm.outside) return 'Your body is outside this guide: we recommend <b>Individual Guidance</b>' + ((C.contactUrl || M.contactUrl) ? ' (<a href="' + esc((C.contactUrl || M.contactUrl)) + '" target="_blank" rel="noopener">contact us</a>)' : '') + '.';
      var b = M.firmness.bands[sm.i]; return 'Guidance for your body: <b>' + esc(b.title || b.name) + '</b>' + (b.show && b.title ? ' (' + esc(b.show) + ')' : '') + '.';
    }
    function stdScHtml() {
      var L = stdLim(), w = num(S.kg), h = num(S.cm); w = w == null ? null : Math.round(w); h = h == null ? null : Math.round(h);
      var fld = function (id, lab, attrs, val) { return '<label>' + lab + '<input id="' + id + '" type="number" ' + attrs + ' placeholder="' + lab + '" value="' + val + '"></label>'; };
      var out = '<div class="sc"><p class="sc-k">Firmness calculator</p><div class="sc-g">' +
        '<div class="sc-s"><div class="sc-r"><label for="scw">Body weight</label><span class="sc-v"><b id="scwv">' + (w == null ? '–' : w + ' kg') + '</b><i id="scwi">' + (w == null ? '' : stdWImp(w)) + '</i></span></div>' +
        '<input id="scw" type="range" min="' + L.weight[0] + '" max="' + STD_WMAX + '" value="' + (w == null ? 70 : Math.min(w, STD_WMAX)) + '"><div class="sc-n"><span>' + L.weight[0] + ' kg · ' + stdWImp(L.weight[0]) + '</span><span>' + STD_WMAX + ' kg · ' + stdWImp(STD_WMAX) + '</span></div>' +
        '<div class="sc-t" role="group" aria-label="Type your weight">' + fld('sckg', 'kg', 'inputmode="decimal" min="' + L.weight[0] + '" max="' + STD_WMAX + '" step="1"', w == null ? '' : w) + '<span class="sc-e">=</span>' + fld('scst', 'st', 'inputmode="numeric" min="0" max="29" step="1"', w == null ? '' : stdStLb(w)[0]) + fld('sclb', 'lb', 'inputmode="decimal" min="0" max="13" step="1"', w == null ? '' : stdStLb(w)[1]) + '</div></div>';
      if (stdNeedH()) out += '<div class="sc-s"><div class="sc-r"><label for="sch">Height</label><span class="sc-v"><b id="schv">' + (h == null ? '–' : h + ' cm') + '</b><i id="schi">' + (h == null ? '' : stdHImp(h)) + '</i></span></div>' +
        '<input id="sch" type="range" min="' + L.height[0] + '" max="' + L.height[1] + '" value="' + (h == null ? 170 : h) + '"><div class="sc-n"><span>' + L.height[0] + ' cm · ' + stdHImp(L.height[0]) + '</span><span>' + L.height[1] + ' cm · ' + stdHImp(L.height[1]) + '</span></div>' +
        '<div class="sc-t" role="group" aria-label="Type your height">' + fld('sccm', 'cm', 'inputmode="decimal" min="' + L.height[0] + '" max="' + L.height[1] + '" step="1"', h == null ? '' : h) + '<span class="sc-e">=</span>' + fld('scin', 'in', 'inputmode="decimal" min="' + Math.round(L.height[0] / STD_C_IN) + '" max="' + Math.round(L.height[1] / STD_C_IN) + '" step="0.5"', h == null ? '' : stdInTxt(h)) + '</div></div>';
      return out + '</div><p class="sc-guide" id="scg" aria-live="polite">' + stdGuide() + '</p></div>';
    }
    function stdTyped(id) {
      var L = stdLim(), v, n = function (x) { var e = stdQ(x), t = e ? parseFloat(String(e.value).replace(',', '.')) : NaN; return isNaN(t) ? null : t; };
      if (id === 'sckg') v = n('sckg'); else if (id === 'scst' || id === 'sclb') v = n('scst') == null && n('sclb') == null ? null : ((n('scst') || 0) * 14 + (n('sclb') || 0)) / STD_K_LB;
      else if (id === 'sccm') v = n('sccm'); else v = n('scin') == null ? null : n('scin') * STD_C_IN;
      if (v == null) return null; v = Math.round(v);
      var w = id === 'sckg' || id === 'scst' || id === 'sclb', lo = w ? L.weight[0] : L.height[0], hi = w ? STD_WMAX : L.height[1];
      return v < lo || v > hi ? null : v;
    }
    function stdFill(e) { if (!e || e.type !== 'range') return; var mn = +e.min, mx = +e.max, v = +e.value; e.style.setProperty('--fill', (mx > mn ? Math.max(0, Math.min(100, (v - mn) / (mx - mn) * 100)) : 0).toFixed(1) + '%'); }
    function stdScSync(skip) {
      if (!STD_SC.root || !stdQ('scw')) return;
      var w = num(S.kg), h = num(S.cm), pair = (skip === 'scst' || skip === 'sclb') ? ['scst', 'sclb'] : [skip];
      var set = function (id, v) { var e = stdQ(id); if (e && pair.indexOf(id) < 0 && document.activeElement !== e) e.value = v; };
      w = w == null ? null : Math.round(w); h = h == null ? null : Math.round(h);
      stdQ('scwv').textContent = w == null ? '–' : w + ' kg'; stdQ('scwi').textContent = w == null ? '' : stdWImp(w);
      if (w != null) { set('scw', Math.min(w, STD_WMAX)); set('sckg', w); var x = stdStLb(w); set('scst', x[0]); set('sclb', x[1]); }
      if (stdQ('sch')) { stdQ('schv').textContent = h == null ? '–' : h + ' cm'; stdQ('schi').textContent = h == null ? '' : stdHImp(h); if (h != null) { set('sch', h); set('sccm', h); set('scin', stdInTxt(h)); } }
      stdFill(stdQ('scw')); stdFill(stdQ('sch'));
    }
    function stdScResult() {   /* the guidance line, and "For you" on the card that suits the body (the same way as Botanic) */
      var g = stdQ('scg'); if (g) g.innerHTML = stdGuide();
      var sec = STD_SC.root && STD_SC.root.closest ? STD_SC.root.closest('.dd-t') : null; if (!sec) return;
      var sm = suggestion(), cs = sec.querySelectorAll('.pk-fm'), B = M.firmness.bands;
      for (var i = 0; i < cs.length; i++) { var c = cs[i], is = !!sm && (sm.outside ? c.classList.contains('pk-xf') : (c.getAttribute('data-k') === fkey(B[sm.i]))), tg = c.querySelector('.pk-for');
        c.classList.toggle('pk-rec', is); if (is && !tg) c.insertAdjacentHTML('afterbegin', '<span class="pk-for">For you</span>'); if (!is && tg) tg.parentNode.removeChild(tg); }
    }
    function stdScWire(el) {
      STD_SC.root = el;
      el.addEventListener('input', function (e) {
        var id = e.target && e.target.id; if (!/^(scw|sch|sckg|scst|sclb|sccm|scin)$/.test(id)) return;
        if (id === 'scw') S.kg = String(e.target.value); else if (id === 'sch') S.cm = String(e.target.value);
        else { var tv = stdTyped(id); if (tv == null) return; if (id === 'sckg' || id === 'scst' || id === 'sclb') S.kg = String(tv); else S.cm = String(tv); }
        keep(); stdScSync(id); stdScResult();
      });
      el.addEventListener('change', function (e) { var id = e.target && e.target.id; if (/^(sckg|scst|sclb|sccm|scin)$/.test(id)) stdScSync(stdTyped(id) == null ? '' : id); });
      stdFill(stdQ('scw')); stdFill(stdQ('sch'));
    }
    function stdCalc(mode, el) {
      if (mode === 'html') return stdScHtml();
      if (mode === 'wire') { stdScWire(el); return ''; }
      if (mode === 'sync') { stdScSync(''); stdScResult(); }
      return '';
    }
    /* the Classic View button: the host's own switch (the product page, as on Botanic), not a page inside the television */
    function toClassic() { if (H.classic) { try { H.classic(); } catch (e) { /* the page stays as it is */ } return true; } return false; }
