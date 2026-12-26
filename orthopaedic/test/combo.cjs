// 264 combinations: Classic pickers -> native selects -> price -> TV state
const { chromium } = require('playwright');
const fx = require('../fixtures/options-644846882.json');
const mod = (name, i) => fx.options.find((o) => o.name === name).choices[i - 1].priceModifier || 0;
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 1000 } })).newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(process.argv[2], { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  await p.evaluate(() => { const r = document.getElementById('ddtv-experience'); r.shadowRoot.querySelector('[data-classic]').click(); }); await p.waitForTimeout(1500);
  const keys = await p.evaluate(() => ({ fam: [...document.querySelectorAll('#bp-top [data-pk="fam"]')].map((x) => x.dataset.k), depth: [...document.querySelectorAll('#bp-top [data-pk="depth"]')].map((x) => x.dataset.k), cover: [...document.querySelectorAll('#bp-top [data-pk="cover"]')].map((x) => x.dataset.k) }));
  console.log('cards', keys.fam.length, keys.depth.length, keys.cover.length);
  const click = async (r, k) => { await p.evaluate(([r, k]) => document.querySelector(`#bp-top [data-pk="${r}"][data-k="${k}"]`).click(), [r, k]); };
  const read = () => p.evaluate(() => { const s = [...document.querySelectorAll('.details-product-option select')]; const S = window.__ddtvApp.S; return { idx: s.map((x) => x.selectedIndex), price: document.querySelector('.details-product-price__value').textContent, tv: [S.size && S.size.dims.join('x'), S.depth && S.depth.cm, S.cover && S.cover.name].join('/') }; });
  let n = 0, bad = 0;
  for (const fk of keys.fam) { await click('fam', fk); await p.waitForTimeout(300); const sizes = await p.evaluate(() => [...document.querySelectorAll('#bp-top [data-pk="size"]')].map((x) => x.dataset.k)); for (const sk of sizes) { await click('size', sk);
    for (const dk of keys.depth) { await click('depth', dk);
      for (const ck of keys.cover) { await click('cover', ck); await p.waitForTimeout(350);
        let r = await read(); let exp;
        const calc = (r) => mod('SIZE', r.idx[0]) + mod('DEPTH', r.idx[1]) + mod('COVERS', r.idx[2]);
        for (let t = 0; t < 8; t++) { exp = calc(r); if (r.price.replace(/[^0-9.]/g, '') * 1 === exp && r.tv.split('/')[0] === sk && r.tv.split('/')[1] === dk) break; await p.waitForTimeout(400); r = await read(); }
        const sizeText = fx.options[0].choices[r.idx[0] - 1].text, depthText = fx.options[1].choices[r.idx[1] - 1].text;
        const ok = r.price.replace(/[^0-9.]/g, '') * 1 === exp && r.tv.split('/')[0] === sk && String(r.tv.split('/')[1]) === dk && sizeText.replace(/\s/g,'').replace(/×/g,'x').includes(sk) && depthText.includes(dk) && r.idx[2] - 1 === +ck;
        n++; if (!ok) { bad++; console.log('BAD', sk, dk, ck, JSON.stringify(r), sizeText, depthText, exp); }
      } } } }
  console.log('combinations', n, 'bad', bad, 'errors', errs.length ? errs : 'none'); await b.close();
})();
