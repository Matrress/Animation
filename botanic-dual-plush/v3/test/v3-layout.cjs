/* Revision 19, layout checks: every screen of both models on desktop 1560 x 1100, tablet landscape 1180 x 820 and tablet portrait 820 x 1180.
   node v3/test/v3-layout.cjs <preview-dir> <shots-dir>
     L1  tablet portrait uses its own composition (.pt, 1166 units wide); desktop and landscape do not
     L2  nothing lies outside the stage
     L3  no words spill out of their own button or card
     L4  in portrait the text is larger than the 1560 frame scaled to the same width (the reading size of a topic's lead)
     L5  in portrait Your Selection sits under the screen, with all its steps, the price and Add to Bag in view of the stage
   Revision 19.1: L6 every choice step says how to choose (sizes as tick tiles), L7/L8 depth and firmness are dark buttons, each of its own colour and edge,
     white words, rounded corners; L9 the fabrics show their texture tiles and the Dual Plush finish its two drawings; L10 the Your Selection photo is whole */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const [PREV, SHOTS] = process.argv.slice(2);
const SIZES = { desktop: [1560, 1100], 'tablet-landscape': [1180, 820], 'tablet-portrait': [820, 1180] };
const SCREENS = [['home', { k: 'home' }], ['topic', { k: 'q', t: 1, q: 0, tab: 'qa' }], ['deep', { k: 'q', t: 1, q: 0, tab: 'dd', p: 0 }], ['gallery', { k: 'gal', i: -1 }],
  ['photo', { k: 'gal', i: 0 }], ['fit', { k: 'fit' }], ['film', { k: 'film' }], ['size', { k: 'step', role: 'size' }], ['depth', { k: 'step', role: 'depth' }],
  ['firmness', { k: 'step', role: 'firmness' }], ['cover', { k: 'step', role: 'cover' }], ['review', { k: 'review' }], ['all', { k: 'all', p: 0 }], ['all-2', { k: 'all', p: 1 }],
  ['closer', { k: 'study', i: 0 }], ['research', { k: 'research' }]];
const results = [];
function ok(name, cond, note) { results.push({ name, ok: !!cond, note: note || '' }); if (!cond) console.log('  FAIL ' + name + (note ? ' (' + note + ')' : '')); }

