# Регистър на резултатите: Revision 03 (Engineering Drawings, New Gallery, Botanic Structure)

**Обхват:**

- Тестов продукт 881185369.
- Botanic Original 876405767 и търговският продукт 775209252 не са пипани.
- Нито един оригинален ресурс не е презаписан или изтрит. Новите снимки са адаптирани копия под нови имена.

**Builds:**

- TV: `dist/botanic-dual-plush-tv-3d1917ef3f79416f63d8.js` (624 KB).
- Phone: `botanic-dual-plush-phone-ab802c51a38cbcbe9843.js`, непроменен.
- Описание (стандартен модул): `ecwid/description.html`, 56 081 знака, sha `ee4260f8…`. Сочи новия TV файл.

**Ниво на доказателство:**

| Ниво | Значение |
|---|---|
| E1 | Live Preview (симулирана Ecwid страница) |
| E2 | Живата тестова страница, с bundle-а, подаден от теста |
| E4 | Реални устройства (не е проверено тук) |

| # | Промяна | Къде | Как е проверено | Остава |
|---|---|---|---|---|
| 01 | WHY › Between Firmnesses започва с инженерен чертеж на концепцията: топер и матрак в разглобен изглед, капаците отворени, водещи линии "Latex Topper · COMFORT FUNCTION · 100% natural latex" и "Latex Mattress · SUPPORT FUNCTION · 100% natural latex". Вдясно е снимката FRONT GENERAL PICTURE DUAL PLUSH (изрязана). Под тях е веригата в 4 стъпки и скалата Soft → Extra Firm с обяснение ("Firm → mattress · SUPPORT", "Medium → topper · COMFORT") | `src/views.dp.js` (`conceptSvg`, `scaleSvg`, `whyView`), `src/content.mjs` (`between.art = 'concept'`) | Скрийншот `rev03-desktop-between-concept.jpg` (E1) | — |
| 02 | Всички стари снимки са заменени с 13-те от Second Galeri (WebP, max 1 600 px; 4 с изрязан фон). Всяка тема и бутон има своя снимка (виж MEDIA.md). Тълкуване на неясната фраза: изрязаната снимка СТОИ до чертежа от точка 1, защото чертежът е нейното обяснение; в останалите части не се повтаря | `assets/dual-plush-g-*.webp`, `assets/gallery-rev03.json`, `src/content.mjs` (`GALLERY`) | Контактен лист на 13-те; в TV bundle-а и в описанието: 0 стари снимки на 775209252, 13 нови (E1) | Публикуване през DDTV (bridge PR #113, 13 job-а) |
| 03 | 7-Zone: зоновата схема на Botanic и нейният филм, текстът е до визуала, едро. Втората част (Zone Map) е зоновата карта | `DP_FIRST.zones` (`art: 'zonemap'`), `dpArt` | `rev03-desktop-7zone.jpg`, `rev03-desktop-7zone-map.jpg` (E1) | — |
| 04 | Стандартният модул следва структурата на Botanic Original: няма отделна главна снимка; галерия с плъзгане (точки, drag, lightbox) с 12-те снимки; секциите са групи с раздели. Главната снимка остава само за категориите | `build-description.mjs`, `source/botanic-description-style.css` (копие на Botanic стила, прецветено) | `rev03-standard-gallery.jpg`, `rev03-standard-sections.jpg` (E1). Описанието е качено и проверено в staging (upload `a2211a36…`) | Прилагането е отказано от preview-то: "Product changed since approval" (виж по-долу) |
| 05 | "Закон": текст вляво; вдясно инженерен чертеж и снимка. Важи за всяка Dual Plush част | `dpfView` (`.dpx`, `.dpt`, `.dps`, `.drow`) | Скрийншоти на всички теми (E1) | — |
| 06 | Ventilation: филм вместо скица | `DP_FIRST.ventilation` (`art: 'none'`, филм първи) | `rev03-desktop-ventilation.jpg` (E1) | — |
| 07 | Quality: грешната скица за дълбочината е махната, на нейно място е съответстваща снимка; сертификатите са по начина на Botanic; без сенки в нито една скица; филм в Overview и в Origin & Manufacturing; филмите са винаги първи в секцията | `DP_FIRST.quality` (`art: 'certs'`), `qualityView`, `certRow`, `isoSvg` (без shading), `build.mjs` (`video:'benefits'` за origin; `film` на първия панел) | `rev03-desktop-quality.jpg`, `rev03-desktop-origin.jpg` (E1); E2: филмът е `readyState 4` на 5-ата секунда | — |
| 08 | Firmness: напречен разрез с правоъгълници, слоевете са запълнени (пори по твърдостта), всеки слой е назован и обяснен ("Topper · Medium · COMFORT") | `flatSvg`, `mixVisual` (patch) | `rev03-desktop-firmness.jpg` (E1) | — |
| 09 | SVG ресурсите като смислени икони: иконата на собственика "Dual Plush icon .svg" е втората от петте причини (линия, `currentColor`) | `DPWICO` в `views.dp.js` | Скрийншот на landing (E1) | `ressources.svg` съдържа вградени растерни снимки, не чисти вектори; не е разглобяван |
| 10 | Пример 28 cm вместо 23 cm; дълбочина не се налага (без числа, докато клиентът не избере). Светли пергаментни карти, тъмно мастило, инженерни чертежи, причинно-следствен език, структуриран текст | `isoSvg` (20/8, `dim:false`), `PEN`, `.dsheet` | Скрийншоти (E1) | — |
| 11 | Confidence: имената на миксовете са в правоъгълниците. Combined Comfort е чертеж с молив 0,5 mm (тънки линии, без запълване със сянка) | `dpArt('mixes')`, `flatSvg({name})` | `rev03-desktop-confidence.jpg`, `rev03-desktop-combined.jpg` (E1) | — |
| 12 | Страницата се отваря на WHY: веднага филм и логиката на модела в 5 причини, бутони "See the concept drawn" и "Start your configuration" | `whylandView`, patch `landing`, `WHY.panels[0]` | `rev03-desktop-why-landing.jpg` (E1); tour на E2 започва от WHY | — |
| 13 | Без претрупване: текстът е разпределен в карти; галерията е с истински имена (включително Adjustable Beds) | `content.mjs` (имена в `GALLERY`), CSS | Скрийншоти (E1) | — |
| 14 | Концепцията и дизайнът са изчистени заедно: едно молив-перо за всички чертежи, един пергамент, една йерархия | `views.dp.js`, `theme.css` | Цялостен преглед на скрийншотите (E1) | — |

## K: интегрирани проверки

| # | Проверка | Резултат |
|---|---|---|
| K1 | Дизайн | `docs/screenshots/rev03-*` (desktop 1440×900 и стандартният модул) |
| K2 | Чертежи | Без сенки и без сянка под обекта; дебелина 1,5; пергамент; имена в правоъгълниците |
| K3 | Медия | 13 нови снимки; филмите първи; E2: A001 faststart `readyState 4` на 5-ата секунда |
| K4 | Йерархия | Страницата се отваря на WHY › The Concept |
| K5 | Точност | Нови инженерни стойности няма. 1 056 комбинации остава проверено от build-а. Дълбочината не се налага |
| K6 | Функции (E2, живата тестова страница) | 5 нативни опции, £1 753; tour: 10 бутона в 2 реда, чипът е на място; съгласие: 0 събития без, 1 със, нито едно ново след отказ; phone 390×844: £877, Review с 4 реда, без overflow |
| K7 | Корекционен цикъл | Поправени: икони (конфликт на имена), удебелен текст в причините, иконата на собственика (запълнена в черно), надписите на чертежа (застъпване), малките чертежи до снимките, tour-ът, sticky колоната в preview-то, стари снимки в preview-то |

## Staging на описанието

- Upload `a2211a36bce9bf3443efc1a372ae267c`, sha `ee4260f8db4cae9717e4f453997c00c135051a0e71c3131207fb9e9291258e04`: качено и проверено (`verify` = ok, `ecwid_modified` = false).
- Preview отказва: "Product changed since approval; get a fresh fingerprint". Не е заобиколено. Нужно е ново одобрение (нов отпечатък) за тестовия продукт, за да се приложи.

## Следваща стъпка

1. Merge на bridge PR #113 (след отделна техническа проверка и разрешение): публикува 13-те снимки и новия TV файл.
2. Нов отпечатък за одобрение на тестовия продукт 881185369, след това прилагане на staged описанието.
3. Проверка на реални устройства (E4).
