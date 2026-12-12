/* Revision 16, read-only check on a live product page: the page loads its own pointer, and the television file it asks for is
   answered from the local build (nothing is uploaded, nothing is written to the shop, the bag is never touched).
   Usage: node test/rev16-live.cjs <page url> <live tv file name> <local tv file> <out prefix> */
const { chromium } = require('playwright'); const fs = require('fs');
const [url, liveName, local, out] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1440, height: 1120 } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  let served = 0;
  await p.route('**/ddtv/' + liveName + '*', (r) => { served++; r.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(local, 'utf8') }); });
  const path = require('path'), CUBES = path.join(__dirname, '..', 'assets', 'cover-cubes');
  await p.route(/\/ddtv\/cover-cube-[a-z-]+-[0-9a-f]{20}\.webp/, (r) => { const n = r.request().url().split('/').pop().replace(/-[0-9a-f]{20}\.webp.*$/, '.webp'); const f = path.join(CUBES, n); if (!fs.existsSync(f)) return r.continue(); served++; r.fulfill({ status: 200, contentType: 'image/webp', body: fs.readFileSync(f) }); });
  await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForTimeout(9000);
  for (const t of ['Decline', 'Accept']) { try { await p.click('text=' + t, { timeout: 1500 }); break; } catch (e) {} }
  const start = await p.evaluate(() => ({ tvFirst: document.documentElement.classList.contains('ddtv-on'), classic: document.documentElement.classList.contains('ddtv-classic'), standardButton: !!document.getElementById('ddtv-to-standard') }));
  console.log('start: ' + JSON.stringify(start)); await p.screenshot({ path: out + '-start.png' });
  if (!start.tvFirst) for (const t of ['Open the Optimised Preview', 'Open the Compact Module']) { try { await p.click('text=' + t, { timeout: 2500 }); break; } catch (e) {} }
  await p.waitForTimeout(2500);
  const shot = async (sel, name) => { if (sel) { await p.locator(sel).first().click(); await p.waitForTimeout(1500); } await p.screenshot({ path: out + '-' + name + '.png' }); };
  const steps = [['[data-ch=support]', 'support'], ['.pn.zsub', 'zones'], ['[data-ch=expect]', 'expect'], ['[data-go="3"]', 'covers']];
  for (const [s, n] of steps) { try { await shot(s, n); } catch (e) { console.log('FAIL', n, e.message.split('\n')[0]); } }
  try { await p.evaluate(() => { const r = document.getElementById('ddtv-experience').shadowRoot; const t = r.querySelector('.tiles.cube4'); t && t.scrollIntoView({ block: 'start' }); }); await p.waitForTimeout(1500); await p.screenshot({ path: out + '-cubes.png' }); } catch (e) { console.log('FAIL cubes', e.message.split('\n')[0]); }
  const bar = await p.evaluate(() => { const h = document.getElementById('ddtv-experience'), r = h && h.shadowRoot; return r ? [...r.querySelectorAll('[data-ch]')].map((x) => x.textContent.trim()).join(' | ') : 'no tv'; });
  console.log('served from local: ' + served + '\nexplore: ' + bar + '\nerrors: ' + (errs.join(' / ') || 'none'));
  await b.close();
})();
