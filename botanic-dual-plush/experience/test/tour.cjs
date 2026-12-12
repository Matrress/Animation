/* A visual tour of the Explore side: every new composition (WHY parts, pillars, Custom Made, QUALITY, zones, delivery). Usage: node test/tour.cjs [W H tag] */
const { open } = require('./lib.cjs');
const W = +process.argv[2] || 1440, H = +process.argv[3] || 900, tag = process.argv[4] || 't';
(async () => {
  const { browser, page, errors } = await open({ ctx: { viewport: { width: W, height: H } } });
  await page.goto('https://divinedunlop.com/products/botanic-dual-plush-tv-test?ddtv=test&ignite=0', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForSelector('#ddtv-experience', { timeout: 60000, state: 'attached' }); await page.waitForTimeout(5000);
  await page.evaluate(() => document.querySelectorAll('[class*="cookie"],[class*="consent"]').forEach(e => e.remove()));
  const c = async (sel, wait) => { await page.locator(sel).first().click(); await page.waitForTimeout(wait || 900); };
  const shot = async (n) => page.screenshot({ path: tag + '-' + n + '.png' });
  const out = [];
  try {
    await page.locator('#chbar').scrollIntoViewIfNeeded(); await shot('why-concept');   // Revision 03: the page opens on WHY DUAL PLUSH? (the film and the concept)
    await c('#rail [data-pn="between"]'); await shot('why-between');
    for (const p of ['combined', 'confidence', 'freedom', 'precision', 'adapt', 'compare']) { await c('#rail [data-pn="' + p + '"]'); await shot('why-' + p); }
    await c('#chbar [data-ch="discover"]'); await shot('discover');
    await c('#rail [data-pn="pillars"]'); await shot('pillars');
    await c('#chbar [data-ch="quality"]'); await shot('quality');
    await c('#rail [data-pn="warranty"]'); await shot('quality-warranty');
    await c('#rail [data-pn="origin"]'); await shot('quality-origin');
    await c('#chbar [data-ch="zones"]'); await shot('zones'); await c('#rail [data-pn="map"]'); await shot('zones-map');
    await c('#chbar .dchip'); await shot('delivery');
    out.push(await page.evaluate(() => { const r = document.querySelector('#ddtv-experience').shadowRoot; const g = r.querySelector('.exg'); const b = [...g.querySelectorAll('.ch')].map(x => x.getBoundingClientRect()); return { buttons: b.length, rows: [...new Set(b.map(x => Math.round(x.top)))].length, chip: !!r.querySelector('.dchip') }; }));
  } catch (e) { out.push('ERROR ' + e.message.slice(0, 200)); await shot('err'); }
  console.log(JSON.stringify(out)); console.log(errors.filter(e => !/TUNNEL|Hydration|Uncaught \(in promise\) #<Object>/.test(e)).join('\n'));
  await browser.close();
})();
