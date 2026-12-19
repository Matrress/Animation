// Classic View checks: node classic.cjs <url> <outdir>
const { chromium, devices } = require('playwright');
(async () => {
  const [url, out] = process.argv.slice(2);
  const b = await chromium.launch(); const errs = [];
  const run = async (name, ctxOpts, fn) => { const ctx = await b.newContext(ctxOpts); const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(name + ' pageerror ' + e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/CORS|ERR_FAILED/.test(m.text())) errs.push(name + ' ' + m.text()); }); await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200); await fn(p); await ctx.close(); };
  await run('desktop', { viewport: { width: 1440, height: 1000 } }, async (p) => {
    await p.evaluate(() => { const r = document.getElementById('ddtv-experience'); const c = r && r.shadowRoot && r.shadowRoot.querySelector('[data-classic]'); if (c) c.click(); });
    await p.waitForTimeout(1500);
    console.log('classic class:', await p.evaluate(() => document.documentElement.className));
    await p.screenshot({ path: out + '/c-desk-top.png' });
    console.log('picks:', await p.evaluate(() => [...document.querySelectorAll('[data-dd-pick]')].map((x) => x.getAttribute('data-dd-pick') + ':' + x.classList.contains('on') + ':' + x.querySelectorAll('[data-pk]').length).join(' ')));
    // choose a size by a picker card, then depth, cover: the shop's selects must follow
    const clickPk = async (role, k) => { await p.evaluate(([r, kk]) => { const c = document.querySelector(`#bp-top [data-pk="${r}"]${kk ? `[data-k="${kk}"]` : ''}`); c && c.click(); }, [role, k]); await p.waitForTimeout(2600); };
    await clickPk('size', '90x190'); await clickPk('depth', '20'); await clickPk('cover', '3');
    console.log('shop selects:', await p.evaluate(() => [...document.querySelectorAll('.details-product-option select')].map((s) => s.value).join(' | ')));
    console.log('price:', await p.evaluate(() => document.querySelector('.details-product-price__value').textContent), ' order card:', await p.evaluate(() => (document.getElementById('ddtv-order') || {}).textContent || 'none'));
    await p.evaluate(() => document.getElementById('bp-height').scrollIntoView()); await p.waitForTimeout(400); await p.screenshot({ path: out + '/c-desk-depth.png' });
    await p.evaluate(() => document.getElementById('bp-firmness').scrollIntoView()); await p.waitForTimeout(400); await p.screenshot({ path: out + '/c-desk-firm.png' });
    // back to the Interactive View: the choices must be there
    await p.evaluate(() => { const a = document.querySelector('[data-dd-compact]'); a && a.click(); }); await p.waitForTimeout(1500);
    console.log('TV state after return:', await p.evaluate(() => { const S = window.__ddtvApp.S; return [S.size && S.size.dims.join('x'), S.depth && S.depth.cm, S.cover && S.cover.name].join(' / '); }));
    await (await p.$('#ddtv-experience')).screenshot({ path: out + '/c-back-tv.png' });
  });
  await run('ipad-portrait', Object.assign({}, devices['iPad Pro 11']), async (p) => { await p.screenshot({ path: out + '/c-ipad-p.png' }); });
  await run('ipad-landscape', Object.assign({}, devices['iPad Pro 11 landscape']), async (p) => { await p.screenshot({ path: out + '/c-ipad-l.png' }); });
  await run('phone', Object.assign({}, devices['iPhone 13']), async (p) => {
    console.log('phone TV mounted:', await p.evaluate(() => !!document.getElementById('ddtv-experience')), 'html class:', await p.evaluate(() => document.documentElement.className));
    await p.screenshot({ path: out + '/c-phone-top.png' });
    await p.evaluate(() => document.getElementById('bp-height').scrollIntoView()); await p.waitForTimeout(300); await p.screenshot({ path: out + '/c-phone-depth.png', fullPage: false });
    await p.evaluate(() => document.getElementById('bp-firmness').scrollIntoView()); await p.waitForTimeout(300); await p.screenshot({ path: out + '/c-phone-firm.png' });
    console.log('phone overflow-x:', await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth));
  });
  console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close();
})();
