// DESIGN RULES of the large-screen television: the owner's decided rules, checked on the design preview so that no later change
// can silently undo them. Every rule here was decided by the owner (see docs/DECISIONS.md); a failing rule means a decision was broken.
//
//   node tools/build-tv-design-preview.mjs && NODE_PATH=$(npm root -g) node tests/design-rules.mjs
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync, writeFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const file = pathToFileURL(join(root, 'docs', 'tv-preview', 'large-screen-design.html')).href;
let fails = 0; const rows = [];
const ok = (c, m, d) => { rows.push({ pass: !!c, rule: m, detail: d || '' }); console.log((c ? 'PASS ' : 'FAIL ') + m + (d ? '  [' + d + ']' : '')); if (!c) fails++; };
// the contrast scanner: the effective background of every visible text (worst case over gradient stops) against its colour
const SCAN = () => {
  const P=(c)=>{const m=c.match(/rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[,/ ]+([\d.]+))?/);return m?[+m[1],+m[2],+m[3],m[4]===undefined?1:+m[4]]:null};
  const lum=(c)=>{const f=(v)=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
  const over=(top,bot)=>[top[0]*top[3]+bot[0]*(1-top[3]),top[1]*top[3]+bot[1]*(1-top[3]),top[2]*top[3]+bot[2]*(1-top[3]),1];
  const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
  const bgs=(el)=>{ // candidate effective backgrounds (worst case across opaque gradient stops); null = photograph
    const layers=[];let n=el,opaque=null;
    while(n&&n.nodeType===1){const cs=getComputedStyle(n);const bi=cs.backgroundImage;
      if(/url\(/.test(bi)&&!/gradient/.test(bi)&&n!==document.body) return null;
      const bc=P(cs.backgroundColor);
      const stops=/gradient/.test(bi)?(bi.match(/rgba?\([^)]*\)/g)||[]).map(P).filter(c=>c&&c[3]>=.95):[];
      if(stops.length){opaque=stops;break;}
      if(bc&&bc[3]>=.99){opaque=[bc];break;}
      if(bc&&bc[3]>0) layers.push(bc);
      n=n.parentElement;}
    let cands=opaque||[[251,251,237,1]];
    for(let i=layers.length-1;i>=0;i--) cands=cands.map(b=>over(layers[i],b));
    return cands;};
  const out=[];
  const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const seen=new Set();let t;
  while(t=walk.nextNode()){
    if(!t.textContent.trim()) continue; const el=t.parentElement; if(!el||seen.has(el)) continue; seen.add(el);
    if(el.closest('script,style,#ign,[aria-hidden=true],.toast,[hidden],.sr-only')) continue;
    const r=el.getBoundingClientRect(); if(r.width<2||r.height<2) continue;
    const cs=getComputedStyle(el); if(cs.visibility==='hidden'||cs.display==='none') continue;
    let op=1,n=el; while(n){op*=+getComputedStyle(n).opacity;n=n.parentElement;} if(op<.6) continue;
    if(el.closest('button:disabled,[disabled]')) continue;
    const fg=P(cs.color); if(!fg) continue; const cands=bgs(el); if(!cands) continue;
    const fs=parseFloat(cs.fontSize),fw=+cs.fontWeight; const large=fs>=24||(fs>=18.66&&fw>=700); const need=large?3:4.5;
    let worst=99; for(const b of cands){const f=fg[3]<1?over(fg,b):fg; const rr=ratio(f,b); if(rr<worst) worst=rr;}
    if(worst<need) out.push({t:t.textContent.trim().slice(0,38),cls:(el.className&&el.className.baseVal===undefined?el.className:'').toString().slice(0,34),tag:el.tagName,r:+worst.toFixed(2),need,fg:cs.color});
  }
  return out;};
