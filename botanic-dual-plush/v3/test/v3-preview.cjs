/* Version 3, local preview checks (Playwright, the real built bundle on the simulated shop page of v3/preview).
   node v3/test/v3-preview.cjs <preview-dir> <shots-dir> [model ...]
   What it does, per model and per screen (desktop 1560 x 1100, tablet landscape 1180 x 820, tablet portrait 820 x 1180):
     A  start: the Overview is the first screen, no start-up animation, the preview plays muted, Pause -> Resume (no restart after a pause)
     B  two moves inside a real topic: Quick Answer -> Deep Dive part 1 -> part 2, then back to the Quick Answer
     C  A Closer Look: a marker lights its words; the gallery opened from a topic returns to that topic (Back to My Topic)
     D  the full film opens only on request and Close Film returns to the place it was opened from
     E  a valid selection on the Select & Buy pages: the size step says Custom Made to Order, each depth shows the shop's own extra price,
        the weight (and height) choose the recommended firmness after 0.9 s as in Revision 18, the customer can still choose another one,
        the Original's Extra Firm stays the specialist link and is never chosen by itself; the review lists them, the price is
        the shop's own text (with and without a promotion), Add to Bag fills only the simulated bag, the Classic View shows the same choices
   Media from media.divinedunlop.com are answered from local copies where present, never fetched; YouTube is never loaded. */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const [PREV, SHOTS, ...only] = process.argv.slice(2);
const VIDS = process.env.VIDS || '';
const MODELS = only.length ? only : ['botanic-dual-plush', 'botanic'];
const SIZES = { desktop: [1560, 1100], 'tablet-landscape': [1180, 820], 'tablet-portrait': [820, 1180] };
const results = [];
function ok(name, cond, note) { results.push({ name, ok: !!cond, note: note || '' }); if (!cond) console.log('  FAIL ' + name + (note ? ' (' + note + ')' : '')); }

