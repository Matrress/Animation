/* The sections of the pillows, to scale. The same measurements as the 3D models (tools/render3d.py): flat pillows with rounded edges, and the wave of Bio Anatomic. */
import { MODELS } from './models.mjs';
const W = [[0, 10.6], [1.5, 11.3], [6.5, 12], [13, 10.6], [20.5, 8.1], [28, 9.2], [34, 10], [38.5, 9.4], [40, 8.8]];
const dl = W.slice(1).map((q, i) => (q[1] - W[i][1]) / (q[0] - W[i][0])), sl = W.map((_, i) => (i === 0 ? dl[0] : i === W.length - 1 ? dl[i - 1] : dl[i - 1] * dl[i] <= 0 ? 0 : 2 * dl[i - 1] * dl[i] / (dl[i - 1] + dl[i])));   /* a smooth curve through the measured points */
function wave(y) { for (let i = 1; i < W.length; i++) if (y <= W[i][0]) { const [a, p] = W[i - 1], [b, q] = W[i], h = b - a, t = (y - a) / h, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * p + (t3 - 2 * t2 + t) * h * sl[i - 1] + (3 * t2 - 2 * t3) * q + (t3 - t2) * h * sl[i]; } return W[W.length - 1][1]; }
export const depthOf = (key) => MODELS[key].dims[1];
/* the outline of the section from left to right, in cm: [x, height] of the upper surface, and the lower one */
export function section(key, press) {
  const w = depthOf(key), H = MODELS[key].dims[2], r = Math.min(H / 2 * .94, 6.2), n = 160, up = [], lo = [];
  for (let i = 0; i <= n; i++) { const x = w * i / n, d = Math.min(x, w - x); let t, b;
    if (key === 'bio') { const e = d < 2.6 ? 2.6 - Math.sqrt(2.6 * 2.6 - (2.6 - d) ** 2) : 0; t = wave(x) - e; b = d < 1.2 ? 1.2 - Math.sqrt(1.44 - (1.2 - d) ** 2) : 0; }
    else { const e = d < r ? r - Math.sqrt(Math.max(0, r * r - (r - d) ** 2)) : 0; t = H - e; b = e; }
    if (press) t -= press.depth * Math.exp(-(((x - press.x) / press.s) ** 2));
    up.push([x, t]); lo.push([x, b]); }
  return { up, lo, w, H };
}
