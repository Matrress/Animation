/* Ambient's counted patches of the shared V3 engine (botanic-dual-plush/v3/src/engine.js). The engine file itself is never edited. */
import { LIVE_FN } from './live-figure.mjs';
const DEPTH_OLD = String.raw`        h += '<div class="dl">' + (P.fig ? figure(P.fig, P.alt, 'dfig') : '') + '<div class="dr">' + how('<b>Tap a depth to select it.</b>');
        D.depths.forEach(function (d, n) { var on = S.depth && S.depth.cm === d.cm, w = M.depths[d.cm] || {};
          h += btn('lv ld' + (on ? ' on' : ''), 'data-pick="depth" data-v="' + d.cm + '" aria-pressed="' + on + '"', '<span class="lvg">' + lvDots(n) + lvBar(n, D.depths.length) + '</span><span class="lvx"><b>' + d.cm + ' cm</b><span class="rg">' + esc(w.line || '') + '</span></span><span class="lvr"><em class="pr">' + delta(d.mod) + '</em>' + (on ? IC.ok : '') + '</span>'); });
        h += (P.syn ? btn('lk', a(P.syn.to), esc(P.syn.text) + ' ' + IC.ch) : '') + '</div></div>';
`;
const DEPTH_NEW = String.raw`        h += '<div class="dl dpx"><div class="dpg">';   /* Ambient: the four drawings to scale are the buttons */
        D.depths.forEach(function (d) { var on = S.depth && S.depth.cm === d.cm, w = M.depths[d.cm] || {};
          h += btn('lv dpc' + (on ? ' on' : ''), 'data-pick="depth" data-v="' + d.cm + '" aria-pressed="' + on + '"',
            '<span class="dpa">' + (w.pic ? '<img src="' + esc(w.pic) + '" alt="" decoding="async">' : '') + '</span><span class="dph"><b>' + esc(w.name || d.cm + ' cm') + '</b><i class="rd">' + (on ? IC.ok : '') + '</i></span>' +
            (w.core ? '<span class="dpk">' + esc(w.core) + '</span>' : '') + (w.note ? '<span class="dpn">' + esc(w.note) + '</span>' : '') + '<span class="dpp">' + delta(d.mod) + '</span>'); });
        h += '</div></div>';
`;
const TABLE = String.raw`      } else if (s.kind === 'firmness' && M.firmness.rule === 'table') {   /* Ambient: the owner's weight table (Botanic's), one field, four native choices */
        var sq = suggestion();
        h += '<h2 class="s2">Find Your Firmness</h2><div class="inp"><label><span>Body Weight (kg)</span><input type="number" inputmode="decimal" min="30" max="250" id="kg" value="' + esc(S.kg) + '"></label><p class="sgl" aria-live="polite">' + sugLine(sq) + '</p></div>' + how('<b>Tap a firmness to select it.</b>') + '<div class="fc n4">';
        M.firmness.bands.forEach(function (b, k) { var on = S.firmness === b.key, rec = sq && !sq.outside && sq.i === k;
          if (!(b.key in D.firmMod)) return;   /* only what the shop offers */
          h += btn('lv lf' + (on ? ' on' : '') + (rec ? ' sug' : ''), 'data-pick="firmness" data-v="' + esc(b.key) + '" aria-pressed="' + on + '"', lvDots(k) + '<b>' + esc(b.title) + '</b><span class="sh2">' + esc(b.show) + '</span>' + lvBar(k, 4) + '<span class="rg">' + esc(b.label) + '</span><span class="pr">' + delta(D.firmMod[b.key]) + '</span>' +
            (on ? '<em class="tag on">' + IC.ok + (rec ? ' Recommended' : ' Selected') + '</em>' : rec ? '<em class="tag">Recommended</em>' : '')); });
        h += '</div><div class="hold"><div><h2>' + esc(P.hold.h) + '</h2><p>' + esc(P.hold.b) + '</p></div><div class="hb">' + btn('fb dk', a({ k: 'contact' }), 'Contact Us') + btn('fb', a(P.order.to), esc(P.order.text)) + '</div></div>';
      } else if (s.kind === 'mix' || s.kind === 'firmness') {`;
const SUGLINE = String.raw`    function sugLine(sg) {
      if (M.firmness.rule === 'table') {
        if (!sg) return 'Type your weight: the recommended firmness is selected for you.';
        if (sg.outside) return 'This weight is outside the guide. Choose by hand, or ask us.';
        var bt = M.firmness.bands[sg.i], wh = Math.round(num(S.kg)) + ' kg';
        if (sg.specialist && S.firmness !== bt.key) return '<b>Recommended for ' + wh + ': Extra Firm.</b> It adds coconut coir and needs a flat base. Tap its card to choose it.';
        return '<b>Recommended for ' + wh + ': ' + esc(bt.title) + '.</b> ' + (S.firmness === bt.key ? 'It is selected. You can choose any other.' : !S.firmness ? 'It is being selected for you now.' : 'You chose ' + esc(valueText('firmness')) + '.');
      }
`;
const HERO = "'<div class=\"pvw\" style=\"left:' + u(O.video.x - 26) + ';top:' + u(O.video.y - 104) + '\">' + btn('heroPhoto', a({ k: 'study', i: 0 }) + ' aria-label=\"A Closer Look: ' + esc(C.studies[0].title) + '\"', '<img src=\"' + O.heroPhoto + '\" alt=\"' + esc(O.heroAlt || '') + '\" draggable=\"false\" fetchpriority=\"high\">') + '</div></section>'";

