// The ONE loader (loader/ddtv-loader.html, v2.0) for all three models. Offline: the shop page and the media host are stubbed.
//   M1 Botanic Original (live product): its own pointer, both television files (tv + logos) are requested, the page is held
//   M2 Dual Plush, test product: not shown to a visitor without ?ddtv=test; with it, its own file is requested and the page is held
//   M3 Baby & Junior, test product: the same rule
//   M4 Dual Plush's LIVE id is NOT shown yet (the owner approves it before it goes into the live list)
//   M5 a pointer may only name a product of its own model (a Botanic pointer for a Dual Plush product is refused)
//   M6 a file must carry its model's prefix and the exact name form (a Botanic file for Dual Plush is refused; a traversal name is refused)
//   M7 an unknown model is refused; ?ddtv=off gives nothing at all
//   M8 no page error in any case
//   NODE_PATH=$(npm root -g) node tests/loader-models.mjs
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const code = readFileSync(join(root, 'loader', 'ddtv-loader.html'), 'utf8').replace(/^<script>|<\/script>\s*$/g, '');
let fails = 0; const ok = (c, m, x) => { console.log((c ? 'PASS ' : 'FAIL ') + m + (x ? '  [' + x + ']' : '')); if (!c) fails++; };
const BOT = 876405767, DP = 881185369, DP_LIVE = 775209252, BJ = 876311857;
const shell = `<!doctype html><html><head><style>.product-details__top{display:block;height:40px}.product-details__product-title{display:block;height:30px}#tile-product-details .ins-tile__wrap{margin-top:100px}.product-details__description{height:2000px}</style></head><body><div id="tile-product-details"><div class="ins-tile__wrap" id="slot"></div></div><script>window.Ecwid={OnPageLoaded:{add:function(f){window.__pl=f}}};</script></body></html>`;
const pointer = (p) => `<div id="ddtv-pointer" hidden data-ddtv-v="1" data-ddtv-model="${p.model}" data-ddtv-channel="${p.channel}" data-ddtv-product="${p.id}" data-ddtv-tv="${p.tv}" data-ddtv-phone="${p.phone || ''}"></div>`;
const page = (id, p) => `<div class="ecwid-productBrowser-ProductPage-${id}"><div class="product-details"><div class="product-details__top">Home / Store</div><h1 class="product-details__product-title">Name</h1><div class="product-details__description">Description ${p ? pointer(p) : ''}</div></div></div>`;
const b = await chromium.launch({ args: ['--no-sandbox'] });

// One visit: a fresh browser session, the loader runs on the shop page, the shop then draws product `id` with pointer `ptr` and announces it.
async function visit({ query = '', id, ptr }) {
  const ctx = await b.newContext({ viewport: { width: 1180, height: 820 }, screen: { width: 1180, height: 820 } });
  const p = await ctx.newPage(); await p.clock.install();
  const hits = [], errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.route('https://shop.test/**', (r) => r.fulfill({ contentType: 'text/html', body: shell }));
  await p.route('https://media.divinedunlop.com/**', (r) => { hits.push(new URL(r.request().url()).pathname.split('/').pop()); r.fulfill({ contentType: 'text/javascript', body: '/* stub */' }); });
  await p.goto('https://shop.test/p' + query);
  await p.evaluate((c) => { (0, eval)(c); }, code);
  await p.evaluate((h) => { document.getElementById('slot').innerHTML = h; }, page(id, ptr));
  await p.evaluate((i) => { window.__pl && window.__pl({ type: 'PRODUCT', productId: i }); }, id);
  await p.clock.runFor(1500);
  await new Promise((r) => setTimeout(r, 400));   // the stubbed host answers in real time
  const s = await p.evaluate(() => { const t = document.querySelector('.product-details__top'); const r = t.getBoundingClientRect(); return { go: document.documentElement.classList.contains('ddtv-go'), topHidden: r.width <= 1 && r.height <= 1, failed: document.documentElement.getAttribute('data-ddtv-load') }; });
  await ctx.close();
  return { ...s, hits, errs };
}
const TV = (m) => m + '-tv-0123456789abcdef0123.js';
const PH = (m) => m + '-phone-0123456789abcdef0123.js';

