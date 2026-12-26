/* Revision 19.6 (17 December): the gallery with side arrows and a strip, a picture that opens the gallery, Dual Plush without "Custom Made to Order" in Discover,
   the Dual Plush Concept section, the four selections of the layers picture (in A Closer Look 08, in Combined Comfort and in the Classic View), Explore Deeper.
   node v3/test/v3-r196.cjs <preview-dir> <out-dir>      (the release kit v3/release/botanic-dual-plush-r196 is read for the Classic View)
   Interactive View, desktop 1560 x 1100, tablet landscape 1180 x 820, tablet portrait 820 x 1180, both models:
     G1  the single photo has a Prev and a Next arrow beside it, a strip with every photo (the shown one marked), the counter and "Continue Your Selection"
     G2  the arrows and the strip move through the photos (the arrows wrap round); Continue Your Selection opens the first open step; nothing outside the stage
     P1  a picture that is also a gallery photo opens the gallery at that photo (the picture and its Gallery chip); Back returns to the topic
     D1  Dual Plush: Discover has no "Custom Made to Order" link; the Original keeps it
     E1  Explore Deeper is an outlined button with a dark arrow disc (not the pale default), in both models
     L1  A Closer Look 08 has four selections (Topper Cover, Latex Topper Core, Mattress Cover, Latex Mattress Core); the covers have two bands and a number each, the cores one
     L2  a selection lights all its bands, its numbers and its entry together (hover, either band, touch, focus) and nothing else
     L3  the topic bar of Dual Plush has Dual Plush Concept after Why Dual Plush?; it opens A Closer Look 08; the Original has no such section
     L4  Combined Comfort (Why Dual Plush? and What to Expect) shows the same picture with four buttons that light the same bands; nothing clipped
   Classic View (the description to be published):
     Z1  the description is Revision 19.5's with exactly the four changes
     Z2  the block: four entries, six bands, six numbers (two of them echoes), two group names, five chips; the compact copy in Combined Comfort; no script, no input
     Z3  hover, focus and a touch on an entry light all its bands and numbers
     Z4  no horizontal overflow at 1000, 700 and 390 px; Z5 the carousel is unchanged (13 slides); Z6 the link to the Interactive View carries that name */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'), crypto = require('crypto');
const [PREV, OUT] = process.argv.slice(2); fs.mkdirSync(OUT, { recursive: true });
const V3 = path.join(__dirname, '..'), KIT = path.join(V3, 'release', 'botanic-dual-plush-r196'), OLD = path.join(V3, 'release', 'botanic-dual-plush-r195');
const SIZES = { desktop: [1560, 1100], 'tablet-landscape': [1180, 820], 'tablet-portrait': [820, 1180] };
const results = [];
function ok(name, cond, note) { results.push({ name, ok: !!cond }); console.log((cond ? '  ok   ' : '  FAIL ') + name + (!cond && note ? ' (' + note + ')' : '')); }
const url = (m) => 'file://' + path.join(PREV, m, 'index.html');
async function open(b, model, w, h, touch) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: !!touch });
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message));
  await p.route('**/*', (r) => (/^(file|data):/.test(r.request().url()) || /fontshare/.test(r.request().url()) ? r.continue() : r.abort()));
  await p.goto(url(model)); await p.waitForSelector('#ddtv-experience'); await p.waitForTimeout(1300);
  return { ctx, p };
}
const go = async (p, at) => { await p.evaluate((a) => window.__ddtvApp.go(a), at); await p.waitForTimeout(450); };
const ev = (p, fn, arg) => p.evaluate(fn, arg);
const outside = (p) => p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot, st = R.querySelector('#st').getBoundingClientRect(), bad = [];
  R.querySelectorAll('#st *').forEach((e) => { const q = e.getBoundingClientRect(); if (!q.width || !q.height || e.closest('[hidden]')) return; if (q.right > st.right + 1.5 || q.bottom > st.bottom + 1.5 || q.left < st.left - 1.5) bad.push(e.className + ''); });
  return [...new Set(bad)].slice(0, 5); });
