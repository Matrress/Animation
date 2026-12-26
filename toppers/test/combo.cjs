// every combination the shop offers: Classic pickers -> native selects -> price -> TV state. node combo.cjs <key> <url> [shard shards]
const { chromium } = require('playwright'); const KEY = process.argv[2], fx = require('../fixtures/options-' + { 'bio-support': 647618428, 'bio-support-dual': 644988233, 'partners-topper': 830537767 }[KEY] + '.json'); const NF = KEY === 'partners-topper', CI = NF ? 2 : 3;
const SH = +(process.argv[4] || 0), NS = +(process.argv[5] || 1); const val = (o, i) => (i > 0 ? fx.options[o].choices[i - 1].priceModifier || 0 : 0);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 1000 } }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(process.argv[3], { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  await p.evaluate(() => document.getElementById('ddtv-experience').shadowRoot.querySelector('[data-classic]').click()); await p.waitForTimeout(1200);
  const keysOf = (r) => p.evaluate((r) => [...document.querySelectorAll(`#bp-top [data-pk="${r}"]`)].map((x) => x.dataset.k), r);
  const fam = await keysOf('fam'), depth = await keysOf('depth'), firm = NF ? [null] : await keysOf('firmness'), cover = await keysOf('cover'); const sizes = [];
  const click = (r, k) => p.evaluate(([r, k]) => document.querySelector(`#bp-top [data-pk="${r}"][data-k="${k}"]`).click(), [r, k]);
  const read = () => p.evaluate(() => { const S = window.__ddtvApp.S; return { idx: [...document.querySelectorAll('.details-product-option')].map((o) => { const x = o.querySelector('select'); return x ? x.selectedIndex : [...o.querySelectorAll('input')].findIndex((i) => i.checked) + 1; }), price: +document.querySelector('.details-product-price__value').textContent.replace(/[^0-9.]/g, ''), tv: [S.size && S.size.dims.join('x'), S.depth && String(S.depth.cm), S.firmness, S.cover && S.cover.name], c: [...document.querySelectorAll('#bp-top .pk-c[aria-pressed="true"]')].map((x) => x.dataset.pk + '=' + x.dataset.k) }; });
  for (const f of fam) { await click('fam', f); await p.waitForTimeout(350); for (const k of await keysOf('size')) sizes.push([f, k]); }
  if (SH === 0) console.log('cards: sizes', sizes.length, 'depths', depth.length, 'firmness', firm.length, 'covers', cover.length);
  let n = 0, bad = 0; const FT = KEY === 'bio-support-dual' ? { 'Medium + Soft': 1, 'Firm + Medium': 2 } : { Soft: 1, Medium: 2, Firm: 3, 'Extra Firm': 4 };
  for (const [si, [f, sk]] of sizes.entries()) { if (si % NS !== SH) continue; await click('fam', f); await p.waitForTimeout(350); await click('size', sk);
    for (const d of depth) { await click('depth', d); for (const fm of firm) { if (fm) await click('firmness', fm); for (const c of cover) { await click('cover', c); let ok = false, r, exp;
      for (let t = 0; t < 60 && !ok; t++) { await p.waitForTimeout(40); r = await read(); exp = (fx.price || 0) + r.idx.reduce((a, i, o) => a + val(o, i), 0);
        const st = r.idx[0] > 0 ? fx.options[0].choices[r.idx[0] - 1].text.replace(/\s/g, '').replace(/×/g, 'x') : '', dt = r.idx[1] > 0 ? fx.options[1].choices[r.idx[1] - 1].text : '';
        ok = r.price === exp && st.includes(sk) && new RegExp('(^|\\D)' + d + '\\s*cm').test(dt) && (!fm || r.idx[2] === FT[fm]) && r.idx[CI] - 1 === +c && r.tv[0] === sk && r.tv[1] === d && (r.tv[2] || null) === fm && !!r.tv[3]; }
      n++; if (!ok) { bad++; if (bad < 6) console.log('BAD', sk, d, fm, c, JSON.stringify(r), exp); } } } } }
  console.log(`shard ${SH}: combinations ${n} bad ${bad} errors ${errs.length ? errs.join() : 'none'}`); await b.close(); })();
