/* Revision 19, read-only check on the LIVE product pages, and the first-load comparison with Revision 18.
   node v3/test/v3-live.cjs <out-dir> [runs]
   The page loads its own pointer and the site loader v2.6, exactly as a customer gets it. In the "r19" runs the television file the
   pointer names (Revision 18) is answered with the Revision 19 file from v3/dist, and its new pictures (v3-*.webp, not uploaded yet)
   from v3/dist too; everything else (Ecwid, options, prices, films) comes from the live shop. In the "r18" runs the same file is answered
   with the published Revision 18 file from this machine (the same bytes as on media.divinedunlop.com), so both are served the same way.
   Nothing is uploaded, nothing is written to the shop, Add to Bag and checkout are never pressed.
   Measured the same way for both: time until the television is on the screen, time until every picture of its first screen has
   loaded, and the requests and bytes from media.divinedunlop.com in the first 12 s (scripts, pictures, films). */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [OUT, RUNS] = process.argv.slice(2);
const DIST = path.join(__dirname, '..', 'dist');
const MAN = JSON.parse(fs.readFileSync(path.join(DIST, 'manifest.json'), 'utf8'));
const PAGES = { 'botanic-dual-plush': 'https://divinedunlop.com/products/botanic-dual-plush-100-organic-latex-mattress-organic-latex-topper',
  botanic: 'https://divinedunlop.com/products/botanic-original-100-organic-latex-mattress-dunlop' };
const REV18 = path.join(__dirname, '..', '..', 'experience', 'dist', 'tv2');   /* the published Revision 18 files, as they are on media.divinedunlop.com */
const zlib = require('zlib');
const R18 = { 'botanic-dual-plush': 'botanic-dual-plush-tv-f3c9dc7b2d171318b5aa.js', botanic: 'botanic-tv-98b1fc000afb7b52177f.js' };
const results = [], loads = [];
function ok(name, cond, note) { results.push({ name, ok: !!cond, note: note || '' }); console.log((cond ? '  ok   ' : '  FAIL ') + name + (note ? ' (' + note + ')' : '')); }
const tvFile = (model) => { const m = MAN.models ? MAN.models[model] : MAN[model]; return (m && (m.file || m.tv)) || fs.readdirSync(DIST).find((f) => f.startsWith(model + '-tv-r19-')); };

async function run(b, model, mode, vp, deep) {
  const ctx = await b.newContext({ viewport: { width: vp[0], height: vp[1] } });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  const media = [];
  p.on('requestfinished', async (rq) => {
    const u = rq.url(); if (!/media\.divinedunlop\.com/.test(u)) return;
    let n = 0; try { n = (await rq.sizes()).responseBodySize; } catch (e) { /* aborted */ }
    media.push({ u: u.split('/').pop().split('?')[0], n, t: Date.now() });
  });
  /* both runs get their television file the same way (from this machine), so the times compare the two televisions, not the network */
  const file = mode === 'r19' ? path.join(DIST, tvFile(model)) : path.join(REV18, R18[model]);
  await p.route(new RegExp('media\\.divinedunlop\\.com/ddtv/' + R18[model].replace('.', '\\.')), (r) => r.fulfill({ status: 200, contentType: 'application/javascript', headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(file) }));
  if (mode === 'r19') {
    await p.route(/media\.divinedunlop\.com\/ddtv\/v3-[pf]-[0-9a-f]{16}[a-z0-9-]*\.webp/, (r) => { const f = path.join(DIST, r.request().url().split('/').pop()); return fs.existsSync(f) ? r.fulfill({ status: 200, contentType: 'image/webp', headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(f) }) : r.continue(); });
  }
  const t0 = Date.now();
  await p.goto(PAGES[model], { waitUntil: 'domcontentloaded', timeout: 90000 });
  const sel = mode === 'r19' ? '.v3' : '.tv';
  let mounted = null, pics = null;
  for (let i = 0; i < 120 && mounted == null; i++) { if (await p.evaluate((s) => { const h = document.getElementById('ddtv-experience'); return !!(h && h.shadowRoot && h.shadowRoot.querySelector(s)); }, sel)) mounted = Date.now() - t0; else await p.waitForTimeout(250); }
  for (let i = 0; i < 120 && mounted != null && pics == null; i++) {
    const done = await p.evaluate(() => { const r = document.getElementById('ddtv-experience').shadowRoot; const st = r.querySelector('#st') || r.querySelector('.tv'); const sb = st.getBoundingClientRect();
      const im = [...r.querySelectorAll('img')].filter((i) => { const q = i.getBoundingClientRect(); return q.width && q.bottom > sb.top && q.top < sb.bottom; }); return im.length && im.every((i) => i.complete && i.naturalWidth); });
    if (done) pics = Date.now() - t0; else await p.waitForTimeout(250);
  }
  const tEnd = t0 + 12000; if (Date.now() < tEnd) await p.waitForTimeout(tEnd - Date.now());
  const first = media.filter((x) => x.t <= tEnd), sum = (re) => first.filter((x) => re.test(x.u)).reduce((a, x) => a + x.n, 0);
  const L = { model, mode, mounted, pictures: pics, requests: first.length, js: sum(/\.js$/), pictureBytes: sum(/\.(webp|png|jpe?g)$/), filmBytes: sum(/\.mp4$/), files: first.map((x) => x.u) };
  loads.push(L);
  console.log('  ' + model + ' ' + mode + ': on screen ' + mounted + ' ms, first-screen pictures ' + pics + ' ms, ' + L.requests + ' requests, js ' + (L.js / 1024).toFixed(0) + ' KB, pictures ' + (L.pictureBytes / 1024).toFixed(0) + ' KB, films ' + (L.filmBytes / 1024).toFixed(0) + ' KB');
  if (deep) await checks(p, model, L, errs);
  await ctx.close();
}

