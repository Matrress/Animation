/* The toppers' counted patches: of the shared V3 engine (after Ambient's), of the reused host, and of Ambient's Classic View kit.
   No source file of another model is edited. */
import { MODELS } from './models.mjs';
/* the words that name the product: a topper, not a mattress */
export function patchTopper(e, once, key) {
  const n = MODELS[key].depths.length;
  e = once(e, "var m = /(\\d{2})\\s*cm/i.exec(o.text); return m ? { cm: +m[1]", "var m = /(\\d{1,2})\\s*cm/i.exec(o.text); return m ? { cm: +m[1]", 'heights under 10 cm');
  e = once(e, "btn('olk', a({ k: 'film' }), esc(O.filmLabel) + ' ' + IC.ch)", "btn('olk', a(O.filmTo), esc(O.filmLabel) + ' ' + IC.ch)", 'overview link');
  e = once(e, "'<div class=\"dl dpx\"><div class=\"dpg\">'", "'<div class=\"dl dpx\"><div class=\"dpg n" + n + "\">'", 'height cards');
  e = once(e, 'Tap a depth to select it.', 'Tap a height to select it.', 'height hint');
  /* the weight table with any number of levels; past the last one: a person answers */
  e = once(e, "var mx = M.firmness.max, ti = kg <= mx[0] ? 0 : kg <= mx[1] ? 1 : kg <= mx[2] ? 2 : 3; return { i: ti, specialist: ti === 3 }; }   /* Extra Firm costs more and needs a flat base: recommended, never chosen for the customer */",
    "var mx = M.firmness.max, ti = 0; while (ti < mx.length && kg > mx[ti]) ti++; if (!M.firmness.bands[ti]) return { outside: true }; return { i: ti, specialist: !!M.firmness.bands[ti].special }; }   /* Extra Firm costs more: recommended, never chosen for the customer */", 'levels');
  e = once(e, "'</p></div>' + how('<b>Tap a firmness to select it.</b>') + '<div class=\"fc n4\">';", "'</p></div>' + how('<b>Tap a " + (key === 'bio-support-dual' ? 'mix' : 'firmness') + " to select it.</b>') + '<div class=\"fc n' + M.firmness.bands.length + '\">';", 'firmness cards');
  e = once(e, "'</span>' + lvBar(k, 4) + '<span class=\"rg\">'", "'</span>' + lvBar(k, M.firmness.bands.length) + '<span class=\"rg\">'", 'firmness bars');
  e = once(e, ": Extra Firm.</b> It adds coconut coir and needs a flat base. Tap its card to choose it.'", ": Extra Firm.</b> It has its own price, shown on its card. Tap the card to choose it.'", 'extra firm');
  if (key === 'bio-support-dual') { e = once(e, 'Find Your Firmness</h2><div class="inp"><label><span>Body Weight (kg)</span><input type="number" inputmode="decimal" min="30" max="250" id="kg" value="\' + esc(S.kg) + \'"></label><p class="sgl" aria-live="polite">\' + sugLine(sq)', 'Find Your Mix</h2><div class="inp"><label><span>Body Weight (kg)</span><input type="number" inputmode="decimal" min="30" max="250" id="kg" value="\' + esc(S.kg) + \'"></label><p class="sgl" aria-live="polite">\' + sugLine(sq)', 'mix heading');
    e = once(e, "'Type your weight: the recommended firmness is selected for you.';\n        if (sg.outside) return 'This weight is outside the guide. Choose by hand, or ask us.'", "'Type your weight: the recommended mix is selected for you.';\n        if (sg.outside) return 'This weight is outside the guide for Dual. From 95 kg, compare Bio Support in Firm or Extra Firm, or ask us.'", 'mix words');
    e = once(e, "return b ? (DP ? b.title + ' / ' + b.show : b.title)", "return b ? (b.title + ' / ' + b.show)", 'mix in the selection');
    e = once(e, "'</b><span class=\"sh2\">' + esc(b.show) + '</span>' + lvBar(k, " , "'</b><span class=\"sh2\">' + esc(b.long) + '</span>' + lvBar(k, ", 'mix by task'); }
  if (key === 'bio-support') {   /* two films of the owner: the screen switches between them */
    e = once(e, "esc(M.film.youtube) + '?autoplay=1", "esc((M.film.list[S.at.n || 0] || M.film).youtube) + '?autoplay=1", 'which film');
    e = once(e, "'<div class=\"fmf\"><p>Watch the Full Film <small>The film opens from YouTube with sound and captions.</small></p>' + btn(", "'<div class=\"fmf\">' + M.film.list.map(function (f, i) { var cur = i === (S.at.n || 0); return btn(cur ? 'fb dk' : 'fb', a({ k: 'film', n: i }) + ' aria-pressed=\"' + cur + '\"', esc(f.label)); }).join('') + btn(", 'film switch'); }
  return e;
}
export function patchTopperHost(h, once) {
  h = once(h, "match(/(\\d{2})\\s*cm/i)", "match(/(\\d{1,2})\\s*cm/i)", 'host heights under 10 cm');
  /* "Base Layer MEDIUM -Top Layer SOFT": the shop's two mixes, named lower layer first */
  h = once(h, "function firmOf(t) { t = String(t || ''); return ", "function firmOf(t) { t = String(t || ''); if (/base\\s+layer\\s+medium/i.test(t)) return 'Medium + Soft'; if (/base\\s+layer\\s+firm/i.test(t)) return 'Firm + Medium'; return ", 'mix keys');
  /* an option the shop draws as radio buttons answers like a dropdown: the customer's choice is the shop's own button, pressed */
  h = once(h, "if (ROLE[role].test(t)) return bs[i].querySelector('select');", "if (ROLE[role].test(t)) return bs[i].querySelector('select') || radioFor(bs[i]);", 'radio option');
  h = once(h, '  function selectFor(role) {', `  function radioFor(box) {
    var r = [].slice.call(box.querySelectorAll('input[type=radio]')); if (!r.length) return null;
    var o = { __radio: 1, options: r.map(function (x) { return { textContent: x.value || '', disabled: x.disabled }; }) };
    Object.defineProperty(o, 'selectedIndex', { get: function () { for (var k = 0; k < r.length; k++) if (r[k].checked) return k; return -1; }, set: function (k) { if (r[k] && !r[k].checked) r[k].click(); } });
    return o;
  }
  function selectFor(role) {`, 'radio adapter');
  h = once(h, 'function fire(node, type) { var ev;', 'function fire(node, type) { if (!node || node.__radio) return; var ev;', 'radio events');
  h = once(h, "'Both show the same mattress and the same choices, so you only need one of them.'", "'Both show the same topper and the same choices, so you only need one of them.'", 'both words');
  const n = h.split("'Two ways to view this mattress'").length - 1; if (n !== 2) throw new Error('two ways: ' + n);
  return h.split("'Two ways to view this mattress'").join("'Two ways to view this topper'");
}
export function patchStandard(s, once, key) {
  const M = MODELS[key], n = M.depths.length, two = key === 'bio-support-dual';
  s = s.split('Mattress edge').join('Topper edge');
  s = once(s, "' The quilted cover is included in the height. The same choice as the shop\\'s DEPTH selector.</p>'", "' The quilted cover is included: it is 2 cm of every height. The same choice as the shop\\'s DEPTH selector.</p>'", 'height words');
  s = once(s, "'Your depth: <b>'", "'Your height: <b>'", 'your height'); s = once(s, "'No depth chosen yet.'", "'No height chosen yet.'", 'no height');
  s = once(s, '<div class="pk-row pk-dpr">', `<div class="pk-row pk-dpr pk-n${n}">`, 'heights in a row');
  s = once(s, "return '<div class=\"pk-row pk-n4\">' + B.map(", "return '<div class=\"pk-row pk-n' + B.length + '\">' + B.map(", 'levels in a row');
  if (two) { s = once(s, "'Your firmness: <b>'", "'Your mix: <b>'", 'your mix'); s = once(s, "'</b><span class=\"pk-dk\">' + esc(b.show)", "'</b><span class=\"pk-dk\">' + esc(b.long)", 'mix by task'); s = once(s, "'No firmness chosen yet.'", "'No mix chosen yet.'", 'no mix'); s = once(s, "' Between two levels? <a", "' Between the two, or over 95 kg? <a", 'between'); }
  s = once(s, "shop\\'s COVERS selector", `shop\\'s ${M.coverName} selector`, 'cover option');
  return s;
}
