// Law: an action is a rounded square, never a pill (indicator dots may be round). Audits buttons, links, summaries and selects of the Standard Module,
// the Compact Module and the phone module on the simulated page (local). usage: node tests/sim/pill.cjs
const { chromium } = require('playwright'); const path = require('path'); const ROOT = path.join(__dirname, '..', '..'); let bad = 0, n = 0;
const audit = () => { const out = [], seen = new Set(); const scan = (root) => root.querySelectorAll('button,a[href],summary,select,[role=button]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 8) return;
  const cs = getComputedStyle(e), rad = Math.max(parseFloat(cs.borderTopLeftRadius) || 0, parseFloat(cs.borderTopRightRadius) || 0); if (rad >= r.height / 2 - 0.5 && r.width > r.height * 1.35) out.push((e.className || e.tagName) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' r' + Math.round(rad) + ' "' + (e.textContent || '').trim().slice(0, 24) + '"'); });
  scan(document); const h = document.getElementById('ddtv-experience'); if (h && h.shadowRoot) scan(h.shadowRoot); return out; };
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  for (const [name, q, vp, mob] of [['Standard Module', 'mode=std', { width: 1366, height: 900 }, false], ['Compact Module', 'mode=tv&view=tv', { width: 1366, height: 845 }, false], ['phone', 'mode=phone', { width: 390, height: 844 }, true]]) {
    const p = await (await b.newContext({ viewport: vp, isMobile: mob, hasTouch: mob })).newPage(); await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
    await p.goto('file://' + ROOT + '/dist/sim/shop.html?' + q); await p.waitForTimeout(2600); if (mob) { await p.click('#cfg-cta button').catch(() => {}); await p.waitForTimeout(900); }
    const o = await p.evaluate(audit); n++; if (o.length && mob) console.log('WARN ' + name + ' (Botanic phone main button is a pill; the owner decides whether it follows the rounded-square law): ' + o.slice(0, 4).join(' | ')); else if (o.length) { bad++; console.log('FAIL ' + name + ': ' + o.slice(0, 8).join(' | ')); } else console.log('PASS ' + name + ': no pill-shaped action'); await p.close(); }
  await b.close(); process.exit(bad ? 1 : 0);
})();
