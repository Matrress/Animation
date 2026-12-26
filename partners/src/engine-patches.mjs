/* Partners' counted patches of the shared V3 engine (botanic-dual-plush/v3/src/engine.js). The engine file itself is never edited. */
import fs from 'node:fs';
import { LIVE_FN } from './live-figure.mjs';
import { DUO_FN } from './duo-figure.mjs';
import { NOTE_FN } from './notes.mjs';
import { TOUCH_FN } from './touch.mjs';
const PAIR = fs.readFileSync(new URL('./pair-step.js', import.meta.url), 'utf8') + fs.readFileSync(new URL('./touch-view.js', import.meta.url), 'utf8');
const HERO = "'<div class=\"pvw\" style=\"left:' + u(O.video.x - 26) + ';top:' + u(O.video.y - 104) + '\">' + btn('heroPhoto', a({ k: 'study', i: 0 }) + ' aria-label=\"A Closer Look: ' + esc(C.studies[0].title) + '\"', '<img src=\"' + O.heroPhoto + '\" alt=\"' + esc(O.heroAlt || '') + '\" draggable=\"false\" fetchpriority=\"high\">' + notes({ w: 635, h: 421, notes: O.heroNotes }, esc) + '<span class=\"hch\">' + esc(O.touch) + '</span>') + '</div></section>'";
const DUOS = String.raw`      if (f.duos) return '<div class="fig dbx n' + f.duos.length + (f.one ? ' one' : '') + (f.col ? ' col' : '') + (f.h > 400 ? ' big' : '') + ' ' + (cls || '') + '" role="group" aria-label="' + esc(alt || '') + '" style="width:' + u(f.w) + ';height:' + u(f.h) + '">' + f.duos.map(function (d) { return '<figure>' + duo(d.o, esc) + (d.t ? '<figcaption><b>' + esc(d.t) + '</b>' + (d.s ? '<small>' + esc(d.s) + '</small>' : '') + '</figcaption>' : '') + '</figure>'; }).join('') + (f.foot ? '<p class="dft">' + f.foot.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</p>' : '') + '</div>';
`;

