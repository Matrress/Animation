/* Revision 17, read-only check on a live product page: the page loads its own pointer; the television file it asks for (and the
   Standard Module's drawing kit) are answered from the local build. Nothing is uploaded, nothing is written to the shop, the bag is
   never pressed. Usage: node test/rev17-live.cjs <dp|bo> <out dir> [width height] */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [m, out, vw, vh] = process.argv.slice(2);
const MAN = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'dist', 'tv2', 'manifest.json'), 'utf8'))[m];
const URL = m === 'dp' ? 'https://divinedunlop.com/products/botanic-dual-plush-100-organic-latex-mattress-organic-latex-topper' : 'https://divinedunlop.com/products/botanic-original-100-organic-latex-mattress-dunlop';
const W = +(vw || 1440), Hh = +(vh || 1120);
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: Hh } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message + ' @ ' + String(e.stack || '').split('\n').slice(1,4).join(' | '))); p.on('console', (c) => { if (c.type() === 'error' && /ddtv/i.test(c.text())) errs.push(c.text().slice(0, 200)); });
  const loaded = [];
  await p.route(/media\.divinedunlop\.com\/ddtv\/[a-z-]+-(tv|std)-[0-9a-f]{20}\.js/, (r) => {
    const u = r.request().url(), kind = /-std-/.test(u) ? 'std' : 'tv'; loaded.push(kind);
    r.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(path.join(__dirname, '..', 'dist', 'tv2', MAN[kind]), 'utf8') });
  });
  await p.goto(URL + (process.env.Q || ''), { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForTimeout(9000);
  for (const t of ['Decline', 'Accept']) { try { await p.click('text=' + t, { timeout: 1500 }); break; } catch (e) {} }
  const host = () => p.evaluate(() => { const h = document.getElementById('ddtv-experience'); if (h) h.scrollIntoView({ block: 'start' }); return !!(h && h.shadowRoot && h.shadowRoot.querySelector('.tv')); });
  console.log('tv2 mounted:', await host(), ' loaded:', loaded.join(','));
  await p.waitForTimeout(1200);
  const R = (sel) => p.locator('#ddtv-experience').locator(sel);
  const shot = async (name) => { await p.waitForTimeout(900); await p.locator('#ddtv-experience .tv').screenshot({ path: path.join(out, m + '-' + name + '.png') }); };
  const click = async (sel, i = 0) => { await R(sel).nth(i).click(); };
  const plan = JSON.parse(process.env.PLAN || '[]');
  await shot('start');
  for (const [name, ...sels] of plan) {
    try { for (const s of sels) { if (typeof s === 'number') await p.waitForTimeout(s); else if (s && s.fill) await R(s.fill).first().pressSequentially(String(s.v), { delay: 60 }); else if (s && s.dbl) await R(s.dbl).nth(s.i || 0).dblclick(); else await click(s); } await shot(name); }
    catch (e) { console.log('FAIL', name, e.message.split('\n')[0]); }
  }
  const sel = await p.evaluate(() => [...document.querySelectorAll('.details-product-option select')].map((s) => s.options[s.selectedIndex] && s.options[s.selectedIndex].text).join(' | '));
  console.log('shop selects: ' + sel + '\nfiles loaded: ' + loaded.join(',') + '\nerrors: ' + (errs.join(' / ') || 'none'));
  await b.close();
})();
