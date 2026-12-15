const { open } = require('./lib.cjs');
(async () => {
  const { browser, page, errors } = await open({});
  await page.goto('https://divinedunlop.com/products/botanic-dual-plush-tv-test?ddtv=test&ignite=0', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForSelector('#ddtv-experience', { timeout: 60000, state: 'attached' }); await page.waitForTimeout(5000);
  const c = async (sel, w) => { await page.locator(sel).first().click(); await page.waitForTimeout(w || 700); };
  const pc = async (sel) => { await c(sel, 650); await c(sel, 1300); };
  const out = {};
  try {
    await c('#chbar [data-go="0"]'); if (await page.locator('[data-sgrp="king"]').count()) await c('[data-sgrp="king"]');
    await pc('[data-size]'); await c('#chbar [data-go="1"]'); await pc('[data-depth="0"]');
    await c('#chbar [data-go="2"]'); await pc('[data-firm="Firm + Medium"]');
    await c('#chbar [data-go="3"]'); await pc('[data-cover="0"]');
    await c('#chbar [data-go="4"]'); await pc('[data-finish="0"]');
    await c('#chbar [data-go="5"]', 1500);
    out.before = await page.evaluate(() => new Promise(r => Ecwid.Cart.get(c => r(c.productsQuantity))));
    await c('[data-bag]', 6000);
    out.cart = await page.evaluate(() => new Promise(r => Ecwid.Cart.get(c => r({ n: c.productsQuantity, items: c.items.map(i => ({ id: i.product.id, price: i.product.price, opts: i.options })) }))));
    await page.screenshot({ path: 'bag.png' });
    out.events = await page.evaluate(() => (window.__ddtvEvents || []).map(e => e.event + ':' + (e.ddtv_step || e.ddtv_topic || e.ddtv_part || '') + ':' + (e.ddtv_value || '')));
    out.dataLayerHasDdtv = await page.evaluate(() => (window.dataLayer || []).some(e => e && /^ddtv_/.test(e.event || '')));
    out.checkoutBtn = await page.locator('[data-checkout]').count();
    await page.evaluate(() => new Promise(r => Ecwid.Cart.clear(() => r())));
    out.after = await page.evaluate(() => new Promise(r => Ecwid.Cart.get(c => r(c.productsQuantity))));
  } catch (e) { out.ERROR = e.message.slice(0, 300); await page.screenshot({ path: 'bag-err.png' }); }
  console.log(JSON.stringify(out, null, 1));
  console.log(errors.filter(e => !/TUNNEL|Hydration/.test(e)).join('\n'));
  await browser.close();
})();
