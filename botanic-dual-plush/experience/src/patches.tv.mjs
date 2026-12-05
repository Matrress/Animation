/* The engine patches that turn the Botanic Original television into the Dual Plush television.
   Each entry: [name, anchor (exact string, or RegExp), replacement, expected count (default 1)].
   The build stops when an anchor is not found exactly as often as expected, so a changed source can never be patched silently.
   Scope: five choices (Size, Depth, Firmness mix, Covers, Cover Finish), three approved mixes instead of the weight sliders,
   two depths, the WHY DUAL PLUSH? signature button, the Custom Made view, Dual Plush wording. Nothing in the price path changes. */

const NEW_STEPS = `  var STEPS = [
    { id: 'size', label: 'Size', q: 'How big is your bed?', sub: 'Choose your size. Every size is shown in centimetres and in inches.', next: 'Depth' },
    { id: 'depth', label: 'Depth', q: 'How deep should your system be?', sub: D.depthSub, next: 'Firmness' },
    { id: 'firmness', label: 'Firmness', q: 'Which firmness mix suits your body?', sub: D.firmness.sub, next: 'Covers' },
    { id: 'cover', label: 'Covers', q: 'Which cover fabric do you prefer?', sub: 'Tap a fabric to see what it does for you.', next: 'Cover Finish' },
    { id: 'finish', label: 'Cover Finish', q: 'One cover or two?', sub: 'Separate Covers is the recommended construction. One Shared Cover is an alternative preference.', next: 'Review' },
    { id: 'review', label: 'Review', q: 'Review your order', sub: 'Check your five choices, then add the system to your bag.', next: null }
  ];`;

const FIRM_VIEWS = `  function mixOf(k) { return D.mixes.filter(function (m) { return m.key === k; })[0] || null; }
  function mixVisual(m, cls) {   // two related firmnesses as two layers: a concept, never a scale drawing (the package fixes no thicknesses here)
    return '<span class="mixv' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><i class="mxt"><small>Topper</small>' + esc(m.topper) + '</i><i class="mxm"><small>Mattress</small>' + esc(m.mattress) + '</i></span>';
  }
  function firmnessView() {   // Dual Plush: the three approved mixes of the shop's FIRMNESS option; no weight table (the package's ranges conflict, see docs/CONFLICTS.md)
    if (S.firmness && !S.firmEdit) return firmConfirmed(S.firmness);
    var pick = S.firmPick, h = '<div class="mixes" role="group" aria-label="Firmness mixes">';
    D.mixes.forEach(function (m) { var on = pick === m.key;
      h += '<button class="mixcard" data-firm="' + esc(m.key) + '" aria-pressed="' + on + '"' + (on ? ' data-cc="1"' : '') + '>' + (on ? '<span class="tick">' + CHECK.replace('width="18" height="18"', 'width="14" height="14"') + '</span>' + CTC : '') +
        '<span class="mxn">' + esc(m.mix) + '</span><span class="nm">' + esc(m.key) + '</span>' + mixVisual(m) + '<span class="ds">' + esc(m.desc) + '</span>' + (m.shopNote ? '<span class="sn">' + esc(m.shopNote) + '</span>' : '') + (m.mod ? '<span class="md">+£' + m.mod + ' in the shop</span>' : '') + '</button>'; });
    h += '</div><p class="fnote" id="guide"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#45432F" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5v.5" stroke-linecap="round"/></svg><span>' + esc(D.firmness.guide) + '</span></p>';
    return h;
  }
  function firmConfirmed(f) {
    var m = mixOf(f) || { key: f, mix: '', desc: '', mattress: '', topper: '' };
    return '<div class="fdone"><div class="fdl"><span class="fok">' + CHECK + 'Confirmed</span><small>Your firmness mix</small><b>' + esc(m.key) + '</b><i>' + esc(m.mix) + '</i><p>' + esc(m.desc) + '</p><button class="btn s" data-fchange="1">Change firmness mix</button></div><div class="fdr cdr">' + mixVisual(m, 'big') + '</div></div>';
  }
  function firmPickNow() { return S.firmPick || null; }
`;

