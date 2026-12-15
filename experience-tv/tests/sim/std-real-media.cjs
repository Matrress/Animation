// Pre-publication test of the NEW Botanic description with the REAL published television and phone files (media host; read-only).
// Nothing is applied to Ecwid. usage: NODE_PATH=$(npm root -g) node tests/sim/std-real-media.cjs
const { chromium } = require('playwright'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
let pass = 0, bad = 0; const ok = (c, m) => { if (c) { pass++; console.log('PASS ' + m); } else { bad++; console.log('FAIL ' + m); } };
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), p = await (await b.newContext({ viewport: { width: 1366, height: 900 } })).newPage();
  const errs = [], media = []; p.on('pageerror', (e) => errs.push(e.message));
  p.on('response', (r) => { if (/media\.divinedunlop\.com/.test(r.url())) media.push(r.status()); });
  await p.route(/^https?:\/\/(?!localhost|media\.divinedunlop\.com)/, (r) => r.abort());
  await p.route(/^https:\/\/media\.divinedunlop\.com\//, (r) => r.continue());
  await p.goto('file://' + ROOT + '/dist/sim/shop-real-media.html?mode=std&promo=20'); await p.waitForTimeout(6000);
  // open every collapse once (lazy pictures inside a closed collapse load only when it opens), then scroll so every lazy picture is requested
  await p.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
  for (let y = 0; y < 30000; y += 700) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(120); }
  await p.waitForTimeout(3000);
  const st = await p.evaluate(() => { const ours = [...document.images].filter((i) => /media\.divinedunlop\.com/.test(i.currentSrc || i.getAttribute('src') || '')); return { live: !!document.querySelector('#bp-top.dd-live'), picks: document.querySelectorAll('[data-dd-pick]').length, pics: ours.filter((i) => i.complete && i.naturalWidth > 0).length, imgs: ours.length, broken: ours.filter((i) => i.complete && i.naturalWidth === 0).map((i) => (i.currentSrc || i.src).slice(-50)) }; });
  ok(st.live, 'the real television file is running on the page (dd-live)');
  ok(st.picks >= 4, 'the four pickers are drawn (' + st.picks + ')');
  ok(st.imgs > 0 && st.pics === st.imgs && st.broken.length === 0, 'every picture from the media host loads (' + st.pics + ' of ' + st.imgs + (st.broken.length ? '; broken: ' + st.broken.join(', ') : '') + ')');
  // back to the customer's view: collapses closed again, then the steps
  await p.evaluate(() => document.querySelectorAll('.dd-lbx, #bp-firmness-more').forEach((d) => { d.open = false; })); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(400);
  const fb = media.filter((s) => s !== 200 && s !== 206);
  ok(media.length > 0 && fb.length === 0, 'every media-host request answers 200 or 206 (films use partial responses) (' + media.length + ' requests' + (fb.length ? ', failed: ' + fb.join(',') : '') + ')');
  ok(await p.evaluate(() => !!document.getElementById('bp-firmness-more') && !document.getElementById('bp-firmness-more').open), 'firmness collapse is present and closed');
  await p.click('[data-pk="fam"][data-k="king"]'); await p.waitForTimeout(300); await p.click('.pk-sz >> nth=0'); await p.waitForTimeout(1200);
  ok(await p.evaluate(() => /Next: Choose your firmness/.test(document.getElementById('bp-firmness')?.getAttribute('data-dd-step') || '')), 'after a size the page leads to firmness (real bundle)');
  ok(await p.evaluate(() => getComputedStyle(document.querySelector('.details-product-price__value'), '::after').content.includes('in total')), 'price says "in total"');
  ok(await p.evaluate(() => getComputedStyle(document.querySelector('.product-details__product-price-taxes')).display === 'none'), 'no tax line');
  ok(errs.length === 0, 'no JS errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
  await b.close(); console.log('\n' + pass + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
})();
