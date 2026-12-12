const { open } = require('./lib.cjs');
const W = +process.argv[2] || 1440, H = +process.argv[3] || 900, tag = process.argv[4] || 'f';
const native = (page) => page.evaluate(() => {
  const r = [...document.querySelectorAll('.product-details')].find(e => e.offsetParent) || document.querySelector('.product-details'); const o = {};
  r.querySelectorAll('.details-product-option').forEach(b => { const t = (b.querySelector('.details-product-option__title, legend, label') || {}).textContent || '?'; const s = b.querySelector('select'); o[t.replace(/\s+/g, ' ').trim()] = s ? (s.options[s.selectedIndex] || {}).text : null; });
  o.__price = (r.querySelector('.details-product-price__value') || {}).textContent; return o; });
(async () => {
  const { browser, page, errors } = await open({ ctx: { viewport: { width: W, height: H } } });
  await page.goto((process.env.DDTV_URL || 'https://divinedunlop.com/products/botanic-dual-plush-tv-test?ddtv=test&ignite=0'), { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForSelector('#ddtv-experience', { timeout: 60000, state: 'attached' }); await page.waitForTimeout(5000);
  { const cm = page.getByText('Open the Compact Module').first(); if (await cm.isVisible().catch(() => false)) { await cm.click(); await page.waitForTimeout(3000); } }
  await page.evaluate(() => document.querySelectorAll('[class*="cookie"],[class*="consent"]').forEach(e => e.remove()));
  const c = async (sel, wait) => { await page.locator(sel).first().click(); await page.waitForTimeout(wait || 700); };
  const pickConfirm = async (sel) => { await c(sel, 650); await c(sel, 1300); };
  const tvState = () => page.evaluate(() => { const s = window.DDTVX.state(); return { tv: s.tv, price: s.price }; });
  const report = []; const step = async (name) => { report.push([name, await tvState(), await native(page)]); };
  try {
  await c('#chbar [data-go="0"]'); await page.screenshot({ path: tag + '-s0.png' });
  const g = page.locator('[data-sgrp]'); if (await g.count()) await c('[data-sgrp="king"]');
  await pickConfirm('[data-size]'); await step('size'); await page.screenshot({ path: tag + '-s1.png' });
  await c('#chbar [data-go="1"]'); await pickConfirm('[data-depth="1"]'); await step('depth'); await page.screenshot({ path: tag + '-s2.png' });
  await c('#chbar [data-go="2"]'); await page.screenshot({ path: tag + '-s3a.png' }); await pickConfirm('[data-firm="Extra Firm + Firm"]'); await step('firmness'); await page.screenshot({ path: tag + '-s3.png' });
  await c('#chbar [data-go="3"]'); await page.screenshot({ path: tag + '-s4a.png' }); await pickConfirm('[data-cover="3"]'); await step('cover (fabric)');
  await page.screenshot({ path: tag + '-s5a.png' }); await pickConfirm('[data-finish="1"]'); await step('cover (finish)'); await page.screenshot({ path: tag + '-s5.png' });
  await c('#chbar [data-go="4"]', 1800); await page.screenshot({ path: tag + '-s6.png' });
  report.push(['tvPrice', await page.locator('#price').first().innerText().catch(() => null)]);
  await c('#chbar [data-ch="why"]'); await c('#rail [data-pn="adapt"]'); report.push(['after explore', await tvState()]);
  await page.evaluate(() => { const r = [...document.querySelectorAll('.product-details')].find(e => e.offsetParent); const b = [...r.querySelectorAll('.details-product-option')].find(x => /cover finish/i.test(x.textContent)); const s = b.querySelector('select'); s.selectedIndex = [...s.options].findIndex(o => /separate/i.test(o.text)); s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); });
  await page.waitForTimeout(2500); report.push(['shop->tv finish', await tvState(), await native(page)]);
  } catch (e) { report.push(['ERROR', e.message.slice(0, 300)]); await page.screenshot({ path: tag + '-err.png' }); }
  console.log(JSON.stringify(report, null, 1));
  console.log(errors.filter(e => !/TUNNEL|Hydration/.test(e)).join('\n'));
  await browser.close();
})();
