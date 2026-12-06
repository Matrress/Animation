/* The engine patches that turn the Botanic Original television into the Dual Plush television (Revision 01).
   Each entry: [name, anchor (exact string, or RegExp), replacement, expected count (default 1)].
   The build stops when an anchor is not found exactly as often as expected, so a changed source can never be patched silently.
   Revision 01 scope: Select & Buy keeps the compact Botanic architecture (Size, Depth, Firmness, Covers + Review: four steps);
   Covers is two-staged (fabric, then Cover Finish) and the five native options stay in sync. Explore holds two rows:
   WHY DUAL PLUSH? (signature) and nine topics, with Delivery as a small permanent chip; Warranty, Certifications and Origin
   are one QUALITY topic. Nothing in the price path changes; a £0 shop price is never shown as a price. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const FINISH_SVGS = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'finish.svgs.json'), 'utf8');   // the owner's two cover drawings (source/owner-svg), measured + restyled by the scratch tool
const VIEWS = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'views.dp.js'), 'utf8').replace('/*FINISH_SVGS*/null', FINISH_SVGS);

const NEW_STEPS = `  var STEPS = [
    { id: 'size', label: 'Size', q: 'How big is your bed?', sub: 'Choose your size. Every size is shown in centimetres and in inches.', next: 'Depth' },
    { id: 'depth', label: 'Depth', q: 'How deep should your system be?', sub: D.depthSub, next: 'Firmness' },
    { id: 'firmness', label: 'Firmness', q: 'Which firmness mix suits your body?', sub: D.firmness.sub, next: 'Covers' },
    { id: 'cover', label: 'Covers', q: 'Which cover fabric do you prefer?', sub: 'Tap a fabric to see what it does for you.', next: 'Review' },
    { id: 'review', label: 'Review', q: 'Review your order', sub: 'Check your four steps, then add the system to your bag.', next: null }
  ];`;

const FIRM_VIEWS = `  function mixOf(k) { return D.mixes.filter(function (m) { return m.key === k; })[0] || null; }
  function mixVisual(m, cls) {   // the mix as a cross-section: topper over mattress, in the depth chosen (proportions of 28 cm if none yet, no number shown)
    return '<span class="mixv' + (cls ? ' ' + cls : '') + '">' + sysSvg({ flat: true, depth: S.depth, mix: m, ffs: cls ? 15 : 17, id: 'mx' + m.i + (cls ? 'b' : '') }) + '</span>';   // Revision 03: the cross-section, each layer filled and named
  }
  function firmnessView() {   // Dual Plush: the three approved mixes of the shop's FIRMNESS option, composition first, then the recommended range (C1)
    if (S.firmness && !S.firmEdit) return firmConfirmed(S.firmness);
    var pick = S.firmPick, h = '<div class="mixes" role="group" aria-label="Firmness mixes">';
    D.mixes.forEach(function (m) { var on = pick === m.key;
      h += '<button class="mixcard" data-firm="' + esc(m.key) + '" aria-pressed="' + on + '"' + (on ? ' data-cc="1"' : '') + '>' + (on ? '<span class="tick">' + CHECK.replace('width="18" height="18"', 'width="14" height="14"') + '</span>' + CTC : '') +
        '<span class="mxn">' + esc(m.mix) + '</span><span class="nm">' + esc(m.mattress) + ' <i>+</i> ' + esc(m.topper) + '</span><span class="cmp">Mattress ' + esc(m.mattress) + ' · Topper ' + esc(m.topper) + '</span>' + mixVisual(m) + '<span class="rg">' + esc(m.range) + ' <small>(' + esc(m.rangeSt) + ')</small></span><span class="ds">' + esc(m.desc) + '</span>' + (m.mod ? '<span class="md">+£' + m.mod + ' in the shop</span>' : '') + '</button>'; });
    h += '</div><p class="fnote" id="guide"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#45432F" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5v.5" stroke-linecap="round"/></svg><span>' + esc(D.rangeNote) + '</span></p>';
    return h;
  }
  function firmConfirmed(f) {
    var m = mixOf(f) || { key: f, mix: '', desc: '', mattress: '', topper: '', range: '' };
    return '<div class="fdone"><div class="fdl"><span class="fok">' + CHECK + 'Confirmed</span><small>Your firmness mix</small><b>' + esc(m.mix) + '</b><i>' + esc(m.mattress + ' mattress + ' + m.topper + ' topper') + '</i><p>' + esc(m.desc) + ' ' + esc(m.range) + '.</p><button class="btn s" data-fchange="1">Change firmness mix</button></div><div class="fdr cdr">' + mixVisual(m, 'big') + '</div></div>';
  }
  function firmPickNow() { return S.firmPick || null; }
`;

const FINISH_ICON = `    finish: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="12" width="17" height="7" rx="2"/><rect x="4.5" y="6" width="15" height="5" rx="1.8"/><path d="M8 15.5h8" opacity=".6"/></svg>',
    review: '<svg`;
const TRUCK = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/></svg>';

