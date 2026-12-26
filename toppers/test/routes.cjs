// screenshots of every screen: node routes.cjs <key> <url> <outdir> [width height] [only]
const { chromium } = require('playwright'); const C = require('../standard/data/' + process.argv[2] + '.C.json');
const R = [['home', { k: 'home', ht: 0 }], ['home1', { k: 'home', ht: 1 }], ['home2', { k: 'home', ht: 2 }]];
C.topics.forEach((t, ti) => t.qs.forEach((q, qi) => { R.push([`q${ti}-${qi}`, { k: 'q', t: ti, q: qi, tab: 'qa' }]); q.dd.forEach((d, p) => R.push([`q${ti}-${qi}-d${p}`, { k: 'q', t: ti, q: qi, tab: 'dd', p }])); }));
C.studies.forEach((s, i) => R.push(['study' + i, { k: 'study', i }]));
C.model.steps.map((s) => s.role).forEach((r) => R.push(['step-' + r, { k: 'step', role: r }]));
R.push(['review', { k: 'review' }], ['fit', { k: 'fit' }], ['gal', { k: 'gal', i: -1 }], ['gal1', { k: 'gal', i: 1 }], ['big0', { k: 'big', i: 0 }], ['all0', { k: 'all', p: 0 }], ['all1', { k: 'all', p: 1 }]);
if (C.model.film) R.push(['film', { k: 'film' }]);
(async () => { const [url, out, w, h, only] = process.argv.slice(3); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +(w || 1440), height: +(h || 1000) } }); const errs = [], bad = [];
  p.on('pageerror', (e) => errs.push('pageerror ' + e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/CORS|ERR_FAILED|Failed to load/.test(m.text())) errs.push(m.text()); });
  await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1000); const re = only ? new RegExp(only) : null;
  for (const [n, r] of R) { if (re && !re.test(n)) continue; await p.evaluate((x) => window.__ddtvApp.go(x), r); await p.waitForTimeout(350);
    const f = await p.evaluate(() => { const o = [], r = document.getElementById('ddtv-experience').shadowRoot, vis = (e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
      const st = r.querySelector('#st').getBoundingClientRect(); const seen = {};
      r.querySelectorAll('#mn img,#rt img').forEach((i) => { if (!vis(i)) return; if (i.complete && !i.naturalWidth) o.push('broken ' + i.src); if (!i.closest('.gs,.gg,.gm')) { const k = i.getAttribute('src'); if (seen[k]) o.push('same picture twice: ' + k.slice(-34)); seen[k] = 1; } });
      r.querySelectorAll('#mn button,#mn p,#mn h1,#mn h2,#mn li,#mn td,#mn th,#rt button,#rt p').forEach((e) => { if (!vis(e)) return; const b = e.getBoundingClientRect(); if (b.right > st.right + 2 || b.bottom > st.bottom + 2 || b.left < st.left - 2) o.push('outside the stage: ' + e.className + ' ' + (e.textContent || '').slice(0, 40)); if (e.scrollWidth > e.clientWidth + 3 && getComputedStyle(e).display !== 'inline' && !/\bhot\b/.test(e.className)) o.push('text wider than its box: ' + e.className + ' ' + (e.textContent || '').slice(0, 40)); });
      const txt = [...r.querySelectorAll('.cc .qt,.cc .qf,.cc .row,.cc .lead,.cc .part,.cc .body,.cc .ft,.si,.sic .cta,.fi section,.m-fit .ft,.fc,.hold,.gl2,.slk,.sbody,.m-step .ft,.m-step .slk,.m-step .lnks,.m-step .lv,.m-step .fb,.dpg,.dn,.ovt .otx,.ovt .oac,.ovt .olk')].filter(vis);
      for (let i = 0; i < txt.length; i++) for (let j = i + 1; j < txt.length; j++) { const A = txt[i], B = txt[j]; if (A.contains(B) || B.contains(A)) continue; const a = A.getBoundingClientRect(), c = B.getBoundingClientRect(); const y = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top), x = Math.min(a.right, c.right) - Math.max(a.left, c.left); if (x > 3 && y > 3) o.push('overlap ' + (A.className || A.tagName) + ' / ' + (B.className || B.tagName) + ' ' + Math.round(y)); }
      return o; });
    f.forEach((x) => bad.push(n + ': ' + x)); if (out !== '-') await (await p.$('#ddtv-experience')).screenshot({ path: out + '/' + n + '.png' }); }
  console.log('screens', R.length, '| layout findings', bad.length); bad.forEach((x) => console.log('  ' + x)); console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close(); })();
