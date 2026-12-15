// Compact Module: no panel shows the same picture twice on one screen (the picture in Your selection is never one the open topic already shows).
// Local simulated page; nothing leaves this machine. usage: node tests/sim/tv-dedupe.cjs [panels-file]
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..'); const rows = fs.readFileSync(process.argv[2] || ROOT + '/tests/sim/panels.txt', 'utf8').split('\n').filter(Boolean);
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] }); const p = await (await b.newContext({ viewport: { width: 1366, height: 845 } })).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort()); let dup = 0, n = 0;
  for (const r of rows) { const [c, pn] = r.split(':')[0].split('/');
    await p.goto('file://' + ROOT + '/dist/sim/shop.html?mode=tv&view=tv&ch=' + c + '&pn=' + pn); await p.waitForTimeout(1800);
    const res = await p.evaluate(() => { const R = document.getElementById('ddtv-experience').shadowRoot; const key = (u) => (u || '').replace(/^.*\//, '').replace(/\?.*$/, '').replace(/-[0-9a-f]{20}(?=\.)/, '');
      const inMine = (e) => e.closest('.mic,.mg-p,.brandc,.mg'); const main = [], mine = [];
      R.querySelectorAll('img,video,[style*="background-image"]').forEach((e) => { const rc = e.getBoundingClientRect(); if (rc.width < 40 || rc.height < 30 || rc.right < 0 || rc.left > innerWidth) return;
        const u = e.currentSrc || e.getAttribute('poster') || e.getAttribute('src') || ((e.getAttribute('style') || '').match(/url\(["']?([^"')]*)/) || [])[1]; if (!u) return;
        (inMine(e) ? mine : main).push(key(u)); });
      return { main: main, mine: mine }; });
    n++; const d = res.mine.filter((k) => k && res.main.includes(k)); if (d.length) { dup++; console.log('DUP ' + r + ' : ' + d.join(', ')); } }
  console.log((dup ? 'FAIL' : 'PASS') + ' ' + n + ' panels checked, ' + dup + ' with the same picture twice' + (errs.length ? ' | JS errors: ' + errs[0] : '')); await b.close(); process.exit(dup || errs.length ? 1 : 0);
})();
