/* Bio Comfort / Bio Comfort Dual Plush Experience TV, 17 December: the company logo is gone from the television and the model's name stands in its place;
   the opening text has room; a picture that has its own view in the gallery opens it (with the strip and the arrows already there).
   node bio-comfort/test/tv-r1217.cjs <preview-dir>      (node bio-comfort/preview/build-preview.mjs <dir> makes both previews)
     B1  no logo image anywhere in the television (header, Overview, Closer Look); the name (Bio Comfort / Bio Comfort Dual Plush) is in the header of every screen
     B2  the Overview: the name where the logo was, the opening text not clipped, its link below the text, nothing outside the frame
     B3  a topic picture with a Gallery chip opens its gallery view; the gallery has Prev and Next, the strip of every view (the shown one marked), and Explore This Topic */
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const DIR = process.argv[2]; const MIME = { '.js': 'text/javascript', '.html': 'text/html', '.webp': 'image/webp', '.png': 'image/png', '.mp4': 'video/mp4', '.json': 'application/json' };
let pass = 0, fail = 0; const ok = (w, c, x) => { if (c) { pass++; console.log('  ok   ' + w); } else { fail++; console.log('  FAIL ' + w + (x ? ' (' + x + ')' : '')); } };
const srv = http.createServer((q, r) => { const p = path.join(DIR, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); });
srv.listen(0, async () => {
  const b = await chromium.launch();
  for (const [model, NAME] of [['bio-comfort', 'Bio Comfort'], ['bio-comfort-dual-plush', 'Bio Comfort Dual Plush']]) {
    for (const [size, w, h] of [['desktop', 1560, 1000], ['tablet', 1180, 820]]) {
      const tag = model + ' ' + size;
      const pg = await b.newPage({ viewport: { width: w, height: h } }); const errs = []; pg.on('pageerror', (e) => errs.push(e.message));
      await pg.route('**/*', (r) => (/127\.0\.0\.1|fontshare|^data:/.test(r.request().url()) ? r.continue() : r.abort()));
      await pg.goto('http://127.0.0.1:' + srv.address().port + '/' + model + '/index.html'); await pg.waitForTimeout(2500);
      const go = async (rt) => { await pg.evaluate((r) => { const h = [...document.querySelectorAll('*')].find((e) => e.shadowRoot && e.shadowRoot.querySelector('#hd,.hero,#sv')); const R = h.shadowRoot; const b = document.createElement('button'); b.setAttribute('data-go', r); R.appendChild(b); b.click(); b.remove(); }, JSON.stringify(rt)); await pg.waitForTimeout(700); };
      const R = async (fn, arg) => { const hh = await pg.evaluateHandle(() => [...document.querySelectorAll('*')].find((e) => e.shadowRoot && e.shadowRoot.querySelector('#hd,.hero,#sv')).shadowRoot); const v = await hh.evaluate(fn, arg); await hh.dispose(); return v; };
      /* B2 the Overview */
      const o = await R((R) => { const q = (s) => R.querySelector(s), r = (e) => e.getBoundingClientRect(), fr = r(R.querySelector('#sv, .hero')); const htx = q('.htx'), tg = q('.htg'), lk = q('.hlink'), bad = [];
        R.querySelectorAll('*').forEach((e) => { const z = r(e); if (z.width && e.tagName === 'IMG' && /logo/.test(e.className)) bad.push('logo'); });
        return { logos: R.querySelectorAll('img.logo,img.ologo').length, obr: (q('.obr') || {}).textContent, clip: tg ? tg.scrollHeight > tg.clientHeight + 1 : null, textBottom: tg ? r(tg).bottom : 0, linkTop: lk ? r(lk).top : 0, linkVis: lk ? r(lk).bottom <= r(q('.hero')).bottom : false, htxRight: r(htx).right, heroTop: r(q('.hero')).top, hdBottom: r(q('.oh')).bottom }; });
      ok(tag + ' B1/B2 the Overview has no logo image; the name is ' + NAME, o.logos === 0 && o.obr === NAME, JSON.stringify(o));
      ok(tag + ' B2 the opening text is whole, its link is below it and inside the hero', o.linkTop >= o.textBottom - 1 && o.linkVis && !o.clip, JSON.stringify(o));
      /* B1 other screens */
      await go({ k: 'q', t: 0, q: 0, tab: 'qa' });
      const hd = await R((R) => ({ logos: R.querySelectorAll('img.logo,img.ologo').length, n1: (R.querySelector('.nm .n1') || {}).textContent, left: R.querySelector('.nm').getBoundingClientRect().left - R.querySelector('#hd').getBoundingClientRect().left }));
      ok(tag + ' B1 the header of a topic screen: no logo, the name ' + NAME + ' at the left edge', hd.logos === 0 && hd.n1 === NAME && hd.left < (/Dual/.test(NAME) ? 100 : 60), JSON.stringify(hd));
      await go({ k: 'study', i: 0 });
      const st = await R((R) => ({ logos: R.querySelectorAll('img.logo,img.ologo').length, n1: (R.querySelector('.sh .n1') || {}).textContent }));
      ok(tag + ' B1 A Closer Look: no logo, the name ' + NAME, st.logos === 0 && st.n1 === NAME, JSON.stringify(st));
      /* B3 picture -> gallery */
      let found = null;
      for (let t = 0; t < 11 && !found; t++) for (let q = 0; q < 5 && !found; q++) { await go({ k: 'q', t, q, tab: 'qa' }); const f = await R((R) => { const e = R.querySelector('.fig[data-gal] .gz'); return e ? { gal: e.closest('.fig').getAttribute('data-gal'), chip: true } : null; }); if (f) found = Object.assign({ t, q }, f); }
      ok(tag + ' B3 a topic picture carries a Gallery chip and its own gallery view', found && found.chip && /"k":"gal"/.test(found.gal), JSON.stringify(found));
      if (found) {
        const want = JSON.parse(found.gal);
        await R((R) => { R.querySelector('.fig[data-gal] .gz').closest('.fig').querySelector('img').click(); });
        await pg.waitForTimeout(700);
        const g = await R((R) => ({ gv: !!R.querySelector('.gv'), nv: R.querySelectorAll('.gv .nv').length, strip: R.querySelectorAll('.gs .st2').length, on: [...R.querySelectorAll('.gs .st2')].findIndex((x) => x.classList.contains('on')), cnt: (R.querySelector('.gc b') || {}).textContent, topic: !!R.querySelector('.ga .pri') }));
        ok(tag + ' B3 a click on the picture opens the gallery at its view (' + (want.i + 1) + '), with Prev and Next, the strip of all 19 views and Explore This Topic', g.gv && g.nv === 2 && g.strip === 19 && g.on === want.i && g.cnt === (want.i + 1) + ' / 19' && g.topic, JSON.stringify(g));
      }
      ok(tag + ' no script error', !errs.length, errs.join('|'));
      await pg.close();
    }
  }
  await b.close(); srv.close(); console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
});
