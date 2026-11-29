// 1.20.5/1.20.9: the invitation button (upper left) opens the window "Full customisation means luxury" (once "Our sleep system"). usage: node tests/sys21.mjs <page>   (default preview/section-local.html, served on 8765)
import { chromium } from 'playwright';
const PAGE = process.argv[2] || 'preview/section-local.html';
const b = await chromium.launch(); const out = [];
const ok = (c, m) => { out.push((c ? 'ok   ' : 'FAIL ') + m); if (!c) console.log(out[out.length - 1]); };
async function page(vp, opts = {}, q = '') {
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, ...opts }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.errs = errs;
  await p.goto(`http://127.0.0.1:8765/${PAGE}${PAGE.includes('?') ? '&' : '?'}x=1` + q, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(2600); return p;
}
const open = (p) => p.evaluate(() => document.querySelector('.ddh').getAttribute('data-ddh-open-sheet'));
{ // desktop
  const p = await page({ width: 1440, height: 900 });
  ok(await p.evaluate(() => { const h = document.querySelector('.ddh__hint'); return h.tagName === 'BUTTON' && !h.hidden && getComputedStyle(h).opacity === '1' && getComputedStyle(h).pointerEvents === 'auto'; }), 'pill is a visible, clickable button');
  // hover opens, leaving closes, click pins
  { const bb = await (await p.$('.ddh__hint')).boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(500);
    ok(await open(p) === 'sys', 'hovering the pill opens the window');
    await p.mouse.move(700, 880); await p.waitForTimeout(700); ok(await open(p) === null, 'leaving closes a hover-opened window');
    await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(500); await p.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.move(700, 880); await p.waitForTimeout(700);
    ok(await open(p) === 'sys', 'a click pins it open (it stays when the pointer leaves)');
    await p.keyboard.press('Escape'); await p.waitForTimeout(400); }
  await p.click('.ddh__hint'); await p.waitForTimeout(700);
  ok(await open(p) === 'sys' && await p.evaluate(() => document.querySelector('.ddh__hint').getAttribute('aria-expanded')) === 'true', 'click opens the window (aria-expanded true)');
  ok(await p.evaluate(() => getComputedStyle(document.querySelector('.ddh__hint')).opacity) === '0', 'pill steps aside (dimmed) while open');
  await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  ok(await open(p) === null, 'Escape closes');
  ok(await p.evaluate(() => document.activeElement === document.querySelector('.ddh__hint')), 'focus returns to the pill');
  await p.click('.ddh__hint'); await p.waitForTimeout(600); await p.click('#ddh-sheet-sys .ddh__sh-x'); await p.waitForTimeout(400);
  ok(await open(p) === null, 'close button closes');
  await p.click('.ddh__hint'); await p.waitForTimeout(600); await p.mouse.click(5, 450); await p.waitForTimeout(400);
  ok(await open(p) === null, 'click outside closes');
  // keyboard: Tab to the pill, Enter opens; Tab stays inside
  await p.evaluate(() => document.activeElement.blur()); await p.focus('.ddh__hint'); await p.keyboard.press('Enter'); await p.waitForTimeout(600);
  ok(await open(p) === 'sys', 'Enter on the focused pill opens');
  const foc = []; for (let i = 0; i < 4; i++) { await p.keyboard.press('Tab'); foc.push(await p.evaluate(() => !!document.activeElement.closest('#ddh-sheet-sys'))); }
  ok(foc.every(Boolean), 'Tab keeps focus inside the dialog ' + foc);
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  // other points still work
  const c = await p.evaluate(() => { const r = document.querySelector('[data-ddh-point="firmness"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  await p.mouse.move(c[0], c[1]); await p.waitForTimeout(1500);
  ok(await p.evaluate(() => document.querySelector('.ddh').getAttribute('data-ddh-state')) === 'firmness', 'points still open their cards');
  ok(await p.evaluate(() => getComputedStyle(document.querySelector('.ddh__hint')).visibility) === 'hidden', 'pill steps aside while a card is open');
  ok(p.errs.length === 0, 'no page errors ' + p.errs.join('|'));
}
{ // retired after three points: still there, compact
  const p = await page({ width: 1440, height: 900 }); 
  for (const k of ['shoulder', 'back', 'zones']) { const c = await p.evaluate((k) => { const r = document.querySelector('[data-ddh-point="' + k + '"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, k); await p.mouse.move(c[0], c[1]); await p.waitForTimeout(900); }
  await p.mouse.move(700, 120); await p.waitForTimeout(1200);
  ok(await p.evaluate(() => { const h = document.querySelector('.ddh__hint'); return h.hasAttribute('data-gone') && getComputedStyle(h).visibility === 'visible' && getComputedStyle(h).opacity === '1' && getComputedStyle(h.querySelector('em')).display === 'none'; }), 'after three points the pill stays, compact (first line only)');
  await p.click('.ddh__hint'); await p.waitForTimeout(600); ok(await open(p) === 'sys', 'compact pill still opens the window');
}
{ // German: everything inside, nothing wider than the window
  const p = await page({ width: 1440, height: 900 }, {}, '&ddh-lang=de'); await p.waitForTimeout(1500);
  await p.click('.ddh__hint'); await p.waitForTimeout(800);
  const r = await p.evaluate(() => { const i = document.querySelector('#ddh-sheet-sys .ddh__sh-in'); return { h1: document.querySelector('.ddh__sy-h span').textContent, sw: i.scrollWidth, cw: i.clientWidth, sh: i.scrollHeight, ch: i.clientHeight, sr: document.querySelector('.ddh__hint small').textContent }; });
  ok(r.h1 === 'Vollständige Individualisierung' && r.sw <= r.cw + 1, 'German text, no sideways overflow ' + JSON.stringify(r));
}
{ // 1.20.14 the wheel: hub drawing, seven steps in order, the two ends of the axle, slogan kept, no firmness explanation, static, fits at 1440x900 and 1366x768
  for (const vp of [{ width: 1440, height: 900 }, { width: 1366, height: 768 }]) {
    const p = await page(vp); await p.click('.ddh__hint'); await p.waitForTimeout(900);
    const r = await p.evaluate(() => { const sh = document.querySelector('#ddh-sheet-sys'), i = sh.querySelector('.ddh__sh-in'), tx = sh.textContent, lis = [...sh.querySelectorAll('.ddh__wh-l li')], ax = [...sh.querySelectorAll('.ddh__wh-ax')]; const anim = [...sh.querySelectorAll('*')].filter((e) => { const c = getComputedStyle(e); return c.animationName !== 'none' && parseFloat(c.animationDuration) > 0; }).length;
      const bx = lis.map((l) => l.getBoundingClientRect()), ib = i.getBoundingClientRect(); let ov = 0; for (let a = 0; a < bx.length; a++) for (let c = a + 1; c < bx.length; c++) { const A = bx[a], B = bx[c]; if (A.left < B.right && B.left < A.right && A.top < B.bottom && B.top < A.bottom) ov++; }
      const out = bx.filter((r) => r.left < ib.left || r.right > ib.right || r.top < ib.top || r.bottom > ib.bottom).length;
      return { h1: sh.querySelector('.ddh__sy-h').textContent.replace(/\s+/g, ' ').trim(), steps: lis.map((l) => l.querySelector('b').textContent), ax: ax.map((a) => a.textContent), hub: !!sh.querySelector('.ddh__wh-svg .d-core') && !!sh.querySelector('.ddh__wh-svg .d-top') && !!sh.querySelector('.ddh__wh-svg .d-cov'), nodes: sh.querySelectorAll('.ddh__wh-svg .wn').length, svgHidden: sh.querySelector('.ddh__wh-svg').getAttribute('aria-hidden') === 'true', ol: sh.querySelector('ol.ddh__wh-l') !== null, anim, ov, out, price: /£|€\d|\$\d/.test(tx), firmExpl: /weight|body proportion/i.test(tx), sh: i.scrollHeight, ch: i.clientHeight, sw: i.scrollWidth, cw: i.clientWidth }; });
    ok(/Full customisation\s+means luxury\./.test(r.h1), 'slogan kept: ' + r.h1);
    ok(r.steps.length === 7 && r.nodes === 7 && r.ol, 'seven steps in an ordered list, seven nodes on the wheel');
    ok(/model/i.test(r.steps[0]) && /size/i.test(r.steps[1]) && /Firmness/.test(r.steps[2]) && /Dual Plush/.test(r.steps[3]) && /height/i.test(r.steps[4]) && /cover/i.test(r.steps[5]) && /delivered/i.test(r.steps[6]), 'steps in the order: model, size, firmness, Dual Plush, height, cover, made and delivered ' + JSON.stringify(r.steps));
    ok(r.ax.length === 2 && /^100%\s*Natural$/.test(r.ax[0]) && /^100%\s*Bio$/.test(r.ax[1]), 'axle ends: 100% Natural left, 100% Bio right ' + JSON.stringify(r.ax));
    ok(r.hub && r.svgHidden, 'mattress drawing (core, topper, cover) is the hub; decorative drawing hidden from readers');
    ok(r.anim === 0 && !r.price && !r.firmExpl, 'static, no prices, no firmness explanation');
    ok(r.ov === 0 && r.out === 0, 'no step label overlaps another or leaves the window ' + JSON.stringify({ ov: r.ov, out: r.out }));
    ok(r.sh <= r.ch + 1 && r.sw <= r.cw + 1, `whole window fits at ${vp.width}x${vp.height} ` + JSON.stringify(r));
    await p.context().close();
  }
}
{ // the other languages: texts present, nothing overflows (the wheel keeps its labels apart)
  for (const lang of ['de', 'el', 'fi', 'sv']) {
    const p = await page({ width: 1440, height: 900 }, {}, '&ddh-lang=' + lang); await p.waitForTimeout(800); await p.click('.ddh__hint'); await p.waitForTimeout(800);
    const r = await p.evaluate(() => { const sh = document.querySelector('#ddh-sheet-sys'), i = sh.querySelector('.ddh__sh-in'), lis = [...sh.querySelectorAll('.ddh__wh-l li')], bx = lis.map((l) => l.getBoundingClientRect()); let ov = 0; for (let a = 0; a < bx.length; a++) for (let c = a + 1; c < bx.length; c++) { const A = bx[a], B = bx[c]; if (A.left < B.right && B.left < A.right && A.top < B.bottom && B.top < A.bottom) ov++; } return { ov, sh: i.scrollHeight, ch: i.clientHeight, sw: i.scrollWidth, cw: i.clientWidth, n: lis.length, empty: lis.filter((l) => !l.textContent.trim()).length, en: /Chosen by your needs|Your model/.test(sh.textContent) }; });
    ok(r.n === 7 && r.empty === 0 && !r.en && r.ov === 0 && r.sh <= r.ch + 1 && r.sw <= r.cw + 1, lang + ': translated, no overlap, fits ' + JSON.stringify(r));
    await p.context().close();
  }
}
{ // tablet held upright: the steps become a list under the wheel, nothing sideways
  const p = await page({ width: 820, height: 1180 }, { hasTouch: true }); await p.tap('.ddh__hint'); await p.waitForTimeout(800);
  const r = await p.evaluate(() => { const i = document.querySelector('#ddh-sheet-sys .ddh__sh-in'), l = document.querySelector('#ddh-sheet-sys .ddh__wh-l'); return { sw: i.scrollWidth, cw: i.clientWidth, pos: getComputedStyle(l.querySelector('li')).position, n: l.children.length }; });
  ok(r.sw <= r.cw + 1 && r.pos !== 'absolute' && r.n === 7, 'portrait tablet: list of seven, no sideways overflow ' + JSON.stringify(r));
}
{ // phone: this point is removed: no invitation, nothing opens
  const p = await page({ width: 390, height: 844 }, { hasTouch: true });
  ok(await p.evaluate(() => getComputedStyle(document.querySelector('.ddh__hint')).display) === 'none', 'phone: the invitation button is not shown');
  await p.evaluate(() => document.querySelector('.ddh__hint').click()); await p.waitForTimeout(600);
  ok(await open(p) === null, 'phone: the window never opens');
}
{ // tablet touch, landscape: full-screen window
  const p = await page({ width: 1180, height: 820 }, { hasTouch: true });
  await p.tap('.ddh__hint'); await p.waitForTimeout(800);
  ok(await open(p) === 'sys', 'tap opens (tablet)');
  ok(await p.evaluate(() => getComputedStyle(document.documentElement).overflow) === 'hidden', 'page scroll locked while open');
  await p.tap('#ddh-sheet-sys .ddh__sh-x'); await p.waitForTimeout(500); ok(await open(p) === null, 'tap on close closes (tablet)');
  ok(await p.evaluate(() => getComputedStyle(document.documentElement).overflow) !== 'hidden', 'page scroll restored');
}
await b.close(); const bad = out.filter((l) => l.startsWith('FAIL')).length; console.log(`sys21: ${out.length - bad} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
