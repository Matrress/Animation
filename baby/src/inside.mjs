/* Look Inside: the mattress comes apart and goes together again. Lower cover, latex core and upper cover are three pictures that lie exactly on each other
   (tools/media.py -> inside.json). Closed is the finished mattress; .apart lifts the layers. A tapped part takes the mattress apart, lifts, lights up and opens a round close
   view. Movement is transform and opacity only, each step under 0.8 s, once, and none under prefers-reduced-motion. Shared by the television (state in S.li and S.la)
   and the Classic View (details elements and :has(), no script, so that it works on a phone). */
import fs from 'node:fs';
const G = JSON.parse(fs.readFileSync(new URL('./inside.json', import.meta.url), 'utf8'));
const HOLES = G.holes.map(([x, y]) => `M${x - 8} ${y}a8 5 0 1 0 16 0a8 5 0 1 0 -16 0`).join('');
export const PARTS = ['C', 'Z', 'K', 'V'];
const UP = -218, MIDK = -25, LOW = 190, LIFT = 18;
const MARK = { C: [702, 400], Z: [870, 536], K: [798, 606], V: [560, 660] }, AT = { C: UP - LIFT, Z: UP - LIFT, K: MIDK - LIFT, V: MIDK - LIFT };
const LENS = [1262, 838, 190], lead = (k) => { const x = MARK[k][0], y = MARK[k][1] + AT[k], d = Math.hypot(LENS[0] - x, LENS[1] - y), p = (r, s) => ((s ? LENS[0] : x) + (LENS[0] - x) / d * r).toFixed(0) + ' ' + ((s ? LENS[1] : y) + (LENS[1] - y) / d * r).toFixed(0); return 'M' + p(35, 0) + 'L' + p(-LENS[2], 1); };
const LEAD = Object.fromEntries(PARTS.map((k) => [k, lead(k)]));
/* The owner's ventilation arrows (25 Dec 2026), on the Channels part in the television only: straight, warm orange at the foot and light blue at the head,
   standing on the channel openings. A band of colour travels up each one; at rest it is exactly his arrow. Only transform moves. */
const AIR = (() => {
  const H = 118, P = 190, band = [[0, '#00F2FF'], [.18, '#00F2FF'], [.34, '#4BD8B4'], [.5, '#FF9800'], [.625, '#FF9800'], [.78, '#4BD8B4'], [.94, '#00F2FF'], [1, '#00F2FF']];
  const stops = [0, 1].map((n) => band.map(([f, c]) => `<stop offset="${((n + f) / 2).toFixed(3)}" stop-color="${c}"/>`).join('')).join('');
  const near = ([a, b]) => G.holes.reduce((m, h) => (Math.hypot(h[0] - a, h[1] - b) < Math.hypot(m[0] - a, m[1] - b) ? h : m));
  const A = [[200, 560], [330, 600], [420, 520], [480, 620], [590, 500], [690, 570], [750, 450], [942, 471], [960, 375], [1040, 416]].map(near);
  return `<g class="ol oV va"><defs><linearGradient id="li-va" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient>` +
    A.map(([x, y], k) => `<clipPath id="li-vc${k}"><path d="M${x} ${y - H}l23 23h-12V${y}h-22V${y - H + 23}h-12Z"/></clipPath>`).join('') + '</defs>' +
    A.map(([x, y], k) => `<g clip-path="url(#li-vc${k})"><rect style="animation-delay:-${((k * .53) % 2.2).toFixed(2)}s" x="${x - 23}" y="${y - H}" width="46" height="${2 * P}" fill="url(#li-va)"/></g>`).join('') + '</g>';
})();
export const INSIDE_FN = String.raw`function insideScene(t, esc, air) {
      var M = ${JSON.stringify(MARK)}, Q = ${JSON.stringify(LEAD)}, Y = t.layers, A = ' fill="none" stroke="#0D70B2" stroke-linejoin="round" stroke-linecap="round" stroke-width="', c = '<circle cx="1215" cy="815" r="190" ', z = '<polyline class="ol oZ" points="${G.zip}"' + A + '11"/>';
      function im(k) { return '<image class="im" href="' + Y[k].src + '" width="${G.w}" height="${G.h}"/>'; }
      function mk(k, n) { return '<g class="mk' + k + ' mkr"><circle cx="' + M[k][0] + '" cy="' + M[k][1] + '" r="33" stroke="#FFFFFF" stroke-width="4"/><text x="' + M[k][0] + '" y="' + (M[k][1] + 13) + '" text-anchor="middle">' + n + '</text></g>'; }
      var h = '<svg viewBox="0 0 ${G.w} ${G.h}" role="img" aria-label="' + esc(t.alt) + '"><defs><clipPath id="lic">' + c + '/></clipPath></defs>' + im('g') +
        '<g class="ly lL">' + im('l') + '</g><g class="ly lK">' + im('k') + '<path class="ol oV" d="${HOLES}" fill="#0D70B2" stroke="#FFFFFF" stroke-width="1.5"/>' + (air ? '${AIR}' : '') + '<polygon class="ol oK" points="${G.core}"' + A + '6"/>' + mk('K', 3) + mk('V', 4) + '</g>' +
        '<g class="ly lF">' + im('f') + '<polygon class="ol oC" points="${G.lower}"' + A + '6"/>' + z + '</g><g class="ly lU">' + im('u') + '<polygon class="ol oC" points="${G.upper}"' + A + '6"/>' + z + mk('C', 1) + mk('Z', 2) + '</g>' +
        '<g class="l0" transform="translate(47 23)">' + c + 'fill="#FFFFFF" fill-opacity=".6" stroke="#7FB4D8" stroke-width="3" stroke-dasharray="10 12"/><text class="tx" x="1215" y="805" text-anchor="middle">' + esc(t.hint[0]) + '</text><text class="tx" x="1215" y="862" text-anchor="middle">' + esc(t.hint[1]) + '</text></g>';
      ['C', 'Z', 'K', 'V'].forEach(function (k) { var P = t.parts[k], W = P.lens[0];
        h += '<g class="ln n' + k + '"><path d="' + Q[k] + '" stroke="#0D70B2" stroke-width="4" fill="none"/><g transform="translate(47 23)"><image href="' + P.src + '" x="' + P.lens[1] + '" y="' + P.lens[2] + '" width="' + W + '" height="' + W * P.lens[3] + '" preserveAspectRatio="xMidYMid slice" clip-path="url(#lic)"/>' + c + 'fill="none" stroke="#0D70B2" stroke-width="7"/></g><text class="tx nm" x="50" y="82">' + esc(P.n) + '</text></g>'; });
      return h + '</svg>';
    }`;
