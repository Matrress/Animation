// Owner's 7 Dec defects on the Botanic Standard Module (local simulated page; nothing leaves this machine).
//   P1 the firmness section keeps the calculator and the picker open; everything else is in one closed collapse
//   P2 no firmness level or kg range is printed twice on the open page (ranges live only in the closed block)
//   P3 a chosen card is readable: every word of a pressed card has >= 4.5:1 against the card, even when the shop's own style sheet colours <b> dark
//   P4 the tax line is gone; the price says "in total"
//   P12-P15 title "custom made", gallery "See pictures", SIZE touch opens the sizes, prominent size counts
// usage: NODE_PATH=$(npm root -g) node tests/sim/std-polish.cjs
const { chromium } = require('playwright'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
let pass = 0, bad = 0; const ok = (c, m) => { if (c) { pass++; console.log('PASS ' + m); } else { bad++; console.log('FAIL ' + m); } };
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] }), p = await (await b.newContext({ viewport: { width: 1180, height: 820 } })).newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  await p.goto('file://' + ROOT + '/dist/sim/shop.html?mode=std&promo=20'); await p.waitForTimeout(2600);
  // P1
  const f = await p.evaluate(() => { const s = document.getElementById('bp-firmness'), m = document.getElementById('bp-firmness-more'); const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden'; };
    return { more: !!m, closed: m && !m.open, calc: vis(document.getElementById('bp-calc')), pick: vis(s.querySelector('[data-dd-pick="firmness"]')), summary: m && /learn more/i.test(m.querySelector('summary').textContent), inside: m && m.querySelectorAll('.k-kg').length };
  });
  ok(f.more && f.closed && f.summary, 'P1 Firmness: one closed "Learn more about firmness" collapse exists');
  ok(f.calc && f.pick, 'P1 the calculator and the firmness picker stay visible at the top');
  ok(f.inside >= 4, 'P1 the firmness cards (kg ranges) are inside the collapse (' + f.inside + ')');
  // P2: each approved range is shown exactly ONCE on the open page (in the picker cards); the closed block holds the other copies
  const dup = await p.evaluate(() => { const s = document.getElementById('bp-firmness'); const seen = {}; s.querySelectorAll('*').forEach((e) => { if (e.children.length) return; if (e.closest('#bp-firmness-more:not([open])') && !e.closest('summary')) return; const t = e.textContent; if (e.getBoundingClientRect().height === 0) return; const m = t.match(/(\d+\s*[\u2013-]\s*\d+\s*kg|\d+\+\s*kg)/g); if (m) m.forEach((x) => { x = x.replace(/\s+/g, ' '); seen[x] = (seen[x] || 0) + 1; }); }); return seen; });
  ok(Object.keys(dup).length === 3 && Object.values(dup).every((n) => n === 1), 'P2 each approved range of the three choosable levels (Soft, Medium, Firm) is written once on the open page (Extra Firm is the specialist link): ' + JSON.stringify(dup));
  // P3: pick a size family, a size, firmness, depth, cover and measure every pressed card
  await p.click('[data-pk="fam"][data-k="king"]'); await p.waitForTimeout(300); await p.click('.pk-sz >> nth=0'); await p.waitForTimeout(400);
  await p.click('[data-pk="firmness"][data-k="Medium"]'); await p.waitForTimeout(400); await p.click('[data-pk="depth"][data-k="24"]'); await p.waitForTimeout(400); await p.click('[data-pk="cover"][data-k="2"]'); await p.waitForTimeout(700);
  const worst = await p.evaluate(() => {
    const lum = (c) => { const m = c.match(/[\d.]+/g).map(Number); const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(m[0]) + .7152 * f(m[1]) + .0722 * f(m[2]); };
    const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
    const out = []; document.querySelectorAll('#bp-top .pk-c[aria-pressed="true"], #bp-top .pk-fam[aria-pressed="true"]').forEach((card) => {
      const bg = getComputedStyle(card).backgroundColor;
      card.querySelectorAll('b,strong,span,small,em,i').forEach((e) => { if (e.matches('.pk-ok,.pk-for') || !e.textContent.trim() || e.children.length) return; if (e.getBoundingClientRect().height === 0) return; let back = bg; const own = getComputedStyle(e).backgroundColor; if (own && !/rgba\(0, 0, 0, 0\)|transparent/.test(own)) back = own; /* a word on its own filled badge is measured against that badge */ out.push({ t: e.textContent.trim().slice(0, 30), r: +cr(getComputedStyle(e).color, back).toFixed(2) }); });
    }); return { n: document.querySelectorAll('#bp-top [aria-pressed="true"]').length, out };
  });
  ok(worst.out.length >= 4, 'P3 measured ' + worst.out.length + ' words on ' + worst.n + ' pressed cards');
  const low = worst.out.filter((x) => x.r < 4.5);
  ok(low.length === 0, 'P3 every word of a pressed card has >= 4.5:1' + (low.length ? ' - low: ' + JSON.stringify(low.slice(0, 5)) : ' (lowest ' + Math.min(...worst.out.map((x) => x.r)) + ')'));
  // P4
  const pr = await p.evaluate(() => { const t = document.querySelector('.product-details__product-price-taxes'); const v = document.querySelector('.details-product-price__value'); return { taxShown: !!t && t.getBoundingClientRect().height > 0, after: getComputedStyle(v, '::after').content, text: document.querySelector('.product-details__product-price-row')?.innerText || '' }; });
  ok(!pr.taxShown && !/tax/i.test(pr.text), 'P4 no tax line is shown');
  ok(/in total/.test(pr.after), 'P4 the price says "in total" (' + pr.after + ')');
  // P7: in Ecwid's product editor (the description alone, no shop page around it, every <details> shown open) no picture becomes a full-screen overlay
  { const fs = require('fs'); const html = fs.readFileSync(path.join(ROOT, 'dist/standard-next/botanic-standard-live.html'), 'utf8');
    const q = await (await b.newContext({ viewport: { width: 1180, height: 820 } })).newPage(); await q.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
    await q.setContent('<!doctype html><body><div>' + html + '</div></body>'); await q.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; })); await q.waitForTimeout(500);
    const ed = await q.evaluate(() => { const fixed = [...document.querySelectorAll('body *')].filter((e) => getComputedStyle(e).position === 'fixed').length; const big = [...document.querySelectorAll('.dd-lbx[open]>summary')].filter((s) => { const r = s.getBoundingClientRect(); return r.width >= innerWidth * .9 && r.height >= innerHeight * .9; }).length; return { n: document.querySelectorAll('.dd-lbx[open]').length, fixed, big }; });
    ok(ed.n > 10 && ed.fixed === 0 && ed.big === 0, 'P7 editor view: ' + ed.n + ' picture blocks open, none is a full-screen overlay (fixed ' + ed.fixed + ', full-screen ' + ed.big + ')'); await q.close(); }
  // P5: the size list shows the size alone (no "(+£...)" that reads as a fee); the option's value is untouched
  const sz = await p.evaluate(() => { const sel = [...document.querySelectorAll('.details-product-option select')][0]; const o = [...sel.options].filter((x) => x.selectedIndex !== 0); const t = o.map((x) => x.textContent); return { fee: t.filter((x) => /\(\s*[+-]\s*£/.test(x)).length, n: t.length, raw: o.filter((x) => x.hasAttribute('data-dd-raw')).length, sample: t[2] }; });
  ok(sz.n > 5 && sz.fee === 0 && sz.raw > 5, 'P5 the size list shows no "(+£...)" fee (' + sz.sample + '); the original label is kept in data-dd-raw (' + sz.raw + ')');
  // P6: choosing a size in the shop's own dropdown leads straight to the next topic (Firmness), which is brought into view and open
  await p.reload(); await p.waitForTimeout(2600);
  await p.evaluate(() => scrollTo(0, 0));
  await p.evaluate(() => { const s = document.querySelectorAll('.details-product-option select')[0]; s.selectedIndex = 4; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); });
  await p.waitForTimeout(3200);
  const nx = await p.evaluate(() => { const e = document.getElementById('bp-firmness'); const r = e.getBoundingClientRect(); return { top: Math.round(r.top), step: e.getAttribute('data-dd-step'), open: e.open !== false }; });
  ok(/Next: Choose your firmness · 1 of 4/.test(nx.step || '') && nx.top >= 0 && nx.top < 450, 'P6 after the size, the page leads to Firmness: it is marked "' + nx.step + '" and sits at ' + nx.top + ' px from the top');
  // P8: the calculator's handle is green (it stands out), the track is filled green up to it
  const th = await p.evaluate(() => { let thumb = '', n = 0; for (const sh of document.styleSheets) { let rs; try { rs = sh.cssRules; } catch (e) { continue; } for (const r of rs) if (r.selectorText && /sc input\[type="?range"?\]::-webkit-slider-thumb/.test(r.selectorText)) { thumb = r.cssText; n++; } } const r = document.getElementById('scw'); return { thumb, n, fill: r.style.getPropertyValue('--fill') }; });
  ok(th.n > 0 && /rgb\(110,\s*134,\s*1\)|#6E8601/i.test(th.thumb) && /%$/.test(th.fill), 'P8 slider handle is green (' + th.thumb + ') and the green fill follows it (' + th.fill + ')');
  // P9: the depth icons are really drawn and differ in thickness 20 < 24 < 26 (true proportion)
  const dp = await p.evaluate(() => [...document.querySelectorAll('[data-pk="depth"] .pk-art svg')].map((s) => { const r = s.getBoundingClientRect(); const faces = [...s.querySelectorAll('path')].filter((x) => x.getAttribute('fill') && x.getAttribute('fill') !== 'none'); const bb = faces.map((x) => x.getBBox()); const h = Math.max(...bb.map((b) => b.y + b.height)) - Math.min(...bb.map((b) => b.y)); return { w: Math.round(r.width), h, circle: !!s.querySelector('circle') }; }));
  ok(dp.length === 3 && dp.every((d) => d.w > 100 && d.circle) && dp[0].h < dp[1].h && dp[1].h < dp[2].h, 'P9 depth icons: three visible slabs with a circle on the corner, thickness grows 20 < 24 < 26 (' + dp.map((d) => d.h.toFixed(1)).join(' < ') + ')');
  // P10: no repetition: the second set of cover photographs is gone and the repeated depth/cover cards sit in closed "Learn more" blocks
  const rep = await p.evaluate(() => ({ dupImgs: document.querySelectorAll('#bp-covers figure.dd-cv img').length, dm: !!document.getElementById('bp-depth-more') && !document.getElementById('bp-depth-more').open, cm: !!document.getElementById('bp-covers-more') && !document.getElementById('bp-covers-more').open, vis: [...document.querySelectorAll('#bp-covers p,#bp-covers figcaption,#bp-height p')].filter((e) => !e.closest('details:not([open])') && /Best natural ventilation|Balanced Comfort Full|Full support and adaptation/.test(e.textContent) && e.getBoundingClientRect().height > 0).length }));
  ok(rep.dupImgs === 0 && rep.dm && rep.cm && rep.vis === 0, 'P10 covers: no second set of photographs; depth and covers repeats are in closed Learn-more blocks (' + JSON.stringify(rep) + ')');
  // P11: confirmation first, then the next step: a size chosen in the shop's dropdown makes the chosen card wink, and the page has not moved on yet
  await p.reload(); await p.waitForTimeout(2600); await p.evaluate(() => scrollTo(0, 0));
  await p.evaluate(() => { const s = document.querySelectorAll('.details-product-option select')[0]; s.selectedIndex = 4; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); });
  await p.waitForTimeout(600);
  const early = await p.evaluate(() => ({ flash: !!document.querySelector('#bp-top .dd-flash'), step: document.getElementById('bp-firmness')?.getAttribute('data-dd-step') || '' }));
  await p.waitForTimeout(2600);
  const late = await p.evaluate(() => document.getElementById('bp-firmness')?.getAttribute('data-dd-step') || '');
  ok(early.flash && early.step === '' && /Next: Choose your firmness/.test(late), 'P11 the chosen card winks first (' + early.flash + '), the next step is not announced yet, and follows after the confirmation (' + late + ')');
  // P12 (owner, 7 Dec round 3): the title keeps "Botanic" and carries thin green "custom made" beside it; "Organic Latex Mattress" stays below
  await p.reload(); await p.waitForTimeout(2600); await p.evaluate(() => scrollTo(0, 0));
  const ti = await p.evaluate(() => { const cm = document.querySelector('#bp-top .dd-title__cm'), bo = document.querySelector('#bp-top .dd-title__b .dd-bo'), em = document.querySelector('#bp-top .dd-title em'); if (!cm || !bo || !em) return null; const a = cm.getBoundingClientRect(), b = bo.getBoundingClientRect(), c = em.getBoundingClientRect(), cs = getComputedStyle(cm); const col = cs.color.match(/[\d.]+/g).map(Number);
    return { text: cm.textContent.trim(), w: +cs.fontWeight, green: col[1] > col[0] + 40 && col[1] > col[2] + 40, beside: a.left >= b.right - 2 && Math.abs((a.top + a.bottom) / 2 - (b.top + b.bottom) / 2) < b.height, below: c.top >= Math.max(a.bottom, b.bottom) - 2, shown: a.width > 20 && a.height > 8, col: cs.color }; });
  ok(ti && ti.text === 'custom made' && ti.w <= 300 && ti.green && ti.beside && ti.below && ti.shown, 'P12 title: thin green "custom made" beside Botanic, "Organic Latex Mattress" below ' + JSON.stringify(ti));
  // P13: the first gallery picture says it is a gallery (camera + "See pictures"); it is only a label (clicks go through) and appears once
  const gh = await p.evaluate(() => { const hs = [...document.querySelectorAll('#bp-top .dd-gal__hint')]; const h = hs[0]; if (!h) return { n: 0 }; const slide = h.closest('.dd-gal__s'), first = document.querySelector('#bp-top .dd-gal__s'); const r = h.getBoundingClientRect(), sr = slide.getBoundingClientRect(); return { n: hs.length, text: h.textContent.trim(), cam: !!h.querySelector('svg'), first: slide === first, inside: r.left >= sr.left && r.right <= sr.right && r.top >= sr.top && r.bottom <= sr.bottom, pe: getComputedStyle(h).pointerEvents, shown: r.width > 60 && r.height > 20 }; });
  ok(gh.n === 1 && gh.text === 'See pictures' && gh.cam && gh.first && gh.inside && gh.pe === 'none' && gh.shown, 'P13 gallery: "See pictures" with a camera sits inside the first picture ' + JSON.stringify(gh));
  // P14: touching SIZE brings the size section into view, open, with the sizes already shown (no extra tap on a family first)
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300);
  await p.evaluate(() => { const s = document.querySelectorAll('.details-product-option select')[0]; s.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); s.dispatchEvent(new FocusEvent('focusin', { bubbles: true })); });
  await p.waitForTimeout(1800);
  const so = await p.evaluate(() => { const e = document.getElementById('bp-size'), r = e.getBoundingClientRect(), cards = [...e.querySelectorAll('.pk-sz')].filter((c) => { const q = c.getBoundingClientRect(); return q.width > 40 && q.height > 20 && q.top < innerHeight && q.bottom > 0; }); return { open: e.open !== false, top: Math.round(r.top), vh: innerHeight, cards: cards.length, fams: e.querySelectorAll('.pk-fam').length }; });
  ok(so.open && so.top < so.vh * 0.5 && so.cards >= 2 && so.fams === 6, 'P14 touching SIZE opens the size section in view with the sizes already listed ' + JSON.stringify(so));
  // P15: the number of sizes is a prominent badge (>= 16 px, filled, rectangular not a pill) and the family names are larger
  const fm = await p.evaluate(() => { const f = document.querySelector('#bp-size .pk-fam'), sm = f.querySelector('small'), b = f.querySelector('b'), cs = getComputedStyle(sm), r = sm.getBoundingClientRect(); return { badge: parseFloat(cs.fontSize), name: parseFloat(getComputedStyle(b).fontSize), bg: cs.backgroundColor, rad: parseFloat(cs.borderRadius), h: r.height, weight: +cs.fontWeight, label: parseFloat(getComputedStyle(document.querySelector('#bp-size .pk-sz b')).fontSize) }; });
  ok(fm.badge >= 16 && fm.name >= 19 && fm.label >= 17 && /rgba\(0, 0, 0, 0\)|transparent/.test(fm.bg) && fm.weight >= 700, 'P15 size count is prominent light text (no box) and the labels are larger ' + JSON.stringify(fm));
  // P16 (owner, 7 Dec round 5): every selecting card is dark with white words; the chosen one stays dark with a green outline; the four firmness levels have four different dark colours; the size count is not green
  await p.reload(); await p.waitForTimeout(2600); await p.evaluate(() => scrollTo(0, 0));
  await p.evaluate(() => { const s = document.querySelectorAll('.details-product-option select')[0]; s.dispatchEvent(new FocusEvent('focusin', { bubbles: true })); }); await p.waitForTimeout(1500);
  await p.click('[data-pk="fam"][data-k="king"]'); await p.waitForTimeout(300); await p.click('.pk-sz >> nth=0'); await p.waitForTimeout(500);
  const dk = await p.evaluate(() => {
    const rgb = (c) => c.match(/[\d.]+/g).map(Number), lum = (c) => { const m = rgb(c); const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(m[0]) + .7152 * f(m[1]) + .0722 * f(m[2]); };
    const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
    const cards = [...document.querySelectorAll('#bp-top .pk-c, #bp-top .pk-fam')].filter((c) => c.getBoundingClientRect().width > 40);
    const bad = [], fm = {}; let n = 0, on = 0;
    cards.forEach((c) => { n++; const bg = getComputedStyle(c).backgroundColor, pressed = c.getAttribute('aria-pressed') === 'true'; if (pressed) on++;
      const m = rgb(bg); if (pressed) { const bc = getComputedStyle(c).borderTopColor, g = rgb(bc); if (lum(bg) > 0.2) bad.push('chosen not dark ' + bg); if (!(g[1] > g[2] + 60 && g[0] > g[2] + 60)) bad.push('chosen outline not dark green ' + bc); } else if (lum(bg) > 0.2) bad.push('not dark ' + bg + ' ' + c.className);
      c.querySelectorAll('b,strong,span,small,em').forEach((e) => { if (e.children.length || !e.textContent.trim() || e.getBoundingClientRect().height === 0) return; let back = bg; const own = getComputedStyle(e).backgroundColor; if (!/rgba\(0, 0, 0, 0\)|transparent/.test(own)) back = own; const col = getComputedStyle(e).color, r = cr(col, back); if (r < 4.5) bad.push('low ' + r.toFixed(2) + ' ' + e.textContent.trim().slice(0, 18)); if (back === bg && !/^rgb\(255, 255, 255\)$/.test(col)) bad.push('not white ' + col + ' ' + e.textContent.trim().slice(0, 18)); });
      if (c.classList.contains('pk-fm')) fm[(c.querySelector('b') || {}).textContent] = bg; });
    const colours = Object.values(fm), uniq = new Set(colours).size;
    const adj = colours.every((c, i) => i === 0 || cr(c, colours[i - 1]) >= 1.12);
    const badge = getComputedStyle(document.querySelector('#bp-size .pk-fam small')).backgroundColor, bm = rgb(badge);
    return { n, on, bad: bad.slice(0, 6), fm, uniq, adj, badgeGreen: bm[1] > bm[0] + 30 && bm[1] > bm[2] + 30, countBox: /rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(document.querySelector('#bp-size .pk-fam small')).backgroundColor) ? 'transparent' : getComputedStyle(document.querySelector('#bp-size .pk-fam small')).backgroundColor };
  });
  ok(dk.n >= 15 && dk.on >= 2 && dk.bad.length === 0, 'P16 ' + dk.n + ' selecting cards: dark with white words, chosen ones dark with a green outline' + (dk.bad.length ? ' - ' + JSON.stringify(dk.bad) : ''));
  ok(dk.uniq >= 3 && dk.adj, 'P16 firmness levels have their own colours ' + JSON.stringify(dk.fm));
  ok(!dk.badgeGreen && dk.countBox === 'transparent', 'P16 the size count is plain light text with no inner coloured box (box: ' + dk.countBox + ')');
  ok(errs.length === 0, 'no JS errors' + (errs.length ? ': ' + errs.slice(0, 2).join(' | ') : ''));
  await b.close(); console.log('\n' + pass + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
})();
