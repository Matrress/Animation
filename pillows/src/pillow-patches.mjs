/* The pillows' counted patches: of the shared V3 engine (after Ambient's) and of the reused host. No source file of another model is edited.
   What a pillow changes: one fixed size (every pillow is its own product, so the size is stated and never chosen), "Support" (Medium or Firm) only where the shop offers it,
   and an optional pillow case. Prices, options, bag and checkout stay the shop's own. */
const STEPS = String.raw`if (s.kind === 'support') {
        h += how('<b>Tap one to select it.</b> Both have the same shape, size and height.') + '<div class="fc n2 spg">';
        M.firmness.bands.forEach(function (b, k) { var on = S.firmness === b.key; if (!(b.key in D.firmMod)) return;
          h += btn('lv lf' + (on ? ' on' : ''), 'data-pick="firmness" data-v="' + esc(b.key) + '" aria-pressed="' + on + '"', '<span class="spa"><img src="' + esc(b.pic) + '" alt="" decoding="async"></span><b>' + esc(b.title) + '</b><span class="sh2">' + esc(b.show) + '</span><span class="rg">' + esc(b.label) + '</span><span class="pr">' + delta(D.firmMod[b.key]) + '</span>' + (on ? '<em class="tag on">' + IC.ok + ' Selected</em>' : '')); });
        h += '</div><div class="hold one"><div><h2>' + esc(P.note) + '</h2><p>' + rich(P.text) + '</p></div></div>';
      } else if (s.kind === 'size') {`;