const NEW_VIEWS = `  function finishView() {   // COVER FINISH, the fifth native option: Separate Covers (recommended construction) or One Shared Cover (alternative preference)
    if (S.finish && !S.edit.finish) { var f0 = S.finish;
      return cosmosWrap('Cover Finish confirmed', doneCard('cover finish', f0.name, f0.tag, esc(f0.body), '<span class="cpic fin" style="background-image:url(' + esc(f0.img) + ')" role="img" aria-label="' + esc(f0.name) + '"></span>', 'finish', 'Change Cover Finish')); }
    var pk = S.pick.finish;
    return cosmosWrap('One cover or two?', '<div class="fins">' + D.finishes.map(function (f, i) { var on = pk && pk.i === i;
      return '<button class="fincard' + (i === 0 ? ' rec' : '') + '" data-finish="' + i + '" aria-pressed="' + on + '"' + (on ? ' data-cc="1"' : '') + '>' + (on ? '<span class="chosen">' + CHECK + 'Selected</span>' + CTC : '') + '<span class="pic" style="background-image:url(' + esc(f.img) + ')"></span><span class="tg">' + esc(f.tag) + '</span><span class="nm">' + esc(f.name) + '</span><span class="ds">' + esc(f.body) + '</span></button>'; }).join('') + '</div><p class="fnote fin">' + esc(D.finishNote) + '</p>');
  }
  function customView() {   // EXPLORE / CUSTOM MADE (v4): the figure is the product of the shop's own purchasable options, validated by the build
    var C = D.custom, n = C.counts, tot = n.reduce(function (a, b) { return a * b; }, 1), T = tot.toLocaleString('en-GB');
    return '<div class="cmade"><div class="cmn"><b>' + T + '</b><span>configurations, each one made to order</span></div><div class="cmf" role="img" aria-label="' + C.factors.map(function (f, i) { return n[i] + ' ' + f[0]; }).join(' times ') + ' equals ' + T + ' configurations">' +
      C.factors.map(function (f, i) { return (i ? '<i aria-hidden="true">×</i>' : '') + '<span><b>' + n[i] + '</b><small>' + esc(f[0]) + '</small></span>'; }).join('') + '<i aria-hidden="true">=</i><span class="tot"><b>' + T + '</b><small>Configurations</small></span></div>' +
      '<p class="cml">' + esc(C.lead) + '</p><p class="cmq">' + esc(C.tag2) + '</p><p class="cmno">' + esc(C.note) + '</p><div class="cstart"><button class="btn cgo" data-go="0">Start your configuration <i aria-hidden="true">&rarr;</i></button></div></div>';
  }
`;

const FINISH_ICON = `    finish: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="12" width="17" height="7" rx="2"/><rect x="4.5" y="6" width="15" height="5" rx="1.8"/><path d="M8 15.5h8" opacity=".6"/></svg>',
    review: '<svg`;

