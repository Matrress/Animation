const { chromium, devices } = require('playwright');
const { open } = require('./lib.cjs');
(async () => {
  const { browser, page, errors } = await open({ ctx: Object.assign({}, devices['iPhone 13']) });
  await page.goto('https://divinedunlop.com/products/botanic-dual-plush-tv-test?ddtv=test&ignite=0', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(12000);
  const r = await page.evaluate(() => ({ tvMounted: !!document.getElementById('ddtv-experience'), htmlClass: document.documentElement.className.split(' ').filter(c => /ddtv/.test(c)), pointer: !!document.getElementById('ddtv-pointer'),
    selects: [...document.querySelectorAll('.details-product-option select')].filter(s => s.offsetParent).length,
    radios: [...document.querySelectorAll('.details-product-option')].filter(s => s.offsetParent).map(b => (b.querySelector('.details-product-option__title,legend,label')||{}).textContent),
    bag: !!document.querySelector('.details-product-purchase__add-to-bag button, .form-control__button'), price: (document.querySelector('.details-product-price__value')||{}).textContent }));
  console.log(JSON.stringify(r, null, 1));
  await page.screenshot({ path: 'ph-top.png' });
  const t = page.locator('#bdp-why').first(); if (await t.count()) { await t.scrollIntoViewIfNeeded(); await page.screenshot({ path: 'ph-why.png' }); }
  console.log(errors.filter(e => !/TUNNEL|Hydration|packlink/i.test(e)).join('\n'));
  await browser.close();
})();
