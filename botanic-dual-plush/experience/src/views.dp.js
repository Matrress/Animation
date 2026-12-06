  /* ===== BOTANIC DUAL PLUSH, Revision 01: the model's own views (inserted into the inherited engine by build.mjs) ===== */
  function coverStage() { return (!S.cover || S.edit.cover) ? 1 : (!S.finish || S.edit.finish) ? 2 : 3; }   // Covers: 1 fabric, 2 Cover Finish, 3 both confirmed
  function stQ(st) { if (st.id === 'cover' && coverStage() === 2) return ['One cover or two?', 'Step 2 of 2 · Cover Finish. Separate Covers is recommended; both keep the two firmnesses.']; if (st.id === 'cover' && coverStage() === 1) return [st.q, 'Step 1 of 2 · Fabric. ' + st.sub]; return [st.q, st.sub]; }
  /* the personalised system: the support mattress, the comfort topper, their firmnesses, the depth in proportion, the covers.
     o = { depth: {cm, mat, top} | null, mix: {mattress, topper} | null, fabric: name | null, finish: 0|1|null, w, lab: true|false, id } */
  /* Revision 02, task 04: THE ENGINEERING VISUAL. The perspective of the original vector "Dual Plush icon .svg" (its top face L-B-R-F,
     its rounded corners, the shorter far sides) drawn parametrically: the true depths (18 + 5, 20 + 8), the firmness of each
     component, Separate Covers or One Shared Cover, labels and dimension lines; every view that shows the system uses it.
     o = { depth, mix, fabric, finish, lab, dim, theme:'dark', hi:'top'|'mat', load:'sit'|'lie', zones, layers:[{cm,f,role,ghost}], w, id } */
  var ISO = { L: [0, 43.8], B: [310.2, 0], R: [600, 34.5], F: [316.8, 116.4], fL: .65, fR: .53, fB: .5, k: 4.4 };
  /* Revision 03: THE PENCIL DRAWING. The owner: no light and shadow, a classic engineering drawing in a 0.5 mm pencil, thin lines,
     on parchment. Every face is paper; the firmness of a component is read in its pore pattern (softer = larger, sparser pores),
     never in a shade. Leaders end in a dot on the part they name. */
  var PEN = { ink: '#2C2A1E', line: '#3B3727', paper: '#FBF8EC', mute: '#5E5A44', acc: '#6E7020', cov: '#7E8027' };
  var PORE = { 'Soft': [3.1, 15], 'Medium': [2.5, 13], 'Firm': [1.9, 11], 'Extra Firm': [1.4, 9] };
  var FTONE = { 'Soft': '#FCFAF0', 'Medium': '#F6F1DC', 'Firm': '#EEE7C8', 'Extra Firm': '#E4DCB4' };
  function porePat(id, f, sc) { var q = PORE[f] || [2.2, 12], g = q[1] * (sc || 1), r = q[0] * (sc || 1); return '<pattern id="' + id + '" width="' + g.toFixed(1) + '" height="' + g.toFixed(1) + '" patternUnits="userSpaceOnUse"><circle cx="' + (g / 2).toFixed(1) + '" cy="' + (g / 2).toFixed(1) + '" r="' + r.toFixed(2) + '" fill="none" stroke="' + PEN.line + '" stroke-width=".8" stroke-opacity=".55"/></pattern>'; }
  function rpath(pts, r) {   // a closed outline with rounded corners (the original's fillets)
    var n = pts.length, d = '';
    for (var i = 0; i < n; i++) { var p0 = pts[(i + n - 1) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
      var l1 = Math.hypot(p0[0] - p1[0], p0[1] - p1[1]) || 1, l2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) || 1, a = Math.min(r / l1, .45), b = Math.min(r / l2, .45);
      var A = [p1[0] + (p0[0] - p1[0]) * a, p1[1] + (p0[1] - p1[1]) * a], Bq = [p1[0] + (p2[0] - p1[0]) * b, p1[1] + (p2[1] - p1[1]) * b];
      d += (i ? 'L' : 'M') + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + 'Q' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' ' + Bq[0].toFixed(1) + ' ' + Bq[1].toFixed(1); }
    return d + 'Z';
  }
  function lerp(a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; }
  function pt(p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
  /* o = { depth, mix, fabric, finish, lab, dim, hi:'top'|'mat', load:'sit'|'lie', zones, cut, explode, layers:[{cm,f,role,note,ghost}], fs, id } */
  function isoSvg(o) {
    var dp = o.depth || null, comp = dp ? D.dpDepths.filter(function (x) { return x.cm === +dp.cm; })[0] : null, mx = o.mix || null, id = 'iso' + (o.id || '0');
    var ink = PEN.ink, mute = PEN.mute, line = PEN.line, acc = PEN.acc, cov = PEN.cov;
    var lay = o.layers || [{ cm: comp ? comp.mat : 20, f: mx ? mx.mattress : null, role: 'Support Mattress' }, { cm: comp ? comp.top : 8, f: mx ? mx.topper : null, role: 'Comfort Topper' }];
    var k = o.ik || ISO.k, one = o.finish === 1, cv = o.finish != null, gap = o.explode || (cv && one ? 0 : cv ? 2 : 1.4), showDim = o.dim !== false && o.lab !== false && (!!comp || !!o.layers);
    var ox = showDim ? 58 : 10, oy = (o.load ? 58 : 14);
    var tot = lay.reduce(function (a, l) { return a + l.cm; }, 0) + gap * (lay.length - 1);
    var P = function (c, dy, f) { return [ISO[c][0] + ox, ISO[c][1] + oy + dy * (f == null ? (c === 'L' ? ISO.fL : c === 'R' ? ISO.fR : c === 'B' ? ISO.fB : 1) : f)]; };
    var zip = function (a, b, c) { return '<path d="M' + (a[0] + 14) + ' ' + (a[1] - 3) + 'L' + b[0] + ' ' + (b[1] - 5) + 'L' + (c[0] - 14) + ' ' + (c[1] - 3) + '" fill="none" stroke="' + cov + '" stroke-width="1.3" stroke-dasharray="2 4"/>'; };
    var h = '', defs = '', y = 0, blocks = lay.map(function (l) { return { l: l, y0: 0 }; });
    for (var j = lay.length - 1; j >= 0; j--) { blocks[j].y0 = y; y += lay[j].cm * k + (j ? gap * k : 0); }   // the top layer first, from the top face down
    var base = tot * k;
    var face = function (pts, fill, extra) { return '<path d="' + rpath(pts, 5) + '" fill="' + fill + '" stroke="' + line + '" stroke-width="1.5" stroke-linejoin="round"' + (extra || '') + '/>'; };
    var wave = function (a, b, c2, d2, n, amp) {   // quilting: thin waves across a face (a-b the long edge, c2-d2 the opposite edge)
      var w = ''; for (var r = 1; r <= n; r++) { var u = r / (n + 1), s0 = lerp(a, c2, u), s1 = lerp(b, d2, u), dd = 'M' + pt(s0);
        for (var t = 1; t <= 24; t++) { var q = lerp(s0, s1, t / 24); dd += 'L' + q[0].toFixed(1) + ' ' + (q[1] + Math.sin(t * Math.PI / 2) * amp).toFixed(1); }
        w += '<path d="' + dd + '" fill="none" stroke="' + line + '" stroke-width=".9" stroke-opacity=".6"/>'; } return w; };
    blocks.forEach(function (bl, bi) {
      var l = bl.l, t0 = bl.y0, t1 = bl.y0 + l.cm * k, tone = o.tone ? (FTONE[l.f] || PEN.paper) : PEN.paper, pid = id + 'p' + bi, dash = (!dp && !o.layers && !o.concept) || l.ghost ? ' stroke-dasharray="7 5"' : '';
      defs += porePat(pid, l.f, 1.15);
      var Lt = P('L', t0), Bt = P('B', t0), Rt = P('R', t0), Ft = P('F', t0), Lb = P('L', t1), Rb = P('R', t1), Fb = P('F', t1);
      var g = '<g' + (l.ghost ? ' opacity=".5"' : '') + '>';
      g += face([Lt, Ft, Fb, Lb], tone, dash) + face([Ft, Rt, Rb, Fb], tone, dash);
      var cutU = o.cut ? .46 : 0, top = bi === blocks.length - 1;
      if (o.cut) {   // the cut-away of the photograph: the quilted cover on the left, the bare natural latex core on the right
        var c0 = lerp(Ft, Rt, cutU), c1 = lerp(Fb, Rb, cutU);
        g += '<path d="M' + pt(c0) + 'L' + pt(Rt) + 'L' + pt(Rb) + 'L' + pt(c1) + 'Z" fill="url(#' + pid + ')"/>' + '<path d="M' + pt(c0) + 'L' + pt(c1) + '" stroke="' + line + '" stroke-width="1.3"/>';
        g += '<path d="' + rpath([Lt, Ft, Fb, Lb], 5) + '" fill="url(#' + pid + ')"/>';
        g += wave(Ft, c0, Fb, c1, Math.max(1, Math.round(l.cm / 6)), 2.2);
      } else g += '<path d="' + rpath([Lt, Ft, Fb, Lb], 5) + '" fill="url(#' + pid + ')"/><path d="' + rpath([Ft, Rt, Rb, Fb], 5) + '" fill="url(#' + pid + ')"/>';
      if (o.zones) for (var z = 1; z < 7; z++) { var za = lerp(Ft, Rt, z / 7), zb = lerp(Fb, Rb, z / 7); g += '<path d="M' + pt(za) + 'L' + pt(zb) + '" stroke="' + line + '" stroke-width="1" stroke-dasharray="4 4"/>'; }
      if (top || gap) { g += face([Lt, Bt, Rt, Ft], tone, dash); if (o.cut && top) g += wave(Lt, lerp(Bt, Rt, 0), Ft, Rt, 4, 3).replace(/stroke-opacity=".6"/g, 'stroke-opacity=".45"'); }
      if (o.zones && (top || gap > 3)) for (var zl = 1; zl < 7; zl++) { var z1 = lerp(Ft, Rt, zl / 7), z2 = lerp(Lt, Bt, zl / 7); g += '<path d="M' + pt(z1) + 'L' + pt(z2) + '" stroke="' + line + '" stroke-width=".9" stroke-dasharray="4 5" opacity=".7"/>'; }
      if (o.hi && ((o.hi === 'top' && top) || (o.hi === 'mat' && bi === 0))) g += '<path d="' + rpath([Lt, Bt, Rt, Rb, Fb, Lb], 6) + '" fill="none" stroke="' + acc + '" stroke-width="2.6" stroke-linejoin="round" stroke-dasharray="10 5"/>';
      if (cv && !one) g += '<path d="' + rpath([P('L', t0 - 3), P('B', t0 - 3), P('R', t0 - 3), P('R', t1 + 3), P('F', t1 + 3), P('L', t1 + 3)], 8) + '" fill="none" stroke="' + cov + '" stroke-width="1.8" stroke-linejoin="round"/>' + zip(P('L', t1 - 7), P('F', t1 - 7), P('R', t1 - 7));
      h += g + '</g>'; bl.P = { Lt: Lt, Lb: Lb, Ft: Ft, Fb: Fb, Rt: Rt, Rb: Rb, Bt: Bt };
    });
    if (o.zones) { var mb = blocks[0].P; for (var zn = 0; zn < 7; zn++) { var zq = lerp(mb.Fb, mb.Rb, (zn + .5) / 7); h += '<text x="' + zq[0].toFixed(1) + '" y="' + (zq[1] + 22).toFixed(1) + '" text-anchor="middle" class="ik" font-family="Chillax, sans-serif" font-size="16" font-weight="600" fill="' + ink + '">' + (zn + 1) + '</text>'; } }
    if (cv && one) { var T0 = -.6, T1 = base / k + .6; h += '<path d="' + rpath([P('L', T0 * k), P('B', T0 * k), P('R', T0 * k), P('R', T1 * k), P('F', T1 * k), P('L', T1 * k)], 9) + '" fill="none" stroke="' + cov + '" stroke-width="2" stroke-linejoin="round"/>' + zip(P('L', base - 7), P('F', base - 7), P('R', base - 7)); }
    if (o.load) {   // concentrated (sitting) or distributed (lying) load on the comfort surface: thin arrows, a dashed contact outline
      var tb = blocks[blocks.length - 1].P, A = lerp(tb.Lt, tb.Ft, .5), Bm = lerp(tb.Bt, tb.Rt, .5), c = lerp(A, Bm, .5);
      var us = o.load === 'sit' ? [.44, .5, .56] : [.1, .2, .3, .4, .5, .6, .7, .8, .9], len = o.load === 'sit' ? 52 : 34, ang = Math.atan2(Bm[1] - A[1], Bm[0] - A[0]) * 180 / Math.PI;
      h += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + (o.load === 'sit' ? 40 : 250) + '" ry="' + (o.load === 'sit' ? 16 : 26) + '" transform="rotate(' + ang.toFixed(1) + ' ' + c[0] + ' ' + c[1] + ')" fill="none" stroke="' + acc + '" stroke-width="1.4" stroke-dasharray="6 4"/>';
      us.forEach(function (u) { var q = lerp(A, Bm, u); h += '<path d="M' + q[0] + ' ' + (q[1] - len - 4) + 'V' + (q[1] - 6) + 'M' + (q[0] - 5) + ' ' + (q[1] - 14) + 'L' + q[0] + ' ' + (q[1] - 5) + 'L' + (q[0] + 5) + ' ' + (q[1] - 14) + '" fill="none" stroke="' + line + '" stroke-width="' + (o.load === 'sit' ? 2 : 1.3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; });
    }
    var VW = ox + 600 + 12, lab = o.lab !== false, fs = o.fs || 24;
    var TX = function (x, yy, a, st) { return '<text x="' + x + '" y="' + yy + '" font-family="Chillax, sans-serif" ' + st + '>' + esc(a) + '</text>'; };
    if (lab) {   // leaders: a dot on the part, a thin line, the name and what it does
      VW += o.wide || (o.zones ? 350 : 330); var prev = -1e9;
      blocks.slice().reverse().forEach(function (bl) { var l = bl.l, R0 = bl.P.Rt, R1 = bl.P.Rb, my = (R0[1] + R1[1]) / 2, dx0 = R0[0] - 26, lx = R0[0] + 44, ly = Math.max(my, prev + fs * (l.note2 ? 3.4 : 2.5)); prev = ly;
        h += '<circle cx="' + dx0 + '" cy="' + my + '" r="3.2" fill="' + line + '"/><path d="M' + dx0 + ' ' + my + 'H' + (lx - 24) + 'L' + (lx - 8) + ' ' + (ly - fs * .35) + '" fill="none" stroke="' + line + '" stroke-width="1.2" stroke-linejoin="round"/>';
        h += TX(lx, ly - fs * .15, l.role, 'class="ik" font-size="' + fs + '" font-weight="600" fill="' + ink + '"');
        var sub = l.note != null ? l.note : (l.f ? l.f + (showDim ? ' · ' + l.cm + ' cm' : '') : (showDim ? l.cm + ' cm' : '')) + (o.zones ? ' · 7 zones' : '') + (l.ghost ? ' · not needed' : '');
        if (sub) h += TX(lx, ly + fs * .95, sub, 'class="mt" font-size="' + (fs - 3) + '" fill="' + (l.note != null ? acc : mute) + '"' + (l.note != null ? ' font-weight="600" letter-spacing="1"' : ''));
        if (l.note2) h += TX(lx, ly + fs * 2.0, l.note2, 'class="mt" font-size="' + (fs - 4) + '" fill="' + mute + '"'); });
      if (o.fabric || cv) h += TX(ox + 8, ISO.F[1] + oy + base + 46, (o.fabric ? o.fabric + ' · ' : '') + (cv ? (one ? 'One Shared Cover' : 'Separate Covers') : ''), 'class="mt" font-size="' + (fs - 3) + '" fill="' + mute + '"');
    }
    if (showDim) {   // dimension lines on the left edge, with ticks: each component, then the total
      var dx = 20, topY = blocks[blocks.length - 1].P.Lt[1];
      var pd = -1e9; blocks.slice().reverse().forEach(function (bl) { var a = bl.P.Lt[1], b = bl.P.Lb[1], ty = Math.max((a + b) / 2 + 6, pd + fs - 2); pd = ty; h += '<path d="M' + (ox - 8) + ' ' + a + 'H' + (dx - 6) + 'M' + (ox - 8) + ' ' + b + 'H' + (dx - 6) + 'M' + dx + ' ' + a + 'V' + b + 'M' + (dx - 4) + ' ' + (a + 4) + 'L' + (dx + 4) + ' ' + (a - 4) + 'M' + (dx - 4) + ' ' + (b + 4) + 'L' + (dx + 4) + ' ' + (b - 4) + '" stroke="' + mute + '" stroke-width="1"/>' + TX(dx + 6, ty, String(bl.l.cm), 'class="ik" font-size="' + (fs - 4) + '" font-weight="600" fill="' + ink + '"'); });
      if (!o.layers) h += TX(0, topY - 12, (comp ? comp.cm : tot) + ' cm', 'class="ik" font-size="' + (fs - 2) + '" font-weight="600" fill="' + ink + '"');
    }
    var y0v = Math.min(0, oy - (o.load ? 70 : 0)), H = ISO.F[1] + oy + base + (lab && (o.fabric || cv) ? 60 : 24);
    return '<svg class="sys iso pen" viewBox="0 ' + y0v + ' ' + VW + ' ' + (H - y0v) + '" role="img" aria-label="' + esc(blocks.slice().reverse().map(function (b) { return b.l.role + (b.l.f ? ' ' + b.l.f : '') + (showDim ? ' ' + b.l.cm + ' cm' : ''); }).join(', ') + (cv ? (one ? ', one shared cover' : ', separate covers') : '') + (o.fabric ? ', ' + o.fabric : '')) + '"><defs>' + defs + '</defs>' + h + '</svg>';
  }
  function sysSvg(o) { return o.flat ? flatSvg(o) : isoSvg(o); }
  /* Revision 03, point 8: the CROSS-SECTION. Two rectangles in true proportion, each filled with the pore pattern of its firmness
     and named inside: what the layer is, its firmness, what it does. Used for the firmness mixes and wherever two layers are compared. */
  function flatSvg(o) {
    var dp = o.depth || null, comp = dp ? D.dpDepths.filter(function (x) { return x.cm === +dp.cm; })[0] : null, mx = o.mix || null, id = 'sv' + (o.id || '0');
    var mat = comp ? comp.mat : 20, top = comp ? comp.top : 8, W = o.W || 300, kk = o.kk || 5.2, hm = mat * kk, ht = Math.max(top * kk, 34), gap = o.finish === 1 ? 0 : 5, x0 = 6, yt = 6 + (o.name ? 26 : 0), ym = yt + ht + gap, base = ym + hm;
    var one = o.finish === 1, cv = o.fabric != null && o.finish != null, fs = o.ffs || 15;
    var h = '<svg class="sys flat pen" viewBox="0 0 ' + (W + 12) + ' ' + (base + (cv ? 30 : 10)) + '" role="img" aria-label="' + esc((mx ? mx.mix + ': ' + mx.mattress + ' support mattress with a ' + mx.topper + ' comfort topper' : 'Support mattress with a comfort topper') + (comp ? ', ' + comp.mat + ' + ' + comp.top + ' cm' : '')) + '">';
    h += '<defs>' + porePat(id + 'a', mx ? mx.topper : 'Soft', .8) + porePat(id + 'b', mx ? mx.mattress : 'Firm', .8) + '</defs>';
    if (o.name && mx) h += '<text x="' + (x0 + W / 2) + '" y="20" text-anchor="middle" font-family="Chillax, sans-serif" font-size="' + (fs + 2) + '" font-weight="600" fill="' + PEN.ink + '">' + esc(mx.mix) + '</text>';
    var lay = function (y, hh, f, pat, name, fn) { var tone = FTONE[f] || PEN.paper, cy = y + hh / 2, txt = name + (f ? ' · ' + f : ''), tw = txt.length * fs * .56 + 18;
      return '<rect x="' + x0 + '" y="' + y + '" width="' + W + '" height="' + hh + '" rx="5" fill="' + tone + '" stroke="' + PEN.line + '" stroke-width="1.3"/><rect x="' + x0 + '" y="' + y + '" width="' + W + '" height="' + hh + '" rx="5" fill="url(#' + pat + ')"/>' +
        '<rect x="' + (x0 + W / 2 - tw / 2) + '" y="' + (cy - fs * (fn ? 1.25 : .8)) + '" width="' + tw + '" height="' + (fs * (fn ? 2.5 : 1.6)) + '" rx="4" fill="' + PEN.paper + '" fill-opacity=".92"/>' +
        '<text x="' + (x0 + W / 2) + '" y="' + (cy + (fn ? -fs * .2 : fs * .35)) + '" text-anchor="middle" font-family="Chillax, sans-serif" font-size="' + fs + '" font-weight="600" fill="' + PEN.ink + '">' + esc(txt) + '</text>' +
        (fn ? '<text x="' + (x0 + W / 2) + '" y="' + (cy + fs * .95) + '" text-anchor="middle" font-family="Chillax, sans-serif" font-size="' + (fs - 3) + '" fill="' + PEN.acc + '" font-weight="600" letter-spacing=".8">' + esc(fn) + '</text>' : ''); };
    var showFn = o.fn !== false && hm > 60;
    h += lay(ym, hm, mx ? mx.mattress : null, id + 'b', 'Mattress', showFn ? 'SUPPORT' + (comp ? ' · ' + comp.mat + ' cm' : '') : '') + lay(yt, ht, mx ? mx.topper : null, id + 'a', 'Topper', ht >= 40 && showFn ? 'COMFORT' + (comp ? ' · ' + comp.top + ' cm' : '') : '');
    if (cv) {
      if (!one) h += '<rect x="' + (x0 - 3) + '" y="' + (ym - 2) + '" width="' + (W + 6) + '" height="' + (hm + 4) + '" rx="8" fill="none" stroke="' + PEN.cov + '" stroke-width="1.6"/><rect x="' + (x0 - 3) + '" y="' + (yt - 2) + '" width="' + (W + 6) + '" height="' + (ht + 4) + '" rx="8" fill="none" stroke="' + PEN.cov + '" stroke-width="1.6"/>';
      else h += '<rect x="' + (x0 - 4) + '" y="' + (yt - 4) + '" width="' + (W + 8) + '" height="' + (base - yt + 8) + '" rx="9" fill="none" stroke="' + PEN.cov + '" stroke-width="1.8"/>';
      h += '<text x="' + x0 + '" y="' + (base + 24) + '" font-family="Chillax, sans-serif" font-size="' + (fs - 2) + '" fill="' + PEN.mute + '">' + esc((o.fabric || '') + (one ? ' · One Shared Cover' : ' · Separate Covers')) + '</text>';
    }
    return h + '</svg>';
  }
  function mySys(extra) { var m = S.firmness ? mixOf(S.firmness) : null; return Object.assign({ depth: S.depth, mix: m, fabric: S.cover ? SHORT[S.cover.i] : null, finish: S.finish ? S.finish.i : null }, extra || {}); }
  function sysKey() { return [S.depth && S.depth.cm, S.firmness, S.cover && S.cover.i, S.finish && S.finish.i].join('|'); }
  var FIN_ART = /*FINISH_SVGS*/null;   // the owner's two Cover Finish drawings: index 0 = Separate Covers, 1 = One Shared Cover (vector line art, ink on parchment)
  function finishSvg(i) {
    var a = FIN_ART[i === 1 ? 'one' : 'sep'];
    return '<svg class="fin-art" viewBox="' + a.vb + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (i === 1 ? 'One shared cover wraps the topper and the mattress together' : 'Two separate covers: one for the topper, one for the mattress') + '"><style>.fin-art .ln{fill:none;stroke:#383626;stroke-width:2.4px;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}.fin-art .cm{fill:#E2DDBA}.fin-art .ct{fill:#F4F1DC}.fin-art .co{fill:#EDE9CB}</style>' + a.body + '</svg>';
  }
  function finPair() {   // Revision 06, point 1: the owner's two drawings explain the Cover Finish, in the television and in the standard module
    return '<div class="finpair">' + D.finishes.map(function (f, i) { return '<figure class="fincmp' + (i === 0 ? ' rec' : '') + '"><div class="fsv">' + finishSvg(i) + '</div><figcaption><small>' + esc(f.tag) + '</small><b>' + esc(f.name) + '</b></figcaption></figure>'; }).join('') + '</div>';   // the drawings carry the names; the text below explains them
  }
  function finLead(p) { return S.ch === 'covers' && p.id === 'finish' ? finPair() : ''; }
  function finishPick() {
    var pk = S.pick.finish, fab = S.cover;
    var head = '<div class="fabok">' + CHECK.replace('width="18" height="18"', 'width="14" height="14"') + '<span>Fabric: <b>' + esc(fab.name) + '</b></span><button class="btn s" data-change="cover">Change fabric</button></div>';
    return cosmosWrap('Step 2 of 2 · Cover Finish', head + '<div class="fins">' + D.finishes.map(function (f, i) { var on = pk && pk.i === i;
      return '<button class="fincard' + (i === 0 ? ' rec' : '') + '" data-finish="' + i + '" aria-pressed="' + on + '"' + (on ? ' data-cc="1"' : '') + '>' + (on ? '<span class="chosen">' + CHECK + 'Selected</span>' + CTC : '') + '<span class="fsv">' + finishSvg(i) + '</span><span class="tg">' + esc(f.tag) + '</span><span class="nm">' + esc(f.name) + '</span><span class="ds">' + esc(f.body) + '</span></button>'; }).join('') + '</div><p class="fnote fin">' + esc(D.finishNote) + '</p>');
  }
  function coverView() {   // Covers, two stages in one step: the fabric, then the Cover Finish; done only when both are confirmed
    var st = coverStage();
    if (st === 1) return fabricView().replace('Four fabrics, one choice</span>', 'Step 1 of 2 · Fabric</span>');
    if (st === 2) return finishPick();
    var c0 = S.cover, f0 = S.finish;
    return cosmosWrap('Covers confirmed', '<div class="fdone"><div class="fdl"><span class="fok">' + CHECK + 'Confirmed</span><small>Your covers</small><b>' + esc(c0.name) + '</b><i>' + esc(f0.name) + ' · ' + esc(f0.tag) + '</i><ul class="cbl">' + coverBullets(c0) + '</ul><div class="fdb"><button class="btn s" data-change="cover">Change fabric</button><button class="btn s" data-change="finish">Change Cover Finish</button></div></div><div class="fdr cdr"><span class="cpic" style="background-image:url(' + esc(c0.img) + ')" role="img" aria-label="' + esc(c0.name) + '"></span>' + sysSvg(mySys({ w: 200, k: 3.4, id: 'cd' })) + '</div></div>');
  }
  function depthDP(d, i) { return '<span class="dsv">' + sysSvg({ depth: d, mix: S.firmness ? mixOf(S.firmness) : null, fs: 30, id: 'd' + i }) + '</span>'; }
  function finishView() { return coverView(); }
  function customView() {   // EXPLORE / CUSTOM MADE (v4): the figure is the product of the shop's own purchasable options, validated by the build
    var C = D.custom, n = C.counts, tot = n.reduce(function (a, b) { return a * b; }, 1), T = tot.toLocaleString('en-GB');
    return '<div class="cmade"><div class="cmf" role="img" aria-label="' + C.factors.map(function (f, i) { return n[i] + ' ' + f[0]; }).join(' times ') + ' equals ' + T + ' configurations">' +
      C.factors.map(function (f, i) { return (i ? '<i aria-hidden="true">×</i>' : '') + '<span><b>' + n[i] + '</b><small>' + esc(f[0]) + '</small></span>'; }).join('') + '<i aria-hidden="true">=</i><span class="tot"><b>' + T + '</b><small>Configurations</small></span></div>' +
      '<p class="cml">' + esc(C.lead) + '</p><p class="cmq">' + esc(C.tag2) + '</p><p class="cmno">' + esc(C.note) + '</p><div class="cstart"><button class="btn cgo" data-go="0">Start your configuration <i aria-hidden="true">&rarr;</i></button></div></div>';
  }
  function pillarsView() {   // the two pillars, equal weight: Natural Product and Custom Made
    var P = D.pillars;
    var art = ['<span class="pla"><img src="' + esc(D.bowl) + '" alt="Natural latex milk in a tapping cup, with rubber tree leaves"></span>', '<span class="pla sysp">' + sysSvg({ depth: { cm: 28 }, mix: mixOf('Firm + Medium'), finish: 0, fabric: null, lab: false, dim: false, id: 'pl' }) + '</span>'];
    return '<div class="pil">' + P.map(function (x, i) { return '<div class="plc">' + art[i] + '<span class="plk">' + esc(x.k) + '</span><h3>' + esc(x.t) + '</h3><p>' + esc(x.d) + '</p><button class="btn s" data-goto="' + esc(x.go) + '">' + esc(x.gl) + ' <i aria-hidden="true">&rarr;</i></button></div>'; }).join('<span class="plx" aria-hidden="true">+</span>') + '</div>';
  }
  function qualityView() {   // QUALITY overview: Warranty & Durability, Certificates & Standards, Origin & Manufacturing
    var Q = D.quality, L = (LOGOS(), D.logos || {});
    var logos = [L.oeko, L.hohenstein, L.iso9001, L.siemens, L.eurogarant].filter(Boolean).map(function (u) { return '<img src="' + u + '" alt="">'; }).join('');
    return '<div class="qwrap"><div class="qov">' + Q.overview.map(function (t, i) {
      var body = t.nums ? '<div class="qn">' + t.nums.map(function (n) { return '<span><b>' + esc(n[0]) + '</b><small>' + esc(n[1]) + '</small></span>'; }).join('') + '</div>' : t.logos ? '<div class="ql" aria-label="' + esc(t.line) + '">' + logos + '</div><p>' + esc(t.line) + '</p>' : '<div class="qo">' + LEAFS + '</div><p>' + esc(t.line) + '</p>';
      return '<button class="qt q' + i + '" data-goto="' + esc(t.go) + '"><span class="qk">' + esc(t.k) + '</span>' + body + '<span class="qm">Open <i aria-hidden="true">&rarr;</i></span></button>'; }).join('') + '</div>' + '<div class="qfilm">' + filmHtml('quality') + '</div></div>';   // Revision 03: the durability film beside the three proofs
  }
  function zonesDpView(p) {   // C7: the 7-zone ideology for Dual Plush, without kg calibration
    var Z = D.zonesDp, ws = [12, 16, 14, 16, 14, 16, 12], tone = { 'More adaptive': '#E9E4C6', 'Reinforced': '#B9B27F', 'Firmer': '#8E8550', 'Softer': '#F3F0DC', 'Neutral': '#D3CCA4' }, x = 10, sv = '';
    sv += '<rect x="10" y="22" width="600" height="20" rx="6" fill="#F2EFD9" stroke="#4B4732" stroke-width="1.4"/><text x="16" y="36" font-family="Chillax, sans-serif" font-size="11" font-weight="700" fill="#4B4732">COMFORT TOPPER · spreads the contact evenly</text>';
    Z.zones.forEach(function (z, i) { var w = ws[i] * 600 / 100; sv += '<rect x="' + x + '" y="46" width="' + (w - 3) + '" height="58" rx="5" fill="' + tone[z[1]] + '" stroke="#4B4732" stroke-width="1.2"/><text x="' + (x + w / 2) + '" y="70" text-anchor="middle" font-family="Chillax, sans-serif" font-size="12" font-weight="700" fill="#2C2A1E">' + (i + 1) + '</text><text x="' + (x + w / 2) + '" y="88" text-anchor="middle" font-family="Chillax, sans-serif" font-size="9.5" fill="#2C2A1E">' + esc(z[1]) + '</text><text x="' + (x + w / 2) + '" y="122" text-anchor="middle" font-family="Chillax, sans-serif" font-size="11" font-weight="600" fill="#4B4732">' + esc(z[0]) + '</text>'; x += w; });
    sv += '<path d="M40 14 H580" stroke="#A7A93B" stroke-width="3" stroke-linecap="round"/><path d="M40 14l10-6M40 14l10 6M580 14l-10-6M580 14l-10 6" stroke="#A7A93B" stroke-width="3" stroke-linecap="round"/>';
    return '<div class="zdp"><svg viewBox="0 0 620 130" role="img" aria-label="Seven zones of the support mattress under the comfort topper: shoulders more adaptive, lower back and seat reinforced, pelvis firmer, calves softer">' + sv + '</svg><div class="zdl"><ul>' + Z.lines.map(function (t) { return '<li><i class="zb"></i>' + esc(t) + '</li>'; }).join('') + '</ul><p class="zt">' + esc(Z.topper) + '</p></div></div>';
  }
  /* Revision 03, point 5 (the owner's "law"): an engineering drawing, a photograph that shows the same thing, and text that explains it.
     Text on the left; on the right the film first (where the topic has one), then the drawing and the photograph side by side. */
  function galPic(keys) {   // the gallery photograph of a part (or its topic), by the same rule as the mini-gallery
    var hit = null; keys.forEach(function (k) { if (hit) return; MG.forEach(function (m) { if (!hit && (m.key === k || (m.also && m.also.indexOf(k) >= 0))) hit = m; }); });
    return hit;
  }
  function picHtml(m, cls) { return m ? '<figure class="dpic' + (m.cut ? ' cut' : ' whole') + (cls ? ' ' + cls : '') + '"><img src="' + esc(m.url) + '" alt="' + esc(m.alt) + '" loading="lazy" decoding="async"><figcaption>' + esc(m.label) + '</figcaption></figure>' : ''; }
  function filmHtml(key, cap) {
    var u = D.videos && D.videos[key]; if (!u) return '';
    return '<figure class="dpfilm' + (key === 'discover' && D.videos && D.videos.youtube ? ' hasyt' : '') + '"><video src="' + esc(u) + '" muted loop playsinline autoplay preload="metadata" aria-hidden="true"></video><figcaption><span>' + esc(cap || (FT[key] ? FT[key][0] : 'Film')) + '</span><button class="btn s" type="button" data-playfull="' + esc(key) + '">' + PLAYI + (key === 'discover' ? 'Preview full screen' : 'Full screen') + '</button>' + (key === 'discover' && D.videos && D.videos.youtube ? '<button class="btn s ytbtn" type="button" data-playfull="youtube">' + PLAYI + 'Watch the full film (YouTube)</button>' : '') + '</figcaption></figure>';
  }
  var PLAYI = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>';
  function sheet(svg, cap) { return '<div class="dsheet">' + svg + (cap ? '<p class="dcap">' + cap + '</p>' : '') + '</div>'; }
  function certRow() { var L = (LOGOS(), D.logos || {}); return '<div class="dcert">' + [[L.oeko, 'OEKO-TEX® 100'], [L.hohenstein, 'Hohenstein'], [L.iso9001, 'ISO 9001 / 14001'], [L.siemens, 'Siemens monitoring'], [L.eurogarant, 'Eurogarant']].filter(function (x) { return x[0]; }).map(function (x) { return '<span><img src="' + x[0] + '" alt=""><small>' + esc(x[1]) + '</small></span>'; }).join('') + '</div>'; }
  function zoneMapSvg() { var z = chap('zones'), m = z && z.panels.filter(function (x) { return x.kind === 'zones'; })[0]; return m ? '<div class="zsk dzmap">' + zoneSvg(m.items) + '</div>' : ''; }
  function dpArt(a) {   // the drawing of a part: the customer's own system once chosen, otherwise the concept without a forced depth
    var own = !!(S.depth || S.firmness), base = own ? mySys({}) : { mix: mixOf('Firm + Medium'), concept: true, dim: false }, cap = own ? 'Drawn from your choices so far.' : 'Example: Safe Mix, a Firm mattress under a Medium topper.';
    var one = function (o, c) { return sheet(sysSvg(Object.assign({ fs: 30 }, base, o)), c); };
    if (a === 'sys-top') return one({ hi: 'top', id: 'dt' }, '<b>The upper layer adapts.</b> ' + cap);
    if (a === 'sys-mat') return one({ hi: 'mat', id: 'dm' }, '<b>The lower layer supports.</b> ' + cap);
    if (a === 'sys-sep') return one({ finish: 0, fabric: null, id: 'ds' }, '<b>Separate Covers:</b> each component in its own cover.');
    if (a === 'zones') return one({ zones: true, explode: 9, dim: false, id: 'dz' }, '<b>Two 7-zone cores</b>, one coordinated system.');
    if (a === 'zonemap') return sheet(zoneMapSvg(), '<b>The seven zones</b> of each core, head to feet. Both cores carry them.');
    if (a === 'certs') return '<div class="dsheet dcs">' + certRow() + '<p class="dcap"><b>The same certificates</b> for the topper and the mattress.</p></div>';
    if (a === 'none') return '';
    if (a === 'mixes') return '<div class="dsheet"><div class="wpairs">' + D.mixes.map(function (m) { return '<div class="wp">' + sysSvg({ flat: true, depth: S.depth, mix: m, name: true, W: 190, kk: 3.6, ffs: 17, id: 'dx' + m.i }) + '<small>' + esc(m.range) + '</small></div>'; }).join('') + '</div></div>';
    if (a === 'twothree') return '<div class="dsheet w23"><div><span class="w23k">Two functional layers</span>' + sysSvg({ layers: [{ cm: 20, f: 'Firm', role: 'Support Mattress', note: 'SUPPORT' }, { cm: 8, f: 'Medium', role: 'Comfort Topper', note: 'COMFORT' }], dim: false, fs: 34, id: 'w2' }) + '</div><div class="w23x"><span class="w23k">An unnecessary third</span>' + sysSvg({ layers: [{ cm: 20, f: 'Firm', role: 'Support Mattress', note: 'SUPPORT' }, { cm: 8, f: 'Medium', role: 'Comfort Topper', note: 'COMFORT' }, { cm: 4, f: 'Soft', role: 'Extra layer', note: 'NO FUNCTION', ghost: true }], dim: false, fs: 34, id: 'w3' }) + '</div></div>';
    if (a === 'load') return '<div class="dsheet w23"><div><span class="w23k">Sitting · concentrated load</span>' + sysSvg(Object.assign({}, base, { load: 'sit', lab: false, id: 'ls' })) + '</div><div><span class="w23k">Lying · distributed load</span>' + sysSvg(Object.assign({}, base, { load: 'lie', lab: false, id: 'll' })) + '</div></div>';
    return one({ id: 'dd' }, cap);
  }
  /* Revision 06, points 3 and 4: a topic with a film (or a photograph) opens with that media ON TOP and a short key text beside it, as a preview of the topic;
     the big questions stay below as collapse menus (native details, so the film is never redrawn when one opens), then the drawing. */
  var BRIEF = {
    'comfort/expect': ['A lighter first touch on a firm base.', ['The topper adapts to shoulders and hips', 'The mattress keeps the spine level', 'Two neighbouring firmnesses']],
    'benefits/dual': ['Two neighbouring firmnesses in one system.', ['Only three approved pairs', 'Your body sets the starting point', 'Your preference chooses within the pair']],
    'benefits/twothree': ['Every layer must do a job: two complementary firmnesses bridge the gap.', ['Precision before layer count', 'A third layer would add no function', 'Our design choice, not a rule for every mattress']],
    'support/dual': ['The softness lives in the topper; the support stays in the mattress.', ['The mattress carries the body', 'The topper gives the lighter feel', 'The mattress is always the firmer of the two']],
    'support/load': ['Judge the support lying down, not sitting on the edge.', ['Sitting: a small, concentrated load', 'Lying: the weight spreads along the whole body']],
    'support/dunlop': ['One natural material, two firmnesses, the same elastic response.', ['Both components are natural Dunlop latex', 'The support follows your body weight', 'Guidance for choosing, not a medical promise']],
    'adaptation/dual': ['A light, enveloping first contact on a firm base.', ['The topper follows shoulders, hips and waist', 'The mattress limits how far you sink', 'A character of the feel, not a medical claim']],
    'zones/concept': ['Seven zones, two firmnesses, one coordinated system.', ['Both cores are 7-zone cores', 'The mattress sets the support of each zone', 'The topper refines the contact above it']],
    'ventilation/dual': ['Open-cell natural latex above and below.', ['Air moves through both layers', 'Separate Covers: the topper lifts off for airing', 'One Shared Cover: the whole piece airs together']],
    'hygiene/dual': ['The layer you touch can be aired, and its cover washed, on its own.', ['Zip-off covers, washable at 40°C', 'Separate Covers: each layer cared for on its own', 'A cleaner sleep environment, not a treatment']],
    'quality/dual': ['One standard for both components.', ['The same natural Dunlop latex', 'The same certificates and warranty', '15-year warranty and 50-day trial']],
    'why/concept': ['Support and softness in one system, built on a firm base.', ['A natural Dunlop latex support mattress', 'A separate natural latex comfort topper', 'Two close firmnesses, made for the in-between']],
    'why/between': ['Why choose between two firmnesses when you can combine both?', ['You sit close to the boundary between two levels', 'The neighbouring level is the natural partner', 'Firmer one supports, softer one comforts']],
    'why/combined': ['Two firmnesses. Two functions. One sleep system.', ['A stable base keeps the spine aligned', 'An elastic surface relieves pressure', 'Without the deep sinking and heat of memory foam']],
    'why/confidence': ['Approved combinations give you more room to adapt.', ['Only three approved pairs', 'More room for comfort, support stays firm', 'No random mixing, no guesswork']],
    'why/freedom': ['Your body weight sets the support. Your preference adds the comfort.', ['Your body weight sets the starting point', 'The mattress supports, the topper comforts', 'Your preference fine-tunes it within the pair']],
    'why/precision': ['Quality or quantity? For your body, precision wins.', ['Exactly two functional components', 'Every layer has a function', 'Nothing added only to lengthen a list']],
    'why/adapt': ['Two components, two covers, one system.', ['The topper lifts off for airing and care', 'More freedom after you buy', 'Any change is agreed with us first']],
    'why/compare': ['Two complementary concepts. Neither is ranked above the other.', ['Original: one firmness level', 'Dual Plush: support plus a close comfort level', 'The same latex, certificates and warranty']]
  };
  function qMenu(items, key, icons) {   // the big questions as collapse menus; the open state lives in S.dq so a redraw does not close them
    S.dq = S.dq || {};
    return '<div class="dqs">' + items.map(function (c, i) { var k = key + '/' + i;
      return '<details class="dq" data-dq="' + esc(k) + '"' + (S.dq[k] ? ' open' : '') + '><summary>' + (icons ? '<span class="wri">' + icons[i % icons.length] + '</span>' : '<span class="wi">' + (i + 1) + '</span>') + '<b>' + esc(c[0]) + '</b></summary><div class="dqa">' + fmt(c[1]) + '</div></details>'; }).join('') + '</div>';
  }
  function prevBand(media, key, kick, extra, slogan) {   // media on top-left, the short key text beside it
    var br = BRIEF[key], li = br ? '<ul class="dpp">' + br[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '';
    return '<div class="dprev"><div class="dpm">' + media + '</div><div class="dpb"><small class="dpk">' + esc(kick) + '</small><p class="dpl">' + esc(br ? br[0] : (slogan || '')) + '</p>' + li + (extra || '') + '</div></div>';
  }
  function dpfView(p) {
    var more = p.more ? (/^go:/.test(p.more[1]) ? '<button class="btn s" data-go="' + p.more[1].slice(3) + '">' : '<button class="btn s" data-goto="' + esc(p.more[1]) + '">') + esc(p.more[0]) + ' <i aria-hidden="true">&rarr;</i></button>' : '';
    var fm = p.film ? filmHtml(p.film) : '', art = dpArt(p.art), pic = fm ? null : galPic(p.pic ? [p.pic] : [S.ch + '/' + p.id, S.ch]);   // with a film, the film is the support (no second photograph); never the same picture twice
    var media = fm || picHtml(pic) || art, lowArt = media === art ? '' : art;   // no film and no photograph: the drawing takes the place on top
    var qs = qMenu(p.chain, S.ch + '/' + p.id);
    var low = lowArt ? '<div class="dlow"><div>' + qs + '</div><div class="dps"><div class="drow solo">' + lowArt + '</div></div></div>' : qs;
    return '<div class="dpx2' + (fm ? ' hasfilm' : '') + '">' + (media ? prevBand(media, S.ch + '/' + p.id, fm ? 'Watch · in brief' : 'In brief', more ? '<div class="dmore">' + more + '</div>' : '', p.slogan) : '') + low + (media ? '' : (more ? '<div class="dmore">' + more + '</div>' : '')) + '</div>';
  }
  /* WHY DUAL PLUSH?: the landing (the film and the logic of the model), then every part as its own composition */
  var DPWICO = [
    '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 21h24v5H4zM6 15h20v5H6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 4v8M12.5 8.5L16 12l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    '<svg viewBox="80 60 1240 470" aria-hidden="true" fill="none" style="fill:none;fill-rule:evenodd;stroke-linecap:round;stroke-linejoin:round"><g ><g transform="matrix(1.09065,0,0,1.35976,-95.9009,-471.421)"><g transform="matrix(3.9566,0,0,3.9566,-7130.96,-2596.56)"><path d="M1835.26,769.928L1985.34,798.633C1985.34,798.633 1990.66,799.184 1993.31,798.983C1996.37,798.751 2000.29,798.03 2003.71,797.239C2027.23,791.807 2135.94,766.093 2134.4,766.39C2132.86,766.687 2040.61,788.244 1994.49,799.022" style="fill:none;stroke:currentColor;stroke-width:14px;"/></g><g transform="matrix(3.9566,0,0,3.9566,-7130.96,-2596.56)"><path d="M1834.22,779.722L1834.6,769.453C1834.6,769.453 1845.4,766.834 1862.62,764.911C1901.54,760.562 1968.87,754.462 1987.17,752.497C1989.07,752.293 1991.01,752.289 1992.92,752.449C2016.47,754.424 2104.82,762.065 2128.48,764.349C2130.68,764.561 2133.63,764.49 2134.87,766.153C2136.1,767.815 2136,772.585 2135.89,774.325C2135.83,775.263 2135.13,776.344 2134.22,776.596C2111.39,782.956 2023.41,806.3 1998.91,812.486C1995.09,813.449 1991.03,814.483 1987.17,813.716C1959.72,808.255 1834.22,779.722 1834.22,779.722Z" style="fill:none;stroke:currentColor;stroke-width:14px;"/><path d="M1997.91,845.653C2023.59,837.687 2111.82,807.097 2135.12,798.503C2136.72,797.911 2137.58,795.787 2137.71,794.085C2137.96,790.983 2136.92,782.659 2136.61,779.895C2136.51,779.061 2136.65,777.694 2135.84,777.5C2134.82,777.26 2132.28,777.991 2130.55,778.454C2108.37,784.396 2025.83,807.043 2002.76,813.15C1999.28,814.072 1995.73,815.068 1992.12,815.092C1987.94,815.12 1982.43,814.33 1977.69,813.317C1951.93,807.816 1861.56,787.472 1837.6,782.086C1836.34,781.804 1834.59,780.72 1833.9,780.999C1833.21,781.279 1833.5,782.831 1833.45,783.764C1833.34,786.302 1833.22,793.306 1833.23,796.225C1833.23,797.912 1833.3,799.883 1833.52,801.279C1833.7,802.422 1833.96,803.864 1834.53,804.599C1835.07,805.297 1836.09,805.45 1836.94,805.692C1861.36,812.641 1954.2,839.636 1981.03,846.297C1986.49,847.653 1992.53,847.321 1997.91,845.653Z" style="fill:none;stroke:currentColor;stroke-width:14px;"/></g></g></g></svg>',   // the owner's own line icon of the system ("Dual Plush icon .svg"), in the ink colour
    '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 20c4 0 5-6 12-6s8 6 12 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M4 25h24" stroke="currentColor" stroke-width="1.6"/><path d="M16 4v6M13 7l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="12" width="6" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="10" y="12" width="6" height="8" rx="1.5" fill="currentColor" fill-opacity=".25" stroke="currentColor" stroke-width="1.6"/><rect x="17" y="12" width="6" height="8" rx="1.5" fill="currentColor" fill-opacity=".45" stroke="currentColor" stroke-width="1.6"/><rect x="24" y="12" width="6" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M12 9h9" stroke="currentColor" stroke-width="1.6"/></svg>',
    '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11 16.5l3.5 3.5 6.5-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  ];
  function whylandView(p) {
    var go = (p.go || []).map(function (g, i) { return /^go:/.test(g[1]) ? '<button class="btn ' + (i ? 'p' : 's') + '" data-go="' + g[1].slice(3) + '">' + esc(g[0]) + ' <i aria-hidden="true">&rarr;</i></button>' : '<button class="btn ' + (i ? 'p' : 's') + '" data-goto="' + esc(g[1]) + '">' + esc(g[0]) + ' <i aria-hidden="true">&rarr;</i></button>'; }).join('');
    return '<div class="dpx2 hasfilm">' + prevBand(filmHtml('discover', 'Botanic Dual Plush: a short preview'), 'why/concept', 'Watch · in brief', '<div class="wgo">' + go + '</div>', p.sub) + qMenu(p.reasons, 'why/concept', DPWICO) + '</div>';   // Revision 06: the film on top with the short text beside it; the reasons are collapse menus
  }
  function scaleSvg() {   // the firmness scale as a pencil section: four levels, the two neighbours that Dual Plush combines
    var L = ['Soft', 'Medium', 'Firm', 'Extra Firm'], s = '', d = '';
    L.forEach(function (l, i) { var x = 12 + i * 96; d += porePat('sc' + i, l, .9); s += '<rect x="' + x + '" y="58" width="88" height="44" rx="5" fill="' + FTONE[l] + '" stroke="' + PEN.line + '" stroke-width="1.2"/><rect x="' + x + '" y="58" width="88" height="44" rx="5" fill="url(#sc' + i + ')"/><rect x="' + (x + 8) + '" y="70" width="72" height="20" rx="4" fill="' + PEN.paper + '" fill-opacity=".92"/><text x="' + (x + 44) + '" y="85" text-anchor="middle" font-family="Chillax, sans-serif" font-size="14" font-weight="600" fill="' + PEN.ink + '">' + l + '</text>'; });
    s += '<path d="M112 50V40H292V50" fill="none" stroke="' + PEN.line + '" stroke-width="1.2"/><text x="202" y="32" text-anchor="middle" font-family="Chillax, sans-serif" font-size="15" font-weight="600" fill="' + PEN.ink + '">You sit between two levels: combine both</text>';
    s += '<path d="M156 104v14M248 104v14" stroke="' + PEN.line + '" stroke-width="1.1"/><text x="248" y="134" text-anchor="middle" font-family="Chillax, sans-serif" font-size="14" fill="' + PEN.acc + '" font-weight="600">Firm → mattress · SUPPORT</text><text x="156" y="152" text-anchor="middle" font-family="Chillax, sans-serif" font-size="14" fill="' + PEN.acc + '" font-weight="600">Medium → topper · COMFORT</text>';
    return '<svg class="pen" viewBox="0 0 400 160" role="img" aria-label="Firmness scale Soft, Medium, Firm, Extra Firm: between two neighbouring levels, the firmer becomes the support mattress, the softer the comfort topper"><defs>' + d + '</defs>' + s + '</svg>';
  }
  function conceptSvg() {   // point 1: the concept drawn, matching the photograph (the covers opened on the topper and the mattress)
    return isoSvg({ concept: true, cut: true, dim: false, fs: 34, ik: 7.5, wide: 370, id: 'cc', layers: [
      { cm: 20, f: 'Firm', role: 'Latex Mattress', note: 'SUPPORT FUNCTION', note2: '100% natural latex' },
      { cm: 8, f: 'Medium', role: 'Latex Topper', note: 'COMFORT FUNCTION', note2: '100% natural latex' }] });
  }
  function wArt(a) {
    if (a === 'scale') return sheet(scaleSvg());
    if (a === 'layers') return sheet(sysSvg({ mix: { topper: 'Medium', mattress: 'Firm' }, concept: true, dim: false, fs: 30, id: 'wl', layers: [{ cm: 20, f: 'Firm', role: 'Support Mattress', note: 'SUPPORT · Firm' }, { cm: 8, f: 'Medium', role: 'Comfort Topper', note: 'COMFORT · Medium' }] }), '<b>Topper:</b> adaptive comfort · <b>Mattress:</b> anatomical support');
    if (a === 'pairs') return '<div class="dsheet"><div class="wpairs">' + D.mixes.map(function (m) { return '<div class="wp">' + sysSvg({ flat: true, mix: m, name: true, W: 190, kk: 3.6, ffs: 17, id: 'wp' + m.i }) + '<em>' + esc(m.range) + '</em></div>'; }).join('') + '</div></div>';
    if (a === 'flow') return '<div class="dsheet"><div class="wflow2"><span class="wfw"><small>Start here</small><b>Your body weight</b><em>and your proportions</em></span><i class="wfa" aria-hidden="true">&rarr;</i><div class="wfs"><span class="wft"><small>On top &middot; Comfort</small><b>Latex comfort topper</b><em>The softer, neighbouring level</em></span><span class="wfm"><small>Underneath &middot; Support</small><b>Latex support mattress</b><em>The firmness your weight calls for</em></span></div></div><p class="dcap"><b>Support from below, comfort on top.</b> A natural latex mattress carries you; a natural latex topper lies on it. The two firmness levels are neighbours under the Dunlop firmness regulations.</p></div>';
    if (a === 'precision') { var st = '', T = function (x, y, t, o) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Chillax, sans-serif" font-size="' + ((o && o.s) || 13) + '" font-weight="' + ((o && o.b) || 600) + '" fill="' + ((o && o.c) || PEN.ink) + '">' + esc(t) + '</text>'; };
      for (var i = 0; i < 7; i++) st += '<rect x="230" y="' + (40 + i * 13) + '" width="130" height="10" rx="2" fill="none" stroke="' + PEN.mute + '" stroke-width=".9"/>';
      return sheet('<svg class="pen" viewBox="0 0 400 170" role="img" aria-label="Two functional layers compared with many thin layers"><defs>' + porePat('pr1', 'Medium', .8) + porePat('pr2', 'Firm', .8) + '</defs><rect x="30" y="40" width="140" height="26" rx="4" fill="' + FTONE.Medium + '" stroke="' + PEN.line + '" stroke-width="1.2"/><rect x="30" y="40" width="140" height="26" rx="4" fill="url(#pr1)"/><rect x="30" y="70" width="140" height="62" rx="4" fill="' + FTONE.Firm + '" stroke="' + PEN.line + '" stroke-width="1.2"/><rect x="30" y="70" width="140" height="62" rx="4" fill="url(#pr2)"/>' + T(100, 58, 'Comfort', { s: 12 }) + T(100, 106, 'Support', { s: 12 }) + T(100, 158, 'Dual Plush: 2 functions', { s: 12.5, c: PEN.acc }) + st + T(295, 158, 'Layer count', { s: 12.5, c: PEN.mute }) + '<path d="M190 86h22" stroke="' + PEN.line + '" stroke-width="1.2"/>' + T(201, 80, '≠', { s: 16 }) + '</svg>'); }
    if (a === 'photo') return '';
    if (a === 'compare') { var one1 = '<svg class="sys flat pen" viewBox="0 0 312 150" role="img" aria-label="Botanic Original: one natural latex mattress at one firmness"><defs>' + porePat('cmo', 'Medium', .8) + '</defs><rect x="6" y="6" width="300" height="138" rx="5" fill="' + FTONE.Medium + '" stroke="' + PEN.line + '" stroke-width="1.3"/><rect x="6" y="6" width="300" height="138" rx="5" fill="url(#cmo)"/><rect x="66" y="58" width="180" height="36" rx="4" fill="' + PEN.paper + '" fill-opacity=".92"/><text x="156" y="74" text-anchor="middle" font-family="Chillax, sans-serif" font-size="15" font-weight="600" fill="' + PEN.ink + '">Mattress · one level</text><text x="156" y="89" text-anchor="middle" font-family="Chillax, sans-serif" font-size="12" font-weight="600" fill="' + PEN.acc + '" letter-spacing=".8">SUPPORT + COMFORT</text></svg>';
      return '<div class="dsheet"><div class="wcmp"><div>' + one1 + '<b>Botanic Original</b><small>One firmness level</small></div><div>' + sysSvg({ flat: true, mix: mixOf('Firm + Medium'), id: 'cm2' }) + '<b>Botanic Dual Plush</b><small>Support mattress + comfort topper</small></div></div></div>'; }
    return '';
  }
  function whyView(p) {
    var ch = [['Your need', p.need, 'n'], ['How it works', p.principle, 'p'], ['Our solution', p.solution, 's'], ['What you gain', p.benefit, 'g']];
    var sel = '<div class="wsel"><span><small>Your selection</small>' + esc(p.sel.t) + '</span><button class="btn cgo" data-go="' + p.sel.go + '">' + esc(p.sel.label) + ' <i aria-hidden="true">&rarr;</i></button></div>';
    var sel0 = sel;
    if (p.art === 'concept') return '<div class="wcon"><div class="dsheet wdraw">' + conceptSvg() + '<p class="dcap"><b>Concept drawing</b> · a latex topper on a latex mattress, covers opened · not to scale</p></div>' + picHtml(galPic(['why/concept']), 'wcp') + '</div>' +
      '<div class="wcs">' + qMenu(ch.map(function (c) { return [c[0], c[1]]; }), 'why/' + p.id) + sheet(scaleSvg()) + '</div>' + sel0;
    var pic = galPic(['why/' + p.id]), art = wArt(p.art), qs = qMenu(ch.map(function (c) { return [c[0], c[1]]; }), 'why/' + p.id);   // Revision 06: photograph (or the drawing) on top with the short text beside it; the four questions are collapse menus
    var media = picHtml(pic) || art, lowArt = media === art ? '' : art;
    var low = lowArt ? '<div class="dlow"><div>' + qs + '</div><div class="dps"><div class="drow solo' + (p.art === 'pairs' || p.art === 'compare' ? ' stack' : '') + '">' + lowArt + '</div></div></div>' : qs;
    return '<div class="dpx2">' + (media ? prevBand(media, 'why/' + p.id, 'In brief', '', p.sub) : '') + low + '</div>' + sel0;
  }
  /* ===== Revision 04: THE STANDARD MODULE asks the television for its drawings and its pickers (light DOM, the shop's description).
     The drawings are the approved ones, drawn by the same code and following the customer's choices; a picker only shows the choice:
     a tap is handed to the host, which sets the shop's own dropdown, so Ecwid's selection, price and Add to Bag stay the one truth. ===== */
  function stdArt(k) {
    var a = String(k).split(':');
    if (k === 'concept') return sheet(conceptSvg(), '<b>Concept drawing</b> · a latex topper on a latex mattress, covers opened · not to scale');
    if (k === 'scale') return sheet(scaleSvg());
    if (k === 'zonemap') return dpArt('zonemap');
    var svg1 = function (h) { var m = String(h || '').match(/<svg[\s\S]*?<\/svg>/); return m ? m[0] : ''; };   // the drawing of a TV view, without its screen layout
    if (k === 'zonesdp') { var zc = chap('zones'), zp = zc && zc.panels.filter(function (x) { return x.kind === 'zonesdp'; })[0]; return zp ? sheet(svg1(zonesDpView(zp)), '<b>Seven zones in each core:</b> the softer topper above the firmer mattress.') : ''; }
    if (k === 'finishpair') return finPair();
    if (k === 'coverfit') return sheet(svg1(coverFitView()), '<b>The cover is part of the depth:</b> 1 cm on top, 1 cm underneath.');
    if (k === 'zip') return sheet(svg1(coverCareView()), '<b>Every cover is zip-off</b> and washable at 40°C at most.');
    if (k === 'adjust') return sheet(abSvg(), '<b>One latex core, no springs:</b> it follows the base and returns to shape when flat.');
    if (a[0] === 'w') return wArt(a[1]);
    if (a[0] === 'dp') return dpArt(a[1]);
    if (k === 'mine') { var own = !!(S.depth || S.firmness); return sheet(sysSvg(Object.assign(own ? mySys({}) : { mix: mixOf('Firm + Medium'), concept: true, dim: false }, { fs: 30, id: 'smine' })), own ? '<b>Your system,</b> drawn from your choices so far.' : '<b>Example:</b> Safe Mix, a Firm mattress under a Medium topper. Your choices redraw it.'); }
    return '';
  }
  function stdPick(r, ui) {
    var ok = CHECK.replace('width="18" height="18"', 'width="14" height="14"'), sel = function (on) { return on ? '<em class="pk-ok">' + ok + 'Selected</em>' : ''; };
    var btn = function (role, key, on, cls, inner, st) { return '<button type="button" class="pk-c ' + cls + '" data-pk="' + role + '" data-k="' + esc(key) + '" aria-pressed="' + on + '"' + (st ? ' style="' + st + '"' : '') + '>' + sel(on) + inner + '</button>'; };
    if (r === 'size') {
      var cur = S.size, fam = (ui && ui.fam) ? SGRP.filter(function (x) { return x.id === ui.fam; })[0] : (cur ? sgOf(cur) : null);
      var h = '<div class="pk-fams" role="group" aria-label="Size families">' + SGRP.map(function (g) { var n = sgSizes(g).length, on = fam === g;
        return '<button type="button" class="pk-fam" data-pk="fam" data-k="' + g.id + '" aria-pressed="' + on + '" style="--g:' + g.c + '"><b>' + esc(g.name.replace(/^All | Sizes$/g, '')) + '</b><small>' + n + (n === 1 ? ' size' : ' sizes') + '</small>' + (cur && sgOf(cur) === g ? '<em class="pk-mine">' + ok + esc(cur.name) + '</em>' : '') + '</button>'; }).join('') + '</div>';
      h += fam ? '<div class="pk-sizes" role="group" aria-label="' + esc(fam.name) + '">' + sgSizes(fam).map(function (s) { var k = s.dims.join('x'), on = !!cur && cur.dims.join('x') === k;
        return btn('size', k, on, 'pk-sz', '<b>' + esc(s.name) + '</b><span>' + s.dims[0] + ' × ' + s.dims[1] + ' cm</span><small>' + inch(s.dims[0]) + ' × ' + inch(s.dims[1]) + ' in</small>', '--g:' + fam.c); }).join('') + '</div>'
        : '<p class="pk-hint">Choose a size family to see its sizes.</p>';
      return h + '<p class="pk-now">' + (cur ? 'Your size: <b>' + esc(cur.name) + '</b>, ' + cur.dims[0] + ' × ' + cur.dims[1] + ' cm.' : 'No size chosen yet.') + ' The same choice as the shop\'s SIZE selector beside this text.</p>';
    }
    if (r === 'depth') return '<div class="pk-row pk-n2">' + D.depths.map(function (d, i) { var on = !!S.depth && String(S.depth.cm) === String(d.cm);
      return btn('depth', String(d.cm), on, 'pk-dp', '<span class="pk-art">' + sysSvg({ depth: d, mix: S.firmness ? mixOf(S.firmness) : null, fs: 30, id: 'sd' + i }) + '</span><b>' + d.cm + ' cm</b><span>' + esc(d.name) + '</span><small>' + esc(d.desc) + '</small>'); }).join('') + '</div>';
    if (r === 'firmness') return '<div class="pk-row pk-n3">' + D.mixes.map(function (m) { var on = S.firmness === m.key;
      return btn('firmness', m.key, on, 'pk-mx', '<span class="pk-art">' + sysSvg({ flat: true, depth: S.depth, mix: m, name: true, W: 190, kk: 3.6, ffs: 17, id: 'sm' + m.i }) + '</span><b>' + esc(m.mix) + '</b><span>Mattress ' + esc(m.mattress) + ' · Topper ' + esc(m.topper) + '</span><small>' + esc(m.range) + ' · ' + esc(m.rangeSt) + '</small>'); }).join('') + '</div><p class="pk-now">' + esc(D.rangeNote) + '</p>';
    if (r === 'cover') { var c = S.cover;
      return '<div class="pk-row pk-n4">' + D.covers.map(function (x, i) { var on = !!c && c.i === i;
        return btn('cover', String(i), on, 'pk-cv', '<span class="pk-tex" style="background-image:url(' + esc(x.img) + ')" role="img" aria-label="' + esc(x.name) + '"></span><b>' + esc(x.name) + '</b><span>' + esc(x.tag) + '</span>'); }).join('') + '</div>' +
        (c ? '<div class="pk-info"><b>' + esc(c.name) + '</b> · ' + esc(c.tag) + '<ul>' + coverBullets(c) + '</ul></div>' : '<p class="pk-now">Tap a fabric to see what it gives you. The same choice as the shop\'s COVERS selector.</p>'); }
    if (r === 'finish') return '<div class="pk-row pk-n2">' + D.finishes.map(function (f, i) { var on = !!S.finish && S.finish.i === i;
      return btn('finish', String(i), on, 'pk-fn', '<span class="pk-art">' + finishSvg(i) + '</span><b>' + esc(f.name) + '</b><span>' + esc(f.tag) + '</span><small>' + esc(f.body) + '</small>'); }).join('') + '</div>';
    return '';
  }
