// Behaviour tests on the Ecwid imitation (preview/sim.html). usage: node tests/interaction.mjs   (AXE=<path to axe.min.js>)
// 3.15.0: there is no floating preview any more. A tile is a link: one click or one tap opens the model. Every tile has a very thin outline;
// the hover is a plain CSS lift. These tests cover the HTML itself, the layout at every size, the outline, the hover, one-click / one-tap
// entrance on mouse, keyboard and touch, Ecwid navigation, isolation, design laws and accessibility.
import { browser, page, BASE, sleep } from './lib.mjs';
import { collections } from '../src/data.mjs';
import fs from 'node:fs';
let pass = 0, fail = 0; const log = [], info = [];
const ok = (c, m) => { if (c) pass++; else { fail++; log.push('FAIL ' + m); } };
const br = await browser();
const S = (kind, q = '') => `${BASE}sim.html?page=${kind}${q}`;
const toTop = (p) => p.evaluate(() => { const r = document.querySelector('.ddc').getBoundingClientRect(); scrollTo(0, Math.max(0, r.top + scrollY - (innerWidth < 500 ? 180 : 70))); });
const center = async (p, sel) => { const b = await p.locator(sel).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
const moveTo = async (p, sel, steps = 6) => { const [x, y] = await center(p, sel); await p.mouse.move(x, y, { steps }); };
const onProduct = (p) => p.evaluate(() => /page=product/.test(location.search));
const popCount = (p) => p.evaluate(() => document.querySelectorAll('.ddc__pop, .ddc__pop-x, .ddc__row.is-open').length);

// ---------- 1. content in the HTML itself (no CSS, no script) ----------
for (const kind of ['mattress', 'topper']) {
  const c = collections[kind];
  const html = fs.readFileSync(new URL(`../ecwid/description-${kind}-3.15.0.html`, import.meta.url), 'utf8');
  const p = await page(br);
  await p.goto(S(kind, '&mode=none'));
  const d = await p.evaluate(() => ({
    tiles: [...document.querySelectorAll('.ddc__ra')].map((a) => [a.querySelector('.ddc__rn').firstChild.textContent.trim(), a.href]),
    links: [...document.querySelectorAll('.ddc__tiles a')].map((a) => a.href),
    imgs: [...document.querySelectorAll('.ddc__tiles img')].map((i) => [i.getAttribute('src'), i.getAttribute('alt')]),
    tags: [...document.querySelectorAll('.ddc__row')].map((li) => [(li.className.match(/ddc-m-(\w+)/) || [])[1], li.querySelector('.ddc__lab').textContent.trim(), li.querySelector('.ddc__ra').textContent.replace(/\s+/g, ' '), li.querySelector('.ddc__go').textContent.replace(/\s+/g, ' ').trim()]),
    text: document.querySelector('.ddc').textContent.replace(/\s+/g, ' '),
    pop: document.querySelectorAll('.ddc__pop').length,
  }));
  const famOrder = c.families.flatMap((f) => f.models);
  ok(JSON.stringify(d.tiles.map((t) => t[0])) === JSON.stringify(famOrder.map((id) => c.models.find((m) => m.id === id).name)), `${kind}: tiles are exactly the published models, in family order: ${d.tiles.map((t) => t[0])}`);
  ok(d.tiles.every((t, i) => t[1] === c.models.find((m) => m.id === famOrder[i]).url), `${kind}: every tile links to its verified product page`);
  ok(c.models.every((m) => d.links.filter((l) => l === m.url).length === 2), `${kind}: each model has a tile link and a View model & buy button, nothing else`);
  ok(d.pop === 0 && !/ddc__pop|Who it suits|You buy on the model page/.test(html), `${kind}: there is no preview card in the HTML`);
  ok(d.imgs.length === c.models.length && d.imgs.every(([s, a]) => a === ''), `${kind}: one decorative picture per tile (${d.imgs.length})`);
  ok(c.families.every((f) => f.models.every((id) => d.tags.find((x) => x[0] === id)[1] === f.name)), `${kind}: every model carries its family label: ${d.tags.map((x) => x[0] + '=' + x[1])}`);
  ok(d.tags.every((x) => x[3] === 'View model & buy ' + c.models.find((m) => m.id === x[0]).name), `${kind}: View model & buy on every tile`);
  ok(!/£|€|\$\d/.test(d.text), `${kind}: no price`);
  ok(!/\b(her|him|his|hers)\b/i.test(d.text), `${kind}: no gendered wording`);
  ok(!/no layers/i.test(d.text), `${kind}: no "No layers"`);
  ok(d.text.includes(c.question) && c.steps.every((s) => d.text.includes(s)), `${kind}: question and the three-step path are text in the page`);
  ok(c.families.every((f) => d.text.includes(f.name)), `${kind}: every family named`);
  ok(c.models.every((m) => d.text.includes(m.type) && d.text.includes(m.fn || m.row)), `${kind}: what each model is, and its key line, are text in the HTML (indexable)`);
  ok(!/<script|<style|<link|\son\w+=|style="/i.test(html), `${kind}: description uses classes, links and images only`);
  ok(html.length < (kind === 'mattress' ? 20000 : 8000), `${kind}: the description is small (${html.length} chars)`);
  await p.context().close();
}

// ---------- 2. CSS without the script: tiles are plain links ----------
{
  const p = await page(br);
  await p.goto(S('mattress', '&mode=css'));
  await p.waitForFunction(() => getComputedStyle(document.querySelector('.ddc')).fontFamily.includes('DDCChillax'));
  ok(await p.evaluate(() => getComputedStyle(document.querySelector('.ddc__tiles')).gridTemplateColumns.split(' ').length === 4), 'css-only: four columns');
  await moveTo(p, '.ddc-m-bio .ddc__bd'); await sleep(300);
  ok(await popCount(p) === 0, 'css-only: hover opens nothing (the tile is a link)');
  await p.mouse.click(...(await center(p, '.ddc-m-bio .ddc__rn'))); await sleep(250);
  ok(await onProduct(p), 'css-only: one click on a tile opens the model');
  await p.context().close();
}

// ---------- 3. one screen: the whole collection, the guide and the path, at every device size ----------
const fits = [[1280, 720], [1440, 900], [1920, 1080], [1366, 768], [1180, 820], [1024, 768], [820, 1180], [768, 1024], [390, 844], [360, 740], [430, 932]];
for (const [w, h] of fits) for (const kind of ['mattress', 'topper']) {
  const isTouch = w < 1200 && w !== 1280 && w !== 1366;
  const p = await page(br, { viewport: { width: w, height: h }, touch: isTouch, mobile: w < 500 });
  await p.goto(S(kind)); await p.waitForSelector('.ddc--js'); await p.evaluate(() => document.fonts.ready); await sleep(250);
  const m = await p.evaluate(() => {
    const r = document.querySelector('.ddc').getBoundingClientRect(); const tiles = [...document.querySelectorAll('.ddc__ra')].map((a) => a.getBoundingClientRect());
    const tops = new Set(tiles.map((t) => Math.round(t.top / 10)));
    return { h: Math.round(r.height), w: r.width, rows: tops.size, cols: getComputedStyle(document.querySelector('.ddc__tiles')).gridTemplateColumns.split(' ').length,
      of: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      clipped: [...document.querySelectorAll('.ddc .ddc__rn, .ddc .ddc__rd, .ddc .ddc__fam-n, .ddc .ddc__q, .ddc .ddc__st-t, .ddc .ddc__go')].filter((e) => e.offsetParent && (e.scrollWidth > e.clientWidth + 1)).map((e) => e.textContent.trim()),
      small: [...document.querySelectorAll('.ddc .ddc__ra')].filter((a) => a.getBoundingClientRect().height < 44).length + [...document.querySelectorAll('.ddc .ddc__go')].filter((a) => a.getBoundingClientRect().height < 28).length,
      under: new Set([...document.querySelectorAll('.ddc__lab')].map((h) => getComputedStyle(h).color)).size, fams: document.querySelectorAll('.ddc__fam').length,
      fs: Math.min(...[...document.querySelectorAll('.ddc__rn,.ddc__rd')].filter((e) => e.offsetParent).map((e) => parseFloat(getComputedStyle(e).fontSize))) };
  });
  info.push(`${kind} ${w}x${h}: component ${m.h}px tall, ${m.cols} column(s), ${m.rows} tile row(s)`);
  ok(m.of <= 0, `${kind} ${w}x${h}: no horizontal scroll`);
  ok(m.clipped.length === 0, `${kind} ${w}x${h}: nothing clipped: ${m.clipped}`);
  ok(m.small === 0, `${kind} ${w}x${h}: tiles are at least 44 px tall`);
  ok(m.under === m.fams, `${kind} ${w}x${h}: every family underlined in its own colour (${m.under}/${m.fams})`);
  ok(m.fs >= 13.5, `${kind} ${w}x${h}: tile text >= 13.5 px (${m.fs})`);
  if (w >= 700) {
    ok(m.cols === (kind === 'mattress' ? 4 : 3) && m.rows === (kind === 'mattress' ? 2 : 1), `${kind} ${w}x${h}: ${kind === 'mattress' ? '4 columns, 2 rows' : '3 columns, 1 row'} (${m.cols} x ${m.rows})`);
    if (!(isTouch && w >= 1024)) ok(m.h <= h - 60, `${kind} ${w}x${h}: whole collection (${m.h}px) fits in one window with room for the site header (60 px)`);
  } else {
    ok(m.cols === (kind === 'mattress' ? 2 : 1), `${kind} ${w}x${h}: phone layout ${m.cols} column(s)`);
    ok(m.h <= (kind === 'mattress' ? 1400 : 960), `${kind} ${w}x${h}: phone height ${m.h}px stays within about one screen`);
  }
  await p.context().close();
}

// ---------- 4. every tile has a very thin outline; the hover is a plain lift; one click opens the model (mouse and keyboard) ----------
for (const [w, h] of [[1440, 900], [1280, 720], [1920, 1080]]) {
  const p = await page(br, { viewport: { width: w, height: h } });
  await p.goto(S('mattress')); await p.waitForSelector('.ddc--js'); await p.evaluate(() => document.fonts.ready); await toTop(p); await sleep(300);
  const outline = await p.evaluate(() => [...document.querySelectorAll('.ddc__cube')].map((c) => { const s = getComputedStyle(c).boxShadow; return [/inset/.test(s) && /0px 0px 0px 1px|0px 0px 0px 1px/.test(s), s.slice(0, 80)]; }));
  ok(outline.length === 8 && outline.every((o) => o[0]), `${w}: all ${outline.length} models have a 1 px outline around them`);
  ok(await popCount(p) === 0, `${w}: no preview card exists`);
  // hover: lift, firmer outline, no card
  const before = await p.evaluate(() => { const c = document.querySelector('.ddc-m-bio .ddc__cube'); const s = getComputedStyle(c); return [s.transform, s.boxShadow]; });
  await moveTo(p, '.ddc-m-bio .ddc__bd'); await sleep(450);
  const after = await p.evaluate(() => { const c = document.querySelector('.ddc-m-bio .ddc__cube'); const s = getComputedStyle(c); return [s.transform, s.boxShadow, getComputedStyle(c.querySelector('.ddc__th img')).transform]; });
  ok(before[0] === 'none' && after[0] !== 'none' && /matrix\(1, 0, 0, 1, 0, -?\d/.test(after[0]), `${w}: hover lifts the tile (${before[0]} -> ${after[0]})`);
  ok(before[1] !== after[1], `${w}: hover firms the outline and adds a shadow`);
  ok(after[2] !== 'none', `${w}: hover zooms the picture slightly (${after[2]})`);
  ok(await popCount(p) === 0, `${w}: hover opens nothing`);
  // a hover on another tile only affects that tile
  const others = await p.evaluate(() => [...document.querySelectorAll('.ddc__cube')].filter((c) => !c.closest('.ddc-m-bio')).every((c) => getComputedStyle(c).transform === 'none'));
  ok(others, `${w}: only the hovered tile moves`);
  await p.mouse.move(w - 4, 4); await sleep(450);
  ok(await p.evaluate(() => getComputedStyle(document.querySelector('.ddc-m-bio .ddc__cube')).transform === 'none'), `${w}: pointer away: the tile settles back`);
  // one click on each part of the tile opens the model: picture, name, line, button, and the empty edge of the card
  for (const [label, get] of [
    ['picture', async () => center(p, '.ddc-m-bio .ddc__th')], ['name', async () => center(p, '.ddc-m-bio .ddc__rn')], ['key line', async () => center(p, '.ddc-m-bio .ddc__rd')],
    ['button', async () => center(p, '.ddc-m-bio .ddc__go')],
    ['card edge', async () => { const b = await p.locator('.ddc-m-bio .ddc__cube').boundingBox(); return [b.x + 3, b.y + b.height / 2]; }],
  ]) {
    await p.goto(S('mattress')); await p.waitForSelector('.ddc--js'); await toTop(p); await sleep(200);
    const [x, y] = await get(); await p.mouse.move(x, y, { steps: 3 }); await p.mouse.down(); await p.mouse.up(); await sleep(250);
    ok(await onProduct(p), `${w}: one click on the ${label} opens the model`);
  }
  // keyboard: Tab reaches the tile, a visible focus ring, Enter opens the model
  await p.goto(S('mattress')); await p.waitForSelector('.ddc--js'); await toTop(p); await sleep(200);
  await p.focus('.ddc-m-bio .ddc__ra'); await p.keyboard.press('Tab'); await p.keyboard.press('Shift+Tab'); await sleep(100);
  const fo = await p.evaluate(() => { const e = document.activeElement; const s = getComputedStyle(e); return [e.className, s.outlineStyle, parseFloat(s.outlineWidth)]; });
  ok(fo[1] !== 'none' && fo[2] >= 2, `${w}: keyboard focus on a tile is visible (${fo})`);
  await p.keyboard.press('Enter'); await sleep(250);
  ok(await onProduct(p), `${w}: Enter on a focused tile opens the model`);
  ok(p.errors.length === 0, `${w}: no JavaScript errors ` + p.errors.join(' | '));
  await p.context().close();
}

// ---------- 5. touch: ONE tap opens the model, wherever on the tile ----------
for (const [w, h, label] of [[390, 844, 'iPhone'], [430, 932, 'large phone'], [820, 1180, 'iPad portrait'], [1180, 820, 'iPad landscape']]) {
  const p = await page(br, { viewport: { width: w, height: h }, touch: true, mobile: w < 500 });
  await p.goto(S('mattress')); await p.waitForSelector('.ddc--js'); await p.evaluate(() => document.fonts.ready); await sleep(250);
  for (const [part, sel] of [['picture', '.ddc-m-bio .ddc__th'], ['name', '.ddc-m-bio .ddc__rn'], ['key line', '.ddc-m-bio .ddc__rd'], ['button', '.ddc-m-bio .ddc__go']]) {
    await p.goto(S('mattress')); await p.waitForSelector('.ddc--js'); await toTop(p); await sleep(200);
    await p.locator(sel).first().scrollIntoViewIfNeeded(); await sleep(150);
    await p.tap(sel); await sleep(300);
    ok(await onProduct(p), `${label} ${w}: one tap on the ${part} opens the model, no preview step`);
  }
  await p.goto(S('mattress')); await p.waitForSelector('.ddc--js'); await toTop(p); await sleep(200);
  await p.locator('.ddc-m-baby .ddc__cube').scrollIntoViewIfNeeded(); await sleep(150);
  const edge = await p.locator('.ddc-m-baby .ddc__cube').boundingBox();
  await p.touchscreen.tap(edge.x + 3, edge.y + edge.height / 2); await sleep(300);
  ok(await onProduct(p), `${label} ${w}: one tap on the edge of the card opens the model`);
  await p.goto(S('mattress')); await p.waitForSelector('.ddc--js'); await toTop(p); await sleep(200);
  ok(await popCount(p) === 0 && await p.evaluate(() => getComputedStyle(document.querySelector('.ddc-m-bio .ddc__cube')).transform === 'none'), `${label} ${w}: touch shows no preview and no hover effect`);
  ok(p.errors.length === 0, `${label} ${w}: no JavaScript errors ` + p.errors.join(' | '));
  await p.context().close();
}

// ---------- 6. Ecwid navigation ----------
{
  const p = await page(br);
  await p.goto(S('mattress')); await p.waitForSelector('.ddc--js');
  await p.click('nav a[data-route=topper]'); await p.waitForSelector('.ddc--topper.ddc--js');
  ok(await p.locator('.ddc__row').count() === 3, 'nav: topper map initialised after in-store navigation');
  await toTop(p); await moveTo(p, '.ddc-m-t_dual .ddc__ra'); await sleep(350);
  ok(await popCount(p) === 0, 'nav: hover opens nothing after navigation');
  await p.mouse.down(); await p.mouse.up(); await sleep(250);
  ok(await onProduct(p), 'nav: one click on a tile opens the product page');
  await p.goBack(); await p.waitForSelector('.ddc--topper.ddc--js'); await p.mouse.move(4, 4); await sleep(350);
  ok(await p.evaluate(() => document.querySelectorAll('.ddc').length === 1), 'nav: Back re-renders the interface fresh (one instance)');
  await p.goBack(); await p.waitForSelector('.ddc--mattress.ddc--js');
  await p.goForward(); await p.waitForSelector('.ddc--topper.ddc--js');
  ok(await p.evaluate(() => document.querySelectorAll('.ddc').length === 1), 'nav: Forward: one instance');
  for (let i = 0; i < 6; i++) { await p.click(`nav a[data-route=${i % 2 ? 'topper' : 'mattress'}]`); await sleep(120); }
  ok(await p.evaluate(() => document.querySelectorAll('.ddc[data-ddc]').length === 1 && window.Ecwid._renders > 6), 'nav: repeated navigation keeps a single initialised instance');
  ok(p.errors.length === 0, 'nav: errors ' + p.errors);
  await p.context().close();
}

// ---------- 7. isolation, pictures, layout shift, motion ----------
{
  const grab = (p) => p.evaluate(() => ['.ec-sort', '.grid', '.grid-product__title', '.grid-product__price', 'h1.page-title', '.ec-breadcrumbs', '.ins-tile--header nav a'].map((s) => { const cs = getComputedStyle(document.querySelector(s)); return [s, cs.font, cs.color, cs.margin, cs.padding, cs.display, cs.gridTemplateColumns].join('|'); }));
  const a = await page(br); await a.goto(S('mattress', '&mode=none')); const before = await grab(a); await a.context().close();
  const b = await page(br);
  const pics = [];
  b.on('request', (r) => { if (/\/(m|t)-[\w-]+\.webp/.test(r.url())) pics.push(r.url()); });
  await b.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  await b.goto(S('mattress')); await b.waitForSelector('.ddc--js'); await sleep(900);
  const after = await grab(b);
  ok(JSON.stringify(before) === JSON.stringify(after), 'styles do not leak into Ecwid elements');
  ok(pics.length === new Set(pics).size && pics.length <= 8, 'each model picture is requested once (' + pics.length + ')');
  await toTop(b); await moveTo(b, '.ddc-m-bio .ddc__ra'); await sleep(500);
  ok(pics.length === new Set(pics).size && pics.length <= 8, 'hovering downloads nothing extra (' + pics.length + ')');
  const cls = await b.evaluate(() => window.__cls);
  ok(cls < 0.1, 'layout shift on load ' + cls.toFixed(3));
  await b.context().close();
  const r = await page(br, { reduce: true }); await r.goto(S('mattress')); await r.waitForSelector('.ddc--js'); await toTop(r);
  ok(await r.evaluate(() => { const c = document.querySelector('.ddc-m-bio .ddc__cube'); const s = getComputedStyle(c); return s.transitionDuration === '0s' && getComputedStyle(c.querySelector('.ddc__th img')).transitionDuration === '0s'; }), 'reduced motion: the hover effect does not animate');
  await r.context().close();
}

// ---------- 7b. design law: capital letters always carry spacing; the family label appears once ----------
for (const [w, h] of [[1440, 900], [1280, 720], [390, 844]]) {
  const p = await page(br, { viewport: { width: w, height: h } });
  await p.goto(S('mattress')); await p.waitForSelector('.ddc--js'); await toTop(p); await sleep(300);
  const bad = await p.evaluate(() => [...document.querySelectorAll('.ddc *')].filter((e) => e.offsetParent && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && getComputedStyle(e).textTransform === 'uppercase').map((e) => { const cs = getComputedStyle(e); const ls = parseFloat(cs.letterSpacing) || 0; return [e.className, ls / parseFloat(cs.fontSize)]; }).filter(([c, r]) => r < 0.095));
  ok(bad.length === 0, `${w}: every uppercase text has letter-spacing of at least 0.1em ${JSON.stringify(bad)}`);
  const tags = await p.evaluate(() => [...document.querySelectorAll('.ddc__lab')].filter((e) => e.offsetParent).length);
  const dup = await p.evaluate(() => [...document.querySelectorAll('.ddc__tag, .ddc__fam-h')].filter((e) => e.offsetParent).length);
  ok(tags === 8 && dup === 0, `${w}: every model has its own family label above it, and nothing repeats it (${tags} labels, ${dup} duplicates)`);
  await p.context().close();
}

// ---------- 8. accessibility (axe) ----------
{
  const axeSrc = fs.readFileSync(process.env.AXE || new URL('../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
  for (const [w, h] of [[1440, 900], [390, 844]]) for (const kind of ['mattress', 'topper']) {
    const p = await page(br, { viewport: { width: w, height: h }, touch: w < 500, mobile: w < 500 });
    await p.goto(S(kind)); await p.waitForSelector('.ddc--js');
    await p.addScriptTag({ content: axeSrc });
    const run = () => p.evaluate(async () => (await axe.run(document.querySelector('.ddc'), { resultTypes: ['violations'] })).violations.map((v) => v.id + ':' + v.nodes.length));
    const v1 = await run();
    await toTop(p);
    if (w >= 500) await moveTo(p, '.ddc__row .ddc__ra');
    await sleep(450);
    const v2 = await run();
    ok(v1.length === 0 && v2.length === 0, `axe ${kind} ${w}: ${v1} / ${v2}`);
    await p.context().close();
  }
}

await br.close();
console.log(info.join('\n'));
console.log(log.join('\n'));
console.log(`interaction: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
