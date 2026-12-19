/* Orthopaedic Coconut Coir, Revision 09: the engine patches of the firmness guide and the Explore design (counted, as every patch of
   build-ortho.mjs). E10 the route { k: 'firm' }: the firmness guide screen (full width, as A Closer Look and Research), reached from the
   Overview's fourth tab, the Extra Firm topic, Discover, What to Expect, Guidance, A Closer Look 01 and Is It for Me?. E11 the illustrative
   scale as a figure of the reading. E12 the scale in the Overview's Firmness tab. E13 the hero photograph of the Explore design with its
   words as live text. E14 the Extra Firm topic's "Firmness Guide" button beside the topic's name. */

const FIRM_SCREEN = String.raw`
    /* ----- Revision 09: the firmness guide (the owner's firmness page, in the television). The scale is illustrative: figures appear
       only when the build was given confirmed values (C.firmness.values) ----- */
    function scaleHtml(mini) {
      var F = C.firmness, V = {};
      (F.values || []).forEach(function (v) { V[v.key] = v; });
      return '<div class="fsc' + (mini ? ' mini' : '') + '">' + F.scale.map(function (r) {
        var v = V[r.key], num = v && v.ild_lbf ? '<span class="fv">' + v.ild_lbf + ' ILD</span>' : '';
        return '<div class="fr t' + r.tone + (r.ref ? ' ref' : ' here') + '"><p class="fl"><b>' + esc(r.name) + '</b>' + num + '</p><div class="tr" aria-hidden="true"><i style="width:' + r.w + '%"></i>' +
          (r.deck ? '<i class="dk" style="width:' + r.deck + '%"></i>' : '') + '</div>' + (!mini && r.note ? '<small>' + esc(r.note) + '</small>' : '') + '</div>';
      }).join('') + (mini ? '' : '<p class="lg"><span><i class="sw"></i>' + esc(F.legend[0]) + '</span><span><i class="sw dk"></i>' + esc(F.legend[1]) + '</span></p>') + '</div>';
    }
    function firmScreen() {
      var F = C.firmness;
      var h = '<section class="fgL"><p class="kk2">' + esc(F.kicker) + '</p><h1 class="fgh">' + esc(F.title) + '</h1><p class="fgt">' + esc(F.tagline) + '</p><p class="fgi">' + rich(F.intro) + '</p>' +
        '<div class="fgs" role="img" aria-label="' + esc('Illustrative firmness scale: ' + F.scale.map(function (r) { return r.name; }).join(', ')) + '">' + scaleHtml(false) + '</div><p class="fgn">' + esc(F.scaleNote) + '</p></section>';
      h += '<section class="fgR"><ol class="fgp">' + F.principles.map(function (p, i) { return '<li><b class="no">' + pad(i + 1) + '</b><h2>' + esc(p.h) + '</h2><p>' + rich(p.b) + '</p></li>'; }).join('') + '</ol>';
      h += '<div class="fgf">' + F.faces.map(function (f, i) { return btn('fgc f' + i, a(f.to), '<span class="fn">' + esc(f.name) + '</span><span class="fs">' + esc(f.sub) + '</span><span class="fb2">' + rich(f.b) + '</span><span class="fm">Explore ' + IC.ch + '</span>'); }).join('') + '</div>';
      h += '<div class="fgw"><h2>' + esc(F.who.h) + '</h2><ul>' + F.who.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div><p class="fgx">' + esc(F.close) + '</p></section>';
      h += '<div class="ft">' + btn('fb', 'data-back', esc(S.ret ? (S.ret.k === 'home' ? 'Back to Overview' : 'Back to My Topic') : 'Back to Overview')) + F.buttons.map(function (b, i) { return link(b, 'fb' + (i === F.buttons.length - 1 ? ' dk' : '')); }).join('') + '</div>';
      return h;
    }

`;

