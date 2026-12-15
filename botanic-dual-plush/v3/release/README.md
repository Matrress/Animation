# Botanic — Ревизия 19, пакет за публикуване (НЕ е публикуван)

Всеки файл е цял и готов. Loader-ът на сайта (v2.6) не се сменя: приема новите имена `…-tv-r19-<hash>.js` без промяна.
Телефонната версия и assist файлът не се сменят. Ecwid опциите, цените и размерите не се сменят.

## Ред на работа (само след „Публикувай“)
1. Качване на всичко от `botanic-dual-plush/code/` и `botanic/code/` на media.divinedunlop.com/ddtv/ (TV файл + картинки `v3-*.webp`).
2. Проверка, че всеки файл отговаря с размера и sha256 от `release-manifest.json`.
3. Проверка, че сегашното описание на продукта е още `ROLLBACK-*` (на 15 дек е проверено: съвпада байт по байт и за двата).
4. `2-LIVE-775209252-product-description.html` → Dual Plush (775209252); `2-LIVE-831592302-product-description.html` → Original (831592302).
   Единствената промяна спрямо сегашното описание е името на TV файла в pointer-а (`pointerBefore` → `pointerAfter` в манифеста):
   - Dual Plush: `botanic-dual-plush-tv-f3c9dc7b2d171318b5aa.js` → `botanic-dual-plush-tv-r19-<hash>.js`
   - Original: `botanic-tv-98b1fc000afb7b52177f.js` → `botanic-tv-r19-<hash>.js`
5. Проверка на живата страница: десктоп, iPad вертикално и хоризонтално, Safari (Overview с видео, една тема с клип, избор, Classic View).
   Add to Bag/checkout само с тестова поръчка, ако собственикът реши.

## Връщане назад (за минута)
`ROLLBACK-*-product-description.html` е сегашното описание (Ревизия 18) байт по байт. Файловете на Ревизия 18 остават на сървъра,
така че връщането е само поставяне на ROLLBACK описанието.
