#!/usr/bin/env node
/* Revision 19 (Version 3 book): the release kit (nothing is published by this script).
   For each model: v3/release/<model>/code/ (the V3 television file and every picture it names, to go to media.divinedunlop.com/ddtv/),
   2-LIVE-<id>-product-description.html (the live description of the backup, with ONE change: the pointer's television file is the V3 file;
   the phone files, the assist file, the Standard Module and every word of the description are unchanged) and
   ROLLBACK-<id>-product-description.html (the backup itself, Revision 18, byte for byte).
   v3/release/release-manifest.json: sizes and sha256 of everything. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { MODELS } from '../src/models.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), V3 = path.join(HERE, '..');
const OUT = path.join(V3, 'release');
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const man = JSON.parse(fs.readFileSync(path.join(V3, 'dist/manifest.json'), 'utf8'));
function findDesc(o) {
  if (o && typeof o === 'object') {
    for (const [k, v] of Object.entries(o)) { if (k === 'description' && typeof v === 'string' && v.length > 1000) return v; const r = findDesc(v); if (r) return r; }
  }
  return null;
}
Object.keys(man.models).forEach((k) => fs.rmSync(path.join(OUT, k), { recursive: true, force: true }));   /* README.md stays */
const rel = { version: 3, revision: 19, built: new Date().toISOString(), models: {} };
for (const key of Object.keys(man.models)) {
  const M = MODELS[key], m = man.models[key], dir = path.join(OUT, key), code = path.join(dir, 'code');
  fs.mkdirSync(code, { recursive: true });
  const tv = fs.readFileSync(path.join(V3, 'dist', m.file));
  fs.writeFileSync(path.join(code, m.file), tv);
  const pics = [...new Set((tv.toString('utf8').match(/__BASE__(v3-[\w.-]+\.webp)/g) || []).map((s) => s.slice(8)))];
  pics.forEach((f) => fs.copyFileSync(path.join(V3, 'dist', f), path.join(code, f)));
  const backup = JSON.parse(fs.readFileSync(path.join(V3, 'backup', `product-${M.live}-before-v3.json`), 'utf8'));
  const desc = findDesc(backup); if (!desc) throw new Error('no description in the backup of ' + M.live);
  const old = path.basename(M.host.src);
  const ptr = desc.match(/<div id="ddtv-pointer"[^>]*>/);
  if (!ptr || ptr[0].split(old).length !== 2) throw new Error('the pointer of ' + M.live + ' does not name ' + old + ' exactly once');
  const neu = desc.replace(ptr[0], ptr[0].replace(old, m.file));
  if (neu.length - desc.length !== m.file.length - old.length) throw new Error('more than the pointer changed');
  fs.writeFileSync(path.join(dir, `2-LIVE-${M.live}-product-description.html`), neu);
  fs.writeFileSync(path.join(dir, `ROLLBACK-${M.live}-product-description.html`), desc);
  const picBytes = pics.reduce((n, f) => n + fs.statSync(path.join(code, f)).size, 0);
  rel.models[key] = {
    product: M.live, tv: m.file, tvBytes: tv.length, tvSha256: sha(tv), pictures: pics.length, pictureBytes: picBytes,
    replaces: old, description: { live: { bytes: Buffer.byteLength(neu), sha256: sha(neu) }, rollback: { bytes: Buffer.byteLength(desc), sha256: sha(desc) } },
    pointerBefore: ptr[0], pointerAfter: ptr[0].replace(old, m.file)
  };
  console.log(`${key}: ${m.file} + ${pics.length} pictures (${(picBytes / 1024).toFixed(0)} KB); description ${M.live}: pointer ${old} -> ${m.file}`);
}
fs.writeFileSync(path.join(OUT, 'release-manifest.json'), JSON.stringify(rel, null, 1));
