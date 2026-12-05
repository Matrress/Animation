  /* ===== BOTANIC DUAL PLUSH, Revision 01: the model's own views (inserted into the inherited engine by build.mjs) ===== */
  function coverStage() { return (!S.cover || S.edit.cover) ? 1 : (!S.finish || S.edit.finish) ? 2 : 3; }   // Covers: 1 fabric, 2 Cover Finish, 3 both confirmed
  function stQ(st) { if (st.id === 'cover' && coverStage() === 2) return ['One cover or two?', 'Step 2 of 2 · Cover Finish. Separate Covers is recommended; both keep the two firmnesses.']; if (st.id === 'cover' && coverStage() === 1) return [st.q, 'Step 1 of 2 · Fabric. ' + st.sub]; return [st.q, st.sub]; }
  var FIRMR = { 'Soft': 3.1, 'Medium': 2.5, 'Firm': 1.9, 'Extra Firm': 1.4 };
  var LX = { top: '#F2EFD9', mat: '#E7E2C4', edge: '#4B4732', ink: '#2C2A1E', acc: '#A7A93B', mute: '#7A7552' };
  function pores(id, f, col) { var r = FIRMR[f] || 2.2, g = 11; return '<pattern id="' + id + '" width="' + g + '" height="' + g + '" patternUnits="userSpaceOnUse"><circle cx="' + g / 2 + '" cy="' + g / 2 + '" r="' + r + '" fill="' + (col || '#CFC8A6') + '"/></pattern>'; }
  /* the personalised system: the support mattress, the comfort topper, their firmnesses, the depth in proportion, the covers.
     o = { depth: {cm, mat, top} | null, mix: {mattress, topper} | null, fabric: name | null, finish: 0|1|null, w, lab: true|false, id } */
  function sysSvg(o) {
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
  function depthDP(d, i) { return '<span class="dsv">' + sysSvg({ depth: d, mix: S.firmness ? mixOf(S.firmness) : null, w: 170, k: 4.6, id: 'd' + i }) + '</span>'; }
  function finishView() { return coverView(); }
  function customView() {   // EXPLORE / CUSTOM MADE (v4): the figure is the product of the shop's own purchasable options, validated by the build
    var C = D.custom, n = C.counts, tot = n.reduce(function (a, b) { return a * b; }, 1), T = tot.toLocaleString('en-GB');
    return '<div class="cmade"><div class="cmn"><b>' + T + '</b><span>' + esc(C.tag1) + '</span></div><div class="cmf" role="img" aria-label="' + C.factors.map(function (f, i) { return n[i] + ' ' + f[0]; }).join(' times ') + ' equals ' + T + ' configurations">' +
      C.factors.map(function (f, i) { return (i ? '<i aria-hidden="true">×</i>' : '') + '<span><b>' + n[i] + '</b><small>' + esc(f[0]) + '</small></span>'; }).join('') + '<i aria-hidden="true">=</i><span class="tot"><b>' + T + '</b><small>Configurations</small></span></div>' +
      '<p class="cml">' + esc(C.lead) + '</p><p class="cmq">' + esc(C.tag2) + '</p><p class="cml cm3">' + esc(C.tag3) + '</p><p class="cmno">' + esc(C.note) + '</p><div class="cstart"><button class="btn cgo" data-go="0">Start your configuration <i aria-hidden="true">&rarr;</i></button></div></div>';
  }
  function pillarsView() {   // the two pillars, equal weight: Natural Product and Custom Made
    var P = D.pillars;
    var art = ['<span class="pla"><img src="' + esc(D.bowl) + '" alt="Natural latex milk in a tapping cup, with rubber tree leaves"></span>', '<span class="pla num"><b>1,056</b><small>possibilities</small></span>'];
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
  /* WHY DUAL PLUSH?: every part is its own composition (the chain on the left, its own visual on the right) */
  function wArt(a) {
    var T = function (x, y, t, o) { return '<text x="' + x + '" y="' + y + '" font-family="Chillax, sans-serif" font-size="' + ((o && o.s) || 13) + '" font-weight="' + ((o && o.b) || 600) + '" fill="' + ((o && o.c) || '#2C2A1E') + '"' + (o && o.m ? ' text-anchor="middle"' : '') + '>' + esc(t) + '</text>'; };
    if (a === 'scale') { var L = ['Soft', 'Medium', 'Firm', 'Extra Firm'], s = '';
      L.forEach(function (l, i) { var x = 20 + i * 90, c = ['#F3F0DC', '#E2DCB6', '#B9B27F', '#8E8550'][i]; s += '<rect x="' + x + '" y="70" width="84" height="44" rx="8" fill="' + c + '" stroke="#4B4732" stroke-width="1.2"/>' + T(x + 42, 97, l, { m: 1, s: 12.5, c: i > 2 ? '#F6F4E4' : '#2C2A1E' }); });
      s += '<path d="M110 60v-10h174v10" fill="none" stroke="#A7A93B" stroke-width="3"/>' + T(197, 40, 'You sit here: combine both', { m: 1, b: 700 }) + '<path d="M197 118v16" stroke="#4B4732" stroke-width="2"/>' + T(197, 154, 'Firm mattress + Medium topper', { m: 1, s: 12, c: '#4B4732' });
      return '<svg viewBox="0 0 400 170" role="img" aria-label="Firmness scale: between two neighbouring levels, Dual Plush combines both">' + s + '</svg>'; }
    if (a === 'layers') return '<div class="wsv">' + sysSvg({ depth: { cm: 28 }, mix: { topper: 'Medium', mattress: 'Firm' }, w: 200, k: 4.2, id: 'wl' }) + '<p class="wcap"><b>Topper:</b> adaptive comfort · <b>Mattress:</b> anatomical support</p></div>';
    if (a === 'pairs') return '<div class="wpairs">' + D.mixes.map(function (m) { return '<div class="wp">' + sysSvg({ depth: { cm: 23 }, mix: m, w: 104, k: 3, lab: false, id: 'wp' + m.i }) + '<b>' + esc(m.mix) + '</b><small>' + esc(m.mattress + ' + ' + m.topper) + '</small><em>' + esc(m.range) + '</em></div>'; }).join('') + '</div>';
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
