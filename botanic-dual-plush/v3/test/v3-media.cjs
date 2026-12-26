/* Revision 19, media checks (Playwright, the real built bundle on the simulated shop page of v3/preview).
   node v3/test/v3-media.cjs <preview-dir> <out-dir>      with VIDS=<folder holding the 7 films, downloaded from media.divinedunlop.com>
   Per model (desktop 1560 x 1100 and tablet portrait 820 x 1180):
     M1  the Overview plays the model's own preview film, muted, decoded at its own size, in a box of its own proportions
     M2  Discover uses the same player and the same film
     M3  every topic film (Revision 19.3, owner: the films play by themselves, no button, no loading): in its place playing from the first moment, the right film for the topic,
         decoded at its own size, filling its box (cover; the adjustable-bed film whole), its first frame (poster) in the box, no Play Clip button anywhere
     M4  Pause -> Resume, a paused film never starts again by itself, Replay after the end starts from the beginning
     M5  out of view the playing preview pauses and carries on when back in view; after the customer paused it, it stays paused
     M6  Watch the Full Film: nothing plays under it, the YouTube film of this model, Close Film returns to the screen and state before
     M7  a film that cannot load: the picture and text stay, the play sign, and one touch plays it once it loads
     M8  reduced motion: nothing starts or loads by itself; Play Preview plays it
     M9  the other model's preview is never loaded; the selection is the same before and after all the films
   Each film shown is also captured at 1.0 s; tools/media-frames.py compares every capture with frames of all seven films. */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const [PREV, OUT] = process.argv.slice(2);
const VIDS = process.env.VIDS;
const results = [];
function ok(name, cond, note) { results.push({ name, ok: !!cond, note: note || '' }); console.log((cond ? '  ok   ' : '  FAIL ') + name + (note && !cond ? ' (' + note + ')' : '')); }
const OWN = { 'botanic-dual-plush': 'dual-plush-main-loop-faststart-73957f6bc0b92a0e8cda.mp4', botanic: 'botanic-natural-latex-mattress-premium-presentation-loop.mp4' };
const YT = { 'botanic-dual-plush': 'FSw83eJfTzc', botanic: 'j-cXNcRgJ-A' };
const SIZE = { 'dual-plush-main-loop-faststart-73957f6bc0b92a0e8cda.mp4': [1546, 1080], 'botanic-natural-latex-mattress-premium-presentation-loop.mp4': [910, 512],
  'natural-latex-milk-to-foam-origin.mp4': [910, 512], 'natural-latex-elasticity-adjustable-bed.mp4': [910, 418], 'natural-latex-7-zone-spinal-alignment.mp4': [910, 512],
  'natural-latex-airflow-ventilation-channels.mp4': [910, 512], 'natural-latex-durability-pressure-test.mp4': [910, 512] };
/* the topic decides the film: the rule the books follow */
function filmFor(title) {
  if (/Origin|Where It Is Made|Manufactur/i.test(title)) return 'natural-latex-milk-to-foam-origin.mp4';
  if (/7-Zone|Zone/i.test(title)) return 'natural-latex-7-zone-spinal-alignment.mp4';
  if (/Elasticity|Adjustable/i.test(title)) return 'natural-latex-elasticity-adjustable-bed.mp4';
  if (/Airflow|Ventilation|Why It Matters/i.test(title)) return 'natural-latex-airflow-ventilation-channels.mp4';
  if (/Warranty|Durability/i.test(title)) return 'natural-latex-durability-pressure-test.mp4';
  return null;
}
const base = (u) => (u || '').split('/').pop().split('?')[0];
let MAPPED = {};   /* Revision 19.2: the map of section | button -> film (src/video-map.mjs), the rule the build follows */
const captures = [];
/* the media host answers byte ranges (206), as media.divinedunlop.com does (checked with curl); the local copies are served the same way */
function ranged(file, range) {
  const all = fs.readFileSync(file), n = all.length, m = /bytes=(\d*)-(\d*)/.exec(range || '');
  if (!m) return { status: 200, headers: { 'content-type': 'video/mp4', 'accept-ranges': 'bytes', 'content-length': String(n) }, body: all };
  const a = m[1] ? +m[1] : n - +m[2], z = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  return { status: 206, headers: { 'content-type': 'video/mp4', 'accept-ranges': 'bytes', 'content-range': 'bytes ' + a + '-' + z + '/' + n, 'content-length': String(z - a + 1) }, body: all.subarray(a, z + 1) };
}

