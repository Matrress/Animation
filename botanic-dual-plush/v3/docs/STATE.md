# Botanic Experience — работен файл (състояние, решения, тестове)

Последна актуализация: 16 дек 2026. **На сайта: Ревизия 19.4 на Dual Plush** (Owner Review V3, публикувана 16 дек; Original е на 19.3) (цветовата система от референта, филмите винаги на екрана без бутон, Dual Plush без реда за Cloud Comfort; 16 дек; преди нея 19.2) на двата живи продукта (Dual Plush 775209252, Original 831592302),
публикувана на 15 дек по одобрението на собственика. Loader v2.6 непроменен. Връщане към Ревизия 18: `release/*/ROLLBACK-*.html`
през моста (ticket → verify → preview → apply); файловете на Ревизия 18 са още на сървъра. Пълният отчет: `docs/REV19-REPORT.md`.

Публикуване на медия: мостът `Matrress/divine-siteground-bridge`, `.ddtv/media-inbox/<job>/{payload.b64,job.ready.json}`,
`filename` = `<stem>.<ext>` → сървърът го пази като `<stem>-<sha256[:20]>.<ext>`; JS иска `code_confirmation`. Сливането в main пуска
workflow-а. Описанието в Ecwid: `expected_sha256` на preview/apply е **отпечатъкът на продукта** (`snapshot_sha256` от
`ecwid_get_product`), не хешът на HTML-а. Хостът на медията връща 202 HTML на директни (не-браузърни) заявки от Playwright;
проверявай байтовете през страницата или с curl.

## Ревизия 19.1 (15 дек 2026, селект модулите по бележките от iPad)
Инструкция „Tap … to select it“ на всяка стъпка; плочки-бутони за размер; тъмни цветни бутони за височина и твърдост (всеки със свой цвят и кант);
текстурите на платовете от Ревизия 18; двете рисунки на финиша на Dual Plush (FIN от публикувания файл на Ревизия 18, `build-v3.mjs` `fin18`);
цяла снимка в Your Selection (`selCut`). Мост PR #134 (само двата TV файла). Отчет: `docs/REV19-REPORT.md` §6. Тестове: функции 183, оформление 361.

## Какво е Ревизия 19
- Interactive View по книгите V3 (Dual Plush 295 стр., Original 215 стр.), архитектурата е от Bio Comfort BC06.
- Стартов екран = Overview с микро-видеото на модела (DP: V1, 5 сек; Original: V0, 12 сек), без звук, пуска се, когато се вижда,
  и едва след като снимките на първия екран са заредени. Старата стартова анимация (ignition) не се пуска.
- Автоматичен избор както в Ревизия 18: DP — теглото избира Mix; Original — тегло + ръст избират твърдостта
  (DDFirmnessCore); 0,9 сек след писането; клиентът може да избере друго. Extra Firm на Original = връзка към специалния модел.
- Цената на всяка опция идва от текста на опцията в магазина („Included“ / „+ £x“, с промоцията, ако има). Нищо не се смята отделно.
- Размерите: 22-та на магазина (същите като в книгите) + „Contact Us / More Sizes“; „Custom Made to Order / 22 Sizes“ е видимо.
- Research & Sources: страницата с доказателствата от книгите, отваря се от темата Off-Gassing с „Read the Studies“.
- Постоянни подзаглавия: Original „Custom 100% Organic Latex Mattress“, Dual Plush „Custom 100% Organic Latex Mattress &
  Latex Topper“; „Custom Made to Order“ в Overview, първата тема, всяка стъпка на избора и резюмето.
- Таблет вертикално: собствена композиция 1166 единици (меню на втори ред, Your Selection под екрана), текстът ~35% по-голям.
- Classic View = страницата на магазина със Стандартния модул на Ревизия 18, непроменен. Телефонът: непроменен.

