/* Orthopaedic Coconut Coir, Revision 10: the depth selection as pictures (counted patch, as every patch of build-ortho.mjs).
   E15 the Select & Buy step "Choose Depth": the three buttons are the owner's three cutaway pictures (17, 20, 25 cm) with their words as live
   text (C.model.depths[cm]: pic, name, core, layers, note; src/r10-content.mjs). The press is the same as before (data-pick="depth", data-v=cm):
   the engine's own pick sets the shop's DEPTH select, the price and Your Selection follow. The owner's master picture that stood beside the
   old text list is no longer in this step: the three buttons are its drawings. */

const OLD_HEAD = String.raw`        h += '<div class="dl">' + (P.fig ? figure(P.fig, P.alt, 'dfig') : '') + '<div class="dr">' + how('<b>Tap a depth to select it.</b>');
        D.depths.forEach(function (d, n) { var on = S.depth && S.depth.cm === d.cm, w = M.depths[d.cm] || {};
          h += btn('lv ld' + (on ? ' on' : ''), 'data-pick="depth" data-v="' + d.cm + '" aria-pressed="' + on + '"', '<span class="lvg">' + lvDots(n) + lvBar(n, D.depths.length) + '</span><span class="lvx"><b>' + d.cm + ' cm</b><span class="rg">' + esc(w.line || '') + '</span></span><span class="lvr"><em class="pr">' + delta(d.mod) + '</em>' + (on ? IC.ok : '') + '</span>'); });
        h += (P.syn ? btn('lk', a(P.syn.to), esc(P.syn.text) + ' ' + IC.ch) : '') + '</div></div>';
`;

const NEW_HEAD = String.raw`        /* Revision 10: the three pictures are the buttons (a picture, its title and price, the core, the layers, the owner's note) */
        h += '<div class="dl dpx"><div class="dpg">';
        D.depths.forEach(function (d) { var on = S.depth && S.depth.cm === d.cm, w = M.depths[d.cm] || {};
          h += btn('lv dpc' + (on ? ' on' : ''), 'data-pick="depth" data-v="' + d.cm + '" aria-pressed="' + on + '"',
            '<span class="dpa">' + (w.pic ? '<img src="' + esc(w.pic) + '" alt="" decoding="async">' : '') + '</span>' +
            '<span class="dph"><b>' + esc(w.name || d.cm + ' cm') + '</b><em class="pr">' + delta(d.mod) + '</em><i class="rd">' + (on ? IC.ok : '') + '</i></span>' +
            (w.core ? '<span class="dpk">' + esc(w.core) + '</span>' : '') +
            '<span class="dpy">' + (w.layers || []).map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '</span>' +
            (w.note ? '<span class="dpn">' + esc(w.note) + '</span>' : '')); });
        h += '</div>' + (P.syn ? btn('lk', a(P.syn.to), esc(P.syn.text) + ' ' + IC.ch) : '') + '</div>';
`;

/* the hint "Tap a depth to select it." moves into the header row of the step, between the title and "Step 2 of 3": the three buttons need the height */
const OLD_STH = String.raw`      h += '<div class="sth"><h1>' + esc(s.title) + '</h1><p>Custom Made to Order <i>/</i> Step ' + (i + 1) + ' of ' + STEPS.length + '</p></div><div class="sbody k-' + s.kind + '">';`;
const NEW_STH = String.raw`      h += '<div class="sth"><h1>' + esc(s.title) + '</h1>' + (s.kind === 'depth' ? how('<b>Tap a depth to select it.</b>') : '') + '<p>Custom Made to Order <i>/</i> Step ' + (i + 1) + ' of ' + STEPS.length + '</p></div><div class="sbody k-' + s.kind + '">';`;

export function patchEngine10(e, once) {
  /* E15 */
  e = once(e, OLD_STH, NEW_STH, 'depth hint in the step header');
  e = once(e, OLD_HEAD, NEW_HEAD, 'depth selection as pictures');
  return e;
}
