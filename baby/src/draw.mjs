/* The drawings of Baby & Junior: plain lines, true to one scale, every word live text. One function for the television, the steps and the Classic View.
   o.kind: 'depth' (one mattress seen from its end, cm at 5 units each, the outline of 16 cm behind it) · 'fit' (the frame from above, measured inside; o.gap shows a loose fit)
   · 'max' (the mattress in a cot, under the line its maker allows) · 'rest' (support from below, a small and even adaptation above). */
export const DRAW_FN = String.raw`function sketch(o, esc) {
      var D = '#2F2E2C', A = '#8C8375', L = '#DAD4C9', K = '#FFF9E9', C = '#FFFFFF', E = '#CDBF97', h = '', i, H, y;
      function tx(x, y, t, s, a, w, f) { return '<text x="' + x + '" y="' + y + '" font-size="' + (s || 13) + '" text-anchor="' + (a || 'middle') + '" font-weight="' + (w || 600) + '" fill="' + (f || D) + '">' + esc(t) + '</text>'; }
      function ln(d, c, w, x) { return '<path d="' + d + '" fill="none" stroke="' + (c || D) + '" stroke-width="' + (w || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (x || '') + '/>'; }
      function ar(x1, y1, x2, y2, c) { var v = x1 === x2, a = 4; return ln('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + (v ? 'M' + (x1 - a) + ' ' + (y1 + a) + 'L' + x1 + ' ' + y1 + 'L' + (x1 + a) + ' ' + (y1 + a) + 'M' + (x2 - a) + ' ' + (y2 - a) + 'L' + x2 + ' ' + y2 + 'L' + (x2 + a) + ' ' + (y2 - a) : 'M' + (x1 + a) + ' ' + (y1 - a) + 'L' + x1 + ' ' + y1 + 'L' + (x1 + a) + ' ' + (y1 + a) + 'M' + (x2 - a) + ' ' + (y2 - a) + 'L' + x2 + ' ' + y2 + 'L' + (x2 - a) + ' ' + (y2 + a)), c || A, 1.8); }
      function box(x, y, w, h0) { var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '" rx="7" fill="' + C + '" stroke="' + D + '" stroke-width="1.6"/><rect x="' + (x + 6) + '" y="' + (y + 6) + '" width="' + (w - 12) + '" height="' + (h0 - 12) + '" rx="3" fill="' + K + '" stroke="' + E + '" stroke-width="1"/>', c = ''; for (var j = x + 17; j < x + w - 14; j += 15) c += 'M' + j + ' ' + (y + 6) + 'v' + (h0 - 12) * .62; return s + '<path d="' + c + '" stroke="' + E + '" stroke-width="3.4" stroke-linecap="butt" fill="none" opacity=".75"/>'; }
      function plan(x, y, w, h0) { var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '" rx="6" fill="' + C + '" stroke="' + E + '" stroke-width="1.4"/>', c = ''; for (var j = x + 14; j < x + w - 10; j += 17) c += 'M' + j + ' ' + (y + 6) + 'q7 ' + (h0 - 12) / 6 + ' 0 ' + (h0 - 12) / 3 + 't0 ' + (h0 - 12) / 3 + 't0 ' + (h0 - 12) / 3; return s + ln(c, '#BCD6E8', 1.4); }
      var vb = '0 0 240 150';
      if (o.kind === 'depth') {
        H = o.cm * 5; y = 132 - H; vb = '6 44 216 96';
        h = ln('M4 132H226', L, 2) + (o.cm < 16 ? '<rect x="16" y="52" width="150" height="80" rx="7" fill="none" stroke="' + L + '" stroke-width="1.5" stroke-dasharray="4 4"/>' : '') + box(16, y, 150, H) + ln('M170 ' + y + 'h14M170 132h14', A, 1.4) + ar(177, y + 1, 177, 131) + tx(190, y + H / 2 + 6, o.cm, 21, 'start') + tx(190, y + H / 2 + 20, 'cm', 12, 'start', 500);
      } else if (o.kind === 'fit') {
        vb = '0 0 300 178'; var gx = o.gap ? 24 : 0, gy = o.gap ? 13 : 0;
        h = '<rect x="34" y="34" width="232" height="126" rx="9" fill="#FFFFFF" stroke="' + D + '" stroke-width="8"/>'; if (o.gap) h += '<rect x="38" y="38" width="224" height="118" rx="5" fill="#D3E8F7"/>';
        h += plan(39 + gx, 39 + gy, 222 - 2 * gx, 116 - 2 * gy);
        if (o.gap) h += ar(39, 97, 62, 97, A) + ar(238, 97, 261, 97, A) + tx(150, 101, o.words ? o.words[0] : 'Gaps at the ends', 14);
        else h += ar(41, 126, 259, 126) + ar(76, 41, 76, 153) + '<rect x="103" y="74" width="122" height="34" rx="7" fill="#FFFFFF"/>' + tx(164, 96, o.words ? o.words[0] : 'Length × width', 15) + tx(150, 18, o.words ? o.words[1] : 'Measured inside the frame', 13, 'middle', 500);
      } else if (o.kind === 'max') {
        vb = '0 0 340 178'; h = ''; for (i = 46; i < 300; i += 20) h += 'M' + i + ' 34V122'; h = ln(h, L, 5) + ln('M24 34H316', D, 7) + ln('M24 18V166M316 18V166', D, 9) + ln('M24 150H316', D, 6);
        h += box(33, 96, 274, 50) + ln('M20 78H320', A, 2.4, ' stroke-dasharray="7 5"') + '<rect x="78" y="50" width="184" height="24" rx="6" fill="#FFFFFF"/>' + tx(170, 67, o.words ? o.words[0] : 'Your cot’s maximum depth', 13) + '<rect x="112" y="108" width="116" height="25" rx="6" fill="#FFFFFF"/>' + tx(170, 125, o.words ? o.words[1] : '10 or 12 cm', 14);
      } else if (o.kind === 'rest') {
        vb = '0 4 340 160'; h = '<path d="M24 76Q24 68 32 68H90C120 68 126 77 170 77S220 68 250 68H308Q316 68 316 76V140Q316 148 308 148H32Q24 148 24 140Z" fill="' + K + '" stroke="' + D + '" stroke-width="1.8"/>';
        for (i = 46; i < 306; i += 22) h += '<path d="M' + i + ' ' + (i > 104 && i < 236 ? 84 : 76) + 'V126" stroke="' + E + '" stroke-width="4" opacity=".7"/>';
        h += '<ellipse cx="170" cy="44" rx="62" ry="33" fill="#CFE6F6" stroke="' + D + '" stroke-width="1.8"/>'; for (i = 0; i < 3; i++) h += ln('M' + (138 + i * 32) + ' 124V99m-7 8l7 -8l7 8', D, 3);
        h += tx(170, 49, o.words ? o.words[0] : 'Your child', 14) + '<rect x="120" y="128" width="100" height="17" rx="4" fill="' + K + '"/>' + tx(170, 142, o.words ? o.words[1] : 'Even support', 12.5);
      }
      return '<svg class="duo" viewBox="' + vb + '" role="img" aria-label="' + esc(o.label || '') + '">' + h + '</svg>';
    }`;
