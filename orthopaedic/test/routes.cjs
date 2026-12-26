// screenshots of many screens: node routes.cjs <url> <outdir>
const { chromium } = require('playwright');
const R = [
  ['q5-0', { k: 'q', t: 5, q: 0, tab: 'qa' }], ['q5-1', { k: 'q', t: 5, q: 1, tab: 'qa' }], ['q5-1dd', { k: 'q', t: 5, q: 1, tab: 'dd', p: 0 }],
  ['q4-0', { k: 'q', t: 4, q: 0, tab: 'qa' }], ['q4-2', { k: 'q', t: 4, q: 2, tab: 'qa' }], ['q4-3', { k: 'q', t: 4, q: 3, tab: 'qa' }],
  ['st0', { k: 'study', i: 0 }], ['st1', { k: 'study', i: 1 }], ['st3', { k: 'study', i: 3 }], ['st4', { k: 'study', i: 4 }],
  ['step-size', { k: 'step', role: 'size' }], ['step-depth', { k: 'step', role: 'depth' }], ['step-cover', { k: 'step', role: 'cover' }], ['review', { k: 'review' }],
  ['fit', { k: 'fit' }], ['firm', { k: 'firm' }], ['q1-0', { k: 'q', t: 1, q: 0, tab: 'qa' }], ['q1-2dd', { k: 'q', t: 1, q: 2, tab: 'dd', p: 0 }], ['q11-3', { k: 'q', t: 11, q: 3, tab: 'qa' }], ['research', { k: 'research' }], ['gal', { k: 'gal', i: -1 }], ['big0', { k: 'big', i: 0 }], ['all0', { k: 'all', p: 0 }], ['all1', { k: 'all', p: 1 }],
  ['q7-1', { k: 'q', t: 7, q: 1, tab: 'qa' }], ['q11-0', { k: 'q', t: 11, q: 0, tab: 'qa' }], ['q3-0dd', { k: 'q', t: 3, q: 0, tab: 'dd', p: 0 }], ['q8-0', { k: 'q', t: 8, q: 0, tab: 'qa' }]];
(async () => {
  const [url, out] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  const errs = []; p.on('pageerror', (e) => errs.push('pageerror ' + e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  for (const [n, r] of R) { await p.evaluate((x) => window.__ddtvApp.go(x), r); await p.waitForTimeout(700); await (await p.$('#ddtv-experience')).screenshot({ path: out + '/' + n + '.png' }); }
  console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close();
})();
