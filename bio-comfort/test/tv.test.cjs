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
const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'bio-tv-')), DUMP = fs.mkdtempSync(path.join(os.tmpdir(), 'bio-C-'));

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
  execFileSync('node', [path.join(ROOT, 'build-bio.mjs')], { cwd: ROOT, stdio: 'ignore', env: Object.assign({}, process.env, { DUMP_C: DUMP }) });
  for (const m of MODELS) execFileSync('node', [path.join(ROOT, 'preview', 'build-preview.mjs'), OUT, m], { cwd: REPO, stdio: 'inherit' });
  const srv = await serve(OUT), base = 'http://127.0.0.1:' + srv.address().port;
  const browser = await chromium.launch();

  async function open(model, at, opts) {
    opts = opts || {};
    if (at && at.k === 'q' && model === 'bio-comfort' && at.t > 5) at = Object.assign({}, at, { t: at.t - 1 });   // Bio Comfort: the Synchroniser is no topic of the menu, the topics after it move up by one
    const ctx = await browser.newContext({ viewport: opts.viewport || { width: 1440, height: 1200 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage(), errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (c) => { if (c.type() === 'error' && !/favicon|fonts?\.|fontshare|ERR_|net::/i.test(c.text())) errors.push(c.text()); });
    await page.goto(base + '/' + model + '/index.html' + (at ? '?ddat=' + encodeURIComponent(JSON.stringify(at)) : '') + (opts.std ? (at ? '&' : '?') + 'ddview=std' : '') + (opts.promo ? (at || opts.std ? '&' : '?') + 'promo=' + opts.promo : ''));
    const R = page.locator('#ddtv-experience');
    await R.locator('#ct:visible, #hm:visible').first().waitFor({ timeout: 15000 });   /* the Welcome hides the reading frame */
    await page.waitForTimeout(400);
    return { ctx, page, R, errors };
  }
  const h1 = async (R) => clean(await R.locator('#ct h1, #ov h1').first().textContent());
  /* a page that holds more than the frame pushes its footer (Next / All Topics) out of the frame: the slack must stay >= 0 */
  const footerIn = (R) => R.evaluate((h) => { const r = h.shadowRoot, ft = r.querySelector('#ct .ft'), st = r.getElementById('st'); return !ft || ft.getBoundingClientRect().bottom <= st.getBoundingClientRect().bottom + 1; });

  for (const model of MODELS) {
    /* the book as the engine gets it: the compiled content (source book + the owner's own wording, src/content.mjs), dumped by the build */
    const C = JSON.parse(fs.readFileSync(path.join(DUMP, model + '.C.json'), 'utf8'));
    const book = { topics: C.topics.map((t) => ({ title: t.title, questions: t.qs.map((q) => ({ qa: { title: q.title }, fe: { title: q.title } })) })) };
    const want = { 'bio-comfort': 67, 'bio-comfort-dual-plush': 76 }[model];
    const nq = book.topics.reduce((n, t) => n + t.questions.length, 0);
    console.log('\n' + model);
    const wantT = model === 'bio-comfort' ? 11 : 12;
    ok(book.topics.length === wantT && nq === want, `${wantT} topics, ${want} questions in the book (found ${book.topics.length}, ${nq})`);

    /* the idea, the how and the who: Dual Plush opens with its own Why topic; both models say who the mattress is for */
    {
      const dual = model === 'bio-comfort-dual-plush', who = book.topics.find((t) => t.title === 'Who Is It For?');
      ok(!!who && clean(who.questions[0].qa.title) === (dual ? 'Who Is Dual Plush For?' : 'Who Is Bio Comfort For?'), 'the first question of "Who Is It For?" says who this mattress is for');
      if (dual) {
        const w = book.topics[1], names = w.questions.map((q) => clean(q.qa.title));
        ok(w.title === 'Why Dual Plush?' && w.questions.length === 8, 'Dual Plush opens with its own Why topic (8 questions)');
        ok(['Why Dual Plush?', 'How Does Dual Plush Work?', 'Who Is Dual Plush For?'].every((n) => names.indexOf(n) >= 0), 'it holds the idea, how it works and who it helps', names.join(' | '));
      }
    }

    /* 1. every question is reachable from All Topics, and both of its tabs open */
    {
      const { ctx, R, errors } = await open(model, { k: 'all' });
      let bad = [], over = [];
      for (let ti = 0; ti < book.topics.length; ti++) {
        for (let qi = 0; qi < book.topics[ti].questions.length; qi++) {
          const q = book.topics[ti].questions[qi];
          await R.locator('.band button, .band a').filter({ hasText: /^All Topics$/ }).first().click();
          await R.locator('section.tg').first().waitFor();
          const sec = R.locator('section.tg:has(h2:text-is("' + clean(book.topics[ti].title).replace(/"/g, '\\"') + '"))');
          await sec.locator('.ab').nth(qi).click();
          const t1 = await h1(R);
          if (t1 !== clean(q.qa.title)) bad.push(`${ti}.${qi} QA "${t1}" ≠ "${clean(q.qa.title)}"`);
          if (!(await footerIn(R))) over.push(`${ti}.${qi} QA`);
          if (await R.locator('.tabs .tab').count()) await R.locator('.tabs .tab').nth(1).click();   // the designed Delivery pages have one page, no tabs
          const t2 = await h1(R);
          if (t2 !== clean(q.fe.title)) bad.push(`${ti}.${qi} FE "${t2}" ≠ "${clean(q.fe.title)}"`);
          if (!(await footerIn(R))) over.push(`${ti}.${qi} FE`);
        }
      }
      ok(!bad.length, `all ${nq} questions open from All Topics, Quick Answer and Full Explanation`, bad.slice(0, 4).join(' | '));
      ok(!over.length, `no question page overflows the frame (footer stays inside) in ${nq} questions`, over.slice(0, 6).join(' | '));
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
        if (/^(All Topics|Back To Explore)/.test(label)) break;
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
      ok(clean(await R.locator('.gc p').textContent()).startsWith('1 / 19'), 'View Gallery opens view 1 of 19');
      /* the strip's pictures load lazily: give them up to 8 s before judging */
      await page.waitForFunction(() => { const r = document.getElementById('ddtv-experience').shadowRoot; const l = [...r.querySelectorAll('.gs img')]; return l.length === 19 && l.every((i) => i.complete && i.naturalWidth > 0); }, null, { timeout: 8000 }).catch(() => {});
      const imgs = await R.locator('.gs img').evaluateAll((l) => l.map((i) => i.naturalWidth > 0));
      ok(imgs.length === 19 && imgs.every(Boolean), 'all 19 gallery pictures load');
      await page.keyboard.press('ArrowRight'); await page.waitForTimeout(150);
      ok(clean(await R.locator('.gc p').textContent()).startsWith('2 / 19'), 'ArrowRight moves to view 2');
      await R.locator('.gc .fb').click(); await page.waitForTimeout(150);
      ok(await R.locator('#ov').isVisible(), 'Enlarge opens the enlarged view');
      await page.keyboard.press('Escape'); await page.waitForTimeout(150);
      ok(!(await R.locator('#ov').isVisible()) && clean(await R.locator('.gc p').textContent()).startsWith('2 / 19'), 'Escape returns to the same view');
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
      /* 16 Dec (the owner's Standard View instruction): Classic View is the product page in the Botanic Standard View structure, as on Botanic */
      const page = R.page();
      await R.locator('[data-view="std"]:visible').first().click(); await page.waitForTimeout(600);
      const inStd = await page.evaluate(() => document.documentElement.classList.contains('ddtv-classic') && !!document.getElementById('ddtv-backbox'));
      await page.click('#ddtv-back'); await page.waitForTimeout(600);
      ok(inStd && (await h1(R)) === t, 'Classic View opens the product page, and the Interactive View comes back at the same question');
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
        await R.locator('.sr').nth(3).click(); await page.waitForTimeout(300);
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
      if (model === 'bio-comfort' && !process.env.DD_FAST) {   /* DD_FAST=1 skips this 9-minute table while iterating; the full run keeps it */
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


    /* 8. Welcome (BC08): the first screen, its points, In Depth into the television and back, the dropdowns as the shop's own choices */
    {
      const W = { 'bio-comfort': { title: 'Bio Comfort', pts: ['waist', 'shoulder'], ask: 'shoulder', q: 'What Happens At My Shoulder?', topic: 'Organic Support', link: 'how', lead: 'Dunlop Latex Mattress', body: 'Each capsule flexes to follow your contours. The solid latex base provides steady support across all seven zones.' },
        'bio-comfort-dual-plush': { title: 'Bio Comfort Dual Plush', pts: ['topper', 'mattress'], ask: 'topper', q: 'How Does The Topper Feel?', topic: 'Dual Plush', link: 'both', lead: 'Latex Mattress + Latex Topper', body: 'Dunlop Latex Mattress Our latest capsule design delivers steady support across seven zones and free airflow.' } }[model];
      const { ctx, page, R, errors } = await open(model, null);
      { const h1 = clean(await R.locator('#hm h1').textContent()), nm = clean(await R.locator('#hm .obr').textContent());
        /* Rev 19.7 (owner, 17 Dec): the name is not repeated in the big title; the title is the descriptor */
        ok(h1 === W.lead && nm.indexOf(W.title) === 0, 'the television opens on the Welcome screen: the owner\'s title (mock-up, 17 Dec), not the name again (' + W.title + ')', h1.slice(0, 90) + ' | ' + nm); }
      { const op = clean(await R.locator('#hm .htg').textContent());
        ok(op.indexOf(W.body) === 0 && !/Room for your shoulder|softer first touch/.test(op), 'the Welcome screen shows the owner\'s text under the title (mock-up, 17 Dec)', op.slice(0, 80));
        const box = await R.locator('#hm .htg').boundingBox(), lk = await R.locator('#hm .hlink').boundingBox();
        ok(box && lk && box.y + box.height <= lk.y + 1, 'the opening text ends above the See Inside / Explore link', box && lk && Math.round(box.y + box.height) + ' vs ' + Math.round(lk.y)); }
      ok(await R.locator('#hm .pin').count() === 4 && await R.locator('#hm [data-hp="' + W.pts[0] + '"]').count() === 1 && await R.locator('#hm [data-hp="' + W.pts[1] + '"]').count() === 1, 'two points on the photo and two on the core');
      const imgs = await page.evaluate(() => [...document.getElementById('ddtv-experience').shadowRoot.querySelectorAll('#hm img')].map((i) => i.complete && i.naturalWidth > 0));
      ok(imgs.length >= 4 && imgs.every(Boolean), 'every Welcome picture loads (' + imgs.length + ')');
      await R.locator('[data-hp="' + W.ask + '"]').click(); await page.waitForTimeout(250);
      ok(clean(await R.locator('#hm .card h2').textContent()) === W.q, 'a point answers in place: ' + W.q);
      ok((await R.locator('[data-hp="' + W.ask + '"]').getAttribute('aria-pressed')) === 'true', 'the point shows that it is open');
      await R.locator('[data-ht="1"]').click(); await page.waitForTimeout(250);
      ok(clean(await R.locator('#hm .card h2').textContent()) === 'As You Turn', 'Adaptation shows As You Turn');
      await R.locator('[data-hp="' + W.ask + '"]').click(); await page.waitForTimeout(250);
      await R.locator('.hm1:not(.on)').click(); await page.waitForTimeout(400);
      ok(clean(await R.locator('.tb.on').first().textContent()) === W.topic && /Full Explanation/.test(clean(await R.locator('.tab.on').first().textContent())), 'In Depth opens the same question in the television, Full Explanation (' + W.topic + ')');
      await R.locator('a.ex').click(); await page.waitForTimeout(300);
      ok(await R.locator('#hm h1').count() === 1 && (await R.locator('[data-hp="' + W.ask + '"]').getAttribute('aria-pressed')) === 'true', 'Explore brings the Welcome screen back with the point still open');
      /* the dropdowns are the shop's own choices */
      const shop = (re) => page.evaluate((src) => { const r = new RegExp(src, 'i'); for (const b of document.querySelectorAll('.details-product-option')) { const t = b.querySelector('.details-product-option__title'); if (t && r.test(t.textContent)) { const s = b.querySelector('select'); return s.selectedIndex > 0 ? s.options[s.selectedIndex].textContent : ''; } } return null; }, re);
      await R.locator('[data-open="size"]').click(); await page.waitForTimeout(300);
      ok(await R.locator('.shs .sz .ch').count() >= 20, 'Size opens a large sheet with every size');
      await R.locator('.shs [data-pick="size"][data-v="150x200"]').click(); await page.waitForTimeout(500);
      ok(await R.locator('.shs').count() === 0, 'the size sheet tucks away after the pick and the Welcome screen is visible again');
      ok(/150\s*x\s*200/.test(await shop('^\\s*size')), 'the Size dropdown sets the shop\'s SIZE');
      ok(/150\s*×\s*200/.test(clean(await R.locator('.sel .srow.dn').first().textContent())), 'the row shows the chosen size');
      const roles = model === 'bio-comfort' ? ['depth', 'cover'] : ['cover', 'finish'];
      for (const r of roles) {   /* the cover is chosen on its swatches (owner, 14 Dec); the others on their dropdowns */
        if (await R.locator('[data-open="' + r + '"]').count()) { await R.locator('[data-open="' + r + '"]').click(); await page.waitForTimeout(200); }
        if (r === 'cover') await R.locator('.shs .ccard[data-pick="cover"]').nth(1).click(); else if (r === 'finish') await R.locator('.shs .mc[data-pick="finish"]').nth(1).click(); else await R.locator('.sel .sf[data-pick="' + r + '"]').nth(1).click();
        await page.waitForTimeout(400); }
      ok(await R.locator('.srow.nx').count() === 1 && /firmness/i.test(await R.locator('.srow.nx').textContent()), 'Next points to the one choice still open (Firmness)');
      await R.locator('.sel [data-pick="firmness"]').first().click(); await page.waitForTimeout(400);
      ok(await R.locator('.sel .bag.ok[data-bag="add"]').count() === 1 && await R.locator('.srow.nx').count() === 0, 'with every choice made, Add To Bag turns on beside the product');
      ok(/£[\d,]+\.\d\d/.test(clean(await R.locator('.sel .spr').textContent())), 'the price is the shop\'s own');
      await R.locator('.on1').nth(2).click(); await page.waitForTimeout(300);
      ok(await R.locator('.sr.done').count() === 4, 'the same four choices are kept in the television (All Topics)');
      await R.locator('a.ex').click(); await page.waitForTimeout(300);
      await R.locator('.ov1').nth(1).click(); await page.waitForTimeout(400);
      ok(await page.evaluate(() => document.documentElement.classList.contains('ddtv-classic') && !!document.getElementById('ddtv-backbox')), 'Standard View from the Welcome screen opens the Classic View (the product page, as on Botanic)');
      ok(!errors.length, 'no script errors on the Welcome screen', errors.slice(0, 3).join(' | '));
      await ctx.close();
      for (const vp of [{ width: 1920, height: 1080 }, { width: 1440, height: 900 }, { width: 1180, height: 820 }, { width: 1024, height: 768 }]) {
        const o = await open(model, null, { viewport: vp });
        const fit = await o.page.evaluate(() => { const st = document.getElementById('ddtv-experience').shadowRoot.getElementById('st').getBoundingClientRect(); return { over: document.documentElement.scrollWidth - innerWidth, right: st.right, h: st.height }; });
        ok(fit.over <= 0 && fit.right <= vp.width + 1 && fit.h <= vp.height, `Welcome ${vp.width}×${vp.height}: fits the width and the window height (${Math.round(fit.h)} px)`);
        await o.ctx.close();
      }
    }

    /* 9. choosing: the cards choose, the next step follows by itself, the fabrics show their texture, the depths their thickness */
    {
      const { ctx, page, R, errors } = await open(model, { k: 'step', role: 'size' });
      await R.locator('[data-pick="size"][data-v="150x200"]').click(); await page.waitForTimeout(1200);
      const second = model === 'bio-comfort' ? 'Choose Depth' : 'Choose Firmness Mix';
      ok(clean(await R.locator('.sh1').first().textContent()) === second, 'after the size, the next step opens by itself (' + second + ')');
      if (model === 'bio-comfort') {
        const hs = await page.evaluate(() => [...document.getElementById('ddtv-experience').shadowRoot.querySelectorAll('.dc .dsvg')].map((s) => s.querySelector('path').getBBox().height));
        /* same scale: 23 cm = 350 units before the drawing's 1.109 scale, so the extra 3 cm is about 41 units */
        ok(hs.length === 2 && Math.abs(hs[1] - hs[0] - 3 * 350 / 23 / 1.109) < 3, 'the two depth drawings differ by 3 cm to scale (' + hs.map(Math.round).join(' / ') + ')');
        await R.locator('.dc').nth(1).click(); await page.waitForTimeout(1200);
        ok(clean(await R.locator('.sh1').first().textContent()) === 'Choose Firmness', 'the depth card chooses and Firmness follows');
        await R.locator('.fcard').nth(1).click(); await page.waitForTimeout(150);
        ok((await R.locator('.fcard').nth(1).getAttribute('aria-pressed')) === 'true', 'a firmness card itself chooses (Medium)');
      } else {
        await R.locator('.mc').nth(1).click(); await page.waitForTimeout(150);
        ok((await R.locator('.mc').nth(1).getAttribute('aria-pressed')) === 'true', 'a mix card itself chooses (Safe Mix)');
      }
      await page.waitForTimeout(1100);
      ok(/Choose Cover/.test(clean(await R.locator('.sh1').first().textContent())), 'Cover follows by itself');
      const tex = await page.evaluate(() => [...document.getElementById('ddtv-experience').shadowRoot.querySelectorAll('.ccard .ctx img')].map((i) => i.complete && i.naturalWidth > 0));
      ok(tex.length === 4 && tex.every(Boolean), 'the four fabrics show their texture');
      await R.locator('.ccard').nth(0).click(); await page.waitForTimeout(1200);
      const last = model === 'bio-comfort' ? 'Review' : 'Choose Cover Finish';
      ok(clean(await R.locator('.sh1').first().textContent()) === last, 'and then ' + last);
      if (model !== 'bio-comfort') { await R.locator('.mc').nth(0).click(); await page.waitForTimeout(1200); ok(clean(await R.locator('.sh1').first().textContent()) === 'Review', 'the last choice closes the cycle at the Review'); }
      ok(await R.locator('.bag.ok[data-bag="add"]').count() === 1, 'the Review offers Add To Bag');
      ok(!errors.length, 'no script errors while choosing step by step', errors.slice(0, 3).join(' | '));
      await ctx.close();
    }

    /* 10. natural latex is always on the screen (owner, 14 Dec): whichever screen the customer is on, the words 100% natural latex mattress are there to read */
    {
      const screens = [[null, 'the Welcome screen'], [{ k: 'q', t: 0, q: 0, tab: 'qa' }, 'a Quick Answer'], [{ k: 'q', t: 2, q: 0, tab: 'fe' }, 'a Full Explanation'], [{ k: 'all' }, 'All Topics'],
        [{ k: 'gal', i: 0 }, 'the gallery'], [{ k: 'study', i: 1 }, 'A Closer Look'], [{ k: 'step', role: 'size' }, 'Choose Size'], [{ k: 'step', role: 'cover' }, 'Choose Cover'], [{ k: 'review' }, 'the Review']];
      const miss = [];
      for (const [at, name] of screens) {
        const { ctx, page, R } = await open(model, at);
        const t = await R.locator('#st').innerText();
        if (!/100% (natural|organic) (dunlop )?latex/i.test(t)) miss.push(name);
        await ctx.close();
      }
      ok(!miss.length, 'every screen says 100% natural latex mattress (' + screens.length + ' screens)', miss.join(', '));
      {
        const { ctx, page, R } = await open(model, { k: 'q', t: 2, q: 0, tab: 'qa' }, { std: true });
        ok(/100% (natural|organic) (dunlop )?latex/i.test(await R.locator('#st').innerText()), 'Standard View says 100% natural latex mattress');
        await ctx.close();
      }
      /* the Synchroniser is never named without what it is: every book text that names it also says natural latex and seven zones within the same text (Bio) */
      if (model === 'bio-comfort') {
        const { ctx, page, R } = await open(model, { k: 'q', t: 2, q: 6, tab: 'fe' });
        const t = clean(await R.locator('#ct').innerText());
        ok(/seven zones of 100% natural latex/.test(t)&& /same firmness/.test(t), 'the Synchroniser page says seven zones of 100% natural latex and the same firmness');
        { const { ctx: c3, R: R3 } = await open(model, { k: 'q', t: 4, q: 7, tab: 'fe' });
          const t3 = clean(await R3.locator('#ct').innerText());
          ok(/turn the mattress upside down/i.test(t3) && /unzip/i.test(t3), 'more support: turn the mattress over, no unzipping'); await c3.close(); }
        await ctx.close();
        const { ctx: c2, page: p2, R: R2 } = await open(model, { k: 'study', i: 1 });
        await R2.locator('.stt').first().waitFor();
        await c2.close();
      }
    }

    /* 11. the micro films (owner, 14 Dec): seven zones, natural origin, ventilation — small, muted, in the free part of the left column, never in the way */
    {
      const spots = [[{ k: 'q', t: 7, q: 1, tab: 'qa' }, 'ventilation', 'natural-latex-airflow-ventilation-channels.mp4'], [{ k: 'q', t: 8, q: 6, tab: 'qa' }, 'zones', 'natural-latex-7-zone-spinal-alignment.mp4'],
        [{ k: 'q', t: 3, q: 4, tab: 'qa' }, 'origin', 'natural-latex-milk-to-foam-origin.mp4'], [model === 'bio-comfort' ? { k: 'q', t: 2, q: 6, tab: 'fe' } : { k: 'q', t: 5, q: 0, tab: 'fe' }, 'zones', 'natural-latex-7-zone-spinal-alignment.mp4']];
      for (const [at, film, file] of spots) {
        const { ctx, page, R, errors } = await open(model, at);
        await page.waitForTimeout(1500);
        const r = await page.evaluate(() => {
          const rt = document.getElementById('ddtv-experience').shadowRoot, mv = rt.getElementById('mv'), v = mv.querySelector('video'), b = mv.getBoundingClientRect();
          const lis = [...rt.querySelectorAll('#lt .ql li, #lt .gl li, #lt .xb')], lf = rt.querySelector('#lt .lf');
          const lastBottom = Math.max.apply(null, lis.map((x) => x.getBoundingClientRect().bottom));
          return { shown: !mv.hidden && b.width > 0, src: v && v.getAttribute('data-file'), muted: v && v.muted, playing: v && !v.paused && v.currentTime > 0, below: b.top >= lastBottom - 1, above: b.bottom <= lf.getBoundingClientRect().top + 1, cap: mv.querySelector('p').textContent };
        });
        const where = film + ' @ ' + JSON.stringify(at);
        ok(r.shown && r.src && r.src.endsWith(file), 'the ' + film + ' film shows beside its question (' + where + ')', JSON.stringify(r));
        ok(r.muted && r.playing, 'the ' + film + ' film plays muted by itself', JSON.stringify(r));
        ok(r.below && r.above, 'the ' + film + ' film leaves the question list and the topic footer free', JSON.stringify(r));
        await R.locator('.mvb').click(); await page.waitForTimeout(300);
        ok(await page.evaluate(() => document.getElementById('ddtv-experience').shadowRoot.querySelector('#mv video').paused), 'the pause button stops it');
        ok(!errors.length, 'no script errors with the ' + film + ' film', errors.join(' | '));
        await ctx.close();
      }
      /* nowhere else: another question, the Welcome screen, the steps, Standard View, the gallery */
      const none = [[{ k: 'q', t: 2, q: 0, tab: 'qa' }, 'Capsule Core'], [null, 'Welcome'], [{ k: 'step', role: 'size' }, 'a step'], [{ k: 'review' }, 'the Review'], [{ k: 'gal', i: 0 }, 'the gallery'], [{ k: 'study', i: 0 }, 'A Closer Look']];
      const shown = [];
      for (const [at, name] of none) {
        const { ctx, page, R } = await open(model, at);
        const vis = await page.evaluate(() => { const mv = document.getElementById('ddtv-experience').shadowRoot.getElementById('mv'); const b = mv.getBoundingClientRect(); return !mv.hidden && b.width > 0 && getComputedStyle(mv).display !== 'none'; });
        if (vis) shown.push(name); await ctx.close();
      }
      { const { ctx, page } = await open(model, { k: 'q', t: 7, q: 0, tab: 'fe' }, { std: true });
        if (await page.evaluate(() => { const mv = document.getElementById('ddtv-experience').shadowRoot.getElementById('mv'); return !mv.hidden && mv.getBoundingClientRect().width > 0; })) shown.push('Standard View'); await ctx.close(); }
      ok(!shown.length, 'no film where it is not wanted (' + (none.length + 1) + ' screens)', shown.join(', '));
      /* the file is the shared one, unchanged: the three local copies of the preview are the files of media.divinedunlop.com/videos/ */
    }

    /* 12. channels: every capsule is a channel with a capsule round it, open the full depth of the core (owner, 14 Dec).
       The drawing of the core is the opened one, and its channels reach the bottom edge; the words say the same. */
    {
      const { ctx, page, R, errors } = await open(model, { k: 'q', t: 2, q: 0, tab: 'qa' });
      await R.locator('.fig img').first().waitFor();
      const r = await page.evaluate(async () => {
        const img = document.getElementById('ddtv-experience').shadowRoot.querySelector('.fig img');
        await img.decode();
        const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
        const g = c.getContext('2d'); g.drawImage(img, 0, 0);
        const px = (x, y) => Array.from(g.getImageData(x, y, 1, 1).data);
        const chan = (p) => p[2] - p[0] >= 14 && p[0] < 235;        // channel blue
        // the five channels of the book's core drawing stand at these x (2x pixels); the core's bottom edge is at y 534
        const xs = [256, 408, 560, 710, 862];
        return { src: img.currentSrc, w: img.naturalWidth,
          top: xs.map((x) => chan(px(x, 152))), mid: xs.map((x) => chan(px(x, 380))), low: xs.map((x) => chan(px(x, 520))), edge: xs.map((x) => chan(px(x, 534))),
          base: [330, 484, 636, 788].map((x) => chan(px(x, 470))) };
      });
      ok(/\.png$/.test(r.src), 'the core drawing is the opened one', r.src);
      ok(r.top.every(Boolean) && r.mid.every(Boolean) && r.low.every(Boolean), 'every channel runs the full depth of the core (top, middle, near the bottom)', JSON.stringify(r));
      ok(r.edge.every(Boolean), 'every channel is open at the underside: no outline across it', JSON.stringify(r));
      ok(r.base.every((b) => !b), 'the latex between the channels stays solid', JSON.stringify(r));
      await ctx.close();
      for (const [at, re, what] of [
        [{ k: 'q', t: 2, q: 1, tab: 'qa' }, /central channel.*full depth.*top surface to the underside/i, 'Central Channel'],
        [{ k: 'q', t: 7, q: 0, tab: 'qa' }, /central channels.*full depth.*top surface to the underside/i, 'Ventilation']
      ]) {
        const o = await open(model, at);
        const t = await o.page.evaluate(() => document.getElementById('ddtv-experience').shadowRoot.querySelector('.lead').textContent);
        ok(re.test(t), what + ': the words say the channel runs through the whole core', t);
        await o.ctx.close();
      }
    }

    /* 13. owner's corrections of 14 Dec: the first look says natural latex, Europe, direct, custom; the way into the television; no dead ends;
       certificates and delivery as Botanic states them; the Synchroniser only in Bio Comfort */
    {
      const { ctx, page, R, errors } = await open(model, { k: 'home' });
      const hm = clean(await R.locator('#hm').innerText());
      ok(/100% (Natural|Organic) Latex/.test(clean(await R.locator('.nat').innerText())) && /No springs/i.test(clean(await R.locator('.nat').innerText())), 'Welcome: 100% Organic Latex, no springs, in the first look (owner mock-up, 17 Dec)');
      ok(/(One solid latex core\. No springs or hybrid layers\.|Pure Dunlop latex in both cores\. No springs\.)/.test(hm) && /EU – UK manufacturing process/.test(hm), 'Welcome: the owner\'s latex line (one solid core / both cores, no springs) and EU – UK manufacturing process');
      ok(/directly from the manufacturer/i.test(hm) && /custom made to order/i.test(hm), 'Welcome: bought direct from the manufacturer, custom made to order');
      ok(await R.locator('.hgo').count() === 1 && /^\s*Explore Deeper/.test(await R.locator('.hgo').innerText()) && !/Experience TV/.test(await R.locator('.hgo').innerText()), 'Welcome: the button reads Explore Deeper (no internal term)');
      await R.locator('[data-open="cover"]').click(); await page.waitForTimeout(200);
      ok(await R.locator('.shs .ccard[data-pick="cover"] img').count() === 4, 'Welcome: the cover choice opens its own sheet with the four fabrics as pictures');
      ok((await R.locator('.shs .ccard .fn').allTextContents()).join('|').includes('Cashmere'), 'Welcome: every fabric on the sheet carries its name');
      await R.locator('.shs [data-sheet="close"]').click(); await page.waitForTimeout(200);
      const tabs = await R.locator('.htab').allInnerTexts();
      ok(!tabs.some((t) => /Synchroniser/.test(t)) && tabs.length === 3, 'Welcome: no Synchroniser tab, three tabs');
      if (model === 'bio-comfort') { await R.locator('[data-ht="1"]').click(); await page.waitForTimeout(150); ok(/Synchroniser/.test(clean(await R.locator('.low .card').innerText())), 'Welcome: the Adaptation tab presents the Synchroniser'); }
      else ok(!hm.match(/Synchroniser/i), 'Welcome: Dual Plush does not mention a Synchroniser');
      ok(await R.locator('.xtr').count() === 1, 'Welcome: one capsule is tinted in place (head and foundation), nothing lifted or outlined');
      await R.locator('.hgo').click(); await page.waitForTimeout(300);
      ok(await R.locator('#ct h1').count() === 1 && await R.locator('.band').isVisible(), 'the button opens the television on its first question');
      if (model === 'bio-comfort-dual-plush') {
        const all = JSON.stringify(await page.evaluate(() => document.getElementById('ddtv-experience').shadowRoot.querySelector('#bc').innerText));
        const o5 = await open(model, { k: 'q', t: 5, q: 0, tab: 'fe' });
        ok(/does not have a Synchroniser/i.test(await o5.R.locator('#ct').innerText()), 'Dual Plush says it has no Synchroniser: the topper does that at a higher level'); await o5.ctx.close();
      }
      ok(!errors.length, 'no script errors on the new Welcome', errors.slice(0, 3).join(' | '));
      await ctx.close();
      /* no dead ends: the gallery, every enlarged view and the studies all carry a close button that leads back to where the customer came from */
      for (const at of [{ k: 'gal', i: -1 }, { k: 'gal', i: 13 }, { k: 'big', i: 13 }, { k: 'study', i: 2 }]) {
        const o = await open(model, at);
        ok(await o.R.locator('[data-back]').count() >= 1, 'a way out stays on every deep screen: ' + JSON.stringify(at));
        if (at.k === 'big') {
          await o.page.waitForFunction(() => document.getElementById('ddtv-experience').shadowRoot.querySelector('.bgl.on'), null, { timeout: 8000 }).catch(() => {});
          ok(await o.R.locator('.bgl.on').count() === 1 && await o.R.locator('.bgc').count() === 1 && /Read About This Image/.test(await o.R.locator('#ov').innerText()), 'the enlarged view shows its picture, what it shows and the way to the topic');
        }
        await o.ctx.close();
      }
      { /* the close button leaves the enlarged view and the gallery together, back to the question the customer came from */
        const o = await open(model, { k: 'q', t: 2, q: 0, tab: 'qa' });
        const t0 = await h1(o.R);
        await o.R.locator('.vg').first().click(); await o.page.waitForTimeout(250);
        await o.R.locator('.gm').click(); await o.page.waitForTimeout(250);
        ok(await o.R.locator('#ov').isVisible(), 'the enlarged view opens from the gallery');
        await o.R.locator('#ov [data-back]').click(); await o.page.waitForTimeout(300);
        ok((await h1(o.R)) === t0 && !(await o.R.locator('#ov').isVisible()), 'the close button returns to the question the customer came from: ' + t0);
        await o.ctx.close();
      }
      /* certificates and delivery, as Botanic states them */
      const qs = { cert: await open(model, { k: 'q', t: 10, q: 1, tab: 'fe' }), del: await open(model, { k: 'q', t: 11, q: 0, tab: 'qa' }), del2: await open(model, { k: 'q', t: 11, q: 2, tab: 'qa' }), del1: await open(model, { k: 'q', t: 11, q: 1, tab: 'qa' }) };
      const ct = clean(await qs.cert.R.locator('#ct').innerText());
      ok(/OEKO-TEX/.test(ct) && /ECO-Institut/.test(ct) && /Hohenstein/.test(ct) && /Eurogarant/.test(ct) && /Siemens/.test(ct) && /ISO 9001/.test(ct), 'Quality: the certificates are Botanic\'s (OEKO-TEX, ECO-Institut, Hohenstein, Siemens, ISO, Eurogarant)');
      const qt = clean(await qs.cert.R.locator('.lh, #lt').first().innerText());
      ok(!/Standards/.test(qt), 'Quality has no "Standards" entry', qt);
      const dt = clean(await qs.del.R.locator('#ct').innerText()), d2 = clean(await qs.del2.R.locator('#ct').innerText());
      const d1 = clean(await qs.del1.R.locator('#ct').innerText());
      ok(/20 Days Delivery from your confirmed order/i.test(d2) && /20 days/i.test(dt) && /custom made/i.test(dt) && /Delivery (is )?included/i.test(d2) && /directly from the manufacturer|from the manufacturer/i.test(d1), 'Delivery says the same as Botanic: custom made to order, 20 days, delivery included, direct from the manufacturer');
      const ind = await open(model, { k: 'q', t: 10, q: 6, tab: 'fe' }); const it = clean(await ind.R.locator('#ct').innerText());
      ok(/Indonesia/.test(it) && /only three/i.test(it) && /Germany/.test(it), 'Made Only In Europe: Indonesia for the latex milk, Germany for the foam');
      for (const o of [...Object.values(qs), ind]) await o.ctx.close();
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

  /* 8. the price policy (the Botanic rules): labels, the shop's earlier price, "NN% off included", each choice's price after the offer, the review lines */
  for (const model of MODELS) {
    console.log('\n' + model + ' · price policy');
    const dual = model === 'bio-comfort-dual-plush';
    const steps = dual ? ['firmness', 'cover', 'finish'] : ['depth', 'firmness', 'cover'], order = ['size'].concat(steps);
    const pn = (t) => +String(t).replace(/[^\d.]/g, '');
    for (const promo of [0, 15, 20]) {
      const { ctx, page, R, errors } = await open(model, { k: 'step', role: 'size' }, { promo });
      const pr = async () => clean(await R.locator('.pr').first().textContent());
      ok(/Choose a size to see the price/.test(await pr()), `promo ${promo}%: no price before a size is chosen`);
      await R.locator('[data-pick="size"][data-v="80x200"]').click(); await page.waitForTimeout(500);
      let t = await pr();
      ok(/Starting price/i.test(t), `promo ${promo}%: the first price is labelled Starting price`, t);
      const hasOld = await R.locator('.pr s').count();
      if (promo) {
        const cur = pn(await R.locator('.pr .p0').first().evaluate((e) => e.firstChild.textContent)), old = pn(await R.locator('.pr s').first().textContent());
        ok(hasOld === 1 && Math.abs(cur - old * (100 - promo) / 100) < 0.02, `promo ${promo}%: earlier price struck through, today's price ${cur} is ${promo}% below ${old}`);
        ok(new RegExp(promo + '% off included').test(t), `promo ${promo}%: says "${promo}% off included"`, t);
      } else ok(hasOld === 0 && !/off included/.test(t), 'no offer: no struck price and no "off included"', t);
      /* the choices' prices on their cards: the shop's own list modifier, after the offer (Bio: 26 cm +230; Dual: Cashmere +77) */
      const cardRole = dual ? 'cover' : 'depth';
      await R.locator('.sr').nth(order.indexOf(cardRole)).click(); await page.waitForTimeout(300);
      const f = promo ? (100 - promo) / 100 : 1, want = '+ £' + ((dual ? 77 : 230) * f).toFixed(2);
      const cards = (await R.locator('.pd').allTextContents()).map(clean), priced = cards.filter((x) => /^\+/.test(x)), incl = cards.filter((x) => /^Included/.test(x));
      ok(priced.length === 1 && priced[0].indexOf(want) === 0 && (promo ? new RegExp(promo + '% off included').test(priced[0]) : /list price/.test(priced[0])), `promo ${promo}%: the ${dual ? 'Cashmere' : '26 cm'} card says ${want}`, cards.join(' | '));
      ok(incl.length >= 1, 'the no-charge choices say Included', cards.join(' | '));
      /* every choice made: Your price, and the review keeps the shop's lines */
      for (const role of steps) { await R.locator('.sr').nth(order.indexOf(role)).click(); await R.locator(`[data-pick="${role}"]`).first().click(); await page.waitForTimeout(300); }
      t = await pr();
      ok(/Your price/i.test(t) && !/Starting price|Price so far/.test(t), `promo ${promo}%: with every choice made the price is labelled Your price`, t);
      await R.locator('.rs').first().click(); await page.waitForTimeout(400);
      const sum = clean(await R.locator('#sum').count() ? await R.locator('#sum').textContent() : '');
      if (promo) ok(/Before discount/.test(sum) && new RegExp(promo + '% off, applied by the shop').test(sum) && /Total/.test(sum), `promo ${promo}%: the review shows Before discount, the offer and the Total`, sum);
      else ok(/Total/.test(sum) && !/Before discount/.test(sum), 'no offer: the review shows only the Total', sum);
      ok(/final price from the shop/i.test(clean(await R.locator('#ct').textContent())), 'the review says the bag and checkout show the final price');
      ok(await footerIn(R), `promo ${promo}%: the review page keeps its footer inside the frame`);
      ok(!errors.length, 'no script errors in the price policy run', errors.slice(0, 3).join(' | '));
      await ctx.close();
    }
  }

  /* 9. the shop's own picture gallery is not left under the television (as in Botanic: kept in the page, out of sight) */
  for (const model of MODELS) {
    const { ctx, page, errors } = await open(model, null);
    await page.evaluate(() => { const g = document.createElement('div'); g.className = 'product-details__gallery'; g.innerHTML = '<img alt="" width="400" height="300" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==">'; g.style.minHeight = '300px'; document.body.appendChild(g); });
    const box = await page.evaluate(() => { const r = document.querySelector('.product-details__gallery').getBoundingClientRect(); return { w: r.width, h: r.height, on: document.documentElement.classList.contains('ddtv-on') }; });
    ok(box.on && box.w <= 2 && box.h <= 2, `${model}: the shop's own gallery is out of sight while the television is on (${Math.round(box.w)}x${Math.round(box.h)})`);
    await ctx.close();
  }

  await browser.close(); srv.close();
  fs.rmSync(OUT, { recursive: true, force: true });
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
