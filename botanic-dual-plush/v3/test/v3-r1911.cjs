/* Revision 19.11 (owner, 25 Dec), Botanic Dual Plush: node test/v3-r1911.cjs <preview-dir>   (node preview/build-preview.mjs <dir>)
     L1  the Overview opening film carries a "Look Inside" button inside the film frame, clear of the film's own control bar
     L2  one press opens A Closer Look 08 (How Is Dual Plush Built?) with the six layers; Back returns to the Overview
     L3  the button is on the Overview only (not on topic screens) and Botanic Original has none
     L4  keyboard: the button is a real button, reachable and activated with Enter */
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const DIR = process.argv[2]; const MIME = { '.js': 'text/javascript', '.html': 'text/html', '.webp': 'image/webp', '.png': 'image/png', '.mp4': 'video/mp4', '.json': 'application/json' };
let pass = 0, fail = 0; const ok = (w, c, x) => { if (c) { pass++; console.log('  ok   ' + w); } else { fail++; console.log('  FAIL ' + w + (x ? ' (' + x + ')' : '')); } };
const srv = http.createServer((q, r) => { const p = path.join(DIR, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); });
srv.listen(0, async () => {
  const b = await chromium.launch();
  for (const model of ['botanic-dual-plush', 'botanic']) {
    const DP = model === 'botanic-dual-plush';
    for (const [size, w, h] of [['desktop', 1440, 1000], ['tablet-portrait', 820, 1180], ['tablet-landscape', 1180, 820]]) {
      const tag = model + ' ' + size, errs = [];
      const pg = await b.newPage({ viewport: { width: w, height: h } }); pg.on('pageerror', (e) => errs.push(e.message));
      await pg.goto('http://127.0.0.1:' + srv.address().port + '/' + model + '/index.html'); await pg.waitForTimeout(2500);
      const R = (fn) => pg.evaluate(`(${fn})(document.querySelector('#ddtv-experience').shadowRoot)`);
      const m = await R((S) => { const bt = S.querySelector('.pvl'); if (!bt) return null; const f = S.querySelector('.pvw .pv').getBoundingClientRect(), x = bt.getBoundingClientRect(), bar = S.querySelector('.pvb').getBoundingClientRect(), pc = S.querySelector('.pvc').getBoundingClientRect(); return { inFilm: x.left >= f.left && x.right <= f.right && x.top >= f.top && x.bottom <= f.bottom, clearOfBar: x.bottom <= bar.top + 1, clearOfCtl: x.bottom <= pc.top + 1, text: bt.textContent, tag: bt.tagName }; });
      if (!DP) { ok(tag + ' L3 Original has no Look Inside button', m === null); }
      else {
        ok(tag + ' L1 Look Inside present on the Overview', !!m && m.text === 'Look Inside' && m.tag === 'BUTTON');
        ok(tag + ' L1 inside the film frame', !!m && m.inFilm);
        ok(tag + ' L1 clear of the film control bar', !!m && m.clearOfBar && m.clearOfCtl);
        await R((S) => S.querySelector('.pvl').click()); await pg.waitForTimeout(500);
        const o = await R((S) => ({ at: window.__ddtvApp.S.at, h: (S.querySelector('h1') || {}).textContent, lyp: !!S.querySelector('.lyp'), nums: S.querySelectorAll('.lyb [data-num], .lyn, .lyi').length, kick: (S.querySelector('.kk') || {}).textContent }));
        ok(tag + ' L2 opens Closer Look 08', o.at.k === 'study' && o.at.i === 7 && /How Is Dual Plush Built/.test(o.h), JSON.stringify(o));
        ok(tag + ' L2 the six-layers picture is drawn', o.lyp);
        const back = await R((S) => { const x = [...S.querySelectorAll('button')].find((e) => /^Back to/.test(e.textContent.trim())); if (!x) return null; x.click(); return x.textContent.trim(); }); await pg.waitForTimeout(500);
        const at = await pg.evaluate(() => window.__ddtvApp.S.at);
        ok(tag + ' L2 Back returns to the Overview', at.k === 'home' && !!back, JSON.stringify(at) + back);
        await pg.evaluate(() => window.__ddtvApp.go({ k: 'q', t: 0, q: 0, tab: 'qa' })); await pg.waitForTimeout(300);
        ok(tag + ' L3 no button on a topic screen', await R((S) => !S.querySelector('.pvl')));
        await pg.evaluate(() => window.__ddtvApp.go({ k: 'home' })); await pg.waitForTimeout(400);
        await R((S) => S.querySelector('.pvl').focus()); await pg.keyboard.press('Enter'); await pg.waitForTimeout(500);
        ok(tag + ' L4 Enter on the focused button opens the module', (await pg.evaluate(() => window.__ddtvApp.S.at)).i === 7);
      }
      ok(tag + ' no page errors', errs.length === 0, errs.join('|'));
      await pg.close();
    }
  }
  console.log('\n' + pass + ' pass, ' + fail + ' fail'); await b.close(); srv.close(); process.exit(fail ? 1 : 0);
});
