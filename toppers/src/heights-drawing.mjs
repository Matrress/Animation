/* Bio Support Dual, the three heights to scale (owner, 26 Dec 2026: "make a separate drawing for Dual"). One source for both forms:
   the shapes become a picture without lettering, the words are laid over it as text (so a translation can replace them).
   40 px = 1 cm; the cover is 1 cm above and 1 cm below, the rest is two equal layers. */
const NAVY = '#154963', BLUE = '#3F84A6', INK = '#1B2A38', PX = 40, FLOOR = 1190, COLS = [40, 690, 1340];
export const HEIGHTS = [[10, '3.9'], [12, '4.7'], [14, '5.5']];
const W = (t, x, y, size, c = INK, o = {}) => ({ t, x, y, a: 0, size, c, w: 500, ...o });
export const words = [
  W('BIO SUPPORT DUAL: HEIGHT OPTIONS', 1000, 112, 82, NAVY, { mid: 1, w: 600 }),
  W('Support below. Comfort above. You decide which lies on top.', 1000, 184, 46, BLUE, { mid: 1 }),
  W('Light Mix: Medium for support, Soft for comfort. Under 60 kg.', 1000, 270, 42, INK, { mid: 1 }),
  W('Safe Mix: Firm for support, Medium for comfort. From 60 to 95 kg.', 1000, 328, 42, INK, { mid: 1 })
];
let shapes = '';
const rect = (x, y, w, h, r, fill, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
const line = (x1, y1, x2, y2, c = BLUE, sw = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${sw}"/>`;
HEIGHTS.forEach(([cm, inch], i) => {
  const x = COLS[i], bx = x + 262, bw = 220, top = FLOOR - cm * PX, lay = (cm - 2) / 2, L = lay * PX;
  if (i) shapes += line(x - 14, 390, x - 14, 1215, '#D3E3EE', 3);
  shapes += rect(x + 160, 385, 400, 96, 18, NAVY);
  words.push(W(`${cm} cm / ${inch} in`, x + 360, 449, 52, '#FFFFFF', { mid: 1, w: 600 }), W('TOTAL HEIGHT', x + 360, 528, 34, NAVY, { mid: 1 }));
  const cover = (y) => { let s = rect(bx, y + 2, bw, PX - 4, 16, '#FFFFFF', 'stroke="#B9CBD8" stroke-width="3"'); for (let k = bx + 14; k < bx + bw - 30; k += 32) s += `<path d="M${k} ${y + 26}l12-12l12 12" fill="none" stroke="#C9D8E3" stroke-width="3"/>`; return s; };
  const latex = (y, h, fill) => { let s = rect(bx, y + 2, bw, h - 4, 14, fill, 'stroke="#D5C39A" stroke-width="2"'); for (let ry = y + 28, n = 0; ry < y + h - 16; ry += 32, n++) for (let rx = bx + 24 + (n % 2) * 17; rx < bx + bw - 14; rx += 34) s += `<circle cx="${rx}" cy="${ry}" r="6" fill="#B9A474"/>`; return s; };
  shapes += cover(top) + latex(top + PX, L, '#F8F0DC') + latex(top + PX + L, L, '#EEDDB4') + cover(FLOOR - PX);
  const label = (name, size, y) => { words.push(W(name, bx - 34, y - 6, 34, INK, { end: 1 }), W(size, bx - 34, y + 34, 34, NAVY, { end: 1, w: 600 })); shapes += line(bx - 24, y, bx - 2, y) + `<circle cx="${bx - 2}" cy="${y}" r="6" fill="${BLUE}"/>`; };
  label('Top cover', '1 cm', top + 20); label('Comfort layer', `${lay} cm`, top + PX + L / 2); label('Support layer', `${lay} cm`, top + PX + L * 1.5); label('Bottom cover', '1 cm', FLOOR - 20);
  const ax = bx + bw + 70, mid = (top + FLOOR) / 2;
  shapes += line(ax, top + 6, ax, mid - 46, NAVY) + line(ax, mid + 46, ax, FLOOR - 6, NAVY) + `<path d="M${ax - 10} ${top + 22}L${ax} ${top + 4}L${ax + 10} ${top + 22}M${ax - 10} ${FLOOR - 22}L${ax} ${FLOOR - 4}L${ax + 10} ${FLOOR - 22}" fill="none" stroke="${NAVY}" stroke-width="3"/>`;
  words.push(W(`${cm} cm`, ax, mid + 13, 38, NAVY, { mid: 1, w: 600 }));
});
shapes += rect(60, 1245, 1880, 205, 26, '#FFFFFF', 'stroke="#D3E3EE" stroke-width="3"') + line(690, 1275, 690, 1420, '#D3E3EE') + line(1320, 1275, 1320, 1420, '#D3E3EE');
[['NOT GLUED', 'Change which layer lies on top', 'to fine-tune the feel.'], ['NATURAL LATEX', 'Dunlop technology, with', 'seven zones in each layer.'], ['COVER INCLUDED', '1 cm above and 1 cm below', 'are part of every height.']]
  .forEach(([h, a, b], i) => { const x = 375 + i * 625; words.push(W(h, x, 1310, 40, NAVY, { mid: 1, w: 600 }), W(a, x, 1368, 34, INK, { mid: 1 }), W(b, x, 1414, 34, INK, { mid: 1 })); });
export const svg = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1500" width="2000" height="1500">${rect(0, 0, 2000, 1500, 0, '#FBFDFE')}${shapes}</svg>`;