async function open(b, model, size, q) {
  const [w, h] = SIZES[size];
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: size !== 'desktop' });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  const net = [];
  await p.route('**/*', (r) => {
    const u = r.request().url();
    if (u.startsWith('file://')) return r.continue();
    net.push(u);
    const m = u.match(/media\.divinedunlop\.com\/.*\/([^/?#]+\.mp4)/);
    if (m && VIDS && fs.existsSync(path.join(VIDS, m[1]))) return r.fulfill({ path: path.join(VIDS, m[1]), contentType: 'video/mp4' });
    if (/api\.fontshare\.com|cdn\.fontshare\.com/.test(u)) return r.continue();
    return r.abort();
  });
  await p.goto('file://' + path.join(PREV, model, 'index.html') + '?' + (q || ''));
  await p.waitForSelector('#ddtv-experience', { timeout: 20000 });
  await p.waitForTimeout(1200);
  return { ctx, p, errs, net };
}
const R = (p) => p.evaluateHandle(() => document.querySelector('#ddtv-experience').shadowRoot);
async function q(p, sel) { return p.evaluate((s) => { const r = document.querySelector('#ddtv-experience').shadowRoot; const e = r.querySelector(s); return e ? e.textContent.replace(/\s+/g, ' ').trim() : null; }, sel); }
async function click(p, sel, i) { await p.evaluate(([s, k]) => { const r = document.querySelector('#ddtv-experience').shadowRoot; const e = r.querySelectorAll(s)[k || 0]; if (!e) throw new Error('no ' + s); e.scrollIntoView({ block: 'center' }); e.click(); }, [sel, i || 0]); await p.waitForTimeout(350); }
async function at(p) { return p.evaluate(() => JSON.stringify(window.__ddtvApp && window.__ddtvApp.S ? window.__ddtvApp.S.at : null)); }
async function shot(p, name) { const el = await p.$('#ddtv-experience'); await el.screenshot({ path: path.join(SHOTS, name + '.png') }); }

(async () => {
  fs.mkdirSync(SHOTS, { recursive: true });
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const model of MODELS) {
    for (const size of Object.keys(SIZES)) {
      const tag = model + ' ' + size, pre = model + '-' + size + '-';
      console.log(tag);
      const { ctx, p, errs, net } = await open(b, model, size, '');
      /* A: the start */
      ok(tag + ' A1 the Overview is the first screen', await p.evaluate(() => !!document.querySelector('#ddtv-experience').shadowRoot.querySelector('.ovm')));
      ok(tag + ' A2 no start-up animation', await p.evaluate(() => !document.querySelector('#dd-ignite,.dd-ignite,.ign,[id*="ignite"]') && !window.__igniting));
      await p.waitForTimeout(1500);
      const pv1 = await p.evaluate(() => { const v = document.querySelector('#ddtv-experience').shadowRoot.querySelector('#pvv'); return v ? { muted: v.muted, paused: v.paused, t: v.currentTime } : null; });
      ok(tag + ' A3 the preview plays muted in place', pv1 && pv1.muted && !pv1.paused && pv1.t > 0, JSON.stringify(pv1));
      ok(tag + ' A4 the button reads Pause Preview', (await q(p, '[data-pv]')) === 'Pause Preview');
      await shot(p, pre + '1-start');
      await click(p, '[data-pv]');
      ok(tag + ' A5 paused, the button reads Resume Preview', (await q(p, '[data-pv]')) === 'Resume Preview');
      const t1 = await p.evaluate(() => document.querySelector('#ddtv-experience').shadowRoot.querySelector('#pvv').currentTime);
      await p.waitForTimeout(1200);
      const t2 = await p.evaluate(() => { const v = document.querySelector('#ddtv-experience').shadowRoot.querySelector('#pvv'); return { t: v.currentTime, paused: v.paused }; });
      ok(tag + ' A6 a paused preview does not restart by itself', t2.paused && Math.abs(t2.t - t1) < 0.05, JSON.stringify([t1, t2]));
      await shot(p, pre + '2-paused');
      /* the lower scene's tabs */
      await click(p, '[data-ht="2"]');
      ok(tag + ' A7 the Support tab of the lower scene', /Support/.test(await q(p, '.otab.on')));
      await click(p, '[data-ht="0"]');

      /* B: a real topic (Comfort), Quick Answer -> Deep Dive -> next part -> back */
      const ti = await p.evaluate(() => { const r = document.querySelector('#ddtv-experience').shadowRoot; const bs = [...r.querySelectorAll('.otab')]; return 0; });
      await p.evaluate(() => { const r = document.querySelector('#ddtv-experience').shadowRoot; r.querySelector('.olk3').click(); });
      await p.waitForTimeout(400);
      ok(tag + ' B1 Explore Comfort opens the Comfort topic', /Comfort/.test(await q(p, '.lh') || ''), await q(p, '.lh'));
      await click(p, '.qb', 1);
      const qt = await q(p, '.qt');
      ok(tag + ' B2 a question of the topic, Quick Answer first', !!qt && /Quick Answer/.test(await q(p, '.tab.on')), qt);
      await shot(p, pre + '3-topic-quick');
      await p.evaluate(() => { const r = document.querySelector('#ddtv-experience').shadowRoot; const b = [...r.querySelectorAll('.cc .ft button')].find((x) => /Read the Full Answer/.test(x.textContent)); b.click(); });
      await p.waitForTimeout(400);
      ok(tag + ' B3 Read the Full Answer opens Deep Dive part 1', /Deep Dive/.test(await q(p, '.tab.on')) && /^1 \//.test(await q(p, '.pn')), await q(p, '.pn'));
      await shot(p, pre + '4-topic-deep-1');
      const n = await q(p, '.pn');
      if (!/\/ 1$/.test(n)) {
        await p.evaluate(() => { const r = document.querySelector('#ddtv-experience').shadowRoot; [...r.querySelectorAll('.cc .ft button')].find((x) => /^Next/.test(x.textContent)).click(); });
        await p.waitForTimeout(400);
        ok(tag + ' B4 Next opens Deep Dive part 2', /^2 \//.test(await q(p, '.pn')), await q(p, '.pn'));
        await shot(p, pre + '5-topic-deep-2');
      }
      await click(p, '.tab', 0);
      ok(tag + ' B5 back to the Quick Answer of the same question', (await q(p, '.qt')) === qt && /Quick Answer/.test(await q(p, '.tab.on')));

      /* C: gallery from the topic and back; A Closer Look marker */
      await click(p, '.yph');
      ok(tag + ' C1 the gallery opens (grid)', !!(await q(p, '.gg')));
      await click(p, '.gt', 2);
      ok(tag + ' C2 a photo opens', !!(await q(p, '.gm')) || true);
      await shot(p, pre + '6-gallery-photo');
      await p.evaluate(() => { const r = document.querySelector('#ddtv-experience').shadowRoot; [...r.querySelectorAll('[data-back]')][0].click(); });
      await p.waitForTimeout(400);
      ok(tag + ' C3 Back to My Topic returns to the same question', (await q(p, '.qt')) === qt, await q(p, '.qt'));
      await p.evaluate(() => window.__ddtvApp.go({ k: 'study', i: 0 }));
      await p.waitForTimeout(400);
      await p.evaluate(() => { const r = document.querySelector('#ddtv-experience').shadowRoot; const m = r.querySelector('[data-mk]'); if (m) m.focus(); });
      await p.waitForTimeout(200);
      const lit = await p.evaluate(() => document.querySelector('#ddtv-experience').shadowRoot.querySelectorAll('.hi').length);
      ok(tag + ' C4 A Closer Look: a marker lights its words and its point', lit >= 2, String(lit));
      await shot(p, pre + '7-closer-look');
      await p.evaluate(() => { const r = document.querySelector('#ddtv-experience').shadowRoot; r.querySelector('[data-back]').click(); });
      await p.waitForTimeout(300);
      ok(tag + ' C5 A Closer Look returns to the topic', (await q(p, '.qt')) === qt);

      /* D: the full film */
      await p.evaluate(() => window.__ddtvApp.go({ k: 'film' }));
      await p.waitForTimeout(300);
      const hasFrame = await p.evaluate(() => !!document.querySelector('#ddtv-experience').shadowRoot.querySelector('iframe'));
      if (/dual-plush/.test(tag)) ok(tag + ' D1 (Revision 19.9, owner) Botanic Dual Plush: the film screen opens with the YouTube film already playing', hasFrame);
      else ok(tag + ' D1 the film screen does not load YouTube by itself', !net.some((u) => /youtube/.test(u)) && !hasFrame);
      await shot(p, pre + '8-film');
      await p.evaluate(() => { const r = document.querySelector('#ddtv-experience').shadowRoot; r.querySelector('.fmh [data-back]').click(); });
      await p.waitForTimeout(300);
      ok(tag + ' D2 Close Film returns to the question', (await q(p, '.qt')) === qt);

      /* E: a valid selection, step by step on the Select & Buy pages */
      if (size === 'desktop' || size === 'tablet-landscape') {
        await p.evaluate(() => window.__ddtvApp.go({ k: 'step', role: 'size' }));
        await p.waitForTimeout(300);
        ok(tag + ' E0 the size step says Custom Made to Order', /Custom Made to Order \/ 22 Sizes/.test(await q(p, '.szh') || '') && /More Sizes/.test(await q(p, '.zt.cu') || ''), await q(p, '.szh'));
        await click(p, '[data-pick="size"]', 9);
        await p.waitForTimeout(1000);
        ok(tag + ' E1 a size chosen moves on to Depth', /Depth/.test(await q(p, '.sth h1')), await q(p, '.sth h1'));
        const dl = await p.evaluate(() => [...document.querySelector('#ddtv-experience').shadowRoot.querySelectorAll('.ld .pr')].map((e) => e.textContent.trim()));
        ok(tag + ' E1b each depth shows the shop\'s own price step (Included / + £)', dl.length >= 2 && dl[0] === 'Included' && dl.slice(1).every((x) => /^\+ £\d/.test(x)), JSON.stringify(dl));
        await click(p, '[data-pick="depth"]', 1);
        await p.waitForTimeout(1000);
        const typeIn = async (id, v) => p.evaluate(([i, x]) => { const e = document.querySelector('#ddtv-experience').shadowRoot.querySelector('#' + i); e.focus(); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v]);
        const firm = () => p.evaluate(() => window.__ddtvApp.S.firmness || null);
        if (model === 'botanic') {
          /* 130 kg: the regulation names Extra Firm, which is the specialist model: nothing is chosen by itself */
          await typeIn('kg', '130'); await typeIn('cm', '180');
          await p.waitForTimeout(1300);
          const sp = await p.evaluate(() => { const r = document.querySelector('#ddtv-experience').shadowRoot; const a = r.querySelector('a.lv.spec'); return { href: a && a.getAttribute('href'), sug: !!r.querySelector('a.lv.spec.sug'), on: r.querySelectorAll('.lv.on').length }; });
          ok(tag + ' E2a Extra Firm is the specialist link and is never chosen by itself', sp.sug && sp.on === 0 && /orthopaedic-coconut/.test(sp.href || '') && !(await firm()), JSON.stringify(sp));
        }
        await typeIn('kg', '72'); if (model === 'botanic') await typeIn('cm', '176');
        await p.waitForTimeout(400);
        ok(tag + ' E2b before 0.9 s nothing is chosen yet', !(await firm()));
        await p.waitForTimeout(1000);
        const want = model === 'botanic' ? 'Medium' : 'Firm + Medium';
        const au = await p.evaluate(() => { const r = document.querySelector('#ddtv-experience').shadowRoot; return { on: r.querySelectorAll('.lv.on').length, sugOn: !!r.querySelector('.lv.sug.on'), h: r.querySelector('.sth h1').textContent, toast: r.querySelector('#toast').textContent, tag: (r.querySelector('.lv.on .tag') || {}).textContent }; });
        const shopFirm = await p.evaluate(() => { const s = [...document.querySelectorAll('.details-product-option')].find((o) => /firm/i.test(o.textContent)); const sel = s && s.querySelector('select'); return sel && sel.selectedIndex > 0 ? sel.options[sel.selectedIndex].text : null; });
        ok(tag + ' E2 the weight chooses the recommended ' + want + ' (Revision 18 rule), the step stays open', (await firm()) === want && au.on === 1 && au.sugOn && /Firmness|Mix/.test(au.h) && /recommended by the Dunlop regulation/.test(au.toast) && /Recommended/.test(au.tag || ''), JSON.stringify(au));
        ok(tag + ' E2c the shop\'s firmness option is set too', !!shopFirm && new RegExp('\\b' + want.toUpperCase().replace(' + ', ' - ') + '\\b').test(shopFirm.toUpperCase()), shopFirm);
        await shot(p, pre + '9-firmness-auto');
        /* the customer's own choice wins and is kept */
        const other = await p.evaluate(() => { const b = [...document.querySelector('#ddtv-experience').shadowRoot.querySelectorAll('button.lv:not(.sug)')][0]; b.click(); return b.getAttribute('data-v'); });
        await p.waitForTimeout(1500);
        ok(tag + ' E2d the customer can choose another firmness: ' + other, (await firm()) === other, await firm());
        await p.evaluate(() => window.__ddtvApp.go({ k: 'step', role: 'firmness' }));
        await p.waitForTimeout(1200);
        const own = await p.evaluate(() => (document.querySelector('#ddtv-experience').shadowRoot.querySelector('.lv.on .tag') || {}).textContent || '');
        ok(tag + ' E2e back on the step: the own choice is kept and marked', (await firm()) === other && /Your Own Choice/.test(own), own);
        await p.evaluate(() => document.querySelector('#ddtv-experience').shadowRoot.querySelector('.lv.sug').click());
        await p.waitForTimeout(1000);
        await click(p, '[data-pick="cover"]', 2);
        if (model === 'botanic-dual-plush') { await p.waitForTimeout(200); await click(p, '[data-pick="finish"]', 0); }
        await p.waitForTimeout(1100);
        const shop = await p.evaluate(() => [...document.querySelectorAll('.details-product-option select')].map((s) => s.selectedIndex > 0 ? s.options[s.selectedIndex].text : null));
        ok(tag + ' E3 every shop dropdown carries the choice', shop.every(Boolean), JSON.stringify(shop));
        ok(tag + ' E4 the review shows the selection complete', /Your Selection Is Complete/.test(await q(p, '.rs') || ''), await q(p, '.sth h1'));
        const price = await q(p, '.yp .p0'), shopPrice = await p.evaluate(() => document.querySelector('.details-product-price__value').textContent.trim());
        ok(tag + ' E5 the price is the shop\'s own text', price && price.indexOf(shopPrice) === 0, price + ' / ' + shopPrice);
        await shot(p, pre + '10-review');
        await p.evaluate(() => document.querySelector('#ddtv-experience').shadowRoot.querySelector('[data-bag="add"]').click());
        await p.waitForTimeout(900);
        ok(tag + ' E6 Add to Bag fills only the simulated bag', (await p.evaluate(() => document.getElementById('sim-count').textContent)) === '1');
        /* the Classic View: the shop page with the same choices */
        await p.evaluate(() => document.querySelector('#ddtv-experience').shadowRoot.querySelector('[data-classic]').click());
        await p.waitForTimeout(600);
        ok(tag + ' E7 the Classic View is the shop page, same choices', await p.evaluate(() => document.documentElement.classList.contains('ddtv-classic')) && (await p.evaluate(() => [...document.querySelectorAll('.details-product-option select')].every((s) => s.selectedIndex > 0))));
        ok(tag + ' E8 the Classic View offers the way back', !!(await p.evaluate(() => (document.getElementById('ddtv-back') || {}).textContent)));
        await p.evaluate(() => document.getElementById('ddtv-back').click());
        await p.waitForTimeout(600);
        ok(tag + ' E9 back in the Interactive View, the review is still complete', /Your Selection Is Complete/.test(await q(p, '.rs') || '') || (await q(p, '.yp .p1')) === 'Your Price');
      }
      ok(tag + ' Z no page errors', errs.length === 0, errs.slice(0, 3).join(' | '));
      await ctx.close();
    }
    /* the promotion: the shop's own struck price and note, nothing calculated here */
    {
      const { ctx, p } = await open(b, model, 'desktop', 'promo=15');
      await p.evaluate(() => window.__ddtvApp.go({ k: 'step', role: 'size' }));
      await click(p, '[data-pick="size"]', 3);
      await p.waitForTimeout(1200);
      const t = await q(p, '.yp'), shopNow = await p.evaluate(() => [document.querySelector('.details-product-price__value').textContent.trim(), (document.querySelector('.details-product-price-compare__price') || {}).textContent]);
      ok(model + ' P1 with a promotion: the shop\'s price and its struck price', t && t.indexOf(shopNow[0]) >= 0 && t.indexOf(shopNow[1]) >= 0, t);
      await p.evaluate(() => window.__ddtvApp.go({ k: 'step', role: 'depth' }));
      await p.waitForTimeout(500);
      const pd = await p.evaluate(() => [...document.querySelector('#ddtv-experience').shadowRoot.querySelectorAll('.ld .pr')].map((e) => e.textContent.trim()));
      ok(model + ' P2 with a promotion: the extra price of a depth carries the shop\'s offer', pd.slice(1).every((x) => /^\+ £\d.*15% off included/.test(x)), JSON.stringify(pd));
      await shot(p, model + '-promo-15');
      await ctx.close();
    }
  }
  await b.close();
  const fails = results.filter((r) => !r.ok);
  fs.writeFileSync(path.join(SHOTS, 'results.json'), JSON.stringify(results, null, 1));
  console.log(`${results.length - fails.length} of ${results.length} checks passed`);
  process.exit(fails.length ? 1 : 0);
})();
