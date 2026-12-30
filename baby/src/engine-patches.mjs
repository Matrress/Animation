/* The counted patches of the shared V3 engine (botanic-dual-plush/v3/src/engine.js) for Baby & Junior. The engine file itself is never edited. */
import fs from 'node:fs';
import { LIVE_FN } from './live-figure.mjs';
import { DRAW_FN } from './draw.mjs';
import { NOTE_FN } from './notes.mjs';
import { INSIDE_FN } from './inside.mjs';
const OWN = fs.readFileSync(new URL('./steps.js', import.meta.url), 'utf8') + fs.readFileSync(new URL('./inside-view.js', import.meta.url), 'utf8');
const HERO = "'<div class=\"pvw\" style=\"left:' + u(O.video.x - 26) + ';top:' + u(O.video.y - 104) + '\">' + btn('heroPhoto', a({ k: 'study', i: 0 }) + ' aria-label=\"' + esc(C.studies[0].title) + ': touch the parts of the mattress\"', '<img src=\"' + O.heroPhoto + '\" alt=\"' + esc(O.heroAlt || '') + '\" draggable=\"false\" fetchpriority=\"high\">' + notes({ w: 635, h: 421, notes: O.heroNotes }, esc) + '<span class=\"hch\">' + esc(O.touch) + '</span>') + '</div></section>'";
const DRAWS = String.raw`      if (f.draws) return '<div class="fig dbx n' + f.draws.length + (f.h > 400 ? ' big' : '') + (f.grid ? ' grid' : '') + ' ' + (cls || '') + '" role="group" aria-label="' + esc(alt || '') + '" style="width:' + u(f.w) + ';height:' + u(f.h) + '">' + f.draws.map(function (d) { return '<figure>' + sketch(d.o, esc) + (d.t ? '<figcaption><b>' + esc(d.t) + '</b>' + (d.s ? '<small>' + esc(d.s) + '</small>' : '') + '</figcaption>' : '') + '</figure>'; }).join('') + '</div>';
`;

