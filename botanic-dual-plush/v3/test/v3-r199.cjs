/* Revision 19.9 (owner, 19 Dec), Botanic Dual Plush: node test/v3-r199.cjs <preview-dir>   (node preview/build-preview.mjs <dir>)
     G1  Dual Plush gallery grid: the 13 photos stand in three rows (4 + 4 + 5) and each photo fills its tile (its width or its height)
     G2  Dual Plush one photo, and the enlarged photo: each photo fills its frame (a small original is scaled up to it); Botanic Original keeps its own limits
     F1  Dual Plush: ONE press on Watch the Full Film opens the film already playing from YouTube (no poster, no second press); Close Film returns; Original keeps its poster */
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const DIR = process.argv[2]; const MIME = { '.js': 'text/javascript', '.html': 'text/html', '.webp': 'image/webp', '.png': 'image/png', '.mp4': 'video/mp4', '.json': 'application/json' };
let pass = 0, fail = 0; const ok = (w, c, x) => { if (c) { pass++; console.log('  ok   ' + w); } else { fail++; console.log('  FAIL ' + w + (x ? ' (' + x + ')' : '')); } };
const srv = http.createServer((q, r) => { const p = path.join(DIR, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); });
/* how much of its frame a picture drawn "contain" fills: the larger of the two shares (1 = it touches both sides or top and bottom) */
const FILL = `(box, im) => { const a = box.getBoundingClientRect(), c = im.getBoundingClientRect(), s = Math.min(c.width / im.naturalWidth, c.height / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s; return Math.max(w / a.width, h / a.height); }`;
srv.listen(0, async () => {
  const b = await chromium.launch();
  for (const model of ['botanic-dual-plush', 'botanic']) {
    const DP = model === 'botanic-dual-plush';
    for (const [size, w, h] of [['desktop', 1440, 1000], ['tablet-portrait', 820, 1180]]) {
      const tag = model + ' ' + size; const errs = [];
      const pg = await b.newPage({ viewport: { width: w, height: h } }); pg.on('pageerror', (e) => errs.push(e.message));
      await pg.goto('http://127.0.0.1:' + srv.address().port + '/' + model + '/index.html'); await pg.waitForTimeout(2500);
      const go = (rt) => pg.evaluate((rt) => window.__ddtvApp.go(rt), rt);
      const at = () => pg.evaluate(() => JSON.stringify(window.__ddtvApp.S.at));
      const R = async (fn, arg) => { const hh = await pg.evaluateHandle(() => [...document.querySelectorAll('*')].find((e) => e.shadowRoot && e.shadowRoot.querySelector('#hd,.hero,#sv,#mn')).shadowRoot); const v = await hh.evaluate(fn, arg); await hh.dispose(); return v; };
      const settle = async (sel) => { await pg.waitForTimeout(500); await R((S, sel) => Promise.all([...S.querySelectorAll(sel)].map((i) => i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; }))), sel); };
      const N = await pg.evaluate(() => window.__ddtvApp.C.gallery.length);
      if (DP) {
        /* G1 */
        await go({ k: 'gal', i: -1 }); await settle('.gg img');
        const g = await R((S, F) => { const fill = eval(F), gg = S.querySelector('.gg'), box = gg.getBoundingClientRect(), t = [...S.querySelectorAll('.gg li')].map((li) => { const im = li.querySelector('.im'); return { y: Math.round(li.getBoundingClientRect().top), inside: li.getBoundingClientRect().bottom <= box.bottom + 1 && li.getBoundingClientRect().right <= box.right + 1, fill: fill(im, li.querySelector('img')) }; }); const rows = {}; t.forEach((x) => { rows[x.y] = (rows[x.y] || 0) + 1; }); return { n: t.length, rows: Object.values(rows), inside: t.every((x) => x.inside), min: Math.min.apply(null, t.map((x) => x.fill)) }; }, FILL);
        ok(tag + ' G1 the grid: ' + N + ' photos in three rows 4 + 4 + 5, all inside the window', g.n === 13 && JSON.stringify(g.rows) === '[4,4,5]' && g.inside, JSON.stringify(g));
        ok(tag + ' G1 every photo fills its tile (width or height)', g.min >= 0.94, JSON.stringify(g));
        /* G2 */
        let worst = 9, worstBig = 9;
        for (let i = 0; i < N; i++) {
          await go({ k: 'gal', i }); await settle('.gm img'); worst = Math.min(worst, await R((S, F) => eval(F)(S.querySelector('.gm'), S.querySelector('.gm img')), FILL));
          await go({ k: 'big', i }); await settle('.bgi img'); worstBig = Math.min(worstBig, await R((S, F) => eval(F)(S.querySelector('.bgi'), S.querySelector('.bgi img')), FILL));
        }
        ok(tag + ' G2 each of the ' + N + ' photos fills its frame, on its own (' + worst.toFixed(2) + ')', worst >= 0.9, worst);
        ok(tag + ' G2 and enlarged (' + worstBig.toFixed(2) + ')', worstBig >= 0.9, worstBig);
        /* F1 */
        await go({ k: 'home' }); await pg.waitForTimeout(600);
        await R((S) => S.querySelector('[data-film]').click()); await pg.waitForTimeout(700);
        const f = await R((S) => ({ poster: !!S.querySelector('.fmpo'), src: (S.querySelector('.fmp iframe') || {}).src || '' }));
        ok(tag + ' F1 one press on Watch the Full Film: the film is playing from YouTube at once (no poster, no second press)', JSON.parse(await at()).k === 'film' && !f.poster && /youtube-nocookie\.com\/embed\/[\w-]+\?autoplay=1/.test(f.src), JSON.stringify(f) + await at());
        await R((S) => S.querySelector('[data-back]').click()); await pg.waitForTimeout(500);
        ok(tag + ' F1 Close Film returns to where the customer was', JSON.parse(await at()).k === 'home', await at());
        await go({ k: 'q', t: 0, q: 0, tab: 'qa' }); await pg.waitForTimeout(600);
        const tb = await R((S) => { const x = S.querySelector('[data-film]'); if (x) x.click(); return !!x; }); await pg.waitForTimeout(700);
        ok(tag + ' F1 from a topic: the same, one press', !tb || (JSON.parse(await at()).k === 'film' && await R((S) => !!S.querySelector('.fmp iframe') && !S.querySelector('.fmpo'))), await at());
      } else {
        /* Botanic Original keeps its own behaviour */
        await go({ k: 'gal', i: 0 }); await settle('.gm img');
        ok(tag + ' G2 Original: the gallery photo keeps its own limits (max-width, not stretched)', await R((S) => getComputedStyle(S.querySelector('.gm img')).maxWidth === '100%'));
        await go({ k: 'home' }); await pg.waitForTimeout(600);
        await R((S) => S.querySelector('[data-film]').click()); await pg.waitForTimeout(700);
        ok(tag + ' F1 Original: Watch the Full Film still opens the poster first', await R((S) => !!S.querySelector('.fmpo') && !S.querySelector('.fmp iframe')));
      }
      ok(tag + ' no script error', !errs.length, errs.join('|'));
      await pg.close();
    }
  }
  await b.close(); srv.close(); console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
});
