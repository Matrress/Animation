/* Touch the Bed (the owner, 25 Dec 2026): the bed in its parts. A tap on the left side, the right side, the topper or the join lights that part, lifts the
   topper and says what the part does; each side takes its own firmness. The two pictures are cut from the owner's own photograph (tools/media.py, 1b).
   Shared by the television (state in S.tb) and the Classic View (details elements, no script, so that it works on a phone). Units: pixels of touchmats.webp. */
import { SIL } from './duo-figure.mjs';
export const TOUCH_FN = 'var TSIL = ' + JSON.stringify(SIL) + ';\n    ' + String.raw`function touchLayers(g, t) {
      var h = '', X = [[316, 884, 121, 883], [889, 1456, 886, 1653]], CX = [508, 1262], TN = ['#EAF6FD', '#A5D5F2', '#62ADDF'];
      for (var i = 0; i < 2; i++) { var q = X[i], k = g[i], P = q[0] + ',509 ' + q[1] + ',509 ' + q[3] + ',841 ' + q[3] + ',962 ' + (q[3] - 12) + ',975 ' + (q[2] + 12) + ',975 ' + q[2] + ',962 ' + q[2] + ',841', n = 'LR'.charAt(i);
        h += '<g class="s' + n + ' mv' + n + '" style="isolation:isolate"><ellipse cx="' + (i ? 1290 : 480) + '" cy="962" rx="470" ry="58" fill="url(#tbs)"/><g clip-path="url(#tb' + n + ')"><image href="' + t.base + '" y="497" width="1846" height="490"/></g><polygon points="' + P + '" fill="' + TN[k] + '" style="mix-blend-mode:multiply" opacity="' + [.35, .8, .9][k] + '"/>';
        if (k === 2) for (var c = 0; c < 2; c++) { var y = c ? 924 : 872; h += '<rect x="' + (q[2] + 3) + '" y="' + y + '" width="' + (q[3] - q[2] - 6) + '" height="19" fill="#4E3119"/><path d="' + (function () { var s = '', j; for (j = q[2] + 10; j < q[3] - 16; j += 17) s += 'M' + j + ' ' + (y + 5 + (j * 7) % 9) + 'l12 ' + ((j % 3) * 4 - 4); return s; })() + '" stroke="#B07A48" stroke-width="2.4" stroke-linecap="round" fill="none"/>'; }
        var him = g[i] === g[1 - i] ? i === 1 : k > g[1 - i], who = him ? 'm' : 'w', ink = him ? '#134A70' : '#076DA6';   /* the heavier sleeper takes the firmer side */
        h += '<g class="who"><rect x="' + (CX[i] - 340) + '" y="862" width="236" height="82" rx="41" fill="#FFFFFF" stroke="' + ink + '" stroke-width="3"/><path transform="translate(' + (CX[i] - 298) + ' 870) scale(.066)" d="' + TSIL[who].d + '" fill="' + ink + '" fill-rule="evenodd"/><text x="' + (CX[i] - 265) + '" y="916" style="font-family:inherit;font-size:38px;font-weight:600;fill:' + ink + '">' + (him ? t.him : t.her) + '</text></g>';
        for (var a = 0; a <= k; a++) { var ax = CX[i] + (a - k / 2) * 62, d = 'M' + ax + ' 958V866m-19 21l19 -23l19 23'; h += '<path d="' + d + '" stroke="#FFFDF8" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="#076DA6" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; }
        h += '<polygon class="sx" points="' + P + '" fill="#EDF6FC"/><polygon class="ol" points="' + P + '" fill="none" stroke="#076DA6" stroke-width="7" stroke-linejoin="round"/></g>'; }
      return h + '<g class="sJ"><path class="ol" d="M886.5 509L884.500 976" stroke="#076DA6" stroke-width="13" stroke-linecap="round"/></g>';
    }
    function touchScene(t, g, esc, names) {
      var TP = '334,460 1436,460 1449,468 1639,752 1639,800 1630,808 141,808 132,800 132,752 321,468';
      return '<svg viewBox="0 0 1846 1334" role="img" aria-label="' + esc(t.alt) + '"><defs><radialGradient id="tbh"><stop offset="0" stop-color="#076DA6"/><stop offset=".55" stop-color="#2F9BD6" stop-opacity=".6"/><stop offset="1" stop-color="#9BD3F3" stop-opacity="0"/></radialGradient><radialGradient id="tbg" cx=".5" cy=".42" r=".72"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#F6FBFE"/><stop offset="1" stop-color="#CFE4F2"/></radialGradient><radialGradient id="tbs"><stop offset="0" stop-color="#5E86A2" stop-opacity=".55"/><stop offset=".7" stop-color="#7FA4BD" stop-opacity=".25"/><stop offset="1" stop-color="#9DBBD0" stop-opacity="0"/></radialGradient><clipPath id="tbL"><rect width="884.500" height="1334"/></clipPath><clipPath id="tbR"><rect x="884.500" width="962" height="1334"/></clipPath></defs><rect width="1846" height="1334" fill="url(#tbg)"/>' +
        '<g class="lay">' + touchLayers(g, t) + '</g>' +
        '<g class="tt"><image href="' + t.top + '" x="110" y="447" width="1555" height="375"/><g class="sT"><polygon class="sx" points="' + TP + '" fill="#EDF6FC"/><polygon class="ol" points="' + TP + '" fill="none" stroke="#076DA6" stroke-width="7" stroke-linejoin="round"/></g><text class="tx" x="886" y="424" text-anchor="middle">' + esc(t.parts.T.n) + '</text></g>' +
        '<text class="tx nL mvL" x="502" y="1050" text-anchor="middle">' + esc(names[0]) + '</text><text class="tx nR mvR" x="1270" y="1050" text-anchor="middle">' + esc(names[1]) + '</text></svg>';
    }`;
