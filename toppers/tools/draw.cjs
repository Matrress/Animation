/* The toppers' own drawings, to scale and without words (the words are live text over them). Every thickness comes from the published structure in src/models.mjs.
   People: only the owner's sleeper (partners/src/sleeper.mjs), scaled evenly. Run: node toppers/tools/draw.cjs */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'top-'));
(async () => {
  const { MODELS, painter } = await import('../src/models.mjs'); const { SLEEP } = await import('../../partners/src/sleeper.mjs');
  const TINT = { Soft: '#EEF8FC', Medium: '#CBE6F2', Firm: '#96C5DC', 'Extra Firm': '#6FA9C6', '': '#FBF6E6' }, INK = '#6E91AA', CV = '#FFFFFF';
  const pts = (a) => a.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');
  /* rows from the top: { cm, k: 'cover' | 'latex', t: firmness name, split: [left, right] }; x,y = lower left front corner */
  function block(x, y, w, rows, k, dx, dy, plain) {
    const H = rows.reduce((n, r) => n + r.cm, 0) * k, top = y - H; let s = '', yy = top;
    s += `<polygon points="${pts([[x, top], [x + dx, top - dy], [x + w + dx, top - dy], [x + w, top]])}" fill="${CV}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
    for (let i = 1; i < 7; i++) { const a = i / 7; s += `<line x1="${x + dx * a}" y1="${top - dy * a}" x2="${x + w + dx * a}" y2="${top - dy * a}" stroke="#D2E4EA" stroke-width="${dx > 100 ? 3 : 1.2}"/>`; }
    for (const r of rows) { const h = r.cm * k, parts = r.split ? [[x, w / 2, r.split[0]], [x + w / 2, w / 2, r.split[1]]] : [[x, w, r.t || '']];
      const side = r.k === 'cover' ? '#EEF4F7' : TINT[parts[parts.length - 1][2]];
      s += `<polygon points="${pts([[x + w, yy], [x + w + dx, yy - dy], [x + w + dx, yy - dy + h], [x + w, yy + h]])}" fill="${side}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
      for (const [px, pw, t] of parts) { s += `<rect x="${px}" y="${yy}" width="${pw}" height="${h}" fill="${r.k === 'cover' ? CV : TINT[t]}" stroke="${INK}" stroke-width="2.2"/>`;
        if (r.k === 'cover') { const n = Math.round(pw / (k * 3.2)), q = pw / n; for (let i = 0; i < n; i++) s += `<path d="M${px + q * i + 2} ${yy + h * 0.62} q${q / 2} ${-h * 0.5} ${q - 4} 0" fill="none" stroke="${INK}" stroke-opacity=".6" stroke-width="1.6"/>`; }
        else if (!plain) { const n = Math.max(4, Math.round(pw / (k * 1.9))), q = (pw - 16) / n, len = h * 0.42; for (let i = 0; i < n; i++) s += `<rect x="${px + 8 + q * (i + 0.5) - k * 0.12}" y="${i % 2 ? yy + h - 2 - len : yy + 2}" width="${Math.max(3, k * 0.24)}" height="${len}" rx="${k * 0.1}" fill="#234C68" fill-opacity=".2"/>`; } }
      yy += h; }
    return s;
  }
  const svg = (w, h, b, bg) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${bg || '#F7FAFB'}"/>${b}</svg>`;
  /* the owner's sleeper on a cut-away bed: layers follow the line his drawing gives the surface, less and less with depth */
  function bed(x, y, W, rows, u, sc) {   /* x,y: left end of the surface; u: px per cm; sc: scale of the figure */
    const off = (W - SLEEP.w * sc) / 2, dip = (px) => { const q = SLEEP.surf, v = (px - x - off) / sc; if (v <= q[0][0] || v >= 1478) return 0; for (let j = 1; j < q.length; j++) if (v <= q[j][0]) return Math.max(0, (q[j - 1][1] + (q[j][1] - q[j - 1][1]) * (v - q[j - 1][0]) / (q[j][0] - q[j - 1][0])) * sc); return 0; };
    const tot = rows.filter((r) => !r.bed).reduce((n, r) => n + r.cm, 0); let d = 0, s = '';
    const line = (dep) => { const f = Math.max(0, 1 - dep / tot), a = []; for (let i = 0; i <= 120; i++) { const px = x + W * i / 120; a.push([px, y + dep * u + dip(px) * f]); } return a; };
    for (const r of rows) { const a = line(d), b = line(d + r.cm).reverse(); s += `<polygon points="${pts([...a, ...b])}" fill="${r.bed ? '#DDEBED' : r.k === 'cover' ? CV : TINT[r.t || '']}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
      if (r.k === 'latex') { const n = Math.round(W / (u * 2.2)); for (let i = 1; i < n; i++) { const px = x + W * i / n, dd = dip(px) * Math.max(0, 1 - d / tot), db = dip(px) * Math.max(0, 1 - (d + r.cm) / tot), y0 = y + d * u + dd, y1 = y + (d + r.cm) * u + db, len = (y1 - y0) * 0.42; s += `<line x1="${px}" x2="${px}" y1="${i % 2 ? y1 - 3 - len : y0 + 3}" y2="${i % 2 ? y1 - 3 : y0 + 3 + len}" stroke="#234C68" stroke-opacity=".22" stroke-width="${Math.max(3, u * 0.22)}"/>`; } }
      if (r.bed) for (let i = 1; i < 12; i++) s += `<line x1="${x + W * i / 12}" x2="${x + W * i / 12}" y1="${y + d * u + 10}" y2="${y + (d + r.cm) * u - 10}" stroke="#FFFFFF" stroke-width="3"/>`;
      d += r.cm; }
    const g = (p, f, st, w) => `<path d="${p}" fill="${f}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
    return s + `<g transform="translate(${x + off} ${y}) scale(${sc})">${g(SLEEP.pillow, '#FFFFFF', INK, 2)}${g(SLEEP.base, 'none', INK, 2)}${g(SLEEP.body, '#CFE1EF', '#234C68', 3)}</g>`;
  }
  const b = await chromium.launch(), p = await b.newPage();
  for (const [key, M] of Object.entries(MODELS)) {
    const OUT = path.join(ROOT, 'source', key), jobs = [], paint = painter(key), n = M.depths.length, max = Math.max(...M.depths);
    const ghost = (x, y, w, cm, k, dx, dy) => { const t = y - cm * k; return `<path d="M${x} ${y} V${t} L${x + dx} ${t - dy} H${x + w + dx} V${y - dy}" fill="none" stroke="${INK}" stroke-opacity=".55" stroke-width="2" stroke-dasharray="9 9"/>`; };
    for (const cm of M.depths) jobs.push(['depth-' + cm, 1100, 745, svg(1100, 745, (cm < max ? ghost(110, 640, 720, max, 28, 170, 85) : '') + block(110, 640, 720, M.rows(cm), 28, 170, 85), '#DDEBED')]);
    const row = (w, k, bw, x0, base, dx, dy) => { const step = w / n; return M.depths.map((cm, i) => block(step * i + (step - bw - dx) / 2, base, bw, M.rows(cm), k, dx, dy)).join('') + `<line x1="30" y1="${base + 3}" x2="${w - 30}" y2="${base + 3}" stroke="${INK}" stroke-width="3"/>`; };
    jobs.push(['depths-row', 1048, 464, svg(1048, 464, row(1048, 15, n === 3 ? 230 : 170, 0, 368, 46, 26))]);
    jobs.push(['depths-all', 1684, 1232, svg(1684, 1232, row(1684, 42, n === 3 ? 400 : 290, 0, 930, 80, 48))]);
    jobs.push(['depths-two', 1048, 464, svg(1048, 464, block(80, 368, 340, M.rows(M.depths[0]), 15, 62, 32) + block(570, 368, 340, M.rows(max), 15, 62, 32) + `<line x1="50" y1="371" x2="998" y2="371" stroke="${INK}" stroke-width="3"/>`)]);
    /* where the topper works: on the mattress the customer already has */
    jobs.push(['onmattress', 1048, 464, svg(1048, 464, bed(40, 190, 968, [...M.rows(M.mid), { cm: 18, bed: 1 }], 8.6, 0.6))]);
    if (key === 'bio-support-dual') { const mix = (x, w, u, y, k, up, lo) => block(x, y, w, [{ cm: 1, k: 'cover' }, { cm: 5, k: 'latex', t: up }, { cm: 5, k: 'latex', t: lo }, { cm: 1, k: 'cover' }], k, u, u * 0.5, true);   /* words lie over these layers, so the channels are left out */
      jobs.push(['mixes', 1048, 464, svg(1048, 464, mix(50, 400, 60, 330, 21, 'Soft', 'Medium') + mix(560, 400, 60, 330, 21, 'Medium', 'Firm'))]);
      jobs.push(['mixes-big', 1684, 1232, svg(1684, 1232, mix(80, 640, 90, 900, 46, 'Soft', 'Medium') + mix(900, 640, 90, 900, 46, 'Medium', 'Firm'))]);
      /* the same two layers in both orders: they are not glued, so either can lie on top */
      const turn = (cx, cy, h, g, w) => [[-g, 1], [g, -1]].map(([dx, up]) => { const x = cx + dx, a = cy + up * h, b = cy - up * h; return `<path d="M${x} ${a} V${b} M${x - w * 1.8} ${b + up * w * 2} L${x} ${b} L${x + w * 1.8} ${b + up * w * 2}" fill="none" stroke="#234C68" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; }).join('');
      jobs.push(['swap', 1048, 464, svg(1048, 464, mix(50, 400, 60, 330, 21, 'Medium', 'Firm') + mix(560, 400, 60, 330, 21, 'Firm', 'Medium') + turn(535, 214, 34, 10, 4.5))]);
      jobs.push(['swap-big', 1684, 1232, svg(1684, 1232, mix(80, 640, 90, 900, 46, 'Medium', 'Firm') + mix(900, 640, 90, 900, 46, 'Firm', 'Medium') + turn(855, 640, 74, 19, 8))]); }
    if (key === 'partners-topper') { const side = (x, y, w, t, u, sc) => bed(x, y, w, [{ cm: 1, k: 'cover' }, { cm: 2, k: 'latex', t: '' }, { cm: 8, k: 'latex', t }, { cm: 1, k: 'cover' }], u, sc);
      jobs.push(['pair', 1048, 464, svg(1048, 464, side(24, 150, 488, 'Medium', 15, 0.285) + side(536, 150, 488, 'Firm', 15, 0.315))]);
      jobs.push(['pair-big', 1684, 1232, svg(1684, 1232, side(60, 260, 1050, 'Medium', 18, 0.62) + side(60, 830, 1050, 'Firm', 18, 0.685))]);
      jobs.push(['split', 1048, 464, svg(1048, 464, block(150, 366, 640, M.rows(12), 20, 120, 62))]); }
    const body = 'data:image/webp;base64,' + fs.readFileSync(path.join(ROOT, '..', 'ambient', 'source', 'media-web', 'sleep.webp')).toString('base64');
    const TILE = ['#D2E4EA', '#2D5E7D', '#D2E4EA', '#234C68', '#D2E4EA', '#D2E4EA', '#D2E4EA'], FORCE = [0.5, 0.3, 0.8, 1, 0.8, 0.45, 0.55];
    const zones = (w, h, iw, ix, iy, ph, th, a) => { const L = w * 8 / 740, z = (w * 727 / 740 - L) / 7, ih = iw * 1024 / 1820, bd = iy + ih * 0.745;
      let s = `<defs><clipPath id="c"><rect width="${w}" height="${ph}"/></clipPath><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FE3F2"/><stop offset="1" stop-color="#7FE3F2" stop-opacity=".12"/></linearGradient><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#234C68" stop-opacity="0"/><stop offset="1" stop-color="#234C68" stop-opacity=".62"/></linearGradient></defs><g clip-path="url(#c)"><image href="@IMG@" x="${ix}" y="${iy}" width="${iw}" height="${ih}"/><rect y="${bd}" width="${w}" height="${ph - bd}" fill="url(#sh)"/>`;
      for (let i = 0; i < 7; i++) { const x = L + z * i, c = x + z / 2, H = a * FORCE[i], bb = ph - a * 0.12, t = bb - H, q = a * 0.13; if (i) s += `<line x1="${x}" y1="${bd}" x2="${x}" y2="${ph}" stroke="#FFFFFF" stroke-opacity=".4" stroke-width="2"/>`; s += `<path d="M${c} ${t} l${q * 1.9} ${q * 2} h${-q * 1.05} V${bb} h${-q * 1.7} V${t + q * 2} h${-q * 1.05} Z" fill="url(#ar)"/>`; }
      s += '</g>'; for (let i = 0; i < 7; i++) s += `<rect x="${L + z * i + 2}" y="${ph + 8}" width="${z - 4}" height="${th}" rx="8" fill="${TILE[i]}"/>`; return s; };
    jobs.push(['zones-study', 1684, 1232, svg(1684, 1232, zones(1684, 1232, 1790, -40, -20, 986, 226, 190))], ['zones-row', 1048, 464, svg(1048, 464, zones(1048, 464, 1080, -12, -172, 382, 74, 78))]);
    for (const [name, w, h, s] of jobs) { await p.setViewportSize({ width: w, height: h }); await p.setContent('<body style="margin:0">' + paint(s).replace('@IMG@', body)); await p.waitForTimeout(120); const png = path.join(TMP, 'x.png'); await p.screenshot({ path: png });
      execFileSync('python3', ['-I', '-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],"WEBP",quality=88,method=6)', png, path.join(OUT, name + '.webp')]); }
    console.log(key, jobs.length, 'drawings'); }
  await b.close(); })();
