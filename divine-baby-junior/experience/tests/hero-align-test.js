/* Discover sits on the grid of the right-hand cards at every width where they stand beside it. node experience/tests/hero-align-test.js */
const { chromium } = require('playwright');
const tv = 'file://' + require('path').resolve(__dirname, '../harness/tv.html');
const SR = "document.getElementById('ddtv-experience').shadowRoot";
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const w of [1440, 1280, 1180, 1100, 1024, 900]) {
    const c = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' }); const p = await c.newPage();
    await p.goto(tv); await p.waitForSelector('#ddtv-experience'); await p.waitForTimeout(1500);
    const r = await p.evaluate(`(() => { const R = ${SR}, q = s => R.querySelector(s), t = s => Math.round(q(s).getBoundingClientRect().top), bt = s => Math.round(q(s).getBoundingClientRect().bottom), beside = q('.mine').getBoundingClientRect().left >= q('#answer').getBoundingClientRect().right - 4; return { beside, r1: [t('.hero2') - t('.mine .start'), bt('.hero2') - bt('.mine .pricec')], r2: [t('.hero2b') - t('.mine .picc'), bt('.hero2b') - bt('.mine .picc')], w: [Math.round(q('.hero2 .hpic').getBoundingClientRect().width), Math.round(q('.hero2b .hpic').getBoundingClientRect().width), Math.round(q('.mine .start').getBoundingClientRect().width)], x: [Math.round(q('.hero2 .hpic').getBoundingClientRect().right), Math.round(q('.hero2b .hpic').getBoundingClientRect().right)] }; })()`);
    const ok = !r.beside || (r.r1.every(v => Math.abs(v) <= 1) && r.r2.every(v => Math.abs(v) <= 1) && r.w[0] === r.w[1] && Math.abs(r.w[0] - r.w[2]) <= 1 && r.x[0] === r.x[1]);
    if (!ok) { bad++; } console.log((ok ? 'OK   ' : 'BAD  ') + w + ' ' + JSON.stringify(r)); await c.close();
  }
  await b.close(); process.exit(bad ? 1 : 0);
})();