/* the lights: A(part) is the selector that holds when the part is open */
export const touchCss = (T, A) => {
  const L = (p, r) => A(p).map((x) => x + ' ' + r).join(','), P = ['L', 'R', 'T'];
  return `${T} svg{display:block;width:100%;height:auto}${T} .sx{opacity:0}${T} .ol{opacity:0}${T} .sx,${T} .ol{transition:opacity .35s}${T} .tt{transition:transform .6s cubic-bezier(.3,.8,.3,1)}${T} .tx{font-family:inherit;font-size:46px;font-weight:600;fill:#2F2E2C}` +
    ['L', 'R', 'J'].map((p) => `${L(p, '.tt')}{transform:translateY(-190px)}`).join('') +
    P.map((p) => P.filter((q) => q !== p).map((q) => `${L(p, `.s${q} .sx`)}{opacity:.74}`).join('') + `${L(p, `.s${p} .ol`)}{opacity:1}`).join('') + `${L('J', '.sJ .ol')}{opacity:1}` +
    /* the bed comes apart and goes together: the two sides, then the topper; transform and opacity only, once */
    `${T} :is(.mvL,.mvR){transition:transform .7s cubic-bezier(.3,.9,.3,1)}` + A('A').map((x) => `${x} .mvL{transform:translateX(-92px)}${x} .mvR{transform:translateX(92px)}${x} .tt{transform:translateY(-262px)}`).join('') +
    `@media(prefers-reduced-motion:reduce){${T} :is(.tt,.sx,.ol,.mvL,.mvR){transition:none}}`;
};
export const HIT = { L: '17.1% 38.2%,47.9% 38.2%,47.9% 73.4%,6.4% 73.4%,6.4% 63%', R: '48.1% 38.2%,78.9% 38.2%,89.6% 63%,89.6% 73.4%,48.1% 73.4%', T: '18% 34.4%,78% 34.4%,88.9% 56.5%,88.9% 60.6%,7.1% 60.6%,7.1% 56.5%', J: '46.1% 60.8%,49.9% 60.8%,49.9% 74%,46.1% 74%' };
