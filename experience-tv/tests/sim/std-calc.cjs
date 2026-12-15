// The firmness calculator of the Standard Module (owner, 7 Dec): the television's calculator, at the very top of Firmness.
// It GUIDES (guidance line + "For you" on a card of the picker) and never sets the shop's FIRMNESS itself; the cards below choose.
// Local simulated page; the network is cut (nothing leaves this machine). usage: node tests/sim/std-calc.cjs
const { chromium } = require('playwright'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..'); let pass = 0, bad = 0; const ok = (c, m, x) => { if (c) { pass++; console.log('PASS ' + m); } else { bad++; console.log('FAIL ' + m + (x ? ' ' + x : '')); } };
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1366, height: 900 } })).newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  await p.goto('file://' + ROOT + '/dist/sim/shop.html?mode=std'); await p.waitForTimeout(2400);
  const sel = (n) => p.evaluate((n) => { const s = [...document.querySelectorAll('.details-product-option select')][n]; return s.selectedIndex > 0 ? s.options[s.selectedIndex].text : null; }, n);
  const guide = () => p.evaluate(() => (document.getElementById('scg') || {}).textContent || '');
  const fy = () => p.evaluate(() => [...document.querySelectorAll('#bp-firmness .pk-fm.pk-rec')].map((c) => c.querySelector('b').textContent));
  const set = async (id, v) => { await p.fill('#' + id, String(v)); await p.waitForTimeout(120); };

  // 1. where it is
  const where = await p.evaluate(() => { const s = document.getElementById('bp-firmness'), b = s.querySelector('.dd-t__b'), c = document.getElementById('bp-calc');
    return { first: b.firstElementChild === c, built: !!c.querySelector('.sc'), pickNext: c.nextElementSibling && c.nextElementSibling.getAttribute('data-dd-pick'), once: document.querySelectorAll('#scw,#sch,#sckg,#sccm').length, shown: getComputedStyle(c).display !== 'none' }; });
  ok(where.first && where.built && where.shown, 'the calculator is the very first thing in the Firmness section, built and visible', JSON.stringify(where));
  ok(where.pickNext === 'firmness' && where.once === 4, 'the firmness picker follows it directly; every field exists once', JSON.stringify(where));
  ok(/Set your weight and height for guidance/.test(await guide()) && !(await fy()).length, 'before anything is entered: an invitation, nothing is recommended');

  // 2. a body in, a level out (kg and cm typed)
  const BODIES = [[40, 160, 'Soft'], [70, 172, 'Medium'], [95, 170, 'Firm'], [130, 185, 'Extra Firm']];
  for (const [w, h, want] of BODIES) {
    await set('sckg', w); await set('sccm', h);
    const g = await guide(), f = await fy();
    ok(new RegExp('Guidance for your body: ' + want + '\\.').test(g) && f.length === 1 && f[0] === want, w + ' kg · ' + h + ' cm: guidance and the "For you" card say ' + want, g + ' | ' + f);
  }
  ok(await p.evaluate(() => { const c = document.querySelector('#bp-firmness a.pk-xf.pk-rec'); return !!c && !!c.querySelector('.pk-for') && /^https:/.test(c.getAttribute('href')); }), 'Extra Firm is marked "For you" on the specialist link (a link, never a native choice)');
  ok((await sel(2)) === null, 'the calculator itself chose nothing in the shop: FIRMNESS is still unset');

  // 3. both measures, both ways
  await set('sckg', 70); await set('sccm', 175);
  await set('scst', 11); await set('sclb', 0);
  ok((await p.inputValue('#sckg')) === '70', '11 st 0 lb gives 70 kg in the kg field', await p.inputValue('#sckg'));
  await set('scin', 70);
  ok((await p.inputValue('#sccm')) === '178', '70 in gives 178 cm in the cm field', await p.inputValue('#sccm'));
  await p.evaluate(() => { const e = document.getElementById('scw'); e.value = 100; e.dispatchEvent(new Event('input', { bubbles: true })); });
  await p.waitForTimeout(120);
  const sl = await p.evaluate(() => ({ v: document.getElementById('scwv').textContent, i: document.getElementById('scwi').textContent, kg: document.getElementById('sckg').value, st: document.getElementById('scst').value, lb: document.getElementById('sclb').value }));
  ok(sl.v === '100 kg' && sl.kg === '100' && sl.st === '15' && sl.lb === '10', 'the slider moves every field: 100 kg = 15 st 10 lb', JSON.stringify(sl));
  // a value out of range or incomplete is ignored, and goes back when the field is left
  await p.fill('#sckg', '500'); await p.waitForTimeout(100);
  ok((await p.evaluate(() => document.getElementById('scwv').textContent)) === '100 kg', 'a weight outside the scale is not taken (500 kg)');
  await p.press('#sckg', 'Tab'); await p.waitForTimeout(150);
  ok((await p.inputValue('#sckg')) === '100', 'leaving the field puts the last good value back');

  // 4. typing is never interrupted: a pick in the shop does not rebuild the calculator, focus and text stay
  await p.evaluate(() => { document.getElementById('bp-calc').__mark = 'same'; });
  await p.click('#sckg'); await p.keyboard.press('Control+A'); await p.keyboard.type('9', { delay: 60 }); await p.waitForTimeout(80); await p.keyboard.type('5', { delay: 60 }); await p.waitForTimeout(200);
  const typing = await p.evaluate(() => ({ f: document.activeElement && document.activeElement.id, v: document.getElementById('sckg').value }));
  ok(typing.f === 'sckg' && typing.v === '95', 'typing "95" key by key keeps the focus and the text', JSON.stringify(typing));
  await p.click('[data-pk="firmness"][data-k="Firm"]'); await p.waitForTimeout(600);
  ok(/FIRM/.test(await sel(2) || '') && (await p.evaluate(() => document.getElementById('bp-calc').__mark)) === 'same' && (await p.inputValue('#sckg')) === '95', 'a card of the picker still sets the shop\'s FIRMNESS, and the calculator is not rebuilt (' + (await sel(2)) + ')');
  ok((await fy()).length === 1, 'the "For you" mark survives the picker redrawing itself');

  // 5. nothing twice, nothing invented
  const txt = await p.evaluate(() => document.getElementById('bp-calc').innerText);
  ok(!/kg and over|Up to \d+ kg|\d+ – \d+ kg/.test(txt), 'the calculator states no second set of firmness ranges (the approved ones stay where they are)');
  ok(await p.evaluate(() => document.querySelectorAll('#bp-firmness [data-pk="firmness"]').length === 3), 'the picker still has its three native cards (no button twice)');

  // 6. the body is shared with the television
  await p.click('#bp-bar [data-dd-compact]'); await p.waitForTimeout(1800);
  const tv = await p.evaluate(() => { const R = (document.getElementById('ddtv-experience') || {}).shadowRoot; if (!R) return null; const b = R.querySelector('[data-go="1"],[data-step="1"]'); return { has: !!R, go: !!b }; });
  ok(!!tv, 'the Compact Module opens (the television is present)');

  // 7. the bar: the topics of Botanic, in the television's order and names
  await p.evaluate(() => window.scrollTo(0, 0));
  const bar = await p.evaluate(() => ({ explore: [...document.querySelectorAll('#bp-bar .bp-bar__r:not(.bp-buy) a')].map((a) => a.textContent), buy: [...document.querySelectorAll('#bp-bar .bp-buy a:not(.bp-cmp):not(.bp-up)')].map((a) => a.textContent), targets: [...document.querySelectorAll('#bp-bar [data-dd-jump]')].every((a) => !!document.getElementById(a.getAttribute('data-dd-jump'))) }));
  ok(bar.explore.join('|') === 'Discover|Comfort|Benefits|Support|Adaptation|7-Zone|Ventilation|Hypoallergenic|Certifications|Warranty|Delivery', 'Explore: the television\'s topics in its order', bar.explore.join('|'));
  ok(bar.buy.join('|') === 'Size|Firmness|Depth|Covers', 'Select & Buy: Size, Firmness, Depth, Covers', bar.buy.join('|'));
  ok(bar.targets, 'every bar link leads to something that exists on the page');
  const heads = await p.evaluate(() => ['bp-height', 'bp-hygiene'].map((id) => (document.querySelector('#' + id + ' .dd-t__h') || {}).textContent));
  ok(heads[0] === 'Depth' && heads[1] === 'Hypoallergenic', 'the headings follow the bar (owner, 7 Dec): Depth and Hypoallergenic', heads.join(' | '));
  ok(!errs.length, 'no JS errors', errs.slice(0, 2).join(' | '));
  await b.close(); console.log('\n' + pass + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
})();
