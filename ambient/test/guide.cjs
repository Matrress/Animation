// the weight field: every whole kilogram at the boundaries. node guide.cjs <url>
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 1000 } }); await p.goto(process.argv[2], { waitUntil: 'networkidle' }); await p.waitForTimeout(900); let bad = 0;
  for (const [kg, want, picked] of [[30, 'Soft', 'Soft'], [48, 'Soft', 'Soft'], [49, 'Medium', 'Medium'], [83, 'Medium', 'Medium'], [84, 'Firm', 'Firm'], [100, 'Firm', 'Firm'], [114, 'Firm', 'Firm'], [115, 'Extra Firm', 'Firm'], [250, 'Extra Firm', 'Firm'], [29, null, 'Firm'], [251, null, 'Firm']]) {
    await p.evaluate(() => window.__ddtvApp.go({ k: 'step', role: 'firmness' })); await p.waitForTimeout(300); await p.locator('#kg').fill(String(kg)); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => { const s = document.getElementById('ddtv-experience').shadowRoot; const c = s.querySelector('.lf.sug b'); return { rec: c && c.textContent, sel: window.__ddtvApp.S.firmness, shop: document.querySelectorAll('.details-product-option select')[2].value, line: s.querySelector('.sgl').textContent }; });
    const ok = r.rec === want && r.sel === picked && r.shop.endsWith(picked.toUpperCase()); if (!ok) bad++; console.log(ok ? 'ok ' : 'BAD', kg, JSON.stringify(r)); }
  console.log('bad', bad); await b.close(); })();
