/* Bio Comfort / Bio Comfort Dual Plush Experience TV: functional checks in the offline preview.

   node bio-comfort/test/tv.test.cjs            (both models)
   node bio-comfort/test/tv.test.cjs bio-comfort

   The preview is the product page simulated from the 13 Dec read-only snapshot of the native options (fixtures/): the real
   bundle from dist/ runs against Ecwid-shaped dropdowns, price and Add To Bag. Nothing here touches the live shop, and "Add To
   Bag" only fills the simulated bag of the page. Needs: node, the pre-installed Playwright + Chromium. */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..'), REPO = path.join(ROOT, '..');
const MODELS = process.argv.slice(2).length ? process.argv.slice(2) : ['bio-comfort', 'bio-comfort-dual-plush'];
const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'bio-tv-'));

let failed = 0, passed = 0;
function ok(cond, what, extra) { if (cond) { passed++; console.log('  ok  ' + what); } else { failed++; console.log('  FAIL ' + what + (extra ? ' :: ' + extra : '')); } }
const clean = (t) => String(t || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();

function serve(dir) {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.json': 'application/json', '.css': 'text/css' };
  const srv = http.createServer((req, res) => {
    const p = path.join(dir, decodeURIComponent(req.url.split('?')[0]));
    if (!p.startsWith(dir) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res);
  });
  return new Promise((r) => srv.listen(0, '127.0.0.1', () => r(srv)));
}

(async () => {
  for (const m of MODELS) execFileSync('node', [path.join(ROOT, 'preview', 'build-preview.mjs'), OUT, m], { cwd: REPO, stdio: 'inherit' });
  const srv = await serve(OUT), base = 'http://127.0.0.1:' + srv.address().port;
  const browser = await chromium.launch();

  async function open(model, at, opts) {
    opts = opts || {};
    const ctx = await browser.newContext({ viewport: opts.viewport || { width: 1440, height: 1200 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage(), errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (c) => { if (c.type() === 'error' && !/favicon|fonts?\.|fontshare|ERR_|net::/i.test(c.text())) errors.push(c.text()); });
    await page.goto(base + '/' + model + '/index.html' + (at ? '?ddat=' + encodeURIComponent(JSON.stringify(at)) : '') + (opts.std ? (at ? '&' : '?') + 'ddview=std' : ''));
    const R = page.locator('#ddtv-experience');
    await R.locator('#ct').first().waitFor({ timeout: 15000 });
    await page.waitForTimeout(400);
    return { ctx, page, R, errors };
  }
  const h1 = async (R) => clean(await R.locator('#ct h1, #ov h1').first().textContent());

  for (const model of MODELS) {
    const book = JSON.parse(fs.readFileSync(path.join(ROOT, 'source', model, 'book.json'), 'utf8'));
    const want = { 'bio-comfort': 64, 'bio-comfort-dual-plush': 66 }[model];
    const nq = book.topics.reduce((n, t) => n + t.questions.length, 0);
    console.log('\n' + model);
    ok(book.topics.length === 12 && nq === want, `12 topics, ${want} questions in the book (found ${book.topics.length}, ${nq})`);

    /* 1. every question is reachable from All Topics, and both of its tabs open */
    {
      const { ctx, R, errors } = await open(model, { k: 'all' });
      let bad = [];
      for (let ti = 0; ti < book.topics.length; ti++) {
        for (let qi = 0; qi < book.topics[ti].questions.length; qi++) {
          const q = book.topics[ti].questions[qi];
          await R.locator('.band button, .band a').filter({ hasText: /^All Topics$/ }).first().click();
          await R.locator('section.tg').first().waitFor();
          const sec = R.locator('section.tg:has(h2:text-is("' + clean(book.topics[ti].title).replace(/"/g, '\\"') + '"))');
          await sec.locator('.ab').nth(qi).click();
          const t1 = await h1(R);
          if (t1 !== clean(q.qa.title)) bad.push(`${ti}.${qi} QA "${t1}" ≠ "${clean(q.qa.title)}"`);
          await R.locator('.tabs .tab').nth(1).click();
          const t2 = await h1(R);
          if (t2 !== clean(q.fe.title)) bad.push(`${ti}.${qi} FE "${t2}" ≠ "${clean(q.fe.title)}"`);
        }
      }
      ok(!bad.length, `all ${nq} questions open from All Topics, Quick Answer and Full Explanation`, bad.slice(0, 4).join(' | '));
      ok(!errors.length, 'no script errors while reading', errors.slice(0, 3).join(' | '));
      await ctx.close();
    }

    /* 2. Next walks every question in order and ends on All Topics */
    {
      const { ctx, R } = await open(model, { k: 'q', t: 0, q: 0, tab: 'fe' });
      let n = 1, guard = 0;
      while (guard++ < 200) {
        const nx = R.locator('#ct .ft .fb.pri');
        const label = clean(await nx.textContent());
        if (/^All Topics/.test(label)) break;
        await nx.click(); n++;
        if (await R.locator('.tabs .tab').count()) { const fe = R.locator('.tabs .tab').nth(1); if ((await fe.getAttribute('aria-selected')) !== 'true') await fe.click(); }
      }
      ok(n === nq, `Next walks all ${nq} questions in order (walked ${n})`);
      await ctx.close();
    }

    /* 3. gallery: 16 views, arrows move, Escape closes the enlarged view and a study, the way back returns to the reading */
    {
      const { ctx, page, R } = await open(model, { k: 'q', t: 1, q: 2, tab: 'qa' });
      await R.locator('.rth').click();
      ok(clean(await R.locator('.gc p').textContent()).startsWith('1 / 16'), 'View Gallery opens view 1 of 16');
      const imgs = await R.locator('.gs img').evaluateAll((l) => l.map((i) => i.naturalWidth > 0));
      ok(imgs.length === 16 && imgs.every(Boolean), 'all 16 gallery pictures load');
      await page.keyboard.press('ArrowRight'); await page.waitForTimeout(150);
      ok(clean(await R.locator('.gc p').textContent()).startsWith('2 / 16'), 'ArrowRight moves to view 2');
      await R.locator('.gc .fb').click(); await page.waitForTimeout(150);
      ok(await R.locator('#ov').isVisible(), 'Enlarge opens the enlarged view');
      await page.keyboard.press('Escape'); await page.waitForTimeout(150);
      ok(!(await R.locator('#ov').isVisible()) && clean(await R.locator('.gc p').textContent()).startsWith('2 / 16'), 'Escape returns to the same view');
      await R.locator('.gh .fb').nth(0).click();
      await R.locator('.gh .fb').nth(1).click();   /* Browse Questions: back to where the reading was */
      ok((await h1(R)) === clean(book.topics[1].questions[2].qa.title), 'Browse Questions returns to the question the gallery was opened from');
      await ctx.close();
      const s = await open(model, { k: 'study', i: 0 });
      ok(await s.R.locator('#ov').isVisible() && (await s.R.locator('#ov .stt').count()) === 1, 'A Closer Look opens as an overlay');
      await s.page.keyboard.press('Escape'); await s.page.waitForTimeout(150);
      ok(!(await s.R.locator('#ov').isVisible()), 'Escape closes A Closer Look');
      await s.ctx.close();
    }

    /* 4. Experience TV <-> Standard View keeps the place */
    {
      const { ctx, R } = await open(model, { k: 'q', t: 3, q: 1, tab: 'qa' });
      const t = clean(book.topics[3].questions[1].qa.title);
      await R.locator('[data-view="std"]').first().click();
      const inStd = await h1(R);
      await R.locator('[data-view="tv"]').first().click();
      ok((await h1(R)) === t && inStd === clean(book.topics[3].questions[1].fe.title), 'Standard View and back keep the question');
      await ctx.close();
    }

    /* 5. the choices are the shop's own dropdowns: TV -> shop and shop -> TV; the bag stays off until every step is chosen */
    {
      const { ctx, page, R, errors } = await open(model, { k: 'step', role: 'size' });
      const shopSel = (re) => page.evaluate((src) => {
        const r = new RegExp(src, 'i');
        for (const b of document.querySelectorAll('.details-product-option')) { const t = b.querySelector('.details-product-option__title'); if (t && r.test(t.textContent)) { const s = b.querySelector('select'); return s.selectedIndex > 0 ? s.options[s.selectedIndex].text : ''; } }
        return null;
      }, re);
      ok(!(await R.locator('.bag.ok').count()), 'Add To Bag is off before any choice');
      await R.locator('[data-pick="size"][data-v="150x200"]').click(); await page.waitForTimeout(300);
      ok(/150\s*x\s*200/.test(await shopSel('^\\s*size')), 'choosing 150 × 200 sets the shop\'s SIZE dropdown');
      const steps = { 'bio-comfort': ['depth', 'firmness', 'cover'], 'bio-comfort-dual-plush': ['firmness', 'cover', 'finish'] }[model];
      for (const role of steps) {
        await R.locator(`.sr`).nth(['size'].concat(steps).indexOf(role)).click();
        await R.locator(`[data-pick="${role}"]`).first().click(); await page.waitForTimeout(300);
        ok(!!(await shopSel({ depth: 'depth', firmness: 'firmness', cover: '^\\s*covers?\\b(?!\\s*finish)', finish: 'cover\\s*finish' }[role])), `choosing ${role} sets the shop's own dropdown`);
      }
      ok(await R.locator('.bag.ok[data-bag="add"]').count() === 1, 'Add To Bag turns on when every step is chosen');
      /* the shop changes: the television follows */
      if (model === 'bio-comfort') {
        await page.evaluate(() => { for (const b of document.querySelectorAll('.details-product-option')) if (/depth/i.test(b.textContent)) { const s = b.querySelector('select'); s.selectedIndex = 2; s.dispatchEvent(new Event('change', { bubbles: true })); } });
        await page.waitForTimeout(900);
        ok(/26 cm/.test(await R.locator('.sr').nth(1).textContent()), 'changing DEPTH in the shop shows 26 cm on the television');
      } else {
        await page.evaluate(() => { for (const b of document.querySelectorAll('.details-product-option')) if (/cover\s*finish/i.test(b.textContent)) { const s = b.querySelector('select'); s.selectedIndex = 2; s.dispatchEvent(new Event('change', { bubbles: true })); } });
        await page.waitForTimeout(900);
        ok((await R.locator('[data-pick="finish"][data-v="1"]').getAttribute('aria-pressed')) === 'true', 'changing Cover Finish in the shop shows One Shared Cover on the television');
      }
      const price = clean(await R.locator('.pr').first().textContent());
      ok(/£[\d,]+\.\d\d/.test(price), 'the price is the shop\'s own (' + price.slice(0, 40) + ')');
      await R.locator('.bag[data-bag="add"]').click(); await page.waitForTimeout(800);
      ok((await page.locator('#sim-count').textContent()) === '1', 'Add To Bag adds one line to the simulated bag (no real order)');
      ok(await R.locator('.bag[data-bag="checkout"]').count() === 1, 'the bag button then offers Go To Checkout');
      await R.locator('.sr').nth(0).click(); await R.locator('[data-pick="size"]').nth(0).click(); await page.waitForTimeout(400);
      ok(await R.locator('.bag[data-bag="add"]').count() === 1, 'a changed choice asks to add again');
      ok(!errors.length, 'no script errors while choosing', errors.slice(0, 3).join(' | '));
      await ctx.close();
    }

    /* 6. the firmness guide at its edges (K3 bands as printed in the BC06 book; outside: Individual Guidance) */
    {
      const { ctx, page, R } = await open(model, { k: 'step', role: 'firmness' });
      /* anchors: Botanic Original's own answers (72 kg / 175 cm is Firm in Botanic; 100–114 kg is Extra Firm there, so guidance in Bio) */
      const cases = model === 'bio-comfort'
        ? [['47', '175', 'Soft'], ['48', '175', 'Soft'], ['55', '172', 'Medium'], ['72', '175', 'Firm'], ['90', '172', 'Firm'], ['99', '185', 'Firm'],
           ['100', '185', 'Outside'], ['114', '175', 'Outside'], ['115', '175', 'Outside'], ['29', '175', 'Outside'], ['72', '119', 'Outside'], ['72', '231', 'Outside']]
        : [['30', '', 'Light'], ['59', '', 'Light'], ['59.4', '', 'Light'], ['59.5', '', 'Safe'], ['94', '', 'Safe'], ['94.4', '', 'Safe'], ['94.5', '', 'Outside'], ['95', '', 'Outside'], ['29', '', 'Outside']];
      const bad = [];
      for (const [kg, cm, exp] of cases) {
        await R.locator('#kg').fill(kg); if (cm) await R.locator('#cm').fill(cm);
        await page.waitForTimeout(500);
        const t = clean(await R.locator('.sgt').textContent());
        if (!(exp === 'Outside' ? /Outside The Guide/.test(t) : new RegExp('Suggested For You / ' + exp).test(t))) bad.push(`${kg} kg ${cm} cm -> "${t}"`);
      }
      /* the whole Botanic Original table: every whole kg and every 5 cm, the television against DDFirmnessCore itself */
      if (model === 'bio-comfort') {
        const grid = []; for (let kg = 30; kg <= 125; kg++) for (let cm = 140; cm <= 210; cm += 5) grid.push([kg, cm]);
        const mism = await page.evaluate(async (g) => {
          const R = document.getElementById('ddtv-experience').shadowRoot, out = [];
          const put = (id, v) => { const n = R.getElementById(id); n.value = String(v); n.dispatchEvent(new Event('input', { bubbles: true, composed: true })); };
          for (const [kg, cm] of g) {
            put('kg', kg); put('cm', cm); await new Promise((r) => setTimeout(r, 380));
            const d = window.DDFirmnessCore.recommend(kg, cm).display, want = { SOFT: 'Soft', MEDIUM: 'Medium', FIRM: 'Firm' }[d] || 'Outside';
            const t = R.querySelector('.sgt').textContent.replace(/\s+/g, ' ');
            if (!(want === 'Outside' ? /Outside The Guide/.test(t) : t.indexOf('Suggested For You / ' + want) >= 0)) out.push(kg + '/' + cm + ' ' + d + ' -> ' + t);
          }
          return out;
        }, grid);
        ok(!mism.length, `Bio Comfort follows Botanic Original on all ${grid.length} weight/height pairs (Extra Firm -> guidance)`, mism.slice(0, 4).join(' | '));
      }
      ok(!bad.length, `firmness guide edges (${cases.length} cases)`, bad.join(' | '));
      await R.locator('.sgr .fb').click(); await page.waitForTimeout(200);
      ok(clean(await R.locator('.sh1').first().textContent()) === 'Individual Guidance', 'Outside The Guide? opens Individual Guidance');
      await ctx.close();
    }

    /* 7. tablets: the whole frame fits, no sideways scrolling (phones are out of scope: the loader leaves them alone) */
    for (const vp of [{ width: 1180, height: 820 }, { width: 1024, height: 768 }, { width: 820, height: 1180 }]) {
      const { ctx, page, R, errors } = await open(model, { k: 'q', t: 0, q: 0, tab: 'qa' }, { viewport: vp });
      const fit = await page.evaluate(() => {
        const h = document.getElementById('ddtv-experience'), st = h.shadowRoot.getElementById('st').getBoundingClientRect();
        return { over: document.documentElement.scrollWidth - innerWidth, right: st.right, w: innerWidth };
      });
      ok(fit.over <= 0 && fit.right <= fit.w + 1, `${vp.width}×${vp.height}: the frame fits the width (right edge ${Math.round(fit.right)} of ${fit.w})`);
      ok(!errors.length, `${vp.width}×${vp.height}: no script errors`, errors.join(' | '));
      await ctx.close();
    }
  }

  await browser.close(); srv.close();
  fs.rmSync(OUT, { recursive: true, force: true });
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