## Файлове
- `src/engine.js`, `src/engine.css` — двигателят. `src/models.mjs` — разликите между моделите.
- `tools/dump-v3.py`, `tools/extract-v3.py` — PDF книгите → `source/<model>/book.json` + картинки.
- `build-v3.mjs` — сглобява `dist/<model>-tv-r19-<hash>.js` (начало и хост от Ревизия 18, проверени по хеш).
- `preview/` — симулиран магазин (опции и цени от снимката на Ecwid, `?promo=15`). Без поръчки.
- Тестове: `test/v3-preview.cjs` (функции), `test/v3-media.cjs` + `tools/media-frames.py` (видео), `test/v3-layout.cjs`
  (оформление), `test/v3-live.cjs` (живата страница с подменен TV файл и сравнение с Ревизия 18), `test/v3-prod.cjs` (живата
  страница след публикуване, нищо подменено; Add to Bag и количка, после изпразване).
- `tools/release-v3.mjs` — пакетът `release/`. `backup/` — пълни копия на двата живи продукта преди V3.

## Решения
| # | Тема | Решение |
|---|------|---------|
| K1 | Автоматичен избор | По указанието от 15 дек: логиката на Ревизия 18 (V3 стр. 293 казваше обратното; указанието на собственика има предимство). |
| K2 | Заглавия | Title Case по V3. |
| K4 | Размери | **Поправка:** по-рано погрешно написах „книгата 29 размера, магазинът 23“. Проверено: книгите и магазинът имат еднакви 22 размера + Contact Us. Нищо не се добавя в Ecwid. |
| K5 | Цени по опции | Показват се, взети от текста на опциите на магазина (както Ревизия 18, но живо, не от записани числа). |
| K6 | Research | Екран „Research & Sources“ от страницата на книгите; без отделен главен раздел. |
| K7 | Таблет вертикално | Собствена композиция (виж горе). |
| K8 | Original Extra Firm | Връзка към Orthopaedic Coconut Core; никога не се избира автоматично. |

## Тестове — виж `docs/REV19-REPORT.md` (числата и какво остава за истинско устройство)


