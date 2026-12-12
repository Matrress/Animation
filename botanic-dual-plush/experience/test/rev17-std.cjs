/* Revision 17: the Standard Module loads only when it is opened. Read-only, on the live page, local build answering the TV file.
   Usage: node test/rev17-std.cjs <dp|bo> <out dir> */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [m, out] = process.argv.slice(2);
const MAN = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'dist', 'tv2', 'manifest.json'), 'utf8'))[m];
const URL = m === 'dp' ? 'https://divinedunlop.com/products/botanic-dual-plush-100-organic-latex-mattress-organic-latex-topper' : 'https://divinedunlop.com/products/botanic-original-100-organic-latex-mattress-dunlop';
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  const req = []; let phase = 'load';
  p.on('request', (r) => { const u = r.url(); if (/\.(webp|jpe?g|png|mp4|svg)(\?|$)/i.test(u) && /divinedunlop|cloudfront/.test(u)) req.push(phase + ' ' + r.resourceType() + ' ' + u.split('/').pop().slice(0, 60)); });
  const loaded = [];
  await p.route(/media\.divinedunlop\.com\/ddtv\/[a-z-]+-(tv|std)-[0-9a-f]{20}\.js/, (r) => { const kind = /-std-/.test(r.request().url()) ? 'std' : 'tv'; loaded.push(phase + ':' + kind); r.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(path.join(__dirname, '..', 'dist', 'tv2', MAN[kind]), 'utf8') }); });
  await p.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForTimeout(10000);
  for (const t of ['Decline', 'Accept']) { try { await p.click('text=' + t, { timeout: 1500 }); break; } catch (e) {} }
  const descMedia = await p.evaluate(() => { const d = document.querySelector('.product-details__description'); return d ? { img: d.querySelectorAll('img').length, lazy: d.querySelectorAll('img[loading=lazy]').length, video: d.querySelectorAll('video').length, art: d.querySelectorAll('[data-dd-art]').length, pick: d.querySelectorAll('[data-dd-pick]').length, filled: d.querySelectorAll('[data-dd-art].on,[data-dd-pick].on').length } : null; });
  console.log('before: files ' + loaded.join(',') + ' · description ' + JSON.stringify(descMedia));
  const before = req.length; phase = 'std';
  await p.locator('#ddtv-experience').locator('[data-a=classic]').click();
  await p.waitForTimeout(6000);
  const after = await p.evaluate(() => { const d = document.querySelector('.product-details__description'); return { classic: document.documentElement.classList.contains('ddtv-classic'), filled: d ? d.querySelectorAll('[data-dd-art].on,[data-dd-pick].on').length : -1, back: !!document.getElementById('ddtv-backbox') }; });
  console.log('after: files ' + loaded.join(',') + ' · ' + JSON.stringify(after));
  await p.screenshot({ path: path.join(out, m + '-std-top.png') });
  try { await p.evaluate(() => { const e = document.querySelector('[data-dd-pick].on, [data-dd-art].on'); if (e) e.scrollIntoView({ block: 'center' }); }); await p.waitForTimeout(1500); await p.screenshot({ path: path.join(out, m + '-std-pick.png') }); } catch (e) {}
  console.log('media requests at load: ' + before + ', after opening the standard view: ' + (req.length - before));
  console.log(req.slice(0, 40).join('\n'));
  console.log('errors: ' + (errs.join(' / ') || 'none'));
  await b.close();
})();