(async () => {
  fs.mkdirSync(SHOTS, { recursive: true });
  const b = await chromium.launch();
  for (const model of ['botanic-dual-plush', 'botanic']) {
    for (const [size, [w, h]] of Object.entries(SIZES)) {
      const tag = model + ' ' + size;
      console.log(tag);
      const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: size !== 'desktop' });
      const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
      await p.route('**/*', (r) => (r.request().url().startsWith('file://') || /fontshare/.test(r.request().url()) ? r.continue() : r.abort()));
      await p.goto('file://' + path.join(PREV, model, 'index.html'));
      await p.waitForSelector('#ddtv-experience'); await p.waitForTimeout(1400);
      /* a choice in every step, so the cards show their prices and Your Selection its values */
      await p.evaluate(() => window.__ddtvApp.go({ k: 'step', role: 'size' }));
      await p.evaluate(() => document.querySelector('#ddtv-experience').shadowRoot.querySelectorAll('[data-pick=size]')[4].click()); await p.waitForTimeout(900);
      for (const [name, at] of SCREENS) {
        await p.evaluate((a) => window.__ddtvApp.go(a), at); await p.waitForTimeout(450);
        const r = await p.evaluate(() => {
          const R = document.querySelector('#ddtv-experience').shadowRoot, st = R.querySelector('#st').getBoundingClientRect(), out = [], spill = [];
          R.querySelectorAll('#st *').forEach((e) => {
            const q = e.getBoundingClientRect(); if (!q.width || !q.height || e.closest('#ov[hidden],[hidden]')) return;
            if (q.right > st.right + 1.5 || q.bottom > st.bottom + 1.5 || q.left < st.left - 1.5) out.push((e.className && e.className.baseVal === undefined ? e.className : e.tagName) + '');
          });
          R.querySelectorAll('#mn button, #mn a, #rt button').forEach((btn) => {
            const q = btn.getBoundingClientRect(); if (!q.width) return;
            btn.querySelectorAll('b, span, em').forEach((c) => { const z = c.getBoundingClientRect(); if (!z.width || !z.height) return;
              if (z.top < q.top - 2 || z.bottom > q.bottom + 2 || z.left < q.left - 2 || z.right > q.right + 2) spill.push((btn.className || '') + ' > ' + c.tagName + ' "' + c.textContent.trim().slice(0, 24) + '"'); });
          });
          const lead = R.querySelector('.lead, .otx');
          return { pt: R.querySelector('#v3').classList.contains('pt'), out: [...new Set(out)].slice(0, 5), spill: [...new Set(spill)].slice(0, 5), lead: lead ? parseFloat(getComputedStyle(lead).fontSize) : 0,
            rt: (() => { const t = R.querySelector('#rt'); if (t.hidden) return null; const q = t.getBoundingClientRect(), m = R.querySelector('#mn').getBoundingClientRect(); return { below: q.top >= st.top + 0.9 * (m.height), steps: t.querySelectorAll('.yr').length, bag: !!t.querySelector('.bag'), inside: q.bottom <= st.bottom + 1 }; })() };
        });
        ok(tag + ' ' + name + ' L1 the ' + (size === 'tablet-portrait' ? 'upright' : 'wide') + ' composition', r.pt === (size === 'tablet-portrait'));
        ok(tag + ' ' + name + ' L2 nothing outside the stage', !r.out.length, r.out.join(' | '));
        ok(tag + ' ' + name + ' L3 no words spill out of their button', !r.spill.length, r.spill.join(' | '));
        if (size === 'tablet-portrait' && (name === 'home' || name === 'topic')) ok(tag + ' ' + name + ' L4 the reading size is larger than the wide frame shrunk (' + r.lead.toFixed(1) + ' px)', r.lead > 20 * (820 / 1560) * 1.25, String(r.lead));
        if (size === 'tablet-portrait' && r.rt) ok(tag + ' ' + name + ' L5 Your Selection under the screen, complete', r.rt.below && r.rt.steps === 4 && r.rt.bag && r.rt.inside, JSON.stringify(r.rt));
        if (size === 'tablet-portrait' || name === 'cover') await (await p.$('#ddtv-experience')).screenshot({ path: path.join(SHOTS, model + '-' + size + '-' + name + '.png') });
      }
      /* Revision 19.1 (the owner, 15 Dec): the choice steps read as buttons to tap */
      const steps = {};
      for (const role of ['size', 'depth', 'firmness', 'cover']) {
        await p.evaluate((r) => window.__ddtvApp.go({ k: 'step', role: r }), role); await p.waitForTimeout(400);
        steps[role] = await p.evaluate(() => {
          const R = document.querySelector('#ddtv-experience').shadowRoot, bg = (e) => getComputedStyle(e).backgroundImage + '|' + getComputedStyle(e).backgroundColor;
          const lum = (c) => { const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/.exec(c) || [0, 255, 255, 255]; return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255; };
          const lt = [...R.querySelectorAll('.lv')];
          const parts = lt.every((e, n) => e.querySelectorAll('.dots s').length === n + 1 && e.querySelectorAll('.lvb s').length === lt.length && e.querySelectorAll('.lvb s.f').length === n + 1);
          return { how: !!R.querySelector('.how') && R.querySelector('.how').textContent.includes('Tap'),
            lt: lt.length, parts, light: lt.filter((e) => !e.classList.contains('on')).every((e) => lum(getComputedStyle(e).backgroundColor) > 0.9),
            dark: lt.filter((e) => e.classList.contains('on')).every((e) => lum(getComputedStyle(e).backgroundColor) < 0.35 && lum(getComputedStyle(e.querySelector('b')).color) > 0.9),
            on: lt.filter((e) => e.classList.contains('on')).length, plain: lt.every((e) => !/(rgb\([^)]*\) )?0px 0px/.test(getComputedStyle(e).boxShadow)),
            round: lt.every((e) => { const r = parseFloat(getComputedStyle(e).borderTopLeftRadius); return r > 8 && r < e.getBoundingClientRect().height / 2; }),
            inside: lt.every((e) => { const b = e.getBoundingClientRect(); return [...e.querySelectorAll('b,span.rg,.pr,.tag')].every((x) => { const q = x.getBoundingClientRect(); return !q.width || (q.left >= b.left - 1 && q.right <= b.right + 1 && q.bottom <= b.bottom + 1 && q.top >= b.top - 1); }); }),
            sw: [...R.querySelectorAll('.cc.fab .sw')].filter((e) => /covers\/[a-z-]+-cover-texture\.webp/.test(getComputedStyle(e).backgroundImage)).length,
            fdr: [...R.querySelectorAll('.cc.fdr .fd svg')].filter((e) => e.querySelector('path')).length,
            zt: R.querySelectorAll('.zt .rd').length };
        });
      }
      for (const role of ['depth', 'firmness']) {
        await p.evaluate((r) => window.__ddtvApp.go({ k: 'step', role: r }), role); await p.waitForTimeout(300);
        await p.evaluate(() => { document.querySelector('#ddtv-experience').shadowRoot.querySelectorAll('.lv:not(.spec)')[1].click(); }); await p.waitForTimeout(1800);
        await p.evaluate((r) => window.__ddtvApp.go({ k: 'step', role: r }), role); await p.waitForTimeout(400);
        steps[role].sel = await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot, on = [...R.querySelectorAll('.lv.on')]; const lum = (c) => { const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/.exec(c); return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255; };
          return { n: on.length, bgDark: on.length === 1 && lum(getComputedStyle(on[0]).backgroundColor) < 0.35, white: on.length === 1 && lum(getComputedStyle(on[0].querySelector('b')).color) > 0.9, dotsWhite: on.length === 1 && lum(getComputedStyle(on[0].querySelector('.dots s')).backgroundColor) > 0.9 }; });
      }
      for (const role of ['depth', 'firmness', 'cover']) {
        await p.evaluate((r) => window.__ddtvApp.go({ k: 'step', role: r }), role); await p.waitForTimeout(400);
        const ov = await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; const hit = [];
          const txt = [...R.querySelectorAll('.dn h2,.dn p,.dr .lv,.fc .lv,.cv .cc,.gl2 *,.inp')]; const btns = [...R.querySelectorAll('.ft .fb,.m-step .fb,.row .fb,.ft .lk,.rowl')].filter((x) => !x.closest('.dn'));
          txt.forEach((x) => { const a = x.getBoundingClientRect(); if (!a.width) return; btns.forEach((y) => { const b = y.getBoundingClientRect(); if (!b.width || x.contains(y) || y.contains(x)) return; if (a.left < b.right - 2 && a.right > b.left + 2 && a.top < b.bottom - 2 && a.bottom > b.top + 2) hit.push((x.className || x.tagName) + ' x ' + (y.className || y.tagName)); }); });
          return hit; });
        ok(tag + ' L11 ' + role + ': the choices and their text never run under a button', !ov.length, ov.slice(0, 4).join(' | '));
      }
      const ph = await p.evaluate(() => { const i = document.querySelector('#ddtv-experience').shadowRoot.querySelector('.yph img'); if (!i) return null; const q = i.getBoundingClientRect(), f = getComputedStyle(i).objectFit, nat = i.naturalWidth / i.naturalHeight, box = q.width / q.height;
        return { f, nat, box, whole: f === 'contain' || Math.abs(nat - box) / nat < 0.08 }; });
      ok(tag + ' L6 every choice step says how to choose', ['size', 'depth', 'firmness', 'cover'].every((r) => steps[r].how), JSON.stringify(Object.keys(steps).map((r) => r + ':' + steps[r].how)));
      ok(tag + ' L6 the sizes are tiles with a tick mark', steps.size.zt >= 10, String(steps.size.zt));
      const nD = model === 'botanic' ? 3 : 2, nF = model === 'botanic' ? 4 : 3;
      for (const [role, n, L] of [['depth', nD, 'L7'], ['firmness', nF, 'L8']]) {
        const x = steps[role];
        ok(tag + ' ' + L + ' each ' + role + ' is a light level tile: dots, bar, rounded, no glow, words inside', x.lt === n && x.parts && x.light && x.plain && x.round && x.inside, JSON.stringify(x));
        ok(tag + ' ' + L + ' the chosen ' + role + ' is the one dark tile with white words, dots and bar', x.sel && x.sel.n === 1 && x.sel.bgDark && x.sel.white && x.sel.dotsWhite, JSON.stringify(x.sel));
      }
      ok(tag + ' L9 every fabric shows its own texture tile (Revision 18 pictures)', steps.cover.sw === 4, String(steps.cover.sw));
      if (model === 'botanic-dual-plush') ok(tag + ' L9 the finish shows the two Revision 18 drawings', steps.cover.fdr === 2, String(steps.cover.fdr));
      ok(tag + ' L10 the photo of Your Selection is whole, not cropped', ph && ph.whole, JSON.stringify(ph));
      ok(tag + ' Z no page errors', !errs.length, errs.slice(0, 3).join(' | '));
      await ctx.close();
    }
  }
  await b.close();
  const fails = results.filter((r) => !r.ok);
  fs.writeFileSync(path.join(SHOTS, 'layout-results.json'), JSON.stringify(results, null, 1));
  console.log(`${results.length - fails.length} of ${results.length} layout checks passed`);
  process.exit(fails.length ? 1 : 0);
})();
