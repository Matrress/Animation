/* Revision 19.5 (Botanic Dual Plush): the exploded view in the Interactive View, the gallery and the Classic View.
   node v3/test/v3-layers.cjs <preview-dir> <out-dir>      (the release kit in v3/release/botanic-dual-plush-r195 is read for the Classic View)
   Interactive View, desktop 1560 x 1100, tablet landscape 1180 x 820, tablet portrait 820 x 1180:
     Y1  A Closer Look 08 is the eighth of eight; its kicker and title; six numbered layers, six markers, six layer bands, two group names, five chips
     Y2  a marker (hover, focus, touch) lights its own band, its own entry and no other; leaving clears it; the picture's own layer and an entry do the same
     Y3  nothing outside the stage, nothing clipped: the entries, the chips, the group names, the button
     Y4  the picture is the layers' picture without words (its name, its size, an alternative text) and the figure's words are live text
     Y5  the gallery holds 13 photos in the stage; the old numbers did not move (View Gallery on "What Goes into Your Latex Mattress?" still opens "Natural Latex");
         the 13th photo opens, enlarges and "Read About It" opens A Closer Look 08
     Y6  the row of "What Goes into Your Latex Mattress?" has its two old links, unchanged, and "See All Six Layers"; the last opens 08; Back returns to the topic
     Y7  the button of 08 opens "Why Just Two Components?"; the other seven Closer Looks are as they were (titles, items)
     Y8  Botanic Original is not changed in its content (7 studies, 11 photos, no layers)
   Classic View (the description to be published):
     Z1  exactly the pointer, one block, its CSS and one carousel slide differ from Revision 19.4 (rollback); nothing else
     Z2  the block: six entries, six layer bands, six numbers, two group names, five chips; no script, no input, no hash link; the picture is on the media host
     Z3  hover and focus on an entry light its layer and number (computed styles); hover on a layer lights its entry; the same on a phone width (focus / touch)
     Z4  no horizontal overflow of the block at 1000, 700 and 390 px; the entries are not clipped
     Z5  the carousel: 13 slides, 13 dots, "13 pictures" in the badge and the caption */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const [PREV, OUT] = process.argv.slice(2); fs.mkdirSync(OUT, { recursive: true });
const V3 = path.join(__dirname, '..'), KIT = path.join(V3, 'release', 'botanic-dual-plush-r195');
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
const RT = () => document.querySelector('#ddtv-experience').shadowRoot;

