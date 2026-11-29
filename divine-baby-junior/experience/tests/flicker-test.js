/* the television must not rebuild itself while it loads and reads the prices (that was the flicker): the stage once, the side cards at most twice. node experience/tests/flicker-test.js */
const { chromium } = require('playwright');
const tv = 'file:///home/user/Animation/divine-baby-junior/experience/harness/tv.html';
(async () => {
  const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1440, height: 1000 } }); const p = await c.newPage();
  await p.addInitScript(() => {
    window.__rb = { mine: 0, stage: 0, chbar: 0, rail: 0, t0: performance.now(), log: [] };
    const iv = setInterval(() => {
      const h = document.getElementById('ddtv-experience'); if (!h || !h.shadowRoot) { return; }
      clearInterval(iv);
      const R = h.shadowRoot;
      const watch = (sel, key) => { const e = R.querySelector(sel); if (!e) { return; } new MutationObserver(m => { window.__rb[key]++; window.__rb.log.push(key + '@' + Math.round(performance.now() - window.__rb.t0)); }).observe(e, { childList: true }); };
      watch('#mine', 'mine'); watch('#answer', 'stage'); watch('#chbar', 'chbar'); watch('#rail', 'rail');
    }, 5);
  });
  await p.goto(tv); await p.waitForSelector('#ddtv-experience'); await p.waitForTimeout(9000);
  const r = await p.evaluate(() => ({ mine: __rb.mine, stage: __rb.stage, chbar: __rb.chbar, rail: __rb.rail }));
  const ok = r.stage <= 1 && r.rail <= 1 && r.mine <= 3 && r.chbar <= 3;
  console.log((ok ? 'PASS ' : 'FAIL ') + 'rebuilds while loading and reading the prices: ' + JSON.stringify(r));
  await b.close(); process.exit(ok ? 0 : 1);
})();
