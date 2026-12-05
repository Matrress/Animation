  /* ===== BOTANIC DUAL PLUSH, Revision 01: the model's own views (inserted into the inherited engine by build.mjs) ===== */
  function coverStage() { return (!S.cover || S.edit.cover) ? 1 : (!S.finish || S.edit.finish) ? 2 : 3; }   // Covers: 1 fabric, 2 Cover Finish, 3 both confirmed
  function stQ(st) { if (st.id === 'cover' && coverStage() === 2) return ['One cover or two?', 'Step 2 of 2 · Cover Finish. Separate Covers is recommended; both keep the two firmnesses.']; if (st.id === 'cover' && coverStage() === 1) return [st.q, 'Step 1 of 2 · Fabric. ' + st.sub]; return [st.q, st.sub]; }
  var FIRMR = { 'Soft': 3.1, 'Medium': 2.5, 'Firm': 1.9, 'Extra Firm': 1.4 };
  var LX = { top: '#F2EFD9', mat: '#E7E2C4', edge: '#4B4732', ink: '#2C2A1E', acc: '#A7A93B', mute: '#7A7552' };
  function pores(id, f, col) { var r = FIRMR[f] || 2.2, g = 11; return '<pattern id="' + id + '" width="' + g + '" height="' + g + '" patternUnits="userSpaceOnUse"><circle cx="' + g / 2 + '" cy="' + g / 2 + '" r="' + r + '" fill="' + (col || '#CFC8A6') + '"/></pattern>'; }
  /* the personalised system: the support mattress, the comfort topper, their firmnesses, the depth in proportion, the covers.
     o = { depth: {cm, mat, top} | null, mix: {mattress, topper} | null, fabric: name | null, finish: 0|1|null, w, lab: true|false, id } */
  /* Revision 02, task 04: THE ENGINEERING VISUAL. The perspective of the original vector "Dual Plush icon .svg" (its top face L-B-R-F,
     its rounded corners, the shorter far sides) drawn parametrically: the true depths (18 + 5, 20 + 8), the firmness of each
     component, Separate Covers or One Shared Cover, labels and dimension lines; every view that shows the system uses it.
     o = { depth, mix, fabric, finish, lab, dim, theme:'dark', hi:'top'|'mat', load:'sit'|'lie', zones, layers:[{cm,f,role,ghost}], w, id } */
  var ISO = { L: [0, 43.8], B: [310.2, 0], R: [600, 34.5], F: [316.8, 116.4], fL: .65, fR: .53, fB: .5, k: 4.4 };
  var FTONE = { 'Soft': '#F5F2E0', 'Medium': '#E9E3C4', 'Firm': '#D8D0A5', 'Extra Firm': '#C5BD8B' };
  function shade(hex, t) { var n = parseInt(hex.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(function (v) { return Math.round(t < 0 ? v * (1 + t) : v + (255 - v) * t); }); return '#' + c.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join(''); }
  function rpath(pts, r) {   // a closed outline with rounded corners (the original's fillets)
    var n = pts.length, d = '';
    for (var i = 0; i < n; i++) { var p0 = pts[(i + n - 1) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
      var l1 = Math.hypot(p0[0] - p1[0], p0[1] - p1[1]) || 1, l2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) || 1, a = Math.min(r / l1, .45), b = Math.min(r / l2, .45);
      var A = [p1[0] + (p0[0] - p1[0]) * a, p1[1] + (p0[1] - p1[1]) * a], Bq = [p1[0] + (p2[0] - p1[0]) * b, p1[1] + (p2[1] - p1[1]) * b];
      d += (i ? 'L' : 'M') + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + 'Q' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' ' + Bq[0].toFixed(1) + ' ' + Bq[1].toFixed(1); }
    return d + 'Z';
  }
  function isoSvg(o) {
    var dp = o.depth || null, comp = dp ? D.dpDepths.filter(function (x) { return x.cm === +dp.cm; })[0] : null, mx = o.mix || null, id = 'iso' + (o.id || '0');
    var dark = o.theme === 'dark', ink = dark ? '#F3F1E0' : '#2C2A1E', mute = dark ? 'rgba(243,241,224,.74)' : '#6A6530', edge = '#4B4732', acc = '#A7A93B', cov = '#8C8E2A';
    var lay = o.layers || [{ cm: comp ? comp.mat : 18, f: mx ? mx.mattress : null, role: 'Support Mattress' }, { cm: comp ? comp.top : 5, f: mx ? mx.topper : null, role: 'Comfort Topper' }];
    var k = o.ik || ISO.k, one = o.finish === 1, cv = o.finish != null, gap = o.explode || (cv && one ? 0 : cv ? 2 : 1.1), ox = (o.dim !== false && o.lab !== false) ? 58 : 8, oy = (o.load ? 58 : 14);
    var tot = lay.reduce(function (a, l) { return a + l.cm; }, 0) + gap * (lay.length - 1);
    var P = function (c, dy, f) { return [ISO[c][0] + ox, ISO[c][1] + oy + dy * (f == null ? (c === 'L' ? ISO.fL : c === 'R' ? ISO.fR : c === 'B' ? ISO.fB : 1) : f)]; };
    var zip = function (a, b, c) { return '<path d="M' + (a[0] + 14) + ' ' + (a[1] - 3) + 'L' + b[0] + ' ' + (b[1] - 5) + 'L' + (c[0] - 14) + ' ' + (c[1] - 3) + '" fill="none" stroke="' + cov + '" stroke-width="2" stroke-dasharray="2 4"/>'; };
    var h = '', defs = '', y = 0, blocks = [];
    for (var i = lay.length - 1; i >= 0; i--) { blocks.unshift({ l: lay[i], y0: 0 }); }
    y = 0; for (var j = lay.length - 1; j >= 0; j--) { blocks[j].y0 = y; y += lay[j].cm * k + (j ? gap * k : 0); }   // top layer first from the top face down
    var base = tot * k;
    h += '<ellipse cx="' + (ISO.F[0] + ox) + '" cy="' + (ISO.F[1] + oy + base + 10) + '" rx="300" ry="16" fill="rgba(35,33,20,.16)"/>';
    var face = function (pts, fill, extra) { return '<path d="' + rpath(pts, 5) + '" fill="' + fill + '" stroke="' + edge + '" stroke-width="1.7" stroke-linejoin="round"' + (extra || '') + '/>'; };
    blocks.forEach(function (bl, bi) {
      var l = bl.l, t0 = bl.y0, t1 = bl.y0 + l.cm * k, tone = FTONE[l.f] || (bi === blocks.length - 1 ? '#F2EFD9' : '#E7E2C4'), pid = id + 'p' + bi, dash = (!dp && !o.layers) || l.ghost ? ' stroke-dasharray="7 5"' : '';
      var rr = (FIRMR[l.f] || 2.2) * 1.15;
      defs += '<pattern id="' + pid + '" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="6.5" cy="6.5" r="' + rr.toFixed(2) + '" fill="' + shade(tone, -.13) + '"/></pattern>';
      var Lt = P('L', t0), Bt = P('B', t0), Rt = P('R', t0), Ft = P('F', t0), Lb = P('L', t1), Rb = P('R', t1), Fb = P('F', t1);
      var g = '<g' + (l.ghost ? ' opacity=".55"' : '') + '>';
      g += face([Lt, Ft, Fb, Lb], tone, dash) + face([Ft, Rt, Rb, Fb], shade(tone, -.07), dash);
      g += '<path d="' + rpath([Lt, Ft, Fb, Lb], 5) + '" fill="url(#' + pid + ')" opacity=".9"/><path d="' + rpath([Ft, Rt, Rb, Fb], 5) + '" fill="url(#' + pid + ')" opacity=".75"/>';
      if (o.zones) {   // seven zones along the length of each core (task 14): same order, the firmness of each core
        var zt = [.05, -.06, .02, -.12, .02, -.04, .07];
        for (var z = 0; z < 7; z++) { var u0 = z / 7, u1 = (z + 1) / 7, q = function (a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; };
          g += '<path d="M' + q(Ft, Rt, u0) + 'L' + q(Ft, Rt, u1) + 'L' + q(Fb, Rb, u1) + 'L' + q(Fb, Rb, u0) + 'Z" fill="' + shade(tone, zt[z]) + '" stroke="' + edge + '" stroke-width=".8" opacity=".95"/>'; }
      }
      if (bi === blocks.length - 1 || gap) g += face([Lt, Bt, Rt, Ft], shade(tone, .35), dash);
      if (o.zones && (bi === blocks.length - 1 || gap > 3)) for (var zl = 1; zl < 7; zl++) { var qq = function (a2, b2, u) { return [a2[0] + (b2[0] - a2[0]) * u, a2[1] + (b2[1] - a2[1]) * u]; }, z1 = qq(Ft, Rt, zl / 7), z2 = qq(Lt, Bt, zl / 7); g += '<path d="M' + z1[0].toFixed(1) + ' ' + z1[1].toFixed(1) + 'L' + z2[0].toFixed(1) + ' ' + z2[1].toFixed(1) + '" stroke="' + edge + '" stroke-width="1" stroke-dasharray="5 5" opacity=".55"/>'; }
      if (o.hi && ((o.hi === 'top' && bi === blocks.length - 1) || (o.hi === 'mat' && bi === 0))) g += '<path d="' + rpath([Lt, Bt, Rt, Rb, Fb, Lb], 6) + '" fill="none" stroke="' + acc + '" stroke-width="4" stroke-linejoin="round"/>';
      if (cv && !one) g += '<path d="' + rpath([P('L', t0 - 3), P('B', t0 - 3), P('R', t0 - 3), P('R', t1 + 3), P('F', t1 + 3), P('L', t1 + 3)], 8) + '" fill="none" stroke="' + cov + '" stroke-width="4.5" stroke-linejoin="round"/>' + zip(P('L', t1 - 7), P('F', t1 - 7), P('R', t1 - 7));
      h += g + '</g>'; bl.P = { Lt: Lt, Lb: Lb, Ft: Ft, Fb: Fb, Rt: Rt, Rb: Rb };
    });
    if (o.zones) { var mb = blocks[0].P; for (var zn = 0; zn < 7; zn++) { var u = (zn + .5) / 7, zx = mb.Fb[0] + (mb.Rb[0] - mb.Fb[0]) * u, zy = mb.Fb[1] + (mb.Rb[1] - mb.Fb[1]) * u + 22; h += '<text x="' + zx.toFixed(1) + '" y="' + zy.toFixed(1) + '" text-anchor="middle" class="ik" font-family="Chillax, sans-serif" font-size="16" font-weight="700" fill="' + ink + '">' + (zn + 1) + '</text>'; } }
    if (cv && one) { var T0 = -.6, T1 = base / k + .6; h += '<path d="' + rpath([P('L', T0 * k), P('B', T0 * k), P('R', T0 * k), P('R', T1 * k), P('F', T1 * k), P('L', T1 * k)], 9) + '" fill="none" stroke="' + cov + '" stroke-width="5" stroke-linejoin="round"/>' + zip(P('L', base - 7), P('F', base - 7), P('R', base - 7)); }
    if (cv) { var tp = blocks[blocks.length - 1].P; h += '<path d="M' + (tp.Lt[0] + 30) + ' ' + (tp.Lt[1] + 12) + 'L' + (tp.Ft[0]) + ' ' + (tp.Ft[1] + 6) + 'L' + (tp.Rt[0] - 30) + ' ' + (tp.Rt[1] + 8) + '" fill="none" stroke="' + cov + '" stroke-width="1.6" stroke-dasharray="4 6" opacity=".8"/>'; }
    if (o.load) {   // concentrated (sitting) or distributed (lying) load on the comfort surface
      var tb = blocks[blocks.length - 1].P, A = [(tb.Lt[0] + tb.Ft[0]) / 2, (tb.Lt[1] + tb.Ft[1]) / 2], Bm = [(P('B', 0)[0] + tb.Rt[0]) / 2, (P('B', 0)[1] + tb.Rt[1]) / 2], at = function (u) { return [A[0] + (Bm[0] - A[0]) * u, A[1] + (Bm[1] - A[1]) * u]; };
      var us = o.load === 'sit' ? [.44, .5, .56] : [.1, .2, .3, .4, .5, .6, .7, .8, .9], sw = o.load === 'sit' ? 6 : 3, len = o.load === 'sit' ? 52 : 34;
      var c = at(.5), rx = o.load === 'sit' ? 40 : 250, ang = Math.atan2(Bm[1] - A[1], Bm[0] - A[0]) * 180 / Math.PI;
      h += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + rx + '" ry="' + (o.load === 'sit' ? 16 : 26) + '" transform="rotate(' + ang.toFixed(1) + ' ' + c[0] + ' ' + c[1] + ')" fill="' + (o.load === 'sit' ? 'rgba(106,101,48,.42)' : 'rgba(167,169,59,.32)') + '"/>';
      us.forEach(function (u) { var q = at(u); h += '<path d="M' + q[0] + ' ' + (q[1] - len - 4) + 'V' + (q[1] - 8) + '" stroke="' + (dark ? '#CACA4A' : '#4B4732') + '" stroke-width="' + sw + '" stroke-linecap="round"/><path d="M' + (q[0] - sw * 1.6) + ' ' + (q[1] - 8 - sw * 1.8) + 'L' + q[0] + ' ' + (q[1] - 4) + 'L' + (q[0] + sw * 1.6) + ' ' + (q[1] - 8 - sw * 1.8) + '" fill="none" stroke="' + (dark ? '#CACA4A' : '#4B4732') + '" stroke-width="' + Math.max(2.4, sw * .7) + '" stroke-linecap="round" stroke-linejoin="round"/>'; });
    }
    var VW = ox + 600 + 12, lab = o.lab !== false, fs = o.fs || 24;
    var TX = function (x, yy, a, st) { return '<text x="' + x + '" y="' + yy + '" font-family="Chillax, sans-serif" ' + st + '>' + esc(a) + '</text>'; };
    if (lab) {   // leaders from the right face to the labels; names and firmness of each component
      VW += o.zones ? 350 : 310; var prev = -1e9;
      blocks.slice().reverse().forEach(function (bl) { var l = bl.l, R0 = bl.P.Rt, R1 = bl.P.Rb, my = (R0[1] + R1[1]) / 2, lx = R0[0] + 46, ly = Math.max(my, prev + fs * 2.5); prev = ly;
        h += '<path d="M' + (R0[0] - 2) + ' ' + my + 'H' + (lx - 26) + 'L' + (lx - 8) + ' ' + (ly - fs * .35) + '" fill="none" stroke="' + acc + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
        h += TX(lx, ly - fs * .15, l.role, 'class="ik" font-size="' + fs + '" font-weight="700" fill="' + ink + '"') + TX(lx, ly + fs * .95, (l.f ? l.f + ' · ' : '') + l.cm + ' cm' + (o.zones ? ' · 7 zones' : '') + (l.ghost ? ' · not needed' : ''), 'class="mt" font-size="' + (fs - 2) + '" fill="' + mute + '"'); });
      if (o.fabric || cv) h += TX(ox + 8, ISO.F[1] + oy + base + 50, (o.fabric ? o.fabric + ' · ' : '') + (cv ? (one ? 'One Shared Cover' : 'Separate Covers') : ''), 'class="mt" font-size="' + (fs - 2) + '" fill="' + mute + '"');
    }
    if (lab && o.dim !== false) {   // dimension lines on the left edge: each component and the total depth
      var dx = 20, top = blocks[blocks.length - 1].P.Lt[1], bot = blocks[0].P.Lb[1];
      var pd = -1e9; blocks.slice().reverse().forEach(function (bl) { var a = bl.P.Lt[1], b = bl.P.Lb[1], ty = Math.max((a + b) / 2 + 6, pd + fs - 2); pd = ty; h += '<path d="M' + (ox - 8) + ' ' + a + 'H' + (dx - 4) + 'M' + (ox - 8) + ' ' + b + 'H' + (dx - 4) + 'M' + dx + ' ' + (a + 2) + 'V' + (b - 2) + '" stroke="' + mute + '" stroke-width="1.4"/>' + TX(dx + 6, ty, String(bl.l.cm), 'class="ik" font-size="' + (fs - 3) + '" font-weight="700" fill="' + ink + '"'); });
      if (!o.layers) h += TX(0, top - 12, (comp ? comp.cm : tot) + ' cm', 'class="ik" font-size="' + (fs - 1) + '" font-weight="700" fill="' + ink + '"');
    }
    var y0v = Math.min(0, oy - (o.load ? 70 : 0)), H = ISO.F[1] + oy + base + (lab && (o.fabric || cv) ? 64 : 34);
    return '<svg class="sys iso" viewBox="0 ' + y0v + ' ' + VW + ' ' + (H - y0v) + '" role="img" aria-label="' + esc(blocks.slice().reverse().map(function (b) { return b.l.role + (b.l.f ? ' ' + b.l.f : '') + ' ' + b.l.cm + ' cm'; }).join(', ') + (cv ? (one ? ', one shared cover' : ', separate covers') : '') + (o.fabric ? ', ' + o.fabric : '')) + '"><defs>' + defs + '</defs>' + h + '</svg>';
  }
  function sysSvg(o) { return o.flat ? flatSvg(o) : isoSvg(o); }
  function flatSvg(o) {
    var dp = o.depth || null, comp = dp ? D.dpDepths.filter(function (x) { return x.cm === +dp.cm; })[0] : null, mx = o.mix || null, id = 'sv' + (o.id || '0');
    var mat = comp ? comp.mat : 18, top = comp ? comp.top : 5, k = o.k || 4.4, W = o.w || 220, x0 = 6, base = 18 + (20 + 8) * k + 14;
    var hm = mat * k, ht = top * k, gap = o.finish === 1 ? 0 : 3, ym = base - hm, yt = ym - gap - ht, lab = o.lab !== false, VW = lab ? W + 128 : W + 14;
    var sep = o.finish === 0, one = o.finish === 1, cov = o.fabric != null && o.finish != null;
    var h = '<svg class="sys" viewBox="0 ' + (yt - 16) + ' ' + VW + ' ' + (base - yt + 30) + '" role="img" aria-label="' + esc((mx ? mx.mattress + ' support mattress with a ' + mx.topper + ' comfort topper' : 'Support mattress with a comfort topper') + (comp ? ', ' + comp.mat + ' + ' + comp.top + ' cm' : '') + (o.fabric ? ', ' + o.fabric : '') + (o.finish != null ? (one ? ', one shared cover' : ', separate covers') : '')) + '">';
    h += '<defs>' + pores(id + 'a', mx ? mx.topper : '', '#D6CFAD') + pores(id + 'b', mx ? mx.mattress : '', '#CBC39C') + '</defs>';
    h += '<ellipse cx="' + (x0 + W / 2) + '" cy="' + (base + 8) + '" rx="' + (W / 2) + '" ry="6" fill="rgba(35,33,20,.18)"/>';
    var lay = function (y, hh, fill, pat, dash) { return '<rect x="' + x0 + '" y="' + y + '" width="' + W + '" height="' + hh + '" rx="7" fill="' + fill + '" stroke="' + LX.edge + '" stroke-width="1.6"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/><rect x="' + (x0 + 3) + '" y="' + (y + 3) + '" width="' + (W - 6) + '" height="' + (hh - 6) + '" rx="5" fill="url(#' + pat + ')" opacity="' + (mx ? 1 : .45) + '"/>'; };
    h += lay(ym, hm, LX.mat, id + 'b', !dp) + lay(yt, ht, LX.top, id + 'a', !dp);
    if (cov) {   // the covers: one outline per component (Separate Covers) or one around both (One Shared Cover); a quilting line on top
      var c = '#6A6530';
      if (sep) h += '<rect x="' + (x0 - 3) + '" y="' + (ym - 2) + '" width="' + (W + 6) + '" height="' + (hm + 4) + '" rx="9" fill="none" stroke="' + c + '" stroke-width="2.4"/><rect x="' + (x0 - 3) + '" y="' + (yt - 3) + '" width="' + (W + 6) + '" height="' + (ht + 5) + '" rx="9" fill="none" stroke="' + c + '" stroke-width="2.4"/>';
      else h += '<rect x="' + (x0 - 4) + '" y="' + (yt - 4) + '" width="' + (W + 8) + '" height="' + (base - yt + 6) + '" rx="10" fill="none" stroke="' + c + '" stroke-width="2.6"/>';
      h += '<path d="M' + (x0 + 8) + ' ' + (yt + 2.5) + 'h' + (W - 16) + '" stroke="' + c + '" stroke-width="1.2" stroke-dasharray="3 5" opacity=".8"/>';
    }
    if (lab) {
      var lx = x0 + W + 16, t = function (y, a, b) { return '<text x="' + lx + '" y="' + y + '" font-family="Chillax, sans-serif" font-size="12" font-weight="700" fill="' + LX.ink + '">' + esc(a) + '</text><text x="' + lx + '" y="' + (y + 15) + '" font-family="Chillax, sans-serif" font-size="11.5" fill="' + LX.mute + '">' + esc(b) + '</text>'; };
      h += '<path d="M' + (x0 + W + 4) + ' ' + (yt + ht / 2) + 'h9M' + (x0 + W + 4) + ' ' + (ym + hm / 2) + 'h9" stroke="' + LX.acc + '" stroke-width="2"/>';
      h += t(yt + ht / 2 - 3, mx ? mx.topper + ' topper' : 'Topper', comp ? comp.top + ' cm · comfort' : 'comfort layer');
      h += t(ym + hm / 2 - 3, mx ? mx.mattress + ' mattress' : 'Mattress', comp ? comp.mat + ' cm · support' : 'support layer');
      if (o.fabric) h += '<text x="' + x0 + '" y="' + (base + 24) + '" font-family="Chillax, sans-serif" font-size="11.5" fill="' + LX.mute + '">' + esc(o.fabric + (o.finish != null ? (one ? ' · One Shared Cover' : ' · Separate Covers') : '')) + '</text>';
    }
    return h + '</svg>';
  }
  function mySys(extra) { var m = S.firmness ? mixOf(S.firmness) : null; return Object.assign({ depth: S.depth, mix: m, fabric: S.cover ? SHORT[S.cover.i] : null, finish: S.finish ? S.finish.i : null }, extra || {}); }
  function sysKey() { return [S.depth && S.depth.cm, S.firmness, S.cover && S.cover.i, S.finish && S.finish.i].join('|'); }
  function finishSvg(i) {   // the two Cover Finish schemes, in the module's palette (A034/A035 carry legacy wording, C5)
    return sysSvg({ depth: S.depth || { cm: 23 }, mix: S.firmness ? mixOf(S.firmness) : null, fabric: S.cover ? SHORT[S.cover.i] : 'Cover', finish: i, w: 190, k: 3.6, lab: false, id: 'f' + i });
  }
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
    return '<div class="qov">' + Q.overview.map(function (t, i) {
      var body = t.nums ? '<div class="qn">' + t.nums.map(function (n) { return '<span><b>' + esc(n[0]) + '</b><small>' + esc(n[1]) + '</small></span>'; }).join('') + '</div>' : t.logos ? '<div class="ql" aria-label="' + esc(t.line) + '">' + logos + '</div><p>' + esc(t.line) + '</p>' : '<div class="qo">' + LEAFS + '</div><p>' + esc(t.line) + '</p>';
      return '<button class="qt q' + i + '" data-goto="' + esc(t.go) + '"><span class="qk">' + esc(t.k) + '</span>' + body + '<span class="qm">Open <i aria-hidden="true">&rarr;</i></span></button>'; }).join('') + '</div>';
  }
  function zonesDpView(p) {   // C7: the 7-zone ideology for Dual Plush, without kg calibration
    var Z = D.zonesDp, ws = [12, 16, 14, 16, 14, 16, 12], tone = { 'More adaptive': '#E9E4C6', 'Reinforced': '#B9B27F', 'Firmer': '#8E8550', 'Softer': '#F3F0DC', 'Neutral': '#D3CCA4' }, x = 10, sv = '';
    sv += '<rect x="10" y="22" width="600" height="20" rx="6" fill="#F2EFD9" stroke="#4B4732" stroke-width="1.4"/><text x="16" y="36" font-family="Chillax, sans-serif" font-size="11" font-weight="700" fill="#4B4732">COMFORT TOPPER · spreads the contact evenly</text>';
    Z.zones.forEach(function (z, i) { var w = ws[i] * 600 / 100; sv += '<rect x="' + x + '" y="46" width="' + (w - 3) + '" height="58" rx="5" fill="' + tone[z[1]] + '" stroke="#4B4732" stroke-width="1.2"/><text x="' + (x + w / 2) + '" y="70" text-anchor="middle" font-family="Chillax, sans-serif" font-size="12" font-weight="700" fill="#2C2A1E">' + (i + 1) + '</text><text x="' + (x + w / 2) + '" y="88" text-anchor="middle" font-family="Chillax, sans-serif" font-size="9.5" fill="#2C2A1E">' + esc(z[1]) + '</text><text x="' + (x + w / 2) + '" y="122" text-anchor="middle" font-family="Chillax, sans-serif" font-size="11" font-weight="600" fill="#4B4732">' + esc(z[0]) + '</text>'; x += w; });
    sv += '<path d="M40 14 H580" stroke="#A7A93B" stroke-width="3" stroke-linecap="round"/><path d="M40 14l10-6M40 14l10 6M580 14l-10-6M580 14l-10 6" stroke="#A7A93B" stroke-width="3" stroke-linecap="round"/>';
    return '<div class="zdp"><svg viewBox="0 0 620 130" role="img" aria-label="Seven zones of the support mattress under the comfort topper: shoulders more adaptive, lower back and seat reinforced, pelvis firmer, calves softer">' + sv + '</svg><div class="zdl"><ul>' + Z.lines.map(function (t) { return '<li><i class="zb"></i>' + esc(t) + '</li>'; }).join('') + '</ul><p class="zt">' + esc(Z.topper) + '</p></div></div>';
  }
  /* Revision 02, task 15: the Dual Plush lead of every topic (feature → why → how → what it means), with the engineering visual;
     where the customer has already chosen, the visual shows their own system */
  function dpArt(a) {
    var own = !!(S.depth || S.firmness), base = own ? mySys({}) : { depth: { cm: 23 }, mix: mixOf('Firm + Medium') }, cap = own ? 'Shown: your choices so far.' : 'Example: Safe Mix, 23 cm.';
    var one = function (o, c) { return '<div class="wsv">' + sysSvg(Object.assign({ fs: 30 }, base, o)) + (c ? '<p class="wcap">' + c + '</p>' : '') + '</div>'; };
    if (a === 'sys-top') return one({ hi: 'top', id: 'dt' }, '<b>The upper layer adapts.</b> ' + cap);
    if (a === 'sys-mat') return one({ hi: 'mat', id: 'dm' }, '<b>The lower layer supports.</b> ' + cap);
    if (a === 'sys-sep') return one({ finish: 0, fabric: null, id: 'ds' }, '<b>Separate Covers:</b> each component in its own cover.');
    if (a === 'zones') return one({ zones: true, explode: 9, dim: false, id: 'dz' }, '<b>Two 7-zone cores</b>, one coordinated system. ' + cap);
    if (a === 'mixes') return '<div class="wpairs">' + D.mixes.map(function (m) { return '<div class="wp">' + sysSvg({ depth: { cm: 23 }, mix: m, lab: false, dim: false, id: 'dx' + m.i }) + '<b>' + esc(m.mix) + '</b><small>' + esc(m.mattress + ' + ' + m.topper) + '</small></div>'; }).join('') + '</div>';
    if (a === 'twothree') return '<div class="w23"><div><span class="w23k">Two functional layers</span>' + sysSvg({ layers: [{ cm: 18, f: 'Firm', role: 'Support Mattress' }, { cm: 5, f: 'Medium', role: 'Comfort Topper' }], fs: 30, id: 'w2' }) + '</div><div class="w23x"><span class="w23k">An unnecessary third</span>' + sysSvg({ layers: [{ cm: 18, f: 'Firm', role: 'Support Mattress' }, { cm: 5, f: 'Medium', role: 'Comfort Topper' }, { cm: 3, f: 'Soft', role: 'Extra layer', ghost: true }], fs: 30, id: 'w3' }) + '</div></div>';
    if (a === 'load') return '<div class="w23"><div><span class="w23k">Sitting · concentrated load</span>' + sysSvg(Object.assign({}, base, { load: 'sit', lab: false, id: 'ls' })) + '</div><div><span class="w23k">Lying · distributed load</span>' + sysSvg(Object.assign({}, base, { load: 'lie', lab: false, id: 'll' })) + '</div></div>';
    return one({ id: 'dd' }, cap);
  }
  function dpfView(p) {
    var more = p.more ? (/^go:/.test(p.more[1]) ? '<button class="btn s" data-go="' + p.more[1].slice(3) + '">' : '<button class="btn s" data-goto="' + esc(p.more[1]) + '">') + esc(p.more[0]) + ' <i aria-hidden="true">&rarr;</i></button>' : '';
    return '<div class="why dpf"><ol class="wch">' + p.chain.map(function (c, i) { return '<li class="wc-' + (i === p.chain.length - 1 ? 'g' : 'n') + '"><span class="wi">' + (i + 1) + '</span><div><small>' + esc(c[0]) + '</small><p>' + fmt(c[1]) + '</p></div></li>'; }).join('') + '</ol><div class="wart a-dp">' + dpArt(p.art) + '</div></div>' +
      '<div class="dpgen"><span><small>Dual Plush first</small>The general latex principles follow in this topic.</span>' + more + '</div>';
  }
  /* WHY DUAL PLUSH?: every part is its own composition (the chain on the left, its own visual on the right) */
  function wArt(a) {
    var T = function (x, y, t, o) { return '<text x="' + x + '" y="' + y + '" font-family="Chillax, sans-serif" font-size="' + ((o && o.s) || 13) + '" font-weight="' + ((o && o.b) || 600) + '" fill="' + ((o && o.c) || '#2C2A1E') + '"' + (o && o.m ? ' text-anchor="middle"' : '') + '>' + esc(t) + '</text>'; };
    if (a === 'scale') { var L = ['Soft', 'Medium', 'Firm', 'Extra Firm'], s = '';
      L.forEach(function (l, i) { var x = 20 + i * 90, c = ['#F3F0DC', '#E2DCB6', '#B9B27F', '#8E8550'][i]; s += '<rect x="' + x + '" y="70" width="84" height="44" rx="8" fill="' + c + '" stroke="#4B4732" stroke-width="1.2"/>' + T(x + 42, 97, l, { m: 1, s: 12.5, c: i > 2 ? '#F6F4E4' : '#2C2A1E' }); });
      s += '<path d="M110 60v-10h174v10" fill="none" stroke="#A7A93B" stroke-width="3"/>' + T(197, 40, 'You sit here: combine both', { m: 1, b: 700 }) + '<path d="M197 118v16" stroke="#4B4732" stroke-width="2"/>' + T(197, 154, 'Firm mattress + Medium topper', { m: 1, s: 12, c: '#4B4732' });
      return '<svg viewBox="0 0 400 170" role="img" aria-label="Firmness scale: between two neighbouring levels, Dual Plush combines both">' + s + '</svg>'; }
    if (a === 'layers') return '<div class="wsv">' + sysSvg({ depth: { cm: 28 }, mix: { topper: 'Medium', mattress: 'Firm' }, w: 200, k: 4.2, id: 'wl' }) + '<p class="wcap"><b>Topper:</b> adaptive comfort · <b>Mattress:</b> anatomical support</p></div>';
    if (a === 'pairs') return '<div class="wpairs">' + D.mixes.map(function (m) { return '<div class="wp">' + sysSvg({ flat: true, depth: { cm: 23 }, mix: m, w: 104, k: 3, lab: false, id: 'wp' + m.i }) + '<b>' + esc(m.mix) + '</b><small>' + esc(m.mattress + ' + ' + m.topper) + '</small><em>' + esc(m.range) + '</em></div>'; }).join('') + '</div>';
    if (a === 'flow') return '<div class="wflow"><span class="wf1"><small>Your body</small><b>Weight · Proportions</b></span><i aria-hidden="true">&darr;</i><span class="wf2"><small>Sets the regulation</small><b>The support mattress</b></span><i aria-hidden="true">&darr;</i><span class="wf3"><small>Your preference refines</small><b>The comfort topper</b></span></div>';
    if (a === 'precision') { var st = ''; for (var i = 0; i < 7; i++) st += '<rect x="230" y="' + (40 + i * 13) + '" width="130" height="10" rx="3" fill="#D9D5C2" stroke="#9C977F"/>';
      return '<svg viewBox="0 0 400 170" role="img" aria-label="Two functional layers compared with many thin layers">' + '<rect x="30" y="40" width="140" height="26" rx="6" fill="#F2EFD9" stroke="#4B4732" stroke-width="1.5"/><rect x="30" y="70" width="140" height="62" rx="6" fill="#E7E2C4" stroke="#4B4732" stroke-width="1.5"/>' + T(100, 57, 'Comfort', { m: 1, s: 12 }) + T(100, 106, 'Support', { m: 1, s: 12 }) + T(100, 158, 'Dual Plush: 2 functions', { m: 1, s: 12.5, b: 700, c: '#4B4732' }) + st + T(295, 158, 'Layer count', { m: 1, s: 12.5, c: '#8A856C' }) + '<path d="M190 86h22" stroke="#A7A93B" stroke-width="3"/>' + T(201, 78, '≠', { m: 1, s: 16, b: 700, c: '#4B4732' }) + '</svg>'; }
    if (a === 'photo') return '<span class="wph" role="img" aria-label="Hands lifting the topper from the mattress: two components, one system" style="background-image:url(' + esc(D.whyPhoto) + ')"></span>';
    if (a === 'compare') return '<div class="wcmp"><div><span class="wb1"></span><b>Botanic Original</b><small>One regulated firmness</small></div><div><span class="wb2"><i></i><i></i></span><b>Botanic Dual Plush</b><small>Support + comfort topper</small></div></div>';
    return '';
  }
  function whyView(p) {
    var ch = [['Your need', p.need, 'n'], ['The engineering principle', p.principle, 'p'], ['Our solution', p.solution, 's'], ['What you gain', p.benefit, 'g']];
    return '<div class="why"><ol class="wch">' + ch.map(function (c, i) { return '<li class="wc-' + c[2] + '"><span class="wi">' + (i + 1) + '</span><div><small>' + c[0] + '</small><p>' + fmt(c[1]) + '</p></div></li>'; }).join('') + '</ol><div class="wart a-' + p.art + '">' + wArt(p.art) + '</div></div>' +
      '<div class="wsel"><span><small>Your selection</small>' + esc(p.sel.t) + '</span><button class="btn cgo" data-go="' + p.sel.go + '">' + esc(p.sel.label) + ' <i aria-hidden="true">&rarr;</i></button></div>';
  }
