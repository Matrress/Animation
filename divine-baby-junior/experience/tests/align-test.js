/* alignment audit: the first card of the columns must start on one line (rail, stage, order card on wide screens; stage and order card when the rail moves above). node experience/tests/align-test.js */
const { chromium } = require('playwright');
const root = '/home/user/Animation/divine-baby-junior';
const tv = 'file://' + root + '/experience/harness/tv.html';
const SR = "document.getElementById('ddtv-experience').shadowRoot";
const click = (p, sel) => p.evaluate('(' + SR + ').querySelector(' + JSON.stringify(sel) + ').click()');
const measure = p => p.evaluate(`(() => { const R = ${SR}; const t = s => { const e = R.querySelector(s); return e ? Math.round(e.getBoundingClientRect().top * 10) / 10 : null; };
  const fc = R.querySelector('#answer').firstElementChild; return { rail: t('.rail .tnode'), stage: fc ? Math.round(fc.getBoundingClientRect().top * 10) / 10 : null, mine: t('.mine .start') }; })()`);
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0;
  for (const w of [1440, 1280, 1180, 1024]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 1000 }, reducedMotion: 'reduce' }); const p = await ctx.newPage();
    await p.goto(tv); await p.waitForSelector('#ddtv-experience'); await p.waitForTimeout(1000);
    const topics = await p.evaluate(`[...${SR}.querySelectorAll('[data-topic]')].map(b => b.getAttribute('data-topic'))`);
    for (const t of topics) {
      await click(p, '[data-topic="' + t + '"]'); await p.waitForTimeout(80);
      const parts = await p.evaluate(`${SR}.querySelectorAll('[data-part]').length`);
      for (let i = 0; i < parts; i++) {
        await click(p, '[data-part="' + i + '"]'); await p.waitForTimeout(60);
        const m = await measure(p); n++;
        if (m.stage === null || m.mine === null || (w > 1180 && (m.rail === null || Math.abs(m.rail - m.stage) > 1)) || Math.abs(m.mine - m.stage) > 1) { bad++; console.log('MISALIGNED', w, t, i, JSON.stringify(m)); }
      }
    }
    for (const s of ['size', 'depth', 'review', 'prices']) {
      await click(p, '[data-step="' + s + '"]'); await p.waitForTimeout(150);
      const m = await measure(p); n++;
      if (m.stage === null || m.mine === null || (w > 1180 && (m.rail === null || Math.abs(m.rail - m.stage) > 1)) || Math.abs(m.mine - m.stage) > 1) { bad++; console.log('MISALIGNED', w, 'buy', s, JSON.stringify(m)); }
    }
    await ctx.close();
  }
  console.log(bad ? 'MISALIGNED states: ' + bad + ' of ' + n : 'ALIGNED: all ' + n + ' states');
  await b.close(); process.exit(bad ? 1 : 0);
})();
