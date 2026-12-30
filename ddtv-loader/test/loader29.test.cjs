/* Loader regression 2.9: every scenario of the 2.8 test runs against 2.8 (reference: the live paste) and 2.9 and must behave the same;
   the Ambient scenarios are new in 2.9.
   The Ecwid page is simulated; every request to the media host is intercepted, nothing leaves the machine.
   Usage: node ddtv-loader/test/loader.test.cjs   (exit code 1 on any failure) */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const HERE = __dirname;
const P27 = fs.readFileSync(path.join(HERE, '..', 'CUSTOM-JS-FIELD-PASTE-v2.8-ALL-MODELS.html'), 'utf8');
const V26 = P27.slice(P27.lastIndexOf('<script>') + 8, P27.lastIndexOf('</script>'));   /* the reference is 2.7 here (variable names kept from the 2.7 test) */
/* 2.7 is tested as it is pasted into Ecwid: the loader script of the paste file (the readable source is ddtv-loader-v2.7.js).
   The Custom JS field keeps 6000 characters at most and silently cuts the rest, so the whole paste must fit. */
const PASTE = fs.readFileSync(path.join(HERE, '..', 'CUSTOM-JS-FIELD-PASTE-v2.9-ALL-MODELS.html'), 'utf8');
if (PASTE.length > 5800) { console.error('FAIL the paste is ' + PASTE.length + ' characters; the Custom JS field keeps 6000'); process.exit(1); }
const V27 = PASTE.slice(PASTE.lastIndexOf('<script>') + 8, PASTE.lastIndexOf('</script>'));
if (!/__ddtvLoader/.test(V27) || /<\/?(script|body|html)/i.test(V27)) { console.error('FAIL the loader script of the paste is not whole'); process.exit(1); }
const H20 = 'a1b2c3d4e5f60718293a';
const ptr = (o) => `<div id="ddtv-pointer" hidden data-ddtv-v="1" data-ddtv-model="${o.model}" data-ddtv-channel="${o.channel}" data-ddtv-product="${o.id}" data-ddtv-tv="${o.tv}" data-ddtv-phone="${o.phone != null ? o.phone : o.tv}"></div>`;
const LONG = '<p>' + 'Natural latex text for readers and search engines. '.repeat(4) + '</p>';

function page(o) {
  return `<!doctype html><html><head></head><body>
<script>window.__got=[];window.Ecwid={OnPageLoaded:{f:[],add:function(fn){this.f.push(fn)}}};</script>
<script>${o.loader}</script>
<div id="root"></div>
<script>setTimeout(function(){
  document.getElementById('root').innerHTML='<div class="ecwid-productBrowser-ProductPage-${o.id}"><div class="product-details"><div class="product-details__product-title">T</div><div class="product-details__description">${(o.desc || '').replace(/'/g, "\\'")}</div></div></div>';
  var ann=function(){Ecwid.OnPageLoaded.f.forEach(function(fn){fn({type:'PRODUCT',productId:${o.id}})})};
  if (${o.sameTick ? 1 : 0}) ann(); else setTimeout(ann, 60);
}, 200);</script></body></html>`;
}

