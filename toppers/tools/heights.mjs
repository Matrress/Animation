// Writes the two pictures of the Dual heights drawing: source/bio-support-dual/heights.webp (no lettering) and shop/bio-support-dual-heights-<hash>.jpg (with it)
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { execFileSync } from 'node:child_process';
import { svg, words } from '../src/heights-drawing.mjs'; import { labelsSvg } from '../src/front-labels.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.join(path.dirname(new URL(import.meta.url).pathname), '..'), T = fs.mkdtempSync('/tmp/dw-');
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 2000, height: 1500 } });
const page = async (words_) => { await p.setContent(`<link href="https://api.fontshare.com/v2/css?f[]=chillax@400,500,600&display=swap" rel="stylesheet"><style>body{margin:0}svg{display:block}.o{position:absolute;left:0;top:0;width:2000px;height:1500px}</style>${svg()}${words_ ? labelsSvg(words_, 'meet', 'class="o"') : ''}`, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); };
await page(null); await p.screenshot({ path: T + '/base.png' }); await page(words); await p.screenshot({ path: T + '/full.jpg', type: 'jpeg', quality: 93 });
console.log('Chillax', await p.evaluate(() => document.fonts.check('600 20px Chillax')));
const over = await p.evaluate(() => { const t = [...document.querySelectorAll('.o text')].map((e) => [e.textContent, e.getBoundingClientRect()]); const bad = []; t.forEach(([n, r], i) => { if (r.x < 0 || r.right > 2000) bad.push('outside ' + n); t.slice(i + 1).forEach(([m, q]) => { if (r.x < q.right - 2 && q.x < r.right - 2 && r.y < q.bottom - 8 && q.y < r.bottom - 8) bad.push(n + ' | ' + m); }); }); return bad; });
console.log('overlaps', over.length, over.slice(0, 6));
await b.close();
execFileSync('python3', ['-I', '-c', `from PIL import Image;Image.open('${T}/base.png').convert('RGB').resize((1800,1350),Image.LANCZOS).save('${R}/source/bio-support-dual/heights.webp','WEBP',quality=88,method=6)`]);
const jpg = fs.readFileSync(T + '/full.jpg'), name = `bio-support-dual-heights-${crypto.createHash('sha256').update(jpg).digest('hex').slice(0, 20)}.jpg`;
for (const f of fs.readdirSync(R + '/shop')) if (f.startsWith('bio-support-dual-heights-')) fs.unlinkSync(R + '/shop/' + f);
fs.writeFileSync(R + '/shop/' + name, jpg); console.log(name);
