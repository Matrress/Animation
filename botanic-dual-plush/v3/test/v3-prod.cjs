/* Revision 19, after publishing: the LIVE product pages exactly as a customer gets them (nothing routed, nothing substituted).
   node v3/test/v3-prod.cjs <out-dir> [model ...]
   Per model, desktop 1440 x 1000:
     P1  the description's pointer names the Revision 19 television file, it comes from media.divinedunlop.com with the published bytes
     P2  the permanent product subtitle in the header
     P3  no file from media.divinedunlop.com fails; every picture of the first screen is loaded
     P4  the Overview plays the model's own preview film, muted, by itself
     P5  a topic clip plays by itself in its place (no Play Clip button), the right film for the topic
     P6  Watch the Full Film: this model's YouTube film; Close Film returns
     P7  the gallery's photos load; Research & Sources lists its sources with working addresses
     R4-R9  sizes, the shop's prices and price steps (with the live promotion), automatic choice, every shop option set, review price
     P8  a manual correction is kept ("Your Own Choice") and set in the shop's option
     R10/R11  Classic View and back, the selection kept
     B1  Add to Bag puts exactly this configuration in the Ecwid bag (the shop's own option texts), at the shop's price
     B2  Go to Checkout opens the shop's bag with the item, the promo code field and the total in £; nothing is ordered
     B3  the bag is emptied again
   Tablet portrait 820 x 1180, tablet landscape 1180 x 820: the television, its composition, the preview film. Phone 390 x 844: the phone
   version (unchanged) loads. Never: a payment, an order, a customer's data. */
const { chromium, devices } = require('playwright');
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const [OUT, ...ONLY] = process.argv.slice(2);
const DIST = path.join(__dirname, '..', 'dist');
const PAGES = { 'botanic-dual-plush': 'https://divinedunlop.com/products/botanic-dual-plush-100-organic-latex-mattress-organic-latex-topper',
  botanic: 'https://divinedunlop.com/products/botanic-original-100-organic-latex-mattress-dunlop' };
const PID = { 'botanic-dual-plush': 775209252, botanic: 831592302 };
const SUB = { 'botanic-dual-plush': 'Custom 100% Organic Latex Mattress & Latex Topper', botanic: 'Custom 100% Organic Latex Mattress' };
const OWN = { 'botanic-dual-plush': 'dual-plush-main-loop-faststart-73957f6bc0b92a0e8cda.mp4', botanic: 'botanic-natural-latex-mattress-premium-presentation-loop.mp4' };
const YT = { 'botanic-dual-plush': 'FSw83eJfTzc', botanic: 'j-cXNcRgJ-A' };
const tvFile = (m) => fs.readdirSync(DIST).find((f) => f.startsWith(m === 'botanic' ? 'botanic-tv-r19-' : 'botanic-dual-plush-tv-r19-'));
const results = [];
function ok(name, cond, note) { results.push({ name, ok: !!cond, note: note || '' }); console.log((cond ? '  ok   ' : '  FAIL ') + name + (note ? ' (' + String(note).slice(0, 300) + ')' : '')); }
const R = 'const r = document.getElementById("ddtv-experience").shadowRoot;';
const ev = (p, body) => p.evaluate(new Function(R + body));
const go = (p, to) => p.evaluate((t) => window.__ddtvApp.go(t), to);

async function open(b, model, opts) {
  const ctx = await b.newContext(opts);
  const p = await ctx.newPage();
  const errs = [], net = [];
  p.on('pageerror', (e) => errs.push(e.message));
  const bodies = {};
  p.on('response', (rs) => { const u = rs.url(); if (/media\.divinedunlop\.com/.test(u)) { net.push({ u: u.split('?')[0], s: rs.status() }); if (/-tv-r19-[0-9a-f]{20}\.js/.test(u)) bodies.tv = rs.body().catch((e) => null); } });
  p.on('requestfailed', (rq) => { const u = rq.url(); if (/media\.divinedunlop\.com/.test(u) && !/\.mp4/.test(u)) net.push({ u: u.split('?')[0], s: 'failed ' + (rq.failure() || {}).errorText }); });
  await p.goto(PAGES[model], { waitUntil: 'domcontentloaded', timeout: 90000 });
  for (const t of ['Decline', 'Accept']) { try { await p.click('text=' + t, { timeout: 2500 }); break; } catch (e) { /* no banner */ } }
  return { ctx, p, errs, net, bodies };
}
async function mounted(p, sel) {
  for (let i = 0; i < 160; i++) { if (await p.evaluate((s) => { const h = document.getElementById('ddtv-experience'); return !!(h && h.shadowRoot && h.shadowRoot.querySelector(s)); }, sel)) return true; await p.waitForTimeout(250); }
  return false;
}
const vinfo = (p, sel) => ev(p, 'const v = r.querySelector(' + JSON.stringify(sel) + '); return v ? { src: (v.currentSrc || v.src).split("/").pop(), paused: v.paused, ended: v.ended, dur: v.duration, t: v.currentTime, muted: v.muted, rs: v.readyState, fit: getComputedStyle(v).objectFit } : null;');