export function patchEngine09(e, once, C) {
  if (!C.firmness) throw new Error('Revision 09: no firmness content');
  /* E10 */
  e = once(e, 'var AWAY = /^(gal|big|study|film|fit|research)$/;', 'var AWAY = /^(gal|big|study|film|fit|research|firm)$/;   /* Orthopaedic 09: the firmness guide remembers where it was opened */', 'r09 away');
  e = once(e, "k === 'all' || k === 'q' || k === 'study' || k === 'fit' || k === 'research'],", "k === 'all' || k === 'q' || k === 'study' || k === 'fit' || k === 'research' || k === 'firm'],", 'r09 nav');
  e = once(e, '    /* ----- Is It for Me? ----- */', FIRM_SCREEN + '    /* ----- Is It for Me? ----- */', 'r09 firm screen');
  e = once(e, "      var full = k === 'all' || k === 'study' || k === 'research';", "      if (k === 'firm' && !C.firmness) S.at = { k: 'home' }, k = 'home';\n      var full = k === 'all' || k === 'study' || k === 'research' || k === 'firm';", 'r09 full');
  e = once(e, "k === 'fit' ? fitScreen() : k === 'research'", "k === 'firm' ? firmScreen() : k === 'fit' ? fitScreen() : k === 'research'", 'r09 draw');
  /* E11 */
  e = once(e, "      if (!f) return '';\n", "      if (!f) return '';\n      if (f.scale && C.firmness) return btn('fig fsf ' + (cls || ''), a({ k: 'firm' }) + ' aria-label=\"' + esc((alt || 'Firmness scale') + ': open the Firmness Guide') + '\" style=\"width:' + u(f.w) + ';height:' + u(f.h) + '\"', scaleHtml(true) + '<span class=\"fgo\">Firmness Guide ' + IC.ch + '</span>');   /* Orthopaedic 09: the illustrative scale */\n", 'r09 scale figure');
  /* E12 */
  e = once(e, "'<div class=\"olim\">' + (t.clip && C.clips[t.clip] ?", "'<div class=\"olim\">' + (t.scale && C.firmness ? btn('oim osc', a(t.imgTo) + ' aria-label=\"Illustrative firmness scale: open the Firmness Guide\"', scaleHtml(true)) : t.clip && C.clips[t.clip] ?", 'r09 home scale');
  /* E14 */
  e = once(e, "(S.at.t === 0 && !DP ? btn('lk cmo', a({ k: 'step', role: 'size' }), 'Custom Made to Order ' + IC.ch) : '')",
    "(S.at.t === 0 && !DP ? btn('lk cmo', a({ k: 'step', role: 'size' }), 'Custom Made to Order ' + IC.ch) : '') + (t.guide && C.firmness ? btn('lk cmo fgb', a({ k: 'firm' }), esc(t.guide) + ' ' + IC.ch) : '')", 'r09 topic guide');
  return e;
}

/* E13, applied to the Overview photograph patch of Revision 08 (E5): the hero picture of the Explore design and its words as live text */
export const HERO09 = "'<div class=\"pvw\" style=\"left:' + u(O.video.x - 26) + ';top:' + u(O.video.y - 104) + '\">' + btn('heroPhoto', a({ k: 'study', i: 0 }) + ' aria-label=\"A Closer Look: ' + esc(C.studies[0].title) + '\"', '<img src=\"' + (O.heroPhoto || C.gallery[0].img) + '\" alt=\"' + esc(O.heroAlt || '') + '\" draggable=\"false\" fetchpriority=\"high\">' + (O.heroLabels || []).map(function (l) { return '<span class=\"hlb' + (l.light ? ' w' : '') + (l.c ? ' c' + l.c : '') + '\" style=\"left:' + u(l.x) + ';top:' + u(l.y - l.s * 0.82) + ';font-size:' + u(l.s) + '\">' + esc(l.t) + '</span>'; }).join('')) + '</div></section>'";
