#!/usr/bin/env node
/* Botanic Original, Revision 16. The live Original television (the working file on media.divinedunlop.com, vendored and
   hash-checked in source/original-live/) gets the owner's Revision 16 changes from src/rev16.mjs, the same source as Dual Plush.
   The live file is never edited or overwritten: the result is a NEW file, dist/original/botanic-tv-<20 hex>.js.
   The phone file of the Original does not change in this revision (it is listed again, unchanged). */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { applyRev16 } from './src/rev16.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const fail = (m) => { console.error('BUILD STOPPED: ' + m); process.exit(1); };
const SRC = path.join(ROOT, 'source/original-live/botanic-tv-af9d80109740d85ef30c-af9d80109740d85ef30c.js');
const SRC_SHA = 'af9d80109740d85ef30c3424d1f50220f0aceeebee176e70c246b3cffafbe731';
const PHONE = 'botanic-phone-cd8c94a488659b020a61-cd8c94a488659b020a61.js', ASSIST = 'botanic-assist-3f5ab7988e7a3cab56fe.js';

const src = fs.readFileSync(SRC, 'utf8');
if (crypto.createHash('sha256').update(src).digest('hex') !== SRC_SHA) fail('the live Original television is not the reviewed one (sha256 differs)');
let js;
try { js = applyRev16(src, 'botanic'); } catch (e) { fail(e.message); }
try { new Function(js); } catch (e) { fail('the bundle does not parse: ' + e.message); }
/* guards: the Original's own facts stay; no Dual Plush text slipped in */
for (const t of ['Dual Plush', 'Safe Mix', 'Power Mix', 'Light Mix']) if (js.includes(t) && !src.includes(t)) fail('Dual Plush text in the Original: ' + t);
for (const t of ['Balanced Comfort', 'Premium Deep Comfort']) if (!js.includes(t)) fail('Original option text missing: ' + t);

const fhash = crypto.createHash('sha256').update(js).digest('hex').slice(0, 20);
const dir = path.join(ROOT, 'dist/original');
fs.mkdirSync(dir, { recursive: true });
fs.readdirSync(dir).filter((f) => /^botanic-tv-[0-9a-f]{20}\.js$/.test(f)).forEach((f) => fs.unlinkSync(path.join(dir, f)));
const name = 'botanic-tv-' + fhash + '.js';
fs.writeFileSync(path.join(dir, name), js);
fs.writeFileSync(path.join(dir, 'build-manifest.json'), JSON.stringify({
  model: 'botanic', revision: 16, tv: name, bytes: Buffer.byteLength(js), sha256: crypto.createHash('sha256').update(js).digest('hex'),
  phone: PHONE, assist: ASSIST, source: { file: path.relative(ROOT, SRC), sha256: SRC_SHA }, products: { live: 831592302, test: 876405767 }
}, null, 2) + '\n');
console.log('built dist/original/' + name + ' (' + Math.round(Buffer.byteLength(js) / 1024) + ' KB)');