async function desktop(b, model) {
  const tag = model + ' prod';
  const { ctx, p, errs, net, bodies } = await open(b, model, { viewport: { width: 1440, height: 1000 } });
  const shot = (n) => p.locator('#ddtv-experience').screenshot({ path: path.join(OUT, model + '-prod-' + n + '.png') });
  ok(tag + ' P0 the television is on the page', await mounted(p, '.v3 .ovm'));
  const ptr = await p.evaluate(() => (document.getElementById('ddtv-pointer') || {}).getAttribute ? document.getElementById('ddtv-pointer').getAttribute('data-ddtv-tv') : null);
  const tv = tvFile(model), local = crypto.createHash('sha256').update(fs.readFileSync(path.join(DIST, tv))).digest('hex');
  const got = net.find((x) => x.u.endsWith('/ddtv/' + tv));
  /* the bytes of the response the browser itself received for the script */
  let remote = null; try { const bb = await bodies.tv; remote = bb ? crypto.createHash('sha256').update(bb).digest('hex') : 'no body'; } catch (e) { remote = String(e); }
  ok(tag + ' P1 the pointer names ' + tv + ', loaded from the media host, the published bytes', !!ptr && ptr.indexOf(tv) === 0 && got && got.s === 200 && remote === local, ptr + ' / ' + (got && got.s) + ' / ' + String(remote).slice(0, 80));
  await ev(p, 'document.getElementById("ddtv-experience").scrollIntoView({ block: "start" });');
  const sub = await ev(p, 'const e = r.querySelector(".sig .n2"); return e ? e.textContent : null;');
  ok(tag + ' P2 the product subtitle: ' + SUB[model], sub === SUB[model], sub);
  let pics = false;
  for (let i = 0; i < 60 && !pics; i++) { pics = await ev(p, 'const st = r.querySelector("#st").getBoundingClientRect(); const im = [...r.querySelectorAll("img")].filter((i) => { const q = i.getBoundingClientRect(); return q.width && q.bottom > st.top && q.top < st.bottom; }); return im.length > 0 && im.every((i) => i.complete && i.naturalWidth > 0);'); if (!pics) await p.waitForTimeout(250); }
  await p.waitForTimeout(6000);
  const bad = net.filter((x) => x.s !== 200 && x.s !== 206 && x.s !== 304);
  ok(tag + ' P3 every picture of the first screen loaded, no media file failed', pics && !bad.length, bad.map((x) => x.u.split('/').pop() + ' ' + x.s).join(', '));
  const v = await vinfo(p, '#pvv');
  ok(tag + ' P4 the Overview plays its own preview film, muted, by itself (a short film ends on Replay)', v && v.src === OWN[model] && v.muted && ((!v.paused && v.rs >= 3 && v.t > 0.3) || (v.ended && v.t > 4)), JSON.stringify(v));
  await shot('1-overview');
  /* a topic clip */
  const C = JSON.parse(fs.readFileSync(path.join(DIST, model + '-c.json'), 'utf8'));
  let clip = null;
  C.topics.some((t, ti) => t.qs.some((q, qi) => { if (q.fig && q.fig.clip) { clip = { ti, qi, file: C.clips[q.fig.clip].file.split('/').pop(), title: t.title + ' / ' + q.label }; return true; } return false; }));
  await go(p, { k: 'q', t: clip.ti, q: clip.qi, tab: 'qa' }); await p.waitForTimeout(4000);
  const c = await vinfo(p, '.fig.clip video');
  const nb = await ev(p, 'return !r.querySelector("[data-clipplay]") && !/Play Clip/i.test(r.textContent);');
  ok(tag + ' P5 ' + clip.title + ': the clip ' + clip.file + ' plays by itself in its place, no Play Clip button', c && c.src === clip.file && !c.paused && c.t > 0.5 && nb, JSON.stringify(c));
  await shot('2-topic-clip');
  /* the full film */
  await go(p, { k: 'home' }); await p.waitForTimeout(900);
  await ev(p, 'r.querySelector("[data-film]").click();'); await p.waitForTimeout(800);
  await ev(p, 'const x = r.querySelector("[data-filmplay]"); if (x) x.click();'); await p.waitForTimeout(2500);   /* Revision 19.9: Botanic Dual Plush opens the film playing at once, so there is no second press; Botanic Original still has its poster */
  const ifr = await ev(p, 'const f = r.querySelector(".fmp iframe"); return f ? f.getAttribute("src") : null;');
  ok(tag + ' P6 Watch the Full Film: this model\'s YouTube film', !!ifr && ifr.indexOf('/embed/' + YT[model] + '?') > 0, ifr);
  await shot('3-film');
  await ev(p, 'const b = r.querySelector("[data-close]") || r.querySelector("[data-back]"); if (b) b.click();'); await p.waitForTimeout(900);
  ok(tag + ' P6b Close Film returns to the Overview', await ev(p, 'return !!r.querySelector(".ovm") && !r.querySelector(".fmp iframe");'));
  /* gallery and Research & Sources */
  await go(p, { k: 'gal', i: -1 }); await p.waitForTimeout(800);
  let gl = false; for (let i = 0; i < 40 && !gl; i++) { gl = await ev(p, 'const im = [...r.querySelectorAll(".gt img")]; return im.length > 0 && im.every((i) => i.complete && i.naturalWidth > 0);'); if (!gl) await p.waitForTimeout(250); }
  ok(tag + ' P7 the gallery\'s photos load', gl);
  await go(p, { k: 'research' }); await p.waitForTimeout(900);
  const rs = await ev(p, 'return [...r.querySelectorAll(".rsl a")].map((a) => a.href);');
  /* the source sites themselves (PubMed, EPA) cannot be reached from this test machine's network; their addresses are checked here */
  ok(tag + ' P7b Research & Sources: ' + rs.length + ' sources, each a full https address, opening in a new tab', rs.length >= 3 && rs.every((u) => /^https:\/\/(pubmed\.ncbi\.nlm\.nih\.gov|www\.epa\.gov)\//.test(u)) && await ev(p, 'return [...r.querySelectorAll(".rsl a")].every((a) => a.target === "_blank" && /noopener/.test(a.rel));'), rs.join(' '));
  await shot('4-research');
  /* the selection on the shop's own options */
  await go(p, { k: 'step', role: 'size' }); await p.waitForTimeout(800);
  const nSizes = await ev(p, 'return r.querySelectorAll("[data-pick=size]").length;');
  ok(tag + ' R4 22 sizes, Custom Made to Order in view', nSizes === 22 && /Custom Made to Order/.test(await ev(p, 'return r.querySelector(".szh").textContent;')), String(nSizes));
  await ev(p, 'r.querySelectorAll("[data-pick=size]")[7].click();'); await p.waitForTimeout(3000);
  const priceTv = await ev(p, 'return (r.querySelector(".yp .p0") || {}).textContent || "";');
  const priceShop = await p.evaluate(() => (document.querySelector('.details-product-price__value') || {}).textContent || '');
  ok(tag + ' R5 the shop\'s own price on the television', !!priceShop.trim() && priceTv.indexOf(priceShop.trim()) === 0, priceTv + ' / ' + priceShop.trim());
  const dl = await ev(p, 'return [...r.querySelectorAll(".ld .pr")].map((e) => e.textContent.trim());');
  ok(tag + ' R6 each depth shows the shop\'s own price step', dl.length >= 2 && dl[0] === 'Included' && dl.slice(1).every((x) => /^\+ £\d/.test(x)), JSON.stringify(dl));
  await ev(p, 'r.querySelectorAll("[data-pick=depth]")[0].click();'); await p.waitForTimeout(2500);
  await p.evaluate((orig) => { const r = document.getElementById('ddtv-experience').shadowRoot; const t = (id, v) => { const e = r.querySelector('#' + id); e.focus(); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }; t('kg', '72'); if (orig) t('cm', '176'); }, model === 'botanic');
  await p.waitForTimeout(2600);
  const want = model === 'botanic' ? 'Medium' : 'Firm + Medium';
  const shopFirm = () => p.evaluate(() => { const o = [...document.querySelectorAll('.details-product-option')].find((x) => /firm|mix/i.test(x.textContent)); const s = o && o.querySelector('select'); return s && s.selectedIndex > 0 ? s.options[s.selectedIndex].text : null; });
  const firm = await p.evaluate(() => window.__ddtvApp.S.firmness), sf = await shopFirm();
  ok(tag + ' R7 72 kg' + (model === 'botanic' ? ' / 176 cm' : '') + ': ' + want + ' chosen automatically, and in the shop\'s option', firm === want && !!sf && new RegExp('\\b' + want.toUpperCase().replace(' + ', ' - ') + '\\b').test(sf.toUpperCase()), firm + ' / ' + sf);
  await shot('5-firmness-auto');
  /* the customer's own correction */
  const other = await ev(p, 'const b = [...r.querySelectorAll("[data-pick=firmness]")].find((x) => !x.classList.contains("on") && !x.closest(".spec") && x.tagName === "BUTTON"); if (!b) return null; b.click(); return b.getAttribute("data-v") || b.textContent;');
  await p.waitForTimeout(2600);
  await go(p, { k: 'step', role: 'firmness' }); await p.waitForTimeout(900);
  const firm2 = await p.evaluate(() => window.__ddtvApp.S.firmness), sf2 = await shopFirm();
  ok(tag + ' P8 the customer\'s own choice is kept and set in the shop', !!other && firm2 !== want && !!sf2 && sf2 !== sf && /Your Own Choice/.test(await ev(p, 'return r.querySelector(".sbody").textContent;')), firm2 + ' / ' + sf2);
  await shot('6-own-choice');
  await go(p, { k: 'step', role: 'cover' }); await p.waitForTimeout(800);
  await ev(p, 'r.querySelectorAll("[data-pick=cover]")[0].click();'); await p.waitForTimeout(1500);
  if (model === 'botanic-dual-plush') { await ev(p, 'const f = r.querySelectorAll("[data-pick=finish]")[0]; if (f) f.click();'); await p.waitForTimeout(2500); }
  const sel = await p.evaluate(() => [...document.querySelectorAll('.details-product-option select')].map((s) => s.selectedIndex > 0 ? s.options[s.selectedIndex].text.trim() : null));
  ok(tag + ' R8 every shop option carries the choice', sel.length && sel.every(Boolean), JSON.stringify(sel));
  await go(p, { k: 'review' }); await p.waitForTimeout(1200);
  const pr = await p.evaluate(() => [(document.getElementById('ddtv-experience').shadowRoot.querySelector('.yp .p0') || {}).textContent || '', (document.querySelector('.details-product-price__value') || {}).textContent || '']);
  ok(tag + ' R9 the review shows the shop\'s final price, Custom Made to Order', !!pr[1].trim() && pr[0].indexOf(pr[1].trim()) === 0 && /Custom Made to Order/.test(await ev(p, 'return r.querySelector(".sth").textContent;')), pr.join(' / '));
  await shot('7-review');
  /* Classic View and back */
  await ev(p, 'r.querySelector("[data-classic]").click();'); await p.waitForTimeout(3500);
  ok(tag + ' R10 the Classic View: the shop page with the same choices', await p.evaluate(() => [...document.querySelectorAll('.details-product-option select')].every((s) => s.selectedIndex > 0)));
  await p.screenshot({ path: path.join(OUT, model + '-prod-8-classic.png') });
  const back = await p.evaluate(() => { const b = document.getElementById('ddtv-back'); if (b) b.click(); return !!b; }); await p.waitForTimeout(1500);
  ok(tag + ' R11 back in the Interactive View, the selection kept', back && (await p.evaluate(() => window.__ddtvApp.S.firmness)) === firm2);
  /* the bag: exactly this configuration, then emptied; no checkout step is submitted */
  const cartGet = () => p.evaluate(() => new Promise((res) => { try { window.Ecwid.Cart.get((c) => res({ n: c.productsQuantity, items: (c.items || []).map((i) => ({ id: i.product.id, q: i.quantity, opts: Object.values(i.options || {}).map((x) => String(x).trim()), price: i.product.price })) })); } catch (e) { res({ err: String(e) }); } }));
  const before = await cartGet();
  await go(p, { k: 'review' }); await p.waitForTimeout(800);
  const added = await ev(p, 'const b = r.querySelector("[data-bag=add]"); if (!b) return false; b.click(); return true;');
  let cart = null; for (let i = 0; i < 30; i++) { await p.waitForTimeout(500); cart = await cartGet(); if (cart.n > (before.n || 0)) break; }
  const item = cart && cart.items && cart.items.find((i) => i.id === PID[model]);
  const norm = (s) => String(s).toUpperCase().replace(/\s*\(\s*[+-]\s*£[\d,. ]+\)\s*$/, '').replace(/\s+/g, ' ').trim();
  const optOk = item && sel.every((s) => item.opts.some((o) => norm(o) === norm(s)));
  ok(tag + ' B1 Add to Bag: this product, quantity 1, exactly the chosen options', added && item && item.q === 1 && optOk, JSON.stringify({ before: before.n, cart: cart && cart.n, item, sel }));
  await ev(p, 'const b = r.querySelector("[data-bag=checkout]"); if (b) b.click();');
  let onCart = false; for (let i = 0; i < 40 && !onCart; i++) { await p.waitForTimeout(500); onCart = /\/cart|checkout/i.test(p.url()) || await p.evaluate(() => !!document.querySelector('.ec-cart, .ec-cart-item')); }
  await p.waitForTimeout(3000);
  const cartTxt = await p.evaluate(() => (document.querySelector('.ec-cart, .ec-store') || document.body).innerText);
  ok(tag + ' B2 Go to Checkout opens the shop\'s bag with the item, a promo code field and the total in £ (nothing submitted)', onCart && /BOTANIC/i.test(cartTxt) && /promo|coupon|discount code/i.test(cartTxt) && /£\s?[\d,]+/.test(cartTxt), p.url());
  await p.screenshot({ path: path.join(OUT, model + '-prod-9-bag.png'), fullPage: false });
  await p.evaluate(() => new Promise((res) => { try { window.Ecwid.Cart.clear(() => res()); } catch (e) { res(); } setTimeout(res, 5000); }));
  await p.waitForTimeout(1500);
  const after = await cartGet();
  ok(tag + ' B3 the bag is empty again', after.n === 0, JSON.stringify(after));
  ok(tag + ' Z no page errors from the television', !errs.filter((e) => /ddtv|v3|botanic/i.test(e)).length, errs.slice(0, 3).join(' | '));
  await ctx.close();
}

async function tablet(b, model, name, vp) {
  const tag = model + ' prod ' + name;
  const { ctx, p, errs } = await open(b, model, { viewport: { width: vp[0], height: vp[1] }, hasTouch: true, isMobile: false });
  ok(tag + ' T1 the television is on the page', await mounted(p, '.v3 .ovm'));
  await ev(p, 'document.getElementById("ddtv-experience").scrollIntoView({ block: "start" });');
  await p.waitForTimeout(7000);
  const pt = await ev(p, 'return r.querySelector(".v3").classList.contains("pt");');
  ok(tag + ' T2 ' + (name === 'portrait' ? 'its own upright composition' : 'the wide composition'), name === 'portrait' ? pt : !pt);
  const v = await vinfo(p, '#pvv');
  ok(tag + ' T3 the preview film plays by itself, muted (a short film ends on Replay)', v && v.src === OWN[model] && v.muted && ((!v.paused && v.rs >= 3 && v.t > 0.3) || (v.ended && v.t > 4)), JSON.stringify(v));
  ok(tag + ' T4 the subtitle in the header', (await ev(p, 'return r.querySelector(".sig .n2").textContent;')) === SUB[model]);
  await p.locator('#ddtv-experience').screenshot({ path: path.join(OUT, model + '-prod-tablet-' + name + '.png') });
  ok(tag + ' Z no page errors from the television', !errs.filter((e) => /ddtv|v3|botanic/i.test(e)).length, errs.slice(0, 3).join(' | '));
  await ctx.close();
}

async function phone(b, model) {
  const tag = model + ' prod phone';
  const { ctx, p, errs, net } = await open(b, model, { ...devices['iPhone 13'] });
  await p.waitForTimeout(9000);
  const ph = net.filter((x) => /-phone-[0-9a-f]{20}/.test(x.u) && x.s === 200).length;
  ok(tag + ' F1 the phone version (unchanged) loads, not the television', ph > 0 && !net.some((x) => /-tv-r19-/.test(x.u)), net.map((x) => x.u.split('/').pop()).join(' '));
  await p.screenshot({ path: path.join(OUT, model + '-prod-phone.png') });
  ok(tag + ' Z no page errors from the experience', !errs.filter((e) => /ddtv|botanic/i.test(e)).length, errs.slice(0, 3).join(' | '));
  await ctx.close();
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const model of (ONLY.length ? ONLY : Object.keys(PAGES))) {
    console.log(model);
    await desktop(b, model);
    await tablet(b, model, 'portrait', [820, 1180]);
    await tablet(b, model, 'landscape', [1180, 820]);
    await phone(b, model);
  }
  await b.close();
  fs.writeFileSync(path.join(OUT, 'prod-results.json'), JSON.stringify(results, null, 1));
  const fails = results.filter((r) => !r.ok);
  console.log(`${results.length - fails.length} of ${results.length} production checks passed`);
  process.exit(fails.length ? 1 : 0);
})();
