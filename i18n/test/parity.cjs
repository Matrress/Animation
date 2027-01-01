/* The same clicks in English and in another language must set the same choices, prices and bag: node i18n/test/parity.cjs <english preview> <other preview> [folder for pictures]
   (the folders are made by i18n/tools/preview.sh). Everything is found by place or data mark, never by a word. */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const [, , A, B, SHOT] = process.argv; if (SHOT) fs.mkdirSync(SHOT, { recursive: true });
const st = () => { const s = [...document.querySelectorAll('.details-product-option select')].map((x) => x.selectedIndex).join(','); return s + ' ' + (document.querySelector('.details-product-price__value') || {}).textContent; };
const run = async (b, root, kind) => {
  const p = await b.newPage({ viewport: kind === 'tv' ? { width: 1440, height: 1000 } : { width: 390, height: 844 } }), er = [], log = [];
  p.on('pageerror', (e) => er.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/ERR_|Failed to load|CORS|Fetch API cannot load file/.test(m.text())) er.push(m.text()); });
  await p.goto('file://' + path.resolve(root, kind, 'index.html') + '?mode=' + kind); await p.waitForTimeout(1800);
  const all = (sel) => p.evaluate((q) => { const o = []; const walk = (r) => { r.querySelectorAll(q).forEach((x) => o.push(x)); r.querySelectorAll('*').forEach((x) => x.shadowRoot && walk(x.shadowRoot)); }; walk(document); window.__f = o; return o.length; }, sel);
  const press = async (i) => { await p.evaluate((n) => window.__f[n].click(), i); await p.waitForTimeout(kind === 'tv' ? 90 : 160); };
  /* 1. the shop's own menus first: the television must follow each of them */
  const shot = async (n) => { if (SHOT) await p.screenshot({ path: path.join(SHOT, `${path.basename(root)}-${kind}-${n}.png`) }); };
  await shot('start');
  const sel = p.locator('.details-product-option select'), n = await sel.count(); log.push('menus ' + n);
  for (let i = 0; i < n; i++) { const c = await sel.nth(i).locator('option').count(); for (let k = 1; k < c; k++) { await sel.nth(i).evaluate((x, v) => { x.selectedIndex = v; x.dispatchEvent(new Event('change', { bubbles: true })); }, k); await p.waitForTimeout(kind === 'tv' ? 60 : 120);
    log.push(`menu ${i}/${k} ` + await p.evaluate(st) + ' pressed ' + await p.evaluate(() => { let o = []; const w = (r) => { r.querySelectorAll('[aria-pressed="true"][data-v],[aria-pressed="true"][data-value]').forEach((x) => o.push((x.dataset.pick || x.dataset.role))); r.querySelectorAll('*').forEach((x) => x.shadowRoot && w(x.shadowRoot)); }; w(document); return o.join(); })); } }
  /* 2. every picker of the page itself, in its own order */
  const Q = kind === 'tv' ? '.product-details__description button[aria-pressed]' : '[data-act="pick"]';
  if (kind === 'tv') { await p.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
    const m = await all(Q); log.push('pickers ' + m); for (let i = 0; i < m; i++) { await press(i); log.push('picker ' + i + ' ' + await p.evaluate(st)); }
    await p.evaluate(() => { const b = document.querySelector('#ddtv-lb button'); if (b) b.click(); }); await p.waitForTimeout(300); await p.evaluate(() => scrollTo(0, 0));
    /* the television's own steps */
    for (const role of ['size', 'depth', 'firmness', 'cover']) { await all('[data-go*="\\"' + role + '\\""]'); const k = await p.evaluate(() => { const e = window.__f[0]; if (e) e.click(); return !!e; }); await p.waitForTimeout(500); log.push('step ' + role + ' ' + k); await shot('step-' + role);
      const c = await all('[data-pick="' + role + '"]'); log.push('cards ' + c); for (let i = 0; i < c; i++) { await all('[data-pick="' + role + '"]'); await press(i); log.push(role + ' card ' + i + ' ' + await p.evaluate(st)); } await p.waitForTimeout(900); }
    await shot('review');
  } else { const open = await all('#cfg-cta [data-act="open"]'); log.push('opener ' + open); if (open) await press(0); await p.waitForTimeout(400);
    for (const role of ['size', 'firmness', 'depth', 'cover']) { await all('[data-act="go"][data-step="' + role + '"]'); await p.evaluate(() => window.__f[0] && window.__f[0].click()); await p.waitForTimeout(350); await shot('step-' + role);
      const c = await all('[data-act="pick"][data-role="' + role + '"]'); log.push('chips ' + role + ' ' + c); for (let i = 0; i < c; i++) { await all('[data-act="go"][data-step="' + role + '"]'); await p.evaluate(() => window.__f[0] && window.__f[0].click()); await p.waitForTimeout(60); await all('[data-act="pick"][data-role="' + role + '"]'); await press(i); log.push(role + ' chip ' + i + ' ' + await p.evaluate(st)); } }
    if (await all('#gw,#gh')) log.push('guide ' + await p.evaluate(() => [...document.querySelectorAll('.gx-card')].map((c) => c.dataset.key + c.className).join('|')));
    for (let i = 0; i < 4 && await p.evaluate(() => window.__cfg && window.__cfg.state.step !== 'review'); i++) { await p.evaluate(() => document.querySelector('#cfg [data-act="next"]').click()); await p.waitForTimeout(250); }
    log.push('at ' + await p.evaluate(() => window.__cfg && window.__cfg.state.step)); await shot('review'); }
  /* 3. the bag, by the page's own button where it has one */
  const own = await all('[data-bag],#cfg [data-act="next"]'); log.push('own bag buttons ' + own); if (own) await p.evaluate(() => { (window.__f.find((x) => x.getClientRects().length) || window.__f[0]).click(); }); else await p.click('.sim-bag', { force: true }).catch(() => {}); await p.waitForTimeout(900);
  log.push('bag ' + await p.evaluate(() => document.getElementById('sim-count').textContent) + ' ' + await p.evaluate(st)); await shot('bag');
  const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); await p.close(); return { log, er, wide };
};
(async () => { const b = await chromium.launch(); let bad = 0;
  for (const kind of process.env.KIND ? [process.env.KIND] : ['tv', 'phone']) { const [x, y] = await Promise.all([run(b, A, kind), run(b, B, kind)]); let d = 0; for (let i = 0; i < Math.max(x.log.length, y.log.length); i++) if (x.log[i] !== y.log[i] && d++ < 6) console.log('  EN ' + x.log[i] + '\n  -> ' + y.log[i]);
    console.log(`${kind}: ${x.log.length} states, ${d} differ; errors ${x.er.length}/${y.er.length}; sideways ${x.wide}/${y.wide}`, y.er.slice(0, 3)); if (process.env.LOG) console.log(x.log.filter((l) => !/^(menu|picker|size card|chip)/.test(l)).join('\n')); bad += d + y.er.length; }
  await b.close(); process.exit(bad ? 1 : 0); })();