const CASES = [
  { n: 'Botanic Original live pointer', id: 831592302, desc: ptr({ model: 'botanic', channel: 'live', id: 831592302, tv: `botanic-tv-${H20}.js botanic-assist-${H20}.js` }) + LONG, want: { load: [`botanic-tv-${H20}.js`, `botanic-assist-${H20}.js`] }, same: true },
  { n: 'Botanic Dual Plush live pointer', id: 775209252, desc: ptr({ model: 'botanic-dual-plush', channel: 'live', id: 775209252, tv: `botanic-dual-plush-tv-${H20}.js` }) + LONG, want: { load: [`botanic-dual-plush-tv-${H20}.js`] }, same: true },
  { n: 'Botanic test product without ?ddtv=test', id: 876405767, desc: ptr({ model: 'botanic', channel: 'test', id: 876405767, tv: `botanic-tv-${H20}.js` }) + LONG, want: { load: [] }, same: true },
  { n: 'Botanic test product with ?ddtv=test', q: '?ddtv=test', id: 876405767, desc: ptr({ model: 'botanic', channel: 'test', id: 876405767, tv: `botanic-tv-${H20}.js` }) + LONG, want: { load: [`botanic-tv-${H20}.js`] }, same: true },
  { n: 'Baby test product with ?ddtv=test', q: '?ddtv=test', id: 876311857, desc: ptr({ model: 'baby', channel: 'test', id: 876311857, tv: `baby-tv-${H20}.js` }) + LONG, want: { load: [`baby-tv-${H20}.js`] }, same: true },
  { n: 'Wrong prefix refused (Bio file on Botanic)', id: 831592302, desc: ptr({ model: 'botanic', channel: 'live', id: 831592302, tv: `bio-comfort-tv-${H20}.js` }) + LONG, want: { load: [], freeMs: 2500 }, same: true },
  { n: 'Unknown model refused', id: 831592302, desc: ptr({ model: 'other', channel: 'live', id: 831592302, tv: `other-tv-${H20}.js` }) + LONG, want: { load: [], freeMs: 2500 }, same: true },
  { n: 'Phone gets the phone list', q: '?ddtv=phone', id: 831592302, desc: ptr({ model: 'botanic', channel: 'live', id: 831592302, tv: `botanic-tv-${H20}.js`, phone: `botanic-phone-${H20}.js` }) + LONG, want: { load: [`botanic-phone-${H20}.js`] }, same: true },
  { n: '?ddtv=off loads nothing', q: '?ddtv=off', id: 831592302, desc: ptr({ model: 'botanic', channel: 'live', id: 831592302, tv: `botanic-tv-${H20}.js` }) + LONG, want: { load: [] }, same: true },
  /* new in 2.7 */
  { n: 'Bio Comfort live pointer', id: 644897086, desc: ptr({ model: 'bio-comfort', channel: 'live', id: 644897086, tv: `bio-comfort-tv-${H20}.js` }) + LONG, want: { load: [`bio-comfort-tv-${H20}.js`] }, same: true },
  { n: 'Bio Comfort Dual Plush live pointer', id: 775209253, desc: ptr({ model: 'bio-comfort-dual-plush', channel: 'live', id: 775209253, tv: `bio-comfort-dual-plush-tv-${H20}.js` }) + LONG, want: { load: [`bio-comfort-dual-plush-tv-${H20}.js`] }, same: true },
  { n: 'Bio test-channel pointer on the live product, ordinary visitor', id: 644897086, desc: ptr({ model: 'bio-comfort', channel: 'test', id: 644897086, tv: `bio-comfort-tv-${H20}.js` }) + LONG, want: { load: [], freeMs: 2500 }, same: true },
  { n: 'Bio test-channel pointer on the live product, ?ddtv=test', q: '?ddtv=test', id: 644897086, desc: ptr({ model: 'bio-comfort', channel: 'test', id: 644897086, tv: `bio-comfort-tv-${H20}.js` }) + LONG, want: { load: [`bio-comfort-tv-${H20}.js`] }, same: true },
  { n: 'Listed product without a pointer is given back at once', id: 644897086, desc: LONG, want: { load: [], freeMs: 2500 }, same: true },
  { n: 'Refused pointer, Ecwid draws and announces in one step: page given back and kept shown', sameTick: true, id: 831592302, desc: ptr({ model: 'botanic', channel: 'live', id: 831592302, tv: `bio-comfort-tv-${H20}.js` }) + LONG, want: { load: [], freeMs: 2500 }, same: true },
  { n: 'Dual Plush file name does not pass as Bio Comfort Dual', id: 775209253, desc: ptr({ model: 'bio-comfort-dual-plush', channel: 'live', id: 775209253, tv: `botanic-dual-plush-tv-${H20}.js` }) + LONG, want: { load: [] }, same: true },
  /* new in 2.8: Orthopaedic Coconut Coir */
  { n: 'Orthopaedic live pointer', id: 644846882, desc: ptr({ model: 'orthopaedic', channel: 'live', id: 644846882, tv: `orthopaedic-tv-${H20}.js`, phone: ' ' }) + LONG, want: { load: [`orthopaedic-tv-${H20}.js`] }, same: true },
  { n: 'Orthopaedic on a phone: no phone file, the page is given back', q: '?ddtv=phone', id: 644846882, desc: ptr({ model: 'orthopaedic', channel: 'live', id: 644846882, tv: `orthopaedic-tv-${H20}.js`, phone: '' }) + LONG, want: { load: [], freeMs: 2500 }, same: true },
  { n: 'Botanic file name does not pass as Orthopaedic', id: 644846882, desc: ptr({ model: 'orthopaedic', channel: 'live', id: 644846882, tv: `botanic-tv-${H20}.js` }) + LONG, want: { load: [], freeMs: 2500 }, same: true },
  { n: 'Orthopaedic file name does not pass as Botanic', id: 831592302, desc: ptr({ model: 'botanic', channel: 'live', id: 831592302, tv: `orthopaedic-tv-${H20}.js` }) + LONG, want: { load: [], freeMs: 2500 }, same: true },
  { n: 'Orthopaedic model on another product refused', id: 644897086, desc: ptr({ model: 'orthopaedic', channel: 'live', id: 644897086, tv: `orthopaedic-tv-${H20}.js` }) + LONG, want: { load: [], freeMs: 2500 }, same: true },
  { n: 'Orthopaedic page without a pointer is given back at once', id: 644846882, desc: LONG, want: { load: [], freeMs: 2500 }, same: true },
  /* new in 2.9: Ambient */
  { n: 'Ambient live pointer', id: 644710849, desc: ptr({ model: 'ambient', channel: 'live', id: 644710849, tv: `ambient-tv-${H20}.js`, phone: ' ' }) + LONG, want: { load: [`ambient-tv-${H20}.js`] }, v26: { load: [] } },
  { n: 'Ambient on a phone: no phone file, the page is given back', q: '?ddtv=phone', id: 644710849, desc: ptr({ model: 'ambient', channel: 'live', id: 644710849, tv: `ambient-tv-${H20}.js`, phone: '' }) + LONG, want: { load: [], freeMs: 2500 }, v26: { load: [] } },
  { n: 'Botanic file name does not pass as Ambient', id: 644710849, desc: ptr({ model: 'ambient', channel: 'live', id: 644710849, tv: `botanic-tv-${H20}.js` }) + LONG, want: { load: [], freeMs: 2500 }, v26: { load: [] } },
  { n: 'Ambient model on another product refused', id: 831592302, desc: ptr({ model: 'ambient', channel: 'live', id: 831592302, tv: `ambient-tv-${H20}.js` }) + LONG, want: { load: [], freeMs: 2500 }, same: true },
  { n: 'Ambient page without a pointer is given back at once', id: 644710849, desc: LONG, want: { load: [], freeMs: 2500 }, v26: { load: [] } },
];