export function patchPillow(e, once) {
  e = once(e, "btn('olk', a({ k: 'film' }), esc(O.filmLabel) + ' ' + IC.ch)", "btn('olk', a(O.filmTo), esc(O.filmLabel) + ' ' + IC.ch)", 'overview link');
  /* the size is the pillow of this page; the choices are the shop's own */
  const i0 = e.indexOf("      D.sizes = H.options('size')"), i1 = e.indexOf("      D.depths = H.options('depth')"); if (i0 < 0 || i1 < i0) throw new Error('sizes');
  e = e.slice(0, i0) + "      D.sizes = [M.own];\n" + e.slice(i1);
  e = once(e, "k = /cashmere|silver/i.test(t) ? 3 : /aloe/i.test(t) ? 2 : /wool/i.test(t) ? 1 : /cotton/i.test(t) ? 0 : -1;\n        if (k >= 0)", "k = /cashmere|silver/i.test(t) ? 3 : /aloe/i.test(t) ? 2 : /cotton/i.test(t) ? 1 : /without|no\\s+pillow|select/i.test(t) ? 0 : -1;\n        if (k >= 0)", 'cases');
  e = once(e, 'return D.sizes.length > 0;', 'return D.covers.length > 0;', 'options are there');
  e = once(e, "    ROLES.forEach(function (r) { S[r] = null; });", "    ROLES.forEach(function (r) { S[r] = null; }); S.size = M.own;   /* one page, one pillow */", 'own size');
  e = once(e, "      if (!D.sizes.length) readOptions();\n      var k = S.at.k;", "      if (!D.covers.length) readOptions();\n      var k = S.at.k;", 'late options');
  e = once(e, "function sizeText(v) { return ", "function sizeText(v) { return v ? M.sizeText : ''; return ", 'size in words');
  /* the steps */
  e = once(e, "if (s.kind === 'size') {\n        h += '<h2 class=\"s2 szh\">", STEPS + "\n        h += '<h2 class=\"s2 szh\">", 'pillow steps');
  e = once(e, "+ '<p>Custom Made to Order <i>/</i> Step '", "+ '<p>' + esc(M.name.join(' ')) + ' <i>/</i> Step '", 'step line');
  e = once(e, "h += '<h2 class=\"s2\">Choose Your Fabric</h2>' + how('<b>Tap a fabric to select it.</b>'", "h += how('<b>Tap one to select it.</b> The pillow itself comes without a case.'", 'case words');
  e = once(e, "'></i><b>' + esc(c.name) + '</b><span>' + delta(c.mod) + '</span>'", "'></i><b>' + esc(c.name) + '</b><span>' + (c.i ? esc(C.fabricLines[c.i]) + ' <i class=\"cpr\">' + delta(c.mod) + '</i>' : esc(C.fabricLines[0])) + '</span>'", 'case cards');
  e = once(e, "        h += '</div>';\n        if (s.also) {", "        h += '</div>' + (P.text ? '<div class=\"dn\"><p>' + rich(P.text) + '</p></div>' : '');\n        if (s.also) {", 'case note');
  /* the size is a fact of the page, not a choice: it stands above the choices in Your Selection and first in the review */
  e = once(e, "      h += '<ol class=\"ys\">';", "      if (!light) h += '<p class=\"ysz\"><b>' + esc(M.own.name.replace(/ \\d+ cm$/, '')) + '</b> ' + esc(M.sizeText) + '</p>';\n      h += '<ol class=\"ys\">';", 'size in Your Selection');
  /* words of a mattress made to order */
  e = once(e, "btn('lk cmo', a({ k: 'step', role: 'size' }), 'Custom Made to Order ' + IC.ch)", "btn('lk cmo', a(C.fit.choose.to), esc(C.fit.choose.text) + ' ' + IC.ch)", 'link on the first topic');
  e = once(e, " <i>/</i> Custom Made to Order</p></div><div class=\"rv\">'", " <i>/</i> Your Choices</p></div><div class=\"rv\">'", 'review');
  e = once(e, "Your Choices</p></div><div class=\"rv\">'", "Your Choices</p></div><div class=\"rv\"><div class=\"rr done\"><b>Size</b><span>' + esc(M.sizeText) + '</span></div>'", 'size in the review');
  e = once(e, 'Made to order for you, to exactly this specification. Check the details above before adding to your bag.', 'Check the details above before adding the pillow to your bag.', 'review words');
  e = once(e, "'</span><span class=\"tx\"><b>' + esc(s.title) + '</b>' + (light", "'</span><span class=\"tx\"><b>' + esc(s.short || s.title) + '</b>' + (light", 'short step name');
  /* the case step in two clear parts: the pillow only, or the pillow with a case; the three fabrics stand beneath, each at the shop's own price */
  { const a = e.indexOf("        D.covers.forEach(function (c) { if (!c) return; var on = S.cover && S.cover.i === c.i"), k = "        h += '</div>' + (P.text ?", z = e.indexOf(k, a); if (a < 0 || z < a) throw new Error('case step');
    e = e.slice(0, a) + `        var hasCase = !!(S.cover && S.cover.i), noCase = !!(S.cover && !S.cover.i), first = D.covers.slice(1).filter(Boolean).sort(function (x, y) { return (x.mod || 0) - (y.mod || 0); })[0];
        h += btn('sg' + (noCase ? ' on' : ''), 'data-pick="cover" data-v="0" aria-pressed="' + noCase + '"', '<b>Pillow Only</b><span>Without a case, for your own bed linen</span><em>No extra cost</em>' + (noCase ? IC.ok : '')) +
          btn('sg' + (hasCase ? ' on' : ''), 'data-pick="cover" data-v="case" aria-pressed="' + hasCase + '"', '<b>Pillow + Case</b><span>One of three fabrics, with a zip</span><em>' + (hasCase ? delta(S.cover.mod) : first ? 'from ' + delta(first.mod) : '') + '</em>' + (hasCase ? IC.ok : '')) + '</div>';
        h += '<h2 class="s2 cvh">' + (hasCase ? 'Choose the Fabric' : 'The Three Cases You Can Add') + '</h2><div class="cv cv3">';
        D.covers.forEach(function (c) { if (!c || !c.i) return; var on = S.cover && S.cover.i === c.i, f18 = (D18.covers || [])[c.i] || {};
          h += btn('cc fab' + (on ? ' on' : ''), 'data-pick="cover" data-v="' + c.i + '" aria-pressed="' + on + '"', '<i class="sw"' + (f18.img ? ' style="background-image:url(\\'' + esc(f18.img) + '\\')"' : '') + '></i><b>' + esc(c.name) + '</b><span>' + esc(C.fabricLines[c.i]) + '</span><span class="cpr">' + delta(c.mod) + '</span>'); });
` + e.slice(z); }
  e = once(e, "The pillow itself comes without a case.' + (s.also ? ' Then choose the finish below.' : '')) + '<div class=\"cv\">'", "You can buy the pillow on its own, without a case.' + (s.also ? ' Then choose the finish below.' : '')) + '<div class=\"cv cv2\">'", 'case words 2');
  e = once(e, "      if (pk) { var v = valueOf(pk", "      if (pk === 'cover' && el.getAttribute('data-v') === 'case') { clearTimeout(choose.t); if (!(S.cover && S.cover.i)) choose('cover', valueOf('cover', D.covers[1] ? '1' : D.covers[2] ? '2' : '3'), { stay: true, toast: 'Pillow + Case. Now choose the fabric.' }); return; }\n      if (pk) { var v = valueOf(pk", 'with a case');
  e = e.split("'Is It for Me?')").join("esc(C.fit.title))"); if (e.includes("'Is It for Me?')")) throw new Error('fit words');
  return e;
}
export function patchPillowHost(h, once, M) {
  h = once(h, "cover: /cover/i };", "cover: /case|cover/i };", 'case option');
  h = once(h, "var ROLES = ['size', 'depth', 'firmness', 'cover'];", "var ROLES = " + (M.support ? "['firmness', 'cover']" : "['cover']") + ";   /* the size is the page itself */\n  var caseSeen = false;   /* the shop's \"SELECT Your Cover\" stands for no case; the television asks once before it takes that as the answer */", 'roles');
  h = once(h, "return /cashmere|silver/i.test(t) ? 3 : /aloe/i.test(t) ? 2 : /wool/i.test(t) ? 1 : /cotton/i.test(t) ? 0 : -1; }", "return /cashmere|silver/i.test(t) ? 3 : /aloe/i.test(t) ? 2 : /cotton/i.test(t) ? 1 : /without|no\\s+pillow|select/i.test(t) ? 0 : -1; }", 'case keys');
  h = once(h, "    var shop = readShop(), S = A.S, changed = false;\n    ROLES.forEach(function (r) {\n      if (tvKey(r, S) === shop[r]) return;",
    "    if (!A.D.covers.length) { busy = true; try { A.draw(); } finally { busy = false; } }   /* the shop's options arrived after the television */\n    var shop = readShop(), S = A.S, changed = false;\n    ROLES.forEach(function (r) {\n      if (tvKey(r, S) === shop[r]) return;\n      if (r === 'cover' && shop[r] === '0' && S[r] == null && !caseSeen && !global.__ddCaseSeen && /select|without/i.test(chosenText(selectFor(r)) || '')) return;", 'case stays open');
  h = once(h, "  function setNative(r, k) {\n    var sel = selectFor(r); if (!sel) return false;", "  function setNative(r, k) {\n    if (r === 'cover') caseSeen = true;\n    var sel = selectFor(r); if (!sel) return false;", 'case chosen by hand');
  h = once(h, "var STD_ASK = { size: 'Choose your size', depth: 'Choose your depth', firmness: 'Choose your firmness', cover: 'Choose your cover' };", "var STD_ASK = { firmness: 'Choose Medium or Firm', cover: 'With or without a case?' };", 'asks');
  h = once(h, "<p>All ' + (DDO_WORDS[n] || n) + ' choices are made. Press", "<p>' + (/select|without|no\s+pillow/i.test(chosenText(selectFor('cover')) || '') ? 'You chose the pillow only, without a case. You can still add one above.' : 'Your choices are made.') + ' Press", 'order words');
  h = once(h, "'Both show the same mattress and the same choices, so you only need one of them.'", "'Both show the same pillow and the same choices, so you only need one of them.'", 'both words');
  const n = h.split("'Two ways to view this mattress'").length - 1; if (n !== 2) throw new Error('two ways: ' + n);
  return h.split("'Two ways to view this mattress'").join("'Two ways to view this pillow'");
}