(async () => {
  const b = await chromium.launch();
  /* ---------------- the Interactive View ---------------- */
  for (const [size, [w, h]] of Object.entries(SIZES)) {
    const tag = 'dual-plush ' + size;
    const { ctx, p } = await open(b, 'botanic-dual-plush', w, h, size !== 'desktop');
    await go(p, { k: 'study', i: 7 });
    const s = await p.evaluate(() => {
      const R = document.querySelector('#ddtv-experience').shadowRoot;
      const t = (q) => [...R.querySelectorAll(q)];
      const img = R.querySelector('.lyb .lyp');
      return { kicker: (R.querySelector('.sh .kk') || {}).textContent, title: (R.querySelector('.sh h1') || {}).textContent, sub: (R.querySelector('.sh .sb') || {}).textContent,
        nav: t('.sn nav button').length, navOn: t('.sn nav button.on').map((x) => x.textContent), items: t('.si.six li[data-it]').map((x) => x.getAttribute('data-it')),
        marks: t('.lyb .mk').map((x) => x.getAttribute('data-mk')), bands: t('.lyb .bd').map((x) => x.getAttribute('data-mk')), groups: t('.lyb .gl').map((x) => x.textContent),
        chips: t('.lyb .chs li').map((x) => x.textContent), nat: img ? [img.naturalWidth, img.naturalHeight, img.getAttribute('src'), img.getAttribute('alt')] : null,
        h2: t('.si.six h2').map((x) => x.textContent), cta: (R.querySelector('.sic .cta') || {}).textContent };
    });
    ok(tag + ' Y1 the eighth of eight, "A CLOSER LOOK / 08", "How Is Dual Plush Built?"', s.nav === 8 && s.navOn.join() === '08' && s.kicker === 'A CLOSER LOOK / 08' && s.title === 'How Is Dual Plush Built?', JSON.stringify([s.nav, s.navOn, s.kicker, s.title]));
    ok(tag + ' Y1 six layers, six markers, six bands, two groups (Latex Topper, Latex Mattress), five chips', s.items.join() === '01,02,03,04,05,06' && s.marks.join() === s.items.join() && s.bands.join() === s.items.join() &&
      s.groups.join('|') === 'Latex Topper|Latex Mattress' && s.chips.length === 5, JSON.stringify(s));
    ok(tag + ' Y1 the layers in the order of the picture', s.h2.join('|') === 'Topper Cover|Latex Topper Core|Topper Base Cover|Mattress Top Cover|Latex Mattress Core (7 Zones)|Mattress Outer Cover', s.h2.join('|'));
    ok(tag + ' Y4 the picture is whole, 994 x 740, with its alternative text; the owner\'s sentence is live text',
      s.nat && s.nat[0] === 994 && s.nat[1] === 740 && /v3-layers-[0-9a-f]{20}\.webp$/.test(s.nat[2]) && /six layers/.test(s.nat[3]) && s.sub === 'Two independent natural latex products working together for personalised comfort.' &&
      s.chips.join('|') === 'Dual Plush System|100% Natural Latex|Two Independent Covers|Personalised Comfort|Breathable & Durable', JSON.stringify([s.nat, s.sub, s.chips]));
    /* Y2 hover / focus / touch */
    const lit = async () => p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; return [...R.querySelectorAll('.hi')].map((x) => (x.tagName === 'LI' ? 'li' : x.className.split(' ')[0]) + ':' + (x.getAttribute('data-mk') || x.getAttribute('data-it'))).sort().join(','); });
    let good = true, why = '';
    for (const n of ['01', '03', '05', '06']) {
      await p.evaluate((n) => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelector('.lyb .mk[data-mk="' + n + '"]').dispatchEvent(new MouseEvent('mouseover', { bubbles: true, composed: true })); }, n);
      const got = await lit(), exp = 'bd:' + n + ',li:' + n + ',mk:' + n;
      if (got !== exp) { good = false; why += ' [' + n + ': ' + got + ' / ' + exp + ']'; }
    }
    ok(tag + ' Y2 a marker lights its own band, its own entry and nothing else' + why, good, why);
    await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelector('.lyb .mk[data-mk="05"]').dispatchEvent(new MouseEvent('mouseout', { bubbles: true, composed: true })); });
    ok(tag + ' Y2 leaving it clears every light', (await lit()) === '', await lit());
    await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelector('.lyb .bd[data-mk="04"]').dispatchEvent(new MouseEvent('mouseover', { bubbles: true, composed: true })); });
    ok(tag + ' Y2 the picture\'s own layer lights its entry and number', (await lit()) === 'bd:04,li:04,mk:04', await lit());
    await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelector('.six li[data-it="02"]').dispatchEvent(new MouseEvent('mouseover', { bubbles: true, composed: true })); });
    ok(tag + ' Y2 an entry lights its layer and number', (await lit()) === 'bd:02,li:02,mk:02', await lit());
    await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelector('.six li[data-it="06"]').click(); });
    ok(tag + ' Y2 a touch on an entry lights its layer and number', (await lit()) === 'bd:06,li:06,mk:06', await lit());
    await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelector('.lyb .mk[data-mk="03"]').focus(); });
    ok(tag + ' Y2 keyboard focus on a marker lights its layer and entry', (await lit()) === 'bd:03,li:03,mk:03', await lit());
    await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelector('.lyb .mk[data-mk="03"]').blur(); });
    /* Y3 nothing outside, nothing clipped */
    const lay = await p.evaluate(() => {
      const R = document.querySelector('#ddtv-experience').shadowRoot, st = R.querySelector('#st').getBoundingClientRect(), bad = [], clip = [];
      R.querySelectorAll('#st *').forEach((e) => { const q = e.getBoundingClientRect(); if (!q.width || !q.height || e.closest('[hidden]')) return;
        if (q.right > st.right + 1.5 || q.bottom > st.bottom + 1.5 || q.left < st.left - 1.5) bad.push(e.className + ''); });
      const card = R.querySelector('.sic').getBoundingClientRect();
      R.querySelectorAll('.si.six li').forEach((li) => { const q = li.getBoundingClientRect(); if (li.scrollHeight > li.clientHeight + 1) clip.push('li ' + li.getAttribute('data-it')); if (q.bottom > card.bottom + 1) clip.push('li below card'); });
      R.querySelectorAll('.lyb .chs li').forEach((li) => { if (li.scrollHeight > li.clientHeight + 1 || li.scrollWidth > li.clientWidth + 1) clip.push('chip ' + li.textContent); });
      R.querySelectorAll('.lyb .gl').forEach((g) => { if (g.scrollHeight > g.clientHeight + 1) clip.push('group ' + g.textContent); });
      const cta = R.querySelector('.sic .cta').getBoundingClientRect(), last = R.querySelector('.si.six li:last-child').getBoundingClientRect();
      if (last.bottom > cta.top + 1) clip.push('the last entry runs into the button');
      const fig = R.querySelector('.sfig').getBoundingClientRect(), chs = R.querySelector('.lyb .chs').getBoundingClientRect(); if (chs.bottom > fig.bottom + 1) clip.push('chips below the figure card');
      return { bad: [...new Set(bad)].slice(0, 5), clip };
    });
    ok(tag + ' Y3 nothing outside the stage', !lay.bad.length, lay.bad.join('|'));
    ok(tag + ' Y3 nothing clipped (entries, chips, groups, button)', !lay.clip.length, lay.clip.join('|'));
    if (size !== 'tablet-landscape') await (await p.$('#ddtv-experience')).screenshot({ path: path.join(OUT, 'layers-' + size + '.png') });
    /* Y7 the button, the other seven */
    await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelector('.sic .cta').click(); }); await p.waitForTimeout(450);
    const at = await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; return { h1: (R.querySelector('.qt') || {}).textContent, tab: (R.querySelector('.tab.on') || {}).textContent }; });
    ok(tag + ' Y7 the button opens "Why Just Two Components?"', at.h1 === 'Why Just Two Components?' && at.tab === 'Quick Answer', JSON.stringify(at));
    const old = [];
    for (let i = 0; i < 7; i++) { await go(p, { k: 'study', i }); old.push(await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; return [R.querySelector('.sh h1').textContent, R.querySelectorAll('.si li').length, !!R.querySelector('.sfig.lay'), !!R.querySelector('.sh .sb')].join('/'); })); }
    ok(tag + ' Y7 the seven earlier Closer Looks are as they were (no layers board, no extra line, their points)', old.every((x) => /\/[123]\/false\/false$/.test(x)) && old[0].startsWith('What Is Inside My Latex Mattress?'), old.join(' | '));
    /* Y5 gallery */
    await go(p, { k: 'gal', i: -1 });
    const g = await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot, st = R.querySelector('#st').getBoundingClientRect(), tiles = [...R.querySelectorAll('.gg .gt')];
      const out = tiles.filter((t) => { const q = t.getBoundingClientRect(); return q.bottom > st.bottom + 1 || q.right > st.right + 1; }).length;
      const clipped = tiles.filter((t) => { const c = t.querySelector('.cp'), q = t.getBoundingClientRect(), z = c.getBoundingClientRect(); return z.bottom > q.bottom + 1 || z.top < q.top; }).length;
      return { n: tiles.length, out, clipped, last: tiles.length ? tiles[tiles.length - 1].querySelector('.cp').textContent : '', foot: (R.querySelector('.ygl') || R.querySelector('.yph') || {}).textContent }; });
    ok(tag + ' Y5 the gallery grid holds 13 photos, all inside the stage, no caption clipped', g.n === 13 && g.out === 0 && g.clipped === 0 && g.last === 'Dual Plush, Layer by Layer', JSON.stringify(g));
    await go(p, { k: 'gal', i: 12 });
    const g12 = await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; const im = R.querySelector('.gm img'); return { title: R.querySelector('.gh h1').textContent, n: R.querySelector('.gn p').textContent, w: im.naturalWidth, src: im.getAttribute('src') }; });
    ok(tag + ' Y5 the 13th photo: "Dual Plush, Layer by Layer", 13 / 13, the whole picture', g12.title === 'Dual Plush, Layer by Layer' && g12.n === '13 / 13' && g12.w === 994 && /v3-layers-/.test(g12.src), JSON.stringify(g12));
    await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; [...R.querySelectorAll('.gn button')].find((x) => x.textContent === 'Enlarge Photo').click(); }); await p.waitForTimeout(450);
    const big = await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; return { open: !R.querySelector('#ov').hidden, img: !!R.querySelector('#ov .bgi img') }; });
    ok(tag + ' Y5 it enlarges', big.open && big.img, JSON.stringify(big));
    await go(p, { k: 'gal', i: 12 });
    await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; [...R.querySelectorAll('.gn button')].find((x) => x.textContent === 'Read About It').click(); }); await p.waitForTimeout(450);
    ok(tag + ' Y5 "Read About It" opens A Closer Look 08', await p.evaluate(() => document.querySelector('#ddtv-experience').shadowRoot.querySelector('.sh .kk').textContent) === 'A CLOSER LOOK / 08');
    await go(p, { k: 'gal', i: 6 });
    ok(tag + ' Y5 the old numbers did not move: photo 7 is still "Natural Latex"', await p.evaluate(() => document.querySelector('#ddtv-experience').shadowRoot.querySelector('.gh h1').textContent) === 'Natural Latex');
    /* Y6 the row */
    await go(p, { k: 'q', t: 0, q: 1, tab: 'qa' });
    const row = await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot, st = R.querySelector('#st').getBoundingClientRect(); const bs = [...R.querySelectorAll('.row .fb')];
      return { t: bs.map((x) => x.textContent.replace(/\s+/g, ' ').trim()), go: bs.map((x) => x.getAttribute('data-go')), spill: bs.filter((x) => x.scrollWidth > x.clientWidth + 1).length, wide: bs.map((x) => Math.round(x.getBoundingClientRect().width)) }; });
    ok(tag + ' Y6 the row: View Gallery, Take a Closer Look (study 1), See All Six Layers (study 8), none clipped', row.t.length === 3 && /^View Gallery/.test(row.t[0]) && /^Take a Closer Look/.test(row.t[1]) && /^See All Six Layers/.test(row.t[2]) &&
      row.go[0] === '{"k":"gal","i":6}' && row.go[1] === '{"k":"study","i":0}' && row.go[2] === '{"k":"study","i":7}' && !row.spill, JSON.stringify(row));
    await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; [...R.querySelectorAll('.row .fb')][2].click(); }); await p.waitForTimeout(450);
    ok(tag + ' Y6 "See All Six Layers" opens 08', await p.evaluate(() => document.querySelector('#ddtv-experience').shadowRoot.querySelector('.sh h1').textContent) === 'How Is Dual Plush Built?');
    await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; R.querySelector('[data-back]').click(); }); await p.waitForTimeout(450);
    ok(tag + ' Y6 Back to My Topic returns to the question', await p.evaluate(() => document.querySelector('#ddtv-experience').shadowRoot.querySelector('.qt').textContent) === 'What Goes into Your Latex Mattress?');
    ok(tag + ' no script error', !p.errs.length, p.errs.join('|'));
    await ctx.close();
  }
  /* Y8 the Original */
  { const { ctx, p } = await open(b, 'botanic', 1560, 1100);
    const o = await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; return window.__ddtvApp ? 1 : 0; });
    await go(p, { k: 'study', i: 6 }); const s7 = await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; return [R.querySelectorAll('.sn nav button').length, !!R.querySelector('.lyb'), R.querySelectorAll('.si.six').length].join('/'); });
    await go(p, { k: 'gal', i: -1 }); const gn = await p.evaluate(() => { const R = document.querySelector('#ddtv-experience').shadowRoot; return [R.querySelectorAll('.gg .gt').length, R.querySelector('.gg').className].join('/'); });
    ok('original Y8 seven Closer Looks, eleven photos, no layers board, the grid as it was', o === 1 && s7 === '7/false/0' && gn === '11/gg', s7 + ' ' + gn);
    await ctx.close(); }

  /* ---------------- the Classic View ---------------- */
  const live = fs.readFileSync(path.join(KIT, '2-LIVE-775209252-product-description.html'), 'utf8'), prev = fs.readFileSync(path.join(KIT, 'ROLLBACK-775209252-product-description.html'), 'utf8');
  const man = JSON.parse(fs.readFileSync(path.join(KIT, 'release-manifest.json'), 'utf8'));
  /* Z1 exactly the three changes */
  const iB = live.indexOf('<div class="bdp-row dd-lay" id="bdp-p-why-layers">'), iE = live.indexOf('<div class="bdp-row" id="bdp-p-why-between">');
  let t = live.slice(0, iB) + live.slice(iE);
  const c0 = t.indexOf('\n/* Revision 19.5: How Is Dual Plush Built?'), c1 = t.lastIndexOf('</style>'); t = t.slice(0, c0) + t.slice(c1);
  const sl0 = t.indexOf('<div class="dd-gal__s"><details class="dd-lbx"><summary aria-label="Enlarge: Botanic Dual Plush in six layers'), sl1 = t.indexOf('</div><div class="dd-gal__d"', sl0);
  t = t.slice(0, sl0) + t.slice(sl1);
  t = t.replace('<span class="dd-gal__dot"></span></div><figcaption class="dd-gal__h">13 pictures', '</div><figcaption class="dd-gal__h">12 pictures').replace('<strong>13</strong> pictures', '<strong>12</strong> pictures');
  t = t.replace(man.tv, man.replaces);
  /* the one dot added: the 13th slide's dot sits just before the closing of the dots */
  const prevDots = (prev.match(/dd-gal__dot/g) || []).length, liveDots = (live.match(/dd-gal__dot/g) || []).length;
  const t2 = t.replace('</div><figcaption class="dd-gal__h">12 pictures', '<span class="dd-gal__dot"></span></div><figcaption class="dd-gal__h">12 pictures');
  ok('Z1 the description is the rollback plus the pointer, one block, its CSS, one slide (+ its dot and the count), nothing else', t2 === prev || t === prev, 'lengths ' + t.length + ' / ' + prev.length);
  ok('Z1 the pointer names the new television file once and no longer the old one', live.split(man.tv).length === 2 && live.indexOf(man.replaces) < 0);
  ok('Z1 characters and sha256 are the manifest\'s', live.length === man.description.live.characters && require('crypto').createHash('sha256').update(live).digest('hex') === man.description.live.sha256);
  const blk = live.slice(iB, iE);
  ok('Z2 the block: six entries, six layer bands, six numbers, two group names, five chips', (blk.match(/<li tabindex="0">/g) || []).length === 6 && (blk.match(/class="lay-b lay-b\d"/g) || []).length === 6 && (blk.match(/class="lay-p lay-p\d"/g) || []).length === 6 &&
    (blk.match(/class="lay-gl"/g) || []).length === 2 && (blk.match(/<ul class="lay-chips">(.*?)<\/ul>/)[1].match(/<li>/g) || []).length === 5);
  ok('Z2 no script, no input, no label, no hash link, no style attribute but positions', !/<script|<input|<label|href="#|onclick|javascript:/i.test(blk) && (blk.match(/style="/g) || []).length === 14, (blk.match(/style="/g) || []).length + '');
  ok('Z2 the picture is on the media host with its hashed name, with width and height and alt', /<img src="https:\/\/media\.divinedunlop\.com\/ddtv\/v3-layers-[0-9a-f]{20}\.webp" alt="[^"]+" width="994" height="740"/.test(blk));
  ok('Z2 the words are the Interactive View\'s (one source)', ['Topper Cover', 'Latex Topper Core', 'Topper Base Cover', 'Mattress Top Cover', 'Latex Mattress Core (7 Zones)', 'Mattress Outer Cover', 'Latex Topper', 'Latex Mattress', 'Dual Plush System', '100% Natural Latex', 'Two Independent Covers', 'Personalised Comfort', 'Breathable & Durable', 'How Is Dual Plush Built?'].every((w) => blk.includes(w)));
  ok('Z5 the carousel: 13 slides, 13 dots, "13 pictures" in the badge and the caption', (live.match(/class="dd-gal__s/g) || []).length === 13 && (live.match(/class="dd-gal__dot/g) || []).length === 13 && live.includes('<strong>13</strong> pictures') && live.includes('13 pictures · tap a picture'), prevDots + '/' + liveDots);
  /* Z3 / Z4 the block rendered, at three widths */
  const page = '<!doctype html><meta charset=utf-8><body style="margin:0;background:#fff">' + live.replace(/https:\/\/media\.divinedunlop\.com\/ddtv\//g, 'file://' + path.join(PREV, 'botanic-dual-plush') + '/');
  const pf = path.join(OUT, 'classic-page.html'); fs.writeFileSync(pf, page);
  for (const [name, w] of [['1000', 1000], ['700', 700], ['390', 390]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, hasTouch: w < 500 }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.route('**/*', (r) => (/^(file|data):/.test(r.request().url()) ? r.continue() : r.abort()));
    await p.goto('file://' + pf); await p.waitForTimeout(500);
    const el = await p.$('#bdp-p-why-layers'); await el.scrollIntoViewIfNeeded();
    const m = await p.evaluate(() => { const e = document.querySelector('#bdp-p-why-layers'), q = e.getBoundingClientRect(), bad = [];
      e.querySelectorAll('*').forEach((x) => { const z = x.getBoundingClientRect(); if (z.width && (z.right > q.right + 1 || z.left < q.left - 62)) bad.push(x.className); });
      const gl = [...e.querySelectorAll('.lay-gl')]; const clip = [...e.querySelectorAll('.lay-ol>li')].filter((li) => li.scrollHeight > li.clientHeight + 1).length + gl.filter((g) => g.scrollHeight > g.clientHeight + 1).length;
      const rg = gl.map((g) => { const r = document.createRange(); r.selectNodeContents(g); return r.getBoundingClientRect(); }); if (rg[0].bottom > rg[1].top) bad.push('the two group names overlap');
      return { sw: document.documentElement.scrollWidth, w: window.innerWidth, bad: [...new Set(bad)].slice(0, 5), clip, cols: getComputedStyle(e.querySelector('.lay-wrap')).gridTemplateColumns.split(' ').length, imgw: e.querySelector('.lay-box>img').getBoundingClientRect().width }; });
    ok('Z4 ' + name + ' px: no horizontal overflow, no clipped entry, the picture ' + Math.round(m.imgw) + ' px wide, ' + m.cols + ' column(s)', m.sw <= m.w + 1 && !m.bad.length && !m.clip && m.imgw > 150, JSON.stringify(m));
    const col = async (sel, prop) => p.evaluate(([s, pr]) => getComputedStyle(document.querySelector(s))[pr], [sel, prop]);
    const rest = { band: await col('#bdp-p-why-layers .lay-b3', 'boxShadow'), pin: await col('#bdp-p-why-layers .lay-p3', 'backgroundColor'), li: await col('#bdp-p-why-layers .lay-ol>li:nth-child(3)', 'backgroundColor') };
    if (w >= 500) await p.hover('#bdp-p-why-layers .lay-ol>li:nth-child(3)'); else await p.click('#bdp-p-why-layers .lay-ol>li:nth-child(3)');
    await p.waitForTimeout(260);
    const on = { band: await col('#bdp-p-why-layers .lay-b3', 'boxShadow'), pin: await col('#bdp-p-why-layers .lay-p3', 'backgroundColor'), li: await col('#bdp-p-why-layers .lay-ol>li:nth-child(3)', 'backgroundColor'), other: await col('#bdp-p-why-layers .lay-b4', 'boxShadow') };
    ok('Z3 ' + name + ' px: ' + (w >= 500 ? 'hover' : 'a touch') + ' on entry 03 lights its layer, its number and itself, and no other layer', rest.band === 'none' && on.band !== 'none' && on.pin !== rest.pin && on.li !== rest.li && on.other === 'none', JSON.stringify([rest, on]));
    if (w >= 500) {
      await p.hover('#bdp-p-why-layers .lay-b5'); await p.waitForTimeout(260);
      const e5 = await col('#bdp-p-why-layers .lay-ol>li:nth-child(5)', 'backgroundColor'), e4 = await col('#bdp-p-why-layers .lay-ol>li:nth-child(4)', 'backgroundColor');
      ok('Z3 ' + name + ' px: hover on layer 05 lights entry 05 only', e5 !== rest.li && e4 === rest.li, e5 + ' / ' + e4);
      await p.focus('#bdp-p-why-layers .lay-ol>li:nth-child(1)'); await p.mouse.move(2, 2); await p.waitForTimeout(260);
      ok('Z3 ' + name + ' px: keyboard focus on entry 01 lights layer 01', (await col('#bdp-p-why-layers .lay-b1', 'boxShadow')) !== 'none');
      await el.screenshot({ path: path.join(OUT, 'classic-' + name + '.png') });
    }
    ok('Z4 ' + name + ' px: no script error', !errs.length, errs.join('|'));
    await ctx.close();
  }
  await b.close();
  const bad = results.filter((r) => !r.ok); console.log(results.length - bad.length + ' of ' + results.length + ' layer checks passed'); if (bad.length) process.exit(1);
})().catch((e) => { console.error(e); process.exit(2); });
