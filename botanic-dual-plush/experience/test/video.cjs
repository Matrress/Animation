/* Revision 02, task 05: do the films start on the real test page? (E2: live page, the built bundle served by the test) */
const { open } = require('./lib.cjs');
(async () => {
  const { browser, page, errors } = await open({});
  const t0 = Date.now(); await page.goto('https://divinedunlop.com/products/botanic-dual-plush-tv-test?ddtv=test&ignite=0', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForSelector('#ddtv-experience', { timeout: 60000, state: 'attached' });
  const probe = () => page.evaluate(() => [...document.querySelector('#ddtv-experience').shadowRoot.querySelectorAll('video')].filter(v => v.currentSrc).map(v => ({ src: v.currentSrc.split('/').pop(), rs: v.readyState, t: +v.currentTime.toFixed(1), err: v.error && v.error.code })));
  for (const w of [3000, 6000, 12000]) { await page.waitForTimeout(w - (Date.now() - t0) > 0 ? w - (Date.now() - t0) : 0); console.log(Math.round((Date.now() - t0) / 1000) + 's', JSON.stringify(await probe())); }
  console.log(errors.filter(e => /video|mp4|media/i.test(e)).join('\n')); await browser.close();
})();
