const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const DIST = path.join(__dirname, '..', 'dist');
const tvFile = () => fs.readdirSync(DIST).find(f => /^botanic-dual-plush-tv-.*\.js$/.test(f));
const phoneFile = () => fs.readdirSync(DIST).find(f => /^botanic-dual-plush-phone-.*\.js$/.test(f));
async function open(opts = {}) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext(Object.assign({ viewport: { width: 1440, height: 900 } }, opts.ctx || {}));
  const tv = tvFile(), ph = phoneFile() || '';
  await ctx.route(/media\.divinedunlop\.com\/ddtv\/botanic-dual-plush-(tv|phone)-[0-9a-f]{20}\.js/, r => {
    const f = r.request().url().split('/').pop().split('?')[0];   // the page may still point at an older hash: the local build of the same kind answers
    const local = fs.existsSync(path.join(DIST, f)) ? f : (/-tv-/.test(f) ? tvFile() : phoneFile());
    r.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(path.join(DIST, local), 'utf8') });
  });
  /* new adapted resources not yet published on the media host are served from assets/ (same names the publisher will give them) */
  const ASSETS = path.join(__dirname, '..', 'assets');
  await ctx.route(/media\.divinedunlop\.com\/ddtv\/dual-plush-[a-z0-9-]+-[0-9a-f]{20}\.(webp|mp4)/, r => {
    const f = r.request().url().split('/').pop().split('?')[0].replace(/-[0-9a-f]{20}\.(webp|mp4)$/, '.$1');
    const fp = path.join(ASSETS, f); if (!fs.existsSync(fp)) return r.continue();
    r.fulfill({ status: 200, contentType: /mp4$/.test(f) ? 'video/mp4' : 'image/webp', body: fs.readFileSync(fp) });
  });
  if (!opts.livePointer && !process.env.DDTV_URL) await ctx.addInitScript(({ tv, ph }) => {
    const add = () => { const n = document.querySelector('.ecwid-productBrowser-ProductPage-881185369 .product-details__description, .ecwid-productBrowser-ProductPage-881185369 .product-details-module__content');
      if (n && !document.getElementById('ddtv-pointer')) { const d = document.createElement('div'); d.id = 'ddtv-pointer'; d.hidden = true;
        Object.entries({ 'data-ddtv-v': '1', 'data-ddtv-model': 'botanic-dual-plush', 'data-ddtv-channel': 'test', 'data-ddtv-product': '881185369', 'data-ddtv-tv': tv, 'data-ddtv-phone': ph }).forEach(([k, v]) => d.setAttribute(k, v)); n.appendChild(d); } };
    new MutationObserver(add).observe(document, { childList: true, subtree: true });
  }, { tv, ph });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text().slice(0, 200)); });
  return { browser, ctx, page, errors, tv };
}
module.exports = { open, tvFile };
