#!/usr/bin/env node
/* Revision 17: one folder per model with complete, ready-to-paste files (after build-tv2.mjs).
   Bases are the Revision 16 descriptions as the shop stores them today (release/rev16/<model>/2-LIVE-<id>.html). Changes in each:
   - the pointer line names the new television file (the approved Experience TV of 12 Dec);
   - Dual Plush only: the description's films no longer download with the page (preload="none", the preview loop's autoplay is kept
     as data-ddtv-autoplay and switched on when the Standard view is opened). Original's description already waits (preload="none").
   Usage: node make-release-rev17.mjs */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const R = (...p) => path.join(ROOT, ...p);
const read = (p) => fs.readFileSync(R(p), 'utf8');
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const fail = (m) => { console.error('STOP: ' + m); process.exit(1); };
const OUT = R('release/rev17');
const MAN = JSON.parse(read('dist/tv2/manifest.json'));
for (const m of Object.values(MAN)) for (const f of [m.tv, m.std]) if (!f.includes(sha(fs.readFileSync(R('dist/tv2', f))).slice(0, 20))) fail(f + ': the name does not match its content');

const PTR = /<div id="ddtv-pointer"[^>]*>/g;
function pointerOf(h, where) { const m = h.match(PTR); if (!m || m.length !== 1) fail('exactly one pointer expected in ' + where); return m[0]; }
function newTv(h, oldRe, name, where) { const p = pointerOf(h, where); if ((p.match(oldRe) || []).length !== 1) fail(where + ': one television file expected in the pointer'); return h.replace(p, p.replace(oldRe, name)); }
function asTest(h, liveId, testId, where) {
  const p = pointerOf(h, where);
  for (const s of ['aria-label="ddtv-pointer-live"', 'data-ddtv-channel="live"', `data-ddtv-product="${liveId}"`]) if (!p.includes(s)) fail(where + ': pointer lacks ' + s);
  return h.replace(p, p.replace('aria-label="ddtv-pointer-live"', 'aria-label="ddtv-pointer-test"').replace('data-ddtv-channel="live"', 'data-ddtv-channel="test"').replace(`data-ddtv-product="${liveId}"`, `data-ddtv-product="${testId}"`));
}
function quietFilms(h) {   // only the <video ...> opening tags change
  let n = 0;
  const out = h.replace(/<video\b[^>]*>/g, (t) => { n++; return t.replace(/ autoplay=""/, ' data-ddtv-autoplay=""').replace(/ preload="(auto|metadata)"/, ' preload="none"'); });
  return { out, n };
}
function check(h, base, where, films) {
  const strip = (x) => x.replace(PTR, '').replace(films ? /<video\b[^>]*>/g : /(?!)/g, '<video>');
  if (strip(h) !== strip(base)) fail(where + ': text outside the pointer' + (films ? ' and the film tags' : '') + ' changed');
}

const dpBase = read('release/rev16/botanic-dual-plush/2-LIVE-775209252-product-description.html');
const orBase = read('release/rev16/botanic-original/2-LIVE-831592302-product-description.html');
const q = quietFilms(newTv(dpBase, /botanic-dual-plush-tv-[0-9a-f]{20}\.js/, MAN.dp.tv, 'Dual Plush live'));
if (q.n !== 6) fail('Dual Plush: six films expected, found ' + q.n);
const dpLive = q.out, dpTest = asTest(dpLive, 775209252, 881185369, 'Dual Plush test');
const orLive = newTv(orBase, /botanic-tv-[0-9a-f]{20}(?:-[0-9a-f]{20})?\.js/, MAN.bo.tv, 'Original live'), orTest = asTest(orLive, 831592302, 876405767, 'Original test');
if (/<video\b(?![^>]*preload="none")[^>]*>/.test(orLive)) fail('Original: a film without preload="none"');
for (const [h, w] of [[dpLive, 'dp live'], [dpTest, 'dp test']]) check(h, dpBase, w, true);
for (const [h, w] of [[orLive, 'or live'], [orTest, 'or test']]) check(h, orBase, w, false);

fs.rmSync(OUT, { recursive: true, force: true });
const files = {};
function put(rel, body) { const p = path.join(OUT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, body); files[rel] = { bytes: Buffer.byteLength(body), sha256: sha(Buffer.from(body)) }; }
for (const [m, dir, live, test, liveId, testId] of [['dp', 'botanic-dual-plush', dpLive, dpTest, 775209252, 881185369], ['bo', 'botanic-original', orLive, orTest, 831592302, 876405767]]) {
  put(dir + '/code/' + MAN[m].tv, read('dist/tv2/' + MAN[m].tv));
  put(dir + '/code/' + MAN[m].std, read('dist/tv2/' + MAN[m].std));
  put(dir + '/1-TEST-' + testId + '-product-description.html', test);
  put(dir + '/2-LIVE-' + liveId + '-product-description.html', live);
  put(dir + '/README.md', [
    '# ' + (m === 'dp' ? 'Botanic Dual Plush' : 'Botanic Original') + ' — Ревизия 17',
    '',
    'Одобреният на 12 декември Experience TV (екрани ' + (m === 'dp' ? 'D01–D10, R2' : 'O01–O11, R1') + ').',
    '',
    '- `code/' + MAN[m].tv + '` — TV файлът (' + Math.round(MAN[m].tvBytes / 1024) + ' KB). Зарежда се с указателя в описанието.',
    '- `code/' + MAN[m].std + '` — стандартният модул (рисунки и избирачи, ' + Math.round(MAN[m].stdBytes / 1024) + ' KB). Зарежда се **само** при „Standard view“.',
    '- `1-TEST-' + testId + '-product-description.html` — цялото описание за тестовия продукт.',
    '- `2-LIVE-' + liveId + '-product-description.html` — цялото описание за живия продукт (иска отделно одобрение).',
    '',
    'Спрямо Ревизия 16 се сменя само ' + (m === 'dp' ? 'редът‑указател и отварящите тагове на шестте видеа (preload="none"; автоматичното пускане на краткия филм остава като data-ddtv-autoplay и се включва при „Standard view“).' : 'редът‑указател (видеата в описанието вече чакат с preload="none").'),
    'Всичко останало е байт по байт текстът, който магазинът пази днес.',
    ''].join('\n'));
}
put('README.md', [
  '# Ревизия 17 — одобреният Experience TV за двата модела',
  '',
  'Всеки файл е цял и готов за копиране. Зареждащият код на сайта не се сменя (v2.5 на живо и v2.6 в `ecwid/` приемат новите имена).',
  '',
  '## Ред на работа (само след „Публикувай“)',
  '1. Публикуване на четирите файла от `*/code/` на media.divinedunlop.com/ddtv/ (мостът).',
  '2. Проверка, че четирите файла отговарят с правилния хеш.',
  '3. `2-LIVE-…` в живите продукти Dual Plush 775209252 и Original 831592302, както при Ревизия 16. Собственикът реши на 12 декември (13:02): без тестови продукти, всичко в живите модели. Файловете `1-TEST-…` остават само като резерва; тестовите продукти са изключени.',
  '',
  '## Връщане назад',
  'Описанията на Ревизия 16 са в `release/rev16/*/2-LIVE-*.html`; старите TV файлове остават публикувани.',
  '',
  'Контролни суми: `release-manifest.json`.',
  ''].join('\n'));
fs.writeFileSync(path.join(OUT, 'release-manifest.json'), JSON.stringify({ revision: 17, built: MAN, files }, null, 1) + '\n');
console.log('release/rev17 written:', Object.keys(files).length, 'files');
