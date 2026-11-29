const { chromium } = require('playwright');
const tv = 'file:///home/user/Animation/divine-baby-junior/experience/harness/tv.html';
const SR = "document.getElementById('ddtv-experience').shadowRoot";
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const w of [1440, 1280, 1180, 1100, 1024, 900, 834, 700, 620]) {
    const c = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' }); const p = await c.newPage();
    await p.goto(tv); await p.waitForSelector('#ddtv-experience'); await p.waitForTimeout(900);
    const r = await p.evaluate(`(() => { const R = ${SR}, cs = [...R.querySelectorAll('.chips .chip')], tops = new Set(cs.map(e => Math.round(e.getBoundingClientRect().top))); const over = cs.filter(e => { const t = [...e.childNodes].filter(n => n.nodeType === 3 || n.tagName !== 'I' && n.tagName !== 'SVG'); return e.scrollWidth > e.clientWidth + 1; }).map(e => e.textContent.trim()); return { rows: tops.size, over }; })()`);
    const ok = r.rows === 2 && r.over.length === 0; if (!ok) { bad++; }
    console.log((ok ? 'OK   ' : 'BAD  ') + w + ' rows=' + r.rows + ' overflow=' + JSON.stringify(r.over));
    await c.close();
  }
  await b.close(); process.exit(bad ? 1 : 0);
})();
