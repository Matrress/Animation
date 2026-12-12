import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'fs';
const mods = process.argv.slice(2).filter(a => a.endsWith('.mjs'));
const only = process.argv.slice(2).filter(a => !a.endsWith('.mjs'));
const scale = Number(process.env.SCALE || 1);
fs.mkdirSync('out', { recursive: true }); fs.mkdirSync('html', { recursive: true });
const b = await chromium.launch();
for (const m of mods) {
  const mod = await import('./' + m);
  const set = Object.values(mod).find(v => v && typeof v === 'object' && !Array.isArray(v) && Object.values(v).every(f => typeof f === 'function'));
  for (const [name, fn] of Object.entries(set)) {
    if (only.length && !only.some(o => name.startsWith(o))) continue;
    const html = fn();
    const m2 = html.match(/html,body\{width:(\d+)px;height:(\d+)px/);
    const w = +m2[1], h = +m2[2];
    fs.writeFileSync(`${name}.html`, html);
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
    await p.goto('file://' + process.cwd() + `/${name}.html`);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(150);
    const ov = await p.evaluate(() => { const r = []; document.querySelectorAll('.cc,.lc,.rc,.gal,.ix').forEach(e => { if (e.scrollHeight > e.clientHeight + 2) r.push(e.className + ' +' + (e.scrollHeight - e.clientHeight)); }); return r; });
    await p.screenshot({ path: `out/${name}.${scale > 1 ? 'jpg' : 'png'}`, ...(scale > 1 ? { type: 'jpeg', quality: 88 } : {}) });
    console.log(name, w + 'x' + h, ov.length ? 'OVERFLOW ' + ov.join(', ') : 'ok');
    await p.close();
  }
}
await b.close();