export function patchEngine(e, once) {
  e = once(e, 'var D18 = __D18__;', 'var D18 = {};', 'd18');
  e = once(e, '__FIN__', 'null', 'fin');
  e = once(e, "      if (at.k === 'classic') { if (H.classic) H.classic(); return; }",
    "      if (at.k === 'film') at = { k: 'home' };   /* no full film for this model */\n      if (at.k === 'classic') { if (H.classic) H.classic(); return; }", 'no full film');
  /* the Overview */
  e = once(e, "btn('fb dk', 'data-film', IC.pl + 'Watch the Full Film') + btn('fb ed', a(O.deeper), 'Explore Deeper<span class=\"ec\">' + IC.ch + '</span>') + '</div>' +", "btn('fb ed', a(O.start.to), esc(O.start.text) + '<span class=\"ec\">' + IC.ch + '</span>') + btn('fb dk', a({ k: 'fit' }), esc(O.fitLabel)) + '</div>' +", 'overview buttons');
  e = once(e, "btn('olk', a({ k: 'fit' }), esc(O.fitLabel) + ' ' + IC.ch) + '</div>' +", "btn('olk', a(O.deeper), 'Explore Deeper ' + IC.ch) + '</div>' +", 'overview link');
  e = once(e, "'<div class=\"pvw\" style=\"left:' + u(O.video.x - 26) + ';top:' + u(O.video.y - 104) + '\">' + preview(O.video) + '</div></section>'", HERO, 'hero');
  e = once(e, 'aria-label="Comfort, Adaptation and Support"', "aria-label=\"' + esc(O.tabs.map(function (x) { return x.name; }).join(', ')) + '\"", 'overview tabs');
  e = once(e, "filmBox(t.clip, 'oim', '') : btn('oim'", "filmBox(t.clip, 'oim', '') : t.draws ? btn('oim dbx n' + t.draws.length, a(t.imgTo) + ' aria-label=\"' + esc(t.imgLabel) + '\"', t.draws.map(function (d) { return sketch(d.o, esc); }).join('')) : btn('oim'", 'drawn tab');
  /* figures */
  e = once(e, "    function figure(f, alt, cls, opts) {\n      if (!f) return '';\n", '    ' + LIVE_FN + '\n    ' + NOTE_FN + '\n    ' + INSIDE_FN + '\n    ' + DRAW_FN + "\n    function figure(f, alt, cls, opts) {\n      if (!f) return '';\n" + DRAWS + "      if (f.live) return '<div class=\"fig lvf ' + (cls || '') + '\" role=\"group\" aria-label=\"' + esc(alt || '') + '\" style=\"width:' + u(f.w) + ';height:' + u(f.h) + '\">' + liveFig(f, esc) + '</div>';\n", 'live and drawn figures');
  e = once(e, "var h = '<div class=\"fig ' + (cls || '') + '\"'", "var h = '<div class=\"fig ' + (cls || '') + (f.wide ? ' wide' : '') + '\"'", 'wide');
  e = once(e, "h += '<img src=\"' + f.src + '\" alt=\"' + esc(alt || '') + '\" draggable=\"false\"'", "h += '<img src=\"' + f.src + '\" alt=\"' + esc(alt || '') + '\"' + (f.pos ? ' style=\"object-position:' + f.pos + '\"' : '') + ' draggable=\"false\"'", 'focus');
  e = once(e, "      (f.labels || []).forEach(function (l, i) {\n", "      h += notes(f, esc);\n      (f.labels || []).forEach(function (l, i) {\n", 'notes');
  /* two collections: the shop's own size names, without the word Size; a depth of the other collection is never a finished choice */
  e = once(e, "var name = o.text.slice(0, m.index).replace(/[\\s:–-]+$/, '').trim();", "var name = o.text.slice(0, m.index).replace(/[\\s:–-]+$/, '').replace(/\\s*sizes?$/i, '').trim();", 'collection names');
  e = once(e, '    function recName(i)', OWN + '    function recName(i)', 'own functions');
  e = once(e, "    function stepDone(s) { return keyOf(s.role) != null &&", "    function stepDone(s) { if (s.role === 'depth' && !depthFits(S.size, S.depth)) return false; return keyOf(s.role) != null &&", 'only fitting depths');
  e = once(e, "      return valueText(s.role);\n    }\n    function stepDone", "      if (s.role === 'depth' && !depthFits(S.size, S.depth)) return 'Choose ' + collOf(S.size).cm.join(' or ') + ' cm';\n      return valueText(s.role);\n    }\n    function stepDone", 'depth to choose again');
  e = once(e, "      S[role] = v;\n", "      S[role] = v;\n      if (role === 'size' && S.depth && !depthFits(v, S.depth)) { S.depth = null; if (H.clear) H.clear('depth'); }\n", 'the other collection');
  /* the shop gives one price per size and depth: nothing is shown before both are chosen */
  e = once(e, "      var all = !missing().length;\n      if (!p) return '<p class=\"p1\">'", "      var all = !missing().length;\n      if (!all) return (light ? '' : '<p class=\"p1\">Your Price</p>') + '<p class=\"p2\">Choose a depth to see the price.</p>';\n      if (!p) return '<p class=\"p1\">'", 'price after both');
  e = once(e, "'<p class=\"p2\">Choose a size to see the price.</p>'", "'<p class=\"p2\">Choose a size and a depth to see the price.</p>'", 'price line');
  /* words of the made-to-measure models that are not facts of this one */
  e = once(e, "(S.at.t === 0 && !DP ? btn('lk cmo', a({ k: 'step', role: 'size' }), 'Custom Made to Order ' + IC.ch) : '')", "''", 'no made to order link');
  e = once(e, "'</h1><p>Custom Made to Order <i>/</i> Step '", "'</h1><p>Step '", 'step line');
  e = once(e, "esc(M.name.join(' ')) + ' <i>/</i> Custom Made to Order</p>", "esc(M.name.join(' ')) + ' <i>/</i> Medium</p>", 'review line');
  e = once(e, 'Made to order for you, to exactly this specification. Check the details above before adding to your bag.', 'Check the size and the depth against the inside of your cot or bed, and its instructions, before you add the mattress to your bag.', 'review words');
  e = once(e, "Complete Your Selection to See Your Price", "Choose a Size and a Depth to See Your Price", 'review ask');
  /* the steps, Look Inside, one page of topics */
  e = once(e, "      if (s.kind === 'size') {\n", "      if (s.kind === 'size') h += sizeScreen(); else if (s.kind === 'depth') h += depthScreen(); else if (s.kind === 'size') {\n", 'steps');
  e = once(e, "      var pk = el.getAttribute('data-pick');", "      if (insideClick(el)) return;\n      var pk = el.getAttribute('data-pick');", 'touch');
  e = once(e, "(L ? layerBoard(s) : figure(s.fig, s.alt, 'sf', { nogal: true })) + '</div><div class=\"sic\"><ol", "(s.touch ? insideBoard() : L ? layerBoard(s) : figure(s.fig, s.alt, 'sf', { nogal: true })) + '</div><div class=\"sic' + (s.touch ? ' tch' : '') + '\">' + (s.touch ? insidePanel() + '<ol hidden' : '<ol') + '", 'look inside');
  e = once(e, "'<div class=\"ah\"><h1>All Topics <i>/</i> ' + (p + 1) + ' of ' + C.index.length + '</h1>'", "'<div class=\"ah\"><h1>All Topics</h1>'", 'one page');
  e = once(e, "      btn('fb', a({ k: 'all', p: (p + 1) % C.index.length }), p ? 'Previous Topics' : 'More Topics') + '</div>", "      '</div>", 'no second page');
  return e;
}
