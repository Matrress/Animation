/* The Baby Experience on the Ecwid imitation: both views, the selection laws, the prices, tablets and phones.
   node experience/tests/experience-test.js OUTDIR */
const { chromium, devices } = require('playwright'); const path = require('path'); const fs = require('fs');
const out = process.argv[2] || 'docs/shots';
const tv = 'file://' + path.resolve(__dirname, '../harness/tv.html'), ph = 'file://' + path.resolve(__dirname, '../harness/phone.html');
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const PRICE = { '60x110': [249, 270], '60x120': [270, 293], '70x130': [289, 314], '70x140': [309, 335], '70x160': [364, 395], '80x160': [409, 444], '80x180': [459, 498], '80x200': [499, 542], '90x190': [529, 574], '90x200': [539, 585] };
const fmt = n => '£' + (Number.isInteger(n) ? n : n.toFixed(2));
const SR = "document.getElementById('ddtv-experience').shadowRoot";
const ev = (p, code) => p.evaluate(code);
const click = (p, sel) => p.evaluate('(' + SR + ').querySelector(' + JSON.stringify(sel) + ').click()');
const idle = p => p.waitForFunction(() => { const r = document.getElementById('ddtv-experience').shadowRoot; return !r.querySelector('[data-readall][disabled]') && document.querySelector('.details-product-price').style.visibility !== 'hidden'; }, null, { timeout: 60000 });
const q = (code) => '(' + SR + ').' + code;
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(tv); await p.waitForSelector('#ddtv-experience'); await p.waitForTimeout(1200);
  await p.waitForTimeout(1500);
  ok(await ev(p, 'document.querySelector(".details-product-price").style.visibility === "hidden" && document.getElementById("proto-add").style.pointerEvents === "none" && document.querySelector(".details-product-option--Size").style.pointerEvents === "none"'), 'while every price is read automatically, Ecwid\'s price, Add to Bag and dropdowns are blocked');
  await p.waitForFunction(() => document.getElementById('ddtv-experience').getAttribute('data-prices') === 'ready', null, { timeout: 90000 }); await p.waitForTimeout(300);
  ok(await ev(p, '/from £249/.test(' + q('querySelector(".pricec")') + '.textContent) && !/See price|Show every price/.test(' + q('textContent') + ')'), 'the prices are all read without a button: the price card says from £249, and there is no See price, no Show every price'); 
  ok(await ev(p, "!!document.getElementById('ddtv-experience').shadowRoot && document.documentElement.classList.contains('ddtv-on')"), 'the television mounts on the product page');
  ok(await ev(p, "getComputedStyle(document.querySelector('.product-details__sidebar')).width === '1px' && getComputedStyle(document.querySelector('.product-details__product-title')).width === '1px'"), 'Ecwid\'s sidebar and title are out of sight in the television (still in the page)');
  ok(await ev(p, "getComputedStyle(document.querySelector('.product-details__description')).maxHeight === '0px' && !!document.getElementById('ddtv-info')"), 'the description is folded under the television, with the two-ways block');
  ok(await ev(p, "document.querySelector('#ddtv-pointer') && document.querySelector('#ddtv-pointer').getAttribute('data-ddtv-model') === 'baby' && document.querySelector('#ddtv-pointer').getAttribute('data-ddtv-product') === '876311857'"), 'the pointer element for this product is in the description');

  /* ---------- explore: the topics, as organised from the Botanic Experience ---------- */
  const topics = await ev(p, '[...' + q('querySelectorAll("[data-topic]")') + '].map(b => b.textContent.trim())');
  ok(topics.join() === 'Discover,Origin,Healthy,Comfort,Firmness,Ventilation,Cover & Hygiene,Benefits,Delivery,Baby & Junior,Care & Fit', 'Explore has the eleven topics, in this order: ' + topics.join(' / '));
  ok(topics.indexOf('Healthy') > -1 && topics.indexOf('Delivery') > -1 && !topics.some(t => /7-zone|Seven|^Size|Height|^Depth/i.test(t)), 'a Healthy topic and a Delivery topic are there; no 7-zone, and no Size or Depth topic in Explore (those are in Select & Buy)');
  ok(await ev(p, q('querySelectorAll("[data-part]")') + '.length === 4'), 'Discover has 4 parts (A to D)');
  ok(await ev(p, q('querySelectorAll("video[data-vkey]")') + '.length === 0'), 'Discover has no film: two photographs instead');
  await click(p, '[data-topic="origin"]'); await p.waitForTimeout(200);
  ok(await ev(p, q('querySelector("video[data-vkey=origin]")') + ' && ' + q('querySelector("video[data-vkey=origin]")') + '.getAttribute("data-end") === "13.2"'), 'the origin film (latex falls, gathers, pours) is the first part of the Origin topic, trimmed to 13.2 s');
  await click(p, '[data-topic="discover"]'); await p.waitForTimeout(200);
  await click(p, '.act [data-goto]'); await p.waitForTimeout(200);
  ok(await ev(p, q('querySelector(".kid.on")') + '.textContent.indexOf("At A Glance") > -1'), 'Next moves to the next part (At A Glance)');
  const sections = {};
  for (const t of ['origin', 'healthy', 'comfort', 'firmness', 'ventilation', 'cover', 'benefits', 'delivery', 'collections', 'care']) {
    await click(p, '[data-topic="' + t + '"]'); await p.waitForTimeout(120);
    sections[t] = await ev(p, '({n:' + q('querySelectorAll("[data-part]")') + '.length, imgs:' + q('querySelectorAll(".answer .panel img")') + '.length, vid:[...' + q('querySelectorAll("video[data-vkey]")') + '].map(v=>v.dataset.vkey).join(), txt:' + q('querySelector(".answer")') + '.textContent.length, all:' + q('querySelector(".answer")') + '.textContent + ' + q('querySelector(".natbar")') + '.textContent})');
  }
  ok(Object.values(sections).every(s => s.n >= 2 && s.txt > 150), 'every topic has two or more parts with real content: ' + Object.keys(sections).map(k => k + ':' + sections[k].n).join(' '));
  ok(Object.values(sections).every(s => /your child/i.test(s.all) && !/your baby/i.test(s.all)), 'every topic speaks to the parent about "your child" (never "your baby"): ' + Object.keys(sections).filter(k => !/your (baby|child)/i.test(sections[k].all)).join(','));
  ok(Object.values(sections).every(s => /natural environment for your child/i.test(s.all)), 'every part carries "a natural environment for your child" in the natural strip');
  ok(Object.values(sections).every(s => s.imgs === 0), 'no gallery inside the Explore content: the pictures live in the card on the right');
  ok(sections.origin.vid === 'origin' && sections.ventilation.vid === 'vent', 'films: origin in Origin, airflow in Ventilation');
  await click(p, '[data-topic="firmness"]'); await p.waitForTimeout(150);
  ok(await ev(p, q('querySelector(".answer")') + '.textContent.indexOf("Medium") > -1 && !' + q('querySelector(".answer")') + '.querySelector("[data-pick-size],[data-pick-height]")'), 'Firmness is explained in Explore, with nothing to select');
  await click(p, '[data-topic="cover"]'); await p.waitForTimeout(150);
  ok(await ev(p, q('querySelector(".answer")') + '.textContent.indexOf("100% cotton") > -1 && !' + q('querySelector(".answer")') + '.querySelector("[data-pick-size],[data-pick-height]")'), 'Cover is explained in Explore, with nothing to select');
  /* the picture card follows the topic, beside the mattress */
  const slideAt = async () => ev(p, '(function(){var v=' + q('querySelector("#mine .slv")') + ';return Math.round(v.scrollLeft/v.clientWidth);})()');
  ok(await slideAt() === 3, 'Cover: the right-hand card shows the quilting picture (3)');
  await click(p, '[data-topic="origin"]'); await p.waitForTimeout(150); const sO = await slideAt();
  await click(p, '[data-topic="ventilation"]'); await p.waitForTimeout(150); const sV = await slideAt();
  ok(sO === 1 && sV === 2, 'Origin shows the open mattress (1); Ventilation shows the latex core with its channels (2)');
  ok(await ev(p, q('querySelectorAll("#mine .slv .sl")') + '.length === 10 && ' + q('querySelectorAll("#mine .dot")') + '.length === 10'), 'the card holds 9 photographs and the size drawing, with dots');
  /* the gift pillow, with its use and age */
  await click(p, '[data-topic="delivery"]'); await click(p, '[data-part="3"]'); await p.waitForTimeout(150);
  ok(await ev(p, '/12 months/.test(' + q('querySelector(".answer")') + '.textContent) && /Purpose/.test(' + q('querySelector(".answer")') + '.textContent) && /Age/.test(' + q('querySelector(".answer")') + '.textContent)'), 'Delivery: the gift pillow has its purpose, its age and its instructions');
  await click(p, '[data-part="2"]'); await p.waitForTimeout(150);
  ok(await ev(p, '/gift/i.test(' + q('querySelector(".answer")') + '.textContent) && /natural latex/i.test(' + q('querySelector(".answer")') + '.textContent)'), 'Delivery: our natural latex baby pillow is presented as a gift with every mattress');
  ok(!/made to order|custom made/i.test(await ev(p, q('textContent'))), 'no "made to order" and no "custom made" anywhere in the television');
  /* the gallery opens large (about two thirds of the screen) and closes */
  await click(p, '[data-open="5"]'); await p.waitForTimeout(300);
  const gm = await ev(p, '({open:!' + q('getElementById("gmodal")') + '.hidden, w:' + q('querySelector(".gwrap")') + '.getBoundingClientRect().width, m:' + q('querySelector(".monitor")') + '.getBoundingClientRect().width, src:' + q('getElementById("gimg")') + '.getAttribute("src"), cap:' + q('getElementById("gcap")') + '.textContent})');
  ok(gm.open && /gallery-cot/.test(gm.src) && /6 of 9/.test(gm.cap), 'clicking a picture opens the large gallery at that picture: ' + gm.cap);
  ok(gm.w / gm.m > 0.7, 'the gallery is large (' + Math.round(100 * gm.w / gm.m) + '%)');
  await click(p, '.gnext'); await p.waitForTimeout(150);
  ok(await ev(p, q('getElementById("gcap")') + '.textContent.indexOf("7 of 9") > -1'), 'the next arrow moves to the next picture');
  await p.evaluate('(' + SR + ').querySelector(".ddx").dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowLeft",bubbles:true}))'); await p.waitForTimeout(150);
  ok(await ev(p, q('getElementById("gcap")') + '.textContent.indexOf("6 of 9") > -1'), 'the arrow keys move between pictures');
  const veil = await ev(p, '({bg:getComputedStyle(' + q('getElementById("gmodal")') + ').backgroundColor, wrap:getComputedStyle(' + q('querySelector(".gwrap")') + ').backgroundColor, fig:getComputedStyle(' + q('querySelector(".gfig")') + ').backgroundColor, thumbs:' + q('querySelectorAll(".gthumbs, .gth")') + '.length})');
  ok(/rgba\(255, 255, 255/.test(veil.bg) && /rgba\(0, 0, 0, 0\)|transparent/.test(veil.wrap) && /rgba\(0, 0, 0, 0\)|transparent/.test(veil.fig) && veil.thumbs === 0, 'the gallery is the photograph on a matte white veil: no blue, no frame, no side parts ' + JSON.stringify(veil));
  ok(!(await ev(p, q('textContent') + '.indexOf("Four depths") > -1')), 'the repeated Baby & Junior picture is gone from the gallery');
  await click(p, '.gclose'); ok(await ev(p, q('getElementById("gmodal")') + '.hidden && !' + q('getElementById("gimg")') + '.getAttribute("src")'), 'the gallery closes with its button');
  await click(p, '[data-open="2"]'); await p.waitForTimeout(150); await p.evaluate('(' + SR + ').querySelector(".ddx").dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}))');
  ok(await ev(p, q('getElementById("gmodal")') + '.hidden'), 'Escape closes the gallery');
  /* the first card of each column starts at the same height */
  const tops = async () => ev(p, '({a:Math.round(' + q('querySelector(".banner, .hero2")') + '.getBoundingClientRect().top), b:Math.round(' + q('querySelector(".mine .start")') + '.getBoundingClientRect().top), c:Math.round(' + q('querySelector(".rail .tnode")') + '.getBoundingClientRect().top)})');
  const tp = await tops(); ok(Math.max(tp.a, tp.b, tp.c) - Math.min(tp.a, tp.b, tp.c) <= 1, 'Explore: the Start here card, the content card and the topic card start at one level ' + JSON.stringify(tp));
  /* the film: a card that opens large, and closes */
  await click(p, '[data-topic="ventilation"]'); await p.waitForTimeout(150);
  await click(p, '[data-play="vent"]'); await p.waitForTimeout(200);
  ok(await ev(p, '!' + q('getElementById("vmodal")') + '.hidden && /airflow-ventilation/.test(' + q('getElementById("vfull")') + '.getAttribute("src"))'), 'the film opens large');
  await click(p, '.vclose'); ok(await ev(p, q('getElementById("vmodal")') + '.hidden && !' + q('getElementById("vfull")') + '.getAttribute("src")'), 'the film closes and stops');
  await click(p, '#allbtn'); ok(await ev(p, '!' + q('getElementById("all")') + '.hidden && ' + q('querySelectorAll(".allc button")') + '.length >= 35'), 'All topics lists every part');
  await p.evaluate('(' + SR + ').querySelector(".ddx").dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}))');
  ok(await ev(p, q('getElementById("all")') + '.hidden'), 'Escape closes All topics');
  const shown = await ev(p, q('textContent'));
  ok(!/12 cm|4\.7 in/.test(shown), 'no 12 cm anywhere in the television');
  ok(!/\bHeight\b/.test(shown), 'the word Height is not used: it is Depth');
  const tvJs = fs.readFileSync(path.resolve(__dirname, '../dist/' + fs.readdirSync(path.resolve(__dirname, '../dist')).find(f => /^baby-tv-/.test(f))), 'utf8');
  const css = (/var TV_CSS = ("(?:[^"\\]|\\.)*");/.exec(tvJs) || [])[1]; const hex = new Set(((css ? JSON.parse(css) : '').match(/(?:#|%23)[0-9A-Fa-f]{3,8}\b/g) || []).map(h => h.toUpperCase().replace('%23', '').replace('#', '')));
  const allowed = new Set(['504A51', 'FFFFFF', 'FFF', 'E9F8EC', 'F6FBF7', '59C493', '4FAF82', 'ACB157', '7E6B63']);
  ok([...hex].every(h => allowed.has(h)), 'palette guard: olive (504A51) and mint (E9F8EC), its lighter shade (F6FBF7), white, and the leaf green (59C493) only, in the television CSS ' + [...hex].filter(h => !allowed.has(h)).join(','));
  const content = JSON.stringify(JSON.parse(/var DATA = (\{.*?\});\nvar /s.exec(tvJs)[1]).chapters);
  ok(!/coir|coconut/i.test(tvJs) && !/organic|waterproof|medically|newborn|SIDS|clinically|safest|healthiest|best for (your )?baby|anti-?bacterial|dust ?mite|customi[sz]|made[- ]to[- ]order|custom[- ]made/i.test(content), 'no coir, organic, waterproof, superlative, customisation, made-to-order or medical wording in the content');

  /* ---------- select & buy: only Size and Depth ---------- */
  await click(p, '#galbtn'); await p.waitForTimeout(200);
  ok(await ev(p, q('querySelectorAll(".steps .stp")') + '.length === 2 && ' + q('querySelectorAll(".steps .stp .st1")') + '[0].textContent === "Select size" && ' + q('querySelectorAll(".steps .stp .st1")') + '[1].textContent === "Select depth"'), 'the order card has two choices only: Size and Depth (plus Review)');
  ok(await ev(p, '!/Firmness|Cover|Cotton/i.test(' + q('querySelector(".order")') + '.textContent + ' + q('querySelector(".answer")') + '.textContent)'), 'Firmness and Cover are not in Select & Buy: nothing to select there');
  const grp = await ev(p, '[...' + q('querySelectorAll(".grp")') + '].map(g => g.querySelector(".gt").textContent + ":" + g.querySelectorAll("[data-pick-size]").length + ":" + Math.round(g.getBoundingClientRect().top))');
  ok(grp.length === 2 && /^Baby Cot Size:4:/.test(grp[0]) && /^Junior Size:6:/.test(grp[1]) && +grp[1].split(':')[2] > +grp[0].split(':')[2], 'Baby Cot Size (4 sizes) and Junior Size (6 sizes) are stacked, one under the other: ' + grp.join(' | '));
  /* Select everywhere, two big collection blocks, and either order */
  await click(p, '[data-step="size"]'); await p.waitForTimeout(200);
  const gt = await ev(p, '({h:' + q('querySelector(".banner h3")') + '.textContent, n:' + q('querySelectorAll(".sz .sel")') + '.length, t:[...' + q('querySelectorAll(".grp .gt")') + '].map(e => e.textContent + ":" + getComputedStyle(e).fontSize + ":" + getComputedStyle(e.closest(".grp")).backgroundColor).join("|")})');
  ok(gt.h === 'Select your size' && gt.n === 10, 'Select your size: the banner says it and every size card carries a Select button (' + gt.n + ')');
  ok(/^Baby Cot Size:(2[6-9]|3\d)px:rgb\(246, 251, 247\)\|Junior Size:(2[6-9]|3\d)px:rgb\(246, 251, 247\)$/.test(gt.t), 'Baby Cot Size and Junior Size are two large blocks, both in the light mint of the middle module: ' + gt.t);
  await click(p, '[data-step="depth"]'); await p.waitForTimeout(150);
  ok(await ev(p, q('querySelector(".banner h3")') + '.textContent === "Select your depth"'), 'Select your depth');
  ok(await slideAt() === 9 && await ev(p, q('querySelectorAll(".hc .dimg")') + '.length === 4'), 'Select your depth: each depth card carries its own picture (the mattress and its depth, cut from the depths picture) and the card on the right draws the size');
  await click(p, '[data-pick-height="14"]'); await p.waitForTimeout(300);
  ok(await ev(p, q('querySelector(".banner h3")') + '.textContent === "Select your size" && !!' + q('querySelector(".g-junior .sz")')), 'a depth chosen first sends the customer on to Select your size (everything stays selectable)');
  await click(p, '[data-step="depth"]'); await p.waitForTimeout(150);
  ok(await ev(p, q('querySelectorAll(".hc")') + '.length === 4 && ' + q('querySelectorAll(".grp")') + '.length === 2'), 'with no size chosen, Select your depth shows both collections and all four depth cards');
  await click(p, '[data-step="size"]'); await click(p, '[data-pick-size="80x200"]'); await p.waitForTimeout(1800);
  ok(await ev(p, q('querySelector(".banner h3")') + '.textContent === "Review your order" && ' + q('querySelector(".rvp b")') + '.textContent === "' + fmt(499) + '"'), 'size and depth chosen in the other order: the configuration is complete and the review shows Ecwid\'s price');
  await click(p, '[data-step="size"]'); await click(p, '[data-pick-size="60x120"]'); await p.waitForTimeout(800);
  ok(await ev(p, q('querySelector(".banner h3")') + '.textContent === "Select your depth" && [...' + q('querySelectorAll("[data-pick-height]")') + '].map(b => b.dataset.pickHeight).join() === "10,12" && document.querySelector(".details-product-option--Height select").value.indexOf("Please choose") === 0'), 'a Baby Cot size chosen after a Junior size and depth clears the 14 cm depth (in Ecwid too) and sends the customer to Select your depth: 10 or 12 cm');
  await p.selectOption('.details-product-option--Size select', { index: 0 }); await p.selectOption('.details-product-option--Height select', { index: 0 }); await p.waitForTimeout(1800);
  ok(await ev(p, q('querySelector(".guide")') + '.textContent.indexOf("Still to choose: Size · Depth") === 0'), 'the shop\'s dropdowns put back to Please choose: the television follows and starts again');
  await click(p, '[data-step="size"]'); await p.waitForTimeout(150);
  let g = await ev(p, '({guide:' + q('querySelector(".guide")') + '.textContent, dis:' + q('querySelector(".bag")') + '.disabled})');
  ok(g.dis && /Still to choose: Size · Depth/.test(g.guide), 'law 4: the bag button is off and names what is missing: ' + g.guide);
  await click(p, '[data-pick-size="60x120"]'); await p.waitForTimeout(300);
  g = await ev(p, '({guide:' + q('querySelector(".guide")') + '.textContent, dis:' + q('querySelector(".bag")') + '.disabled})');
  ok(g.dis && /Still to choose: Depth/.test(g.guide), 'law 4: after the size, only the depth is missing: ' + g.guide);
  ok(await ev(p, 'document.querySelector(".details-product-option--Size select").value.indexOf("60 × 120") > -1'), 'the size goes into Ecwid\'s own dropdown');
  ok(await ev(p, q('querySelector(".banner h3")') + '.textContent === "Select your depth" && ' + q('querySelectorAll(".hc")') + '.length === 2'), 'after the size the television goes on by itself to Select your depth, with the two depth cards of the collection');
  await click(p, '[data-pick-height="10"]'); await p.waitForTimeout(500); await idle(p); await p.waitForTimeout(1800); await idle(p);
  const a = await ev(p, '({price:document.getElementById("proto-price").textContent, mine:' + q('querySelector(".pv")') + '.textContent, hc:[...' + q('querySelectorAll(".hc .pr")') + '].map(e=>e.textContent), s:document.querySelector(".details-product-option--Size select").value, h:document.querySelector(".details-product-option--Height select").value, vis:document.querySelector(".details-product-price").style.visibility, pe:document.getElementById("proto-add").style.pointerEvents, face:' + q('querySelector(".bag")') + '.textContent, ready:' + q('querySelector(".bag")') + '.classList.contains("ready"), slide:Math.round(' + q('querySelector("#mine .slv")') + '.scrollLeft/' + q('querySelector("#mine .slv")') + '.clientWidth)})');
  await click(p, '[data-step="depth"]'); await p.waitForTimeout(200); a.hc = await ev(p, '[...' + q('querySelectorAll(".hc .pr")') + '].map(e => e.textContent)');
  console.log('after choosing', JSON.stringify(a));
  ok(a.price === fmt(270) && a.mine === fmt(270), 'the television shows Ecwid\'s price: ' + a.mine);
  ok(a.hc.join() === fmt(270) + ',' + fmt(293), 'both depths of the size show the prices Ecwid gave: ' + a.hc.join(' / '));
  ok(/60 × 120/.test(a.s) && /10 cm/.test(a.h) && a.vis !== 'hidden' && a.pe !== 'none', 'the customer\'s selection and Ecwid\'s price and bag are back after the other depth was read');
  ok(/Add to Bag/.test(a.face) && a.ready, 'law 1: size and depth chosen, the bag button is READY');
  ok(a.slide === 9, 'the picture card shows the chosen size drawn in proportion');
  await click(p, '.bag'); await p.waitForTimeout(700);
  ok(await ev(p, 'window.__bagClicks === 1'), 'the bag button presses Ecwid\'s own Add to Bag once');
  ok(/Go to Checkout/.test(await ev(p, q('querySelector(".bag")') + '.textContent')), 'law 3: when the bag holds this choice, the button becomes Go to Checkout');
  await click(p, '.bag'); ok(await ev(p, 'window.__cartOpened === 1 && window.__bagClicks === 1'), 'Go to Checkout opens Ecwid\'s shopping cart (and does not add again)');
  await click(p, '[data-step="depth"]'); await click(p, '[data-pick-height="12"]'); await p.waitForTimeout(1500);
  g = await ev(p, '({t:' + q('querySelector(".bag")') + '.textContent, guide:' + q('querySelector(".guide")') + '.textContent})');
  ok(/Add to Bag/.test(g.t) && /not in the bag yet/.test(g.guide), 'law 2: a changed choice makes the button Add to Bag again: ' + g.guide);
  ok(await ev(p, 'document.getElementById("proto-price").textContent === "' + fmt(293) + '"'), 'the new price is Ecwid\'s (' + fmt(293) + ')');
  /* review */
  await click(p, '[data-step="review"]'); ok(await ev(p, q('querySelectorAll(".rv li")') + '.length === 2 && ' + q('querySelector(".rvp b")') + '.textContent === "' + fmt(293) + '"'), 'Review lists Size and Depth only, with Ecwid\'s price');
  /* every price, read automatically */
  await click(p, '[data-step="prices"]'); await p.waitForTimeout(300);
  ok(await ev(p, q('querySelectorAll("[data-readall]")') + '.length === 0'), 'there is no Show every price button');
  const cells = await ev(p, '[...' + q('querySelectorAll(".mxb")') + '].map(b => b.textContent)');
  const want = []; Object.keys(PRICE).forEach(k => PRICE[k].forEach(n => want.push(fmt(n))));
  ok(cells.length === 20 && cells.every((t, i) => t === want[i]), 'all 20 prices read, each equal to Ecwid\'s own: ' + cells.join(' '));
  const back = await ev(p, '({s:document.querySelector(".details-product-option--Size select").value, h:document.querySelector(".details-product-option--Height select").value, vis:document.querySelector(".details-product-price").style.visibility, pe:document.getElementById("proto-add").style.pointerEvents, price:document.getElementById("proto-price").textContent})');
  ok(/60 × 120/.test(back.s) && /12 cm/.test(back.h) && back.vis !== 'hidden' && back.pe !== 'none' && back.price === fmt(293), 'the customer\'s selection (60 × 120, 12 cm) and Ecwid\'s price are back after the full read');
  ok(!/£/.test(fs.readFileSync(path.resolve(__dirname, '../src/data.json'), 'utf8')) && !/£\d/.test(fs.readFileSync(path.resolve(__dirname, '../src/tv.js'), 'utf8') + fs.readFileSync(path.resolve(__dirname, '../src/core.js'), 'utf8') + fs.readFileSync(path.resolve(__dirname, '../src/phone.js'), 'utf8')), 'no price is typed into the content or the scripts');
  /* matrix cell */
  await click(p, '[data-pair="70x130,10"]'); await p.waitForTimeout(1200);
  ok(await ev(p, 'document.querySelector(".details-product-option--Size select").value.indexOf("70 × 130") > -1 && document.getElementById("proto-price").textContent === "' + fmt(289) + '"'), 'a matrix price selects its size and depth in Ecwid (70 × 130, 10 cm, ' + fmt(289) + ')');
  /* the collections and their depths: invalid combinations are blocked */
  await click(p, '[data-pair="90x200,16"]'); await p.waitForTimeout(1500);
  await click(p, '[data-step="depth"]'); await p.waitForTimeout(150);
  ok(await ev(p, '[...' + q('querySelectorAll("[data-pick-height]")') + '].map(b => b.dataset.pickHeight).join() === "14,16"'), 'Junior size: only 14 and 16 cm are offered in Select & Buy');
  ok(await ev(p, '[...document.querySelectorAll(".details-product-option--Height select option")].filter(o => o.disabled).map(o => o.text.split(" ")[0]).join() === "10,12"'), 'Junior size: the Baby Cot depths (10, 12 cm) are switched off in Ecwid\'s own Height dropdown');
  await p.selectOption('.details-product-option--Size select', { label: 'Baby Cot Size: 60 × 110 cm (23.6″ × 43.3″)' }); await p.waitForTimeout(1800);
  const inv = await ev(p, '({h:document.querySelector(".details-product-option--Height select").value, off:[...document.querySelectorAll(".details-product-option--Height select option")].filter(o => o.disabled).map(o => o.text.split(" ")[0]).join(), dis:' + q('querySelector(".bag")') + '.disabled, guide:' + q('querySelector(".guide")') + '.textContent})');
  ok(/Please choose/.test(inv.h) && inv.off === '14,16' && inv.dis && /Still to choose: Depth/.test(inv.guide), 'changing to a Baby Cot size clears the 16 cm depth (it does not exist for Baby Cot), switches off 14 and 16 cm, and blocks the bag: ' + inv.guide);
  await p.evaluate(() => { const h = document.querySelector('.details-product-option--Height select'); h.selectedIndex = [...h.options].findIndex(o => /^14 cm/.test(o.text)); h.dispatchEvent(new Event('input', { bubbles: true })); h.dispatchEvent(new Event('change', { bubbles: true })); }); await p.waitForTimeout(1800);
  const inv2 = await ev(p, '({h:document.querySelector(".details-product-option--Height select").value, dis:' + q('querySelector(".bag")') + '.disabled})');
  ok(/Please choose/.test(inv2.h) && inv2.dis, 'a Baby Cot size forced with a 14 cm depth in Ecwid\'s own dropdown is cleared again and the bag stays blocked');
  ok(await ev(p, 'document.getElementById("proto-oos").style.display === "none" && document.getElementById("proto-add").style.display !== "none"'), 'the blocked (Out of stock) combination is not left standing in the shop: Ecwid\'s own button is back');
  /* reverse sync */
  await p.selectOption('.details-product-option--Size select', { label: 'Junior Size: 80 × 200 cm (31.5″ × 78.7″)' }); await p.waitForTimeout(1800);
  ok(await ev(p, q('querySelector(".stp[data-step=size] .st2")') + '.textContent.indexOf("80 × 200") === 0'), 'the television follows Ecwid\'s own dropdown');
  await p.screenshot({ path: out + '/x-tv-final.png' });

  /* ---------- the two views ---------- */
  await click(p, '[data-view="std"]'); await p.waitForTimeout(500);
  ok(await ev(p, 'document.documentElement.classList.contains("ddtv-classic") && !!document.getElementById("ddtv-backbox") && getComputedStyle(document.getElementById("ddtv-experience")).display === "none" && getComputedStyle(document.querySelector(".product-details__sidebar")).width !== "1px" && getComputedStyle(document.querySelector(".product-details__description")).maxHeight !== "0px"'), 'Standard Product View: the shop\'s own page is back (sidebar, description), with the way back');
  ok(await ev(p, 'document.querySelector(".details-product-option--Size select").value.indexOf("80 × 200") > -1'), 'the choice made in the television is in the shop\'s dropdowns');
  ok(await ev(p, 'document.querySelectorAll(".dbj-car__dot").length === 7'), 'the description\'s gallery has its dots in the standard view');
  await p.click('#ddtv-back'); await p.waitForTimeout(500);
  ok(await ev(p, 'document.documentElement.classList.contains("ddtv-on") && !document.getElementById("ddtv-backbox")'), 'Optimised Preview: back from the standard view');
  await p.click('#ddtv-fold, .ddtv-fold'); await p.waitForTimeout(300);
  ok(await ev(p, 'document.documentElement.classList.contains("ddtv-desc-open") && getComputedStyle(document.querySelector(".product-details__description")).maxHeight !== "0px"'), 'Read the full description opens the folded description');
  ok(errs.length === 0, 'no page errors ' + errs.join('|'));
  /* ---------- 2.12.0 ---------- */
  await click(p, '[data-step="size"]'); await p.waitForTimeout(250);
  ok(await ev(p, '[...' + q('querySelectorAll(".sz")') + '].every(c => /£\\d/.test(c.textContent))'), 'every size card shows its price, nothing is hidden behind a button');
  const dims = await ev(p, '[...' + q('querySelectorAll(".slv .sl img")') + '].map(i => i.getAttribute("src")).filter(Boolean).length');
  const ar = await ev(p, '(() => { const v = ' + q('querySelector(".slv")') + ', r = v.getBoundingClientRect(); return Math.round(r.width / r.height * 100) / 100; })()');
  ok(dims === 9 && Math.abs(ar - 1.33) < 0.03, 'the picture card holds nine pictures at one size (4:3) ' + dims + ' ' + ar);
  await click(p, '[data-topic="comfort"]'); await p.waitForTimeout(250);
  const crumbH = await ev(p, q('getElementById("stageh")') + '.getBoundingClientRect().height');
  ok(crumbH <= 31, 'the crumb is on one line (' + crumbH + ' px)');
  await click(p, '[data-topic="discover"]'); await p.waitForTimeout(300);
  const hp = await ev(p, '[...' + q('querySelectorAll(".hpic")') + '].map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), Math.round(r.right), getComputedStyle(e).borderTopLeftRadius]; })');
  const sw = await ev(p, 'Math.round(' + q('querySelector(".mine .start")') + '.getBoundingClientRect().width)');
  ok(hp.length === 2 && hp[0][0] === hp[1][0] && hp[0][2] === hp[1][2] && Math.abs(hp[0][0] - sw) <= 2 && parseFloat(hp[0][3]) > 8 && (await ev(p, q('querySelectorAll("video[data-vkey]")') + '.length === 0')), 'Discover: the two photographs are one under the other, one column, the width of the right-hand cards (' + sw + ' px), their heights set by the cards beside them, rounded corners, no film ' + JSON.stringify(hp));
  const gr = await ev(p, '(() => { const R = ' + SR + ', t = s => Math.round(R.querySelector(s).getBoundingClientRect().top), b = s => Math.round(R.querySelector(s).getBoundingClientRect().bottom); return { r1: [t(".hero2") - t(".mine .start"), b(".hero2") - b(".mine .pricec")], r2: [t(".hero2b") - t(".mine .picc"), b(".hero2b") - b(".mine .picc")], t1: [t(".hero2t") - t(".hero2 .hpic"), b(".hero2t") - b(".hero2 .hpic")], k: [t(".hero2b .keys") - t(".hero2b .hpic"), b(".hero2b .keys") - b(".hero2b .hpic")] }; })()');
  ok(gr.r1.every(v => Math.abs(v) <= 1) && gr.r2.every(v => Math.abs(v) <= 1) && gr.t1.every(v => Math.abs(v) <= 1) && gr.k.every(v => Math.abs(v) <= 1), 'Discover is on the grid of the right-hand cards: row 1 runs from the top of Start here to the bottom of Price, row 2 is exactly the Your mattress card; the text card and the bullets meet the photographs edge to edge ' + JSON.stringify(gr));
  ok(await ev(p, '(' + SR + '.querySelector("#answer").textContent + ' + SR + '.querySelector("#act").textContent).split("natural environment for your child").length - 1 === 1 && !' + q('querySelector(".natbar")')), 'the Discover text is not repeated: the heading says it once, the intro adds new information, no strip repeats it');
  ok(await ev(p, 'getComputedStyle(' + q('querySelector(".hero2b .keys li")') + ').backgroundColor === "rgb(255, 255, 255)"'), 'the bullet cards are white');
  const mid = await ev(p, '(() => { const R = ' + SR + ', f = e => getComputedStyle(R.querySelector(e)).backgroundColor; return [f(".hero2t"), f(".card2.explore")].join("|"); })()');
  ok(mid.split('|')[0] === mid.split('|')[1], 'the explaining card of Discover has the light mint of the Explore card ' + mid);
  const tb = await ev(p, 'getComputedStyle(' + q('getElementById("galbtn")') + ').backgroundColor');
  ok(tb === 'rgb(172, 177, 87)', 'the Select & Buy button is the owner\'s olive green ' + tb);
  await click(p, '[data-topic="origin"]'); await p.waitForTimeout(250);
  const bn = await ev(p, '(() => { const bb = ' + q('querySelector(".banner")') + '; return bb ? getComputedStyle(bb).backgroundColor : "none"; })()');
  ok(bn === 'rgb(246, 251, 247)', 'the banner of the middle module is the light mint of the Explore card, not the dark ' + bn);
  await click(p, '[data-topic="discover"]'); await p.waitForTimeout(250);
  /* ---------- 2.14.0: compact size step, no pills, no overflow ---------- */
  await click(p, '[data-step="size"]'); await p.waitForTimeout(300);
  const lay = await ev(p, '(() => { const R = ' + SR + ', c = [...R.querySelectorAll(".g-cot .sz")].map(e => Math.round(e.getBoundingClientRect().top)), j = R.querySelector(".g-junior").getBoundingClientRect(), m = R.querySelector(".monitor").getBoundingClientRect(); return { cotRow: new Set(c).size, n: c.length, juniorTop: Math.round(j.top - m.top), pics: R.querySelectorAll(".cpic, .gpic").length }; })()');
  ok(lay.n === 4 && lay.cotRow === 1 && lay.pics === 0, 'the four Baby Cot sizes are on one row and there is no picture in the size step ' + JSON.stringify(lay));
  ok(lay.juniorTop < 740, 'the Junior Size block starts high enough to be seen under Baby Cot Size (' + lay.juniorTop + ' px from the top of the screen)');
  const nat = await ev(p, '(() => { const li = ' + q('querySelector(".natbar li")') + '; if (!li) { return null; } const c = getComputedStyle(li); return c.backgroundColor + "|" + c.borderTopWidth; })()');
  ok(nat === null || /rgba\(0, 0, 0, 0\)\|0px/.test(nat), 'the three natural statements are plain text, no boxes ' + nat);
  ok(await ev(p, '[...' + q('querySelectorAll(".chip")') + '].every(c => c.scrollWidth <= c.clientWidth + 1)'), 'no topic chip has text running out of it');

  /* ---------- 2.19.0: dark buttons in the Select card, a pressed or current button olive with white lettering, a cocoa hover on every button ---------- */
  await click(p, '[data-step="depth"]'); await p.waitForTimeout(250);
  const sc = await ev(p, '(() => { const R = ' + SR + ', f = e => { const c = getComputedStyle(e); return c.backgroundColor + "|" + c.color; }; return { size: f(R.querySelector(".stp[data-step=size]")), depth: f(R.querySelector(".stp[data-step=depth]")), all: f(R.querySelector(".allpr")), rev: f(R.querySelector(".rev")) }; })()');
  ok(sc.size === 'rgb(80, 74, 81)|rgb(255, 255, 255)' && sc.all === 'rgb(80, 74, 81)|rgb(255, 255, 255)' && sc.depth === 'rgb(172, 177, 87)|rgb(255, 255, 255)' && sc.rev.indexOf('rgb(80, 74, 81)') === 0, 'in the Select card the buttons are dark with white lettering and the current step is the olive green ' + JSON.stringify(sc));
  const hv = async sel => { await p.hover(sel); await p.waitForTimeout(160); const m = /^(.*) >> nth=(\d+)$/.exec(sel); return ev(p, '(() => { const e = ' + SR + '.querySelectorAll(' + JSON.stringify(m[1]) + ')[' + m[2] + ']; const c = getComputedStyle(e); return c.backgroundColor + "|" + c.color; })()'); };
  const hchip = await hv('.chip >> nth=2'), hbtn = await hv('.btn >> nth=0'), hstep = await hv('.stp >> nth=0');
  ok([hchip, hbtn, hstep].every(h => h === 'rgb(126, 107, 99)|rgb(255, 255, 255)'), 'every button has a cocoa-with-milk hover with white lettering: chip, Next button, step ' + [hchip, hbtn, hstep].join(' / '));
  await p.mouse.move(5, 5);

  const segc = await ev(p, 'getComputedStyle(' + SR + '.querySelector(".seg button[aria-pressed=true]")).backgroundColor');
  ok(segc === 'rgb(80, 74, 81)', 'the selected Optimised Preview switch stays dark, it does not turn olive ' + segc);
  /* 2.20.0: Ecwid's own gallery and top navigation (breadcrumbs, product arrows) are not shown in the television view, and come back in the Standard view */
  await ev(p, '(() => { const d = document.querySelector(".product-details"); const g = document.createElement("div"); g.className = "product-details__gallery"; g.id = "t-gal"; g.style.height = "300px"; g.textContent = "gallery"; d.appendChild(g); const n = document.createElement("div"); n.className = "product-details__top-active-navigation"; n.id = "t-nav"; n.textContent = "Home / Store / Latex Mattresses Collection"; d.insertBefore(n, d.firstChild); return 1; })()');
  const shownEl = id => ev(p, '(() => { const e = document.getElementById("' + id + '"), r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.height > 10 && +c.opacity > 0; })()');
  ok(!(await shownEl('t-gal')) && !(await shownEl('t-nav')), 'television view: Ecwid\'s own gallery and its top navigation are not shown');
  await ev(p, SR + '.querySelector("[data-view=std]").click()'); await p.waitForTimeout(500);
  ok((await shownEl('t-gal')) && (await shownEl('t-nav')), 'Standard Product View: the gallery and the navigation are back');
  await ev(p, 'document.getElementById("ddtv-back").click()'); await p.waitForTimeout(700);
  ok(!(await shownEl('t-gal')) && !(await shownEl('t-nav')), 'back in the television view they are hidden again');
  await ev(p, 'document.getElementById("t-gal").remove(); document.getElementById("t-nav").remove(); 1');

  /* 2.20.1: a gallery picture that cannot be loaded is not left as an empty place: it is skipped */
  await p.evaluate(() => { const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src'); window.__srcDesc = d; Object.defineProperty(HTMLImageElement.prototype, 'src', { configurable: true, get: d.get, set(v) { d.set.call(this, /gallery-pillow/.test(v) ? 'data:image/webp;base64,AAAA' : v); } }); });   /* this picture can never be loaded */
  await click(p, '[data-open="5"]'); await p.waitForTimeout(500);
  await click(p, '.gnext'); await p.waitForTimeout(2500);
  const skipRes = await ev(p, '(() => { const R = ' + SR + '; return { cap: R.querySelector("#gcap").textContent, ok: R.querySelector("#gimg").complete && R.querySelector("#gimg").naturalWidth > 0 }; })()');
  ok(/From above/.test(skipRes.cap) && skipRes.ok, 'a gallery picture that does not load is skipped, no empty place: ' + JSON.stringify(skipRes));
  await click(p, '.gprev'); await p.waitForTimeout(2500);
  const backCap = await ev(p, SR + '.querySelector("#gcap").textContent');
  ok(/In the cot/.test(backCap), 'going back skips it too: ' + backCap);
  await click(p, '.gclose'); await p.waitForTimeout(300);
  await p.evaluate(() => { Object.defineProperty(HTMLImageElement.prototype, 'src', window.__srcDesc); });

  /* ---------- 2.11.0: rounded corners, one leaf, Close in view, the green outline, a photograph in the empty space ---------- */
  const tvCss2 = css ? JSON.parse(css) : '';
  ok(!/999px/.test(tvCss2), 'no pill shapes: rounded corners only');
  await click(p, '[data-topic="delivery"]'); await p.waitForTimeout(300);
  ok(await ev(p, q('querySelectorAll(".fillpic img")') + '.length === 1 && ' + q('querySelector(".fillpic")') + '.getBoundingClientRect().height > 190'), 'the empty space of a short topic carries a photograph, never white space');
  const bleaf = await ev(p, '(() => { const c = getComputedStyle(' + q('querySelector(".bleaf")') + '); return { bg: c.backgroundColor, sh: c.boxShadow, br: c.borderTopWidth }; })()');
  ok(/rgba\(0, 0, 0, 0\)|transparent/.test(bleaf.bg) && bleaf.sh === 'none' && bleaf.br === '0px', 'the banner carries one leaf, with no circle and no outline ' + JSON.stringify(bleaf));
  ok(await ev(p, q('querySelectorAll(".banner svg")') + '.length === 1'), 'one leaf in the banner');
  await p.evaluate('window.scrollTo(0, 450)'); await p.waitForTimeout(150);
  await ev(p, q('querySelector("[data-open]")') + '.click()'); await p.waitForTimeout(350);
  const gc = await ev(p, '[...' + q('querySelectorAll(".gclose")') + '].map(e => { const r = e.getBoundingClientRect(); return { t: e.textContent.trim(), top: r.top, bottom: r.bottom, vh: innerHeight }; })');
  ok(gc.length === 2 && gc.every(x => x.t === 'Close' && x.top >= 0 && x.bottom <= x.vh), 'the gallery has two labelled Close buttons, in view although the page is scrolled ' + JSON.stringify(gc));
  await click(p, '.gclose'); await p.waitForTimeout(200);
  ok(await ev(p, q('getElementById("gmodal")') + '.hidden'), 'Close closes the gallery');
  await click(p, '#allbtn'); await p.waitForTimeout(250);
  ok(await ev(p, '/Close/.test(' + q('querySelector("[data-close-all]")') + '.textContent)'), 'the list of topics has a Close with its label');
  await click(p, '[data-close-all]'); await p.waitForTimeout(200);
  ok(await ev(p, q('getElementById("all")') + '.hidden'), 'Close closes the list of topics');
  await click(p, '[data-step="size"]'); await p.waitForTimeout(200); await click(p, '[data-pick-size]'); await p.waitForTimeout(300); await click(p, '[data-pick-height]'); await p.waitForTimeout(1200);
  const ring = await ev(p, '(() => { const c = getComputedStyle(' + q('querySelector(".bag")') + '); return { cls: ' + q('querySelector(".bag")') + '.className, sh: c.boxShadow, bc: c.borderTopColor, bw: c.borderTopWidth }; })()');
  const bagc = await ev(p, '(() => { const c = getComputedStyle(' + q('querySelector(".bag")') + '); return { bg: c.backgroundColor, color: c.color, fs: parseFloat(c.fontSize), fw: c.fontWeight }; })()');
  ok(/ready/.test(ring.cls) && ring.sh === 'none' && bagc.bg === 'rgb(172, 177, 87)' && bagc.color === 'rgb(255, 255, 255)' && bagc.fs >= 20 && +bagc.fw >= 600, 'Add to Bag, ready, is the olive green with big, bold, white lettering ' + JSON.stringify(bagc));
  ok(await ev(p, '[".rev", ".start"].every(sl => { const c = getComputedStyle((' + SR + ').querySelector(sl)); return /rgb\\(79, 175, 130\\)|rgb\\(172, 177, 87\\)/.test(c.borderTopColor) && c.borderTopWidth === "2px"; })'), 'Review and the next-action card carry a green border when the selection is complete');
  ok(await ev(p, '[...' + q('querySelectorAll(".stp .st3")') + '].map(e => e.textContent).join() === "Change,Change"'), 'a chosen size and depth can always be changed: each step says Change');
  ok(await ev(p, q('querySelectorAll(".grp .glogo")') + '.length === 0'), 'the logo belongs to the select step (not in the review)');
  await click(p, '[data-step="size"]'); await p.waitForTimeout(250);
  ok(await ev(p, q('querySelectorAll(".grp .glogo")') + '.length === 2'), 'the Bio Dunlop logo is in both collection blocks');
  const ltr = await ev(p, '(() => { const c = getComputedStyle(' + q('querySelector(".stp .num")') + '); return c.borderTopWidth + "|" + c.borderRadius; })()');
  ok(/^0px\|[1-9]/.test(ltr) && !/50%/.test(ltr), 'the step numbers are squares with soft corners, no outlined circles ' + ltr);

  await ctx.close();

  /* ?ddtv=off switches everything off */
  const c0 = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p0 = await c0.newPage(); await p0.goto(tv + '?ddtv=off'); await p0.waitForTimeout(1500);
  ok(await p0.evaluate(() => !document.getElementById('ddtv-experience')), '?ddtv=off: nothing is mounted');
  await c0.close();

  /* ---------- tablets and narrow windows ---------- */
  for (const [w, h, name] of [[1024, 768, 'ipad-landscape'], [834, 1100, 'ipad-portrait'], [700, 900, 'narrow']]) {
    const c = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' }); const qq = await c.newPage(); await qq.goto(tv); await qq.waitForSelector('#ddtv-experience'); await qq.waitForTimeout(900);
    let ov = await qq.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    ok(ov <= 0, name + ' (' + w + ' px): Explore has no horizontal overflow (' + ov + ')');
    await (await qq.$('#ddtv-experience')).screenshot({ path: out + '/x-' + name + '-explore.png' });
    await qq.evaluate('(' + SR + ').querySelector("#galbtn").click()'); await qq.waitForTimeout(200);
    ov = await qq.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    ok(ov <= 0, name + ' (' + w + ' px): Select & Buy has no horizontal overflow (' + ov + ')');
    await (await qq.$('#ddtv-experience')).screenshot({ path: out + '/x-' + name + '.png' });
    await c.close();
  }

  /* ---------- the phone ---------- */
  const c3 = await b.newContext({ ...devices['iPhone 13'], reducedMotion: 'reduce' }); const p3 = await c3.newPage(); const e3 = []; p3.on('pageerror', e => e3.push(e.message));
  await p3.goto(ph); await p3.waitForSelector('#ddp-cta'); await p3.waitForTimeout(600);
  ok(await p3.evaluate(() => !document.getElementById('ddtv-experience')), 'phone: the television does not start');
  ok(await p3.evaluate(() => { const c = document.getElementById('ddp-cta'), o = document.querySelector('.details-product-option'); return c.parentNode === o.parentNode && !!(c.compareDocumentPosition(o) & 4); }), 'phone: the Configure button sits above Ecwid\'s own options');
  ok(await p3.evaluate(() => document.getElementById('ddp-note').textContent.indexOf('Still to choose: Size · Depth') === 0), 'phone: the status line names what is missing');
  await p3.click('#ddp-cta'); await p3.waitForTimeout(300);
  await p3.waitForFunction(() => { const h = document.getElementById('ddp-sheet'); return h && h.getAttribute('data-prices') === 'ready'; }, null, { timeout: 90000 }); await p3.waitForTimeout(300);
  const SP = "document.getElementById('ddp-sheet').shadowRoot";
  const pc = sel => p3.evaluate('(' + SP + ').querySelector(' + JSON.stringify(sel) + ').click()');
  ok(await p3.evaluate('getComputedStyle(document.documentElement).overflow === "hidden"'), 'phone: the page behind the sheet does not scroll');
  ok(await p3.evaluate('(' + SP + ').querySelector("h2.q").textContent === "Select your size" && (' + SP + ').querySelectorAll(".sz .sel").length === 10'), 'phone: Select your size, with a Select button on every size');
  ok(await p3.evaluate('(' + SP + ').querySelectorAll("[data-pick-size]").length === 10 && (' + SP + ').querySelectorAll(".grp .gt").length === 2'), 'phone: Baby Cot Size and Junior Size are two large blocks, stacked');
  await pc('[data-pick-size="80x180"]'); await p3.waitForTimeout(300);
  ok(await p3.evaluate('document.querySelector(".details-product-option--Size select").value.indexOf("80 × 180") > -1'), 'phone: the size goes into Ecwid\'s dropdown');
  ok(await p3.evaluate('(' + SP + ').querySelector("h2.q").textContent === "Select your depth"'), 'phone: after the size the sheet goes on by itself to Select your depth'); ok(await p3.evaluate('[...(' + SP + ').querySelectorAll("[data-pick-height]")].map(b => b.dataset.pickHeight).join() === "14,16"'), 'phone: Junior shows only 14 and 16 cm'); await pc('[data-pick-height="14"]'); await p3.waitForTimeout(3000);
  await pc('[data-go="depth"]'); await p3.waitForTimeout(200);
  ok(await p3.evaluate('[...(' + SP + ').querySelectorAll(".hc .pr")].map(e=>e.textContent).join() === "' + fmt(459) + ',' + fmt(498) + '"'), 'phone: both Junior depths show Ecwid\'s prices (' + fmt(459) + ' / ' + fmt(498) + ')');
  await pc('[data-go="review"]'); await p3.waitForTimeout(300);
  ok(await p3.evaluate('(' + SP + ').querySelector(".rvp b").textContent === "' + fmt(459) + '" && (' + SP + ').querySelectorAll(".rv li").length === 2'), 'phone: the review lists Size and Depth, with Ecwid\'s price ' + fmt(459));
  await pc('[data-bag]'); await p3.waitForTimeout(700);
  ok(await p3.evaluate('window.__bagClicks === 1 && /Go to Checkout/.test((' + SP + ').querySelector("[data-bag]").textContent)'), 'phone: Add to Bag presses Ecwid\'s button, then the button is Go to Checkout');
  await p3.screenshot({ path: out + '/x-phone-review.png' });
  await pc('[data-close]'); await p3.waitForTimeout(300);
  ok(await p3.evaluate(() => !document.getElementById('ddp-sheet') && getComputedStyle(document.documentElement).overflow !== 'hidden' && /^Review your mattress/.test(document.getElementById('ddp-cta').textContent)), 'phone: closing returns the page; the button now says Review your mattress');
  ok(await p3.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, 'phone: no horizontal overflow');
  ok(e3.length === 0, 'no page errors on the phone ' + e3.join('|'));
  console.log(fails ? 'FAILURES: ' + fails : 'ALL PASSED'); await b.close();
  process.exit(fails ? 1 : 0);
})();
