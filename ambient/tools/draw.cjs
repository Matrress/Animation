/* Ambient's own drawings, to scale, without words (the words are live text over them): the four depths (card, study, reading) and the seven-zone map.
   1 cm of quilted cover above and below, the latex core between (16 / 18 / 20 / 26 cm finished = 14 / 16 / 18 / 24 cm of core). No Extra Firm
   cutaway: its layer dimensions are not confirmed. Run: node ambient/tools/draw.cjs */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const OUT = path.join(__dirname, '..', 'source', 'media-web'), TMP = fs.mkdtempSync(path.join(require('os').tmpdir(), 'amb-'));
/* one block in cabinet projection: x,y = lower left front corner; w = front width, k = px per cm, cm = finished depth, dx/dy = the receding edge */
function block(x, y, w, cm, k, dx, dy) {
  const H = cm * k, c = k, top = y - H, pt = (a) => a.map((p) => p.join(',')).join(' ');
  let s = `<polygon points="${pt([[x, top], [x + dx, top - dy], [x + w + dx, top - dy], [x + w, top]])}" fill="url(#gt)" stroke="#6E91AA" stroke-width="2.5" stroke-linejoin="round"/>`;
  for (let i = 1; i < 7; i++) { const a = i / 7; s += `<line x1="${x + dx * a}" y1="${top - dy * a}" x2="${x + w + dx * a}" y2="${top - dy * a}" stroke="#D2E4EA" stroke-width="3"/>`; }
  s += `<polygon points="${pt([[x + w, y], [x + w + dx, y - dy], [x + w + dx, top - dy], [x + w, top]])}" fill="#D2E4EA" stroke="#6E91AA" stroke-width="2.5" stroke-linejoin="round"/>`;
  s += `<polygon points="${pt([[x + w, y - c], [x + w + dx, y - dy - c], [x + w + dx, top - dy + c], [x + w, top + c]])}" fill="#F3EEDD" stroke="#6E91AA" stroke-width="1.5"/>`;
  s += `<rect x="${x}" y="${top}" width="${w}" height="${H}" rx="3" fill="#FFFFFF" stroke="#6E91AA" stroke-width="2.5"/>`;
  s += `<rect x="${x + 1.5}" y="${top + c}" width="${w - 3}" height="${H - 2 * c}" fill="#FBF6E6" stroke="#6E91AA" stroke-width="1.5"/>`;
  const n = Math.round(w / (k * 2.1)), st = (w - 24) / n, ch = (H - 2 * c);   /* the moulded channels, open from the top and from below */
  for (let i = 0; i < n; i++) { const cx = x + 12 + st * (i + 0.5), up = i % 2 === 0, len = ch * 0.44, y0 = up ? top + c + 2 : top + H - c - 2 - len; s += `<rect x="${cx - k * 0.2}" y="${y0}" width="${k * 0.4}" height="${len}" rx="${k * 0.18}" fill="#DCD2B4"/>`; }
  for (let i = 0; i < Math.round(w / (k * 3)); i++) { const q = w / Math.round(w / (k * 3)); for (const yy of [top, top + H - c]) s += `<path d="M${x + q * i + 2} ${yy + c / 2} q${q / 2} ${-c * 0.42} ${q - 4} 0" fill="none" stroke="#6E91AA" stroke-opacity=".55" stroke-width="1.6"/>`; }
  return s;
}
const DEFS = '<defs><linearGradient id="gt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F7FAFB"/></linearGradient></defs>';
const svg = (w, h, body, bg) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${DEFS}<rect width="${w}" height="${h}" fill="${bg || '#F7FAFB'}"/>${body}</svg>`;
function ghost(x, y, w, cm, k, dx, dy) { const t = y - cm * k; return `<path d="M${x} ${y} V${t} L${x + dx} ${t - dy} H${x + w + dx} V${y - dy}" fill="none" stroke="#6E91AA" stroke-opacity=".5" stroke-width="2" stroke-dasharray="9 9"/>`; }
const jobs = [];
for (const cm of [16, 18, 20, 26]) jobs.push(['depth-' + cm, 1100, 745, svg(1100, 745, (cm < 26 ? ghost(120, 660, 700, 26, 19, 170, 95) : '') + block(120, 660, 700, cm, 19, 170, 95), '#DDEBED')]);
const four = (w, h, k, bw, gap, x0, base, dx, dy) => [16, 18, 20, 26].map((cm, i) => block(x0 + i * (bw + gap), base, bw, cm, k, dx, dy)).join('') + `<line x1="${x0 - 30}" y1="${base + 3}" x2="${w - 40}" y2="${base + 3}" stroke="#6E91AA" stroke-width="3"/>`;
jobs.push(['depths-all', 1684, 1232, svg(1684, 1232, four(1684, 1232, 27, 270, 125, 70, 960, 70, 44))]);
jobs.push(['depths-row', 1048, 464, svg(1048, 464, four(1048, 464, 9.6, 170, 78, 48, 372, 44, 26))]);
jobs.push(['depths-two', 1048, 464, svg(1048, 464, block(80, 372, 340, 16, 10.4, 60, 32) + block(570, 372, 340, 26, 10.4, 60, 32) + '<line x1="50" y1="375" x2="998" y2="375" stroke="#6E91AA" stroke-width="3"/>')]);
/* the seven zones (25 Dec 2026, the owner asked for another photograph): the evening bedroom scene of his own zone film, seven equal tiles under it and an
   arrow for how firmly each zone answers, after the arrows of that film. The shoulders (more give) and the pelvis (steadier) stand out. */
const body = 'data:image/webp;base64,' + fs.readFileSync(path.join(OUT, 'sleep.webp')).toString('base64');
const TILE = ['#D2E4EA', '#2D5E7D', '#D2E4EA', '#234C68', '#D2E4EA', '#D2E4EA', '#D2E4EA'], FORCE = [0.5, 0.3, 0.8, 1, 0.8, 0.45, 0.55];
function zones(w, h, iw, ix, iy, ph, th, a) {   /* iw: width of the whole photograph; ix, iy: its place; ph: the height shown; a: the tallest arrow */
  const L = w * 8 / 740, R = w * 727 / 740, z = (R - L) / 7, ih = iw * 1024 / 1820, bed = iy + ih * 0.745;   /* bed: a little below the sleeping surface */
  let s = `<defs><clipPath id="c"><rect width="${w}" height="${ph}"/></clipPath><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FE3F2"/><stop offset="1" stop-color="#7FE3F2" stop-opacity=".12"/></linearGradient><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#234C68" stop-opacity="0"/><stop offset="1" stop-color="#234C68" stop-opacity=".62"/></linearGradient></defs><g clip-path="url(#c)"><image href="${body}" x="${ix}" y="${iy}" width="${iw}" height="${ih}"/><rect y="${bed}" width="${w}" height="${ph - bed}" fill="url(#sh)"/>`;
  for (let i = 0; i < 7; i++) { const x = L + z * i, c = x + z / 2, H = a * FORCE[i], b = ph - a * 0.12, t = b - H, q = a * 0.13;
    if (i) s += `<line x1="${x}" y1="${bed}" x2="${x}" y2="${ph}" stroke="#FFFFFF" stroke-opacity=".4" stroke-width="2"/>`;
    s += `<path d="M${c} ${t} l${q * 1.9} ${q * 2} h${-q * 1.05} V${b} h${-q * 1.7} V${t + q * 2} h${-q * 1.05} Z" fill="url(#ar)"/>`; }
  s += '</g>';
  for (let i = 0; i < 7; i++) s += `<rect x="${L + z * i + 2}" y="${ph + 8}" width="${z - 4}" height="${th}" rx="8" fill="${TILE[i]}"/>`;
  return s; }
jobs.push(['zones-study', 1684, 1232, svg(1684, 1232, zones(1684, 1232, 1790, -40, -20, 986, 226, 190))]);
jobs.push(['zones-row', 1048, 464, svg(1048, 464, zones(1048, 464, 1080, -12, -172, 382, 74, 78))]);
(async () => { const b = await chromium.launch(), p = await b.newPage();
  for (const [n, w, h, s] of jobs) { await p.setViewportSize({ width: w, height: h }); await p.setContent('<body style="margin:0">' + s); await p.waitForTimeout(150); const png = path.join(TMP, n + '.png'); await p.screenshot({ path: png });
    execFileSync('python3', ['-I', '-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],"WEBP",quality=88,method=6)', png, path.join(OUT, n + '.webp')]); console.log(n, w, h, fs.statSync(path.join(OUT, n + '.webp')).size); }
  await b.close(); })();
