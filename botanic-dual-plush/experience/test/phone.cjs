/* Phone layer (390 × 844, touch): the Dual Plush phone TV over the live test page, route-intercepted.
   Picks Size → Depth → Firmness mix → Covers (fabric, then Cover Finish) → Review, and checks each pick lands in Ecwid's own select. */
const { open } = require('./lib.cjs');
const OUT = process.argv[2] || '/tmp/claude-0/s/286197479323/scratchpad/pw';
(async () => {
  const { browser, page, errors } = await open({ ctx: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' } });
  page.on('pageerror', e => console.log('STACK', (e.stack || '').split('\n').slice(0, 3).join(' | ')));
  await page.goto((process.env.DDTV_URL || 'https://divinedunlop.com/products/botanic-dual-plush-tv-test?ddtv=test'), { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForSelector('#cfg-cta button', { timeout: 60000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: OUT + '/ph-0-page.png' });
  const dec = page.locator('.ins-control__text', { hasText: 'Decline' }); if (await dec.count()) { await dec.first().click().catch(() => {}); await page.waitForTimeout(800); }
  const nat = () => page.evaluate(() => [...document.querySelectorAll('.product-details-module select, .details-product-option select')].map(s => (s.options[s.selectedIndex] || {}).text || ''));
  const radios = () => page.evaluate(() => [...document.querySelectorAll('.product-details-module input[type=radio]:checked, .details-product-option input[type=radio]:checked')].map(r => r.value));
  await page.click('#cfg-cta button');
  await page.waitForSelector('#cfg .gx', { timeout: 10000 });
  await page.waitForTimeout(600);
  const shot = async (n) => { await page.waitForTimeout(700); await page.screenshot({ path: OUT + '/ph-' + n + '.png' }); };
  const pick = async (role, i) => { const b = page.locator('#cfg [data-act="pick"][data-role="' + role + '"]').nth(i); await b.scrollIntoViewIfNeeded(); await b.click(); await page.waitForTimeout(900); };
  const next = async () => { await page.locator('#cfg .gx-dock [data-act="next"]').first().click(); await page.waitForTimeout(900); };
  const state = async () => page.evaluate(() => ({ title: (document.querySelector('#cfg .gx-top') || {}).textContent, price: (document.querySelector('#cfg .gx-dock') || {}).textContent.replace(/\s+/g, ' ').slice(0, 200),
    picks: [...document.querySelectorAll('#cfg [data-act="pick"]')].map(b => b.getAttribute('data-role')).filter((v, i, a) => a.indexOf(v) === i) }));
  await shot('1-size'); console.log('size', JSON.stringify(await state()));
  await pick('size', 3); await shot('1b-size-picked'); await next();
  await shot('2-depth'); console.log('depth', JSON.stringify(await state()));
  await pick('depth', 0); await next();
  await shot('3-firm'); console.log('firm', JSON.stringify(await state()));
  await pick('firmness', 1); await shot('3b-firm-picked'); await next();
  await shot('4-cover'); console.log('cover', JSON.stringify(await state()));
  await pick('cover', 1); await shot('4b-cover-fabric');
  console.log('finish buttons', await page.locator('#cfg [data-role="finish"]').count());
  await pick('finish', 0); await shot('4c-cover-finish'); await next();
  await shot('5-review'); console.log('review', JSON.stringify(await state()));
  const rv = await page.evaluate(() => [...document.querySelectorAll('#cfg .gx-rv li')].map(l => l.textContent.replace(/\s+/g, ' ').trim()));
  console.log('review rows', JSON.stringify(rv));
  console.log('native selects', JSON.stringify(await nat()), 'radios', JSON.stringify(await radios()));
  const natPrice = await page.evaluate(() => (document.querySelector('.details-product-price__value, .product-details__product-price') || {}).textContent);
  console.log('native price', natPrice);
  console.log('bag events', JSON.stringify(await page.evaluate(() => (window.__ddtvEvents || []).map(e => e.event))));
  /* overflow check */
  console.log('overflow', await page.evaluate(() => document.querySelector('#cfg .gx').scrollWidth > window.innerWidth + 1));
  /* back to the standard page */
  const nb = page.locator('#cfg [data-act="native"]'); if (await nb.count()) { await nb.first().click(); await shot('6-native'); }
  console.log('errors', JSON.stringify(errors.filter(e => /pageerror/.test(e) && !/in promise/.test(e))));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
