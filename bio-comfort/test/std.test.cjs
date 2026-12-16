/* Bio Comfort family: the Classic View (Standard View) in the offline preview, 16 Dec 2026.
   node bio-comfort/test/std.test.cjs [shots-dir] [model ...]
   The simulated product page (preview/) carries the GENERATED description (standard/dist) and the REAL bundle (dist/). Checks, on
   desktop, iPad portrait, iPad landscape and phone: the Classic View button opens the Botanic-structured page; the host fills the
   pickers (and, on Bio Comfort, the calculator) from the Bio options; a picker sets the shop's own dropdown and the shop's price follows;
   the choice survives a switch to the Interactive View and back; every link of the topic bar lands on its section; no horizontal
   overflow; no page error. Nothing here touches the live shop. */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), REPO = path.join(ROOT, '..');
const SHOTS = process.argv[2] && !/^bio-/.test(process.argv[2]) ? path.resolve(process.argv[2]) : null;
const MODELS = process.argv.slice(SHOTS ? 3 : 2).length ? process.argv.slice(SHOTS ? 3 : 2) : ['bio-comfort', 'bio-comfort-dual-plush'];
/* CORS errors of the films are filtered: the offline origin 127.0.0.1 is not one the media host answers for; the shop's own origin is */
const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'bio-std-'));
const VIEWS = { desktop: { width: 1440, height: 1000 }, 'ipad-portrait': { width: 820, height: 1180 }, 'ipad-landscape': { width: 1180, height: 820 }, phone: { width: 390, height: 844 } };
let failed = 0, passed = 0;
function ok(c, what, extra) { if (c) { passed++; console.log('  ok  ' + what); } else { failed++; console.log('  FAIL ' + what + (extra ? ' :: ' + extra : '')); } }
function serve(dir) {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.mp4': 'video/mp4', '.json': 'application/json' };
  const srv = http.createServer((req, res) => { const p = path.join(dir, decodeURIComponent(req.url.split('?')[0]));
    if (!p.startsWith(dir) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res); });
  return new Promise((r) => srv.listen(0, '127.0.0.1', () => r(srv)));
}
(async () => {
  for (const m of MODELS) execFileSync('node', [path.join(ROOT, 'preview', 'build-preview.mjs'), OUT, m], { cwd: REPO, stdio: 'ignore', env: Object.assign({}, process.env, { STD_DESC_DIR: path.join(ROOT, 'standard', 'dist') }) });
  const srv = await serve(OUT), base = 'http://127.0.0.1:' + srv.address().port, browser = await chromium.launch();
  for (const model of MODELS) {
    const P = model === 'bio-comfort' ? 'bp' : 'bdp', dual = P === 'bdp';
    for (const [vn, vp] of Object.entries(VIEWS)) {
      console.log(`\n${model} · ${vn}`);
      const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1 }), page = await ctx.newPage(), errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (c) => { if (c.type() === 'error' && !/favicon|font|ERR_|net::|Failed to load resource|blocked by CORS policy/i.test(c.text())) errors.push(c.text()); });
      await page.goto(base + '/' + model + '/index.html');
      const R = page.locator('#ddtv-experience');
      if (vn === 'phone') {   // no phone layer for the Bio models (none before either): the loader loads nothing and the page shows the Standard View as plain HTML
        await page.waitForTimeout(2500);
        const ph = await page.evaluate((P) => ({ tv: !!document.getElementById('ddtv-experience'), top: document.getElementById(P + '-top').getBoundingClientRect().height, ovf: document.documentElement.scrollWidth - innerWidth,
          fallback: document.querySelectorAll('#' + P + '-top [data-dd-pick] .pk-hint, #' + P + '-top [data-dd-pick] .dd-c').length, cmp: getComputedStyle(document.querySelector('#' + P + '-bar .' + P + '-cmp')).display }), P);
        ok(!ph.tv && ph.top > 3000, 'phone: the Standard View is the page (no television on a phone, as before)');
        ok(ph.fallback > 0, 'phone: the selection sections show their plain fallback (the shop\'s own dropdowns choose)');
        ok(ph.cmp === 'none', 'phone: no Interactive View link where there is no television');
        ok(ph.ovf <= 1, 'phone: no horizontal overflow', String(ph.ovf));
        await page.evaluate((P) => { const a = document.querySelector(`#${P}-bar a[href="#${P}-delivery"]`); a.click(); }, P); await page.waitForTimeout(800);
        ok(await page.evaluate((P) => { const r = document.getElementById(P + '-delivery').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }, P), 'phone: a topic link scrolls to its section');
        if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: path.join(SHOTS, `${model}-phone-top.png`) }); }
        ok(errors.length === 0, 'no page errors', errors.slice(0, 3).join(' | '));
        await ctx.close(); continue;
      }
      await R.locator('#ct:visible, #hm:visible').first().waitFor({ timeout: 15000 }); await page.waitForTimeout(500);
      ok(await page.evaluate(() => document.documentElement.classList.contains('ddtv-on')), 'the first screen is the Interactive View (unchanged)');
      await R.locator('[data-view="std"]:visible').first().click(); await page.waitForTimeout(900);
      const st = await page.evaluate((P) => ({ classic: document.documentElement.classList.contains('ddtv-classic'), back: !!document.getElementById('ddtv-backbox'), top: !!document.getElementById(P + '-top'),
        visible: (() => { const t = document.getElementById(P + '-top'); return !!t && t.getBoundingClientRect().height > 1000; })(),
        picks: [...document.querySelectorAll('#' + P + '-top [data-dd-pick]')].map((e) => e.getAttribute('data-dd-pick') + ':' + e.querySelectorAll('.pk-c,.pk-fam').length),
        calc: !!document.querySelector('#' + P + '-top [data-dd-calc] #scw'), live: document.getElementById(P + '-top').classList.contains('dd-live'),
        backBg: (() => { const b = document.querySelector('#ddtv-backbox a, #ddtv-backbox button'); return b ? getComputedStyle(b).backgroundColor : ''; })(),
        gal: [...document.querySelectorAll('#' + P + '-top .dd-gal img')].map((i) => (i.getAttribute('src') || '').split('/').pop()) }), P);
      ok(st.backBg === 'rgb(0, 101, 145)', 'the back box button is in the Bio blue, not Botanic olive', st.backBg);
      { const hd = await page.evaluate((P) => { const c = document.querySelector('#' + P + '-top .dd-hd__t'); return c ? { bg: getComputedStyle(c).backgroundColor, text: c.innerText.replace(/\s+/g, ' '), eyebrow: (c.querySelector('.dd-eyebrow') || {}).innerText || '', title: (c.querySelector('.dd-title') || {}).innerText || '', kids: [...c.children].map((e) => e.className || e.tagName) } : null; }, P);
        ok(hd && hd.bg === 'rgb(21, 73, 99)', 'the title card is the Bio teal #154963 (owner, 16 Dec)', hd && hd.bg);
        ok(hd && (dual ? /^100% Organic Dunlop Latex Mattress \+ Topper/i : /^100% Organic Dunlop Latex Mattress/i).test(hd.eyebrow) && /Organic Latex|Dual Plush Latex/.test(hd.title) && !/Natural/.test(hd.eyebrow + hd.title), 'the eyebrow and title say Organic, not Natural', hd && (hd.eyebrow + ' | ' + hd.title));
        ok(hd && (dual ? /^Latest-generation Dunlop Organic Latex mattress with an innovative core design/ : /^Latest-generation, innovative-design latex mattress with a solid organic latex core/).test(hd.text.replace(/^.*?(Latest-generation)/, '$1')) && !/Each person chooses|Dual Plush is for you|Dual Plush may be/.test(hd.text), 'the card holds the opening text only (no rule or specifications)');
        ok(hd && hd.kids.every((k) => /dd-eyebrow|dd-title|dd-intro/.test(k)), 'nothing else sits in the title card', hd && hd.kids.join(' ')); }
      { const cy = await page.evaluate((P) => { const t = document.querySelector('#' + P + '-top .dd-title__b, #' + P + '-top .dd-title .dd-bo'); const cm = document.querySelector('#' + P + '-top .dd-title__cm, #' + P + '-top .dd-title .dd-cm');
          const bad = []; for (const e of document.querySelectorAll('#' + P + '-top *')) { const m = getComputedStyle(e).color.match(/\d+/g); if (!m) continue; const r = +m[0] / 255, g = +m[1] / 255, b = +m[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; if (mx === mn) continue; const d = mx - mn, sat = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); let h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h >= 212 && h <= 300 && sat > .4 && l < .55) bad.push(e.className + ' ' + getComputedStyle(e).color); }
          return { t: t ? getComputedStyle(t).color : '', cm: cm ? getComputedStyle(cm).color : '', bad: bad.slice(0, 4) }; }, P);
        ok(cy.t === 'rgb(0, 255, 253)' && cy.cm === 'rgb(0, 255, 253)', 'the title and its subtitle are the cyan lettering on the teal card (owner, 16 Dec)', cy.t + ' / ' + cy.cm);
        ok(!cy.bad.length, 'no royal / violet-blue text colour is left in the description (owner, 16 Dec)', cy.bad.join(' | ')); }
      { const BLANK = require(path.join(__dirname, '..', 'standard', 'data', 'media-blank.json')); const blank = st.gal.filter((n) => BLANK[n]);
        ok(st.gal.length > 10 && !blank.length, 'no gallery picture is a blank (transparent) layer (' + st.gal.length + ' pictures)', blank.join(' ')); }
      ok(st.classic && st.back, 'Classic View opens the product page (html.ddtv-classic, back box with the Interactive View button)');
      ok(st.top && st.visible && st.live, 'the Botanic-structured description is shown and the host\'s live layer is on');
      ok(st.picks.every((x) => +x.split(':')[1] > 0) && st.picks.length === (dual ? 4 : 4), 'every picker is filled from the Bio options', st.picks.join(' '));
      if (!dual) ok(st.calc, 'the firmness calculator is built (Bio Comfort)');
      if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await page.locator('#' + P + '-top').screenshot({ path: path.join(SHOTS, `${model}-${vn}-top.png`), clip: undefined }).catch(() => {}); }
      // size: a family, then a size: the shop's SIZE dropdown follows
      await page.click(`a[data-dd-jump="${P}-size"]`); await page.waitForTimeout(1500);   // Dual Plush: Size is a closed section, as on Botanic Dual Plush
      const fam = page.locator(`#${P}-top [data-dd-pick="size"] .pk-fam`).nth(2); await fam.click(); await page.waitForTimeout(300);
      const sz = page.locator(`#${P}-top [data-dd-pick="size"] .pk-sz`).first(); const k = await sz.getAttribute('data-k'); await sz.click(); await page.waitForTimeout(700);
      const native = await page.evaluate(() => { const s = document.querySelectorAll('.details-product-option select')[0]; return s.options[s.selectedIndex].text; });
      ok(native.replace(/[×x]/g, 'x').replace(/\s/g, '').includes(k.replace('x', 'x')) || native.includes(k.split('x')[0]), `a size picker sets the shop's SIZE dropdown (${k} -> ${native.trim()})`);
      ok(await page.locator(`#${P}-top [data-dd-pick="size"] .pk-sz[aria-pressed="true"]`).count() === 1, 'the chosen size is marked Selected');
      const price1 = await page.locator('.details-product-price__value').textContent();
      ok(/£[1-9]/.test(price1), 'the shop\'s price shows the size (Ecwid stays the price)', price1);
      if (!dual) {   // the calculator: weight + height give "For you"
        await page.fill('#scw', '70').catch(() => {}); await page.evaluate(() => { const w = document.getElementById('scw'); w.value = 70; w.dispatchEvent(new Event('input', { bubbles: true })); const h = document.getElementById('sch'); h.value = 175; h.dispatchEvent(new Event('input', { bubbles: true })); });
        await page.waitForTimeout(300);
        ok(await page.locator(`#${P}-firmness .pk-fm.pk-rec .pk-for`).count() === 1, 'the calculator marks one firmness card "For you" (70 kg, 175 cm)', await page.locator('#scg').textContent());
      }
      const fm = page.locator(`#${P}-top [data-dd-pick="firmness"] button.pk-c`).first(); await fm.scrollIntoViewIfNeeded(); await fm.click(); await page.waitForTimeout(700);
      ok(await page.evaluate(() => { const s = [...document.querySelectorAll('.details-product-option')].find((o) => /firm/i.test(o.textContent)).querySelector('select'); return s.selectedIndex > 0; }), 'a firmness picker sets the shop\'s FIRMNESS dropdown');
      if (!dual) { await page.click(`a[data-dd-jump="${P}-height"]`); await page.waitForTimeout(500); const dp = page.locator(`#${P}-top [data-dd-pick="depth"] .pk-c`).last(); await dp.click(); await page.waitForTimeout(700);
        ok(await page.evaluate(() => { const s = [...document.querySelectorAll('.details-product-option')].find((o) => /depth/i.test(o.textContent)).querySelector('select'); return s.selectedIndex > 0; }), 'a depth picker sets the shop\'s DEPTH dropdown'); }
      await page.click(`a[data-dd-jump="${P}-covers"]`); await page.waitForTimeout(500);
      const cv = page.locator(`#${P}-top [data-dd-pick="cover"] .pk-c`).nth(1); await cv.click(); await page.waitForTimeout(700);
      ok(await page.evaluate(() => { const s = [...document.querySelectorAll('.details-product-option')].find((o) => /cover/i.test(o.querySelector('.details-product-option__title').textContent) && !/finish/i.test(o.textContent.slice(0, 40))).querySelector('select'); return s.selectedIndex === 2; }), 'a cover picker sets the shop\'s COVERS dropdown');
      if (dual) { const fn = page.locator(`#${P}-top [data-dd-pick="finish"] .pk-c`).first(); await fn.scrollIntoViewIfNeeded(); await fn.click(); await page.waitForTimeout(700);
        ok(await page.evaluate(() => { const s = [...document.querySelectorAll('.details-product-option')].find((o) => /finish/i.test(o.textContent)).querySelector('select'); return s.selectedIndex === 1; }), 'a cover-finish picker sets the shop\'s Cover Finish dropdown'); }
      await page.waitForTimeout(2500);   // the host's guided step (flash, then move to the next choice or the order card) finishes first, as a visitor would see it
      const before = await page.evaluate(() => [...document.querySelectorAll('.details-product-option select')].map((s) => s.selectedIndex).join(','));
      // the topic bar: every link lands on its section
      const links = await page.$$eval(`#${P}-bar a[data-dd-jump]`, (a) => a.map((x) => x.getAttribute('data-dd-jump')));
      let land = 0, miss = [];
      for (const id of links) { await page.evaluate((id) => { const a = document.querySelector(`a[data-dd-jump="${id}"]`); a.click(); }, id);
        let r = false; for (let t = 0; t < 8 && !r; t++) { await page.waitForTimeout(500); r = await page.evaluate((id) => { const e = document.getElementById(id); const b = e.getBoundingClientRect(); return b.top < innerHeight && b.bottom > 0 && (e.tagName !== 'DETAILS' || e.open); }, id); } if (r) land++; else miss.push(id); }
      ok(land === links.length, `all ${links.length} links of the topic bar land on their open section`, miss.join(','));
      const ovf = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      ok(ovf <= 1, 'no horizontal overflow', String(ovf));
      if (SHOTS) { await page.evaluate((P) => document.getElementById(P + '-firmness').scrollIntoView(), P); await page.waitForTimeout(400); await page.screenshot({ path: path.join(SHOTS, `${model}-${vn}-firmness.png`) }); }
      // to the Interactive View and back: the choice stays
      await page.click(`#${P}-bar .${P}-cmp`); await page.waitForTimeout(900);
      ok(await page.evaluate(() => document.documentElement.classList.contains('ddtv-on')), 'Interactive View opens from the topic bar');
      ok(await page.evaluate(() => [...document.querySelectorAll('.details-product-option select')].map((s) => s.selectedIndex).join(',')) === before, 'the shop\'s selection is kept when switching views');
      await R.locator('[data-view="std"]:visible').first().click(); await page.waitForTimeout(900);
      ok(await page.locator(`#${P}-top [data-dd-pick="size"] .pk-sz[aria-pressed="true"]`).count() === 1, 'back in the Classic View, the size is still shown as Selected');
      ok(errors.length === 0, 'no page errors', errors.slice(0, 3).join(' | '));
      await ctx.close();
    }
  }
  await browser.close(); srv.close();
  console.log(`\n${passed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
