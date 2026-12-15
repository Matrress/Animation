// Gallery of the Standard Module: (a) WITHOUT the television script a picture enlarges and closes by tapping (details/summary);
// (b) WITH the television its own lightbox opens. Local simulated page; nothing leaves this machine. usage: node tests/sim/std-gallery.cjs
const { chromium } = require('playwright'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..'); let pass = 0, bad = 0; const ok = (c, m) => { if (c) { pass++; console.log('PASS ' + m); } else { bad++; console.log('FAIL ' + m); } };
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  for (const withTv of [false, true]) {
    const p = await (await b.newContext({ viewport: { width: 1366, height: 900 } })).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort()); if (!withTv) await p.route(/tv\.js$/, (r) => r.abort());
    await p.goto('file://' + ROOT + '/dist/sim/shop.html?mode=std'); await p.waitForTimeout(2200);
    const n = await p.evaluate(() => document.querySelectorAll('.dd-gal__s').length);
    ok(n >= 6, (withTv ? 'with TV' : 'no script') + ': the gallery has ' + n + ' slides');
    await p.locator('.dd-gal__s summary img').first().click({ force: true }); await p.waitForTimeout(500);
    if (!withTv) {
      ok(await p.evaluate(() => { const d = document.querySelector('.dd-lbx'); const s = d.querySelector('summary'); return d.open && getComputedStyle(s).position === 'fixed'; }), 'no script: the first tap opens a full-screen enlargement');
      await p.mouse.click(600, 450); await p.waitForTimeout(400);
      ok(await p.evaluate(() => !document.querySelector('.dd-lbx').open), 'no script: a second tap closes it');
    } else {
      ok(await p.evaluate(() => !!document.getElementById('ddtv-lb')) && await p.evaluate(() => !document.querySelector('.dd-lbx').open), 'with TV: its own lightbox opens and the plain one stays shut');
      await p.keyboard.press('Escape'); await p.waitForTimeout(300);
      ok(await p.evaluate(() => !document.getElementById('ddtv-lb')), 'with TV: Esc closes it');
    }
    ok(errs.length === 0, 'no JS errors' + (errs[0] ? ': ' + errs[0] : '')); await p.close();
  }
  await b.close(); console.log('\n' + pass + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
})();