{ const r = await visit({ id: BOT, ptr: { model: 'botanic', channel: 'test', id: BOT, tv: TV('botanic'), phone: PH('botanic') } });
  ok(r.topHidden && !r.go && r.hits.includes(TV('botanic')), 'M1 Botanic Original (live product): its pointer is honoured without ?ddtv=test and its television file is requested; the page is held', JSON.stringify(r)); }
{ const r = await visit({ id: BOT, ptr: { model: 'botanic', channel: 'test', id: BOT, tv: TV('botanic') + ' botanic-tv-logos-0123456789abcdef0123.js', phone: PH('botanic') } });
  ok(r.hits.includes(TV('botanic')) && r.hits.includes('botanic-tv-logos-0123456789abcdef0123.js'), 'M1b a Botanic pointer may name two files (the television and its logos); both are requested', JSON.stringify(r.hits)); }
{ const r = await visit({ query: '?ddtv=test', id: DP, ptr: { model: 'botanic-dual-plush', channel: 'test', id: DP, tv: TV('botanic-dual-plush') } });
  ok(r.topHidden && r.hits.includes(TV('botanic-dual-plush')) && !r.go, 'M2 Dual Plush test product, with ?ddtv=test: its own file is requested and the page is held', JSON.stringify(r)); }
{ const r = await visit({ id: DP, ptr: { model: 'botanic-dual-plush', channel: 'test', id: DP, tv: TV('botanic-dual-plush') } });
  ok(!r.topHidden && r.hits.length === 0, 'M2b Dual Plush test product, WITHOUT ?ddtv=test: nothing is held and nothing is requested (the visitor sees the shop page)', JSON.stringify(r)); }
{ const r = await visit({ query: '?ddtv=test', id: BJ, ptr: { model: 'baby', channel: 'test', id: BJ, tv: TV('baby') } });
  ok(r.topHidden && r.hits.includes(TV('baby')), 'M3 Baby & Junior test product, with ?ddtv=test: its own file is requested and the page is held', JSON.stringify(r)); }
{ const r = await visit({ id: BJ, ptr: { model: 'baby', channel: 'test', id: BJ, tv: TV('baby') } });
  ok(!r.topHidden && r.hits.length === 0, 'M3b Baby & Junior, WITHOUT ?ddtv=test: nothing is held and nothing is requested', JSON.stringify(r)); }
{ const r = await visit({ query: '?ddtv=test', id: DP_LIVE, ptr: { model: 'botanic-dual-plush', channel: 'live', id: DP_LIVE, tv: TV('botanic-dual-plush') } });
  ok(!r.topHidden && r.hits.length === 0, 'M4 the Dual Plush LIVE id is not shown yet (not in the live list until the owner approves it)', JSON.stringify(r)); }
{ const r = await visit({ query: '?ddtv=test', id: DP, ptr: { model: 'botanic', channel: 'test', id: DP, tv: TV('botanic') } });
  ok(r.go && !r.topHidden && r.hits.length === 0, 'M5 a Botanic pointer on a Dual Plush product is refused: nothing is requested and the page is given back whole', JSON.stringify(r)); }
{ const r = await visit({ query: '?ddtv=test', id: DP, ptr: { model: 'botanic-dual-plush', channel: 'test', id: DP, tv: TV('botanic') } });
  ok(r.hits.length === 0 && r.go, 'M6 a Botanic file named by a Dual Plush pointer is refused (the file must carry its own model prefix)', JSON.stringify(r)); }
{ const r = await visit({ query: '?ddtv=test', id: DP, ptr: { model: 'botanic-dual-plush', channel: 'test', id: DP, tv: 'botanic-dual-plush-tv-../../evil.js' } });
  ok(r.hits.length === 0 && r.go, 'M6b a traversal name is refused and nothing is requested', JSON.stringify(r)); }
{ const r = await visit({ id: BOT, ptr: { model: 'evil', channel: 'test', id: BOT, tv: TV('evil') } });
  ok(r.hits.length === 0 && !r.topHidden, 'M7 an unknown model is refused', JSON.stringify(r)); }
{ const r = await visit({ query: '?ddtv=off', id: BOT, ptr: { model: 'botanic', channel: 'test', id: BOT, tv: TV('botanic') } });
  ok(r.hits.length === 0 && !r.topHidden, 'M7b ?ddtv=off: nothing is held and nothing is requested', JSON.stringify(r)); }
{ const r = await visit({ id: BOT, ptr: undefined });
  ok(r.hits.length === 0, 'M7c a product with no pointer requests nothing', JSON.stringify(r)); }
{ const all = await visit({ query: '?ddtv=test', id: DP, ptr: { model: 'botanic-dual-plush', channel: 'test', id: DP, tv: TV('botanic-dual-plush') } });
  ok(all.errs.length === 0, 'M8 no page error in the loader path', all.errs.join(' | ')); }
// M9: the REAL pointers, copied from each model's built description (the names are the ones built, not invented).
{ const r = await visit({ id: BOT, ptr: { model: 'botanic', channel: 'test', id: BOT, tv: 'botanic-tv-52645c89affc2d33dea9-52645c89affc2d33dea9.js', phone: 'botanic-phone-cd8c94a488659b020a61-cd8c94a488659b020a61.js' } });
  ok(r.topHidden && r.hits.includes('botanic-tv-52645c89affc2d33dea9-52645c89affc2d33dea9.js'), 'M9a the real Botanic pointer: its television file is requested and the page is held', JSON.stringify(r)); }
{ const r = await visit({ query: '?ddtv=test', id: DP, ptr: { model: 'botanic-dual-plush', channel: 'test', id: DP, tv: 'botanic-dual-plush-tv-501c230aff2f90843eb0-501c230aff2f90843eb0.js', phone: '' } });
  ok(r.topHidden && r.hits.includes('botanic-dual-plush-tv-501c230aff2f90843eb0-501c230aff2f90843eb0.js'), 'M9b the real Dual Plush pointer (test product, ?ddtv=test): its television file is requested and the page is held', JSON.stringify(r)); }
{ const r = await visit({ query: '?ddtv=test', id: BJ, ptr: { model: 'baby', channel: 'test', id: BJ, tv: 'baby-tv-91f8b7388865a7b4c586-91f8b7388865a7b4c586.js', phone: 'baby-phone-e7447256aff9a73de9db-e7447256aff9a73de9db.js' } });
  ok(r.topHidden && r.hits.includes('baby-tv-91f8b7388865a7b4c586-91f8b7388865a7b4c586.js'), 'M9c the real Baby & Junior pointer (test product, ?ddtv=test): its television file is requested and the page is held', JSON.stringify(r)); }

await b.close();
console.log(fails ? `\n${fails} model check(s) FAILED` : '\nAll three-model loader checks passed (offline: stubbed shop page and media host)');
process.exit(fails ? 1 : 0);
