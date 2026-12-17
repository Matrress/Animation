/* Bio Comfort family, Revision 19.7 (owner, 17 Dec):
     C1  the Welcome title is the descriptor, not the name again; on Dual Plush it is set as three rows and two labelled layer rows, nothing clipped or outside the hero
     C2  Dual Plush only: a Home icon in every header; the name leads back to the start; Bio Comfort has neither
     C3  the capsule picture carries the traced mint capsule, in the Comfort tab only
   node bio-comfort/test/tv-r1219.cjs <preview-dir> */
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
      const DUAL = /Dual/.test(NAME);
      /* C1 */
      const o = await R((R) => { const q = (s) => R.querySelector(s), r = (e) => e.getBoundingClientRect(); const hero = r(q('.hero')), h1 = q('#hm h1') || q('h1'), rows = [...R.querySelectorAll('.hls>span')];
        return { h1: (h1.textContent || '').replace(/\s+/g, ' ').trim(), name: (q('.obr').textContent || '').trim(), hls: rows.length, wide: rows.filter((s) => s.scrollWidth > s.clientWidth + 1).length, hrw: R.querySelectorAll('.hrw').length,
          clip: [...R.querySelectorAll('.htx *')].filter((e) => { const z = r(e); return z.width && (z.right > hero.right || z.bottom > hero.bottom + 1); }).length,
          over: (() => { const t = q('.htg'), l = q('.hlink'); return r(t).bottom <= r(l).top + 1; })(), plus: R.querySelectorAll('.hpl').length }; });
      ok(tag + ' C1 the big title is the descriptor, not the name again', o.h1.indexOf(NAME + ' ' + NAME) < 0 && (DUAL ? /^Bio Comfort Organic Innovation \+ Latex Topper/.test(o.h1) : /^Dunlop Latest Technology/.test(o.h1)) && o.name === NAME, JSON.stringify(o));
      ok(tag + ' C1 ' + (DUAL ? 'three title rows, one + mark, two labelled layer rows, none cut' : 'one flowing title (no rows)'), DUAL ? o.hls === 3 && o.plus === 1 && o.hrw === 2 && o.wide === 0 : o.hls === 0 && o.hrw === 0, JSON.stringify(o));
      ok(tag + ' C1 nothing of the text leaves the hero; the text ends above its link', o.clip === 0 && o.over, JSON.stringify(o));
      /* C2 */
      const hm = await R((R) => ({ hmb: R.querySelectorAll('.hmb').length, nlk: R.querySelectorAll('.nlk').length }));
      ok(tag + ' C2 the Home icon and the name link: ' + (DUAL ? 'present' : 'absent') + ' on the Welcome screen', DUAL ? hm.hmb === 1 && hm.nlk === 1 : hm.hmb === 0 && hm.nlk === 0, JSON.stringify(hm));
      for (const rt of [{ k: 'q', t: 0, q: 0, tab: 'qa' }, { k: 'all' }]) {
        await go(rt);
        const s = await R((R) => ({ hmb: R.querySelectorAll('.hmb').length, hero: !!R.querySelector('.hero') }));
        ok(tag + ' C2 ' + rt.k + ': Home icon ' + (DUAL ? 'there' : 'not there'), !s.hero && (DUAL ? s.hmb === 1 : s.hmb === 0), JSON.stringify(s));
        if (DUAL) { await R((R) => R.querySelector('.hmb').click()); await pg.waitForTimeout(500); ok(tag + ' C2 ' + rt.k + ': the Home icon leads back to the Welcome screen', await R((R) => !!R.querySelector('.hero'))); }
      }
      if (DUAL) { await go({ k: 'q', t: 1, q: 0, tab: 'qa' }); await R((R) => R.querySelector('.nlk').click()); await pg.waitForTimeout(500); ok(tag + ' C2 the name leads back to the Welcome screen', await R((R) => !!R.querySelector('.hero'))); }
      else await go({ k: 'home' });
      /* C3 */
      const x = await R((R) => ({ xtr: R.querySelectorAll('.xtr').length, path: R.querySelectorAll('.xtr clipPath path').length }));
      ok(tag + ' C3 the capsule picture carries the traced mint capsule (once)', x.xtr === 1 && x.path === 1, JSON.stringify(x));
      ok(tag + ' no script error', !errs.length, errs.join('|'));
      await pg.close();
    }
  }
  await b.close(); srv.close(); console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
});
