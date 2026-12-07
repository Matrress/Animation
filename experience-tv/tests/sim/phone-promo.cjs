// Phone module on the simulated Botanic page: the dock says what a promotion saves (local; no server). usage: node tests/sim/phone-promo.cjs [promo]
const { chromium, devices } = require('playwright'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..'), PROMO = process.argv[2] || '15';
let pass = 0, bad = 0; const ok = (c, m) => { if (c) { pass++; console.log('PASS ' + m); } else { bad++; console.log('FAIL ' + m); } };
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  await p.goto('file://' + ROOT + '/dist/sim/shop.html?mode=phone&promo=' + PROMO); await p.waitForSelector('#cfg-cta button', { timeout: 15000 }); await p.waitForTimeout(800);
  await p.click('#cfg-cta button'); await p.waitForSelector('#cfg .gx', { timeout: 8000 }); await p.waitForTimeout(500);
  const pick = async (role, i) => { const x = p.locator('#cfg [data-act="pick"][data-role="' + role + '"]').nth(i); await x.scrollIntoViewIfNeeded(); await x.click(); await p.waitForTimeout(800); };
  const next = async () => { await p.locator('#cfg .gx-dock [data-act="next"]').first().click(); await p.waitForTimeout(800); };
  await pick('size', 3); await next(); await pick('firmness', 1); await next(); await pick('depth', 0); await next(); await pick('cover', 1);
  const dock = () => p.evaluate(() => (document.querySelector('#cfg .gx-dock') || {}).textContent.replace(/\s+/g, ' '));
  const d = await dock();
  if (PROMO !== '0') ok(/You save £[\d ,.]+ \(\d+%\) · Discount included/.test(d), 'promotion ' + PROMO + '%: the dock says "You save £X (n%) · Discount included": ' + d.slice(0, 160));
  else ok(!/You save/.test(d), 'no promotion: no "You save"');
  ok(await p.evaluate(() => document.querySelector('#cfg .gx').scrollWidth <= window.innerWidth + 1), 'no horizontal overflow at 390 px');
  ok(errs.length === 0, 'no JS errors' + (errs.length ? ': ' + errs[0] : ''));
  await b.close(); console.log('\n' + pass + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
})();