export function patchEngine(e, once) {
  e = once(e, 'var D18 = __D18__;', 'var D18 = { covers: (C.coverTex || []).map(function (s) { return { img: s }; }) };', 'd18');
  e = once(e, '__FIN__', 'null', 'fin');
  e = once(e, "      if (at.k === 'classic') { if (H.classic) H.classic(); return; }",
    "      if (at.k === 'contact') { if (M.contactUrl) window.open(M.contactUrl, '_blank', 'noopener'); return; }\n" +
    "      if (at.k === 'external') { if (/^https:\\/\\/divinedunlop\\.com\\//.test(at.url || '')) window.open(at.url, '_blank', 'noopener'); return; }\n" +
    "      if (at.k === 'film') at = { k: 'home' };   /* Partners has no full film */\n" +
    "      if (at.k === 'classic') { if (H.classic) H.classic(); return; }", 'contact + external routes');
  /* the Overview */
  e = once(e, "btn('fb dk', 'data-film', IC.pl + 'Watch the Full Film') + btn('fb ed', a(O.deeper), 'Explore Deeper<span class=\"ec\">' + IC.ch + '</span>') + '</div>' +", "btn('fb ed', a(O.filmTo), esc(O.filmLabel) + '<span class=\"ec\">' + IC.ch + '</span>') + btn('fb dk', a({ k: 'fit' }), esc(O.fitLabel)) + '</div>' +", 'overview buttons');
  e = once(e, "btn('olk', a({ k: 'fit' }), esc(O.fitLabel) + ' ' + IC.ch) + '</div>' +", "btn('olk', a(O.deeper), 'Explore Deeper ' + IC.ch) + '</div>' +", 'overview link');
  e = once(e, "'<div class=\"pvw\" style=\"left:' + u(O.video.x - 26) + ';top:' + u(O.video.y - 104) + '\">' + preview(O.video) + '</div></section>'", HERO, 'hero');
  e = once(e, 'aria-label="Comfort, Adaptation and Support"', "aria-label=\"' + esc(O.tabs.map(function (x) { return x.name; }).join(', ')) + '\"", 'overview tabs');
  e = once(e, "filmBox(t.clip, 'oim', '') : btn('oim'", "filmBox(t.clip, 'oim', '') : t.duo ? btn('oim dbx', a(t.imgTo), duo(t.duo, esc)) : btn('oim'", 'drawn tab');
  /* figures */
  e = once(e, "    function figure(f, alt, cls, opts) {\n      if (!f) return '';\n", '    ' + LIVE_FN + '\n    ' + NOTE_FN + '\n    ' + TOUCH_FN + '\n    ' + DUO_FN + "\n    function figure(f, alt, cls, opts) {\n      if (!f) return '';\n" + DUOS + "      if (f.live) return '<div class=\"fig lvf ' + (cls || '') + (f.big ? ' big' : '') + '\" role=\"group\" aria-label=\"' + esc(alt || '') + '\" style=\"width:' + u(f.w) + ';height:' + u(f.h) + '\">' + liveFig(f, esc) + '</div>';\n", 'live and drawn figures');
  e = once(e, "var h = '<div class=\"fig ' + (cls || '') + '\"'", "var h = '<div class=\"fig ' + (cls || '') + (f.wide ? ' wide' : '') + '\"'", 'wide');
  e = once(e, "h += '<img src=\"' + f.src + '\" alt=\"' + esc(alt || '') + '\" draggable=\"false\"'", "h += '<img src=\"' + f.src + '\" alt=\"' + esc(alt || '') + '\"' + (f.pos ? ' style=\"object-position:' + f.pos + '\"' : '') + ' draggable=\"false\"'", 'focus');
  e = once(e, "      (f.labels || []).forEach(function (l, i) {\n", "      h += notes(f, esc);\n      (f.labels || []).forEach(function (l, i) {\n", 'notes');
  /* the shop's options: three finishes; a size the shop lists without a price is never shown as a price */
  e = once(e, "      if (DP) H.options('finish').forEach(function (o) {", "      var askable = D.sizes.some(function (z) { return z.mod > 0; }); D.sizes.forEach(function (z) { z.ask = askable && !z.mod; });\n      H.options('finish').forEach(function (o) { var k0 = o.key == null ? -1 : +o.key; if (M.finishes[k0]) D.finishes[k0] = { i: k0, name: M.finishes[k0].name, text: o.text, mod: o.mod }; });\n      if (DP) H.options('finish').forEach(function (o) {", 'finishes');
  e = once(e, "    function stepDone(s) { return keyOf(s.role) != null &&", "    function stepDone(s) { if ((s.role === 'firmness' && S.hold) || (s.role === 'size' && S.size && S.size.ask)) return false; return keyOf(s.role) != null &&", 'open steps');
  e = once(e, "      return valueText(s.role);\n    }\n    function stepDone", "      if (s.role === 'firmness' && S.hold) return 'Still to match';\n      if (s.role === 'size' && S.size && S.size.ask) return S.size.name + ' / price on request';\n      return valueText(s.role);\n    }\n    function stepDone", 'open values');
  e = once(e, "      var p = shopNow();\n      if (!S.size) return", "      var p = shopNow();\n      if (S.size && S.size.ask) return (light ? '' : '<p class=\"p1\">Price on Request</p>') + '<p class=\"p2\">We quote this size personally. ' + btn('lk', a({ k: 'contact' }), 'Contact Us') + '</p>';\n      if (!S.size) return", 'price on request');
  /* the two people: state */
  e = once(e, "kg: '', cm: '', bagged: '' };", "kg: '', cm: '', bagged: '', p: [{ f: 'w', kg: '', cm: '' }, { f: 'm', kg: '', cm: '' }], g: [null, null], u: 'kg', sw: false, hold: '', auto: false };", 'state');
  e = once(e, "S.ret = saved.ret || null; S.from = saved.from || null; }", "S.ret = saved.ret || null; S.from = saved.from || null; if (saved.p && saved.p.length === 2) S.p = saved.p; S.u = saved.u === 'st' ? 'st' : 'kg'; S.sw = !!saved.sw; }", 'state back');
  e = once(e, "ret: S.ret, from: S.from }", "ret: S.ret, from: S.from, p: S.p, u: S.u, sw: S.sw }", 'state kept');
  e = once(e, "      if (!D.sizes.length) readOptions();\n      var k = S.at.k;", "      if (!D.sizes.length) readOptions();\n      syncPair();\n      var k = S.at.k;", 'pair in step');
  e = once(e, '    function recName(i)', PAIR + '    function recName(i)', 'pair functions');
  /* the steps */
  e = once(e, "h += '<div class=\"sth\"><h1>' + esc(s.title) + '</h1><p>Custom Made to Order <i>/</i> Step '", "h += '<div class=\"sth\"><h1>' + esc(s.title) + '</h1>' + (s.kind === 'depth' || s.kind === 'finish' ? how('<b>Tap a ' + s.kind + ' to select it.</b>') : '') + '<p>Custom Made to Order <i>/</i> Step '", 'hints');
  e = once(e, "      if (s.kind === 'size') {\n", "      if (s.kind === 'pair') h += pairScreen(); else if (s.kind === 'size') h += sizeScreen(); else if (s.kind === 'depth') h += depthScreen(); else if (s.kind === 'finish') h += finishScreen(); else if (s.kind === 'size') {\n", 'steps');
  e = once(e, "if (v != null) { choose(pk, v);", "if (v != null) { if (pk === 'firmness') { S.hold = ''; S.auto = false; S.g = assign(bandOf(v).g); S.fs = v; } choose(pk, v, pk === 'firmness' ? { stay: true } : null);", 'pick a pair');
  e = once(e, "      var pk = el.getAttribute('data-pick');", "      if (touchClick(el)) return;\n      var pc = pairClick(el); if (pc) { var f5 = $(pc); if (f5) f5.focus({ preventScroll: true }); return; }\n      var pk = el.getAttribute('data-pick');", 'pair controls');
  e = once(e, "var t = e.target; if (!t || (t.id !== 'kg' && t.id !== 'cm')) return;", "var t = e.target; if (t && /^[whsl][01]$/.test(t.id || '')) { pairInput(t); return; }\n      if (!t || (t.id !== 'kg' && t.id !== 'cm')) return;", 'pair fields');
  e = once(e, "<p>Made to order for you, to exactly this specification. Check the details above before adding to your bag.</p>'", "<p>' + PN.map(function (n, i) { return S.g[i] == null ? '' : n + ' on ' + GN[S.g[i]].title; }).filter(Boolean).join(', ') + '. Lay them left or right as suits you: the two mattresses are not glued, even inside one cover.</p>'", 'review sides');
  e = once(e, "(L ? layerBoard(s) : figure(s.fig, s.alt, 'sf', { nogal: true })) + '</div><div class=\"sic\"><ol", "(s.touch ? touchBoard() : L ? layerBoard(s) : figure(s.fig, s.alt, 'sf', { nogal: true })) + '</div><div class=\"sic' + (s.touch ? ' tch' : '') + '\">' + (s.touch ? touchPanel() + '<ol hidden' : '<ol') + '", 'touch the bed');
  /* Is It for Me?: links to the other models */
  e = once(e, "'\"><h2>' + esc(it.h) + '</h2><p>' + rich(it.b) + '</p></section>'; }).join('') + '</div>';", "'\"><h2>' + esc(it.h) + '</h2><p>' + rich(it.b) + '</p>' + (it.more ? '<p class=\"fml\">' + [].concat(it.more).map(function (m) { return btn('lk', a(m.to), esc(m.text) + ' ' + IC.ch); }).join('') + '</p>' : '') + '</section>'; }).join('') + '</div>';", 'fit links');
  return e;
}
