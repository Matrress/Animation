#!/usr/bin/env node
/* DDTV assist (Revision 15): the add-on that keeps the shop's selector within reach and asks a phone visitor to turn the phone sideways.
   One source (src/assist.js), published under both model prefixes because the site loader accepts a file only if its name starts with
   the model's prefix:  botanic-assist-<20 hex>.js  (Botanic Original)  and  botanic-dual-plush-assist-<20 hex>.js  (Botanic Dual Plush).
   Both files have identical bytes, so they carry the same 20-hex digest.   Usage: node build-assist.mjs */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src/assist.js');
const OUT = path.join(ROOT, 'dist');
const fail = (m) => { console.error('ASSIST BUILD STOPPED: ' + m); process.exit(1); };
const js = fs.readFileSync(SRC, 'utf8');

/* guards: this file may read the page and move the shop's own selector column; it may not talk to a network, run code from text, or reach orders */
const FORBIDDEN = [[/\beval\s*\(/, 'eval'], [/\bnew\s+Function\b/, 'new Function'], [/document\.write/, 'document.write'], [/\bfetch\s*\(/, 'fetch'], [/XMLHttpRequest/, 'XMLHttpRequest'],
  [/sendBeacon/, 'sendBeacon'], [/localStorage/, 'localStorage'], [/document\.cookie/, 'cookie'], [/\bimport\s*\(/, 'dynamic import'], [/Ecwid\.(Cart|OrderConfirmation)/, 'Ecwid cart or order API'], [/\.submit\s*\(/, 'form submit']];
FORBIDDEN.forEach(([re, n]) => { if (re.test(js)) fail('forbidden pattern in assist.js: ' + n); });
if (/\.click\s*\(/.test(js)) fail('assist.js must never click the shop\'s buttons for the visitor');
try { execFileSync(process.execPath, ['--check', SRC], { stdio: 'pipe' }); } catch (e) { fail('syntax error: ' + String(e.stderr || e.message).split('\n')[0]); }

const sha = crypto.createHash('sha256').update(js).digest('hex');
const h20 = sha.slice(0, 20);
const names = [`botanic-assist-${h20}.js`, `botanic-dual-plush-assist-${h20}.js`];
names.forEach((n) => { if (!/^[a-z][a-z0-9-]{0,45}-[0-9a-f]{20}\.js$/.test(n)) fail('name does not match the loader pattern: ' + n); fs.writeFileSync(path.join(OUT, n), js); });
fs.readdirSync(OUT).filter((f) => /-assist-[0-9a-f]{20}\.js$/.test(f) && !names.includes(f)).forEach((f) => fs.unlinkSync(path.join(OUT, f)));   // only the current pair stays
fs.writeFileSync(path.join(OUT, 'assist-manifest.json'), JSON.stringify({ built_from: 'src/assist.js', sha256: sha, bytes: Buffer.byteLength(js), files: names }, null, 2) + '\n');
console.log(`built ${names.join(' + ')} (${(Buffer.byteLength(js) / 1024).toFixed(1)} KB)`);
