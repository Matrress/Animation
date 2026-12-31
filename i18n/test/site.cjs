/* Renders saved copies of the Instant Site pages with the live section scripts, presses every button, and collects the visible texts and pictures.
   SITE_DIR=<folder> node i18n/test/site.cjs <en|it> <language file or -> <width> <pictures folder or -> <page...>
   The folder holds <page>.en.html, <page>.it.html and paths.json ({page: address}); the texts land there as texts.<lang>.<raw|layer>.<width>.json. */
const { chromium } = require('playwright'), fs = require('fs'), { execFileSync } = require('child_process'), S = (process.env.SITE_DIR || '.').replace(/\/?$/, '/');
const [, , lang, layer, W, shots, ...pages] = process.argv; const paths = JSON.parse(fs.readFileSync(S + 'paths.json'));
(async () => { const b = await chromium.launch(), out = {};
  for (const n of pages) { const c = await b.newContext({ viewport: { width: +W, height: 1000 }, locale: process.env.BROWSER_LANG || 'en-GB', isMobile: +W < 600, hasTouch: +W < 600 }), p = await c.newPage(), er = [];
    p.on('pageerror', (e) => er.push(e.message.slice(0, 160)));
    let html = fs.readFileSync(S + n + '.' + lang + '.html', 'utf8').replace(/<script[^>]*src="[^"]*(googletagmanager|vuega|app\.ecwid)[^"]*"[^>]*><\/script>/g, '');
    if (layer !== '-') html = html.replace('</body>', '<script>' + fs.readFileSync(layer, 'utf8').replace(/<\/script/g, '<\\/script') + '</script></body>');
    const url = 'https://divinedunlop.com/' + (lang === 'en' ? '' : lang + '/') + paths[n];
    await p.route('**/*', (r) => { const u = r.request().url(); if (r.request().isNavigationRequest() && r.request().frame() === p.mainFrame()) return r.fulfill({ contentType: 'text/html; charset=utf-8', body: html });
      const loc = process.env.PICS_DIR && process.env.PICS_DIR + '/' + u.split('/').pop(); if (loc && /\/pic-/.test(u) && fs.existsSync(loc)) return r.fulfill({ contentType: 'image/webp', body: fs.readFileSync(loc) });
      if (!/jsdelivr|cloudfront|divinedunlop\.com\/|fontshare|gstatic/.test(u) || /\.mp4/.test(u)) return r.abort();
      try { const f = execFileSync('bash', [__dirname + '/fetch.sh', S + 'net', u]).toString().trim(), h = fs.readFileSync(f + '.h', 'utf8'), t = (h.match(/content-type: *([^\r\n]+)/ig) || ['']).pop().replace(/^[^:]*: */, ''); r.fulfill({ contentType: t || undefined, body: fs.readFileSync(f), headers: { 'access-control-allow-origin': '*' } }); } catch (e) { r.abort(); } });
    await p.goto(url, { waitUntil: 'load', timeout: 60000 }).catch((e) => er.push(String(e).slice(0, 100))); await p.waitForTimeout(1500);
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, 0); }); await p.waitForTimeout(1200);
    /* the panels of the first section arrive only when somebody reaches for them */
    await p.evaluate(() => { const q = document.querySelector('.ddh__points'); if (q) ['pointermove', 'focusin'].forEach((t) => q.dispatchEvent(new Event(t, { bubbles: true }))); }); await p.waitForTimeout(700);
    const grab = () => p.evaluate(() => { const o = [], k = document.createTreeWalker(document.body, 4); let n; const seen = new Set();
      while ((n = k.nextNode())) { const v = n.nodeValue.replace(/\s+/g, ' ').trim(), e = n.parentElement; if (!/[A-Za-z]{2}/.test(v) || e.closest('script,style,noscript')) continue; const t = e.closest('[id^="tile-"]'); let bl = e; while (bl && getComputedStyle(bl).display.startsWith('inline') && bl.parentElement) bl = bl.parentElement;
        const r = [t ? t.id : '', v, e.closest('svg') ? 'svg' : '', bl.textContent.replace(/\s+/g, ' ').trim().slice(0, 700), e.closest('[data-ddh-t]') ? 'hero' : '']; const q = r.join('|'); if (!seen.has(q)) { seen.add(q); o.push(r); } }
      document.querySelectorAll('[alt],[aria-label],[placeholder],[title]').forEach((e) => { for (const a of ['alt', 'aria-label', 'placeholder', 'title']) { const v = (e.getAttribute(a) || '').replace(/\s+/g, ' ').trim(); if (/[A-Za-z]{2}/.test(v)) { const t = e.closest('[id^="tile-"]'); o.push([t ? t.id : '', v, 'attr', v, '']); } } });
      return o; });
    const all = new Map(); const add = async () => { for (const r of await grab()) all.set(r.join('|'), r); }; await add();
    /* press everything that opens or chooses inside the code sections, and read what appears */
    const N = await p.evaluate(() => { window.__b = [...document.querySelectorAll('[id^="tile-custom"] button,[id^="tile-custom"] summary,[id^="tile-custom"] [role=tab],[id^="tile-custom"] [role=button]')]; return __b.length; });
    if (shots !== '-') { fs.mkdirSync(shots, { recursive: true }); for (const t of await p.$$('[id^="tile-custom"]')) { const id = await t.getAttribute('id'); await t.scrollIntoViewIfNeeded().catch(() => 0); await p.waitForTimeout(350); await t.screenshot({ path: `${shots}/${n}-${id.replace('tile-custom-', '').slice(0, 12)}-${lang}-${W}.png` }).catch(() => 0); } }
    for (let i = 0; i < Math.min(N, 160); i++) { await p.evaluate((i) => { try { window.__b[i].click(); } catch (e) {} }, i); await p.waitForTimeout(60); if (i % 2 || i > N - 3) await add(); }
    await p.evaluate(() => document.querySelectorAll('input[type=range],input[type=number]').forEach((x) => { for (const f of [0.1, 0.5, 0.9]) { x.value = +(x.min || 40) + f * ((+x.max || 130) - (+x.min || 40)); x.dispatchEvent(new Event('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); } })); await p.waitForTimeout(300); await add();
    const links = await p.evaluate((l) => [...document.querySelectorAll('a[href]')].filter((a) => !a.closest('[id^="tile-header"],[id^="tile-announcement"],[id^="tile-footer"],.ec-store')).map((a) => a.getAttribute('href')).filter((h) => /^(https:\/\/(www\.)?divinedunlop\.com|\/(?!\/))/.test(h) && !new RegExp('(^|\\.com)/' + l + '(/|$)').test(h)), lang);
    /* pictures with words: how many are in the language, how many still show the English one */
    const keys = [].concat(...Object.values(JSON.parse(fs.readFileSync(__dirname + '/../site/pictures.json'))).map((x) => x.files)), pics = await p.evaluate((K) => { const u = [...document.querySelectorAll('img')].map((i) => i.currentSrc || i.src); return [u.filter((x) => /\/pic-[a-z]{2}-/.test(x)).length, u.filter((x) => K.some((k) => x.includes('/' + k + '.') || x.includes('/' + k + '-'))).length]; }, keys);
    out[n] = { pics, texts: [...all.values()], er, links, wide: await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), buttons: N }; console.error(n, 'pictures', pics.join('/'), 'texts', all.size, 'buttons', N, 'errors', er.length, er.slice(0, 2), 'links outside', links.length, 'sideways', out[n].wide); await c.close(); }
  fs.writeFileSync(S + `texts.${lang}.${layer === '-' ? 'raw' : 'layer'}.${W}.json`, JSON.stringify(out)); await b.close(); })();
