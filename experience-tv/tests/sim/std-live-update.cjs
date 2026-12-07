// usage: node tests/sim/std-live-update.cjs
// Does the Standard Module keep its gallery and films working when choices change and the view switches? (local simulated page, network cut)
const { chromium } = require('playwright'); const ROOT = '/home/user/Animation/experience-tv';
let pass = 0, bad = 0; const ok = (c, m, x) => { if (c) { pass++; console.log('PASS ' + m); } else { bad++; console.log('FAIL ' + m + (x ? ' ' + x : '')); } };
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1366, height: 900 } })).newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); await p.route(/^https?:\/\/(?!localhost|media\.divinedunlop\.com)/, (r) => r.abort());   // the films and pictures come from the media host (read only); everything else is cut
  await p.goto('file://' + ROOT + '/dist/sim/shop.html?mode=std'); await p.waitForTimeout(2600);
  const gal = () => p.evaluate(() => { const g = document.querySelector('#bp-top .dd-gal'); if (!g) return null; const sl = [...g.querySelectorAll('.dd-gal__s')], dots = [...g.querySelectorAll('.dd-gal__dot')]; const on = dots.findIndex((d) => d.classList.contains('on'));
    const tr = (g.querySelector('.dd-gal__v') || {}).style ? g.querySelector('.dd-gal__v').style.transform : ''; return { slides: sl.length, dots: dots.length, on, tr }; });
  const vids = () => p.evaluate(() => ({ n: document.querySelectorAll('#bp-top video.dd-loop').length, src: [...document.querySelectorAll('#bp-top video.dd-loop')].filter((v) => v.getAttribute('src')).length }));
  const g0 = await gal(); const v0 = await vids();
  ok(g0 && g0.slides === 13 && g0.dots === 13 && g0.on === 0, 'gallery at start: 13 pictures, 13 dots, first one on', JSON.stringify(g0));
  ok(v0.n === 6, 'six loop films in the Standard Module at start', JSON.stringify(v0));
  // gallery: tap dot 4 -> the 5th picture is on
  await p.click('#bp-top .dd-gal__dot >> nth=4'); await p.waitForTimeout(700);
  const g1 = await gal(); ok(g1.on === 4, 'tapping dot 5 brings picture 5 on', JSON.stringify(g1));
  // choices change: size family + size, firmness, depth, cover via the pickers
  await p.click('[data-pk="fam"][data-k="king"]'); await p.waitForTimeout(300); await p.click('.pk-sz >> nth=0'); await p.waitForTimeout(400);
  await p.click('[data-pk="firmness"][data-k="Medium"]'); await p.waitForTimeout(400);
  await p.click('[data-pk="depth"][data-k="24"]'); await p.waitForTimeout(400); await p.click('[data-pk="cover"][data-k="2"]'); await p.waitForTimeout(700);
  const g2 = await gal(); ok(g2.slides === 13 && g2.on === 4, 'after four choices the gallery is still there and keeps its picture', JSON.stringify(g2));
  const v2 = await vids(); ok(v2.n === 6, 'no film is duplicated by the updates (' + v2.n + ')', JSON.stringify(v2));
  ok(await p.evaluate(() => !!document.querySelector('#bp-top.dd-live .dd-gal')), 'the live layer is still on');
  ok(await p.evaluate(() => document.querySelectorAll('[data-pk]').length >= 8), 'the pickers are still drawn after the updates');
  // the shop changed by its own dropdown: the gallery still responds
  await p.evaluate(() => { const s = document.querySelectorAll('.details-product-option select')[2]; s.selectedIndex = 1; s.dispatchEvent(new Event('change', { bubbles: true })); }); await p.waitForTimeout(500);
  await p.click('#bp-top .dd-gal__dot >> nth=8'); await p.waitForTimeout(600);
  ok((await gal()).on === 8, 'after a change in the shop dropdown the gallery still turns to picture 9');
  // a film on screen plays, one off screen pauses (after the updates)
  await p.evaluate(() => document.getElementById('bp-zones-w').scrollIntoView({ block: 'center' })); await p.waitForTimeout(900);
  const zf = await p.evaluate(() => { const v = document.querySelector('#bp-zones-w video'); return { src: !!(v && v.getAttribute('src')), paused: v ? v.paused : null }; });
  ok(zf.src && zf.paused === false, '7-Zone film plays when its card is on screen', JSON.stringify(zf));
  await p.evaluate(() => document.querySelector('#bp-top-head').scrollIntoView()); await p.waitForTimeout(900);
  const off = await p.evaluate(() => { const v = document.querySelector('#bp-zones-w video'); return v ? v.paused : null; });
  ok(off === true, '7-Zone film pauses when it is scrolled away');
  // switch to the Compact Module and back: the Standard gallery and films still work
  await p.click('#bp-bar [data-dd-compact]'); await p.waitForTimeout(1800);
  ok(await p.evaluate(() => !!document.querySelector('#ddtv-experience')?.shadowRoot), 'the Compact Module opens');
  const tvErr = errs.length;
  // back to the Standard view (the television's own control) – fall back to the page's switch if present
  const back = await p.evaluate(() => { const R = document.getElementById('ddtv-experience')?.shadowRoot; const btn = R && [...R.querySelectorAll('button')].find((x) => /Standard Module|Standard Product View/i.test(x.textContent)); if (btn) { btn.click(); return true; } return false; });
  await p.waitForTimeout(1500);
  ok(back, 'the Compact Module has a way back to the Standard Module');
  if (back) { const g3 = await gal(); ok(g3 && g3.slides === 13, 'back in the Standard Module: gallery present (13 pictures)', JSON.stringify(g3));
    await p.click('#bp-top .dd-gal__dot >> nth=2').catch(() => {}); await p.waitForTimeout(500); ok((await gal()).on === 2, 'and it still turns when tapped'); }
  ok(errs.length === 0, 'no JS errors through all updates', errs.slice(0, 3).join(' | '));
  await b.close(); console.log('\n' + pass + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
})();
