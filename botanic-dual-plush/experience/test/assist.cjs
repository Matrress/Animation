/* Revision 15: the assist add-on on the LIVE pages (read-only: it is injected into my own browser, nothing is published, nothing is added to the bag).
   Usage: NODE_PATH=$(npm root -g) node test/assist.cjs [dp|bo]       dp = Botanic Dual Plush 775209252, bo = Botanic Original 831592302 */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const SRC = fs.readFileSync(path.join(__dirname, '../src/assist.js'), 'utf8');
const URLS = { dp: 'https://divinedunlop.com/products/botanic-dual-plush-100-organic-latex-mattress-organic-latex-topper-dunlop-technology', bo: 'https://divinedunlop.com/products/botanic-original-100-organic-latex-mattress-dunlop' };
const which = process.argv[2] || 'dp'; let bad = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) bad++; };
async function open(b, W, H, mob, scr) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: mob, hasTouch: mob, screen: scr });
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => { if (!/Uncaught \(in promise\) #<Object>/.test(e.message)) p.errs.push(e.message.slice(0, 140)); });
  await p.goto(URLS[which], { waitUntil: 'domcontentloaded', timeout: 90000 }); await p.waitForTimeout(8000);
  const dec = p.locator('.ins-control__text', { hasText: 'Decline' }); if (await dec.count()) { await dec.first().click().catch(() => {}); await p.waitForTimeout(600); }
  await p.addScriptTag({ content: SRC }); await p.waitForTimeout(2500); return { ctx, p };
}
const S = p => p.evaluate(() => { const H = document.documentElement, sb = document.querySelector('.product-details__sidebar'), r = sb.getBoundingClientRect(), ap = document.querySelector('.product-details__action-panel'), a = ap && ap.getBoundingClientRect();
  return { c: H.className, pos: getComputedStyle(sb).position, top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), act: a ? Math.round(a.bottom) : null, vh: innerHeight, docH: H.scrollHeight, bar: H.classList.contains('ddm-bar-on'), hint: H.classList.contains('ddm-hint-on'),
    top2: (() => { const e = document.elementFromPoint(innerWidth / 2, Math.min(innerHeight - 8, r.top + 80)); return !!(e && sb.contains(e)); })() }; });
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  { const { ctx, p } = await open(b, 1280, 800, false); await p.evaluate(() => scrollTo(0, 3000)); await p.waitForTimeout(900); const s = await S(p);
    ok(/ddm-side/.test(s.c) && s.pos === 'sticky', 'desktop 1280x800: the selector column sits beside the text and is sticky');
    ok(s.top >= 0 && s.top <= 20 && s.bottom <= s.vh + 1, `desktop: the whole column fits the window while reading (top ${s.top}, bottom ${s.bottom}, window ${s.vh})`);
    ok(s.act !== null && s.act <= s.vh, 'desktop: Add to Bag stays reachable without going back up'); ok(!s.bar && !s.hint, 'desktop: no bar and no turn-your-phone card'); ok(!p.errs.length, 'desktop: no page errors from the add-on ' + p.errs.join('|')); await ctx.close(); }
  { const { ctx, p } = await open(b, 1366, 600, false); await p.evaluate(() => scrollTo(0, 3000)); await p.waitForTimeout(900); const s = await S(p);
    ok(s.bottom <= s.vh + 1 && s.act <= s.vh, `short desktop 1366x600: column still inside the window (bottom ${s.bottom} of ${s.vh}), Add to Bag reachable`); await ctx.close(); }
  { const { ctx, p } = await open(b, 820, 1180, true, { width: 820, height: 1180 }); await p.evaluate(() => scrollTo(0, 3000)); await p.waitForTimeout(900); const s = await S(p);
    ok(/ddm-side/.test(s.c) && s.pos === 'sticky', 'tablet 820x1180: beside the text, sticky'); ok(!s.hint, 'tablet: no turn-your-phone card'); await ctx.close(); }
  { const { ctx, p } = await open(b, 390, 844, true, { width: 390, height: 844 }); await p.evaluate(() => scrollTo(0, 3200)); await p.waitForTimeout(1000); let s = await S(p);
    ok(/ddm-dock/.test(s.c) && s.bar, 'phone upright: the slim selection bar shows once the choices have scrolled away'); ok(s.hint, 'phone upright: the turn-your-phone card shows');
    await p.tap('#ddm-hint button'); await p.waitForTimeout(400); s = await S(p); ok(!s.hint, 'phone: "Got it" closes the card');
    const label = await p.locator('#ddm-bar button').innerText(); ok(/^Choose /.test(label), 'phone: the bar button names the next choice: "' + label + '"');
    await p.tap('#ddm-bar button'); await p.waitForTimeout(900); s = await S(p);
    ok(s.pos === 'fixed' && s.top >= 0 && s.bottom <= s.vh + 1, `phone: the sheet opens inside the screen (top ${s.top}, bottom ${s.bottom})`); ok(s.top2, 'phone: the sheet is above the dimming layer (it can be touched)'); const docA = s.docH;
    await p.selectOption('.details-product-option select >> nth=0', { index: 2 }); await p.waitForTimeout(1400); s = await S(p);
    const bar = await p.evaluate(() => document.querySelector('#ddm-bar .ddm-c').textContent); ok(/^1 of/.test(bar), 'phone: a choice made in the sheet updates the bar count: "' + bar + '"');
    await p.tap('#ddm-handle button'); await p.waitForTimeout(800); s = await S(p); ok(s.pos !== 'fixed' && !/ddm-open/.test(s.c), 'phone: Done closes the sheet and puts the column back'); ok(Math.abs(s.docH - docA) < 80, `phone: the page does not jump when the sheet opens and closes (${docA} -> ${s.docH})`);
    await p.setViewportSize({ width: 844, height: 390 }); await p.waitForTimeout(1500); await p.evaluate(() => scrollTo(0, 2500)); await p.waitForTimeout(800); s = await S(p);
    ok(/ddm-side/.test(s.c) && s.pos === 'sticky' && !s.bar && !s.hint, 'phone turned sideways: the column sits beside the text, sticky; bar and card gone'); ok(s.top >= 0 && s.top <= 20 && s.bottom <= s.vh + 1, `sideways: column inside the window (top ${s.top}, bottom ${s.bottom}, window ${s.vh})`);
    ok(!p.errs.length, 'phone: no page errors from the add-on ' + p.errs.join('|')); await ctx.close(); }
  await b.close(); console.log(bad ? `${bad} FAILED` : 'ALL PASSED'); process.exit(bad ? 1 : 0);
})();
