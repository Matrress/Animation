/* Revision 19.10 (owner, 20 Dec), Botanic Dual Plush: node test/v3-r1910.cjs <preview-dir>   (node preview/build-preview.mjs <dir>)
     S1  Dual Plush topic screens: a picture or film that is square-ish (width/height <= 1.55) stands large on the left of the card (.cc.sd), the text beside it, in both tabs
     S2  in that layout the media fills its box (its width, or its height), the text column is not cut, and the buttons end above the footer buttons
     S3  wider media keep the stacked strip (no .sd); Botanic Original has no .dp / .sd anywhere (its layout is not touched) */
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
      const R = async (fn, arg) => { const hh = await pg.evaluateHandle(() => [...document.querySelectorAll('*')].find((e) => e.shadowRoot && e.shadowRoot.querySelector('#hd,.hero,#sv,#mn')).shadowRoot); const v = await hh.evaluate(fn, arg); await hh.dispose(); return v; };
      const T = await pg.evaluate(() => window.__ddtvApp.C.topics.map((t) => t.qs.length));
      let side = 0, stacked = 0, bad = [], dpClass = 0;
      for (let t = 0; t < T.length; t++) for (let q = 0; q < T[t]; q++) for (const tab of ['qa', 'dd']) {
        await pg.evaluate((rt) => window.__ddtvApp.go(rt), { k: 'q', t, q, tab }); await pg.waitForTimeout(220);
        const m = await R((S) => {
          const cc = S.querySelector('.cc'); if (!cc) return null; const root = S.querySelector('.v3');
          const qf = S.querySelector('.qf'); const sd = cc.classList.contains('sd');
          const e = qf && qf.querySelector('.fig,.pvw,video,img'); const a = qf ? qf.getBoundingClientRect() : null, c = e ? e.getBoundingClientRect() : null;
          const sc = S.querySelector('.sc'); const ccb = cc.getBoundingClientRect();
          const row = S.querySelector('.cc .row'), ft = S.querySelector('.cc .ft');
          return { dp: !!(root && root.classList.contains('dp')), sd, hasMedia: !!c, fill: c ? Math.max(c.width / a.width, c.height / a.height) : 0, scCut: sc ? sc.scrollHeight > sc.clientHeight + 2 : false, rowBottom: row ? row.getBoundingClientRect().bottom : 0, ftTop: ft ? ft.getBoundingClientRect().top : 9999, inside: c ? (c.left >= ccb.left - 1 && c.right <= ccb.right + 1) : true };
        });
        if (!m || !m.hasMedia) continue; if (m.dp) dpClass++;
        if (m.sd) { side++; if (m.fill < 0.95 || m.scCut || m.rowBottom > m.ftTop - 2 || !m.inside) bad.push(t + '.' + q + '.' + tab + ' ' + JSON.stringify(m)); } else stacked++;
      }
      if (DP) {
        ok(tag + ' S1 ' + side + ' topic screens use the large media beside the text (' + stacked + ' wide ones keep the strip)', side >= 40 && stacked >= 40, side + '/' + stacked);
        ok(tag + ' S2 every side-layout screen: media fills its box, text not cut, buttons above the footer, media inside the card' + (bad.length ? ' [' + bad.slice(0, 3).join(' | ') + ']' : ''), bad.length === 0, bad.length + ' bad');
        ok(tag + ' S3 the dp class is on', dpClass > 0);
      } else {
        ok(tag + ' S3 Original: no side layout and no dp class on any topic screen', side === 0 && dpClass === 0, side + '/' + dpClass);
      }
      ok(tag + ' no page errors', errs.length === 0, errs.join(';'));
      await pg.close();
    }
  }
  await b.close(); srv.close(); console.log('\n' + pass + ' pass, ' + fail + ' fail'); process.exit(fail ? 1 : 0);
});
