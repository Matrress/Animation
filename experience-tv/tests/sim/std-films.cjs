// Films of the Standard Module (owner, 6 Dec): the short films only play in their own frame (no controls, never open); each topic with a film has a card directly above its
// section; the full film is on YouTube, loaded only when asked for, with a plain link always shown. Local simulated page; the network is cut (nothing leaves this machine).
// usage: node tests/sim/std-films.cjs
const { chromium } = require('playwright'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..'); let pass = 0, bad = 0; const ok = (c, m, x) => { if (c) { pass++; console.log('PASS ' + m); } else { bad++; console.log('FAIL ' + m + (x ? ' ' + x : '')); } };
const TOPICS = ['bp-benefits', 'bp-adaptation', 'bp-zones', 'bp-ventilation', 'bp-certs'];
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1366, height: 900 } })).newPage(); const errs = [], reqs = [];
  p.on('pageerror', (e) => errs.push(e.message)); await p.route(/^https?:\/\/(?!localhost)/, (r) => { reqs.push(r.request().url()); r.abort(); });
  await p.goto('file://' + ROOT + '/dist/sim/shop.html?mode=std'); await p.waitForTimeout(2400);
  const st = await p.evaluate((T) => ({
    vids: document.querySelectorAll('#bp-top video').length, controls: document.querySelectorAll('#bp-top video[controls]').length, loops: document.querySelectorAll('#bp-top video.dd-loop[muted][loop][playsinline]').length,
    srcNow: [...document.querySelectorAll('#bp-top video')].filter((v) => v.getAttribute('src')).length,
    cards: T.map((id) => { const w = document.getElementById(id + '-w'), d = document.getElementById(id); return !!(w && d && w.classList.contains('bp-tw') && w.firstElementChild.classList.contains('bp-pv') && d.parentNode === w && w.firstElementChild.nextElementSibling === d && !d.querySelector('video') && !d.open); }),
    hero: !!document.querySelector('#bp-top-head .bp-hf video.dd-loop[poster]'), yt: (() => { const a = document.querySelector('#bp-top-head a.bp-yt'); return a ? { href: a.getAttribute('href'), id: a.getAttribute('data-dd-yt') } : null; })(),
    frames: document.querySelectorAll('iframe').length }), TOPICS);
  ok(st.vids === 6 && st.controls === 0 && st.loops === 6, 'six short films (the top preview and five topics): loops without controls, so none can be opened to a big screen', JSON.stringify(st));
  ok(st.cards.every(Boolean), 'each of the five topics has its card directly above its closed section, and the section no longer holds a second film', JSON.stringify(st.cards));
  ok(st.hero && st.yt && /^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}$/.test(st.yt.href) && st.yt.href.endsWith(st.yt.id), 'the top has the preview with its picture and a YouTube card (plain link without scripts)', JSON.stringify(st.yt));
  ok(st.frames === 0 && !reqs.some((u) => /youtube/.test(u)), 'nothing is loaded from YouTube before it is asked for');
  // a film downloads only when its frame comes near the screen
  ok(st.srcNow <= 1, 'the topic films wait: only what is on screen (at most the top preview) has started (' + st.srcNow + ')');
  await p.evaluate(() => document.getElementById('bp-zones-w').scrollIntoView({ block: 'center' })); await p.waitForTimeout(700);
  ok(await p.evaluate(() => /natural-latex-7-zone/.test(document.querySelector('#bp-zones-w video').getAttribute('src') || '')), 'the film of 7-Zone starts when its card is on screen');
  // a tap on a film does nothing (never opens)
  const before = await p.evaluate(() => ({ y: scrollY, fs: !!document.fullscreenElement, lb: !!document.getElementById('ddtv-lb') && !document.getElementById('ddtv-lb').hidden, open: document.querySelectorAll('#bp-top details[open]').length }));
  await p.click('#bp-zones-w video', { force: true }); await p.waitForTimeout(400);
  const after = await p.evaluate(() => ({ y: scrollY, fs: !!document.fullscreenElement, lb: !!document.getElementById('ddtv-lb') && !document.getElementById('ddtv-lb').hidden, open: document.querySelectorAll('#bp-top details[open]').length }));
  ok(JSON.stringify(before) === JSON.stringify(after), 'a tap on a short film opens nothing (no big screen, no layer, nothing moves)', JSON.stringify({ before, after }));
  // "Open the section below" opens the section under the card; the topic bar reaches the card
  await p.click('#bp-zones-w .bp-go'); await p.waitForTimeout(500);
  ok(await p.evaluate(() => document.getElementById('bp-zones').open), 'the button on the card opens the section directly below it');
  await p.click('#bp-bar [data-dd-jump="bp-ventilation-w"]'); await p.waitForFunction(() => { const y = scrollY; if (window.__sy === y) return (window.__n = (window.__n || 0) + 1) > 3; window.__sy = y; window.__n = 0; return false; }, null, { polling: 120, timeout: 6000 }).catch(() => {});
  ok(await p.evaluate(() => { const w = document.getElementById('bp-ventilation-w').getBoundingClientRect(), d = document.getElementById('bp-ventilation'); return d.open && w.top >= 60 && w.top < 140; }), 'the topic bar brings Ventilation into view with its card on top, the section open');
  // the full film on YouTube, only on request
  await p.evaluate(() => document.querySelector('#bp-top-head').scrollIntoView()); await p.waitForTimeout(300);
  await p.click('#bp-top-head a.bp-yt'); await p.waitForTimeout(400);
  const yt = await p.evaluate(() => ({ src: (document.querySelector('#bp-top .bp-ytp iframe') || {}).src || '', link: (document.querySelector('#bp-top .bp-ytp a') || {}).href || '', label: ((document.querySelector('#bp-top .bp-ytp a') || {}).textContent || '').trim(), card: !!document.querySelector('#bp-top a.bp-yt') }));
  ok(/^https:\/\/www\.youtube-nocookie\.com\/embed\/[A-Za-z0-9_-]{11}\?/.test(yt.src) && yt.src.includes('/embed/' + st.yt.id) && /watch\?v=/.test(yt.link) && /Open the film on YouTube/.test(yt.label) && !yt.card, 'on a tap the full film opens in the privacy-enhanced player, with the plain YouTube link under it', JSON.stringify(yt));
  ok(!errs.length, 'no JS errors', errs.slice(0, 2).join(' | '));
  // reduced motion: the film shows its first picture and does not move
  const q = await (await b.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: 'reduce' })).newPage(); await q.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  await q.goto('file://' + ROOT + '/dist/sim/shop.html?mode=std'); await q.waitForTimeout(2200);
  await q.evaluate(() => document.getElementById('bp-benefits-w').scrollIntoView({ block: 'center' })); await q.waitForTimeout(700);
  ok(await q.evaluate(() => { const v = document.querySelector('#bp-benefits-w video'); return /#t=0\.4$/.test(v.getAttribute('src') || '') && v.paused; }), 'with "reduce motion" the film shows its first picture and does not play');
  await b.close(); console.log('\n' + pass + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
})();