async function open(b, model, vp, opt) {
  opt = opt || {};
  const ctx = await b.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: vp[0] < 1200, reducedMotion: opt.reduced ? 'reduce' : 'no-preference' });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  const net = [], st = { block: !!opt.block };
  await p.route('**/*', (r) => {
    const u = r.request().url();
    if (u.startsWith('file://')) return r.continue();
    net.push(u);
    const m = u.match(/media\.divinedunlop\.com\/.*\/([^/?#]+\.mp4)/);
    if (m && !st.block && fs.existsSync(path.join(VIDS, m[1]))) return r.fulfill(ranged(path.join(VIDS, m[1]), r.request().headers().range));
    if (/api\.fontshare\.com|cdn\.fontshare\.com/.test(u)) return r.continue();
    return r.abort();
  });
  await p.goto('file://' + path.join(PREV, model, 'index.html') + '?nopv=1');
  await p.waitForSelector('#ddtv-experience', { timeout: 20000 });
  /* a long shop page under the experience, as on the live product page, so the film can leave the screen */
  await p.evaluate(() => { const d = document.createElement('div'); d.style.height = '3200px'; d.id = 'm-space'; document.body.appendChild(d); });
  await p.waitForTimeout(1500);
  return { ctx, p, errs, net, st };
}
const SR = 'document.querySelector("#ddtv-experience").shadowRoot';
const ev = (p, body, arg) => p.evaluate(new Function('arg', 'const r = ' + SR + ';' + body), arg);
const mp4s = (net) => net.filter((u) => /\.mp4/.test(u)).map(base);
const playing = (p) => ev(p, 'return [...r.querySelectorAll("video")].filter((v) => !v.paused && !v.ended).length;');
async function go(p, at) { await p.evaluate((a) => window.__ddtvApp.go(a), at); await p.waitForTimeout(500); }
async function vinfo(p, sel) {
  return ev(p, `const v = r.querySelector(arg); if (!v) return null; const b = v.getBoundingClientRect(), cs = getComputedStyle(v);
    return { src: v.currentSrc || v.getAttribute('src'), muted: v.muted, paused: v.paused, t: v.currentTime, vw: v.videoWidth, vh: v.videoHeight, w: b.width, h: b.height, fit: cs.objectFit, err: !!v.error };`, sel);
}
/* the frame at 1.0 s, cut to the picture itself (contain: inside the bars; cover: the visible part) */
async function capture(p, sel, name) {
  const rect = await ev(p, `const v = r.querySelector(arg); return new Promise((res) => { v.pause(); v.controls = false; const done = () => { const b = v.getBoundingClientRect(), fit = getComputedStyle(v).objectFit,
      s = fit === 'contain' ? Math.min(b.width / v.videoWidth, b.height / v.videoHeight) : Math.max(b.width / v.videoWidth, b.height / v.videoHeight),
      w = v.videoWidth * s, h = v.videoHeight * s, x = b.left + (b.width - w) / 2, y = b.top + (b.height - h) / 2;
      const L = Math.max(x, b.left), T = Math.max(y, b.top), R = Math.min(x + w, b.right), B = Math.min(y + h, b.bottom);
      res({ x: L + 2, y: T + 2, width: R - L - 4, height: B - T - 4 }); }; v.addEventListener('seeked', () => setTimeout(done, 250), { once: true }); v.currentTime = 1.0; });`, sel);
  const file = path.join(OUT, name + '.png');
  await p.screenshot({ path: file, clip: rect });
  return file;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const VM = await import('../src/video-map.mjs'); Object.entries(VM.VIDEO_MAP).forEach(([id, list]) => list.forEach((l) => { MAPPED[l] = id; }));
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const model of ['botanic-dual-plush', 'botanic']) {
    const C = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'dist', model + '-c.json'), 'utf8'));
    const other = OWN[model === 'botanic' ? 'botanic-dual-plush' : 'botanic'];
    for (const [vpName, vp] of [['desktop', [1560, 1100]], ['tablet-portrait', [820, 1180]]]) {
      const tag = model + ' ' + vpName;
      console.log(tag);
      const { ctx, p, errs, net } = await open(b, model, vp);
      /* M1 */
      await p.waitForTimeout(1200);
      const o = await vinfo(p, '#pvv');
      ok(tag + ' M1 the Overview plays its own preview film, muted', o && base(o.src) === OWN[model] && o.muted && !o.paused && o.t > 0, JSON.stringify(o));
      const [ew, eh] = SIZE[OWN[model]];
      ok(tag + ' M1b decoded at its own size ' + ew + ' x ' + eh, o && o.vw === ew && o.vh === eh, o && o.vw + 'x' + o.vh);
      ok(tag + ' M1c the box has the film\'s proportions (nothing cut, nothing stretched)', o && Math.abs((o.w / o.h) / (ew / eh) - 1) < 0.015, o && (o.w / o.h).toFixed(3) + ' / ' + (ew / eh).toFixed(3));
      ok(tag + ' M1d the preview film is asked for first (the topic films follow it in the background)', mp4s(net)[0] === OWN[model] && mp4s(net).every((f) => Object.keys(SIZE).includes(f)), JSON.stringify(mp4s(net)));
      if (vpName === 'desktop') captures.push({ file: await capture(p, '#pvv', model + '-overview'), want: OWN[model] });
      /* a size chosen before the films, to see that they leave it alone */
      await go(p, { k: 'step', role: 'size' });
      await ev(p, 'r.querySelectorAll("[data-pick=size]")[5].click();'); await p.waitForTimeout(1200);
      const sel0 = await p.evaluate(() => JSON.stringify([window.__ddtvApp.S.size, [...document.querySelectorAll('.details-product-option select')].map((s) => s.selectedIndex)]));
      /* M4: Pause, Resume, Replay */
      await go(p, { k: 'home' });
      await p.waitForTimeout(800);
      const lab = () => ev(p, 'return r.querySelector("[data-pv]").textContent;');
      if ((await lab()) !== 'Pause Preview') { await ev(p, 'r.querySelector("[data-pv]").click();'); await p.waitForTimeout(800); }
      await ev(p, 'const v = r.querySelector("#pvv"); if (v.duration - v.currentTime < 2.5) v.currentTime = 0.3;'); await p.waitForTimeout(200);   /* not so near the end of a 5 s film that Resume runs out */
      await ev(p, 'r.querySelector("[data-pv]").click();'); await p.waitForTimeout(300);
      const t1 = (await vinfo(p, '#pvv')).t; await p.waitForTimeout(1500); const v2 = await vinfo(p, '#pvv');
      ok(tag + ' M4 Pause: Resume Preview, and it does not start again by itself', (await lab()) === 'Resume Preview' && v2.paused && Math.abs(v2.t - t1) < 0.05);
      /* M5 (manual): out of view and back, it stays paused */
      await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(700);
      await p.evaluate(() => document.querySelector('#ddtv-experience').scrollIntoView()); await p.waitForTimeout(900);
      ok(tag + ' M5 after the customer paused it, back in view it stays paused', (await vinfo(p, '#pvv')).paused && (await lab()) === 'Resume Preview');
      await ev(p, 'r.querySelector("[data-pv]").click();'); await p.waitForTimeout(700);
      const v3 = await vinfo(p, '#pvv');
      ok(tag + ' M4b Resume carries on from the same moment', !v3.paused && v3.t >= t1 - 0.05 && (await lab()) === 'Pause Preview', JSON.stringify([t1, v3.t]));
      await ev(p, 'const v = r.querySelector("#pvv"); v.currentTime = Math.max(0, v.duration - 0.3);'); await p.waitForTimeout(1500);
      ok(tag + ' M4c at the end: Replay Preview', (await lab()) === 'Replay Preview' && (await vinfo(p, '#pvv')).paused);
      await ev(p, 'r.querySelector("[data-pv]").click();'); await p.waitForTimeout(700);
      const v4 = await vinfo(p, '#pvv');
      ok(tag + ' M4d Replay starts from the beginning', !v4.paused && v4.t < 1.2, JSON.stringify(v4.t));
      /* M6: the full film */
      await ev(p, 'r.querySelector("[data-film]").click();'); await p.waitForTimeout(600);
      ok(tag + ' M6 the film screen: nothing plays under it, YouTube not loaded yet', (await playing(p)) === 0 && !net.some((u) => /youtube/.test(u)));
      await ev(p, 'r.querySelector("[data-filmplay]").click();'); await p.waitForTimeout(600);
      const ifr = await ev(p, 'const f = r.querySelector(".fmp iframe"); return f ? f.getAttribute("src") : null;');
      ok(tag + ' M6b Play the Full Film: this model\'s film ' + YT[model] + ', nothing else plays', !!ifr && ifr.indexOf('youtube-nocookie.com/embed/' + YT[model] + '?') > 0 && (await playing(p)) === 0, ifr);
      await ev(p, 'r.querySelector(".fmh [data-back]").click();'); await p.waitForTimeout(1200);
      const back = await p.evaluate(() => window.__ddtvApp.S.at.k);
      const v5 = await vinfo(p, '#pvv');
      ok(tag + ' M6c Close Film: back on the Overview, the preview as it was (playing)', back === 'home' && v5 && !v5.paused, back + ' ' + JSON.stringify(v5 && v5.paused));
      /* M5 (automatic): out of view it pauses, back in view it carries on */
      await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(900);
      const away = await vinfo(p, '#pvv');
      await p.evaluate(() => document.querySelector('#ddtv-experience').scrollIntoView()); await p.waitForTimeout(1200);
      const near = await vinfo(p, '#pvv');
      const scrolls = await p.evaluate(() => document.body.scrollHeight > innerHeight * 1.6);
      if (scrolls) ok(tag + ' M5b out of view it pauses, back in view it carries on', away.paused && !near.paused && near.t >= away.t, JSON.stringify([away.paused, near.paused]));
      /* M2: Discover */
      await go(p, { k: 'q', t: 0, q: 0, tab: 'qa' });
      await p.waitForTimeout(1000);
      const d = await vinfo(p, '#pvv');
      ok(tag + ' M2 Discover: the same player and the same film', d && base(d.src) === OWN[model] && d.muted, JSON.stringify(d && base(d.src)));
      ok(tag + ' M2b Discover box keeps the film\'s proportions', d && Math.abs((d.w / d.h) / (ew / eh) - 1) < 0.02, d && (d.w / d.h).toFixed(3));
      if (vpName === 'desktop') { if (d.paused) { await ev(p, 'r.querySelector("[data-pv]").click();'); await p.waitForTimeout(800); } captures.push({ file: await capture(p, '#pvv', model + '-discover'), want: OWN[model] }); }
      /* M3: every topic film */
      const seen = new Set();
      for (let ti = 0; ti < C.topics.length; ti++) {
        for (let qi = 0; qi < C.topics[ti].qs.length; qi++) {
          const f = C.topics[ti].qs[qi].fig; if (!f || !f.clip) continue;
          const file = base(C.clips[f.clip].file), title = C.topics[ti].title + ' / ' + C.topics[ti].qs[qi].label;
          const mid = MAPPED[C.topics[ti].title + '|' + C.topics[ti].qs[qi].label], mapped = mid && base(Object.values(C.clips).find((c) => c.id === mid).file);
          const want = mapped || filmFor(C.topics[ti].qs[qi].label) || filmFor(C.topics[ti].title);
          ok(tag + ' M3 ' + title + ': the right film (' + file + ')', file === want, 'expected ' + want);
          if (seen.has(file) && vpName !== 'desktop') continue;
          await go(p, { k: 'q', t: ti, q: qi, tab: 'qa' }); await p.waitForTimeout(1400);
          const c = await vinfo(p, '.fig.clip video');
          if (!seen.has(file)) {
            const own = await ev(p, 'return { btn: !!r.querySelector("[data-clipplay]") || /Play Clip/i.test(r.textContent), poster: !!(r.querySelector(".fig.clip img.fp") && r.querySelector(".fig.clip img.fp").getAttribute("src")), sign: getComputedStyle(r.querySelector(".fig.clip .cpl i")).display };');
            const want = /adjustable-bed/.test(file) ? 'contain' : 'cover';
            ok(tag + ' M3b ' + title + ': plays by itself, no Play Clip button, no play sign over it', c && !c.paused && !own.btn && own.sign === 'none', JSON.stringify([c && c.paused, own]));
            ok(tag + ' M3c ' + title + ': decoded at ' + SIZE[file].join(' x ') + ', filling its box (' + want + ')', c && c.t > 0 && c.vw === SIZE[file][0] && c.vh === SIZE[file][1] && c.fit === want, JSON.stringify(c));
            ok(tag + ' M3d ' + title + ': its first frame is in the box until it plays', own.poster);
            if (vpName === 'desktop') captures.push({ file: await capture(p, '.fig.clip video', model + '-clip-' + file.replace('.mp4', '')), want: file });
          }
          seen.add(file);
        }
      }
      /* M9 */
      ok(tag + ' M9 the other model\'s preview is never loaded', !mp4s(net).includes(other));
      const sel1 = await p.evaluate(() => JSON.stringify([window.__ddtvApp.S.size, [...document.querySelectorAll('.details-product-option select')].map((s) => s.selectedIndex)]));
      ok(tag + ' M9b the selection is the same after all the films', sel0 === sel1, sel0 + ' / ' + sel1);
      ok(tag + ' Z no page errors', errs.length === 0, errs.slice(0, 3).join(' | '));
      await ctx.close();
    }
    /* M7: a film that cannot load */
    {
      const tag = model + ' desktop';
      const { ctx, p, st } = await open(b, model, [1560, 1100], { block: true });
      await p.waitForTimeout(1500);
      const lab = await ev(p, 'return r.querySelector("[data-pv]").textContent;');
      const msg = await ev(p, 'const e = r.querySelector(".pve"); return e ? e.textContent : null;');
      ok(tag + ' M7 a preview that cannot load: Try Again, the picture and the text stay', lab === 'Try Again' && /could not load/.test(msg || '') && !!(await ev(p, 'return r.querySelector(".ott") && r.querySelector(".ott").textContent;')), lab + ' / ' + msg);
      st.block = false;
      await ev(p, 'r.querySelector("[data-pv]").click();'); await p.waitForTimeout(1500);
      const v = await vinfo(p, '#pvv');
      ok(tag + ' M7b Try Again plays it once it loads', v && !v.paused && v.t > 0, JSON.stringify(v));
      st.block = true;
      const ti = C.topics.findIndex((t) => t.qs.some((q) => q.fig && q.fig.clip)), qi = C.topics[ti].qs.findIndex((q) => q.fig && q.fig.clip);
      await go(p, { k: 'q', t: ti, q: qi, tab: 'qa' });
      await p.waitForTimeout(1800);
      const ce = await ev(p, 'const f = r.querySelector(".fig.clip"); return { err: f.classList.contains("err"), sign: getComputedStyle(f.querySelector(".cpl i")).display, img: !!f.querySelector("img.fp") };');
      ok(tag + ' M7c a topic film that cannot load: its first frame stays, with the play sign', ce.err && ce.sign !== 'none' && ce.img, JSON.stringify(ce));
      st.block = false;
      await ev(p, 'r.querySelector("[data-cliptoggle]").click();'); await p.waitForTimeout(1800);
      const cv = await vinfo(p, '.fig.clip video');
      ok(tag + ' M7d one touch on the topic film plays it once it loads', cv && !cv.paused && cv.t > 0, JSON.stringify(cv));
      await ctx.close();
    }
    /* M8: reduced motion */
    {
      const tag = model + ' desktop';
      const { ctx, p, net } = await open(b, model, [1560, 1100], { reduced: true });
      await p.waitForTimeout(1800);
      const v = await vinfo(p, '#pvv'), lab = await ev(p, 'return r.querySelector("[data-pv]").textContent;');
      ok(tag + ' M8 reduced motion: nothing starts or loads by itself, the poster and Play Preview', v.paused && !mp4s(net).length && lab === 'Play Preview', lab + ' ' + JSON.stringify(mp4s(net)));
      await ev(p, 'r.querySelector("[data-pv]").click();'); await p.waitForTimeout(1500);
      const w = await vinfo(p, '#pvv');
      ok(tag + ' M8b Play Preview plays it', !w.paused && w.t > 0);
      await go(p, { k: 'q', t: C.topics.findIndex((t) => t.qs.some((q) => q.fig && q.fig.clip)), q: C.topics[C.topics.findIndex((t) => t.qs.some((q) => q.fig && q.fig.clip))].qs.findIndex((q) => q.fig && q.fig.clip), tab: 'qa' });
      await p.waitForTimeout(800);
      const rv = await vinfo(p, '.fig.clip video');
      ok(tag + ' M8c reduced motion: a topic film waits on its first frame, with the play sign', rv && rv.paused && (await ev(p, 'return getComputedStyle(r.querySelector(".fig.clip .cpl i")).display !== "none";')));
      await ev(p, 'r.querySelector("[data-cliptoggle]").click();'); await p.waitForTimeout(1400);
      const rw = await vinfo(p, '.fig.clip video');
      ok(tag + ' M8d one touch plays it', rw && !rw.paused && rw.t > 0);
      await ctx.close();
    }
  }
  await b.close();
  fs.writeFileSync(path.join(OUT, 'captures.json'), JSON.stringify(captures, null, 1));
  const fails = results.filter((r) => !r.ok);
  fs.writeFileSync(path.join(OUT, 'media-results.json'), JSON.stringify(results, null, 1));
  console.log(`${results.length - fails.length} of ${results.length} media checks passed`);
  process.exit(fails.length ? 1 : 0);
})();