const lit = (p) => p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; return [...R.querySelectorAll('.hi')].map((x) => (x.tagName === 'LI' ? 'li' : x.className.split(' ')[0] === 'lyi' ? 'btn' : x.classList.contains('ek') ? 'echo' : x.className.split(' ')[0]) + ':' + (x.getAttribute('data-mk') || x.getAttribute('data-it'))).sort().join(','); });
const over = (p, sel) => p.evaluate((s) => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelector(s).dispatchEvent(new MouseEvent('mouseover', { bubbles: true, composed: true })); }, sel);

(async () => {
  const b = await chromium.launch();
  for (const model of ['botanic-dual-plush', 'botanic']) {
    const DP = model === 'botanic-dual-plush', nPhotos = DP ? 13 : 11;
    for (const [size, [w, h]] of Object.entries(SIZES)) {
      const tag = (DP ? 'dual-plush ' : 'original ') + size;
      const { ctx, p } = await open(b, model, w, h, size !== 'desktop');
      /* ----- G1 / G2 the gallery ----- */
      await go(p, { k: 'gal', i: 2 });
      const g = await ev(p, () => { const R = document.querySelector('#ddtv-experience').shadowRoot; const q = (s) => R.querySelector(s);
        const pr = q('.gx.pr'), nx = q('.gx.nx'), gm = q('.gm'), gs = [...R.querySelectorAll('.gs .gsb')], gn = q('.gn'), r = (e) => e.getBoundingClientRect();
        return { pr: !!pr, nx: !!nx, n: gs.length, on: gs.map((x, i) => (x.classList.contains('on') ? i : -1)).filter((i) => i >= 0), cnt: q('.gn p').textContent, cont: [...R.querySelectorAll('.gn .fb')].map((x) => x.textContent.trim()),
          beside: pr && nx && r(pr).right <= r(gm).left + 1 && r(nx).left >= r(gm).right - 1, below: r(gs[0]).top >= r(gm).bottom - 1 && r(gn).top >= r(gs[0]).bottom - 1, stripIn: gs.every((x) => r(x).right <= r(q('.gs')).right + 1 && r(x).left >= r(q('.gs')).left - 1), h: q('.gh h1').textContent }; });
      ok(tag + ' G1 an arrow each side of the photo, a strip of all ' + nPhotos + ' photos below it, the shown one marked, "3 / ' + nPhotos + '"', g.pr && g.nx && g.n === nPhotos && g.on.join() === '2' && g.cnt === '3 / ' + nPhotos && g.beside && g.below && g.stripIn, JSON.stringify(g));
      ok(tag + ' G1 the footer: Enlarge Photo, Read About It, Continue Your Selection', g.cont.join('|') === 'Enlarge Photo|Read About It|Continue Your Selection', g.cont.join('|'));
      ok(tag + ' G2 nothing outside the stage on the single photo', !(await outside(p)).length, (await outside(p)).join('|'));
      await p.evaluate(() => { document.querySelector('#ddtv-experience').shadowRoot.querySelector('.gx.nx').click(); }); await p.waitForTimeout(450);
      ok(tag + ' G2 Next moves to photo 4', (await ev(p, () => window.__ddtvApp.S.at.i)) === 3);
      for (let k = 0; k < 4; k++) { await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelector('.gx.pr').click(); }); await p.waitForTimeout(450); }   /* 4 -> 3 -> 2 -> 1 -> wraps */
      ok(tag + ' G2 Prev wraps from the first photo to the last', (await ev(p, () => window.__ddtvApp.S.at.i)) === nPhotos - 1);   /* from photo 4: three steps back reach the first, the fourth wraps */
      await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelectorAll('.gs .gsb')[4].click(); }); await p.waitForTimeout(450);
      ok(tag + ' G2 a thumbnail of the strip opens that photo', (await ev(p, () => window.__ddtvApp.S.at.i)) === 4);
      await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; [...R.querySelectorAll('.gn .fb')].find((x) => /Continue/.test(x.textContent)).click(); }); await p.waitForTimeout(450);
      const st = await ev(p, () => window.__ddtvApp.S.at);
      ok(tag + ' G2 Continue Your Selection opens the first open step (size)', st.k === 'step' && st.role === 'size', JSON.stringify(st));
      if (size === 'desktop') { await go(p, { k: 'gal', i: 2 }); await (await p.$('#ddtv-experience')).screenshot({ path: path.join(OUT, (DP ? 'dp' : 'bo') + '-gallery.png') }); }
      /* ----- P1 a picture opens the gallery ----- */
      let found = null;
      for (let t = 0; t < 4 && !found; t++) for (let q = 0; q < 6 && !found; q++) {
        await go(p, { k: 'q', t, q, tab: 'qa' });
        const f = await ev(p, () => { const R = document.querySelector('#ddtv-experience').shadowRoot, e = R.querySelector('.qf .fig[data-gi]'); return e ? { gi: +e.getAttribute('data-gi'), chip: !!e.querySelector('.gz'), qt: (R.querySelector('.qt') || {}).textContent } : null; });
        if (f) found = Object.assign({ t, q }, f);
      }
      ok(tag + ' P1 a topic picture that is a gallery photo carries its Gallery chip', found && found.chip, JSON.stringify(found));
      if (found) {
        await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelector('.qf .fig[data-gi]>img').click(); }); await p.waitForTimeout(450);
        const at = await ev(p, () => window.__ddtvApp.S.at);
        ok(tag + ' P1 a click on the picture opens the gallery at that photo', at.k === 'gal' && at.i === found.gi, JSON.stringify(at));
        await p.evaluate(() => { document.querySelector('#ddtv-experience').shadowRoot.querySelector('[data-back]').click(); }); await p.waitForTimeout(450);
        const back = await ev(p, () => ({ at: window.__ddtvApp.S.at, qt: (document.querySelector('#ddtv-experience').shadowRoot.querySelector('.qt') || {}).textContent }));
        ok(tag + ' P1 Back returns to the same question', back.at.k === 'q' && back.at.t === found.t && back.at.q === found.q && back.qt === found.qt, JSON.stringify(back));
        await p.evaluate(() => { document.querySelector('#ddtv-experience').shadowRoot.querySelector('.qf .fig[data-gi] .gz').click(); }); await p.waitForTimeout(450);
        ok(tag + ' P1 the Gallery chip does the same', (await ev(p, () => window.__ddtvApp.S.at.i)) === found.gi);
      }
      /* ----- D1 Discover ----- */
      await go(p, { k: 'q', t: 0, q: 0, tab: 'qa' });
      const cmo = await ev(p, () => [...document.querySelector('#ddtv-experience').shadowRoot.querySelectorAll('.lc button')].map((x) => x.textContent.trim()).filter((x) => /Custom Made to Order/.test(x)).length);
      ok(tag + ' D1 Discover ' + (DP ? 'has no "Custom Made to Order" link' : 'keeps its "Custom Made to Order" link'), DP ? cmo === 0 : cmo === 1, cmo + '');
      /* ----- E1 Explore Deeper ----- */
      await go(p, { k: 'home' });
      const ed = await ev(p, () => { const R = document.querySelector('#ddtv-experience').shadowRoot, e = R.querySelector('.oac .fb.ed'), c = e && getComputedStyle(e), d = e && e.querySelector('.ec'), q = (x) => x.getBoundingClientRect();
        return e ? { t: e.textContent.trim(), bw: parseFloat(c.borderTopWidth), bg: c.backgroundColor, disc: !!d && getComputedStyle(d).borderRadius.indexOf('50%') >= 0, h: q(e).height, w: q(e).width, other: q(R.querySelector('.oac .fb.dk')).height } : null; });
      ok(tag + ' E1 Explore Deeper is outlined (border ' + (ed && ed.bw.toFixed(1)) + 'px at a 56-unit button, white) with a dark arrow disc, as tall as the film button', ed && ed.t === 'Explore Deeper' && ed.bw >= 1 && /255, 255, 255|251, 251, 239/.test(ed.bg) && ed.disc && Math.abs(ed.h - ed.other) < 8, JSON.stringify(ed));
      ok(tag + ' E1 nothing outside the stage on the Overview', !(await outside(p)).length, (await outside(p)).join('|'));
      if (size === 'desktop') await (await p.$('#ddtv-experience')).screenshot({ path: path.join(OUT, (DP ? 'dp' : 'bo') + '-overview.png') });
      /* ----- L3 the topic bar ----- */
      await go(p, { k: 'q', t: 1, q: 0, tab: 'qa' });
      const bar = await ev(p, () => { const R = document.querySelector('#ddtv-experience').shadowRoot; return [...R.querySelectorAll('.band .tb')].map((x) => x.textContent.trim()); });
      if (DP) {
        ok(tag + ' L3 the topic bar: Dual Plush Concept follows Why Dual Plush?; 11 topics + the Concept + View Gallery', bar.indexOf('Dual Plush Concept') === bar.indexOf('Why Dual Plush?') + 1 && bar.length === 13 && bar[12] === 'View Gallery', bar.join('|'));
        ok(tag + ' L3 the topic bar: every cell inside the stage, none clipped', !(await outside(p)).length && await ev(p, () => [...document.querySelector('#ddtv-experience').shadowRoot.querySelectorAll('.band .tb')].every((x) => x.scrollWidth <= x.clientWidth + 1 && x.scrollHeight <= x.clientHeight + 1)), (await outside(p)).join('|'));
        await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; [...R.querySelectorAll('.band .tb')].find((x) => x.textContent.trim() === 'Dual Plush Concept').click(); }); await p.waitForTimeout(450);
        const t8 = await ev(p, () => { const R = document.querySelector('#ddtv-experience').shadowRoot; return { kk: R.querySelector('.sh .kk').textContent, h1: R.querySelector('.sh h1').textContent }; });
        ok(tag + ' L3 the Dual Plush Concept section opens the layers screen', t8.kk === 'A CLOSER LOOK / 08' && t8.h1 === 'How Is Dual Plush Built?', JSON.stringify(t8));
      } else ok(tag + ' L3 the Original has no Dual Plush Concept section (12 cells, as before)', bar.length === 12 && bar.indexOf('Dual Plush Concept') < 0, bar.join('|'));
      if (DP) {
        /* ----- L1 / L2 the four selections ----- */
        await go(p, { k: 'study', i: 7 });
        const s = await ev(p, () => { const R = document.querySelector('#ddtv-experience').shadowRoot, t = (q) => [...R.querySelectorAll(q)];
          return { h2: t('.si.six h2').map((x) => x.textContent), items: t('.si.six li[data-it]').map((x) => x.getAttribute('data-it')), bands: t('.lyb .bd').map((x) => x.getAttribute('data-mk')), btn: t('.lyb button.mk').map((x) => x.getAttribute('data-mk')),
            echo: t('.lyb .mk.ek').map((x) => x.getAttribute('data-mk')), groups: t('.lyb .gl').map((x) => x.textContent), chips: t('.lyb .chs li').length, nat: (R.querySelector('.lyp') || {}).naturalWidth }; });
        ok(tag + ' L1 four selections in the order of the picture', s.h2.join('|') === 'Topper Cover|Latex Topper Core|Mattress Cover|Latex Mattress Core (7 Zones)' && s.items.join() === '01,02,03,04', s.h2.join('|'));
        ok(tag + ' L1 six bands (the two covers have two each), four numbers on buttons, two echoes (01, 03), two groups, five chips', s.bands.join() === '01,01,02,03,03,04' && s.btn.join() === '01,02,03,04' && s.echo.join() === '01,03' && s.groups.join('|') === 'Latex Topper|Latex Mattress' && s.chips === 5 && s.nat === 994, JSON.stringify(s));
        const cases = [['mouse over number 01', '.lyb button.mk[data-mk="01"]', 'bd:01,bd:01,echo:01,li:01,mk:01'], ['mouse over the second band of 01', '.lyb .bd[data-mk="01"]:nth-of-type(2)', 'bd:01,bd:01,echo:01,li:01,mk:01'], ['mouse over number 03', '.lyb button.mk[data-mk="03"]', 'bd:03,bd:03,echo:03,li:03,mk:03'],
          ['mouse over the entry 04', '.six li[data-it="04"]', 'bd:04,li:04,mk:04'], ['mouse over the core band 02', '.lyb .bd[data-mk="02"]', 'bd:02,li:02,mk:02']];
        for (const [what, sel, exp] of cases) { await over(p, sel); const got = await lit(p); ok(tag + ' L2 ' + what + ' lights ' + exp, got === exp, got); }
        await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelector('.lyb button.mk[data-mk="03"]').dispatchEvent(new MouseEvent('mouseout', { bubbles: true, composed: true })); });
        ok(tag + ' L2 leaving clears every light', (await lit(p)) === '', await lit(p));
        await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelector('.six li[data-it="03"]').click(); });
        ok(tag + ' L2 a touch on the entry 03 lights both its bands and numbers', (await lit(p)) === 'bd:03,bd:03,echo:03,li:03,mk:03', await lit(p));
        const lay = await ev(p, () => { const R = document.querySelector('#ddtv-experience').shadowRoot, clip = [];
          R.querySelectorAll('.si.six li').forEach((li) => { if (li.scrollHeight > li.clientHeight + 1) clip.push('li ' + li.getAttribute('data-it')); });
          R.querySelectorAll('.lyb .chs li').forEach((li) => { if (li.scrollHeight > li.clientHeight + 1 || li.scrollWidth > li.clientWidth + 1) clip.push('chip ' + li.textContent); });
          const cta = R.querySelector('.sic .cta').getBoundingClientRect(), last = R.querySelector('.si.six li:last-child').getBoundingClientRect(); if (last.bottom > cta.top + 1) clip.push('the last entry runs into the button'); return clip; });
        ok(tag + ' L1 nothing clipped, nothing outside the stage on A Closer Look 08', !lay.length && !(await outside(p)).length, lay.join('|') + (await outside(p)).join('|'));
        if (size !== 'tablet-landscape') await (await p.$('#ddtv-experience')).screenshot({ path: path.join(OUT, 'layers-' + size + '.png') });
        /* ----- L4 Combined Comfort ----- */
        for (const [t, q] of [[1, 2], [7, 1]]) {
          await go(p, { k: 'q', t, q, tab: 'qa' });
          const c = await ev(p, () => { const R = document.querySelector('#ddtv-experience').shadowRoot, tt = (x) => [...R.querySelectorAll(x)];
            return { btn: tt('.lyc .lyi').map((x) => x.textContent.replace(/\s+/g, ' ').trim()), bands: tt('.lyc .bd').length, echo: tt('.lyc .mk.ek').length, old: tt('.qf .fig').length, row: tt('.row .fb').map((x) => x.textContent.trim()), qt: R.querySelector('.qt').textContent,
              clip: tt('.lyc .lyi').filter((x) => x.scrollHeight > x.clientHeight + 1 || x.scrollWidth > x.clientWidth + 1).length }; });
          ok(tag + ' L4 Combined Comfort (' + t + '.' + q + '): the picture with four buttons, six bands, two echoes, no second picture, the row as before', c.btn.join('|') === '01Topper Cover|02Latex Topper Core|03Mattress Cover|04Latex Mattress Core (7 Zones)' && c.bands === 6 && c.echo === 2 && c.old === 0 && /^View Gallery/.test(c.row[0]) && !c.clip, JSON.stringify(c));
          await over(p, '.lyc .lyi[data-mk="03"]'); const got = await lit(p);
          ok(tag + ' L4 (' + t + '.' + q + ') the button 03 lights both mattress-cover bands and both numbers', got === 'bd:03,bd:03,btn:03,echo:03,mk:03', got);
          await over(p, '.lyc .bd[data-mk="02"]'); const g2 = await lit(p);
          ok(tag + ' L4 (' + t + '.' + q + ') the core band 02 lights its button', g2 === 'bd:02,btn:02,mk:02', g2);
          ok(tag + ' L4 (' + t + '.' + q + ') nothing outside the stage', !(await outside(p)).length, (await outside(p)).join('|'));
          if (size === 'desktop' && t === 1) await (await p.$('#ddtv-experience')).screenshot({ path: path.join(OUT, 'combined-comfort.png') });
        }
        await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; [...R.querySelectorAll('.tab')].find((x) => /Deep Dive/.test(x.textContent)).click(); }); await p.waitForTimeout(450);
        ok(tag + ' L4 the Deep Dive of Combined Comfort is as it was (no compact board there)', (await ev(p, () => document.querySelector('#ddtv-experience').shadowRoot.querySelectorAll('.lyc').length)) === 0);
      } else {
        await go(p, { k: 'study', i: 6 });
        const s7 = await ev(p, () => { const R = document.querySelector('#ddtv-experience').shadowRoot; return R.querySelectorAll('.sn nav button').length + '/' + !!R.querySelector('.lyb') + '/' + R.querySelectorAll('.si.six').length; });
        await go(p, { k: 'q', t: 1, q: 2, tab: 'qa' }); const lq = await ev(p, () => document.querySelectorAll('x').length + document.querySelector('#ddtv-experience').shadowRoot.querySelectorAll('.lyc').length);
        ok(tag + ' Y8 the Original: seven Closer Looks, no layers board, no compact board, ' + nPhotos + ' photos', s7 === '7/false/0' && lq === 0, s7 + ' ' + lq);
      }
      ok(tag + ' no script error', !p.errs.length, p.errs.join('|'));
      await ctx.close();
    }
  }

  /* ---------------- the Classic View ---------------- */
  const live = fs.readFileSync(path.join(KIT, '2-LIVE-775209252-product-description.html'), 'utf8'), prev = fs.readFileSync(path.join(KIT, 'ROLLBACK-775209252-product-description.html'), 'utf8');
  const man = JSON.parse(fs.readFileSync(path.join(KIT, 'release-manifest.json'), 'utf8'));
  const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
  ok('Z1 the rollback is Revision 19.5\'s description, byte for byte', sha(prev) === sha(fs.readFileSync(path.join(OLD, '2-LIVE-775209252-product-description.html'), 'utf8')) && sha(prev) === 'f67f50fcc5407976ffcab3300181f5d1227f2b78c764653fb3a7a0da0641101c');
  /* undo the four changes and compare */
  const iB = live.indexOf('<div class="bdp-row dd-lay" id="bdp-p-why-layers">'), iE = live.indexOf('<div class="bdp-row" id="bdp-p-why-between">'), oB = prev.indexOf('<div class="bdp-row dd-lay" id="bdp-p-why-layers">'), oE = prev.indexOf('<div class="bdp-row" id="bdp-p-why-between">');
  let t = live.slice(0, iB) + prev.slice(oB, oE) + live.slice(iE);
  const c0 = t.indexOf('\n/* Revision 19.6: Dual Plush Concept'), c1 = t.lastIndexOf('</style>'), o0 = prev.indexOf('\n/* Revision 19.5: How Is Dual Plush Built?'), o1 = prev.lastIndexOf('</style>');
  t = t.slice(0, c0) + prev.slice(o0, o1) + t.slice(c1);
  const comp = t.match(/<div class="bdp-vis"><div class="dd-lay dd-lay-c">[\s\S]*?<\/ol><\/div><\/div><\/div>/);
  t = t.replace(comp ? comp[0] : '@@', '<div class="bdp-vis"><div class="bdp-art" data-dd-art="w:layers"></div></div>').replace('data-dd-compact="1">Interactive View</a>', 'data-dd-compact="1">Compact Module</a>').replace(man.tv, man.replaces);
  ok('Z1 the description is Revision 19.5\'s with exactly the pointer, the block, its CSS, the Combined Comfort row and the link\'s name changed', t === prev, 'lengths ' + t.length + ' / ' + prev.length);
  ok('Z1 the pointer names the new television file once and no longer the old one', live.split(man.tv).length === 2 && live.indexOf(man.replaces) < 0);
  ok('Z1 characters and sha256 are the manifest\'s', live.length === man.description.live.characters && sha(live) === man.description.live.sha256);
  const blk = live.slice(iB, iE), cc = live.slice(live.indexOf('id="bdp-p-why-combined"'), live.indexOf('id="bdp-p-why-confidence"'));
  const cnt = (s, re) => (s.match(re) || []).length;
  ok('Z2 the block: four entries, six bands, six numbers (two echoes), two group names, five chips, the section is called Dual Plush Concept', cnt(blk, /<li tabindex="0">/g) === 4 && cnt(blk, /class="lay-b lay-b\d"/g) === 6 && cnt(blk, /class="lay-p lay-p\d/g) === 6 && cnt(blk, /lay-e"/g) === 2 &&
    cnt(blk, /class="lay-gl"/g) === 2 && cnt(blk.match(/<ul class="lay-chips">(.*?)<\/ul>/)[1], /<li>/g) === 5 && /<p class="bdp-k">Dual Plush Concept<\/p>/.test(blk));
  ok('Z2 the entries are the four selections, in the television\'s words', ['Topper Cover', 'Latex Topper Core', 'Mattress Cover', 'Latex Mattress Core (7 Zones)', 'on top and underneath', 'around the core at the base and sides'].every((x) => blk.includes(x)) && !/Topper Base Cover|Mattress Outer Cover|Mattress Top Cover/.test(live));
  ok('Z2 Combined Comfort holds the compact copy (four entries, six bands, no description lines shown), and no old drawing', cnt(cc, /<li tabindex="0">/g) === 4 && cnt(cc, /class="lay-b lay-b\d"/g) === 6 && cc.includes('dd-lay-c') && !cc.includes('w:layers') && /\.dd-lay-c \.lay-d\{display:none/.test(live));
  ok('Z2 no script, no input, no label, no hash link, no handler in the block or the copy', !/<script|<input|<label|href="#|onclick|javascript:/i.test(blk + cc.slice(cc.indexOf('dd-lay-c'))));
  ok('Z2 the picture (block, copy, carousel) is on the media host with its hashed name and its size', /<img src="https:\/\/media\.divinedunlop\.com\/ddtv\/v3-layers-[0-9a-f]{20}\.webp" alt="[^"]+" width="994" height="740"/.test(blk) && cnt(live, /v3-layers-[0-9a-f]{20}\.webp/g) === 3);
  ok('Z5 the carousel is unchanged: 13 slides, 13 dots, "13 pictures"', cnt(live, /class="dd-gal__s/g) === 13 && cnt(live, /class="dd-gal__dot/g) === 13 && live.includes('<strong>13</strong> pictures'));
  ok('Z6 the Classic View\'s link to the Interactive View says "Interactive View" (it read "Compact Module")', live.includes('data-dd-compact="1">Interactive View</a>') && !live.includes('Compact Module'));
  const page = '<!doctype html><meta charset=utf-8><body style="margin:0;background:#fff">' + live.replace(/https:\/\/media\.divinedunlop\.com\/ddtv\//g, 'file://' + path.join(PREV, 'botanic-dual-plush') + '/');
  const pf = path.join(OUT, 'classic-page.html'); fs.writeFileSync(pf, page);
  for (const [name, w] of [['1000', 1000], ['700', 700], ['390', 390]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, hasTouch: w < 500 }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.route('**/*', (r) => (/^(file|data):/.test(r.request().url()) ? r.continue() : r.abort()));
    await p.goto('file://' + pf); await p.waitForTimeout(500);
    for (const [label, sel] of [['block', '#bdp-p-why-layers'], ['Combined Comfort', '#bdp-p-why-combined']]) {
      const el = await p.$(sel); await el.scrollIntoViewIfNeeded();
      const m = await p.evaluate((s) => { const e = document.querySelector(s), q = e.getBoundingClientRect(), bad = [];
        e.querySelectorAll('.lay-box, .lay-box *').forEach((x) => { const z = x.getBoundingClientRect(); if (z.width && (z.right > q.right + 1 || z.left < q.left - 62)) bad.push(x.className); });
        const clip = [...e.querySelectorAll('.lay-ol>li')].filter((li) => li.scrollHeight > li.clientHeight + 1).length, gl = [...e.querySelectorAll('.lay-gl')], rg = gl.map((g) => { const r = document.createRange(); r.selectNodeContents(g); return r.getBoundingClientRect(); });
        if (rg.length > 1 && rg[0].bottom > rg[1].top) bad.push('the two group names overlap');
        return { sw: document.documentElement.scrollWidth, w: window.innerWidth, bad: [...new Set(bad)].slice(0, 5), clip, imgw: e.querySelector('.lay-box>img').getBoundingClientRect().width }; }, sel);
      ok('Z4 ' + name + ' px, ' + label + ': no horizontal overflow, no clipped entry, the picture ' + Math.round(m.imgw) + ' px wide', m.sw <= m.w + 1 && !m.bad.length && !m.clip && m.imgw > 140, JSON.stringify(m));
      const col = (s, pr) => p.evaluate(([x, y]) => getComputedStyle(document.querySelector(x))[y], [s, pr]);
      const b3 = sel + ' .lay-b3', e3 = sel + ' .lay-ol>li:nth-child(3)';
      const restBands = [await p.evaluate((s) => [...document.querySelectorAll(s + ' .lay-b3')].map((x) => getComputedStyle(x).boxShadow).join('|'), sel)][0];
      if (w >= 500) await p.hover(e3); else await p.click(e3);
      await p.waitForTimeout(260);
      const on = await p.evaluate((s) => ({ bands: [...document.querySelectorAll(s + ' .lay-b3')].map((x) => getComputedStyle(x).boxShadow !== 'none'), pins: [...document.querySelectorAll(s + ' .lay-p3')].map((x) => getComputedStyle(x).backgroundColor), other: getComputedStyle(document.querySelector(s + ' .lay-b4')).boxShadow }), sel);
      ok('Z3 ' + name + ' px, ' + label + ': ' + (w >= 500 ? 'hover' : 'a touch') + ' on entry 03 lights both its bands and both its numbers, and no other band', !/[1-9]/.test(restBands.replace(/none/g, '')) && on.bands.length === 2 && on.bands.every(Boolean) && new Set(on.pins).size === 1 && on.other === 'none', JSON.stringify(on) + ' rest ' + restBands);
      if (w >= 500) {
        await p.hover(sel + ' .lay-b1:nth-of-type(2)'); await p.waitForTimeout(260);
        const e1 = await col(sel + ' .lay-ol>li:nth-child(1)', 'backgroundColor'), e2 = await col(sel + ' .lay-ol>li:nth-child(2)', 'backgroundColor');
        ok('Z3 ' + name + ' px, ' + label + ': hover on the first topper-cover band lights entry 01 only', e1 !== e2, e1 + ' / ' + e2);
        await p.focus(sel + ' .lay-ol>li:nth-child(4)'); await p.mouse.move(2, 2); await p.waitForTimeout(260);
        ok('Z3 ' + name + ' px, ' + label + ': keyboard focus on entry 04 lights its band', (await col(sel + ' .lay-b4', 'boxShadow')) !== 'none');
        await el.screenshot({ path: path.join(OUT, 'classic-' + (label === 'block' ? 'block' : 'combined') + '-' + name + '.png') });
      }
    }
    ok('Z4 ' + name + ' px: no script error', !errs.length, errs.join('|'));
    await ctx.close();
  }
  await b.close();
  const bad = results.filter((r) => !r.ok); console.log(results.length - bad.length + ' of ' + results.length + ' Revision 19.6 checks passed'); if (bad.length) process.exit(1);
})().catch((e) => { console.error(e); process.exit(2); });