export const TV_PATCHES = ({ topics }) => [
  /* identity and configuration */
  ['header', '/* Botanic Experience: the television for the Ecwid product page (tools/build-experience.mjs, 52ba667316).', '/* Botanic Dual Plush Experience: the television for the Ecwid product page (botanic-dual-plush/experience/build.mjs, __DPVER__; derived from Botanic 52ba667316).'],
  ['config', 'version: "52ba667316", products: [876405767]', 'version: "__DPVER__", model: "botanic-dual-plush", products: [__DPPRODUCTS__]'],
  ['logos version', "?v=52ba667316'", "?v=__DPVER__'"],
  /* the selection laws: five native options (Cover Finish is the fifth), driven by four visual steps */
  ['rules order', "var ORDER = [['size', 'Size'], ['firmness', 'Firmness'], ['depth', 'Depth'], ['cover', 'Cover']];\n  var ORDER_SHOP = [ORDER[0], ORDER[2], ORDER[1], ORDER[3]];   // Size, Depth, Firmness, Cover",
    "var ORDER = [['size', 'Size'], ['firmness', 'Firmness'], ['depth', 'Depth'], ['cover', 'Covers'], ['finish', 'Cover Finish']];\n  var ORDER_SHOP = [ORDER[0], ORDER[2], ORDER[1], ORDER[3], ORDER[4]];   // the shop's five options; the television shows four steps (Covers holds the fabric and the Cover Finish)"],
  ['state', 'cover: null, pick: {}', 'cover: null, finish: null, pick: {}'],
  ['steps', /  var STEPS = \[\n[\s\S]*?\n  \];/, NEW_STEPS],
  ['stepinfo', /STEPINFO = \{ size: \[\],[^\n]*review: \[\] \};/,
    "STEPINFO = { size: [], depth: [['height', 'why']], firmness: [['firmness', 'mixlogic'], ['firmness', 'related'], ['firmness', 'regulation']], cover: [['covers', 'finish'], ['covers', 'fit2'], ['covers', 'care'], ['covers', 'system']], review: [] };"],
  ['topic colours', /  var TC = \{ discover:[^\n]*\};/, '  var TC = ' + JSON.stringify(topics).replace(/"/g, "'").replace(/,/g, ', ').replace(/:/g, ': ') + ';'],
  ['chosen', "function chosen(id) { return S[id] != null; }", "function chosen(id) { return id === 'cover' ? (S.cover != null && S.finish != null) : S[id] != null; }   // Covers is done only when the fabric AND the Cover Finish are confirmed"],
  ['selOf', "cover: S.cover ? { key: S.cover.i, label: SHORT[S.cover.i] } : null }; }", "cover: S.cover ? { key: S.cover.i, label: SHORT[S.cover.i] } : null, finish: S.finish ? { key: S.finish.i, label: S.finish.short } : null }; }"],
  ['valueOf', "    if (id === 'cover') return S.cover ? SHORT[S.cover.i] : null;", "    if (id === 'cover') return S.cover ? SHORT[S.cover.i] + (S.finish ? ' · ' + (S.finish.i ? 'One cover' : 'Separate') : '') : null;"],
  ['no £0 price', "  function shop() { return H.shop(S); }", "  function shop() { var s = H.shop(S); return s && !/[1-9]/.test(String(s.cur || '')) ? null : s; }   // the shop's £0 base price is never shown as a price (Q11)"],
  /* Explore: two rows. WHY DUAL PLUSH? leads (signature), nine topics follow; Delivery is a small permanent chip in the label row */
  ['explore bar', "var ex = '<div class=\"exg\" role=\"group\" aria-label=\"Explore\"><span class=\"glab\">Explore</span>' + EXCH.map(function (c) { return '<button class=\"ch' + (c.panels.some(",
    "var dlv = EXCH.filter(function (c) { return c.id === 'delivery'; })[0];\n    var ex = '<div class=\"exg\" role=\"group\" aria-label=\"Explore\"><span class=\"glab\">Explore</span>' + (dlv ? '<button class=\"dchip\" data-ch=\"delivery\" aria-current=\"' + (S.ch === 'delivery' && !onStep && !S.all) + '\" aria-label=\"Delivery: made to order, 20 days\">" + TRUCK.replace(/"/g, '\\"') + "<span>Delivery</span><b>20 days</b></button>' : '') + EXCH.filter(function (c) { return c.id !== 'delivery'; }).map(function (c) { return '<button class=\"ch' + (c.sig ? ' sig' : '') + (c.panels.some("],
  /* the knowledge of the choices, and the coach after a confirmation (not between the two stages of Covers) */
  ['coach covers', "if ((d.fconfirm || (d.confirm != null && S[d.confirm])) && S.view === 'tv' && guideOn()) startCoach();", "if ((d.fconfirm || (d.confirm != null && S[d.confirm] && !(d.confirm === 'cover' && coverStage() !== 3))) && S.view === 'tv' && guideOn()) startCoach();"],
  ['step question', "else q.innerHTML = '<h1>' + LEAF + '<span>' + fmt(st.q) + '</span></h1><p>' + esc(st.sub) + '</p>';", "else q.innerHTML = '<h1>' + LEAF + '<span>' + fmt(stQ(st)[0]) + '</span></h1><p>' + esc(stQ(st)[1]) + '</p>';"],
  /* firmness: the three approved mixes */
  ['firmness views', /  function firmnessView\(\) \{[\s\S]*?\n  function confirmBox\(\) \{/, FIRM_VIEWS + '  function confirmBox() {'],
  ['confirm stage', "    if (S[k] && !S.edit[k]) return '';", "    if (k === 'cover' && S.cover && !S.edit.cover) k = 'finish';   // Covers, stage 2: the Cover Finish is confirmed here\n    if (S[k] && !S.edit[k]) return '';"],
  ['confirm finish', "else if (pk && k === 'cover') { txt = pk.name; btn = SHORT[pk.i] || 'cover'; }", "else if (pk && k === 'cover') { txt = pk.name; btn = SHORT[pk.i] || 'fabric'; }\n    else if (pk && k === 'finish') { txt = btn = pk.short; }\n    var KN = { cover: 'fabric', finish: 'Cover Finish' }[k] || k;"],
  ['confirm your', "(pk ? 'Your ' + k + ': <b>'", "(pk ? 'Your ' + KN + ': <b>'"],
  ['confirm noun', "'Choose your ' + k + ', then confirm it here.'", "'Choose your ' + KN + ', then confirm it here.'"],
  ['confirm label', "CK + '<span>Confirm ' + k + '</span></button></div>';", "CK + '<span>Confirm ' + KN + '</span></button></div>';"],
  ['confirm firm text', "'Choose a firmness, then confirm it here.'", "'Choose a firmness mix, then confirm it here.'"],
  /* Covers: the inherited fabric view becomes stage 1; stage 2 and the done card are the Dual Plush views */
  ['fabric view', '  function coverView() {', '  function fabricView() {'],
  ['depth cards', "depthSvg(+d.cm, i)", "depthDP(d, i)"],
  ['depth done', "depthSvg(+d.cm, d.i)", "depthDP(d, 'c')"],
  ['depth view', "cosmosWrap('Three depths, drawn in true proportion', '<div class=\"dc cz3\">'", "cosmosWrap('Two depths, mattress and topper in true proportion', '<div class=\"dc cz2\">'"],
  ['new views', '  function reviewView() {', VIEWS + '  function reviewView() {'],
  ['review rows', /    var rows = \[\['Size'[^\n]*\]\];/,
    "    var rows = [['Size', S.size ? S.size.dims[0] + ' × ' + S.size.dims[1] + ' cm' : null, S.size ? inch(S.size.dims[0]) + ' × ' + inch(S.size.dims[1]) + ' in · ' + S.size.name : '', 0], ['Depth', S.depth ? S.depth.cm + ' cm' : null, S.depth ? S.depth.inch.replace(/^cm · /, '') + ' · ' + S.depth.name : '', 1], ['Firmness', S.firmness && mixOf(S.firmness) ? mixOf(S.firmness).mix : S.firmness, S.firmness ? S.firmness.replace(' + ', ' mattress + ') + ' topper' : '', 2], ['Covers', S.cover ? S.cover.name : null, S.cover ? (S.finish ? S.finish.name + ' · ' + S.finish.tag : 'Cover Finish still to choose') : '', 3]];"],
  ['review system', "    var sh = shop(); if (sh) h += '<div class=\"prbox\">", "    var sh = shop(); h += '<div class=\"rvb\"><div class=\"rvsys\"><span class=\"k\">Your system</span>' + sysSvg(mySys({ w: 230, k: 4, id: 'rv' })) + '</div>'; if (sh) h += '<div class=\"prbox\">"],
  ['review close', "    h += '<p class=\"facts\">' + D.reviewFacts", "    h += '</div><p class=\"facts\">' + D.reviewFacts"],
  ['hero wordmark', "(p.kind === 'hero' ? wordSvg(D.bioMark, 'qmark') + '<span class=\"cmtag\">Custom Made</span>' : '')", "(p.kind === 'hero' ? wordSvg(D.bioMark, 'qmark') + '<span class=\"cmtag\">Custom Made</span><span class=\"dpmark\" aria-hidden=\"true\"><b>BOTANIC</b><i>DUAL<svg viewBox=\"0 0 28 20\"><g transform=\"rotate(-28 14 10)\"><path d=\"M2 16C2 7 8 3 26 3C26 12 19 16 2 16Z\" fill=\"#CACA4A\"/></g></svg>PLUSH</i></span>' : '')"],
  ['dispatch', '{ size: sizeView, firmness: firmnessView, depth: depthView, cover: coverView, review: reviewView }', '{ size: sizeView, firmness: firmnessView, depth: depthView, cover: coverView, finish: coverView, review: reviewView }'],
  ['firm wrap', 'Your body sets your firmness', 'Your body sets the starting point'],
  ['icon', "\n    review: '<svg", '\n' + FINISH_ICON],
  /* clicks: the Cover Finish cards pick and confirm like every other choice */
  ['click list', '[data-cover],[data-next]', '[data-cover],[data-finish],[data-next]'],
  ['click cc', "else if (d.cover != null) d = { confirm: 'cover' }; }", "else if (d.cover != null) d = { confirm: 'cover' }; else if (d.finish != null) d = { confirm: 'finish' }; }"],
  ['click pickT', '|| d.cover != null) S.pickT = Date.now();', '|| d.cover != null || d.finish != null) S.pickT = Date.now();'],
  ['click pick', "    else if (d.cover != null) S.pick.cover = Object.assign({ i: +d.cover }, D.covers[+d.cover]);", "    else if (d.cover != null) S.pick.cover = Object.assign({ i: +d.cover }, D.covers[+d.cover]);\n    else if (d.finish != null) S.pick.finish = Object.assign({ i: +d.finish }, D.finishes[+d.finish]);"],
  /* Your selection: the first picture is the personalised system (or the cut-out before any choice); a step never shows a loose photograph over the buttons */
  ['mine card', "return '<div class=\"mic' + (ok ? ' ok' : '') + '\"' + (open ? ' data-mgz=\"0\" role=\"button\" tabindex=\"0\" aria-label=\"Enlarge the pictures: your mattress\"' : '') + '><img src=\"' + D.photo + '\"",
    "if (S.depth || S.firmness || S.cover) return '<div class=\"mic sysm' + (ok ? ' ok' : '') + '\">' + sysSvg(mySys({ w: 168, k: 3.2, id: 'mi', lab: false })) + (ok ? '<span class=\"rdy\">' + CHECK.replace('width=\"18\" height=\"18\"', 'width=\"14\" height=\"14\"') + 'Ready</span>' : '') + '</div>';\n    return '<div class=\"mic' + (ok ? ' ok' : '') + '\"' + (open ? ' data-mgz=\"0\" role=\"button\" tabindex=\"0\" aria-label=\"Enlarge the pictures: your system\"' : '') + '><img src=\"' + D.photo + '\""],
  ['mine refresh', "if (s0 && s0.__ok !== ok) { s0.__ok = ok; s0.innerHTML = mattressCard(true); }", "var sk = ok + '|' + sysKey(); if (s0 && s0.__ok !== sk) { s0.__ok = sk; s0.innerHTML = mattressCard(true); if (inSelect()) mgGo(0, true); }"],
  /* Revision 04 (owner's rule, never two of the same on one screen): the picture in Your selection is never one that the open screen already shows;
     it moves on to the next picture of the gallery that the screen does not use. */
  ['std api', 'H.attach({ S: S, draw: draw, drawPrice: drawPrice, D: D });', 'H.attach({ S: S, draw: draw, drawPrice: drawPrice, D: D, art: stdArt, pick: stdPick });   // Revision 04: the standard module asks for the drawings and the pickers'],
  ['mine unique', "    if (ix < 0) MG.forEach(function (m, j) { if (m.key === S.ch && ix < 0) ix = j + 1; });\n    return ix;\n  }",
    "    if (ix < 0) MG.forEach(function (m, j) { if (m.key === S.ch && ix < 0) ix = j + 1; });\n" +
    "    var used = {}; R.querySelectorAll('img').forEach(function (im) { if (!im.closest('#mi,#mgz')) used[im.getAttribute('src')] = 1; });\n" +
    "    if (ix > 0 && used[MG[ix - 1].url]) { var k0 = ix; ix = -1; for (var t = 1; t < MG.length && ix < 0; t++) { var j2 = (k0 - 1 + t) % MG.length; if (!used[MG[j2].url]) ix = j2 + 1; } }\n" +
    "    return ix;\n  }"],
  ['mine topic',"else if (sig !== mgLast) { mgLast = sig; var ix = mgFor(); if (ix >= 0) mgGo(ix, true); }", "else if (sig !== mgLast) { mgLast = sig; var ix = inSelect() ? 0 : mgFor(); mgGo(ix >= 0 ? ix : 0, true); }"],
  /* the Custom Made, pillars, WHY, QUALITY and zone views; the Dual Plush hero */
  ['step count', "Step ' + (S.step + 1) + ' of ' + STEPS.length + '  ·  ' + st.label", "' + (S.step < STEPS.length - 1 ? 'Step ' + (S.step + 1) + ' of ' + (STEPS.length - 1) + '  ·  ' : '') + st.label"],   // four steps and the review: 'Step 4 of 4', then 'Review'
  ['view map', 'hero: heroView, facts: factsView,', 'hero: heroView, custom: customView, pillars: pillarsView, quality: qualityView, why: function () { return whyView(p); }, zonesdp: function () { return zonesDpView(p); }, dpf: function () { return dpfView(p); }, whyland: function () { return whylandView(p); }, facts: factsView,'],
  ['why sub', "if (p.kind === 'points' || p.kind === 'zones' || p.kind === 'certs'", "if (p.kind === 'why' || p.kind === 'quality' || p.kind === 'whyland') sub = p.sub || (c.head && c.head.sub);\n    if (p.kind === 'dpf') sub = p.slogan;\n    if (p.kind === 'points' || p.kind === 'zones' || p.kind === 'certs'"],
  /* QUALITY: Warranty, Certifications and Origin, one topic */
  ['quality conditions', "'warranty/conditions'", "'quality/conditions'", 3],
  ['quality durability', "if (key === 'warranty/cover')", "if (key === 'quality/warranty')"],
  /* Revision 03: the page opens on WHY DUAL PLUSH? (the film and the logic of the model); a part can carry its own film (Origin: latex milk to foam) */
  ['landing', "ch: 'discover', pn: 'intro'", "ch: 'why', pn: 'concept'"],
  ['part film', "var t = FT[c.id] || [c.media, '']; return filmPanel(t[0], t[1], film(D.videos && D.videos[c.id]), '', 'Short loop'); }", "var vk = (panel() && panel().video) || c.id, t = FT[vk] || [c.media, '']; return filmPanel(t[0], t[1], film(D.videos && D.videos[vk]), '', 'Short loop'); }"],
  ['quality film', "var FT = { benefits:", "var FT = { quality: ['Durability Pressure Test', 'Small visual proof of resilience, pressure response and long-term material stability.'], benefits:"],
  ['hero title', "title = 'Botanic Original – 100% Organic Latex Mattress'; sub = 'Everything about the mattress, topic by topic.';", "title = D.product.name; sub = 'Everything about the system, topic by topic.';"],
  ['hero film', "filmPanel('Comfortable natural environment', 'Watch the whole film, full screen, with sound.'", "filmPanel('Botanic Dual Plush', 'Watch the Dual Plush film, full screen.'"],
  ['hero button', 'Watch the full video</button>', 'Play the preview full screen</button><button class="btn s fullbtn ytbtn" type="button" data-playfull="youtube">Watch the full film on YouTube</button>'],
  ['hero film note', "'Watch the Dual Plush film, full screen.'", "'A short preview here. The full film opens from YouTube only when you ask for it.'"],
  /* Revision 07: the full film (A002) lives on YouTube. Nothing is loaded until the customer asks; the film opens in the same full-screen layer
     with the privacy-enhanced player, and a plain link to YouTube is always shown beside it, in case the shop blocks embedded players. */
  ['full film open', "    var u = D.videos && D.videos[key], m = $('#vmodal'), v = $('#vfull'); if (!u || !m || !v) return;\n    v.src = u;",
    "    var u = D.videos && D.videos[key], m = $('#vmodal'), v = $('#vfull'); if (!u || !m || !v) return;\n    if (/^yt:/.test(u)) {\n      var yid = u.slice(3), yb = m.querySelector('.ytbox'); if (yb) yb.remove();\n      yb = document.createElement('div'); yb.className = 'ytbox';\n      yb.innerHTML = '<iframe src=\"https://www.youtube-nocookie.com/embed/' + yid + '?autoplay=1&rel=0&playsinline=1\" title=\"Botanic Dual Plush: the full film\" allow=\"autoplay; encrypted-media; picture-in-picture; fullscreen\" allowfullscreen referrerpolicy=\"strict-origin-when-cross-origin\"></iframe><a class=\"ytl\" href=\"https://www.youtube.com/watch?v=' + yid + '\" target=\"_blank\" rel=\"noopener\">Open the film on YouTube</a>';\n      v.hidden = true; m.appendChild(yb); m.hidden = false; W.classList.add('vopen');\n      var yrf = m.requestFullscreen || m.webkitRequestFullscreen; if (yrf) { try { var yr = yrf.call(m); if (yr && yr.catch) yr.catch(function () {}); } catch (yx) {} }\n      try { m.scrollIntoView({ block: 'start' }); } catch (ys) {}\n      var yc = m.querySelector('.vclose'); if (yc) yc.focus(); return;\n    }\n    v.hidden = false; v.src = u;"],
  ['full film close', "    v.pause(); v.removeAttribute('src'); try { v.load(); } catch (x) {} m.hidden = true;", "    var yb = m.querySelector('.ytbox'); if (yb) yb.remove(); v.hidden = false;\n    v.pause(); v.removeAttribute('src'); try { v.load(); } catch (x) {} m.hidden = true;"],
  ['contents', 'Everything about the Botanic, in order.', 'Everything about Botanic Dual Plush, in order.'],
  ['stand-in standard view (never called on the shop: H.classic shows the real page); no Original options inside', /  var NAT = \{ depth: \[.*\]\] \};\n/, '  var NAT = { depth: [], firmness: [] };   // stand-in only; the shop page is the standard view\n'],
  ['inherited body-measure helpers: kept intact for the shared engine, but no Dual Plush view renders a measurement field', '  var WMAX = 180;   // owner, 16 Nov IX: the body-weight scale ends at 180 kg', '  var WMAX = 180;   // inherited helper only: no Dual Plush view renders a measurement field, nothing is measured or sent'],
  /* Revision 06, point 5: the Standard Module is what loads first; the Compact Module (the television) is the visitor's option. ?view=tv opens the compact one. */
  ['standard first', "var S = { promo: 10, view: 'tv',", "var S = { promo: 10, view: 'std',"],
  ['collapse state', "  window.__ignite = function () { ignite(true); };", "  window.__ignite = function () { ignite(true); };\n  R.addEventListener('toggle', function (e) { var t = e.target; if (t && t.classList && t.classList.contains('dq') && t.dataset.dq) { S.dq = S.dq || {}; S.dq[t.dataset.dq] = t.open; } }, true);   // Revision 06: the open collapse menus survive a redraw"],
  ['finish lead', "read: function () { return readerView(p); }, article:", "read: function () { return finLead(p) + readerView(p); }, article:"],
  ['view tv url', "if (/view=std/.test(location.search)) S.view = 'std';", "if (/view=std/.test(location.search)) S.view = 'std'; if (/view=tv/.test(location.search)) S.view = 'tv';"],
];

const STD_HOST = "  /* ===== Revision 04: THE LIVE LAYER OF THE STANDARD MODULE. The shop's description holds the text; the television (already on the page)\n     fills its drawings and pickers, keeps them in step with the shop's own dropdowns, and, when the customer opens a dropdown beside the text,\n     brings the topic of that choice into view. A picker never orders anything: it sets the shop's dropdown, as the customer would. ===== */\n  var stdFam = null, stdSig = '';\n  var STD_SEC = { size: 'bdp-size', depth: 'bdp-depth', firmness: 'bdp-firmness', cover: 'bdp-covers', finish: 'bdp-finish' };\n  function stdTop() { return doc.getElementById('bdp-top'); }\n  function stdLive(force) {\n    var top = stdTop(); if (!top || !A || !A.art || !A.pick) return;\n    if (!top.__ddw) { top.__ddw = 1; top.addEventListener('click', stdClick); }\n    top.classList.add('dd-live');\n    var sig = JSON.stringify(readShop()) + '|' + stdFam;\n    if (!force && sig === stdSig && top.__ddd) return; stdSig = sig; top.__ddd = 1;\n    var a = top.querySelectorAll('[data-dd-art]'), i, h;\n    for (i = 0; i < a.length; i++) { try { h = A.art(a[i].getAttribute('data-dd-art')); } catch (e) { h = ''; } if (h) { a[i].innerHTML = h; a[i].classList.add('on'); } }\n    var p = top.querySelectorAll('[data-dd-pick]');\n    for (i = 0; i < p.length; i++) { try { h = A.pick(p[i].getAttribute('data-dd-pick'), { fam: stdFam }); } catch (e) { h = ''; } if (h) { p[i].innerHTML = h; p[i].classList.add('on'); } }\n  }\n  function setNative(r, k) {\n    var sel = selectFor(r); if (!sel) return false;\n    for (var i = 0; i < sel.options.length; i++) if (shopKey(r, txt(sel.options[i])) === k && !sel.options[i].disabled) { if (sel.selectedIndex !== i) { sel.selectedIndex = i; fire(sel, 'input'); fire(sel, 'change'); } return true; }\n    return false;\n  }\n  function stdOff() { var b = doc.getElementById('bdp-bar'); return (b ? b.offsetHeight : 0) + 18; }\n  function stdScrollTo(el) { if (!el) return; var y = el.getBoundingClientRect().top + (global.pageYOffset || 0) - stdOff(); try { global.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); } catch (e) { global.scrollTo(0, Math.max(0, y)); } }\n  function stdOpen(el) { for (var e = el; e && e !== doc.body; e = e.parentNode) if (e.tagName === 'DETAILS') e.open = true;\n    if (el && el.classList && el.classList.contains('bdp-tw')) { var dd = el.querySelector(':scope > details'); if (dd) dd.open = true; } }   // Revision 07: a preview card (film or photograph) sits outside its section; opening the card's id opens the section below it\n  function stdJump(id) { var el = doc.getElementById(id); if (!el) return; stdOpen(el); stdScrollTo(el); stdHit(el); }\n  function stdHit(el) { el.classList.add('dd-hit'); clearTimeout(el.__hit); el.__hit = setTimeout(function () { el.classList.remove('dd-hit'); }, 1700); }\n  function stdClick(e) {\n    var t = e.target && e.target.closest ? e.target.closest('[data-pk],[data-dd-jump],[data-dd-top],[data-dd-compact],[data-dd-yt]') : null; if (!t) return;\n    if (t.hasAttribute('data-dd-jump')) { e.preventDefault(); stdJump(t.getAttribute('data-dd-jump')); return; }\n    if (t.hasAttribute('data-dd-top')) { e.preventDefault(); stdScrollTo(doc.getElementById('bdp-top-head')); return; }\n    if (t.hasAttribute('data-dd-compact')) { e.preventDefault(); tvOn(); return; }\n    if (t.hasAttribute('data-dd-yt')) {   // Revision 07: the full film loads only now, in the privacy-enhanced player; the plain YouTube link stays under it in case the shop blocks embedded players\n      e.preventDefault(); var yid = t.getAttribute('data-dd-yt'), yb = doc.createElement('div'); yb.className = 'bdp-ytp';\n      yb.innerHTML = '<iframe src=\"https://www.youtube-nocookie.com/embed/' + yid + '?autoplay=1&rel=0&playsinline=1\" title=\"Botanic Dual Plush: the full film\" allow=\"autoplay; encrypted-media; picture-in-picture; fullscreen\" allowfullscreen referrerpolicy=\"strict-origin-when-cross-origin\"></iframe><a href=\"https://www.youtube.com/watch?v=' + yid + '\" target=\"_blank\" rel=\"noopener\">Open the film on YouTube</a>';\n      t.parentNode.replaceChild(yb, t); return;\n    }\n    var r = t.getAttribute('data-pk'), k = t.getAttribute('data-k');\n    if (r === 'fam') { stdFam = k; stdLive(true); return; }\n    if (setNative(r, k)) schedule();\n  }\n  /* the customer opens a dropdown beside the text: the topic of that choice comes into view, open, and answers the choice being made */\n  function stdFocus(e) {\n    if (!doc.documentElement.classList.contains('ddtv-classic')) return;\n    var o = e.target && e.target.closest ? e.target.closest('.details-product-option') : null; if (!o || !stdTop()) return;\n    var t = txt(o.querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label'));\n    for (var r in ROLE) if (ROLE[r].test(t)) {\n      var el = doc.getElementById(STD_SEC[r]); if (!el) return;\n      if (stdFocus.r === r && Date.now() - stdFocus.t < 1500) return; stdFocus.r = r; stdFocus.t = Date.now();\n      stdOpen(el); var rc = el.getBoundingClientRect(), vh = global.innerHeight || 800;\n      if (rc.top < stdOff() - 4 || rc.top > vh * 0.4) stdScrollTo(el);\n      stdHit(el); return;\n    }\n  }\n";
export const HOST_PATCHES = [
  ['roles', /  var ROLE = \{ size: \/\^\\s\*size\\b\/i, depth: \/depth\|height\/i, firmness: \/firmness\/i, cover: \/cover\/i \};\n  var ROLES = \['size', 'depth', 'firmness', 'cover'\];/,
    "  var ROLE = { size: /^\\s*size\\b/i, depth: /depth|height/i, firmness: /firmness/i, cover: /^\\s*covers?\\b(?!\\s*finish)/i, finish: /cover\\s*finish/i };   // COVERS and COVER FINISH are two options\n  var ROLES = ['size', 'depth', 'firmness', 'cover', 'finish'];"],
  ['firmOf', /  function firmOf\(t\) \{[^\n]*\n/,
    "  function firmOf(t) { t = String(t || ''); return /extra/i.test(t) ? 'Extra Firm + Firm' : /soft/i.test(t) ? 'Medium + Soft' : /firm/i.test(t) ? 'Firm + Medium' : null; }   // the three approved mixes, by the shop's own labels\n"],
  ['shopKey finish', '    var c = coverOf(t); return c < 0 ? null : String(c);', "    if (role === 'finish') return /under\\s+one|one\\s+cover|shared/i.test(t) ? '1' : /separate/i.test(t) ? '0' : null;\n    var c = coverOf(t); return c < 0 ? null : String(c);"],
  ['tvValue finish', '    var k = +key; return D.covers[k]', "    if (role === 'finish') { var f = +key; return D.finishes[f] ? Object.assign({ i: f }, D.finishes[f]) : null; }\n    var k = +key; return D.covers[k]"],
  ['std live', '  function galScan() {', STD_HOST + '  function galScan() {'],
  ['std schedule', 'pull(); ensureFold(); galScan(); bleed(); }, 80);', 'pull(); ensureFold(); galScan(); stdLive(); bleed(); }, 80);'],
  ['std focus on', "    doc.addEventListener('change', onNativeChange, true);", "    doc.addEventListener('change', onNativeChange, true); doc.addEventListener('focusin', stdFocus, true); doc.addEventListener('pointerdown', stdFocus, true);"],
  ['std focus off', "doc.removeEventListener('change', onNativeChange, true);", "doc.removeEventListener('change', onNativeChange, true); doc.removeEventListener('focusin', stdFocus, true); doc.removeEventListener('pointerdown', stdFocus, true);"],
  /* inherited flaw (Botanic): every redraw in the standard view (a dropdown changed, the price arrived) scrolled the page back to the top box;
     now only the step into the standard view scrolls there */
  ['std no jump', "  function classic() {\n    if (!host) return;", "  function classic() {\n    if (!host) return; var wasStd = doc.documentElement.classList.contains('ddtv-classic') || !classic.done; classic.done = true;   /* the page's first draw is the start, not a step: no scrolling */"],
  /* Revision 05: the gallery slides carry their own script-free lightbox (details/summary) for visitors without the television; when the television is on the page
     it opens its richer one (arrows, keys, swipe), so the summary must not also toggle its details */
  ['std gallery summary', "var s = e.target.closest ? e.target.closest('.dd-gal__s') : null; if (!s) return; var i = 0;", "var s = e.target.closest ? e.target.closest('.dd-gal__s') : null; if (!s) return; if (e.target.closest('summary')) e.preventDefault(); var i = 0;"],
  /* Revision 06, point 5: the two views are the Standard Module (first) and the Compact Module; wording and a slim switch bar */
  ['info wording', "    var tv = '<div class=\"ddtv-info__c\"><b>Optimised Preview</b>The modern, guided way: explore the information and make your choices in one screen.</div>',\n        sd = '<div class=\"ddtv-info__c\"><b>Standard Product View</b>The familiar page: dropdown selectors beside the text and all the information in menus.</div>';\n    return '<p class=\"ddtv-info__h\">' + (inStd ? 'You are in the Standard Product View' : 'Two ways to view this mattress') + '</p><div class=\"ddtv-info__g\">' + (inStd ? sd + tv : tv + sd) + '</div><p>' + BOTH + '</p>';",
   "    if (inStd) return '<div class=\"ddtv-sw__t\"><p class=\"ddtv-info__h\">You are in the Standard Module</p><p>The full page: every detail, every question in a menu and the drop-down selectors beside the text. Prefer a quicker, guided screen? The Compact Module shows the same mattress and the same choices in one screen.</p></div>';\n    var tv = '<div class=\"ddtv-info__c\"><b>Compact Module</b>The quick, guided way: explore the information and make your choices in one screen.</div>',\n        sd = '<div class=\"ddtv-info__c\"><b>Standard Module</b>The full page: drop-down selectors beside the text and all the information in menus.</div>';\n    return '<p class=\"ddtv-info__h\">You are in the Compact Module</p><div class=\"ddtv-info__g\">' + tv + sd + '</div><p>' + BOTH + '</p>';"],
  ['switch bar css', "    'html.ddtv-classic #ddtv-info{display:none!important}' +", "    'html.ddtv-classic #ddtv-info{display:none!important}' +\n    '#ddtv-backbox.ddtv-info{display:flex!important;flex-wrap:wrap!important;align-items:center!important;justify-content:space-between!important;gap:10px 22px!important;margin:6px 0 18px!important;padding:14px 18px!important}#ddtv-backbox .ddtv-sw__t{flex:1 1 360px;min-width:0}#ddtv-backbox .ddtv-sw__t p{margin:0 0 4px!important;line-height:1.5!important}#ddtv-backbox .ddtv-info__a{margin:0!important;flex:0 0 auto}#ddtv-backbox .ddtv-info__h{margin:0 0 4px!important}' +"],
  ['compact first ignition', "    if (A) { A.S.view = 'tv'; A.draw(); }\n    ensureFold();\n  }", "    if (A) { A.S.view = 'tv'; A.draw(); }\n    ensureFold();\n    try { var hy = host ? host.getBoundingClientRect().top + (global.pageYOffset || 0) : 0; global.scrollTo(0, Math.max(0, hy - 8)); } catch (e) { /* the page stays where it is */ }   /* the Compact Module opens at its own top, wherever the visitor was in the Standard Module */\n    /* the television's start-up plays the first time the visitor opens the Compact Module (never in automated browsers or with ?ignite=0) */\n    if (!ignited && !(global.navigator && global.navigator.webdriver) && !/ignite=0/.test(global.location.search)) { ignited = true; try { global.__ignite && global.__ignite(); } catch (e) { /* the module simply opens without it */ } }\n  }"],
  ['std no jump 2', "    try { global.scrollTo && global.scrollTo(0, Math.max(0, (doc.getElementById('ddtv-backbox')", "    if (!wasStd) try { global.scrollTo && global.scrollTo(0, Math.max(0, (doc.getElementById('ddtv-backbox')"]
];

/* wording across the engine (texts only; ids, classes and file names are untouched) */
export const TEXT_SWEEP = [
  ['compact module label', 'Optimised Preview', 'Compact Module', -1],
  ['standard module label', 'Standard Product View', 'Standard Module', -1],
  ['host header', '/* Botanic Experience: the host of the television on the Ecwid product page.', '/* Botanic Dual Plush Experience: the host of the television on the Ecwid product page (inherited unchanged from Botanic, five native options).'],
  ['mattress alt', 'The Botanic mattress: the quilted cover and the Organic Latex core', 'Botanic Dual Plush: the latex mattress with its separate latex topper', -1],
  ['form model', 'value="Botanic Original"', 'value="Botanic Dual Plush"', -1],
  ['core aria', 'the Botanic latex core', 'the natural latex core', -1],
  ['zones aria', 'the Botanic core', 'the natural latex core', -1],
  ['add the mattress', 'add the mattress to your bag', 'add the system to your bag', -1],
  ['four choices', 'four choices', 'four steps', -1],
  ['All four', 'All four choices', 'All four steps', -1],
  ['All four chosen', 'All four chosen', 'All four steps done', -1]
];
