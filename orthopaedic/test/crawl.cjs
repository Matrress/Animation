// Click every control on every screen of the TV: each must change the screen, open a link, or be a known passive control.
const { chromium } = require('playwright');
const C = require('../standard/data/orthopaedic.C.json');
const R = [{ k: 'home' }];
C.topics.forEach((t, ti) => t.qs.forEach((q, qi) => { R.push({ k: 'q', t: ti, q: qi, tab: 'qa' }); R.push({ k: 'q', t: ti, q: qi, tab: 'dd', p: 0 }); }));
for (let i = 0; i < C.studies.length; i++) R.push({ k: 'study', i });
['size', 'depth', 'cover'].forEach((role) => R.push({ k: 'step', role }));
R.push({ k: 'review' }, { k: 'fit' }, { k: 'firm' }, { k: 'research' }, { k: 'gal', i: -1 }, { k: 'big', i: 0 }, { k: 'all', p: 0 }, { k: 'all', p: 1 });
const SH = +(process.argv[3] || 0), NS = +(process.argv[4] || 1);
(async () => {
  const url = process.argv[2]; const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 1000 } })).newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { window.__opened = []; window.open = (u, t, f) => { window.__opened.push(u + ' ' + t + ' ' + f); return null; }; });
  await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  const snap = () => p.evaluate(() => { const r = document.getElementById('ddtv-experience').shadowRoot; return r.innerHTML.length + ':' + [...r.querySelectorAll('*')].filter((e) => e.className && /\bon\b|active|open|sel/.test(String(e.className))).length + ':' + (r.querySelector('.v3, main, .stage') || r).innerText.slice(0, 400) + JSON.stringify(window.__ddtvApp.S.route || '') + document.querySelectorAll('.details-product-option select').length + [...document.querySelectorAll('.details-product-option select')].map((s) => s.selectedIndex).join(); });
  let total = 0; const dead = [], opened = [], links = new Set(); const seen = new Set();
  for (const [ri, r] of R.entries()) { if (ri % NS !== SH) continue;
    await p.evaluate((x) => window.__ddtvApp.go(x), r); await p.waitForTimeout(600);
    const n = await p.evaluate(() => { const r = document.getElementById('ddtv-experience').shadowRoot; const els = [...r.querySelectorAll('button, a, [role=button], [data-mk], [data-it], .fig[data-gi], summary')].filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 && !e.closest('[data-bag]') && !e.matches('[data-bag]'); }); els.forEach((e, i) => e.setAttribute('data-qa', i)); return els.length; });
    for (let i = 0; i < n; i++) {
      await p.evaluate((x) => window.__ddtvApp.go(x), r); await p.waitForTimeout(250);
      const info = await p.evaluate((i) => { const e = document.getElementById('ddtv-experience').shadowRoot.querySelector(`[data-qa="${i}"]`); if (!e) { const r = document.getElementById('ddtv-experience').shadowRoot; const els = [...r.querySelectorAll('button, a, [role=button], [data-mk], [data-it], .fig[data-gi], summary')].filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 && !e.closest('[data-bag]') && !e.matches('[data-bag]'); }); const x = els[i]; if (!x) return null; x.setAttribute('data-qa', i); return { t: (x.innerText || x.getAttribute('aria-label') || x.tagName).trim().slice(0, 50), href: x.getAttribute('href') }; } return { t: (e.innerText || e.getAttribute('aria-label') || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 50), href: e.getAttribute('href') }; }, i);
      if (!info) continue; const key = JSON.stringify(r) + '|' + info.t; if (seen.has(key)) continue; seen.add(key);
      const before = await snap(); const o0 = await p.evaluate(() => window.__opened.length);
      await p.evaluate((i) => { const e = document.getElementById('ddtv-experience').shadowRoot.querySelector(`[data-qa="${i}"]`); if (e) { if (e.tagName === 'A') e.addEventListener('click', (ev) => ev.preventDefault(), { once: true }); e.click(); } }, i);
      await p.waitForTimeout(350); total++;
      const cls = await p.evaluate(() => document.documentElement.className);
      if (/classic/.test(cls)) { opened.push(info.t + ' -> Classic View'); await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200); continue; }
      const after = await snap(); const o1 = await p.evaluate(() => window.__opened.slice(-1)[0]);
      const op = (await p.evaluate(() => window.__opened.length)) > o0;
      if (info.href && /^https?:/.test(info.href)) links.add(info.href);
      console.log('CLICK', JSON.stringify(r), '::', info.t, op ? 'OPEN' : (before === after ? 'SAME' : 'CHANGED'));
      if (op) opened.push(info.t + ' -> ' + o1);
      else if (before === after && !(info.href && /^https?:/.test(info.href))) dead.push(JSON.stringify(r) + ' :: ' + info.t);
    }
  }
  console.log('html class at start', await p.evaluate(() => document.documentElement.className));
  console.log('screens', R.length, 'controls clicked', total);
  console.log('window.open:', [...new Set(opened)].join('\n  '));
  console.log('external hrefs:', [...links].join('\n  '));
  console.log('NO VISIBLE EFFECT (' + dead.length + '):\n  ' + dead.join('\n  '));
  console.log('errors:', errs.length ? errs.join('\n') : 'none'); await b.close();
})();
