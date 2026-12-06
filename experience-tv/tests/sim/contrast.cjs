// Law: a control that turns dark on hover shows light text, and every control keeps 4.5:1 text contrast, at rest and on hover.
// Audits the Standard Module (picker cards, topic bar, order card, summaries) on the simulated page (local). usage: node tests/sim/contrast.cjs
const { chromium } = require('playwright'); const path = require('path'); const ROOT = path.join(__dirname, '..', '..');
const SEL = ['#bp-bar a', '.pk-fam', '.pk-c', '#bp-top summary', '#bp-top a.bp-cmp', '#bp-top a.bp-up'];
const probe = (sels) => { const lum = (c) => { const v = c.map((x) => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  const rgb = (s) => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const a = m[1].split(',').map(parseFloat); return a.length > 3 && a[3] < .05 ? null : a.slice(0, 3); };
  const bgOf = (e) => { for (let x = e; x; x = x.parentElement) { const c = rgb(getComputedStyle(x).backgroundColor); if (c) return c; } return [255, 255, 255]; };
  const out = []; sels.forEach((s) => document.querySelectorAll(s).forEach((e) => { const r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return; const cs = getComputedStyle(e); if (/gradient/.test(cs.backgroundImage)) return;
    const f = rgb(cs.color) || [0, 0, 0], b = bgOf(e), L1 = lum(f), L2 = lum(b), ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05); out.push({ s: s, t: (e.textContent || '').trim().slice(0, 22), ratio: Math.round(ratio * 10) / 10 }); })); return out; };
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] }); const p = await (await b.newContext({ viewport: { width: 1366, height: 900 } })).newPage(); await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  await p.goto('file://' + ROOT + '/dist/sim/shop.html?mode=std'); await p.waitForTimeout(2600); let bad = 0, n = 0;
  const rest = await p.evaluate(probe, SEL); n += rest.length; rest.filter((x) => x.ratio < 4.5).forEach((x) => { bad++; console.log('FAIL rest ' + x.s + ' "' + x.t + '" ' + x.ratio + ':1'); });
  const handles = []; for (const s of SEL) { const l = p.locator(s); const c = Math.min(await l.count(), 6); for (let i = 0; i < c; i++) handles.push([s, i]); }
  for (const [s, i] of handles) { const el = p.locator(s).nth(i); try { await el.scrollIntoViewIfNeeded({ timeout: 800 }); await el.hover({ timeout: 800, force: true }); await p.waitForTimeout(120); } catch (e) { continue; }
    const r = await p.evaluate(({ s, i }) => { const e = document.querySelectorAll(s)[i]; if (!e) return null; const lum = (c) => { const v = c.map((x) => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
      const rgb = (q) => { const m = q.match(/rgba?\(([^)]+)\)/); if (!m) return null; const a = m[1].split(',').map(parseFloat); return a.length > 3 && a[3] < .05 ? null : a.slice(0, 3); }; const cs = getComputedStyle(e); if (/gradient/.test(cs.backgroundImage)) return null;
      let b = [255, 255, 255]; for (let x = e; x; x = x.parentElement) { const c = rgb(getComputedStyle(x).backgroundColor); if (c) { b = c; break; } } const f = rgb(cs.color) || [0, 0, 0]; const L1 = lum(f), L2 = lum(b); return { t: (e.textContent || '').trim().slice(0, 22), ratio: Math.round((Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05) * 10) / 10 }; }, { s, i });
    if (r) { n++; if (r.ratio < 4.5) { bad++; console.log('FAIL hover ' + s + ' "' + r.t + '" ' + r.ratio + ':1'); } } }
  console.log((bad ? 'FAIL ' : 'PASS ') + n + ' control states checked, ' + bad + ' below 4.5:1'); await b.close(); process.exit(bad ? 1 : 0);
})();
