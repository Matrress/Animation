    /* ---------- Partners: two people, two mattresses. Each person is considered alone; their weights are never added together. ----------
       S.p = the two people (figure, weight, height), S.g = the firmness each one lies on (0 Medium, 1 Firm, 2 Extra Firm), S.sw = the sides exchanged
       on the screen (the shop records the pair, not the sides), S.hold = the two people do not make a pair the shop offers: the step is open again. */
    var PN = ['Partner A', 'Partner B'], GN = M.firmness.grades;
    function recOf(i) {
      var kg = num(S.p[i].kg), x = M.firmness.max; if (kg == null) return null; kg = Math.round(kg);
      if (kg < 30 || kg > 250) return { out: 1 };
      if (kg <= x[0]) return { low: 1 };
      return { i: kg <= x[1] ? 0 : kg <= x[2] ? 1 : 2, edge: Math.abs(kg - x[1] - .5) <= 3 ? [0, 1] : Math.abs(kg - x[2] - .5) <= 3 ? [1, 2] : null };
    }
    function pairKey(a0, b0) { var B = M.firmness.bands, lo = Math.min(a0, b0), hi = Math.max(a0, b0); for (var i = 0; i < B.length; i++) if (B[i].g[0] === lo && B[i].g[1] === hi) return B[i].key; return null; }
    function assign(g) {   /* a pair chosen as a whole: the firmer mattress goes under the heavier person; without weights, as written */
      var k0 = num(S.p[0].kg), k1 = num(S.p[1].kg), r0 = recOf(0), r1 = recOf(1);
      if (k0 != null && k1 != null) return k0 <= k1 ? [g[0], g[1]] : [g[1], g[0]];
      if (r0 && r0.i === g[1]) return [g[1], g[0]];
      if (r1 && r1.i === g[0]) return [g[1], g[0]];
      return [g[0], g[1]];
    }
    function syncPair() {   /* the pair can also be changed in the shop's own list */
      if (S.firmness === S.fs) return;
      S.fs = S.firmness; var bd = bandOf(S.firmness); if (!bd) return;
      S.hold = ''; if (S.g[0] == null || S.g[1] == null || pairKey(S.g[0], S.g[1]) !== bd.key) S.g = assign(bd.g);
    }
    function pickGrade(i, k) {
      if (S.g[i] === k && !S.hold) return;
      S.g[i] = k; S.auto = false; var o = S.g[1 - i];
      if (o == null) { toast(PN[i] + ': ' + GN[k].title + '. Now choose for ' + PN[1 - i] + '.'); draw(); return; }
      if (o === k) { S.hold = 'same'; draw(); return; }
      S.hold = ''; var key = pairKey(o, k);
      if (S.firmness === key) draw(); else { S.fs = key; choose('firmness', key, { stay: true }); }
    }
    /* 0.9 s after typing: the recommended pair becomes the selection when it costs nothing extra (the owner's rule for Extra Firm on Ambient: recommended,
       never chosen for the customer); an earlier automatic choice that no longer fits is opened again */
    function evalPeople() {
      if (S.at.k !== 'step' || S.at.role !== 'firmness') return;
      var r0 = recOf(0), r1 = recOf(1); if (!r0 || !r1) return;
      var key = r0.i != null && r1.i != null && r0.i !== r1.i ? pairKey(r0.i, r1.i) : null;
      if (key && (S.firmness === key || D.firmMod[key] === 0)) {
        S.g = [r0.i, r1.i]; S.hold = '';
        if (S.firmness === key) draw(); else { S.auto = true; S.fs = key; choose('firmness', key, { stay: true, toast: 'Firmness: ' + key + ', recommended for your two weights. The shop\'s option is set.' }); }
      } else { if (S.auto) S.hold = key ? 'rec' : 'same'; draw(); }
    }
    function duoPeople() { return (S.sw ? [1, 0] : [0, 1]).map(function (i) { var r = recOf(i), p = S.p[i], k = num(p.kg), c = num(p.cm); return { f: p.f, kg: k && k >= 30 && k <= 250 ? k : 0, cm: c && c >= 120 && c <= 230 ? c : 0, g: S.g[i] != null ? S.g[i] : r && r.i != null ? r.i : null, n: PN[i], word: 'To choose' }; }); }
    function duoNow(o) { var P = duoPeople(), an = S.__an || ''; S.__an = ''; return duo(Object.assign({ mode: 'bed', W: S.size ? S.size.dims[0] : 160, L: S.size ? S.size.dims[1] : 200, core: S.depth && M.depths[S.depth.cm] ? M.depths[S.depth.cm].core : 16, a: P[0], b: P[1], anim: an, label: 'Your bed from above and from its foot end. ' + P.map(function (p) { return p.n + ': ' + (p.g == null ? 'firmness still to choose' : GN[p.g].title); }).join('. ') }, o || {}), esc); }
    function miniBody(f) { var s = SIL[f]; return '<svg class="mb" viewBox="' + (-s.w / 2 - 20) + ' 0 ' + (s.w + 40) + ' 1000" aria-hidden="true"><path d="' + s.d + '" fill="currentColor" fill-rule="evenodd"/></svg>'; }
    function person(i, side) {
      var p = S.p[i], r = recOf(i), st = S.u === 'st';
      var h = '<section class="ps" aria-label="' + PN[i] + '"><div class="psh"><h2>' + PN[i] + '</h2><span>' + side + '</span></div><div class="pfg" role="group" aria-label="Figure for ' + PN[i] + '">' + [['w', 'Her'], ['m', 'Him']].map(function (x) { return btn('pfb' + (p.f === x[0] ? ' on' : ''), 'data-figr="' + i + ':' + x[0] + '" aria-pressed="' + (p.f === x[0]) + '"', miniBody(x[0]) + '<span>' + x[1] + '</span>'); }).join('') + '</div>';
      function inp(id, lab, val, unit, max) { return '<label class="pin"><span>' + lab + '</span><i><input type="text" inputmode="decimal" autocomplete="off" maxlength="' + max + '" id="' + id + i + '" value="' + esc(val) + '" aria-label="' + PN[i] + ', ' + lab + ' in ' + unit + '"><em>' + unit + '</em></i></label>'; }
      h += '<div class="pis' + (st ? ' st' : '') + '">' + (st ? inp('s', 'Weight', p.st || '', 'st', 2) + inp('l', 'and', p.lb || '', 'lb', 2) : inp('w', 'Weight', p.kg, 'kg', 5)) + inp('h', 'Height', p.cm, 'cm', 3) + '</div>';
      h += '<div class="pgs" role="group" aria-label="Firmness for ' + PN[i] + '">' + GN.map(function (g, k) { var on = S.g[i] === k, rc = r && r.i === k;
        return btn('pg' + (on ? ' on' : '') + (rc ? ' rc' : ''), 'data-grade="' + i + ':' + k + '" aria-pressed="' + on + '"', '<i class="gsw g' + k + '"></i><b>' + g.title + '</b><span>' + (rc ? (on ? 'Fits your weight' : 'For your weight') : (st ? g.st : g.range)) + '</span>'); }).join('') + '</div>';
      return h + '</section>';
    }
    function pairLine() {
      var r0 = recOf(0), r1 = recOf(1), R = [r0, r1], bad = R.map(function (r, i) { return r && r.out ? 'The weight of ' + PN[i] + ' is outside our guide.' : r && r.low ? PN[i] + ' is under 49 kg, and the pairs we offer begin at Medium.' : ''; }).filter(Boolean);
      if (S.hold === 'same' && S.g[0] != null && S.g[0] === S.g[1]) return { h: 'You have both chosen ' + GN[S.g[0]].title, t: 'This bed comes in mixed pairs only. A single mattress may suit you better.', ask: 1 };
      if (bad.length) return { h: 'Let us help you with this one', t: bad.join(' ') + ' Tell us both weights and heights and we will advise you.', ask: 1 };
      if (r0 && r1) {
        if (r0.i === r1.i) return { h: 'You both match ' + GN[r0.i].title, t: 'This bed comes in mixed pairs only. A single mattress may suit you better.' + (R[0].edge || R[1].edge ? ' One of you is near a boundary, so do ask us.' : ''), ask: 1 };
        var key = pairKey(r0.i, r1.i), ed = R.map(function (r, i) { return r.edge ? PN[i] : ''; }).filter(Boolean);
        return { h: 'We recommend ' + key, t: (S.firmness === key && !S.hold ? 'It is selected. ' : 'Tap the pair below to choose it. ') + (ed.length ? ed.join(' and ') + (ed.length > 1 ? ' are' : ' is') + ' close to a boundary: ask us if you are unsure.' : 'You can change either side.'), rec: key };
      }
      if (r0 || r1) return { h: 'And ' + PN[r0 ? 1 : 0] + '?', t: 'Enter the other weight, or tap a firmness on that side.' };
      if (S.firmness && !S.hold) return { h: S.firmness, t: 'You can change either side, or enter your weights to check it.' };
      return { h: 'Tell us about each of you', t: 'Enter each weight on its own, or tap a firmness on each side.' };
    }
    function pairScreen() {
      var o = S.sw ? [1, 0] : [0, 1], L = pairLine(), P = C.stepPages.pair;
      var h = '<div class="pp">' + person(o[0], 'Left side') + '<div class="pbd"><div class="pbt">' + btn('psw', 'data-swap', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h11m-3.5-3.5L18 7l-3.5 3.5M17 17H6m3.5 3.5L6 17l3.5-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Swap Sides') +
        '<div class="punit" role="group" aria-label="Units">' + ['kg', 'st'].map(function (x) { return btn('pu' + (S.u === x ? ' on' : ''), 'data-unit="' + x + '" aria-pressed="' + (S.u === x) + '"', x); }).join('') + '</div></div>' + duoNow({ words: 1 }) + '</div>' + person(o[1], 'Right side') + '</div>';
      h += '<div class="pm"><div aria-live="polite"><h2>' + esc(L.h) + '</h2><p>' + esc(L.t) + '</p></div><div class="pmb">' + (L.ask ? btn('fb dk', a({ k: 'contact' }), 'Contact Us') + btn('fb', a({ k: 'fit' }), 'Is It for Me?') : btn('fb', a(P.how.to), esc(P.how.text))) + '</div></div>';
      h += '<div class="p3" role="group" aria-label="The three pairs">' + M.firmness.bands.map(function (b1) { if (!(b1.key in D.firmMod)) return ''; var on = S.firmness === b1.key && !S.hold, rc = L.rec === b1.key;
        return btn('lv p1c' + (on ? ' on' : '') + (rc ? ' rc' : ''), 'data-pick="firmness" data-v="' + esc(b1.key) + '" aria-pressed="' + on + '"', '<i class="g2"><s class="g' + b1.g[0] + '"></s><s class="g' + b1.g[1] + '"></s></i><span><b>' + esc(b1.title) + '</b><small>' + (rc ? 'Recommended ' + (D.firmMod[b1.key] ? delta(D.firmMod[b1.key]) : '') : delta(D.firmMod[b1.key])) + '</small></span>' + (on ? IC.ok : '')); }).join('') + '</div>';
      return h;
    }
    function redrawStep(id) {   /* the field keeps the finger */
      var f = id && $('#' + id), pos = f ? f.selectionStart : null; $('#mn').innerHTML = stepScreen(); fit();
      var n = id && $('#' + id); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(pos, pos); } catch (er) { /* older browser */ } }
    }
    function pairInput(t) {
      var i = +t.id.charAt(1), k = t.id.charAt(0), p = S.p[i], id = t.id;
      if (k === 'h') p.cm = t.value; else if (k === 'w') { p.kg = t.value; p.st = p.lb = ''; }
      else { p[k === 's' ? 'st' : 'lb'] = t.value; var s0 = num(p.st); p.kg = s0 == null ? '' : ((s0 * 14 + (num(p.lb) || 0)) * .45359237).toFixed(1); }
      keep(); clearTimeout(pairInput.t); if (k !== 'h') clearTimeout(pairInput.e);
      pairInput.t = setTimeout(function () { if (S.at.k === 'step' && S.at.role === 'firmness') redrawStep(id); }, 350);
      if (k !== 'h') pairInput.e = setTimeout(function () {
        if (S.at.k !== 'step' || S.at.role !== 'firmness') return;
        var f = R.activeElement && R.activeElement.id, el = f && $('#' + f), pos = el ? el.selectionStart : null; evalPeople();
        var n = f && $('#' + f); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(pos, pos); } catch (er) { /* older browser */ } } }, 900);
    }
    function pairClick(el) {
      var v = el.getAttribute('data-grade'), q; if (v) { q = v.split(':'); pickGrade(+q[0], +q[1]); return '[data-grade="' + v + '"]'; }
      if ((v = el.getAttribute('data-figr'))) { q = v.split(':'); S.p[+q[0]].f = q[1]; keep(); draw(); return '[data-figr="' + v + '"]'; }
      if ((v = el.getAttribute('data-unit'))) {
        if (v === 'st') S.p.forEach(function (p) { var kg = num(p.kg); if (kg == null || p.st) return; var lb = Math.round(kg / .45359237); p.st = String(Math.floor(lb / 14)); p.lb = String(lb % 14); });
        S.u = v; keep(); draw(); return '[data-unit="' + v + '"]'; }
      if (el.hasAttribute('data-swap')) { S.sw = !S.sw; S.__an = 'sw'; keep(); draw(); return '[data-swap]'; }
      return '';
    }
    /* the other steps: the drawing follows the choice */
    function sizeScreen() {
      var h = '<div class="szw"><div class="szl"><h2 class="s2 szh">Width × Length in cm<span>' + (D.sizes.length ? D.sizes.length + ' Sizes' : '') + '</span></h2>' + how('<b>Tap a size to select it.</b>') + '<div class="sz">';
      D.sizes.forEach(function (z) { var on = S.size && S.size.dims.join('x') === z.dims.join('x'), t = '<span>' + esc(z.name || 'Size') + '</span><b>' + z.dims[0] + ' × ' + z.dims[1] + '</b><small>' + (z.ask ? 'Price on request' : '2 × ' + z.dims[0] / 2 + ' cm') + '</small>';
        h += z.ask ? '<a class="zt cu" href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener"><i class="rd"></i>' + t + '</a>' : btn('zt' + (on ? ' on' : ''), 'data-pick="size" data-v="' + z.dims.join('x') + '" aria-pressed="' + on + '"', '<i class="rd">' + (on ? IC.ok : '') + '</i>' + t); });
      h += '<a class="zt cu" href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener"><i class="rd"></i><span>Contact Us</span><b>More Sizes</b><small>Made on request</small></a></div>' + (D.sizes.length ? '' : '<p class="note">The sizes appear as soon as the shop has loaded its options.</p>') + '</div>';
      var d = S.size && S.size.dims;
      return h + '<div class="szf">' + duoNow({ mode: 'plan', width: d ? 1 : 0 }) + '<p>' + (d ? '<b>Two mattresses</b> of ' + d[0] / 2 + ' × ' + d[1] + ' cm. <b>One topper</b> of ' + d[0] + ' × ' + d[1] + ' cm.' : 'Each of you has half the width and the full length.') + '</p></div></div>';
    }
    function drawnCard(role, key, on, o, name, text, mod, tag) { return btn('lv dpc' + (on ? ' on' : ''), 'data-pick="' + role + '" data-v="' + key + '" aria-pressed="' + on + '"', '<span class="dpa">' + duoNow(Object.assign({ mode: 'section', body: 0, W: 160, L: 200 }, o)) + '</span><span class="dph"><b>' + esc(name) + '</b><i class="rd">' + (on ? IC.ok : '') + '</i></span>' + (tag ? '<span class="dpk">' + esc(tag) + '</span>' : '') + '<span class="dpn">' + esc(text) + '</span><span class="dpp">' + delta(mod) + '</span>'); }
    function under(P) { return '<div class="dn"><h2>' + esc(P.head) + '</h2>' + btn('fb', a(P.compare.to), esc(P.compare.text)) + '<p>' + rich(P.text) + '</p></div>'; }
    function depthScreen() { return '<div class="dpg n2">' + D.depths.map(function (d) { var w = M.depths[d.cm] || {}; return drawnCard('depth', d.cm, !!S.depth && S.depth.cm === d.cm, { core: w.core, dims: 1, label: w.line }, d.cm + ' cm', w.note || '', d.mod, w.line); }).join('') + '</div>' + under(C.stepPages.depth); }
    function finishScreen() { return '<div class="dpg n3">' + D.finishes.map(function (f) { var w = M.finishes[f.i]; return drawnCard('finish', f.i, !!S.finish && S.finish.i === f.i, { finish: f.i, lift: f.i === 2 ? 0 : 12, label: w.name }, w.short, w.line, f.mod, w.rec ? 'Recommended' : ''); }).join('') + '</div>' + under(C.stepPages.finish); }

