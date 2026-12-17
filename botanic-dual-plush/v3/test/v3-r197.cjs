/* Revision 19.7 (owner, 17 Dec), Botanic: node test/v3-r197.cjs <preview-dir>   (node preview/build-preview.mjs <dir>)
     H1  Dual Plush: a Home icon in the header of every screen but the start itself (Revision 19.8); it and the name lead back to the start; Botanic Original has none
     H2  Dual Plush: the preview film plays on in a loop; Botanic Original keeps its one-time film */
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const DIR = process.argv[2]; const MIME = { '.js': 'text/javascript', '.html': 'text/html', '.webp': 'image/webp', '.png': 'image/png', '.mp4': 'video/mp4', '.json': 'application/json' };
let pass = 0, fail = 0; const ok = (w, c, x) => { if (c) { pass++; console.log('  ok   ' + w); } else { fail++; console.log('  FAIL ' + w + (x ? ' (' + x + ')' : '')); } };
const srv = http.createServer((q, r) => { const p = path.join(DIR, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); });
srv.listen(0, async () => {
  const b = await chromium.launch();
  for (const model of ['botanic-dual-plush', 'botanic']) {
    const DP = model === 'botanic-dual-plush';
    for (const [size, w, h] of [['desktop', 1440, 1000], ['tablet-portrait', 820, 1180]]) {
      const tag = model + ' ' + size; const errs = [];
      const pg = await b.newPage({ viewport: { width: w, height: h } }); pg.on('pageerror', (e) => errs.push(e.message));
      await pg.goto('http://127.0.0.1:' + srv.address().port + '/' + model + '/index.html'); await pg.waitForTimeout(2500);
      const at = () => pg.evaluate(() => JSON.stringify(window.__ddtvApp && window.__ddtvApp.S ? window.__ddtvApp.S.at : null));
      const R = (fn) => pg.evaluate(fn);
      const root = 'document.querySelector("#ddtv-experience").shadowRoot';
      const go = (rt) => pg.evaluate((rt) => window.__ddtvApp.go(rt), rt);
      ok(tag + ' H2 the preview film ' + (DP ? 'loops' : 'plays once (unchanged)'), await R(new Function('var v=' + root + '.querySelector("#pvv");return !!v&&v.loop===' + DP + ';')));
      for (const rt of [{ k: 'study', i: 0 }, { k: 'gal', i: 0 }, { k: 'home' }]) {
        try { await go(rt); } catch (e) { /* route API */ }
        await pg.waitForTimeout(400);
        const n = await R(new Function('return ' + root + '.querySelectorAll(".hmb").length'));
        const want = DP && rt.k !== 'home';
        ok(tag + ' H1 ' + rt.k + ': Home icon ' + (want ? 'there' : 'not there'), want ? n === 1 : n === 0, 'n=' + n);
        if (DP && rt.k !== 'home') {
          const r2 = await R(new Function('var h=' + root + '.querySelector(".hmb");var r=h.getBoundingClientRect();return [r.width,r.height,r.left>=0]'));
          ok(tag + ' H1 ' + rt.k + ': the icon is visible (' + r2[0].toFixed(0) + ' x ' + r2[1].toFixed(0) + ')', r2[0] > 20 && r2[1] > 20 && r2[2]);
          await R(new Function(root + '.querySelector(".hmb").click()')); await pg.waitForTimeout(400);
          ok(tag + ' H1 ' + rt.k + ': the Home icon leads to the start', /"k":"home"/.test(await at()) || await R(new Function('return !!' + root + '.querySelector(".hmb.on")')), await at());
        }
      }
      if (DP) {
        await go({ k: 'study', i: 0 }); await pg.waitForTimeout(400);
        await R(new Function('var s=' + root + '.querySelector(".sig");s&&s.click()')); await pg.waitForTimeout(400);
        ok(tag + ' H1 the name leads to the start', /"k":"home"/.test(await at()), await at());
      }
      ok(tag + ' no script error', !errs.length, errs.join(' | '));
      await pg.close();
    }
  }
  await b.close(); srv.close(); console.log(pass + ' of ' + (pass + fail) + ' Revision 19.7/19.8 checks passed'); process.exit(fail ? 1 : 0);
});
