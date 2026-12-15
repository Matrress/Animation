// Standard Module flow on the simulated Botanic page (local; no server, no order). usage: node tests/sim/std-flow.cjs [promo]
const { chromium } = require('playwright'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..'), PROMO = process.argv[2] || '0';
let pass = 0, bad = 0; const ok = (c, m) => { if (c) { pass++; console.log('PASS ' + m); } else { bad++; console.log('FAIL ' + m); } };
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), p = await (await b.newContext({ viewport: { width: 1366, height: 900 } })).newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());   // nothing leaves this machine
  await p.goto('file://' + ROOT + '/dist/sim/shop.html?mode=std&promo=' + PROMO); await p.waitForTimeout(2500);
  ok(await p.evaluate(() => document.documentElement.classList.contains('ddtv-classic')), 'the Standard Module is what shows first (ddtv-classic)');
  ok(await p.evaluate(() => !!document.querySelector('#bp-top.dd-live')), 'the live layer is on (dd-live)');
  ok(await p.evaluate(() => document.querySelectorAll('[data-dd-pick]').length === 4 && [...document.querySelectorAll('[data-dd-pick]')].every(e => e.classList.contains('on'))), 'four picker slots are filled');
  const sel = (n) => p.evaluate((n) => { const s = [...document.querySelectorAll('.details-product-option select')][n]; return s.selectedIndex > 0 ? s.options[s.selectedIndex].text : null; }, n);
  // size: family then size
  await p.click('[data-pk="fam"][data-k="king"]'); await p.waitForTimeout(300);
  await p.click('.pk-sz >> nth=0'); await p.waitForTimeout(500);
  ok(/150|King/i.test(await sel(0) || ''), 'a size picker sets the shop\'s SIZE: ' + await sel(0));
  await p.waitForTimeout(1600);
  ok(await p.evaluate(() => /Next: .*· 1 of 4 chosen/.test(document.querySelector('.dd-next')?.getAttribute('data-dd-step') || '')), 'guided step: "Next: … · 1 of 4 chosen"');
  await p.click('[data-pk="firmness"][data-k="Medium"]'); await p.waitForTimeout(500);
  ok(/MEDIUM/.test(await sel(2) || ''), 'firmness picker sets FIRMNESS: ' + await sel(2));
  ok(await p.evaluate(() => !!document.querySelector('a.pk-xf[href]')), 'Extra Firm stays the specialist link (not a native choice)');
  await p.click('[data-pk="depth"][data-k="24"]'); await p.waitForTimeout(500);
  ok(/24/.test(await sel(1) || ''), 'depth picker sets DEPTH: ' + await sel(1));
  ok(!(await p.evaluate(() => !!document.getElementById('ddtv-order')?.querySelector('.ddo__c'))), 'not ready before the fourth choice');
  ok(/Still to choose: Covers/i.test(await p.evaluate(() => document.getElementById('ddtv-order')?.textContent || '')), '"Still to choose: Covers"');
  await p.click('[data-pk="cover"][data-k="2"]'); await p.waitForTimeout(700);
  ok(/Aloe/i.test(await sel(3) || ''), 'cover picker sets COVERS: ' + await sel(3));
  const ready = await p.evaluate(() => ({ g: document.querySelector('button.dd-ready') ? 1 : 0, t: document.getElementById('ddtv-order')?.innerText || '' }));
  ok(ready.g === 1 && /Your order is ready/.test(ready.t) && /All four choices/.test(ready.t), 'Add to Bag turns green and the card says: Your order is ready (All four choices)');
  ok(/checkout/i.test(ready.t) && /place order/i.test(ready.t), 'the four-step strip is shown');
  if (PROMO !== '0') ok(await p.evaluate(() => /You save £[\d ,.]+ \(\d+%\)/.test(document.getElementById('ddtv-order').innerText)), 'promotion ' + PROMO + '%: "You save £X (n%)" in the order card');
  else ok(!/You save/.test(ready.t), 'no promotion: no "You save"');
  // two-way: change the shop's dropdown, the picker follows
  await p.evaluate(() => { const s = document.querySelectorAll('.details-product-option select')[2]; s.selectedIndex = 3; s.dispatchEvent(new Event('change', { bubbles: true })); }); await p.waitForTimeout(700);
  ok(await p.evaluate(() => document.querySelector('[data-pk="firmness"][data-k="Firm"]')?.getAttribute('aria-pressed') === 'true'), 'the shop\'s dropdown moves the picker (two-way)');
  // topic bar, switch to the compact module and back
  await p.click('#bp-bar [data-dd-jump="bp-hygiene"]'); await p.waitForFunction(() => { const y = scrollY; clearTimeout(window.__st); if (window.__sy === y) return (window.__n = (window.__n || 0) + 1) > 3; window.__sy = y; window.__n = 0; return false; }, null, { polling: 120, timeout: 6000 }).catch(() => {});   // the page is long now: wait until the smooth scroll has stopped
  ok(await p.evaluate(() => document.getElementById('bp-hygiene').getBoundingClientRect().top < 120 && document.getElementById('bp-hygiene').open), 'the topic bar brings Hygiene into view, open, under the bar');
  ok(await p.evaluate(() => getComputedStyle(document.querySelector('#bp-bar .bp-cmp')).display !== 'none'), 'the bar offers the Compact Module');
  await p.click('#bp-bar [data-dd-compact]'); await p.waitForTimeout(1500);
  ok(await p.evaluate(() => !document.documentElement.classList.contains('ddtv-classic')), 'the Compact Module (television) opens on request');
  ok(errs.length === 0, 'no JS errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
  await p.screenshot({ path: '/tmp/claude-0/-home-user/07e0f9c1-a5b9-5d94-82d3-67196afd6d6d/scratchpad/std-flow-' + PROMO + '.png' });
  await b.close(); console.log('\n' + pass + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
})();