export function patchEngine(e, once) {
  e = once(e, 'var D18 = __D18__;', 'var D18 = { covers: (C.coverTex || []).map(function (s) { return { img: s }; }) };', 'd18');
  e = once(e, '__FIN__', 'null', 'fin');
  e = once(e, "      if (at.k === 'classic') { if (H.classic) H.classic(); return; }",
    "      if (at.k === 'contact') { if (M.contactUrl) window.open(M.contactUrl, '_blank', 'noopener'); return; }\n" +
    "      if (at.k === 'external') { if (/^https:\\/\\/divinedunlop\\.com\\//.test(at.url || '')) window.open(at.url, '_blank', 'noopener'); return; }\n" +
    "      if (at.k === 'classic') { if (H.classic) H.classic(); return; }", 'contact + external routes');
  /* the Overview: the buttons of the visual brief, the film one line below, the finished mattress as the hero */
  e = once(e, "btn('fb dk', 'data-film', IC.pl + 'Watch the Full Film') + btn('fb ed', a(O.deeper), 'Explore Deeper<span class=\"ec\">' + IC.ch + '</span>') + '</div>' +", "btn('fb ed', a(O.deeper), 'Explore Deeper<span class=\"ec\">' + IC.ch + '</span>') + btn('fb dk', a({ k: 'fit' }), esc(O.fitLabel)) + '</div>' +", 'overview buttons');
  e = once(e, "btn('olk', a({ k: 'fit' }), esc(O.fitLabel) + ' ' + IC.ch) + '</div>' +", "btn('olk', a({ k: 'film' }), esc(O.filmLabel) + ' ' + IC.ch) + '</div>' +", 'overview film');
  e = once(e, "'<div class=\"pvw\" style=\"left:' + u(O.video.x - 26) + ';top:' + u(O.video.y - 104) + '\">' + preview(O.video) + '</div></section>'", HERO, 'hero');
  e = once(e, 'aria-label="Comfort, Adaptation and Support"', "aria-label=\"' + esc(O.tabs.map(function (x) { return x.name; }).join(', ')) + '\"", 'overview tabs');
  /* figures: full-width photographs with their own focus, centred labels, figures of live words */
  e = once(e, "    function figure(f, alt, cls, opts) {\n      if (!f) return '';\n", '    ' + LIVE_FN + "\n    function figure(f, alt, cls, opts) {\n      if (!f) return '';\n      if (f.live) return '<div class=\"fig lvf ' + (cls || '') + (f.big ? ' big' : '') + '\" role=\"group\" aria-label=\"' + esc(alt || '') + '\" style=\"width:' + u(f.w) + ';height:' + u(f.h) + '\">' + liveFig(f, esc) + '</div>';\n", 'live figures');
  e = once(e, "var h = '<div class=\"fig ' + (cls || '') + '\"'", "var h = '<div class=\"fig ' + (cls || '') + (f.wide ? ' wide' : '') + '\"'", 'wide');
  e = once(e, "h += '<img src=\"' + f.src + '\" alt=\"' + esc(alt || '') + '\" draggable=\"false\"'", "h += '<img src=\"' + f.src + '\" alt=\"' + esc(alt || '') + '\"' + (f.pos ? ' style=\"object-position:' + f.pos + '\"' : '') + ' draggable=\"false\"'", 'focus');
  e = once(e, "h += '<span class=\"lb' + (l.light ? ' w' : '') + '\"'", "h += '<span class=\"lb' + (l.light ? ' w' : '') + (l.c ? ' ctr' : '') + '\"'", 'centred labels');
  /* the steps */
  e = once(e, "h += '<div class=\"sth\"><h1>' + esc(s.title) + '</h1><p>Custom Made to Order <i>/</i> Step '", "h += '<div class=\"sth\"><h1>' + esc(s.title) + '</h1>' + (s.kind === 'depth' ? how('<b>Tap a depth to select it.</b>') : '') + '<p>Custom Made to Order <i>/</i> Step '", 'depth hint');
  e = once(e, DEPTH_OLD, DEPTH_NEW, 'depth step');
  e = once(e, "      } else if (s.kind === 'mix' || s.kind === 'firmness') {", TABLE, 'firmness by the table');
  e = once(e, "      if (M.firmness.rule === 'dual') return { i: kg < 60 ? 0 : kg < 95 ? 1 : 2 };\n", "      if (M.firmness.rule === 'dual') return { i: kg < 60 ? 0 : kg < 95 ? 1 : 2 };\n      if (M.firmness.rule === 'table') { var mx = M.firmness.max, ti = kg <= mx[0] ? 0 : kg <= mx[1] ? 1 : kg <= mx[2] ? 2 : 3; return { i: ti, specialist: ti === 3 }; }   /* Extra Firm costs more and needs a flat base: recommended, never chosen for the customer */\n", 'weight table');
  e = once(e, '    function sugLine(sg) {\n', SUGLINE, 'suggestion line');
  e = once(e, ", recommended by the Dunlop regulation. The shop\\'s option is set.'", ", recommended for your weight. The shop\\'s option is set.'", 'toast');
  /* Is It for Me?: links to the other models */
  e = once(e, "'\"><h2>' + esc(it.h) + '</h2><p>' + rich(it.b) + '</p></section>'; }).join('') + '</div>';", "'\"><h2>' + esc(it.h) + '</h2><p>' + rich(it.b) + '</p>' + (it.more ? '<p class=\"fml\">' + [].concat(it.more).map(function (m) { return btn('lk', a(m.to), esc(m.text) + ' ' + IC.ch); }).join('') + '</p>' : '') + '</section>'; }).join('') + '</div>';", 'fit links');
  return e;
}
