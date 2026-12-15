/* PRE-FLIGHT before the description is applied in Ecwid (run: node test/preflight.mjs [path-to-description.html]).
   Reads the description that is going to be applied and asks the media host for EVERY file it needs:
   every picture and film in the page, and the television and phone files named by the pointer line.
   The description may only be applied when this prints "READY" (exit 0). Any missing file means exit 1 and nothing should be applied:
   a page applied before its files exist shows an empty gallery and films that do not play. Read-only: it only asks, it changes nothing. */
import fs from 'fs';
import { execFileSync } from 'child_process';
const file = process.argv[2] || new URL('../ecwid/description.html', import.meta.url).pathname;
const html = fs.readFileSync(file, 'utf8');
const MEDIA = 'https://media.divinedunlop.com';
const need = new Map();   // url -> expected content-type prefix
for (const m of html.matchAll(/https:\/\/media\.divinedunlop\.com\/[A-Za-z0-9._\/-]+/g)) {
  const u = m[0]; need.set(u, /\.(mp4)$/i.test(u) ? 'video/' : /\.(webp|png|jpe?g|gif|svg)$/i.test(u) ? 'image/' : '');
}
const ptr = html.match(/<div id="ddtv-pointer"[^>]*>/);
if (!ptr) { console.log('NOT READY: no pointer line in this description'); process.exit(1); }
for (const k of ['data-ddtv-tv', 'data-ddtv-phone']) {
  const v = (ptr[0].match(new RegExp(k + '="([^"]+)"')) || [])[1];
  if (!v) { console.log('NOT READY: pointer has no ' + k); process.exit(1); }
  need.set(MEDIA + '/ddtv/' + v, 'javascript');
}
let bad = 0;
for (const [u, want] of need) {
  let status = 0, type = '';
  // curl is used on purpose: the media host answers script-made fetches with a 202 challenge page, which would look like a missing file
  try {
    const out = execFileSync('curl', ['-sI', '-m', '25', '-L', u], { encoding: 'utf8' });
    const blocks = out.split(/\r?\n\r?\n/).filter(x => /^HTTP\//.test(x.trim())); const last = blocks[blocks.length - 1] || '';
    status = +(last.match(/^HTTP\/[\d.]+ (\d+)/) || [])[1] || 0; type = (last.match(/^content-type:\s*([^\r\n;]+)/im) || [])[1] || '';
  } catch (e) { status = 0; type = 'curl failed'; }
  const ok = status === 200 && (!want || type.includes(want));
  if (!ok) bad++;
  console.log((ok ? 'ok     ' : 'MISSING') + '  ' + status + '  ' + (type || '-').slice(0, 24).padEnd(24) + u.replace(MEDIA + '/', ''));
}
console.log(bad ? '\nNOT READY: ' + bad + ' of ' + need.size + ' files are not on the media host. Do not apply the description.' : '\nREADY: all ' + need.size + ' files answer 200 with the right type.');
process.exit(bad ? 1 : 0);
