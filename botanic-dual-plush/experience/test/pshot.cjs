/* Local screenshots against the LIVE PREVIEW build (simulated Ecwid page; preview/build-preview.mjs <dir>).
   Usage: node test/pshot.cjs <preview-dir> <W> <H> <mode> cmd... ; cmd = c:<sel> click | pc:<sel> pick+confirm | s:<file> screenshot | e:<sel> element shot to the last s: file | w:<ms> */
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const [dir, W, H, mode, ...cmds] = process.argv.slice(2);
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
srv.listen(0, async () => {
  const port = srv.address().port, browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: +W, height: +H } });
  const errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
  await page.goto(`http://127.0.0.1:${port}/shop.html?mode=${mode}`); await page.waitForTimeout(2500);
  for (const c of cmds) { const i = c.indexOf(':'), k = c.slice(0, i), v = c.slice(i + 1);
    try {
      if (k === 'c') { await page.locator(v).first().click(); await page.waitForTimeout(700); }
      else if (k === 'pc') { await page.locator(v).first().click(); await page.waitForTimeout(600); await page.locator(v).first().click(); await page.waitForTimeout(1200); }
      else if (k === 's') await page.screenshot({ path: v });
      else if (k === 'e') { const [sel, f] = v.split('>>'); await page.locator(sel).first().screenshot({ path: f }); }
      else if (k === 'w') await page.waitForTimeout(+v);
      else if (k === 'js') console.log(JSON.stringify(await page.evaluate(v)));
    } catch (e) { console.log('FAIL', c, e.message.split('\n')[0]); }
  }
  console.log(errs.join('\n')); await browser.close(); srv.close();
});
