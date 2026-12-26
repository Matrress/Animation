/* Bio Comfort family, Revision 19.7 (owner, 17 Dec):
     C1  the Welcome screen as in the owner's two mock-ups (title, line, paragraphs or layer paragraphs, latex photo, Comfort card, Your Selection), nothing clipped
     C2  both models (Revision 19.8): a Home icon on every screen but the Welcome screen; it and the name lead back to the Welcome screen
     C3  the capsule picture carries the traced mint capsule and the rising air, in the Comfort tab only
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
      /* C1 (Revision 19.8: the owner's two mock-ups) */
      const o = await R((R) => { const q = (s) => R.querySelector(s), r = (e) => e.getBoundingClientRect(); const hero = r(q('.hero')), h1 = q('#hm h1') || q('h1');
        return { h1: (h1.textContent || '').replace(/\s+/g, ' ').trim(), wide: h1.scrollWidth > h1.clientWidth + 1, sub: (q('.hx2') || {}).textContent, name: (q('.obr').textContent || '').trim(),
          hx3: [...R.querySelectorAll('.hx3')].map((e) => e.textContent), paras: R.querySelectorAll('.hxb .hxp').length,
          clip: [...R.querySelectorAll('.htx *')].filter((e) => { const z = r(e); return z.width && (z.right > hero.right || z.bottom > hero.bottom + 1); }).length,
          over: r(q('.hxb')).bottom <= r(q('.hlink')).top + 1, thumb: (() => { const i = q('.nat .nti'); return !!i && i.complete && i.naturalWidth > 0; })(),
          nat: (q('.nat .n2') || {}).textContent, kicker: (q('.hk') || {}).textContent, ysub: (q('.ysub') || {}).textContent }; });
      ok(tag + ' C1 the title and its line are the owner\'s, on one line, not the name again', (DUAL ? o.h1 === 'Latex Mattress + Latex Topper' && o.sub === 'Two firmness levels in one set.' : o.h1 === 'Dunlop Latex Mattress' && o.sub === 'Greater Adaptation. Lighter Comfort.') && !o.wide && o.name.indexOf(NAME) === 0 && /Advanced Dunlop Technology$/.test(o.name), JSON.stringify(o));
      ok(tag + ' C1 ' + (DUAL ? 'one titled paragraph per layer' : 'two short paragraphs'), DUAL ? o.hx3.join('|') === 'Dunlop Latex Mattress|Dunlop Latex Topper' && o.paras === 2 : o.hx3.length === 0 && o.paras === 2, JSON.stringify(o));
      ok(tag + ' C1 nothing of the text leaves the hero; the text ends above its link', o.clip === 0 && o.over, JSON.stringify(o));
      ok(tag + ' C1 the latex photo, the line under 100% Organic Latex, the Comfort card and Your Selection as in the mock-up', o.thumb && o.nat === (DUAL ? 'Pure Dunlop latex in both cores. No springs.' : 'One solid latex core. No springs or hybrid layers.') && /Our Most Breathable Latex Mattress/i.test(o.kicker) && (DUAL ? o.ysub === 'Mattress and topper includedCustom made to order' : o.ysub === 'Custom made to order'), JSON.stringify(o));
      /* C2 (Revision 19.8): no Home icon on the Welcome screen; on every other screen, in both models, and it leads back */
      const hm = await R((R) => ({ hmb: R.querySelectorAll('.hmb').length }));
      ok(tag + ' C2 no Home icon on the Welcome screen (it is where the icon leads)', hm.hmb === 0, JSON.stringify(hm));
      for (const rt of [{ k: 'q', t: 0, q: 0, tab: 'qa' }, { k: 'all' }, { k: 'gal', i: 0 }]) {
        await go(rt);
        const s = await R((R) => ({ hmb: R.querySelectorAll('.hmb').length, hero: !!R.querySelector('.hero') }));
        ok(tag + ' C2 ' + rt.k + ': the Home icon is there', !s.hero && s.hmb === 1, JSON.stringify(s));
        await R((R) => R.querySelector('.hmb').click()); await pg.waitForTimeout(500); ok(tag + ' C2 ' + rt.k + ': the Home icon leads back to the Welcome screen', await R((R) => !!R.querySelector('.hero')));
      }
      await go({ k: 'q', t: 1, q: 0, tab: 'qa' }); await R((R) => R.querySelector('.nlk').click()); await pg.waitForTimeout(500); ok(tag + ' C2 the name leads back to the Welcome screen', await R((R) => !!R.querySelector('.hero')));
      /* C3 */
      const x = await R((R) => ({ xtr: R.querySelectorAll('.xtr').length, path: R.querySelectorAll('.xtr clipPath path').length, air: R.querySelectorAll('.xtr .xair .afl').length, run: (() => { const p = R.querySelector('.xtr .afl'); return p ? getComputedStyle(p).animationName : ''; })() }));
      ok(tag + ' C3 the capsule picture carries the traced mint capsule (once) and the rising air (7 moving lines)', x.xtr === 1 && x.path === 1 && x.air === 7 && x.run === 'afl', JSON.stringify(x));
      ok(tag + ' no script error', !errs.length, errs.join('|'));
      await pg.close();
    }
  }
  await b.close(); srv.close(); console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
});