## Ревизия 19.3 (публикувана 16 дек 2026; връщане към 19.2: `release/rollback-r192/`)
Цветова система от референта на собственика (Original: #42423A / #FBFBEF / лайм #AFC153 ≤10%, тъмен избор, Add to Bag зелен); филмите са фигурата и вървят сами, без бутон и без зареждане (постери + топло зареждане); Dual Plush без реда за Cloud Comfort. Тестове: виж `docs/REV19-REPORT.md`. Мост PR #136; живи страници 70 / 70.

## Ревизия 19.4 (16 дек 2026) — публикувана (PR #137, описание 6bbfa508…, 70/70 на живо)
Owner Review V3 на Dual Plush: 17 маршрута в `src/content-r194.mjs` (`applyAmendments` след `applyContent`), маршрут 29 задържан.
`R194_OFF=1 node build-v3.mjs` възпроизвежда публикуваната 19.3 байт по байт. Сравнение: `node tools/diff-r194.mjs <base-dp> <base-bo> docs/REV194-DIFF.md`.
Всички тестове минават. Релийз китът е готов (`release/`), връщането към 19.3 е в `release/rollback-r193/`.
Езиково правило (постоянно): `docs/MULTILINGUAL.md`; след всяко build: `node tools/i18n-extract.mjs` (английски мастър + покритие в `i18n/`;
преводите са частни, в `i18n/locales/`, който git игнорира — това хранилище е публично).

## Ревизия 19.5 (ПУБЛИКУВАНА 16 дек 2026, само Botanic Dual Plush: картинката със слоевете)
Искане на собственика: разглобената картинка на Dual Plush (6 слоя) в TV модула и в Стандартния модул, по-добра, обяснителна, интерактивна, с надписи,
които се превеждат (текст до картинката, отделно и в галерията).
- **Картинката без текст**: `tools/clean-layers-r195.py` маха от PNG-то заглавието, пилюлата, надписите, скобата и чиповете (бяха в растера, само на английски);
  остават само слоевете (994 x 740, webp + миниатюра). `source/botanic-dual-plush/media-r195/`.
- **Един източник на думите**: `src/layers-r195.mjs` (заглавие, подзаглавие, 6 слоя, 2 групи, 5 чипа, бутони). TV го чете през `build-v3.mjs`
  (затова `tools/i18n-extract.mjs` го вижда: DP 1027 -> 1051 низа, 9664 -> 9857 думи; всички 13 езика остават на 0%, преводите са частни),
  Classic View се генерира от същия обект (`tools/release-layers-r195.mjs`).
- **Interactive View**: A Closer Look 08 „How Is Dual Plush Built?“ (маркери 01-06, слоят се осветява при hover/фокус/докосване заедно с точката в списъка и обратно;
  скоби „Latex Topper / Latex Mattress“, 5 чипа, бутон към „Why Just Two Components?“), 13-а снимка в галерията (в края, номерата не са мръднали; решетката става
  по-гъста при повече от 12 снимки), нов бутон „See All Six Layers“ в реда на „What Goes into Your Latex Mattress?“. Двигателят е общ с Original, но новият код е неактивен там
  (`s.layers` го няма); файлът на Original на сайта НЕ е променян и не е публикуван наново.
- **Classic View** (описание 775209252): блок „How Is Dual Plush Built?“ в началото на „Why Dual Plush?“, само CSS (`:has`, hover/focus/докосване), без script, input и hash връзки;
  13-и слайд в карусела. Файл на TV: `botanic-dual-plush-tv-r19-b469a5fa01609ed0f887.js`; картинки `v3-layers-86c99605ab4451d48555.webp`, `v3-layersth-901fb027d849f49bb7cd.webp`.
- Пакет: `release/botanic-dual-plush-r195/` (code/, 2-LIVE, ROLLBACK = описанието на Ревизия 19.4 байт по байт, release-manifest.json). Мост PR #142. Описание: sha256 `f67f50fc...1101c`
  (163 043 знака), предишно `d7b8cc8a...` (първа версия на блока, заменена в рамките на деня: надписите на групите се застъпваха на телефон), преди това `6bbfa508...` (19.4).
- **Връщане назад**: качи `ROLLBACK-775209252-product-description.html` през моста (ticket, verify, preview, apply); файловете на 19.4 са още на сървъра.
- Тестове: `test/v3-layers.cjs` 91/91 (TV на 3 размера, галерия, ред, Classic View на 1000/700/390 px), `v3-layout.cjs` 391/391, `v3-prod.cjs` 35/35 на живо, 9/9 на живо за новото.
  `v3-preview.cjs`: 9 проверки A3-A5 (филмът на превюто) не минават в тази среда и за двата модела, без връзка с промяната (филмите не се зареждат от пясъчника).
  HawkScan не е пускан (няма ключ).

## Ревизия 19.6 (ПУБЛИКУВАНА 17 дек 2026: Botanic Dual Plush, Botanic Original, Bio Comfort, Bio Comfort Dual Plush)
Искане на собственика (осем точки, 17 дек). Общият двигател `src/engine.js` е един за DP и Original, затова UI промените са и в двата файла; съдържанието на Original НЕ е променено (английско заключено), описанието му се сменя само по pointer.
- **Галерия (всички модели)**: единична снимка със странични Prev/Next, лента с миниатюри (текущата с `on`/`aria-current`), Enlarge Photo, Read About It и „Continue Your Selection ›“. Клик върху снимка в ред/фигура (`.fig[data-gi]`, чип „Gallery“) отваря галерията; в Bio фигурите отварят галерията на собствения си въпрос (`q.qa.gallery`).
- **DP**: „Custom Made to Order“ махнато от Discover (Original го запазва). **Dual Plush Concept**: нов раздел (study 7) със 4 избора - Topper Cover (слоеве 1+3), Latex Topper Core, Mattress Cover (4+6), Latex Mattress Core; същата картина в Combined Comfort (компактна, `layerCompact()`), `src/layers-r195.mjs` е единственият източник на думите.
- **Бутон към превю модула**: Classic View на DP „Compact Module“ -> „Interactive View“ (Bio вече го има; Original не е пипан - заключен).
- **Botanic**: „Explore Deeper“ е контурен бутон с тъмен диск (`.fb.ed`).
- **Bio Comfort / Bio Comfort Dual Plush**: логото е махнато от TV (шапка, study, Overview), на негово място е името на модела (`NAME` от заглавието на hero), с място за горния текст.
- **Точка 4 (превю филмът горе)**: в Overview филмът вече е горната картина, Discover „Meet the Botanic Dual Plush“ ползва същия плейър - без промяна. Долната лява снимка е на раздел Comfort.
- **Не е направено**: стрелки/лента в Classic каруселта (изисква скрипт или hash връзки - съзнателно избегнато).
- Файлове: DP `botanic-dual-plush-tv-r19-cb17e7ff4fefecbff09d.js`, Original `botanic-tv-r19-b9a0584311b6209d4f76.js`, Bio Comfort `bio-comfort-tv-9d94784d6b88765c6ff9.js`, Bio Dual `bio-comfort-dual-plush-tv-6bf0d1a5c5877501e96b.js`. Мост PR #143.
- Описания (изцяло байт-по-байт проверени): DP `d531179f…` (163 966 знака; връщане `release/botanic-dual-plush-r196/ROLLBACK-*` = 19.5), Original `2f7c18ca…` (само pointer; връщане `release/botanic-r196/ROLLBACK-831592302-*`), Bio Comfort `2aecbb6a…` и Bio Dual `40c13e81…` (само pointer; връщане `bio-comfort/release/bio-r1217/ROLLBACK-*`).
- Тестове: `v3-layout` 391/391, `v3-r196` 196/196 (`v3-layers.cjs` е заместен от него), `v3-walk` 1209 екрана без проблем, `v3-clips` 134/0, Bio `tv.test` 151/151 за всеки модел + `tv-r1217` 28/28, на живо `v3-prod` (DP и Original) всичко ok и количката празна; Bio pointer-ите са на живо. `v3-preview`: A3-A5 (филмът на превюто) не минават в тази среда (филми не се зареждат) - без връзка. HawkScan не е пускан (няма ключ).
- i18n: DP 1048 низа / 9836 думи, Original 761 / 6263, UI 71; 13 езика на 0%, без остарели низове; преводите са частни.

## Ревизия 19.7 (ПУБЛИКУВАНА 17 дек 2026: DP, Bio Comfort, Bio Comfort Dual Plush; мост PR #144)
Искане на собственика (17 дек, две съобщения). Botanic Original НЕ е публикуван: промяната в общия двигател е изключена за него (`DP`), живият му файл остава `botanic-tv-r19-b9a0584311b6209d4f76.js`.
- **Home икона + име към началото (само двата Dual Plush)**: малка заоблена икона с къщичка в шапката на всеки TV екран (`.hmb`), името също води към Overview (`{k:'home'}`). В Classic View хостът (`src/host-home.mjs`, `patchHostHome`, само за Dual модели) слага иконата първа в `#bdp-bar` и прави заглавието `#bdp-top .dd-title` връзка; клик -> TV на Overview. Описанията не се пипат за това (само pointer).
- **DP**: превю филмът (`#pvv`) се върти постоянно (`loop`); Original пази еднократното пускане.
- **Bio Comfort**: голямото заглавие вече не повтаря името - текстът на собственика „Dunlop Latest Technology Organic Latex Mattress with Innovative Design for More Adaptation and More Lightweight Comfort“ (удебелени ключови думи), под него кратък технически текст (`HERO` в `bio-comfort/src/content.mjs`).
- **Bio Comfort Dual Plush**: „Bio Comfort Organic Innovation + Latex Topper for Fine Tuning in One System for Healthy Sleep“ в три подредени реда (част, + част, резултат под тънка линия), под тях два реда с етикети MATTRESS / TOPPER. Колоната е 500u над прехода на снимката; нищо не се реже на 4 размера.
- **Капсулата (Comfort, двата Bio)**: плоска мента, очертана точно по скрийншота на собственика (`extract()`), без натрупване на слоеве.
- Файлове: DP `botanic-dual-plush-tv-r19-63f343b969fa388624a8.js`, Bio Comfort `bio-comfort-tv-6be9907ab287e0729e6f.js`, Bio Dual `bio-comfort-dual-plush-tv-5d19689982484871326c.js`.
- Описания (байт по байт): DP `892d41c9…` (връщане `release/botanic-dual-plush-r197/ROLLBACK-*` = 19.6), Bio Comfort `757a1954…`, Bio Dual `f83f5efd…` (връщане `bio-comfort/release/bio-r197/ROLLBACK-*` = 19.6). Резервни копия и на моста.
- Тестове: `v3-layout` 391/391, `v3-r196` 196/196, нов `v3-r197` 30/30, Bio `tv.test` 302/302 (двата модела), `tv-r1217` 28/28, нов `tv-r1219` 38/38; на живо `v3-prod` DP 35/35 (количката празна), Home/име/Classic проверени на трите страници, Original без Home и без цикъл. `v3-preview`: само известните A3-A5 (филмите не се зареждат в пясъчника, и при Original). HawkScan не е пускан (няма ключ).
- i18n (`tools/i18n-extract.mjs`): DP 1048 низа / 9836 думи, Original 761 / 6263, UI 71 - същите числа, без нови низове за превод; 13 езика на 0%, без остарели. Манифестът сочи и локално прекомпилирания Original (`d316…`), който не е публикуван (съдържанието е същото).
## Ревизия 19.8 (ПУБЛИКУВАНА 17 дек 2026: DP, Bio Comfort, Bio Comfort Dual Plush; мост PR #145)
Искане на собственика (17 дек, две макети на Welcome екрана на двата Bio). Botanic Original НЕ е публикуван, живият му файл остава `botanic-tv-r19-b9a0584311b6209d4f76.js`.
- **Bio Welcome по макетите, с текста им дума по дума**: шапка „Bio Comfort“ + ред „Advanced Dunlop Technology“ (`HEADER_SUB`); заглавие „Dunlop Latex Mattress“ / „Latex Mattress + Latex Topper“ на един ред, подзаглавие, абзаци (Dual: два блока Mattress / Topper под тънка линия) - `HERO` в `bio-comfort/src/content.mjs`. Лентата „100% Organic Latex“ с малка снимка (`assets/home-latex-tapping.webp`, изрязана от макета), нов ред под нея; Comfort картата с кикер „Our Most Breathable Latex Mattress“ и текста на собственика; Your Selection: „Custom made to order“ (Dual: удебелено „Mattress and topper included“ над него) - `src/models.mjs`.
- **Въздушната струя**: в снимката с капсулата (Comfort таб) - мек светъл ореол, ветрило от 7 линии от вертикалния канал нагоре и светли импулси, които се движат по тях (`airflow()` в `bio-comfort/src/engine.js`, CSS `.xair .afl`). При „намалено движение“ импулсите се скриват, линиите остават.
- **Home икона**: вече я няма на Welcome/началния екран (там води самата тя), има я на всеки друг TV екран и в Classic View. Важи за Bio Comfort (ново), Bio Comfort Dual Plush и Botanic Dual Plush. Хостът `src/host-home.mjs` вече работи и с `#bp-bar` (Bio Comfort).
- Файлове: DP `botanic-dual-plush-tv-r19-8d04c045e06d9a8922b5.js`, Bio Comfort `bio-comfort-tv-037fbc71dbcd76d78797.js`, Bio Dual `bio-comfort-dual-plush-tv-7f606473725405c74082.js`; снимка `bio-comfort[-dual-plush]-2b98264dc10eeafd6c27.webp`.
- Описания (байт по байт): DP `d6eb3c20…` (връщане `release/botanic-dual-plush-r198/ROLLBACK-*` = 19.7), Bio Comfort `662c2644…`, Bio Dual `9700fc97…` (връщане `bio-comfort/release/bio-r198/*/ROLLBACK-*` = 19.7). Резервни копия и на моста.
- Тестове: `v3-layout` 391/391, `v3-r196` 196/196, `v3-r197` 30/30, Bio `tv.test` 302/302, `tv-r1217` 28/28, `tv-r1219` 56/56; на живо: `v3-prod` DP 35/35 (количката празна); трите страници - нов пакет, без 404, Welcome без Home, друг екран с Home и връщане, Classic View с Home -> TV; Original непроменен. Грешката „Uncaught (in promise)“ идва от блокирани външни скриптове и я има и на непроменения Original. HawkScan не е пускан (няма ключ).
- i18n: DP 1048 / 9836, Original 761 / 6263, UI 71 - без промяна, 13 езика на 0%.
## Ревизия 19.9 (ПУБЛИКУВАНА 19 дек 2026, само Botanic Dual Plush; мост PR #151)
Искане на собственика (19 дек): само Botanic Dual Plush, нищо друго. Точка 3 от съобщението му беше празна (текстът свършваше на „3“) - не е правена.
- **Галерията**: снимките не изпълваха прозореца. Мрежата от 13 снимки е на три реда (4 + 4 + 5) през целия прозорец, всяка плочка е колкото позволява прозорецът (преди 86u височина на снимка, сега до ~190u); всяка снимка е мащабирана до рамката си, цяла и центрирана - в мрежата, сама (`.gm`) и увеличена (`.bgi`). Снимка №11 „Open-Cell Ventilation“ е само 405 x 205 пиксела в източника: сега запълва рамката си, но е по-мека; добре е да се даде по-голям оригинал. CSS само с клас `.dp` (двигателят слага `dp` на кореновия елемент за Dual Plush) - Original не се променя.
- **Watch the Full Film**: едно натискане отваря екрана с филма вече пуснат от YouTube (`go()` добавя `play:1` за DP) - без постер и без второ натискане „Play the Full Film“. Натискането е жестът, който позволява пускане със звук. Close Film връща където е бил клиентът. Original пази постера (D1 в `v3-preview.cjs` е разделен: DP очаква iframe, Original - без).
- Файл: `botanic-dual-plush-tv-r19-bef9e494a102831e8c40.js`; описание (байт по байт) `73cc3511…`, връщане `release/botanic-dual-plush-r199/ROLLBACK-*` (= 19.8, `d6eb3c20…`). Резервно копие и на моста.
- Тестове: нов `v3-r199` 22/22 (DP: мрежа 4+4+5 и всяка снимка запълва плочката си; всяка от 13 снимки запълва рамката сама и увеличена; един натиск = филм; Original непроменен), `v3-layout` 391/391, `v3-r196` 196/196, `v3-r197` 30/30, `v3-walk` ок; `v3-preview`: само известните A3-A5 (филмите не се пускат в пясъчника); на живо `v3-prod` DP 35/35 (количката празна, без поръчка и плащане; P4 вече приема филма в цикъл веднага след обръщане, P6 не натиска втори път „Play“ за DP). YouTube не е достъпен от пясъчника: проверено е, че iframe с `autoplay=1` се създава при първото натискане, не и самото възпроизвеждане на екран.
- i18n: без нови низове (1048 / 9836, Original 761 / 6263, UI 71), 13 езика на 0%.
