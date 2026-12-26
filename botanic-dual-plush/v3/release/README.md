# Botanic — Ревизия 19.1, пакет (Ревизия 19.1 ПУБЛИКУВАНА на 15 дек 2026; сменя само TV файла спрямо 19)

Всеки файл е цял и готов. Loader-ът на сайта (v2.6) не е сменян. Телефонната версия и assist файловете не са сменяни.
Ecwid опциите, цените и размерите не са сменяни.

## Какво е публикувано
- `botanic-dual-plush/code/` → media.divinedunlop.com/ddtv/ (мост PR #132): `botanic-dual-plush-tv-r19-919cc6674289f355745d.js` + 43 снимки.
- `botanic/code/` → media.divinedunlop.com/ddtv/ (мост PR #133): `botanic-tv-r19-0e9187afa3293b08f1e7.js` + 43 снимки (7 общи).
- Всеки файл е проверен на сървъра по sha256 (`release-manifest.json`).
- `2-LIVE-775209252-product-description.html` → Dual Plush; `2-LIVE-831592302-product-description.html` → Original; и двете
  проверени байт по байт. Единствената промяна спрямо Ревизия 18 е името на TV файла в pointer-а.

## Връщане назад (за минута)
`ROLLBACK-*-product-description.html` е описанието на Ревизия 18 байт по байт. Файловете на Ревизия 18 остават на сървъра,
така че връщането е само поставяне на ROLLBACK описанието през моста: upload ticket → curl качване → verify → preview с
`snapshot_sha256` от `ecwid_get_product` → apply с `APPLY_PRODUCT_<id>`. Мостът пази и свое резервно копие при всеки запис:
`product-775209252-13acf3413a00c115b0d4ef1b.json`, `product-831592302-ac375951513820eecf118649.json`.

## Поддръжка
Промяна → `node v3/build-v3.mjs` → `node v3/tools/release-v3.mjs` → тестовете (`v3/test/*.cjs`) → нови медийни задачи в моста
(имената са `<stem>-<sha20>`, нищо не се презаписва) → ново описание само с новия pointer.

## Ревизия 19.1 (селект модулите)
- Нови са само двата TV файла: `botanic-dual-plush-tv-r19-0ae4c46949c8b3b770cf.js` и `botanic-tv-r19-0adf05a108dc8be804a3.js` (мост PR #134). Снимките са същите.
- `2-LIVE-*` описанията сочат новите файлове. Връщане към Ревизия 19: `rollback-r19/ROLLBACK-R19-*`. Връщане към Ревизия 18: `ROLLBACK-*` в папката на модела.

## Ревизия 19.4 (ПУБЛИКУВАНА 16 дек 2026: мост PR #137, описание 775209252 = 2-LIVE, 70/70 на живо)
- `botanic-dual-plush/code/` съдържа новия `botanic-dual-plush-tv-r19-1bde06c82d14362fec1d.js`; снимките са същите. Original: без промяна.
- `botanic-dual-plush/2-LIVE-775209252-product-description.html` сочи новия файл; `botanic/2-LIVE-831592302-…` е живото описание.
- Живото сега (19.3): `rollback-r193/ROLLBACK-R193-*` (sha f8a5c6fd…, e2a2218e…) — и резервно копие, и връщане.

## Ревизия 19.5 (Dual Plush, картинката със слоевете)
Пакет в `release/botanic-dual-plush-r195/` (виж `docs/STATE.md`). Обновява само TV файла и описанието на 775209252; Original не е докоснат. Връщане: `ROLLBACK-775209252-product-description.html` там.

## Ревизия 19.6 (17 дек 2026, четири продукта)
Пакети: `botanic-dual-plush-r196/` (код + 2-LIVE + ROLLBACK = 19.5), `botanic-r196/` (код, 2-LIVE 831592302 само с нов pointer, ROLLBACK = предишното живо), `bio-comfort/release/bio-r1217/` (2-LIVE + ROLLBACK за 644897086 и 775209253). Всичко е приложено през моста (ticket -> verify -> preview -> apply, readback байт по байт). Виж `docs/STATE.md`.

## Ревизия 19.7 (17 дек 2026, DP + двата Bio)
Пакети: `botanic-dual-plush-r197/` (2-LIVE + ROLLBACK = 19.6 за 775209252), `bio-comfort/release/bio-r197/` (2-LIVE + ROLLBACK за 644897086 и 775209253). Само нови pointer-и; медиите през мост PR #144. Original не е сменян. Виж `docs/STATE.md`.
## Ревизия 19.8 (17 дек 2026, DP + двата Bio)
Пакети: `botanic-dual-plush-r198/` (2-LIVE + ROLLBACK = 19.7 за 775209252), `bio-comfort/release/bio-r198/` (2-LIVE + ROLLBACK за 644897086 и 775209253). Само нови pointer-и; медиите през мост PR #145. Original не е сменян. Виж `docs/STATE.md`.
## Ревизия 19.9 (19 дек 2026, само Botanic Dual Plush)
Пакет: `botanic-dual-plush-r199/` (2-LIVE + ROLLBACK = 19.8 за 775209252). Само нов pointer; медията през мост PR #151. Виж `docs/STATE.md`.
## Ревизия 19.10 (20 дек 2026, само Botanic Dual Plush)
Пакет: `botanic-dual-plush-r1910/` (2-LIVE + ROLLBACK = 19.9 за 775209252). Само нов pointer; медията през мост PR #152. Виж `docs/STATE.md`.

## Ревизия 19.11 (25 дек 2026, само Botanic Dual Plush)
Пакет: `botanic-dual-plush-r1911/` (2-LIVE + ROLLBACK = предишното живо описание с pointer `a1b5848928b233b54151`, sha `8067a224…`, за 775209252). Нов pointer `botanic-dual-plush-tv-r19-b9d675dc7ab700f664c2.js`; медията през мост PR #171. ВАЖНО: живият файл е надграден от други сесии (wording → certificates); 19.11 е добавена ВЪРХУ него (три точкови вмъквания, виж `docs/STATE.md`), не от чист build. Ecwid backup `product-775209252-4fb043220232050589735915.json`.