async function run(browser, loader, c) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const pg = await ctx.newPage();
  await pg.route('https://media.divinedunlop.com/**', (r) => { const f = r.request().url().split('/').pop(); r.fulfill({ contentType: 'application/javascript', body: `window.__got.push(${JSON.stringify(f)});` }); });
  await pg.route('https://shop.test/**', (r) => r.fulfill({ contentType: 'text/html', body: page({ loader, id: c.id, desc: c.desc, sameTick: c.sameTick }) }));
  const t0 = Date.now();
  await pg.goto('https://shop.test/p' + (c.q || ''));
  let freeAt = null, seenHidden = false;
  for (let i = 0; i < 40; i++) {
    await pg.waitForTimeout(100);
    const st = await pg.evaluate(() => { const x = document.querySelector('.product-details'); return x ? getComputedStyle(x).visibility : 'absent'; });
    if (freeAt == null && st === 'visible') freeAt = Date.now() - t0;
    if (st !== 'absent') seenHidden = seenHidden || st === 'hidden';
  }
  const got = await pg.evaluate(() => window.__got);
  const early = await pg.evaluate(() => (document.getElementById('ddtv-early') || {}).textContent || '');
  await ctx.close();
  return { got, freeAt, early, seenHidden };
}

(async () => {
  const browser = await chromium.launch();
  let fail = 0;
  for (const c of CASES) {
    const a = await run(browser, V27, c), b = await run(browser, V26, c);
    const exp = c.want, exp26 = c.same ? c.want : c.v26;
    const ok27 = JSON.stringify(a.got) === JSON.stringify(exp.load) && (!exp.freeMs || (a.freeAt != null && a.freeAt <= exp.freeMs));
    const ok26 = JSON.stringify(b.got) === JSON.stringify(exp26.load) && (!c.same || !exp.freeMs || (b.freeAt != null && b.freeAt <= exp.freeMs));
    if (!ok27 || !ok26) fail++;
    console.log(`${ok27 && ok26 ? 'PASS' : 'FAIL'}  ${c.n}\n      2.9 loaded ${JSON.stringify(a.got)} page shown after ${a.freeAt == null ? 'still hidden at 4 s' : a.freeAt + ' ms'}${a.seenHidden ? ' (was held hidden)' : ''} | 2.8 loaded ${JSON.stringify(b.got)} page shown after ${b.freeAt == null ? 'still hidden at 4 s' : b.freeAt + ' ms'}`);
  }
  /* the quiet field keeps Botanic's colour and gives Bio its own */
  const e = (await run(browser, V27, CASES[0])).early;
  const colourOk = /831592302[^{]*\{content:""[^}]*background:#f7f7ee/.test(e) && /644897086[^{]*\{content:""[^}]*background:linear-gradient\(180deg,#F5FAFD/.test(e) && /644846882[^{]*\{content:""[^}]*background:#F7F7F7/.test(e);
  if (!colourOk) fail++;
  console.log(`${colourOk ? 'PASS' : 'FAIL'}  Loading field colour per model (Botanic #f7f7ee, Bio light gradient, Orthopaedic #F7F7F7)`);
  await browser.close();
  console.log(fail ? `\n${fail} FAILED` : `\nALL ${CASES.length + 1} PASSED`);
  process.exit(fail ? 1 : 0);
})();