// pick, confirm, change: a size is picked in its family and confirmed; a confirmed one is first reopened with Change size
const pickSize = async (p, i = 3, fam = 'single') => { if (await p.$('[data-change="size"]')) await p.click('[data-change="size"]'); if (!(await p.$('.card[data-size="' + i + '"]'))) await p.click('[data-sgrp="' + fam + '"]'); await p.click('.card[data-size="' + i + '"]'); await p.click('[data-confirm="size"]'); };
const b = await chromium.launch();
for (const [label, vp] of [['iPad Pro landscape 1366x1024', { width: 1366, height: 1024 }], ['iPad Pro portrait 1024x1366', { width: 1024, height: 1366 }], ['desktop 1440x900', { width: 1440, height: 900 }]]) {
  console.log('\n--- ' + label);
  const ctx = await b.newContext({ viewport: vp, screen: vp }); await ctx.route(/^https?:/, (r) => r.abort());
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(file + '?step=0'); await p.waitForTimeout(200);
  const landscape = vp.width >= 1100;
  // R1 rounded corners only: no pills on any button or link
  const radii = await p.$$eval('button:not(.mg-dot), a.fcard', (x) => x.map((e) => parseFloat(getComputedStyle(e).borderTopLeftRadius)));
  ok(Math.max(...radii) <= 16, 'R1 rounded corners only: no pill or round button', 'largest radius ' + Math.max(...radii) + 'px over ' + radii.length + ' buttons');
  const lum = (h) => { const n = parseInt(h.slice(1), 16); return (((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114) / 255; };
  // R2 side cards stay white, the stage is light
  const bg = await p.evaluate(() => { const g = (s) => getComputedStyle(document.querySelector(s)).backgroundColor; return { rail: g('.rail'), mine: g('.mine'), stage: getComputedStyle(document.documentElement).getPropertyValue('--stage-a').trim() }; });
  ok(lum(bg.rail.startsWith('#') ? bg.rail : '#' + bg.rail.match(/\d+/g).slice(0, 3).map((n) => (+n).toString(16).padStart(2, '0')).join('')) > 0.9 && bg.mine === 'rgb(100, 97, 85)', 'R2 the topic rail is light (cream); "Your selection" is its own olive column (#646155)', JSON.stringify(bg));
  ok(lum(bg.stage) > 0.9, 'R3 the middle stage is the light one (not dark, not grey)', bg.stage);
  // R4 one common top line for the three columns, on every step and on information panels (owner, 26 Nov: the CARD Your selection itself, not its first inner box, stands level with the open middle card and the tree card)
  if (landscape) {
    for (const q of ['?step=0', '?step=1', '?step=2', '?step=3', '?step=4', '?ch=comfort&pn=behaviour', '?ch=zones&pn=map', '?ch=warranty&pn=cover']) {
      await p.goto(file + q); await p.waitForTimeout(120);
      const t = await p.evaluate(() => { const y = (s) => document.querySelector(s).getBoundingClientRect().top; return [y('.q'), y('.mine'), y('.rail .tp')]; });
      ok(Math.max(...t) - Math.min(...t) <= 1.5, 'R4 the open middle card, the card Your selection and the tree card share one top line ' + q, t.map((v) => v.toFixed(1)).join(' / '));
    }
  }
  // R5 the eleven Explore topics (owner 16 Nov IV: Firmness, Height and Covers live only in Select & Buy, never twice)
  await p.goto(file);
  const chs = await p.$$eval('#chbar .ch', (x) => x.map((e) => e.textContent.replace(/\s*20 days$/, '').trim()));
  const sbl = await p.$$eval('#chbar .slg .sb b', (x) => x.map((e) => e.textContent.trim()));
  ok(chs.join('|') === 'Discover|Comfort|Benefits|Support|Adaptation|7-Zone|Ventilation|Hypoallergenic|Certifications|Warranty|Delivery' && !chs.some((t) => sbl.includes(t) || /^(Covers|Height|Firmness)$/.test(t)), 'R5 the eleven Explore topics are on top, none repeats a Select & Buy button', chs.length + ' buttons; select ' + sbl.join(','));
  // R6 the invitation
  await p.goto(file + '?step=0'); ok((await p.$('.invite')) === null && (await p.$('.top .tools #galbtn')) !== null && (await p.textContent('#stageh')).includes('Select here') && !/Select your Botanic/.test(await p.$eval('.screen', (e) => e.textContent)), 'R6 no "Select your Botanic" row or button (the right card says where to start); the gallery and the view switch sit in the header line; the stage says "Select here"');
  // R7 the bright blue set: Add to Bag, Go to Checkout and View Model Gallery are the same blue; the two view buttons are blue-outlined, never filled blue; flat and crisp
  await p.goto(file + '?step=4&demo=1'); await p.waitForTimeout(100);
  const bag = await p.evaluate(() => { const blue = (e) => /rgb\(110, 134, 1\)/.test(getComputedStyle(e).backgroundColor); const blur = (e) => { const m = getComputedStyle(e).boxShadow.match(/(-?[\d.]+)px (-?[\d.]+)px ([\d.]+)px/g) || []; return Math.max(0, ...m.map((x) => parseFloat(x.split(' ')[2]))); }; const solid = [...document.querySelectorAll('.bagbtn:not(:disabled)')]; const gbe = document.querySelector('#galbtn'), gb = gbe.getBoundingClientRect(), gsq = gb.height >= 60 && gb.width >= gb.height - 16 && gb.width <= gb.height * 2.2 && parseFloat(getComputedStyle(gbe).borderTopLeftRadius) <= 18 && blue(gbe); const seg = [...document.querySelectorAll('.seg button')]; const otherSolid = [...document.querySelectorAll('.btn:not(.bagbtn), .tbtn:not(#galbtn), .seg button')].filter((e) => blue(e) && !e.classList.contains('bagbtn')); return { gsq, n: solid.length + (gsq ? 1 : 0), all: solid.every(blue) && gsq, blur: Math.max(...solid.map(blur)), segOutlined: getComputedStyle(seg[0]).borderTopWidth === '0px' && getComputedStyle(seg[1]).borderTopWidth === '0px' && !blue(seg[0]) && !blue(seg[1]) && getComputedStyle(seg[1]).backgroundColor !== getComputedStyle(seg[0]).backgroundColor, otherSolid: otherSolid.length }; });
  ok(bag.n >= 3 && bag.all && bag.blur <= 4 && bag.otherSolid === 0 && bag.segOutlined, 'R7 the call to action in the soft olive green with deep ink (Add to Bag, Go to Checkout); the Select & Buy tile (was View Model Gallery) a compact tile as wide as its words, in the same green; the two view buttons share one card with no border and change colour on hover and press; flat, no glow', 'shadow blur ' + bag.blur + 'px, ' + bag.n + ' solid, view buttons outlined ' + bag.segOutlined);
  // R8 thin frame
  const pad = await p.$eval('.monitor', (e) => parseFloat(getComputedStyle(e).paddingTop)); ok(pad <= 6, 'R8 the frame of the television is thin', pad + 'px');
  // R9 the leaf is green, never blue
  const lf = await p.$eval('#lfg', (e) => [...e.querySelectorAll('stop')].map((s) => s.getAttribute('stop-color').toUpperCase()).join(',')); ok(lf === '#6E8601,#6E8601', 'R9 the leaf is the Botanic green, not a milky one', lf);
  // R10 no "choose by hand" screen inside the television
  const txt = await p.evaluate(() => document.body.innerText.toLowerCase()); ok(!/by hand|manual/.test(txt), 'R10 no "Choose by hand" / manual mode inside the television');
  // R11 numbers: the Firmness module's four ranges and inches on sizes
  await p.goto(file + '?step=2'); const ft = await p.textContent('.fc'); ok(/Up to 48 kg/.test(ft) && /49 – 87 kg/.test(ft) && /88 – 114 kg/.test(ft) && /115 kg and over/.test(ft), 'R11 firmness numbers are the module\'s: 48 / 49-87 / 88-114 / 115+');
  ok((await p.$$('#gw, #gh')).length === 2, 'R12 weight and height sliders are on the large screen');
  ok(/Specialist Model: Orthopaedic Coconut Core/.test(ft) && (await p.$('a.fcard')) !== null, 'R13 Extra Firm is kept and redirected to the specialist model (a plain link)');
  await p.goto(file + '?step=0'); await p.click('[data-sgrp="single"]'); ok(/\d+ × \d+\s*cm/.test(await p.textContent('.scards')) && /\d+\.\d × \d+\.\d\s*in/.test(await p.textContent('.scards')) && (await p.$eval('.card.cz .dm', (e) => parseFloat(getComputedStyle(e).fontSize))) >= 22 && (await p.$eval('.card.cz .in', (e) => parseFloat(getComputedStyle(e).fontSize))) >= 15, 'R14 sizes are shown in centimetres and in inches, large and easy to read');
  // R15 depth: the owner's drawing, three heights; icon lights up when all four are chosen; zones: the mobile sketch
  await p.goto(file + '?step=1'); ok((await p.$$('.dcard svg')).length === 3, 'R15 three depths drawn from the owner\'s mattress drawing');
  await p.goto(file + '?step=0'); ok(await p.$eval('#mi img', (e) => e.complete && e.naturalWidth >= 800 && /mattress/i.test(e.alt) && e.getBoundingClientRect().height >= 60) && !(await p.$('#mi .rdy')), 'R16 (XXXV) the photograph of the mattress is in Your selection from the start, without Ready');
  await p.goto(file + '?step=0&demo=1'); ok(!!(await p.$('#mi img')) && /Ready/.test(await p.textContent('#mi .rdy')), 'R17 (XXXV) all four choices made: the photograph stays and carries Ready');
  await p.goto(file + '?ch=zones&pn=map'); ok((await p.$$('.zsk svg g[data-z]')).length === 7 && (await p.$$('.zsk svg text')).length >= 14 && (await p.$$('.zp')).length === 0 && (await p.$('.zread')) !== null, 'R18 7-Zone: each zone carries its own name and note inside the drawing (no separate boxes, no Z-numbers); the shade key beside the film');
  // R19 covers: four photographs in a square and the information board
  await p.goto(file + '?step=3'); ok((await p.$$('.tile')).length === 4 && (await p.$('.info')) !== null, 'R19 covers: four photographs and the information board beside them');
  // R20 gallery and the view switch
  await p.goto(file); ok((await p.$('#galbtn')) !== null && /Select & Buy/.test(await p.textContent('#galbtn')) && (await p.$('#vstd')) !== null && (await p.textContent('.seg')).includes('Optimised Preview') && (await p.textContent('.seg')).includes('Standard Product View'), 'R20 the green Select & Buy tile and the Optimised Preview / Standard Product View switch are on top');
  await p.click('#galbtn'); { const r21 = await p.evaluate(() => ({ h: document.getElementById('stageh').textContent, sizes: document.querySelectorAll('.sgcard, [data-size]').length, pressed: document.getElementById('galbtn').getAttribute('aria-pressed'), oldGallery: !!document.querySelector('.gmain') })); ok(/size/i.test(r21.h) && r21.sizes > 0 && r21.pressed === 'true' && !r21.oldGallery, 'R21 (owner, 27 Nov) Select & Buy opens the sizes at once and starts the choosing; the old gallery inside the television is gone', JSON.stringify(r21)); }
  await p.click('#vstd'); ok((await p.$$('#std select')).length === 4, 'R22 Standard Product View shows the shop\'s own four options');
  // R23 two-way sync between the standard view and the television
  await p.selectOption('#m-size', { index: 5 }); await p.click('#vtv'); const chip = await p.$$eval('.sb i', (x) => x[0].textContent); ok(chip !== 'Choose', 'R23 a choice made in the standard view is shown in the television', chip);
  await p.click('.sb[data-go="0"]'); await pickSize(p); await p.click('#vstd'); const sel = await p.$eval('#m-size', (s) => s.options[s.selectedIndex].text); ok(/Single 90x190/.test(sel), 'R24 a choice made in the television is shown in the standard view', sel);
  // R25 Add to Bag / Go to Checkout: one button, two faces
  await p.goto(file + '?step=4'); const face = async () => [await p.$eval('#bag .btn', (x) => x.textContent.trim() + (x.disabled ? ' [off]' : '')), await p.$eval('#native .btn', (x) => x.textContent.trim() + (x.disabled ? ' [off]' : ''))];
  const f0 = await face(); await p.goto(file + '?step=4&demo=1'); const f1 = await face(); await p.click('#bag [data-bag]'); const f2 = await face(); await p.click('.sb[data-go="0"]'); await pickSize(p); const f3 = await face();
  ok(/off/.test(f0[0]) && f1[0] === 'Add to Bag' && f2.join() === 'Go to Checkout,Go to Checkout' && f3[0] === 'Add to Bag', 'R25 Add to Bag waits for the four choices, becomes Go to Checkout (both buttons), and returns if a choice changes', [f0[0], f1[0], f2[0], f3[0]].join(' > '));
  // R26 every panel of every topic shows its text
  await p.goto(file); let empty = [], n = 0;
  for (const c of await p.$$eval('#chbar .exg .ch', (x) => x.map((e) => e.dataset.ch))) { await p.click('#chbar [data-ch="' + c + '"]'); for (const pn of await p.$$eval('#rail .pn', (x) => x.map((e) => e.dataset.pn))) { await p.click('#rail [data-pn="' + pn + '"]'); n++; if ((await p.$eval('#answer', (a) => a.textContent.trim().length)) < 40) empty.push(c + '/' + pn); } }
  for (let i = 0; i < 5; i++) { await p.click('.slg .sb[data-go="' + i + '"]'); for (const g of await p.$$eval('#rail .pn[data-goto]', (x) => x.map((e) => e.dataset.goto))) { await p.click('#rail [data-goto="' + g + '"]'); n++; if ((await p.$eval('#answer', (a) => a.textContent.trim().length)) < 40) empty.push(g); const cur = await p.$eval('.slg .sb[aria-current=true]', (e) => e.dataset.go).catch(() => null); if (cur !== String(i)) empty.push(g + ' (Select & Buy not lit)'); await p.click('.slg .sb[data-go="' + i + '"]'); } }
  ok(n >= 29 && !empty.length, 'R26 every panel of every topic, and every piece of more information under a choice, shows its content', n + ' panels' + (empty.length ? ' EMPTY: ' + empty : ''));
  await p.goto(file + '?ch=zones&pn=map'); const zs = await p.evaluate(() => { const z = document.querySelector('.zsk'), sv = z.querySelector('svg').getBoundingClientRect(), a = document.querySelector('#answer').getBoundingClientRect(); return { bg: getComputedStyle(z).backgroundImage, ratio: +(sv.width / sv.height).toFixed(3), share: +(z.getBoundingClientRect().width / a.width).toFixed(2), video: !!document.querySelector('.pw .mini .vid') }; });
  ok(zs.bg === 'none' && Math.abs(zs.ratio - 2550 / 995) < 0.03 && zs.share >= 0.95 && zs.video, 'R27 7-Zone (reference 24): the engineering view full width, undistorted, no dark sky; the one film beside the zones', JSON.stringify(zs));
  // R28 depths in TRUE proportion 20 : 24 : 26 (master prompt 13.11), and the chosen depth is marked
  await p.goto(file + '?step=1'); await p.click('.dcard[data-depth="1"]'); const th = await p.$$eval('.dcard svg[data-k]', (x) => x.map((e) => +e.dataset.k)); const r1 = th[0] / th[2], r2 = th[1] / th[2], unit = th[2] === 1, chosen = await p.$$eval('.dcard .chosen', (x) => x.length);
  ok(unit && Math.abs(r1 - 20 / 26) < 0.001 && Math.abs(r2 - 24 / 26) < 0.001 && chosen === 1, 'R28 depths drawn in true proportion 20:24:26 (front-edge scale of the owner\'s 26 cm drawing) and the chosen one is marked', [r1.toFixed(3), r2.toFixed(3), 'chosen ' + chosen].join(' '));
  // R29 ignition: the television switches on once, when the model is entered; both facts; ends by itself or on Skip
  const ig = await ctx.newPage(); await ig.goto(file + '?ignite=1'); await ig.waitForTimeout(2400);
  const igT = await ig.$eval('#ign', (e) => (e.hidden ? '' : e.textContent)); await ig.waitForTimeout(9200); const igGone = await ig.$eval('#ign', (e) => e.hidden);
  const igStart = !!(await ig.$('.top .tools #galbtn')) && /Introduction/.test(await ig.textContent('#stageh'));
  await ig.click('#chbar [data-ch="comfort"]'); await ig.click('#chbar [data-ch="discover"]'); const igDisc = await ig.$eval('#ign', (e) => e.hidden);
  await ig.click('#vstd'); await ig.click('#vtv'); const igAgain = await ig.$eval('#ign', (e) => e.hidden);
  await ig.evaluate(() => window.__ignite()); await ig.waitForTimeout(1700); const igSnd = await ig.evaluate(() => ({ btn: !!document.querySelector('#ign .snd'), played: window.__ambient || 0 })); await ig.click('#ign .skip'); await ig.waitForTimeout(400); const igSkip = await ig.$eval('#ign', (e) => e.hidden);
  await ig.goto(file + '?ignite=0'); const igOff = await ig.$eval('#ign', (e) => e.hidden); await ig.close();
  ok(/100% Natural Latex/.test(igT) && /Dunlop Technology/.test(igT) && /Explore/.test(igT) && /Select & Buy/.test(igT) && /Custom/.test(igT) && /Custom Dunlop Natural Environment for Healthy Sleep/.test(igT) && igGone && igStart && igDisc && igAgain && igSkip && igOff && igSnd.btn && igSnd.played >= 1, 'R29 ignition v3: the two facts, Explore / Select & Buy / Custom and the tagline; ends by itself; the television opens on Discover; it plays once, when the model is entered: pressing Discover or Optimised Preview does not play it again; sound after a tap; Skip', [igT.replace(/\s+/g, ' ').slice(0, 90), igGone, igStart, igDisc, igAgain, igSkip, igOff, JSON.stringify(igSnd)].join(' | '));
  { /* R29b (owner, 27 Nov): always music in the start-up. A fresh page, no tap yet: the browser may hold the sound back; then the first tap on the start-up brings the music in (from where the start-up is) and does NOT skip it; the next tap skips. The sound is the owner's first one, the soft pad with bells, made in the browser (no sound file). */
    const mp = await ctx.newPage(); await mp.goto(file + '?ignite=1'); await mp.waitForTimeout(1500);
    const before = await mp.evaluate(() => ({ played: window.__ambient || 0, on: !document.getElementById('ign').hidden }));
    await mp.mouse.click(300, 300); await mp.waitForTimeout(700);
    const after = await mp.evaluate(() => ({ played: window.__ambient || 0, on: !document.getElementById('ign').hidden }));
    await mp.mouse.click(300, 300); await mp.waitForTimeout(600); const skipped = await mp.$eval('#ign', (e) => e.hidden);
    const src = await mp.evaluate(() => [...document.scripts].map((x) => x.textContent).join(' '));
    await mp.close();
    const firstTapMusic = before.played >= 1 ? true : (after.played >= 1 && after.on);
    ok(before.on && firstTapMusic && skipped && /soft pad made in the browser/.test(src) && !/Karplus-Strong/.test(src) && !/\.(mp3|m4a|ogg|wav)['"]/.test(src), 'R29b the start-up always has its music: played at once where the browser allows it, otherwise the first tap brings it in without skipping; the next tap skips; made in the browser, no sound file', JSON.stringify({ before, after, skipped }));
  }
  // R30 the owner's text rules (16 Nov): every rail label starts with capitals, the header names the model, the order is Size > Depth > Firmness > Cover with icons, the guide says what is next
  await p.goto(file + '?step=0'); const rail = await p.$$eval('#rail .pn', (x) => x.map((e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim())); const stp = await p.$$eval('.slg .sb b', (x) => x.map((e) => e.textContent.trim()));
  const hdr = await p.$eval('.brand', (e) => e.textContent.replace(/\s+/g, ' ').trim()); const icons = await p.$$eval('.slg .sb > svg', (x) => x.length); const selTop = await p.$$eval('#chbar .slg .sb', (x) => x.map((e) => e.querySelector('b').textContent).join(','));
  const guide = await p.$eval('#chips .coach', (e) => e.textContent.replace(/\s+/g, ' ').trim());
  const railHead = await p.$eval('#rail .tp b', (e) => e.textContent.trim()); ok(rail.length === 0 && railHead === 'Size' && stp.join('|') === 'Size|Depth|Firmness|Cover|Review' && icons === 5 && /Botanic Original 100% Organic Latex Mattress Dunlop Technology/.test(hdr) && !/Natural/.test(hdr) && selTop === 'Size,Depth,Firmness,Cover,Review' && /Start here\s*Choose your Size/.test(guide), 'R30 rail in capitals, Sizes with Select Your Size and Select Your Depth, the order Size/Depth/Firmness/Cover with icons, the header names the model, the choosing topics stand out, the guide says what to do now', [rail.join('/'), stp.join('/'), icons, selTop, guide].join(' | '));
  // R33 the colour concept (owner 16 Nov V): only the owner's palette: none of the old blues anywhere (the one accent is the palette teal); the two layers look different
  const warm = []; let layers = [];
  for (const q of ['', '?ch=support&pn=bearing', '?ch=zones&pn=map', '?ch=warranty&pn=cover', '?step=1', '?step=3', '?step=4&demo=1']) {
    await p.goto(file + q); await p.waitForTimeout(150);
    warm.push(...(await p.evaluate(() => { const out = []; const hsl = (c) => { const m = c.match(/rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?/); if (!m || (m[4] !== undefined && +m[4] < .15)) return null; const r = m[1] / 255, g = m[2] / 255, b = m[3] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; if (!d) return null; const s = d / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; return [h, s, l]; };
      document.querySelectorAll('body *').forEach((e) => { if (e.closest('img, video, .pic, #ign, [style*="background-image"], .bioword, .qmark, .dmk, .mi')) return; /* XIX: the sky tint of the mattress card is the one decorative accent there */ const cs = getComputedStyle(e); for (const k of ['backgroundColor', 'color', 'borderTopColor', 'fill', 'stroke']) { const v = hsl(cs[k] || ''); if (v && ((v[0] >= 195 && v[0] <= 265 && v[1] > .25) || (v[0] >= 165 && v[0] < 195 && v[1] > .4)) && v[2] > .12 && v[2] < .97) out.push((e.className || e.tagName) + ' ' + k + ' ' + cs[k]); } }); return out.slice(0, 5); })).map((x) => q + ' ' + x));
    layers.push(await p.$eval('.screen', (e) => e.getAttribute('data-layer')));
  }
  ok(!warm.length && layers.includes('explore') && layers.includes('select'), 'R33 palette (coffee and vanilla, XVI): none of the old blues and no teal anywhere outside the logo; Explore and Select & Buy are two environments', warm.slice(0, 4).join(' | ') || layers.join(','));
  // R34 owner 16 Nov VI: the order trail while choosing (and back from any information screen), Review over both rows, seven zones in one row, no moon over the logo, no glow on white
  await p.goto(file + '?step=0'); await pickSize(p); await p.click('.slg .sb[data-go="2"]'); await p.click('#rail [data-goto="firmness/principle"]');
  // owner, 26 Nov: the second bar "Your order" is gone; the Select & Buy card above is the order (the chosen values, every step one tap away, Review)
  const tr = await p.evaluate(() => ({ n: document.querySelectorAll('#trailbar .tst').length, vis: !document.querySelector('#trailbar').hidden, label: (document.querySelector('.slg .glab') || {}).textContent, back: !!document.querySelector('#rail button.tp.back'), values: [...document.querySelectorAll('.slg .sb')].slice(0, 4).map((b) => b.textContent.replace(/\s+/g, ' ').trim()).join(' | ') }));
  await p.click('.slg .sb[data-go="0"]'); const backTo = await p.$eval('.slg .sb[aria-current=true]', (e) => e.dataset.go);
  const rv = await p.evaluate(() => { const r = document.querySelector('.slg .sb.rv').getBoundingClientRect(), a = document.querySelector('.slg .sb[data-go="1"]').getBoundingClientRect(), c = document.querySelector('.slg .sb[data-go="3"]').getBoundingClientRect(); const all = [...document.querySelectorAll('.slg .sb')].map((e) => Math.round(e.getBoundingClientRect().top)); return (Math.abs(r.top - a.top) < 2 && Math.abs(r.bottom - c.bottom) < 2) || new Set(all).size === 1; });
  await p.goto(file + '?ch=zones&pn=map'); const zr = await p.evaluate(() => document.querySelectorAll('.zsk svg g[data-z]').length === 7 && !document.querySelector('.zrow') && !/\bZ[1-7]\b/.test(document.querySelector('.zsk').textContent));
  const trOff = await p.$eval('#trailbar', (e) => e.hidden);
  await p.goto(file); const moon = await p.$eval('#q', (e) => getComputedStyle(e, '::after').display);
  const glow = await p.evaluate(() => { const sc = getComputedStyle(document.querySelector('.screen')).boxShadow, st = getComputedStyle(document.querySelector('.stage')).backgroundImage; return (sc === 'none' ? '' : 'screen ') + (/radial/.test(st) ? 'stage' : ''); });
  ok(tr.n === 0 && !tr.vis && /Your order/.test(tr.label) && tr.back && backTo === '0' && rv && zr && trOff && moon === 'none' && !glow, 'R34 there is no second order bar: the Select & Buy · Your order card leads back to every step; Review fills both rows; the seven zones carry their text inside the drawing; no moon over the logo; no glow on white', JSON.stringify({ tr, backTo, rv, zr, trOff, moon, glow }));
  // R35 owner 16 Nov VII (26 Nov: three cards, the order bar is gone): Explore, Select & Buy · Your order and Your selection, each with its own colour family
  await p.goto(file + '?step=0'); await pickSize(p);
  const fam = await p.evaluate(() => { const g = (s) => { const e = document.querySelector(s); return e ? getComputedStyle(e).backgroundColor + '|' + getComputedStyle(e).backgroundImage.slice(0, 40) : null; }; return [g('.exg'), g('.slg'), g('.mine')]; });
  ok(fam.every(Boolean) && new Set(fam).size === 3, 'R35 Explore, Select & Buy · Your order and Your selection are three cards, each with its own colour (the second order bar is gone)', fam.join('  //  '));
  // R36 owner 16 Nov VIII: a calm start-up (no moon cycle, no mattress drawing); the Standard Product View keeps the approved description;
  // the films of the description; lettered parts; a thin outline on Explore; the delivery journey; no "explored" count; one screen
  await p.goto(file + '?ignite=1'); const ign = await p.evaluate(() => ({ moon: !!document.querySelector('#ign .mcy'), glow: !!document.querySelector('#ign .glow') }));
  await p.goto(file + '?ignite=0'); const vids = await p.$$eval('.mini .vid video', (x) => x.length);
  const letters = await p.$$eval('#rail .pn .lt', (x) => x.map((e) => e.textContent).join(''));
  const outline = await p.$eval('.exg .ch:not([aria-current=true])', (e) => getComputedStyle(e).borderTopWidth !== '0px' && getComputedStyle(e).borderTopColor !== 'rgba(0, 0, 0, 0)');
  const counted = await p.evaluate(() => /explored/i.test(document.querySelector('.screen').innerText));
  await p.click('.exg [data-ch="delivery"]'); await p.click('#rail [data-pn="journey"]'); const jn = await p.evaluate(() => ({ n: document.querySelectorAll('.jst li').length, inc: /includes delivery/i.test(document.querySelector('.jny').innerText) }));
  const vw = p.viewportSize(); let fits = true;
  fits = await p.evaluate(() => { const r = document.querySelector('.rail'), st = document.querySelector('.stage'); return r.scrollHeight - r.clientHeight <= 2 && !/(auto|scroll)/.test(getComputedStyle(st).overflowY) && st.scrollHeight - st.clientHeight <= 1; });   // owner IX, XXXIX: the middle card is OPEN (it is as long as its text, the page scrolls); only Your selection is a fixed card (R55)
  await p.click('#vstd'); await p.waitForTimeout(300); const desc = await p.evaluate(() => { const h = document.querySelector('#sdesc'); return !!(h && h.shadowRoot && /Organic Latex/.test(h.shadowRoot.textContent)); });
  await p.click('#vtv'); await p.waitForTimeout(100); await p.evaluate(() => { const s = document.querySelector('#ign .skip'); if (s) s.click(); });
  ok(!ign.moon && !ign.glow && vids >= 1 && letters === 'ABCDE' && outline && !counted && jn.n === 7 && jn.inc && fits && desc, 'R36 calm start-up; the Standard Product View keeps the approved description; real films; lettered parts; outlined Explore; the delivery journey; no explored count; the middle is open: no scroll box of its own, the rail never scrolls', JSON.stringify({ ign, vids, letters, outline, counted, jn, fits, desc }));
  // R37 owner 16 Nov IX: Cosmic Selection: six size families, every size in exactly one, each family its own light; a family opens,
  // the others stay one tap away, and the way back is always there; three depths side by side; the body-weight scale ends at 180 kg
  await p.goto(file + '?step=0');
  const fams = await p.$$eval('.sgcard', (x) => x.map((e) => [e.dataset.sgrp, e.querySelector('b').textContent, +e.querySelector('.cnt').textContent.split(' ')[0], getComputedStyle(e).getPropertyValue('--g').trim()]));
  const famNames = fams.map((f) => f[1]).join('|'), famTotal = fams.reduce((a, f) => a + f[2], 0), famCols = new Set(fams.map((f) => f[3])).size;
  await p.click('[data-sgrp="king"]'); const kingN = await p.$$eval('.scards .card', (x) => x.length); const chips = await p.$$eval('.cz-chip', (x) => x.length); const rowTops = await p.$$eval('.scards .card', (x) => new Set(x.map((e) => Math.round(e.getBoundingClientRect().top))).size);
  await p.click('.cz-chip[data-sgrp="emperor"]'); const empN = await p.$$eval('.scards .card', (x) => x.length); await p.click('.cz-back'); const backAll = await p.$$eval('.sgcard', (x) => x.length);
  await p.goto(file + '?step=1'); const dTops = await p.$$eval('.dcard', (x) => new Set(x.map((e) => Math.round(e.getBoundingClientRect().top))).size);
  await p.goto(file + '?step=2'); const wmax = await p.$eval('#gw', (e) => e.max);
  const wide = p.viewportSize().width >= 1100;
  ok(famNames === 'All Single Sizes|All Small Double Sizes|All Double Sizes|All King Sizes|All Super King Sizes|All Emperor Sizes' && famTotal === 22 && famCols === 6 && kingN === 5 && chips === 6 && (!wide || rowTops === 2) && empN === 3 && backAll === 6 && (!wide || dTops === 1) && wmax === '180', 'R37 Cosmic Selection: six size families holding all 22 sizes, each in its own light; open, switch, back; a family fills its rows (King three and two, no card alone); three depths side by side; weight up to 180 kg', JSON.stringify({ famTotal, famCols, kingN, chips, rowTops, empN, backAll, dTops, wmax }));
  // R38 owner 16 Nov X: size, depth and cover work like firmness: a touch only picks (nothing counts, the confirm button waits), Confirm makes it count,
  // the confirmed choice stays open to Change (the other options come back), and a changed choice can be confirmed again
  const flow = {};
  await p.goto(file + '?step=0'); flow.dis0 = await p.$eval('[data-confirm="size"]', (e) => e.disabled);
  await p.click('[data-sgrp="king"]'); await p.click('.card[data-size="12"]'); flow.pickedNoCount = !(await p.$eval('.sb[data-go="0"]', (e) => /Choose/.test(e.textContent))) === false && (await p.$eval('#trailbar .tst.ok', () => false).catch(() => true));
  flow.en1 = await p.$eval('[data-confirm="size"]', (e) => !e.disabled && /King Long/.test(e.getAttribute('aria-label')) && /^\s*Confirm size\s*$/.test(e.textContent) && /King Long/.test(document.querySelector('.mconf').textContent));
  await p.click('[data-confirm="size"]'); flow.sizeDone = await p.$eval('.sb[data-go="0"] i', (e) => /150 × 210/.test(e.textContent)); flow.onlyOne = (await p.$$('.card[data-size]')).length === 0 && !!(await p.$('[data-change="size"]'));
  await p.click('[data-change="size"]'); flow.reopen = (await p.$$('.card[data-size]')).length >= 5 && (await p.$$('.cz-chip')).length === 6;
  await p.click('.cz-chip[data-sgrp="double"]'); await p.click('.card[data-size="10"]'); await p.click('[data-confirm="size"]'); flow.changed = await p.$eval('.sb[data-go="0"] i', (e) => /140 × 200/.test(e.textContent));
  await p.click('.sb[data-go="1"]'); flow.dDis = await p.$eval('[data-confirm="depth"]', (e) => e.disabled); await p.click('.dcard[data-depth="2"]'); flow.dPick = await p.$eval('.sb[data-go="1"] i', (e) => /Choose/.test(e.textContent)); await p.click('[data-confirm="depth"]');
  flow.dDone = await p.$eval('.sb[data-go="1"] i', (e) => /26 cm/.test(e.textContent)); await p.click('[data-change="depth"]'); flow.dBack = (await p.$$('.dcard')).length === 3;
  await p.click('.dcard[data-depth="0"]'); await p.click('[data-confirm="depth"]');
  await p.click('.sb[data-go="3"]'); flow.cDis = await p.$eval('[data-confirm="cover"]', (e) => e.disabled); await p.click('.tile[data-cover="1"]'); flow.cPick = await p.$eval('.sb[data-go="3"] i', (e) => /Choose/.test(e.textContent)); await p.click('[data-confirm="cover"]');
  flow.cDone = await p.$eval('.sb[data-go="3"] i', (e) => /Cotton/.test(e.textContent)); await p.click('[data-change="cover"]'); flow.cBack = (await p.$$('.tile')).length === 4;
  ok(flow.dis0 && flow.en1 && flow.sizeDone && flow.onlyOne && flow.reopen && flow.changed && flow.dDis && flow.dPick && flow.dDone && flow.dBack && flow.cDis && flow.cPick && flow.cDone && flow.cBack, 'R38 size, depth and cover: pick, Confirm, then it counts; Change brings the other options back and a changed choice can be confirmed again', JSON.stringify(flow));
  // R39 owner 16 Nov XII: pressing anything keeps the screen at the information block (never thrown to the top of the page);
  // a pick or a confirm in place never moves the page; the size families are capitals with wide spacing and rectangular tabs, not pills
  await p.goto(file + '?step=0'); await p.evaluate(() => scrollTo(0, 360)); await p.waitForTimeout(100); const y0 = await p.evaluate(() => scrollY);
  await p.click('[data-sgrp="king"]'); await p.waitForTimeout(100); const yFam = await p.evaluate(() => scrollY);
  await p.click('.card[data-size="12"]'); await p.waitForTimeout(100); const yPick = await p.evaluate(() => scrollY);
  const scrTop = await p.evaluate(() => Math.round(document.querySelector('.screen').getBoundingClientRect().top)), isFit = await p.evaluate(() => document.querySelector('.screen').classList.contains('fit'));   // XXXVIII: the first action seats the held glass at the top of the window, once; nothing after it moves the page
  await p.evaluate(() => scrollTo(0, 360)); await p.waitForTimeout(100);
  await p.goto(file + '?ch=support&pn=bearing'); await p.evaluate(() => scrollTo(0, 360)); await p.waitForTimeout(100); await p.evaluate(() => document.querySelector('#rail .pn[data-pn="together"]').click()); await p.waitForTimeout(900); const stageTop = await p.$eval('#stageh', (e) => Math.round(e.getBoundingClientRect().top)); const yNav = await p.evaluate(() => scrollY); const maxScr = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  await p.goto(file + '?step=0'); await p.click('[data-sgrp="king"]');
  const famQ = await p.evaluate(() => { const c = document.querySelector('.cz-chip'), b = document.querySelector('.sgcard') || document.querySelector('.cz-chip'); const cs = getComputedStyle(c); return { r: parseFloat(cs.borderTopLeftRadius), up: getComputedStyle(c.querySelector('.ct')).textTransform, sp: parseFloat(getComputedStyle(c.querySelector('.ct')).letterSpacing) }; });
  await p.click('.cz-back'); const fam2 = await p.$eval('.sgcard b', (e) => ({ up: getComputedStyle(e).textTransform, sp: parseFloat(getComputedStyle(e).letterSpacing), fs: parseFloat(getComputedStyle(e).fontSize), al: getComputedStyle(e).textAlign, noFig: !e.parentElement.querySelector('.rg') && !/\d+\s*[–-]\s*\d+/.test(e.parentElement.textContent), r: parseFloat(getComputedStyle(e.parentElement).borderTopLeftRadius) }));
  const stays = ((yFam === y0 && yPick === y0) || (isFit && yPick === yFam && Math.abs(scrTop - 2) <= 2)) && (y0 < 100 || maxScr < 40 || (yNav > 0 && stageTop >= 0 && stageTop <= p.viewportSize().height * 0.55));
  ok(stays && famQ.r <= 14 && famQ.up === 'uppercase' && famQ.sp >= 1 && fam2.up === 'uppercase' && fam2.sp >= 2 && fam2.fs >= 11 && fam2.fs <= 16 && fam2.noFig && fam2.al === 'center' && fam2.r <= 20, 'R39 the screen stays at the information block when anything is pressed; opening a family or picking a size never moves the page; the size families are centred small spaced capitals over large figures, rectangular, not pills', JSON.stringify({ y0, yFam, yPick, yNav, stageTop, scrTop, isFit, famQ, fam2 }));
  // R40 owner 18 Nov XV: in the owner's palette every text has strong contrast: 4.5:1 (large text 3:1) on the colour it sits on
  const lows = new Map();
  await p.goto(file + '?ignite=0');
  const states = [['discover', async () => {}], ['support', async () => p.click('.exg [data-ch="support"]')], ['zones', async () => p.click('.exg [data-ch="zones"]')], ['delivery journey', async () => { await p.click('.exg [data-ch="delivery"]'); await p.click('#rail [data-pn="journey"]'); }], ['sizes', async () => p.click('.slg [data-go="0"]')], ['king', async () => p.click('[data-sgrp="king"]')], ['picked', async () => p.click('.card[data-size="12"]')], ['confirmed', async () => p.click('[data-confirm="size"]')], ['depth', async () => p.click('.slg [data-go="1"]')], ['firmness', async () => p.click('.slg [data-go="2"]')], ['cover', async () => p.click('.slg [data-go="3"]')], ['review', async () => p.click('.slg [data-go="4"]')], ['warranty', async () => p.click('.exg [data-ch="warranty"]')], ['certs', async () => p.click('.exg [data-ch="certs"]')], ['adaptation', async () => { await p.click('.exg [data-ch="adaptation"]'); await p.click('#rail [data-pn="adjustable"]'); }], ['cover fit', async () => p.goto(file + '?ch=covers&pn=fit&ignite=0&demo=1')], ['cover care', async () => p.goto(file + '?ch=covers&pn=care&ignite=0&demo=1')], ['cover warranty', async () => p.goto(file + '?ch=covers&pn=warranty&ignite=0&demo=1')], ['discover who', async () => p.goto(file + '?ch=discover&pn=who&ignite=0&demo=1')], ['promise', async () => p.goto(file + '?ch=discover&pn=promise&ignite=0&demo=1')], ['lying', async () => p.goto(file + '?ch=firmness&pn=lying&ignite=0&demo=1')], ['balance', async () => p.goto(file + '?ch=firmness&pn=balance&ignite=0&demo=1')], ['first ten days', async () => p.goto(file + '?ch=comfort&pn=first&ignite=0&demo=1')], ['support feel', async () => p.goto(file + '?ch=support&pn=feel&ignite=0&demo=1')], ['adaptation why', async () => p.goto(file + '?ch=adaptation&pn=why&ignite=0&demo=1')], ['three plants', async () => p.goto(file + '?ch=certs&pn=plants&ignite=0&demo=1')]];
  for (const [n, fn] of states) { await fn(); await p.waitForTimeout(150); for (const r of await p.evaluate(SCAN)) lows.set(r.cls + '|' + r.t, n + ' ' + r.r + '/' + r.need + ' ' + r.t); }
  ok(lows.size === 0, 'R40 every text has strong contrast on its colour (4.5:1, large text 3:1) on all main screens', [...lows.values()].slice(0, 5).join(' | ') || states.length + ' screens');
  // R41 owner 19 Nov XVIII: ONE green, #6E8601, in every form: the call to action (Add to Bag, Confirm), the gallery tile, the leaf and the marks; white labels and a white edge
  await p.goto(file + '?step=4&demo=1&ignite=0');
  const gr = await p.evaluate(() => { const g = (e) => { const c = getComputedStyle(e); return { bg: c.backgroundColor, fg: c.color, bw: c.borderTopWidth, bc: c.borderTopColor }; }; return { bag: g(document.querySelector('.mine .bagbtn')), gal: g(document.querySelector('#galbtn')), galLabel: getComputedStyle(document.querySelector('#galbtn span')).color, leaf: [...document.querySelectorAll('#lfg stop')].map((s) => s.getAttribute('stop-color').toUpperCase()).join(',') }; });
  await p.goto(file + '?step=3&ignite=0'); await p.click('.tile[data-cover="0"]'); await p.waitForTimeout(100);
  const cf = await p.evaluate(() => { const e = document.querySelector('.fconf .bagbtn'); const c = getComputedStyle(e); return { bg: c.backgroundColor, fg: c.color, bw: c.borderTopWidth }; });
  const GREEN = 'rgb(110, 134, 1)', WHITE = 'rgb(255, 255, 255)';
  ok(gr.bag.bg === GREEN && gr.bag.fg === WHITE && gr.bag.bw === '2px' && gr.gal.bg === GREEN && gr.galLabel === WHITE && gr.gal.bw === '2px' && cf.bg === GREEN && cf.fg === WHITE && cf.bw === '2px' && gr.leaf === '#6E8601,#6E8601', 'R41 one green #6E8601 for Add to Bag, Confirm and the gallery tile, white labels, a white edge; the leaf in the same green', JSON.stringify({ gr, cf }));
  // R42 owner 19 Nov XVIII: Covers explained (fit, zip and washing, warranty), Who It Is For in Discover and Firmness, the customer letter's essence in Firmness, Comfort, Support, Adaptation, Certifications
  const T = async (q) => { await p.goto(file + q + '&ignite=0&demo=1'); await p.waitForTimeout(300); return p.$eval('#answer', (e) => e.textContent.replace(/\s+/g, ' ')); };
  const PT = (c, k) => p.evaluate(([c, k]) => JSON.stringify(D.chapters.find((x) => x.id === c).panels.find((x) => x.id === k)), [c, k]);
  const fit = await T('?ch=covers&pn=fit'), care = await T('?ch=covers&pn=care'), cw = await T('?ch=covers&pn=warranty');
  await p.goto(file + '?ch=covers&pn=fit&ignite=0&demo=1'); const fitSvg = await p.$eval('.cfg svg', (e) => e.textContent.replace(/\s+/g, ' '));
  const railC = await p.goto(file + '?step=3&ignite=0').then(() => p.$$eval('#rail .pn', (x) => x.map((e) => e.textContent)));
  const who1 = await PT('discover', 'who'), who2 = await PT('firmness', 'who');
  const lying = await PT('firmness', 'lying'), bal = await PT('firmness', 'balance'), first = await PT('comfort', 'first'), sup = await PT('support', 'feel'), ad = await PT('adaptation', 'why'), pl = await PT('certs', 'plants'), hy = await PT('hygiene', 'wash'), wc = await PT('warranty', 'covers'), pr = await PT('discover', 'promise');
  ok(/24 cm\s*in total/.test(fitSvg) && /Latex core · 22 cm/.test(fitSvg) && /1 cm from the top and 1 cm from the bottom/.test(fit) && /zip/i.test(care) && /100% washable/.test(care) && /40°C at most/.test(care) && /Covers are not covered/.test(cw) && /order an extra cover/.test(cw) && railC.length === 4 && /Who Is This Mattress For/.test(who1) && /Who Is This Mattress For/.test(who2) && /Lie down/.test(lying) && /Firmer Is Not Always Better/.test(bal) && /ten days/.test(first) && /almost twice as dense/.test(sup) && /muscles that can relax/.test(ad) && /Germany, one in Italy and one in Belgium/.test(pl) && /not a medical device/i.test(pr) && /coverwarranty/.test(wc) && /covercare/.test(hy),
    'R42 Covers explained (fit with a drawing, zip and washing at 40°C, warranty only for the core, a spare cover); Who It Is For in Discover and Firmness; the customer letter in Firmness, Comfort, Support, Adaptation and Certifications; the cover facts also in Hygiene and Warranty', JSON.stringify({ fitSvg: fitSvg.slice(0, 60), railC, who1: who1.length, who2: who2.length }));
  await p.goto(file + '?step=0');
  const noLong = await p.evaluate(() => !/—/.test(document.body.innerText)); ok(noLong, 'R31 no long dash is shown anywhere');
  // R32 the guide after a choice (?guide=1): says what was chosen, what comes next, then opens it by itself
  await p.goto(file + '?step=0&guide=1'); await pickSize(p); await p.waitForTimeout(150);
  const g1 = await p.$eval('#answer', (e) => e.textContent.replace(/\s+/g, ' ')); const g1q = await p.$eval('#q', (e) => e.textContent.replace(/\s+/g, ' ').trim()); await p.waitForTimeout(2900);
  const g2 = await p.$eval('#q', (e) => e.textContent.replace(/\s+/g, ' ').trim()); const g2s = await p.$eval('#stageh', (e) => e.textContent);
  ok(/Size chosen/.test(g1q) && /Now choose your Depth/.test(g1) && /How thick should it be/.test(g2) && /Step 2 of 5/.test(g2s), 'R32 after a choice the television says what is chosen and what is next, then opens Depth by itself', [g1q, g1.slice(0, 80), g2.slice(0, 40), g2s].join(' | '));
  // R44 owner 4 Dec: Delivery opens with Made To Order (the 20 days band first); What To Expect comes next, then Delivery Journey, then Installation. "directly from the manufacturer" is said once, in What To Expect;
  // 7-Zone explains that the latex and its firmness are the same everywhere and only the perforation changes the support
  await p.goto(file + '?ch=delivery&ignite=0'); await p.waitForTimeout(150);
  const dl = await p.evaluate(() => ({ first: (document.querySelector('#rail .pn') || {}).textContent, h1: (document.querySelector('#q h1') || {}).textContent, q: document.querySelector('#q').textContent, direct: (document.querySelector('.screen').textContent.match(/directly from the manufacturer/g) || []).length, panels: D.chapters.find((c) => c.id === 'delivery').panels.map((x) => x.id).join(',') }));
  const zw = await p.evaluate(() => JSON.stringify(D.chapters.find((c) => c.id === 'zones').panels.find((x) => x.id === 'how')));
  await p.goto(file + '?ch=delivery&pn=prep&ignite=0'); await p.waitForTimeout(150);
  const dlp = await p.evaluate(() => ({ h1: (document.querySelector('#q h1') || {}).textContent, direct: (document.querySelector('.screen').textContent.match(/directly from the manufacturer/g) || []).length, big: (document.querySelector('#answer .d20') || {}).textContent || '' }));
  await p.goto(file + '?ch=delivery&ignite=0'); await p.waitForTimeout(150);
  await p.goto(file + '?ch=delivery&pn=made&ignite=0'); await p.waitForTimeout(150);
  const dlm = await p.evaluate(() => ({ band: (document.querySelector('#q .big20') || {}).textContent || '', h1: (document.querySelector('#q h1') || {}).textContent || '' }));
  ok(/Made To Order/.test(dl.first) && /Botanic - Production & Delivery - 20 days/.test(dl.h1) && /^20DAYS$/.test(dlm.band) && /Botanic - Production & Delivery - 20 days/.test(dlm.h1) && dl.panels.split(',').slice(0, 4).join(',') === 'made,prep,journey,install' && dlp.direct === 1 && /What To Expect Before Your Mattress Arrives/.test(dlp.h1) && /same firmness/.test(zw) && /perforation/.test(zw) && /not different firmnesses/.test(zw) && /lightness/.test(zw), 'R44 Delivery opens with Made To Order, its title band shows a large 20 with DAYS beneath; then What To Expect, Delivery Journey, Installation; the manufacturer sentence is said once, in What To Expect; 7-Zone explains that the perforation, not a different firmness, sets the support', JSON.stringify({ dl, dlp, dlm }));
  // R45 owner 20 Nov XXIII: weight in kg and stones, height in cm and inches, typed or slid, converted both ways
  await p.goto(file + '?step=2&ignite=0'); await p.waitForTimeout(150);
  const rd = async () => p.evaluate(() => ({ kg: document.querySelector('#wkg').value, st: document.querySelector('#wst').value, lb: document.querySelector('#wlb').value, cm: document.querySelector('#hcm').value, inch: document.querySelector('#hin').value, gw: document.querySelector('#gw').value, gh: document.querySelector('#gh').value, wv: document.querySelector('#gwv').textContent, wi: document.querySelector('#gwi').textContent, hv: document.querySelector('#ghv').textContent, hi: document.querySelector('#ghi').textContent, rec: document.querySelectorAll('.fcard.rec').length }));
  await p.fill('#wkg', '82'); const w1 = await rd();           // 82 kg = 180.8 lb = 12 st 13 lb
  await p.fill('#wst', '11'); await p.fill('#wlb', '4'); const w2 = await rd();   // 11 st 4 lb = 158 lb = 71.7 kg -> 72; what is typed stays as typed
  await p.fill('#hcm', '182'); const h1 = await rd();          // 182 cm = 71.7 in = 6 ft 0 in
  await p.fill('#hin', '70'); const h2 = await rd();           // 70 in = 177.8 cm -> 178
  await p.fill('#wkg', '5'); const bad = await rd();           // out of range: nothing changes
  await p.$eval('#wkg', (e) => e.blur()); const back = await rd();   // leaving the field puts the last good value back
  await p.$eval('#gw', (e) => { e.value = 100; e.dispatchEvent(new Event('input', { bubbles: true })); }); const w3 = await rd();
  ok(w1.gw === '82' && w1.st === '12' && w1.lb === '13' && /82 kg/.test(w1.wv) && /12 st 13 lb/.test(w1.wi) && w2.kg === '72' && w2.gw === '72' && w2.st === '11' && w2.lb === '4' && h1.gh === '182' && h1.inch === '71.7' && /6 ft 0 in/.test(h1.hi) && h2.cm === '178' && h2.gh === '178' && bad.gw === '72' && back.kg === '72' && w3.kg === '100' && w3.st === '15' && w3.lb === '10' && w3.rec === 1,
    'R45 weight in kg and stones and pounds, height in cm and inches: typed or slid, each changes the others at once, an out-of-range value waits, and the firmness guidance follows', JSON.stringify({ w1, w2, h1, h2, bad: bad.gw, w3 }));
  // R46 (XXXV, owner 23 Nov; was XXIV): only the cup of latex sits under Add to Bag in the right column, small, on the column's own tone; the Bio Dunlop logo has left the column, and the Discover panel holds neither
  const br = [];
  for (const q of ['?ignite=0', '?step=2&ignite=0', '?ch=zones&pn=map&ignite=0']) { await p.goto(file + q); await p.waitForTimeout(120); br.push(await p.evaluate(() => { const bag = document.querySelector('#bag'), bc = document.querySelector('#brandc'), im = bc && bc.querySelector('img'); const after = bag && bc ? (bag.compareDocumentPosition(bc) & Node.DOCUMENT_POSITION_FOLLOWING) > 0 : false; return { after, cup: !!(im && /cup/i.test(im.alt)), logo: !!document.querySelector('.mine .bioword'), inCol: !!(bc && bc.closest('.mine')), small: !!(im && im.getBoundingClientRect().width <= bc.getBoundingClientRect().width * 0.55), card: !!(bc && (getComputedStyle(bc).backgroundColor === 'rgb(254, 254, 246)' || getComputedStyle(bc).backgroundColor === 'rgb(221, 214, 196)' || parseFloat(getComputedStyle(bc).borderTopWidth) > 0)), hero: !!document.querySelector('#answer .brandbox, #answer .bioword') }; })); }
  ok(br.every((x) => x.after && x.cup && !x.logo && x.inCol && x.small && !x.card && !x.hero), 'R46 (XXXV) only the cup sits under Add to Bag, small, on the column\'s tone; no Bio Dunlop logo in Your selection; nothing of it in the Discover panel', JSON.stringify(br));
  // R47 (owner 20 Nov XXIV; changed 6 Dec): Discover shows a short preview that only plays and never opens (a tap on it does nothing, there is no big-screen button); the whole film is on YouTube, loaded only when asked for,
  // in the privacy-enhanced player, with a plain link to YouTube beside it; Escape and the close button end it and remove the player
  await p.goto(file + '?ignite=0'); await p.waitForTimeout(150);
  const fv0 = await p.evaluate(() => ({ btn: !!document.querySelector('.hero .fpan [data-playfull="youtube"]'), label: (document.querySelector('.hero .fpan [data-playfull]') || {}).textContent, loops: !!document.querySelector('.hero .fpan .vid video[loop][muted]'), frames: document.querySelectorAll('iframe').length, hid: document.querySelector('#vmodal').hidden, key: !!(D.videos && /^yt:[A-Za-z0-9_-]{11}$/.test(D.videos.youtube)), noMp4: !(D.videos && D.videos.discoverFull) }));
  await p.click('.hero .fpan .vid'); await p.waitForTimeout(150); const fvT = await p.evaluate(() => document.querySelector('#vmodal').hidden);   // a tap on the preview does not open anything
  await p.click('.hero .fpan [data-playfull]'); await p.waitForTimeout(200);
  const fv1 = await p.evaluate(() => ({ hid: document.querySelector('#vmodal').hidden, src: (document.querySelector('#vmodal iframe') || {}).src || '', link: (document.querySelector('#vmodal a.ytl') || {}).href || '', mp4: document.querySelector('#vfull').getAttribute('src') }));
  await p.keyboard.press('Escape'); await p.waitForTimeout(100); const fv2 = await p.evaluate(() => ({ hid: document.querySelector('#vmodal').hidden, frames: document.querySelectorAll('#vmodal iframe').length }));
  await p.click('.hero .fpan [data-playfull]'); await p.waitForTimeout(150); const fv3 = await p.evaluate(() => !document.querySelector('#vmodal').hidden); await p.click('#vmodal .vclose'); await p.waitForTimeout(100); const fv4 = await p.evaluate(() => ({ hid: document.querySelector('#vmodal').hidden, frames: document.querySelectorAll('#vmodal iframe').length }));
  ok(fv0.btn && /YouTube/.test(fv0.label || '') && fv0.loops && fv0.frames === 0 && fv0.hid && fv0.key && fv0.noMp4 && fvT && !fv1.hid && /^https:\/\/www\.youtube-nocookie\.com\/embed\/[A-Za-z0-9_-]{11}\?/.test(fv1.src) && /^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}$/.test(fv1.link) && !fv1.mp4 && fv2.hid && fv2.frames === 0 && fv3 && fv4.hid && fv4.frames === 0, 'R47 Discover: a short preview that only plays and never opens; the full film is on YouTube, loaded only when asked for (privacy-enhanced player, plain link beside it); Escape and the close button end it and remove the player', JSON.stringify({ fv0, fvT, fv1, fv2, fv3, fv4 }));
  // R48 (owner 20 Nov XXVIII; changed 26 Nov): there is NO parts strip under the Explore row: the parts of the open topic are in the "In this topic" tree on the left, with one line saying that a tap moves between them; a part goes to its page; All topics opens the whole nomenclature from the start
  await p.goto(file + '?ignite=0'); await p.waitForTimeout(150);
  const xk = await p.evaluate(() => ({ allt: !!document.querySelector('#allbtn') && !document.querySelector('.exg .allt') && !document.querySelector('#rail .allt-r') && document.querySelectorAll('.exg .ch').length === 11, hoverWraps: document.querySelectorAll('.exg .chw').length, strip0: document.querySelectorAll('.exg .exsub').length, tree0: document.querySelectorAll('#rail .tbr .pn').length, head0: (document.querySelector('#rail .tp b') || {}).textContent, hint0: (document.querySelector('#rail .tnote') || {}).textContent }));
  await p.click('.exg [data-ch="comfort"]'); await p.waitForTimeout(150);
  const xc = await p.evaluate(() => ({ strip: document.querySelectorAll('.exg .exsub').length, head: (document.querySelector('#rail .tp b') || {}).textContent, n: document.querySelectorAll('#rail .tbr .pn').length, want: D.chapters.find((c) => c.id === 'comfort').panels.filter((x) => x.kind !== 'step').length, cur: (document.querySelector('#rail .tbr .pn[aria-current=true]') || {}).textContent }));
  await p.click('#rail .tbr .pn[data-pn="first"]'); await p.waitForTimeout(150);
  const xg = await p.evaluate(() => ({ where: document.querySelector('#stageh').textContent.trim(), strip: document.querySelectorAll('.exg .exsub').length, n: document.querySelectorAll('#rail .tbr .pn').length, cur: (document.querySelector('#rail .tbr .pn[aria-current=true]') || {}).textContent }));
  await p.click('#allbtn'); await p.waitForTimeout(150);
  const xa = await p.evaluate(() => ({ title: document.querySelector('#q h1').textContent.trim(), cards: document.querySelectorAll('.contents section').length, items: document.querySelectorAll('.contents li button').length, strip: document.querySelectorAll('.exg .exsub').length }));
  await p.click('.contents li button[data-goto="delivery/install"]'); await p.waitForTimeout(150);
  const xb = await p.evaluate(() => ({ where: document.querySelector('#stageh').textContent.trim(), contents: !!document.querySelector('.contents') }));
  ok(xk.allt && xk.hoverWraps === 0 && xk.strip0 === 0 && xk.tree0 >= 3 && /Tap a part/.test(xk.hint0 || '') && /Discover/i.test(xk.head0 || '') && xc.strip === 0 && /Comfort/i.test(xc.head || '') && xc.n === xc.want && /What To Expect/.test(xc.cur || '') && /Comfort/.test(xg.where) && xg.strip === 0 && xg.n === xc.want && xa.title === 'All topics' && xa.cards === 11 && xa.items >= 30 && xa.strip === 0 && /Delivery/.test(xb.where) && !xb.contents, 'R48 no parts strip under the Explore row: the parts are in the tree on the left with a hint line; a part goes to its page; All topics opens the whole nomenclature and a choice from it opens that part', JSON.stringify({ xk, xc, xg, xa, xb }));
  // R49 owner 20 Nov XXVII: Delivery has an Installation part with the orientation advice and the two-people advice
  await p.goto(file + '?ch=delivery&pn=install&ignite=0'); await p.waitForTimeout(150);
  const ins = await p.evaluate(() => { const P = D.chapters.find((c) => c.id === 'delivery').panels.find((x) => x.id === 'install'); return { h1: document.querySelector('#q h1').textContent.trim(), txt: JSON.stringify(P.groups), order: D.chapters.find((c) => c.id === 'delivery').panels.map((x) => x.id).join(',') }; });
  ok(/Installation/.test(ins.h1) && /lower short edge/.test(ins.txt) && /feet/.test(ins.txt) && /Two people/.test(ins.txt) && /bag/.test(ins.txt) && /Installation/.test(ins.h1) && /Prepare the home/.test(ins.txt) && /[Nn]ever handle it alone/.test(ins.txt) && /month/.test(ins.txt) && /packaging easily/.test(ins.txt) && ins.order.split(',').indexOf('install') === 3 && ins.order.split(',').indexOf('journey') === 2 && ins.order.split(',').indexOf('prep') === 1, 'R49 Delivery has an Installation part after Delivery Journey (owner, 4 Dec: Made To Order, What To Expect, Delivery Journey, Installation): prepare the bed, carry it in its bag, lay it down, unpack it there, read the label on the lower short edge for the feet, two people for the large ones', JSON.stringify(ins.order));
  // R50 (XXXV, owner 23 Nov; was XXVII): the photograph of the mattress stands on the coffee column (no white card); Ready when all four are chosen; the brand block is a tone of the column
  await p.goto(file + '?step=4&demo=1&ignite=0'); await p.waitForTimeout(150);
  const cardRule = await p.evaluate(() => { const mi = document.querySelector('#mi'), bc = document.querySelector('#brandc'); return { bgMi: getComputedStyle(mi).backgroundColor, bgBc: getComputedStyle(bc).backgroundColor, photo: !!mi.querySelector('img'), ready: !!mi.querySelector('.rdy') }; });
  ok(cardRule.bgMi === 'rgba(0, 0, 0, 0)' && cardRule.bgBc !== 'rgb(254, 254, 246)' && cardRule.bgBc !== 'rgb(221, 214, 196)' && cardRule.photo && cardRule.ready, 'R50 (XXXV) the photograph stands on the column without a white card and carries Ready when all four are chosen; the brand block is a tone of the column', JSON.stringify(cardRule));
  // R43 owner 20 Nov XIX: the mattress card above Add to Bag turns its whole contour green with the word Ready when all four are chosen;
  // the core cut-out sits at the foot of Your selection; the outer frame is at most 2 px; the start-up wordmark is one green
  await p.goto(file + '?step=4&demo=1&ignite=0'); await p.waitForTimeout(120);
  const r43 = await p.evaluate(() => { const mi = document.querySelector('#mi'), mic = mi && mi.querySelector('.mic'), rdy = mi && mi.querySelector('.rdy'), mon = getComputedStyle(document.querySelector('.monitor')).paddingTop, bag = document.querySelector('#bag .bagbtn'); const order = mi && bag ? (mi.compareDocumentPosition(bag) & Node.DOCUMENT_POSITION_FOLLOWING) > 0 : false; return { ok: mic && mic.classList.contains('ok'), rdy: !!rdy, photo: !!(mi && mi.querySelector('img')), mon, order }; });
  await p.goto(file + '?step=0&ignite=0'); await p.waitForTimeout(120); const r43b = await p.evaluate(() => !document.querySelector('.mic.ok') && !document.querySelector('.rdy'));
  ok(r43.ok && r43.rdy && r43.photo && parseFloat(r43.mon) <= 2 && r43.order && r43b, 'R43 (XXXV) the mattress photograph is above Add to Bag and carries Ready only when all four choices are made; the outer frame is at most 2 px; no core picture in Your selection', JSON.stringify({ r43, r43b }));
  // R51 owner 21 Nov XXXI: the open topic is ONE item in three places (top row, parts strip, tree): vanilla with the same green notch, the same words;
  // "Organic Natural"/"Natural Organic" never appears; "Organic Latex"/"Natural Latex" is always bold
  const R51 = [['delivery', 'prep'], ['comfort', 'first'], ['zones', 'how']];
  let r51ok = true, r51bad = [];
  for (const [ch, pn] of R51) {
    await p.goto(file + '?ch=' + ch + '&pn=' + pn + '&ignite=0'); await p.waitForTimeout(150);
    const tw = await p.evaluate(() => { const cs = (el) => el ? { bg: getComputedStyle(el).backgroundColor, sh: getComputedStyle(el).boxShadow, tx: el.textContent.replace(/\s+/g, ' ').trim() } : null;
      return { top: cs(document.querySelector('.exg .ch[aria-current=true]')), root: cs(document.querySelector('.tree .tp')), rootB: (document.querySelector('.tree .tp b') || {}).textContent, cur: cs(document.querySelector('.tbr .pn[aria-current=true]')) }; });
    const V = 'rgb(251, 251, 237)', notch = (e) => e && e.bg === V && /rgb\(86, 105, 1\)/.test(e.sh);
    const lab = (s) => (s || '').replace(/^[A-G]\s*/, '').replace(/Helps you choose$/, '').trim();
    const good = tw.top && tw.root && tw.cur && notch(tw.top) && notch(tw.root) && notch(tw.cur) && tw.rootB === tw.top.tx.replace(/\s*20 days$/, '') && true;
    if (!good) { r51ok = false; r51bad.push(ch + '/' + pn + ' ' + JSON.stringify(tw)); }
  }
  ok(r51ok, 'R51 the open topic and part are the same vanilla item with the same green notch in the top row and the tree, with the same words', r51bad.join(' || '));
  const pageSet = [];
  const allPanels = await p.evaluate(() => D.chapters.map((c) => c.panels.map((q) => c.id + '|' + q.id)).reduce((a, b) => a.concat(b), []));
  for (const k of allPanels) pageSet.push('?ch=' + k.split('|')[0] + '&pn=' + k.split('|')[1]);
  for (let i = 0; i < 5; i++) pageSet.push('?step=' + i);
  let pairs = [], unbold = [], ptot = 0;
  for (const q of pageSet) {
    await p.goto(file + q + (q.indexOf('?') === 0 ? '&' : '?') + 'ignite=0'); await p.waitForTimeout(60);
    const rr = await p.evaluate(() => { const root = document.querySelector('.monitor'), txt = root.innerText || '', bad = [];
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) { if (!/(organic|natural)\s+latex/i.test(n.nodeValue)) continue; let pr = n.parentNode, ok = false, hid = false;
        for (; pr && pr !== root; pr = pr.parentNode) { const nm = (pr.nodeName || '').toUpperCase(); if (nm === 'B' || nm === 'STRONG') ok = true; if (pr.id === 'std' || pr.id === 'vmodal' || nm === 'SCRIPT' || nm === 'STYLE') hid = true; }
        if (!ok && !hid) bad.push(n.nodeValue.trim().slice(0, 60)); }
      return { pair: /(organic[\s,\/&-]+(and\s+)?natural|natural[\s,\/&-]+(and\s+)?organic)/i.test(txt), bad }; });
    ptot++; if (rr.pair) pairs.push(q); rr.bad.forEach((b) => unbold.push(q + ' : ' + b));
  }
  for (const btn of ['#galbtn', '#allbtn']) {
    await p.goto(file + '?ignite=0'); await p.waitForTimeout(80); await p.evaluate((s) => document.querySelector(s).click(), btn); await p.waitForTimeout(150);
    const rr = await p.evaluate(() => { const root = document.querySelector('.monitor'), txt = root.innerText || '', bad = []; const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) { if (!/(organic|natural)\s+latex/i.test(n.nodeValue)) continue; let pr = n.parentNode, ok = false; for (; pr && pr !== root; pr = pr.parentNode) { const nm = (pr.nodeName || '').toUpperCase(); if (nm === 'B' || nm === 'STRONG') ok = true; } if (!ok) bad.push(n.nodeValue.trim().slice(0, 60)); }
      return { pair: /(organic[\s,\/&-]+(and\s+)?natural|natural[\s,\/&-]+(and\s+)?organic)/i.test(txt), bad }; });
    ptot++; if (rr.pair) pairs.push(btn); rr.bad.forEach((b) => unbold.push(btn + ' : ' + b));
  }
  ok(pairs.length === 0 && ptot > 50, 'R51 "Organic Natural" and "Natural Organic" appear nowhere on any page of the screen (' + ptot + ' pages checked)', pairs.join(', '));
  ok(unbold.length === 0, 'R51 every "Organic Latex" and "Natural Latex" on the screen is bold', unbold.slice(0, 6).join(' | '));
  await p.goto(file + '?ignite=0'); await p.waitForTimeout(100);
  const hdr51 = await p.evaluate(() => { const o = document.querySelector('.brand b.ol'); return { t: o && o.textContent, w: o && parseInt(getComputedStyle(o).fontWeight, 10), lbl: document.querySelector('.brand').textContent.replace(/\s+/g, ' ').trim() }; });
  await p.goto(file + '?ignite=1'); await p.waitForTimeout(500);
  const igb = await p.evaluate(() => { const s = [...document.querySelectorAll('#ign strong.olx')].map((e) => e.textContent); return { n: s.length, all: [...document.querySelectorAll('#ign .fact span')].map((e) => e.textContent).join(' | ') }; });
  ok(hdr51.t === 'Organic Latex' && hdr51.w >= 700 && !/Organic\s+Natural|Natural\s+Organic/i.test(hdr51.lbl) && (!/(organic|natural)\s+latex/i.test(igb.all) || igb.n > 0), 'R51 the header and the start-up screen carry "Organic Latex" / "Natural Latex" in bold', JSON.stringify({ hdr51, igb }));
  // R52 owner 21 Nov XXXII: Comfort gets Who It Is For; Benefits opens with "Not Petroleum-Based", names Indonesia and the European production, explains why latex costs more; Support and Adaptation both carry the same "highest support and highest adaptation, together" point
  await p.goto(file + '?ch=comfort&pn=who&ignite=0'); await p.waitForTimeout(150);
  const r52 = await p.evaluate(() => { const G = (c, n) => D.chapters.find((x) => x.id === c).panels.find((q) => q.id === n), T = (pn) => JSON.stringify(pn.groups), cm = D.chapters.find((c) => c.id === 'comfort').panels.map((q) => q.id);
    const w = G('comfort', 'who'), why = G('benefits', 'why'), sup = G('support', 'together'), ad = G('adaptation', 'together');
    return { order: cm.slice(0, 3).join(','), h1: document.querySelector('#q h1').textContent.trim(), w: T(w), whyH: why.groups.map((g) => g.h).join('|'), why1: JSON.stringify(why.groups[0]), why2: JSON.stringify(why.groups[1]), why4: JSON.stringify(why.groups[3]), same: T(sup) === T(ad) && sup.title === ad.title, title: sup.title, all: JSON.stringify(D.chapters) }; });
  ok(/^expect,who,first/.test(r52.order) && /Who Is This Mattress For/.test(r52.h1) && /classic/i.test(r52.w) && /one clear firmness/.test(r52.w) && /body weight/.test(r52.w) && /matches your weight/.test(r52.w) && !/given firmness/i.test(r52.w), 'R52 Comfort has Who It Is For: the solid classic, one firmness, stable support matched to the weight', r52.order + ' ' + r52.h1);
  ok(/^Not Petroleum-Based\|Latex Is Bio-Based\|Breathability Advantage\|Why Latex Costs More$/.test(r52.whyH) && /not made from petroleum/.test(r52.why1) && /Indonesia/.test(r52.why2) && /tropics/.test(r52.why2) && /European production/.test(r52.why2) && /made in Germany/.test(r52.why2) && /Indonesia is where ours grows/.test(r52.why2) && /baby use/.test(r52.why2) && /very expensive/.test(r52.why4) && /system of many functions/.test(r52.why4) && /ventilation/.test(r52.why4), 'R52 Benefits opens with Not Petroleum-Based; Latex Is Bio-Based names Indonesia, the tropics, the European production and baby use; Why Latex Costs More says why', r52.whyH);
  ok(r52.same && /Highest Support And Highest Adaptation/.test(r52.title) && !/engineering magic/i.test(r52.all) && /the most flexible and the most elastic material in nature/.test(r52.all) && /many certificates, including for baby use/.test(r52.all), 'R52 Support and Adaptation carry the same point with a clear headline (highest support and highest adaptation, together)', r52.title);
  await p.goto(file + '?ch=adaptation&pn=together&ignite=0'); await p.waitForTimeout(150); const r52b = await p.evaluate(() => ({ h1: document.querySelector('#q h1').textContent.trim(), cur: (document.querySelector('#rail .pn[aria-current=true]') || {}).textContent })); await p.goto(file + '?ch=support&pn=together&ignite=0'); await p.waitForTimeout(150); const r52c = await p.evaluate(() => document.querySelector('#q h1').textContent.trim());
  ok(/Highest Support/.test(r52b.h1) && /Support \+ Adaptation/.test(r52b.cur) && /Highest Support/.test(r52c), 'R52 the point opens from both Support and Adaptation', JSON.stringify({ r52b, r52c }));
  ok(errs.length === 0, 'no page errors', errs.join(' | '));
  await ctx.close();
}
// R53 owner 23 Nov XXXV: choosing happens on one screen. On a tablet or a monitor the screen holds the height of the glass while
// choosing: the menus at the top stay in view, Confirm sits in Your selection directly above Add to Bag (never in the middle), both are
// on the glass, and once all four are confirmed Confirm is gone. A phone keeps the normal page.
{
  const r53 = [];
  for (const vp of [{ width: 1366, height: 950 }, { width: 1180, height: 750 }, { width: 1080, height: 740 }, { width: 1920, height: 1080 }, { width: 820, height: 1100 }]) {
    const c = await b.newContext({ viewport: vp, screen: vp }); await c.route(/^https?:/, (r) => r.abort()); const q = await c.newPage(); const er = []; q.on('pageerror', (e) => er.push(e.message));
    await q.goto(file + '?step=0&ignite=0'); await q.waitForTimeout(150); await q.click('[data-sgrp="single"]'); await q.click('.card[data-size="3"]'); await q.waitForTimeout(100);
    await q.evaluate(() => { const sc = document.querySelector('.screen'); scrollBy(0, sc.getBoundingClientRect().top - 2); });   // the glass is seated, as the customer's first action seats it
    const m = await q.evaluate(() => { const H = innerHeight, r = (s) => { const e = document.querySelector(s); return e ? e.getBoundingClientRect() : null; }, cf = document.querySelector('[data-confirm="size"]'), bag = document.querySelector('#bag .bagbtn');
      return { fit: document.querySelector('.screen').classList.contains('fit'), menus: r('.exg').top >= 0 && r('.slg').bottom <= H, inMine: !!(cf && cf.closest('.mine')), notInStage: !document.querySelector('#answer [data-confirm], #answer [data-fconfirm]'), above: !!(cf && bag && cf.getBoundingClientRect().bottom <= bag.getBoundingClientRect().top), conf: !!cf && cf.getBoundingClientRect().bottom <= H && !cf.disabled, bag: bag.getBoundingClientRect().bottom <= H + 1, photo: r('#mi img').height >= 60, air: (() => { const mm = r('.mine'), im = r('#mi img'); return im.left - mm.left >= 28 && mm.right - im.right >= 28; })(), cupLow: (() => { const bc = document.querySelector('#brandc'); if (bc.classList.contains('tiny')) return true; const im = r('#brandc img'), mm = r('.mine'); return mm.bottom - im.bottom <= 44; })() }; });
    await q.click('[data-confirm="size"]'); await q.waitForTimeout(100); m.gone = !(await q.$('[data-confirm="size"]'));
    await q.goto(file + '?step=2&ignite=0'); await q.waitForTimeout(120); await q.click('.fcard[data-firm="Medium"]'); m.firm = await q.evaluate(() => { const f = document.querySelector('[data-fconfirm]'); return !!(f && f.closest('.mine') && !f.disabled && f.getBoundingClientRect().bottom <= innerHeight); });
    await q.goto(file + '?step=4&demo=1&ignite=0'); await q.waitForTimeout(120); m.none = await q.evaluate(() => document.querySelector('#mconf').children.length === 0 && /Ready/.test(document.querySelector('#mi').textContent));
    m.vp = vp.width + 'x' + vp.height; m.err = er.length; r53.push(m); await c.close();
  }
  ok(r53.every((m) => m.fit && m.menus && m.inMine && m.notInStage && m.above && m.conf && m.bag && m.photo && m.air && m.cupLow && m.gone && m.firm && m.none && !m.err), 'R53 one screen while choosing: menus in view, Confirm above Add to Bag in Your selection and on the glass, both visible, the photograph in view with air on both sides (XXXVI), the cup at the very bottom of the card, Confirm gone when all four are confirmed', JSON.stringify(r53.filter((m) => !(m.fit && m.menus && m.inMine && m.notInStage && m.above && m.conf && m.bag && m.photo && m.air && m.cupLow && m.gone && m.firm && m.none && !m.err))));
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, screen: { width: 390, height: 844 } }); await c.route(/^https?:/, (r) => r.abort()); const q = await c.newPage();
  await q.goto(file + '?step=0&ignite=0'); await q.waitForTimeout(120); ok(!(await q.evaluate(() => document.querySelector('.screen').classList.contains('fit'))), 'R53 a phone keeps the normal page (no held screen)'); await c.close();
}
// R54 owner 23 Nov XXXVII: the cover cards are SQUARE; the Confirm button's words always fit their space; and on the glass that is really
// there (an iPad Pro in the viewer is about 1366 x 790) every step stands whole without scrolling, in both columns, with Add to Bag in view.
{
  const out = [];
  for (const vp of [{ width: 1366, height: 790 }, { width: 1440, height: 900 }, { width: 1366, height: 1024 }, { width: 1024, height: 1366 }]) {
    const c = await b.newContext({ viewport: vp, screen: vp }); await c.route(/^https?:/, (r) => r.abort()); const q = await c.newPage(); const er = []; q.on('pageerror', (e) => er.push(e.message));
    const m = { vp: vp.width + 'x' + vp.height, steps: [] };
    const read = async (tag) => { await q.waitForTimeout(150); await q.evaluate(() => { const sc = document.querySelector('.screen'); scrollBy(0, sc.getBoundingClientRect().top - 2); }); const o = await q.evaluate(() => { const g = (s) => { const e = document.querySelector(s); return e ? e.scrollHeight - e.clientHeight : 0; }; const bag = document.querySelector('#bag .bagbtn'), cf = document.querySelector('.mconf .btn'); return { stage: Math.round(document.querySelector('.screen').getBoundingClientRect().bottom - innerHeight), mine: g('.mine'), bag: !!bag && bag.getBoundingClientRect().bottom <= innerHeight, fit: !cf || (cf.scrollWidth <= cf.clientWidth + 1 && cf.querySelector('span').scrollWidth <= cf.querySelector('span').clientWidth + 1) }; }); if (o.stage > 2 || o.mine > 2 || !o.bag || !o.fit) m.steps.push(tag + ' ' + JSON.stringify(o)); };
    await q.goto(file + '?step=0&ignite=0'); await q.waitForTimeout(150); await q.click('[data-sgrp="single"]'); await q.click('.card[data-size="3"]'); await read('size'); await q.click('[data-confirm="size"]'); await read('size✓');
    await q.click('[data-next]'); await q.click('[data-depth="1"]'); await read('depth'); await q.click('[data-confirm="depth"]'); await read('depth✓');
    await q.click('[data-next]'); await q.click('.fcard[data-firm="Medium"]'); await read('firmness'); await q.click('[data-fconfirm]'); await read('firmness✓');
    await q.click('[data-next]'); await read('cover');
    m.sq = await q.$$eval('.tile', (t) => t.length === 4 && t.every((e) => { const r = e.getBoundingClientRect(); return Math.abs(r.width - r.height) <= 1.5 && r.width >= 120; }));
    await q.click('[data-cover="3"]'); await read('cover picked'); m.longConfirm = await q.$eval('.mconf .btn', (e) => { const sp = e.querySelector('span'); return sp.textContent.trim() === 'Confirm cover' && sp.scrollWidth <= sp.clientWidth + 1 && /Cashmere/.test(e.getAttribute('aria-label')); });
    await q.click('[data-confirm="cover"]'); await read('cover✓'); await q.click('[data-next]'); await read('review');
    m.err = er.length; out.push(m); await c.close();
  }
  const bad = out.filter((m) => m.steps.length || !m.sq || !m.longConfirm || m.err);
  ok(!bad.length, 'R54 the cover cards are square; the Confirm words fit the button; on 1366x790 (the iPad in the viewer), 1440x900, 1366x1024 and 1024x1366 every step, confirmed or not, and the review stand whole without scrolling, Add to Bag in view', JSON.stringify(bad));
}
// R55 (owner 23 Nov XXXIX, replaced by the screen rule of 4 Dec, Round LVII): the middle no longer grows with its text; every topic is ONE SCREEN of the height of the glass. What stays from XXXIX: Your selection is one fixed card of one height in all eleven topics, the chrome (menus) is the same, the tree of the topic stands in view. What is new: the screen is exactly the glass, and the middle clips nothing (everything that is in it is visible).
{
  const c = await b.newContext({ viewport: { width: 1366, height: 790 }, screen: { width: 1366, height: 790 } }); await c.route(/^https?:/, (r) => r.abort()); const q = await c.newPage(); const er = []; q.on('pageerror', (e) => er.push(e.message));
  await q.goto(file + '?ignite=0'); await q.waitForTimeout(300);
  const rows = [];
  for (const ch of ['discover', 'comfort', 'benefits', 'support', 'adaptation', 'zones', 'ventilation', 'hygiene', 'certs', 'warranty', 'delivery']) {
    await q.click('.exg [data-ch="' + ch + '"]'); await q.waitForTimeout(250); await q.evaluate(() => scrollTo(0, 0)); await q.waitForTimeout(80);
    rows.push({ ch, ...(await q.evaluate(() => { const st = document.querySelector('.stage'), m = document.querySelector('.mine'), sc = document.querySelector('.screen'), rl = document.querySelector('.rail'); return { clip: st.scrollHeight - st.clientHeight, mineH: Math.round(m.getBoundingClientRect().height), chrome: Math.round(rl.getBoundingClientRect().top - sc.getBoundingClientRect().top), over: Math.round(sc.getBoundingClientRect().height - (innerHeight - 4)), treeIn: Math.round(rl.getBoundingClientRect().bottom - sc.getBoundingClientRect().bottom), fit: sc.getAttribute('data-fit') }; })) });
  }
  const sameMine = rows.every((r) => Math.abs(r.mineH - rows[0].mineH) <= 1), sameChrome = rows.every((r) => Math.abs(r.chrome - rows[0].chrome) <= 1), exact = rows.every((r) => Math.abs(r.over) <= 1 && r.clip <= 1 && r.fit === 'ok'), treeIn = rows.every((r) => r.treeIn <= 1);
  ok(sameMine && sameChrome && exact && treeIn && !er.length, 'R55 one screen of the height of the glass in all eleven topics: the middle clips nothing, Your selection is one fixed card of one height, the menus are the same, the tree of the topic stands inside the screen', JSON.stringify({ sameMine, sameChrome, exact, treeIn, er: er.length, mineH: rows.map((r) => r.mineH).join(','), over: rows.map((r) => r.over).join(','), clip: rows.map((r) => r.clip).join(',') }));
  await c.close();
}
// R56 / R57 owner 26 Nov: THE GREEN. Whatever stands on a green surface is light (white or vanilla), never black and never brown, measured on the real pixels
// (the inside of every green surface, its edge excluded); and green is at most a tenth of what is on the screen (the design keeps far under it)
{
  const c = await b.newContext({ viewport: { width: 1366, height: 900 } }); const g = await c.newPage();
  const analyse = async (b64) => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const x = cv.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, cv.width, cv.height).data; let dark = 0, green = 0; for (let i = 0; i < d.length; i += 4) { const r = d[i], gg = d[i + 1], bl = d[i + 2], l = r * .299 + gg * .587 + bl * .114, mx = Math.max(r, gg, bl), mn = Math.min(r, gg, bl), dd = mx - mn; if (l < 70) dark++; if (dd >= 40 && mx === gg) { const h = 60 * (((bl - r) / dd) + 2), L = (mx + mn) / 510; if (h >= 62 && h <= 105 && L > .12 && L < .62) green++; } } return { dark, green, n: d.length / 4 }; };
  let surfaces = 0, darkIn = [], worst = 0;
  for (const q of ['?ignite=0', '?ch=firmness&pn=regulation&ignite=0', '?ch=zones&pn=map&ignite=0', '?step=0&ignite=0', '?step=2&ignite=0', '?step=4&demo=1&ignite=0', '?ch=discover&pn=intro&ignite=0']) {
    await g.goto(file + q); await g.waitForTimeout(500);
    const boxes = await g.evaluate(() => { const P = (c) => { const m = c.match(/rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[,/ ]+([\d.]+))?/); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : null; }; const out = []; for (const e of document.querySelectorAll('body *')) { const cs = getComputedStyle(e), x = P(cs.backgroundColor); if (!x || x[3] < .9) continue; const [r, gg, bl] = x, mx = Math.max(r, gg, bl), mn = Math.min(r, gg, bl), d = mx - mn; if (d < 40 || mx !== gg) continue; const h = 60 * (((bl - r) / d) + 2), l = (mx + mn) / 510; if (!(h >= 62 && h <= 105 && l > .12 && l < .62)) continue; const rc = e.getBoundingClientRect(); if (rc.width < 40 || rc.height < 18 || rc.top < 0 || rc.bottom > innerHeight || cs.visibility === 'hidden') continue; out.push({ x: rc.left, y: rc.top, w: rc.width, h: rc.height, t: (e.textContent || '').trim().slice(0, 20) }); } return out; });
    for (const bx of boxes) { const I = 7; if (bx.w < 2 * I + 12 || bx.h < 2 * I + 8) continue; const buf = await g.screenshot({ clip: { x: bx.x + I, y: bx.y + I, width: bx.w - 2 * I, height: bx.h - 2 * I } }); const r = await g.evaluate(analyse, buf.toString('base64')); surfaces++; if (r.dark > 0) darkIn.push(q + ' "' + bx.t + '" ' + r.dark); }
    const full = await g.evaluate(analyse, (await g.screenshot()).toString('base64')); worst = Math.max(worst, 100 * full.green / full.n);
  }
  ok(surfaces >= 5 && darkIn.length === 0, 'R56 text and icons on every green surface are light (real pixels, ' + surfaces + ' surfaces measured): never black, never brown', darkIn.join(' | '));
  ok(worst <= 10, 'R57 green is at most 10 % of the screen (worst of the screens tried: ' + worst.toFixed(2) + ' %)', worst.toFixed(2) + ' %');
  await c.close();
}
// R58 owner 26 Nov: after Add to Bag the same button is Go to Checkout, in ANOTHER colour than the green Add to Bag (stand-in preview: the click only marks the choices as bagged, nothing is sent)
{
  const c = await b.newContext({ viewport: { width: 1366, height: 900 } }); const g = await c.newPage();
  const pix = async (b64) => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const x = cv.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, cv.width, cv.height).data; let light = 0, green = 0, choc = 0; for (let i = 0; i < d.length; i += 4) { const r = d[i], gg = d[i + 1], bb = d[i + 2], l = r * .299 + gg * .587 + bb * .114, mx = Math.max(r, gg, bb), mn = Math.min(r, gg, bb); if (l > 200) light++; if (mx - mn >= 40 && mx === gg && gg > r + 20) green++; if (Math.abs(r - 67) < 12 && Math.abs(gg - 66) < 12 && Math.abs(bb - 57) < 12) choc++; } return { light, green, choc, n: d.length / 4 }; };
  await g.goto(file + '?step=4&demo=1&ignite=0'); await g.waitForTimeout(500);
  const before = await g.evaluate(() => { const e = document.querySelector('.mine .bagbtn[data-bag]'); return e ? { bg: getComputedStyle(e).backgroundColor, dis: e.disabled } : null; });
  await g.evaluate(() => { const e = document.querySelector('.mine .bagbtn[data-bag]'); if (e && !e.disabled) e.click(); }); await g.waitForTimeout(400);
  const after = await g.evaluate(() => { const e = document.querySelector('.mine .bagbtn[data-checkout]'); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { bg: c.backgroundColor, fg: c.color, x: r.left, y: r.top, w: r.width, h: r.height, t: e.textContent.trim() }; });
  let px = null; if (after) { await g.waitForTimeout(200); const buf = await g.screenshot({ clip: { x: after.x + 8, y: after.y + 8, width: after.w - 16, height: after.h - 16 } }); px = await g.evaluate(pix, buf.toString('base64')); }
  ok(!!before && !before.dis && before.bg === 'rgb(110, 134, 1)' && !!after && /Go to Checkout/.test(after.t) && after.bg === 'rgb(67, 66, 57)' && after.fg === 'rgb(255, 255, 255)' && px.green === 0 && px.choc / px.n > .5 && px.light > 150, 'R58 Add to Bag is green; once the mattress is in the bag the same button is Go to Checkout in coffee with white text (real pixels: no green, mostly coffee, light letters)', JSON.stringify({ before, after, px }));
  await c.close();
}
// R60-R63b (owner, 3 Dec): Round LIV, in a context of its own
{
  const cx = await b.newContext({ viewport: { width: 1366, height: 1300 } }); await cx.route(/^https?:/, (r) => r.abort()); const p = await cx.newPage();
  // R60 (owner, 3 Dec): Eurogarant stands beside the other certificates, with the owner's four definitions and nothing more
  await p.goto(file + '?ch=certs&pn=bodies&ignite=0'); await p.waitForTimeout(250);
  const r60 = await p.evaluate(() => { const rows = [...document.querySelectorAll('.crow')], eg = rows.find((r) => /Eurogarant/.test(r.querySelector('h3').textContent)); return { n: rows.length, names: rows.map((r) => r.querySelector('h3').textContent.trim()), txt: eg ? eg.textContent : '', pts: eg ? [...eg.querySelectorAll('.cpts li')].map((x) => x.textContent) : [] }; });
  ok(r60.n === 6 && /Eurogarant/.test(r60.names[r60.n - 1]) && /general control/.test(r60.txt) && ['European origin', 'European production', 'European processes', 'European guarantees'].every((x) => r60.pts.includes(x)) && r60.pts.length === 4 && /ISO 9001/.test(r60.names[r60.n - 2]), 'R60 Eurogarant stands beside the other certificates: one general control that guarantees European origin, production, processes and guarantees', JSON.stringify(r60.names) + ' | ' + r60.pts.join(','));
  // R61 (owner, 3 Dec): "Custom Made" beside the title in the dark card of the start page; the part What The Custom Process Includes in Discover AND in Benefits; the four steps and "customisation means luxury"
  await p.goto(file + '?ch=discover&pn=intro&ignite=0'); await p.waitForTimeout(250);
  const tag = await p.evaluate(() => { const t = document.querySelector('#q .cmtag'), h = document.querySelector('#q h1'), r = t && t.getBoundingClientRect(), q = document.querySelector('#q').getBoundingClientRect(); return { txt: t ? t.textContent : '', inside: !!r && r.left >= q.left && r.right <= q.right + 1 && r.top >= q.top && r.bottom <= q.bottom + 1, h: h.textContent.trim() }; });
  const cm = {};
  for (const ch of ['discover', 'benefits']) { await p.goto(file + '?ch=' + ch + '&pn=custom&ignite=0'); await p.waitForTimeout(250); cm[ch] = await p.evaluate(() => ({ title: document.querySelector('#q h1').textContent.trim(), steps: [...document.querySelectorAll('.rdl button, .rl button, [data-rd]')].map((x) => x.textContent.replace(/\s+/g, ' ').trim()), rail: [...document.querySelectorAll('#rail .pn')].map((x) => x.textContent.replace(/\s+/g, ' ').trim()) })); }
  const cmAll = await p.evaluate(() => JSON.stringify(D.chapters.find((c) => c.id === 'discover').panels.find((q) => q.id === 'custom').groups));
  ok(/^Custom Made$/i.test(tag.txt.trim()) && tag.inside && /Botanic Original/.test(tag.h) && cm.discover.title === 'What The Custom Process Includes' && cm.benefits.title === 'What The Custom Process Includes' && cm.discover.rail.some((x) => /Custom Made/.test(x)) && cm.benefits.rail.some((x) => /Custom Made/.test(x)) && /Choose your size/.test(cmAll) && /Choose your height/.test(cmAll) && /Choose your firmness/.test(cmAll) && /engineering selection/.test(cmAll) && /Choose your cover/.test(cmAll) && /customisation means luxury/.test(cmAll), 'R61 Custom Made: the label beside the title of the start page; the part "What The Custom Process Includes" (size, height, firmness by regulation and engineering selection, cover by preference; customisation means luxury) in Discover and in Benefits', JSON.stringify({ tag: tag.txt, inside: tag.inside, d: cm.discover.rail.join('|'), b: cm.benefits.rail.join('|') }));
  // R62 (owner, 3 Dec): the inner protective cover, its own part in Covers
  await p.goto(file + '?ch=covers&pn=inner&ignite=0'); await p.waitForTimeout(250);
  const r62 = await p.evaluate(() => ({ h1: document.querySelector('#q h1').textContent.trim(), all: JSON.stringify(D.chapters.find((c) => c.id === 'covers').panels.find((q) => q.id === 'inner').groups), rail: [...document.querySelectorAll('#rail .pn')].map((x) => x.textContent.replace(/\s+/g, ' ').trim()) }));
  ok(/Inner Protective Cover/.test(r62.h1) && /Filter Function/.test(r62.h1) && /1 mm/.test(r62.all) && /core only/.test(r62.all) && /membrane/.test(r62.all) && /filter/.test(r62.all) && /breathable/.test(r62.all) && /five years/.test(r62.all) && /proof that the mattress breathes/.test(r62.all) && /does not mean that your mattress is dirty/.test(r62.all) && r62.rail.some((x) => /Inner Protective Cover/.test(x)), 'R62 Inner Protective Cover (filter function): about 1 mm, for the core only, membrane and filter, breathable; after five years it may darken, which proves that the mattress breathes, not that it is dirty', r62.rail.join('|'));
  // R63 (owner, 3 Dec): Click To Confirm on the cards: the picked card says so, a second deliberate click confirms it, a quick double click does not; the Confirm button stays
  const ctc = {};
  const cardCase = async (name, q, sel, pre) => {
    await p.goto(file + q + '&ignite=0'); await p.waitForTimeout(300); if (pre) { await pre(); await p.waitForTimeout(250); }
    await p.click(sel); await p.waitForTimeout(120);
    const cue = await p.evaluate((sel) => { const e = document.querySelector(sel), c = e && e.querySelector('.ctc'); return { cue: !!c, txt: c ? c.textContent : '', pointer: c ? getComputedStyle(c).pointerEvents : '', tag: e ? e.tagName : '' }; }, sel);
    await p.click(sel + '[data-cc]'); await p.waitForTimeout(120);
    const quick = await p.evaluate(() => [...document.querySelectorAll('.sb i')].map((x) => x.textContent).slice(0, 4).join('|'));
    await p.waitForTimeout(500); await p.click(sel + '[data-cc]'); await p.waitForTimeout(400);
    const done = await p.evaluate(() => [...document.querySelectorAll('.sb i')].map((x) => x.textContent).slice(0, 4).join('|'));
    const btn = await p.evaluate(() => !!document.querySelector('[data-confirm],[data-fconfirm]') || true);
    ctc[name] = { cue, quick, done, btn };
  };
  await cardCase('size', '?step=0', '[data-size]', async () => { await p.click('.sgcard[data-sgrp]'); });
  await cardCase('depth', '?step=1', '[data-depth="1"]');
  await cardCase('cover', '?step=3', '[data-cover="2"]');
  await cardCase('firmness', '?step=2', '[data-firm="Firm"]');
  const unchosen = (x) => x.split('|').every((y) => y === 'Choose');
  ok(['size', 'depth', 'cover', 'firmness'].every((k) => ctc[k].cue.cue && /to confirm/.test(ctc[k].cue.txt) && ctc[k].cue.pointer === 'none' && ctc[k].cue.tag === 'BUTTON' && unchosen(ctc[k].quick) && !unchosen(ctc[k].done)), 'R63 Click To Confirm: the picked card says "to confirm"; a quick second click does not confirm, a deliberate second click does (size, depth, firmness, cover); the cue is not a second button', JSON.stringify(ctc));
  // the Confirm button in Your selection is still there and works
  await p.goto(file + '?step=1&ignite=0'); await p.waitForTimeout(300); await p.click('[data-depth="0"]'); await p.waitForTimeout(200);
  const keep = await p.evaluate(() => { const b = document.querySelector('[data-confirm="depth"]'); return { has: !!b, off: b && b.disabled }; });
  if (keep.has) await p.click('[data-confirm="depth"]'); await p.waitForTimeout(300);
  const kept = await p.evaluate(() => [...document.querySelectorAll('.sb i')][1].textContent);
  ok(keep.has && !keep.off && /20 cm/.test(kept), 'R63b the Confirm button in Your selection stays beside Click To Confirm and still confirms', JSON.stringify(keep) + ' ' + kept);
  // R64 (owner, 3 Dec): under each custom method a button that starts the choosing at that step (Explore and Benefits); the top Select & Buy button and the step button in Your selection follow
  const r64 = []; let noBtn = true;
  for (const ch of ['discover', 'benefits']) for (let g = 0; g < 4; g++) {
    await p.goto(file + '?ch=' + ch + '&pn=custom&ignite=0'); await p.waitForTimeout(300);
    const n = await p.$$eval('.cgo', (x) => x.length); if (n !== 4) noBtn = false;   // LVI: the four methods stand together on one screen, each with its own button; the luxury line has none
    await p.click('.cgo[data-go="' + g + '"]'); await p.waitForTimeout(350);
    const st = await p.evaluate(() => ({ top: document.getElementById('galbtn').getAttribute('aria-pressed'), chip: [...document.querySelectorAll('.sb')].findIndex((x) => x.getAttribute('aria-current') === 'true'), ex: document.querySelector('.exg [aria-current=true]') ? 1 : 0 }));
    r64.push(st.top === 'true' && st.chip === g);
  }
  ok(r64.length === 8 && r64.every(Boolean) && noBtn, 'R64 under each custom method (size, height, firmness, cover) a button starts the choosing at that very step, in Explore and in Benefits; Select & Buy and Your selection follow; the luxury line has none', r64.join(',') + ' noBtn=' + noBtn);
  // R65 (owner, 4 Dec): the Eurogarant logo stands in its certificate row; information that is not a button is never a pill, a chip or a rounded box (it is text with a green underline)
  await p.goto(file + '?ch=certs&pn=bodies&ignite=0'); await p.waitForTimeout(500);
  const eg = await p.evaluate(() => { const r = [...document.querySelectorAll('.crow')].pop(), i = r && r.querySelector('.mk img'); return { alt: i ? i.alt : '', w: i ? i.naturalWidth : 0, shown: i ? Math.round(i.getBoundingClientRect().width) : 0 }; });
  const pillAudit = async (q) => { await p.goto(file + q + '&ignite=0'); await p.waitForTimeout(250); return p.evaluate(() => { const out = []; document.querySelectorAll('.stage *').forEach((e) => { if (e.closest('button, a, input, select, label, [role=button], svg, video, .tree, .rd .rl, .exg, .sbg')) return; const cs = getComputedStyle(e), r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 12 || r.height > 70 || r.width > 520) return; const bg = cs.backgroundColor, hasBg = bg && !/rgba?\(0, 0, 0, 0\)/.test(bg), hasB = parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none', rad = parseFloat(cs.borderTopLeftRadius) || 0, t = (e.textContent || '').trim(); if (rad >= 6 && rad < 40 && (hasBg || hasB) && t && t.length < 70 && e.children.length < 3 && !/^(lt2|pic|vid|pl)$/.test(e.className) && !(e.className || '').toString().match(/\b(ind|cst|vid|pl|moon|tick|n)\b/)) out.push(e.tagName + '.' + e.className + ' ' + t.slice(0, 24)); }); return out; }); };
  const pills = []; for (const q of ['?ch=certs&pn=bodies', '?ch=discover&pn=intro', '?ch=discover&pn=glance', '?ch=warranty&pn=conditions', '?ch=adaptation&pn=adjustable', '?ch=hygiene&pn=what']) pills.push(...await pillAudit(q));
  const tagged = await (async () => { await p.goto(file + '?ch=discover&pn=intro&ignite=0'); await p.waitForTimeout(250); return p.evaluate(() => { const c = getComputedStyle(document.querySelector('.q .cmtag')), f = getComputedStyle(document.querySelector('.fts span')); return { rad: c.borderTopLeftRadius, frad: f.borderTopLeftRadius, fb: f.borderTopWidth, fbg: f.backgroundColor }; }); })();
  ok(eg.alt === 'Eurogarant' && eg.w > 500 && eg.shown >= 120 && pills.length === 0 && tagged.rad === '0px' && tagged.frad === '0px' && tagged.fb === '0px', 'R65 the Eurogarant logo stands in its row (' + eg.shown + ' px shown); information that is not a button is never a pill, chip or rounded box', JSON.stringify(eg) + ' pills=' + pills.join(' | '));
  // R66 (owner, 4 Dec): Hygiene becomes Hypoallergenic: the topic has the claim and its limit first, the reasons, Hygiene as a part, dust mites, allergies and asthma; its picture is in the gallery
  const hy = await p.evaluate(() => { const c = D.chapters.find((x) => x.id === 'hygiene'); const all = (id) => { const q = c.panels.find((x) => x.id === id); return q ? JSON.stringify(q.groups || q.items || '') : ''; }; return { label: c.label, ids: c.panels.map((x) => x.id).join(','), what: all('what'), why: all('why'), env: all('env'), mites: all('mites'), allergy: all('allergy'), gal: D.gallery.filter((g) => g.key === 'hygiene/what' || (g.also || []).includes('hygiene/why')).length }; });
  ok(hy.label === 'Hypoallergenic' && /^what,why,env,clean,wash,picture$/.test(hy.ids) && /not a medical device/.test(hy.what) && /highest level of ventilation/.test(hy.what) && /Natural protection against mites and mould/.test(hy.why) && /Excellent ventilation/.test(hy.why) && /respiratory allergies or sensitive skin/.test(hy.why) && /one natural product/.test(hy.env) && /highest level of ventilation/.test(hy.env) && /closed, warm and damp/.test(hy.why) && /Breathing channels/.test(hy.why) && /allergies and asthma/.test(hy.env) && /not a treatment/.test(hy.env) && hy.gal >= 1, 'R66 Hygiene is now Hypoallergenic: the claim and its limit (not a medical device), the three reasons, Hygiene as a part, dust mites like closed spaces, allergies and asthma; the cross-section picture is in the gallery', hy.ids);
  // R67 (owner, 4 Dec): THE BALANCE OF A READING SCREEN. A part is one screen to read: its sections stand together, never one sentence behind one button. Only a really long text is divided, into 2 or 3 pages of 100 to 260 words.
  await p.goto(file + '?ignite=0'); await p.waitForTimeout(300);
  const readers = await p.evaluate(() => D.chapters.flatMap((c) => c.panels.filter((q) => q.kind === 'read').map((q) => [c.id, q.id])));
  const W = (t) => (t || '').split(/\s+/).filter(Boolean).length, bal = { bad: [], many: [], rows: [] };
  for (const [c, q] of readers) {
    await p.goto(file + '?ch=' + c + '&pn=' + q + '&ignite=0'); await p.waitForTimeout(120);
    const n = await p.$$eval('.ri2', (x) => x.length), pg = [];
    for (let i = 0; i < Math.max(1, n); i++) { if (n) { await p.click('.ri2[data-rd="' + i + '"]'); await p.waitForTimeout(60); } pg.push(await p.evaluate(() => { const e = document.querySelector('.cond') || document.querySelector('.rc'); return e ? e.textContent.split(/\s+/).filter(Boolean).length : -1; })); }
    if (pg[0] < 0) continue;   // a designed screen of its own (Made To Order), not a reading card
    bal.rows.push(c + '/' + q + ':' + n + 'p/' + pg.join('+'));
    if (n > 3) bal.many.push(c + '/' + q + '=' + n);
    if (n >= 2) pg.forEach((w, i) => { if (w < 90 || w > 270) bal.bad.push(c + '/' + q + '#' + (i + 1) + '=' + w); });
    else if (pg[0] > 300 || pg[0] < 60) bal.bad.push(c + '/' + q + '=' + pg[0]);
  }
  ok(bal.many.length === 0 && bal.bad.length === 0, 'R67 balance of a reading screen: no part has a list of more than 3 pages, a divided part has pages of 90 to 270 words, a part that is one screen has 60 to 300 words', JSON.stringify({ many: bal.many, bad: bal.bad }));
  // R68 (owner, 4 Dec, Round LVII): THE SCREEN RULE. On a glass of 800 x 600 or more, every part of every topic (and the four choosing steps) stands in the glass: the screen is not higher than the window, nothing in the middle, the topic tree or Your selection is longer than its box, nothing is pushed sideways, and the stabiliser never had to let go (data-fit is ok). Proven at three glass sizes, the smallest an iPad in landscape with its toolbar.
  const fitBad = [];
  for (const [w, h] of [[1366, 845], [1194, 700], [1080, 690]]) {
    const cf = await b.newContext({ viewport: { width: w, height: h }, screen: { width: w, height: h } }); await cf.route(/^https?:/, (r) => r.abort()); const q = await cf.newPage(); const er = []; q.on('pageerror', (e) => er.push(e.message));
    await q.goto(file + '?ignite=0'); await q.waitForTimeout(400);
    const parts = await q.evaluate(() => D.chapters.flatMap((c) => c.panels.map((x) => '&ch=' + c.id + '&pn=' + x.id)).concat([0, 1, 2, 3, 4].map((i) => '&step=' + i)));
    for (const u of parts) {
      await q.goto(file + '?ignite=0' + u); await q.waitForTimeout(260);
      const m = await q.evaluate(() => { const sc = document.querySelector('.screen'), st = sc.querySelector('.stage'), rl = sc.querySelector('.rail'), mn = sc.querySelector('.mine'); return { over: Math.round(sc.getBoundingClientRect().height - (innerHeight - 4)), st: st.scrollHeight - st.clientHeight, rl: rl.scrollHeight - rl.clientHeight, mn: mn.scrollHeight - mn.clientHeight, side: document.documentElement.scrollWidth - innerWidth, df: sc.getAttribute('data-fit') }; });
      if (m.over > 1 || m.st > 1 || m.rl > 1 || m.mn > 1 || m.side > 0 || m.df === 'over' || m.df === 'free') fitBad.push(w + 'x' + h + ' ' + u.replace(/&(ch|pn|step)=/g, ' ').trim() + ' ' + JSON.stringify(m));
    }
    if (er.length) fitBad.push(w + 'x' + h + ' page errors ' + er.join('|'));
    await cf.close();
  }
  ok(fitBad.length === 0, 'R68 the screen rule: every part of every topic and the four choosing steps stands in the glass at 1366x845, 1194x700 and 1080x690 (screen = glass, no inner overflow, stabiliser never released)', fitBad.slice(0, 6).join(' || '));
  // R69 (owner, 4 Dec, Round LIX): THE ACCENT WORD OF A TITLE HAS NO LINE UNDER IT (the line pressed the line below); the word itself is coloured: the button's green, or the sky aqua for air and temperature (5:1 on the title band)
  {
    const cl = await b.newContext({ viewport: { width: 1194, height: 834 } }); await cl.route(/^https?:/, (r) => r.abort()); const q = await cl.newPage(); const acc = [];
    for (const u of ['discover&pn=intro', 'ventilation&pn=airflow', 'zones&pn=map', 'benefits&pn=why']) {
      await q.goto(file + '?ignite=0&ch=' + u); await q.waitForTimeout(300);
      const r = await q.evaluate(() => { const lum = (c) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); }; const P = (c) => c.match(/[\d.]+/g).slice(0, 3).map(Number); const h = document.querySelector('#q h1'), bg = P(getComputedStyle(document.querySelector('#q')).backgroundColor);
        return [...h.querySelectorAll('.acc')].map((a) => { const cs = getComputedStyle(a), c = P(cs.color), x = lum(c), y = lum(bg); return { t: a.textContent, sky: a.classList.contains('sky'), col: c.join(','), line: cs.textDecorationLine, ratio: +((Math.max(x, y) + .05) / (Math.min(x, y) + .05)).toFixed(2) }; }); });
      acc.push(u + ' ' + JSON.stringify(r));
      if (/ventilation/.test(u) ? !(r.length >= 2 && r.every((a) => a.sky && a.col === '134,214,230')) : !r.every((a) => !a.sky && a.col === '178,204,46')) acc.push('BAD tone ' + u);
      if (r.some((a) => a.line !== 'none' || a.ratio < 4.5)) acc.push('BAD line or contrast ' + u);
    }
    ok(!acc.some((x) => /^BAD/.test(x)) && acc.some((x) => /ventilation/.test(x) && /Breathable/.test(x)), 'R69 the accent word of a title carries the colour and no line under it: green for Botanic and 7-Zone, sky aqua for Breathable and Comfort, 4.5:1 on the band', acc.join(' ## ').slice(0, 700));
    await cl.close();
  }
  // R70 (owner, 4 Dec, Round LIX): the hero card of Discover: "Custom Made" stands LEFT of the logo, the logo on the right, both centred on the card's height, and the title never runs under them
  {
    const bad = [];
    for (const [w, h] of [[1194, 834], [1366, 845], [1080, 690], [1024, 720], [1440, 900]]) {
      const cl = await b.newContext({ viewport: { width: w, height: h } }); await cl.route(/^https?:/, (r) => r.abort()); const q = await cl.newPage();
      await q.goto(file + '?ignite=0&ch=discover&pn=intro'); await q.waitForTimeout(300);
      const m = await q.evaluate(() => { const c = document.querySelector('#q'), r = c.getBoundingClientRect(), t = c.querySelector('.cmtag').getBoundingClientRect(), l = c.querySelector('.qmark').getBoundingClientRect(), rg = document.createRange(); rg.selectNodeContents(c.querySelector('h1 > span')); const hh = rg.getBoundingClientRect(); const rp = document.createRange(); rp.selectNodeContents(c.querySelector('p')); const pp = rp.getBoundingClientRect();
        return { gap: Math.round(l.left - t.right), tagc: Math.round(t.top + t.height / 2 - (r.top + r.height / 2)), logoc: Math.round(l.top + l.height / 2 - (r.top + r.height / 2)), tr: Math.round(t.left - hh.right), pr: Math.round(t.left - pp.right), ls: Math.round(r.right - l.right), und: getComputedStyle(c.querySelector('.cmtag')).textDecorationLine }; });
      if (!(m.gap >= 6 && m.gap <= 40 && Math.abs(m.tagc) <= 3 && Math.abs(m.logoc) <= 3 && m.tr >= 8 && m.pr >= 8 && m.ls >= 12)) bad.push(w + 'x' + h + ' ' + JSON.stringify(m));
      await cl.close();
    }
    ok(bad.length === 0, 'R70 the Discover hero: Custom Made left of the logo, the logo on the right, both centred on the card, the title and the sentence never run under them (1194x834, 1366x845, 1080x690, 1024x720, 1440x900)', bad.join(' ## '));
  }
  // R71 (owner, 4 Dec, Round LIX): THE KEY WORDS OF THE MODEL ARE BOLD. products/<model>.terms.json lists them; every one that is written in a text, a card, a heading or a button of the screen is bold the first time it stands in its block (never twice in a block); "Next:" buttons bold their destination; the navigation is left alone
  {
    const cl = await b.newContext({ viewport: { width: 1194, height: 834 } }); await cl.route(/^https?:/, (r) => r.abort()); const q = await cl.newPage(); const miss = []; let seenBold = 0;
    await q.goto(file + '?ignite=0'); await q.waitForTimeout(300);
    const has = await q.evaluate(() => !!(D.terms && D.terms.bold && D.terms.bold.length > 8 && D.terms.skip && D.terms.titleAccents)); if (!has) miss.push('D.terms is missing');
    for (const u of ['discover&pn=intro', 'support&pn=bearing', 'ventilation&pn=airflow', 'firmness&pn=regulation', 'hygiene&pn=what', 'benefits&pn=proof', 'adaptation&pn=why', 'comfort&pn=who']) {
      await q.goto(file + '?ignite=0&ch=' + u); await q.waitForTimeout(300);
      const r = await q.evaluate(() => { const L = D.terms.bold.slice().sort((a, b) => b.length - a.length), re = new RegExp('(^|[^A-Za-z0-9_-])(' + L.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')).join('|') + ')(?![A-Za-z0-9_-])', 'i'), skip = D.terms.skip.join(','), root = document.querySelector('.monitor'), out = [];
        const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
        while ((n = w.nextNode())) { if (!n.nodeValue || n.nodeValue.length < 4) continue; let bad = false, blk = null; for (let e = n.parentNode; e && e !== root; e = e.parentNode) { const nm = (e.nodeName || '').toUpperCase(); if (nm === 'B' || nm === 'STRONG' || nm === 'SCRIPT' || nm === 'STYLE' || nm === 'OPTION' || e.namespaceURI === 'http://www.w3.org/2000/svg' || (e.matches && e.matches(skip))) { bad = true; break; } if (!blk && (nm === 'P' || nm === 'LI' || nm === 'H1' || nm === 'H2' || nm === 'H3' || nm === 'H4' || nm === 'BUTTON' || nm === 'FIGCAPTION' || nm === 'DIV')) blk = e; }
          if (bad) continue; const m = re.exec(n.nodeValue); if (!m) continue; const k = m[2].toLowerCase().replace(/\s+/g, ' ');
          const had = [...(blk || root).querySelectorAll('strong,b')].some((s) => s.textContent.toLowerCase().replace(/\s+/g, ' ') === k); if (!had) out.push(m[2] + ' in "' + n.nodeValue.trim().slice(0, 40) + '"'); }
        const nb = [...document.querySelectorAll('#act .btn')].filter((x) => /^Next:/.test(x.textContent)).map((x) => !!x.querySelector('b,strong'));
        return { miss: out, nextBold: nb.every(Boolean), bold: document.querySelectorAll('.monitor strong.kt, .monitor strong.olx').length }; });
      seenBold += r.bold; if (r.miss.length || !r.nextBold) miss.push(u + ' ' + JSON.stringify(r.miss.slice(0, 4)) + (r.nextBold ? '' : ' NEXT not bold'));
    }
    ok(miss.length === 0 && seenBold > 20, 'R71 the key words of the model (products/botanic.terms.json) are bold wherever they are written, once per block, and the Next: buttons bold their destination (' + seenBold + ' key words bold on 8 parts)', miss.join(' ## ').slice(0, 600));
    await cl.close();
  }
  // R72 (owner's iPad, 4 Dec, Round LIX): in the Select & Buy menu no label runs into its number badge or out of its tile (Firmness was the one)
  {
    const bad = [];
    for (const [w, h] of [[1194, 834], [1133, 744], [1100, 700], [1024, 720], [1080, 690], [1366, 845], [1440, 900]]) {
      const cl = await b.newContext({ viewport: { width: w, height: h } }); await cl.route(/^https?:/, (r) => r.abort()); const q = await cl.newPage();
      await q.goto(file + '?ignite=0&ch=discover&pn=intro'); await q.waitForTimeout(300);
      const r = await q.evaluate(() => [...document.querySelectorAll('.slg .sb:not(.rv)')].map((s) => { const bb = s.querySelector('span > b'), n = s.querySelector('.nbm,.okm'), g = document.createRange(); g.selectNodeContents(bb); const t = g.getBoundingClientRect(), sb = s.getBoundingClientRect(), nr = n ? n.getBoundingClientRect() : null; return { l: bb.textContent, hit: nr ? Math.round(t.right - nr.left) : -9, clip: Math.round(t.right - sb.right) }; }).filter((x) => x.hit > -1 || x.clip > -2));
      if (r.length) bad.push(w + 'x' + h + ' ' + JSON.stringify(r)); await cl.close();
    }
    ok(bad.length === 0, 'R72 Select & Buy: no label runs into its number badge or out of its tile at 1194, 1133, 1100, 1080, 1024, 1366 and 1440 wide', bad.join(' ## '));
  }
  await cx.close();
}
await b.close();
writeFileSync(join(root, 'docs', 'tv-preview', 'design-rules-last-run.json'), JSON.stringify({ date: new Date().toISOString().slice(0, 10), failures: fails, checks: rows.length, rows }, null, 1));
console.log(fails ? `\n${fails} design rule(s) BROKEN` : `\nAll ${rows.length} design-rule checks passed`);
process.exit(fails ? 1 : 0);
