const { open } = require('./lib.cjs');
const W = +process.argv[2] || 1440, H = +process.argv[3] || 900, tag = process.argv[4] || 'd';
(async () => {
  const { browser, page, ctx, errors } = await open({ ctx: { viewport: { width: W, height: H } } });
  await ctx.addCookies([]);
  await page.goto('https://divinedunlop.com/products/botanic-dual-plush-tv-test?ddtv=test&ignite=0', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForSelector('#ddtv-experience', { timeout: 60000, state: 'attached' }); await page.waitForTimeout(5000);
  await page.evaluate(() => { document.querySelectorAll('[class*="cookie"],[id*="cookie"],.ec-cookie-banner,[class*="consent"]').forEach(e => e.remove()); });
  const sr = page.locator('#ddtv-experience');
  const clickIn = async (sel) => { await page.locator(sel).first().click(); await page.waitForTimeout(900); };
  await page.locator('#chbar').scrollIntoViewIfNeeded(); await page.screenshot({ path: tag + '1-discover.png' });
  await clickIn('#chbar [data-ch="why"]'); await page.screenshot({ path: tag + '2-why.png' });
  await clickIn('#rail [data-pn="combined"]'); await page.screenshot({ path: tag + '3-combined.png' });
  await clickIn('#chbar [data-ch="discover"]'); await clickIn('#rail [data-pn="custommade"]'); await page.screenshot({ path: tag + '4-custom.png' });
  console.log(errors.filter(e => !/TUNNEL|Hydration/.test(e)).join('\n'));
  await browser.close();
})();
