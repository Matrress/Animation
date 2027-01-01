/* What a model still says in English when every known text is replaced by a made-up language: node i18n/test/leftover.cjs <preview of the made-up language> [...]
   A new function whose words the tools do not see shows up here, before any customer meets it. Answers {folder: {kind: [texts]}}. */
const { chromium } = require('playwright'), path = require('path');
const OWN = /^(YouTube|Dunlop|Divine|DunlopDreams|Dreams|OEKO|TEX|ISO|BioDunlop|Bio|Botanic|Comfort|Plush|Dual|Support|Ambient|Hohenstein|Intertek|Siemens|Eurogarant|Control|Union|ECO|Institut|Experience|Classic|Original|STANDARD|OHSAS|Anatomic|King|Super|Euro|Emperor|Queen|Ecwid|WhatsApp|Google|Email|Share|Facebook|Pinterest)$/i;
(async () => { const b = await chromium.launch(), out = {};
  for (const root of process.argv.slice(2)) { out[path.basename(path.dirname(root))] = {};
    for (const kind of ['tv', 'phone']) { const p = await b.newPage({ viewport: kind === 'tv' ? { width: 1440, height: 1000 } : { width: 390, height: 844 } }), er = [], all = new Set(); p.on('pageerror', (e) => er.push('ERROR ' + e.message.slice(0, 120)));
      await p.goto('file://' + path.resolve(root, kind, 'index.html') + '?mode=' + kind); await p.waitForTimeout(1500);
      const grab = async () => { for (const t of await p.evaluate(() => { const o = []; const w = (r) => { const k = document.createTreeWalker(r, 5); let n; while ((n = k.nextNode())) { if (n.nodeType === 3) { const e = n.parentElement; if (e && !e.closest('script,style,noscript,.sim-shop,header.sim')) o.push(n.nodeValue); } else { for (const a of ['aria-label', 'alt', 'placeholder', 'title']) if (n.getAttribute(a)) o.push(n.getAttribute(a)); if (n.shadowRoot) w(n.shadowRoot); } } };
        const D = document.querySelector('.product-details__description'), E = document.getElementById('ddtv-experience'); if (D) w(D); if (E) w(E); document.querySelectorAll('[id^="ddtv"],[class*="ddb"],#cfg-cta').forEach((x) => w(x)); return o; })) all.add(t.replace(/\s+/g, ' ').trim()); };
      await grab();
      for (let r = 0; r < 4; r++) { const n = await p.evaluate(() => { const o = []; const w = (q) => { q.querySelectorAll('button,summary,[role=tab],[data-go],[data-act]').forEach((x) => o.push(x)); q.querySelectorAll('*').forEach((x) => x.shadowRoot && w(x.shadowRoot)); }; w(document); window.__l = o; return o.length; });
        for (let i = r; i < n; i += 4) { await p.evaluate((i) => { try { const x = window.__l[i]; if (x && x.isConnected) x.click(); } catch (e) {} }, i); if (i % 24 < 4) { await p.waitForTimeout(40); await grab(); } } await p.waitForTimeout(250); await grab(); }
      const left = [...all].filter((t) => (t.match(/[A-Za-z\u00c0-\u00ff]{4,}/g) || []).some((x) => /^[A-Za-z]+$/.test(x) && /[aeioucnyAEIOUC]/.test(x) && !OWN.test(x)));
      out[path.basename(path.dirname(root))][kind] = { seen: all.size, left: left.slice(0, 40), errors: [...new Set(er)].slice(0, 3) }; await p.close(); } }
  console.log(JSON.stringify(out, null, 1)); await b.close(); })();
