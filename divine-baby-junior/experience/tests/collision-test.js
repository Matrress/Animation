/* The television and the description's selector (dbs.js) are on the same page, as they are in the shop. Only one of them may read the prices,
   and the selector stays out of the way while the television is on (that collision made the television blink 7 to 10 times on the iPad).
   node experience/tests/collision-test.js [dbs release folder, default 1.20.0]  */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const harness = path.resolve(__dirname, '../harness'); const rel = process.argv[2] || '1.20.0';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  let h = fs.readFileSync(path.join(harness, 'tv.html'), 'utf8');
  h = h.replace('<script src="baby-tv.local.js"></script>', '<script src="../../release/' + rel + '/dbs.js"></script><script src="baby-tv.local.js"></script>');
  const f = path.join(harness, 'collision-test.html'); fs.writeFileSync(f, h);
  const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' }); const p = await c.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => {
    window.__w = { t0: performance.now(), dbsProbing: 0, changes: 0, rb: { mine: 0, stage: 0 }, lockSeen: {} };
    document.addEventListener('change', e => { if (e.target && e.target.tagName === 'SELECT') { window.__w.changes++; } }, true);
    new MutationObserver(ms => ms.forEach(m => { if (m.target.classList && m.target.classList.contains('dbs') && m.target.getAttribute('data-probing') === 'true') { window.__w.dbsProbing++; } })).observe(document, { attributes: true, subtree: true, attributeFilter: ['data-probing'] });
    setInterval(() => { const k = window.__ddProbe; if (k) { window.__w.lockSeen[k] = (window.__w.lockSeen[k] || 0) + 1; } }, 40);
    const iv = setInterval(() => {
      const hh = document.getElementById('ddtv-experience'); if (!hh || !hh.shadowRoot) { return; } clearInterval(iv);
      const R = hh.shadowRoot; [['.mine', 'mine'], ['.stage', 'stage']].forEach(([sel, key]) => { const e = R.querySelector(sel); if (e) { new MutationObserver(() => { window.__w.rb[key]++; }).observe(e, { childList: true }); } });
    }, 20);
  });
  await p.goto('file://' + f);
  await p.waitForSelector('#ddtv-experience', { timeout: 15000 });
  await p.waitForFunction(() => document.getElementById('ddtv-experience').getAttribute('data-prices') === 'ready', null, { timeout: 90000 });
  await p.waitForTimeout(8000);                                     /* past the selector's own start (5 s) */
  const w = await p.evaluate(() => window.__w);
  ok(w.dbsProbing === 0, 'while the television is on, the description\'s selector never reads the prices (data-probing was true ' + w.dbsProbing + ' times)');
  ok(w.lockSeen.dbs === undefined && w.lockSeen.tv > 0, 'only the television held the reading lock ' + JSON.stringify(w.lockSeen));
  ok(w.rb.mine <= 3 && w.rb.stage <= 2, 'the television rebuilt its stage ' + w.rb.stage + ' time(s) and its side cards ' + w.rb.mine + ' time(s) while loading');
  ok(await p.evaluate(() => { const g = n => document.querySelector('.details-product-option--' + n + ' select'); const s = g('Size') || g('SIZE'), t = g('Height') || g('HEIGHT'); return !!s && !!t && s.selectedIndex === 0 && t.selectedIndex === 0; }), 'Ecwid\'s own dropdowns are back to "nothing chosen" after the reading');
  /* back in the Standard view the selector takes over and reads the prices itself */
  await p.evaluate(() => document.getElementById('ddtv-experience').shadowRoot.querySelector('[data-view="std"]').click());
  await p.waitForFunction(() => document.querySelectorAll('.dbs-mx-b[data-known="true"]').length === 20, null, { timeout: 60000 }).catch(() => {});
  ok(await p.evaluate(() => document.querySelectorAll('.dbs-mx-b[data-known="true"]').length === 20), 'Standard view: the selector reads all 20 prices on its own');
  ok(errs.length === 0, 'no page errors ' + errs.join('|'));
  await b.close(); fs.unlinkSync(f);
  console.log(fails ? 'FAILURES: ' + fails : 'ALL PASSED'); process.exit(fails ? 1 : 0);
})();
