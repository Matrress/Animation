#!/usr/bin/env node
/* Revision 16: one folder per model with complete, ready-to-paste files, plus the site loader v2.6.
   Bases are the descriptions exactly as the shop stores them today (ecwid/backup-*-before-rev16.html):
   the only change in each is the pointer line (new television file; for a test product, its own channel and id).
   Usage: node make-release-rev16.mjs   (after build.mjs, build-phone.mjs and build-original.mjs) */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { cubeUrls } from './src/rev16.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const R = (...p) => path.join(ROOT, ...p);
const read = (p) => fs.readFileSync(R(p), 'utf8');
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const fail = (m) => { console.error('STOP: ' + m); process.exit(1); };
const OUT = R('release/rev16');

const DP_TV = fs.readdirSync(R('dist')).find((f) => /^botanic-dual-plush-tv-[0-9a-f]{20}\.js$/.test(f));
const OM = JSON.parse(read('dist/original/build-manifest.json'));
for (const [file, dir] of [[DP_TV, 'dist'], [OM.tv, 'dist/original']]) {
  const b = fs.readFileSync(R(dir, file));
  if (!file.includes(sha(b).slice(0, 20))) fail(file + ': the name does not match its content');
}

const PTR = /<div id="ddtv-pointer"[^>]*>/g;
function pointerOf(h, where) { const m = h.match(PTR); if (!m || m.length !== 1) fail('exactly one pointer expected in ' + where); return m[0]; }

/* swap the television file inside the pointer only; the body around it stays byte for byte */
function newTv(h, oldRe, name, where) {
  const p = pointerOf(h, where);
  const n = (p.match(oldRe) || []).length; if (n !== 1) fail(where + ': expected one television file in the pointer, found ' + n);
  return h.replace(p, p.replace(oldRe, name));
}
/* the same page for a test product: its own channel and id, nothing else */
function asTest(h, liveId, testId, where) {
  const p = pointerOf(h, where);
  for (const s of ['aria-label="ddtv-pointer-live"', 'data-ddtv-channel="live"', `data-ddtv-product="${liveId}"`]) if (!p.includes(s)) fail(where + ': pointer lacks ' + s);
  return h.replace(p, p.replace('aria-label="ddtv-pointer-live"', 'aria-label="ddtv-pointer-test"').replace('data-ddtv-channel="live"', 'data-ddtv-channel="test"').replace(`data-ddtv-product="${liveId}"`, `data-ddtv-product="${testId}"`));
}
function check(h, base, where) {   // outside the pointer the file must equal the shop's copy
  const strip = (x) => x.replace(PTR, '');
  if (strip(h) !== strip(base)) fail(where + ': text outside the pointer changed');
}

const dpLiveBase = read('ecwid/backup-775209252-live-before-rev16.html');
const orLiveBase = read('ecwid/backup-831592302-live-before-rev16.html');
const dpLive = newTv(dpLiveBase, /botanic-dual-plush-tv-[0-9a-f]{20}\.js/, DP_TV, 'Dual Plush live');
const dpTest = asTest(dpLive, 775209252, 881185369, 'Dual Plush test');
const orLive = newTv(orLiveBase, /botanic-tv-[0-9a-f]{20}(?:-[0-9a-f]{20})?\.js/, OM.tv, 'Original live');
const orTest = asTest(orLive, 831592302, 876405767, 'Original test');
for (const [h, w] of [[dpLive, 'dp live'], [dpTest, 'dp test']]) check(h, dpLiveBase, w);
for (const [h, w] of [[orLive, 'or live'], [orTest, 'or test']]) check(h, orLiveBase, w);

/* loader v2.6: v2.5 as installed, with the Original test product allowed on the test channel */
const L25 = read('ecwid/CUSTOM-JS-FIELD-PASTE-v2.5-BOTH-LIVE.html');
const A = "'botanic':{p:'botanic-',l:[831592302],t:[]}";
if (L25.split(A).length !== 2) fail('loader v2.5: model line not found once');
const L26 = L25.replace(A, "'botanic':{p:'botanic-',l:[831592302],t:[876405767]}");

fs.rmSync(OUT, { recursive: true, force: true });
const put = (rel, body) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, body); return { file: rel, bytes: Buffer.byteLength(body), sha256: sha(body) }; };
const files = [];
files.push(put('site-loader/CUSTOM-JS-FIELD-PASTE-v2.6.html', L26));
files.push(put('botanic-dual-plush/1-TEST-881185369-product-description.html', dpTest));
files.push(put('botanic-dual-plush/2-LIVE-775209252-product-description.html', dpLive));
files.push(put('botanic-dual-plush/code/' + DP_TV, fs.readFileSync(R('dist', DP_TV))));
files.push(put('botanic-original/1-TEST-876405767-product-description.html', orTest));
files.push(put('botanic-original/2-LIVE-831592302-product-description.html', orLive));
files.push(put('botanic-original/code/' + OM.tv, fs.readFileSync(R('dist/original', OM.tv))));
/* the four fabric cubes (shared by both models), under the names the media host gives them */
for (const u of Object.values(cubeUrls())) { const n = u.split('/').pop(), src = R('assets/cover-cubes', n.replace(/-[0-9a-f]{20}\.webp$/, '.webp'));
  const b = fs.readFileSync(src); if (!n.includes(sha(b).slice(0, 20))) fail(n + ': hash differs'); files.push(put('media/cover-cubes/' + n, b)); }
/* the short guides (written in docs/release-rev16/, copied here so a rebuild never loses them) */
for (const [src, rel] of [['README.md', 'README.md'], ['botanic-dual-plush_README.md', 'botanic-dual-plush/README.md'], ['botanic-original_README.md', 'botanic-original/README.md']])
  fs.copyFileSync(R('docs/release-rev16', src), path.join(OUT, rel));
fs.writeFileSync(path.join(OUT, 'release-manifest.json'), JSON.stringify({ revision: 16, dualPlushTv: DP_TV, originalTv: OM.tv, files }, null, 2) + '\n');
for (const f of files) console.log(f.file.padEnd(72) + String(f.bytes).padStart(8) + '  ' + f.sha256.slice(0, 12));
console.log('built release/rev16');