export const TV_PATCHES = ({ topics }) => [
  /* identity and configuration */
  ['header', '/* Botanic Experience: the television for the Ecwid product page (tools/build-experience.mjs, 52ba667316).', '/* Botanic Dual Plush Experience: the television for the Ecwid product page (botanic-dual-plush/experience/build.mjs, __DPVER__; derived from Botanic 52ba667316).'],
  ['config', 'version: "52ba667316", products: [876405767]', 'version: "__DPVER__", model: "botanic-dual-plush", products: [881185369]'],
  ['logos version', "?v=52ba667316'", "?v=__DPVER__'"],
  /* the selection laws: five choices */
  ['rules order', "var ORDER = [['size', 'Size'], ['firmness', 'Firmness'], ['depth', 'Depth'], ['cover', 'Cover']];\n  var ORDER_SHOP = [ORDER[0], ORDER[2], ORDER[1], ORDER[3]];   // Size, Depth, Firmness, Cover",
    "var ORDER = [['size', 'Size'], ['firmness', 'Firmness'], ['depth', 'Depth'], ['cover', 'Covers'], ['finish', 'Cover Finish']];\n  var ORDER_SHOP = [ORDER[0], ORDER[2], ORDER[1], ORDER[3], ORDER[4]];   // Size, Depth, Firmness, Covers, Cover Finish (the shop's own order)"],
  ['state', 'cover: null, pick: {}', 'cover: null, finish: null, pick: {}'],
  ['steps', /  var STEPS = \[\n[\s\S]*?\n  \];/, NEW_STEPS],
  ['nch', '  var TVORDER = DDRules.ORDER_SHOP;', '  var NCH = STEPS.length - 1;   // the number of choices (5); the last step is the review\n  var TVORDER = DDRules.ORDER_SHOP;'],
  ['stepmap', "cover: ['covers', 'choose'], review: ['delivery', 'yours'] };", "cover: ['covers', 'choose'], finish: ['covers', 'finish'], review: ['delivery', 'yours'] };"],
  ['stepinfo', /STEPINFO = \{ size: \[\],[^\n]*review: \[\] \};/,
    "STEPINFO = { size: [], depth: [['height', 'why']], firmness: [['firmness', 'mixlogic'], ['firmness', 'related'], ['firmness', 'regulation']], cover: [['covers', 'care'], ['covers', 'warranty'], ['covers', 'system']], finish: [['covers', 'finishwhy']], review: [] };"],
  ['topic colours', /  var TC = \{ discover:[^\n]*\};/, '  var TC = ' + JSON.stringify(topics).replace(/"/g, "'").replace(/,/g, ', ').replace(/:/g, ': ') + ';'],
  ['selOf', "cover: S.cover ? { key: S.cover.i, label: SHORT[S.cover.i] } : null }; }", "cover: S.cover ? { key: S.cover.i, label: SHORT[S.cover.i] } : null, finish: S.finish ? { key: S.finish.i, label: S.finish.short } : null }; }"],
  ['valueOf', "    if (id === 'cover') return S.cover ? SHORT[S.cover.i] : null;", "    if (id === 'cover') return S.cover ? SHORT[S.cover.i] : null;\n    if (id === 'finish') return S.finish ? S.finish.short : null;"],
  /* depth: two depths in true proportion 23 : 28 */
  ['depth scale', 'kk = cm / 26', 'kk = cm / 28'],
  ['depth aria', 'aria-label="Mattress, \' + cm + \' cm high"', 'aria-label="Mattress and topper, \' + cm + \' cm in all"'],
  ['depth view', "cosmosWrap('Three depths, drawn in true proportion', '<div class=\"dc cz3\">'", "cosmosWrap('Two depths, drawn in true proportion', '<div class=\"dc cz2\">'"],
  /* the bar: the signature button, five choices */
  ['bar sig', "'<button class=\"ch' + (c.panels.some(", "'<button class=\"ch' + (c.sig ? ' sig' : '') + (c.panels.some("],
  ['bar i<4', 'i < 4', 'i < NCH', 4],
  ['bar i===4', 'i === 4', 'i === NCH'],
  ['nDone0', 'STEPS.slice(0, 4)', 'STEPS.slice(0, NCH)'],
  ['rail of 4', "nDone0() + ' of 4 chosen'", "nDone0() + ' of ' + NCH + ' chosen'"],
  ['ignition segments', 'for (var k2 = 0; k2 < 4; k2++)', 'for (var k2 = 0; k2 < NCH; k2++)'],
  ['stand-in standard view (never called on the shop: H.classic shows the real page); no Original options inside', /  var NAT = \{ depth: \[.*\]\] \};\n/, '  var NAT = { depth: [], firmness: [] };   // stand-in only; the shop page is the standard view\n'],
  ['inherited body-measure helpers: kept intact for the shared engine, but no Dual Plush view renders a measurement field', '  var WMAX = 180;   // owner, 16 Nov IX: the body-weight scale ends at 180 kg', '  var WMAX = 180;   // inherited helper only: no Dual Plush view renders a measurement field, nothing is measured or sent'],
  ['gauge', "var nOn = ['size', 'depth', 'firmness', 'cover'].filter(chosen).length;", "var nOn = STEPS.slice(0, NCH).map(function (x) { return x.id; }).filter(chosen).length;"],
  ['gauge full', 'nOn === 4', 'nOn === NCH', 2],
  ['gauge aria', "' of 4 choices made\">'", "' of ' + NCH + ' choices made\">'"],
  ['gauge dots', '[0, 1, 2, 3].map(function (i) {', 'STEPS.slice(0, NCH).map(function (x, i) {'],
  ['gauge label', "' of 4</span><span>'", "' of ' + NCH + '</span><span>'"],
  ['coach review', '<button class="coach ok" data-go="4">', '<button class="coach ok" data-go="\' + NCH + \'">'],
  ['coach start', 'var i = S.step; if (i > 3) return; var to = nextUnchosen(); if (to < 0) to = 4;', 'var i = S.step; if (i > NCH - 1) return; var to = nextUnchosen(); if (to < 0) to = NCH;'],
  ['coach last', 'last = c.to === 4', 'last = c.to === NCH'],
  ['coach of 4', "'Next: ' + (c.to + 1) + ' of 4'", "'Next: ' + (c.to + 1) + ' of ' + NCH"],
  ['url step', 'goStep(Math.min(4, +q[1]))', 'goStep(Math.min(NCH, +q[1]))'],
  /* firmness: the three approved mixes */
  ['firmness views', /  function firmnessView\(\) \{[\s\S]*?\n  function confirmBox\(\) \{/, FIRM_VIEWS + '  function confirmBox() {'],
  ['confirm finish', "else if (pk && k === 'cover') { txt = pk.name; btn = SHORT[pk.i] || 'cover'; }", "else if (pk && k === 'cover') { txt = pk.name; btn = SHORT[pk.i] || 'cover'; }\n    else if (pk && k === 'finish') { txt = btn = pk.short; }"],
  ['confirm noun', "'Choose your ' + k + ', then confirm it here.'", "'Choose your ' + (k === 'finish' ? 'Cover Finish' : k) + ', then confirm it here.'"],
  ['confirm firm text', "'Choose a firmness, then confirm it here.'", "'Choose a firmness mix, then confirm it here.'"],
  ['new views', '  function reviewView() {', NEW_VIEWS + '  function reviewView() {'],
  ['review rows', /    var rows = \[\['Size'[^\n]*\]\];/,
    "    var rows = [['Size', S.size ? S.size.dims[0] + ' × ' + S.size.dims[1] + ' cm' : null, S.size ? inch(S.size.dims[0]) + ' × ' + inch(S.size.dims[1]) + ' in · ' + S.size.name : '', 0], ['Depth', S.depth ? S.depth.cm + ' cm' : null, S.depth ? S.depth.inch.replace(/^cm · /, '') + ' · ' + S.depth.name : '', 1], ['Firmness', S.firmness, S.firmness && mixOf(S.firmness) ? mixOf(S.firmness).mix : '', 2], ['Covers', S.cover ? S.cover.name : null, S.cover ? S.cover.tag : '', 3], ['Cover Finish', S.finish ? S.finish.name : null, S.finish ? S.finish.tag : '', 4]];"],
  ['dispatch', '{ size: sizeView, firmness: firmnessView, depth: depthView, cover: coverView, review: reviewView }', '{ size: sizeView, firmness: firmnessView, depth: depthView, cover: coverView, finish: finishView, review: reviewView }'],
  ['firm wrap', 'Your body sets your firmness', 'Your body sets the regulation'],
  ['icon', "\n    review: '<svg", '\n' + FINISH_ICON],
  /* clicks: the finish cards pick and confirm like every other choice */
  ['click list', '[data-cover],[data-next]', '[data-cover],[data-finish],[data-next]'],
  ['click cc', "else if (d.cover != null) d = { confirm: 'cover' }; }", "else if (d.cover != null) d = { confirm: 'cover' }; else if (d.finish != null) d = { confirm: 'finish' }; }"],
  ['click pickT', '|| d.cover != null) S.pickT = Date.now();', '|| d.cover != null || d.finish != null) S.pickT = Date.now();'],
  ['click pick', "    else if (d.cover != null) S.pick.cover = Object.assign({ i: +d.cover }, D.covers[+d.cover]);", "    else if (d.cover != null) S.pick.cover = Object.assign({ i: +d.cover }, D.covers[+d.cover]);\n    else if (d.finish != null) S.pick.finish = Object.assign({ i: +d.finish }, D.finishes[+d.finish]);"],
  /* the Custom Made view and the Dual Plush hero */
  ['view map', 'hero: heroView, facts: factsView,', 'hero: heroView, custom: customView, facts: factsView,'],
  ['hero title', "title = 'Botanic Original – 100% Organic Latex Mattress'; sub = 'Everything about the mattress, topic by topic.';", "title = D.product.name; sub = 'Everything about the system, topic by topic.';"],
  ['hero film', "filmPanel('Comfortable natural environment', 'Watch the whole film, full screen, with sound.'", "filmPanel('Botanic Dual Plush', 'Watch the Dual Plush film, full screen.'"],
  ['hero button', 'Watch the full video</button>', 'Watch full screen</button>'],
  ['contents', 'Everything about the Botanic, in order.', 'Everything about Botanic Dual Plush, in order.']
];

export const HOST_PATCHES = [
  ['roles', /  var ROLE = \{ size: \/\^\\s\*size\\b\/i, depth: \/depth\|height\/i, firmness: \/firmness\/i, cover: \/cover\/i \};\n  var ROLES = \['size', 'depth', 'firmness', 'cover'\];/,
    "  var ROLE = { size: /^\\s*size\\b/i, depth: /depth|height/i, firmness: /firmness/i, cover: /^\\s*covers?\\b(?!\\s*finish)/i, finish: /cover\\s*finish/i };   // COVERS and COVER FINISH are two options\n  var ROLES = ['size', 'depth', 'firmness', 'cover', 'finish'];"],
  ['firmOf', /  function firmOf\(t\) \{[^\n]*\n/,
    "  function firmOf(t) { t = String(t || ''); return /extra/i.test(t) ? 'Extra Firm + Firm' : /soft/i.test(t) ? 'Medium + Soft' : /firm/i.test(t) ? 'Firm + Medium' : null; }   // the three approved mixes, by the shop's own labels\n"],
  ['shopKey finish', '    var c = coverOf(t); return c < 0 ? null : String(c);', "    if (role === 'finish') return /under\\s+one|one\\s+cover|shared/i.test(t) ? '1' : /separate/i.test(t) ? '0' : null;\n    var c = coverOf(t); return c < 0 ? null : String(c);"],
  ['tvValue finish', '    var k = +key; return D.covers[k]', "    if (role === 'finish') { var f = +key; return D.finishes[f] ? Object.assign({ i: f }, D.finishes[f]) : null; }\n    var k = +key; return D.covers[k]"]
];

/* wording across the engine (texts only; ids, classes and file names are untouched) */
export const TEXT_SWEEP = [
  ['host header', '/* Botanic Experience: the host of the television on the Ecwid product page.', '/* Botanic Dual Plush Experience: the host of the television on the Ecwid product page (inherited unchanged from Botanic, five native options).'],
  ['all four', 'all four choices', 'all five choices', -1],
  ['All four', 'All four choices', 'All five choices', -1],
  ['four choices', 'four choices', 'five choices', -1],
  ['All four chosen', 'All four chosen', 'All five chosen', -1],
  ['mattress alt', 'The Botanic mattress: the quilted cover and the Organic Latex core', 'Botanic Dual Plush: the latex mattress with its separate latex topper', -1],
  ['form model', 'value="Botanic Original"', 'value="Botanic Dual Plush"', -1],
  ['core aria', 'the Botanic latex core', 'the natural latex core', -1],
  ['zones aria', 'the Botanic core', 'the natural latex core', -1],
  ['add the mattress', 'add the mattress to your bag', 'add the system to your bag', -1]
];