async function checks(p, model, L, errs) {
  const tag = model + ' live';
  for (const t of ['Decline', 'Accept']) { try { await p.click('text=' + t, { timeout: 1500 }); break; } catch (e) { /* no banner */ } }
  await p.evaluate(() => document.getElementById('ddtv-experience').scrollIntoView({ block: 'start' }));
  const shot = (n) => p.locator('#ddtv-experience').screenshot({ path: path.join(OUT, model + '-live-' + n + '.png') });
  ok(tag + ' R1 Revision 19 is on the live page (Overview first, no start-up animation)', await p.evaluate(() => { const r = document.getElementById('ddtv-experience').shadowRoot; return !!r.querySelector('.ovm') && !r.querySelector('#ign:not([hidden])'); }));
  ok(tag + ' R2 no old start-up animation file, no Classic View module loaded at the start', !L.files.some((f) => /-std-|ignit/i.test(f)), L.files.join(' '));
  await shot('1-overview');
  /* the shop's own options */
  const opt = await p.evaluate(() => [...document.querySelectorAll('.details-product-option')].map((o) => { const s = o.querySelector('select'); return { n: (o.querySelector('.details-product-option__title') || o).textContent.trim().slice(0, 30), c: s ? s.options.length : 0, mods: s ? [...s.options].filter((x) => /\(\s*\+\s*£/.test(x.text)).length : 0 }; }));
  console.log('  shop options: ' + JSON.stringify(opt));
  ok(tag + ' R3 the shop\'s option texts carry their price steps (+£)', opt.some((o) => o.mods > 0), JSON.stringify(opt.map((o) => o.mods)));
  await p.evaluate(() => window.__ddtvApp.go({ k: 'step', role: 'size' })); await p.waitForTimeout(800);
  const nSizes = await p.evaluate(() => document.getElementById('ddtv-experience').shadowRoot.querySelectorAll('[data-pick=size]').length);
  ok(tag + ' R4 the 22 sizes of the shop, Custom Made to Order in view', nSizes === 22 && /Custom Made to Order/.test(await p.evaluate(() => document.getElementById('ddtv-experience').shadowRoot.querySelector('.szh').textContent)), String(nSizes));
  await p.evaluate(() => document.getElementById('ddtv-experience').shadowRoot.querySelectorAll('[data-pick=size]')[7].click()); await p.waitForTimeout(3000);
  const priceTv = await p.evaluate(() => (document.getElementById('ddtv-experience').shadowRoot.querySelector('.yp .p0') || {}).textContent || '');
  const priceShop = await p.evaluate(() => (document.querySelector('.details-product-price__value') || {}).textContent || '');
  ok(tag + ' R5 a size: the shop\'s own price on the television', !!priceShop.trim() && priceTv.indexOf(priceShop.trim()) === 0, priceTv + ' / ' + priceShop.trim());
  const dl = await p.evaluate(() => [...document.getElementById('ddtv-experience').shadowRoot.querySelectorAll('.dc .pr')].map((e) => e.textContent.trim()));
  ok(tag + ' R6 each depth shows the shop\'s own price step', dl.length >= 2 && dl[0] === 'Included' && dl.slice(1).every((x) => /^\+ £\d/.test(x)), JSON.stringify(dl));
  await shot('2-depth');
  await p.evaluate(() => document.getElementById('ddtv-experience').shadowRoot.querySelectorAll('[data-pick=depth]')[0].click()); await p.waitForTimeout(2500);
  await p.evaluate((orig) => { const r = document.getElementById('ddtv-experience').shadowRoot; const t = (id, v) => { const e = r.querySelector('#' + id); e.focus(); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }; t('kg', '72'); if (orig) t('cm', '176'); }, model === 'botanic');
  await p.waitForTimeout(2600);
  const want = model === 'botanic' ? 'Medium' : 'Firm + Medium';
  const firm = await p.evaluate(() => window.__ddtvApp.S.firmness);
  const shopFirm = await p.evaluate(() => { const o = [...document.querySelectorAll('.details-product-option')].find((x) => /firm|mix/i.test(x.textContent)); const s = o && o.querySelector('select'); return s && s.selectedIndex > 0 ? s.options[s.selectedIndex].text : null; });
  ok(tag + ' R7 72 kg' + (model === 'botanic' ? ' / 176 cm' : '') + ': ' + want + ' chosen by the Revision 18 rule, and in the shop\'s own option', firm === want && !!shopFirm && new RegExp('\\b' + want.toUpperCase().replace(' + ', ' - ') + '\\b').test(shopFirm.toUpperCase()), firm + ' / ' + shopFirm);
  await shot('3-firmness');
  await p.evaluate(() => window.__ddtvApp.go({ k: 'step', role: 'cover' })); await p.waitForTimeout(800);
  await p.evaluate(() => document.getElementById('ddtv-experience').shadowRoot.querySelectorAll('[data-pick=cover]')[0].click()); await p.waitForTimeout(1500);
  if (model === 'botanic-dual-plush') { await p.evaluate(() => { const f = document.getElementById('ddtv-experience').shadowRoot.querySelectorAll('[data-pick=finish]')[0]; if (f) f.click(); }); await p.waitForTimeout(2500); }
  const all = await p.evaluate(() => [...document.querySelectorAll('.details-product-option select')].map((s) => s.selectedIndex > 0));
  ok(tag + ' R8 every shop dropdown carries the choice (the exact configuration goes to the bag)', all.length && all.every(Boolean), JSON.stringify(all));
  await p.evaluate(() => window.__ddtvApp.go({ k: 'review' })); await p.waitForTimeout(1200);
  const pr = await p.evaluate(() => [(document.getElementById('ddtv-experience').shadowRoot.querySelector('.yp .p0') || {}).textContent || '', (document.querySelector('.details-product-price__value') || {}).textContent || '']);
  ok(tag + ' R9 the review shows the shop\'s final price', !!pr[1].trim() && pr[0].indexOf(pr[1].trim()) === 0, pr.join(' / '));
  await shot('4-review');
  /* the Classic View and back; Add to Bag is never pressed */
  await p.evaluate(() => document.getElementById('ddtv-experience').shadowRoot.querySelector('[data-classic]').click()); await p.waitForTimeout(3500);
  ok(tag + ' R10 the Classic View: the shop page with the same choices', await p.evaluate(() => [...document.querySelectorAll('.details-product-option select')].every((s) => s.selectedIndex > 0)));
  await p.screenshot({ path: path.join(OUT, model + '-live-5-classic.png') });
  const back = await p.evaluate(() => { const b = document.getElementById('ddtv-back'); if (b) b.click(); return !!b; });
  await p.waitForTimeout(1500);
  ok(tag + ' R11 back in the Interactive View, the selection kept', back && (await p.evaluate(() => window.__ddtvApp.S.firmness)) === want);
  ok(tag + ' Z no page errors from the television', !errs.filter((e) => /ddtv|v3|botanic/i.test(e)).length, errs.slice(0, 3).join(' | '));
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const n = +(RUNS || 3);
  for (const model of Object.keys(PAGES)) {
    console.log(model);
    for (let i = 0; i < n; i++) for (const mode of ['r18', 'r19']) await run(b, model, mode, [1440, 1000], false);
    await run(b, model, 'r19', [1440, 1000], true);
  }
  await b.close();
  const med = (a) => { const s = a.filter((x) => x != null).sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null; };
  const table = [];
  for (const model of Object.keys(PAGES)) for (const mode of ['r18', 'r19']) {
    const L = loads.filter((x) => x.model === model && x.mode === mode);
    table.push({ model, mode, runs: L.length, onScreenMs: med(L.map((x) => x.mounted)), picturesMs: med(L.map((x) => x.pictures)), requests: med(L.map((x) => x.requests)), jsKB: Math.round(med(L.map((x) => x.js)) / 1024), picturesKB: Math.round(med(L.map((x) => x.pictureBytes)) / 1024), filmsKB: Math.round(med(L.map((x) => x.filmBytes)) / 1024) });
  }
  console.table(table);
  /* what the television file weighs on the wire (the media host compresses scripts; both files the same way) */
  for (const model of Object.keys(PAGES)) for (const [mode, f] of [['r18', path.join(REV18, R18[model])], ['r19', path.join(DIST, tvFile(model))]]) {
    const buf = fs.readFileSync(f), gz = zlib.gzipSync(buf, { level: 9 }).length, br = zlib.brotliCompressSync(buf).length;
    const row = table.find((t) => t.model === model && t.mode === mode); Object.assign(row, { fileKB: Math.round(buf.length / 1024), gzipKB: Math.round(gz / 1024), brotliKB: Math.round(br / 1024) });
  }
  console.table(table.map((t) => ({ model: t.model, mode: t.mode, fileKB: t.fileKB, gzipKB: t.gzipKB, brotliKB: t.brotliKB })));
  fs.writeFileSync(path.join(OUT, 'live-results.json'), JSON.stringify({ results, loads, table }, null, 1));
  const fails = results.filter((r) => !r.ok);
  console.log(`${results.length - fails.length} of ${results.length} live checks passed`);
  process.exit(fails.length ? 1 : 0);
})();
