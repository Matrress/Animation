#!/usr/bin/env node
/* Revision 18: one folder per model with complete, ready-to-paste files (after build-tv2.mjs).
   Bases are the Revision 17 descriptions, which are byte for byte what the live products hold since 12 Dec
   (release/rev17/<model>/2-LIVE-<id>.html). The only change in each: the pointer line names the new television file.
   The standard files are unchanged from Revision 17 (same names, already published), so only the two TV files are new.
   Live products only: the owner decided on 12 Dec (13:02) to drop the test products.
   Usage: node make-release-rev18.mjs */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const R = (...p) => path.join(ROOT, ...p);
const read = (p) => fs.readFileSync(R(p), 'utf8');
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const fail = (m) => { console.error('STOP: ' + m); process.exit(1); };
const OUT = R('release/rev18');
const MAN = JSON.parse(read('dist/tv2/manifest.json'));
const PREV = JSON.parse(read('release/rev17/release-manifest.json')).built;
for (const m of Object.values(MAN)) for (const f of [m.tv, m.std]) if (!f.includes(sha(fs.readFileSync(R('dist/tv2', f))).slice(0, 20))) fail(f + ': the name does not match its content');
for (const k of ['dp', 'bo']) {
  if (MAN[k].std !== PREV[k].std) fail(k + ': the standard file changed; Revision 18 publishes the television files only');
  if (MAN[k].tv === PREV[k].tv) fail(k + ': the television file is the Revision 17 one');
}

const PTR = /<div id="ddtv-pointer"[^>]*>/g;
function pointerOf(h, where) { const m = h.match(PTR); if (!m || m.length !== 1) fail('exactly one pointer expected in ' + where); return m[0]; }
function newTv(h, oldName, name, where) {
  const p = pointerOf(h, where);
  if (p.split(oldName).length !== 2) fail(where + ': the pointer does not name ' + oldName);
  return h.replace(p, p.replace(oldName, name));
}
function check(h, base, where) { if (h.replace(PTR, '') !== base.replace(PTR, '')) fail(where + ': text outside the pointer changed'); }

const sets = [
  ['dp', 'botanic-dual-plush', 'Botanic Dual Plush', 775209252],
  ['bo', 'botanic-original', 'Botanic Original', 831592302]];
fs.rmSync(OUT, { recursive: true, force: true });
const files = {};
function put(rel, body) { const p = path.join(OUT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, body); files[rel] = { bytes: Buffer.byteLength(body), sha256: sha(Buffer.from(body)) }; }
for (const [m, dir, title, liveId] of sets) {
  const base = read('release/rev17/' + dir + '/2-LIVE-' + liveId + '-product-description.html');
  const live = newTv(base, PREV[m].tv, MAN[m].tv, title + ' live');
  check(live, base, title + ' live');
  put(dir + '/code/' + MAN[m].tv, read('dist/tv2/' + MAN[m].tv));
  put(dir + '/2-LIVE-' + liveId + '-product-description.html', live);
  put(dir + '/README.md', [
    '# ' + title + ' — Ревизия 18',
    '',
    '- `code/' + MAN[m].tv + '` — новият TV файл (' + Math.round(MAN[m].tvBytes / 1024) + ' KB).',
    '- `2-LIVE-' + liveId + '-product-description.html` — цялото описание за живия продукт ' + liveId + '.',
    '',
    'Спрямо Ревизия 17 се сменя само името на TV файла в реда‑указател (' + PREV[m].tv + ' → ' + MAN[m].tv + ').',
    'Стандартният модул остава `' + MAN[m].std + '` (вече публикуван). Всичко останало е байт по байт текстът, който магазинът пази днес.',
    ''].join('\n'));
}
put('README.md', [
  '# Ревизия 18 — механизъм на избора, типография и ключови думи (двата модела)',
  '',
  'Всеки файл е цял и готов за копиране. Зареждащият код на сайта не се сменя.',
  '',
  '## Ред на работа (само след „Публикувай“)',
  '1. Публикуване на двата TV файла от `*/code/` на media.divinedunlop.com/ddtv/ (мостът).',
  '2. Проверка, че двата файла отговарят с правилния хеш.',
  '3. `2-LIVE-…` в живите продукти Dual Plush 775209252 и Original 831592302 (без тестови продукти, по решение от 12 декември).',
  '',
  '## Връщане назад',
  'Описанията на Ревизия 17 са в `release/rev17/*/2-LIVE-*.html`; TV файловете на Ревизия 17 остават публикувани.',
  '',
  'Контролни суми: `release-manifest.json`.',
  ''].join('\n'));
fs.writeFileSync(path.join(OUT, 'release-manifest.json'), JSON.stringify({ revision: 18, built: MAN, previous: PREV, files }, null, 1) + '\n');
console.log('release/rev18 written:', Object.keys(files).length, 'files');