/* A(part) is the selector that holds when the part is open; AP are the selectors that hold when the mattress is apart */
export const insideCss = (T, A, AP) => {
  const on = (p, r) => A(p).map((x) => x + ' ' + r).join(','), ap = (r) => AP.map((x) => x + ' ' + r).join(','), y = (n) => `{transform:translateY(${n}px)}`;
  return `${T} svg{display:block;width:100%;height:auto}${T} .ol,${T} .ln{opacity:0;transition:opacity .35s}${T} .im{transition:opacity .35s}${T} .tx{font-family:inherit;font-size:42px;font-weight:500;fill:#3E6B8F}${T} .tx.nm{font-size:48px;font-weight:600;fill:#1F5A8A}${T} .mkr text{font-family:inherit;font-size:37px;font-weight:600;fill:#FFFFFF}${T} .mkr circle{fill:#1F5A8A}` +
    /* together: the core settles first, then the upper cover; apart: the upper cover lifts first */
    `${T} .ly{transition:transform .55s cubic-bezier(.3,1.3,.5,1)}${T} .lK{transition-delay:.1s}${T} .lU{transition-delay:.4s}${ap('.ly')}{transition-delay:0s}${ap('.lK')}{transition-delay:.12s}${ap('.lU')}${y(UP)}${ap('.lK')}${y(MIDK)}${T} .lK .mkr{opacity:0;transition:opacity .3s}${ap('.lK .mkr')}{opacity:1}${ap('.lL')},${ap('.lF')}${y(LOW)}` +
    `${on('C', '.lU')},${on('Z', '.lU')}${y(UP - LIFT)}${on('K', '.lK')},${on('V', '.lK')}${y(MIDK - LIFT)}` +
    `${on('C', '.lK .im')},${on('Z', '.lK .im')},${['K', 'V'].map((p) => ['.lU', '.lL', '.lF'].map((l) => on(p, l + ' .im')).join(',')).join(',')}{opacity:.38}` +
    PARTS.map((p) => `${on(p, '.o' + p)},${on(p, '.ln.n' + p)}{opacity:1}${on(p, '.l0')}{display:none}${on(p, `.mk${p} circle`)}{fill:#0D70B2}`).join('') +
    `@media(prefers-reduced-motion:reduce){${T} .ly,${T} .im,${T} .ol,${T} .ln,${T} .lK .mkr{transition:none}}`;
};
/* the television only: when the study opens the parts arrive one after another and settle */
export const ARRIVE = '@media(prefers-reduced-motion:no-preference){@keyframes bbD{from{opacity:0;transform:translateY(-190px)}45%{opacity:1}72%{transform:translateY(5px)}}@keyframes bbL{from{opacity:0;transform:translateY(60px)}72%{transform:translateY(-4px)}}@keyframes bbO{from{opacity:0}}' +
  '.tbs.in .lL,.tbs.in .lF{animation:bbL .5s .15s ease-out backwards}.tbs.in .lK{animation:bbD .55s .6s ease-out backwards}.tbs.in .lU{animation:bbD .55s 1.15s ease-out backwards}.tbs.in .l0,.tbs.in~.tba{animation:bbO .4s 1.65s backwards}.tbs.pV .va rect{animation:bbV 2.2s linear infinite}@keyframes bbV{to{transform:translateY(-190px)}}}';
const pc = (l) => l.map(([x, y]) => (x / G.w * 100).toFixed(1) + '% ' + (y / G.h * 100).toFixed(1) + '%').join(',');
const pts = (s, d = 0) => s.split(' ').map((p) => p.split(',').map(Number)).map(([x, y]) => [x, y + d]);
const circle = ([x, y], r) => Array.from({ length: 12 }, (_, i) => [x + r * Math.cos(i * Math.PI / 6), y + r * Math.sin(i * Math.PI / 6)]);
const band = (d) => { const Z = pts(G.zip, d); return [...Z.map(([x, y]) => [x, y - 20]), ...Z.reverse().map(([x, y]) => [x, y + 24])]; };
/* the touch zones, closed and apart, from the lowest to the highest */
export const HIT = [['K', '0 0', pc(pts(G.core, MIDK))], ['V', '0 0', pc(circle([MARK.V[0], MARK.V[1] + MIDK], 85))], ['C', pc(pts(G.upper)), pc(pts(G.upper, UP))], ['Z', pc(band(0)), pc(band(UP))]];
