# Регистър на резултатите: Revision 04 (без дублажи, стандартен модул по Botanic, живи селектори)

**Обхват:**

- Тестов продукт 881185369.
- Botanic Original 876405767 и търговският продукт 775209252 не са пипани.
- Нито един оригинален ресурс не е презаписан или изтрит. Четирите изчистени изреза са нови адаптирани копия под нови имена (`<stem>-<sha20>.webp`).
- Глобален CSS/JS, Packlink и споделена инфраструктура не са пипани. PR #10 и PR #113 не са merge-нати.

**Builds:**

- TV: `dist/botanic-dual-plush-tv-dd8b5c56456e9c429ef1.js` (620 KB, 1 056 комбинации проверени от build-а).
- Phone: `botanic-dual-plush-phone-ab802c51a38cbcbe9843.js`, непроменен.
- Описание (стандартен модул): `ecwid/description.html`, 122 359 знака, sha `2db3e8ca…`. Сочи новия TV файл.

**Ниво на доказателство:** E1 = Live Preview (симулирана Ecwid страница с истинските TV/phone builds). E2/E4 не са правени в този кръг (виж "Следваща стъпка").

| # | Искане | Промяна | Къде | Как е проверено |
|---|---|---|---|---|
| 1 | Никога една и съща визуализация два пъти на един екран (карта ↔ информационен блок) | Картата (мини-галерията) прескача всяка снимка, която вече стои в информационния блок, и взима следващата свободна. Панелите с филм нямат втора снимка: филмът е опората. WHY › The Concept показва само филма. Hypoallergenic › Dual показва снимката с ръцете, картата остава с голите ядра. В стандартния модул всеки чертеж и всяка снимка под галерията се появяват най-много веднъж (build-ът го пази) | `src/patches.tv.mjs` (`mine unique`), `src/views.dp.js` (`dpfView`, `whylandView`), `src/content.mjs` (`hygiene.pic`), `build-description.mjs` (`ARTS`, `USED`) | Скрипт върху 11 екрана (Concept, Between, Comfort, Support Dual/Dunlop, Adaptation, 7-Zone, Ventilation, Benefits, Hypoallergenic, Quality): видимата снимка на картата ≠ снимката в блока, 0 съвпадения. Скрийншоти `rev04-tv-*-no-duplicate.jpg`. Правилото е записано и в паметта на проекта |
| 2 | Всеки бутон е отделен екран: текст + малък чертеж + различна опорна снимка; при филм опората е филмът | Правилото е запазено в TV-то, а стандартният модул го следва: текстът вляво, чертежът вдясно, снимка само където темата няма филм, филмът винаги първи | `dpfView`, `dpRow`, `topic()` | Скрийншоти (E1) |
| 3 | Стандартният модул по Botanic: селектът вдясно, текстът вляво; 3.2 селектът остава видим при скролване | Описанието следва реалната подредба на Ecwid при Botanic: текстът вляво (x158, w752), колоната на селекта вдясно (x909, w373) със `position: sticky` от собственото правило на Botanic. Грешното "preview-only" правило, което слагаше селекта отгоре, е махнато | `preview/shop.template.html`, Botanic стилът | Измерено в preview-то: sidebar `sticky`, на скрол 1 500 px стои на 16 px от горния край. `rev04-standard-top-layout.jpg` |
| 4 | Лента с всички теми на TV модула + бутон "back to top"; 4.1 галерията е по средата | `#bdp-bar` (sticky, два реда): Explore (Why, Discover, Comfort, Benefits, Support, Adaptation, 7-Zone, Ventilation, Hypoallergenic, Quality, Delivery) и Select & Buy (Size, Depth, Firmness, Covers, Custom Made) + "↑ Top" към галерията. Темата се отваря и се маркира. Галерията стои между тъмната текстова карта и колоната на селекта | `build-description.mjs`, `stdJump`/`stdScrollTo` в host слоя | Всеки скок оставя заглавието на секцията на 125 px (точно под лентата от 67 px); "Top" води на галерията. `rev04-standard-topic-bar.jpg` |
| 5 | При избор в селекта (напр. Firmness) темата на избора излиза на екран | При фокус или натискане на падащо меню в колоната: съответната секция се отваря, идва под лентата и светва | `stdFocus` (host слой), patch `std focus on/off` | За всичките 5 менюта (Size, Depth, Firmness, Covers, Cover Finish) секцията застава на 125 px и се отваря. `rev04-standard-focus-finish.jpg` |
| 6 | Size: същата схема като в TV; изборът сетва dropdown-а на Ecwid → Add to Bag | Picker по семейства (6) → размери (22). Изборът сетва нативния SIZE select (input + change), цената се обновява, Add to Bag работи. Двупосочно: смяна в dropdown-а прерисува picker-а | `stdPick('size')`, `setNative` | Special Small Double → нативно "Special Small Double 120x200 cm.", цена £1 148; Add to Bag → 1. `rev04-standard-size-picker.jpg` |
| 5 (втора) | Covers: четирите покривки в информационния блок, избор оттам; 5.1 cover finish също | Fabric picker (4 текстури) + блок `#bdp-finish` с двете схеми (Separate / One Shared) | `stdPick('cover')`, `stdPick('finish')` | Aloe Vera Blend + Separate Covers → нативните менюта сетнати. `rev04-standard-covers-picker.jpg`, `rev04-standard-finish-picker.jpg` |
| 6 (втора) | Depth: същото | Depth picker с двата чертежа на системата (23 / 28 cm) | `stdPick('depth')` | 28 cm → нативно "H -28 cm - 20 cm. Latex mattress + 8 cm", цена £1 348 |
| 7 | Цялата основна информация на TV в стандартния модул | Описанието се генерира от `ecwid/tv-content.json` (същите глави и панели като TV): всеки read/article, points, numerals, сертификати, зони, density, adjustable, cover care, cover warranty, подготовка, delivery journey, review flow. Текстовете на специалните TV екрани (prep, journey, cover care, cover warranty) са пренесени дословно | `build-description.mjs` (`panelBody`) | 89 секции/панела с id; описание 122 359 знака (беше 56 081) |
| 8 | Всички одобрени скици по теми | 20 живи чертежа, рисувани от TV кода в светлия DOM: concept, scale, layers, pairs, flow, precision, compare, sys-top/mat/sep, mixes, twothree, load, sys, zonemap, zones по зони, certs, разрез на капака, цип, регулируемо легло | `stdArt` (+ нови ключове `zonesdp`, `coverfit`, `zip`, `adjust`) | `arts 20/20` попълнени в preview-то, 0 празни |
| 9 | Collapse менюта; 9.1 отворени/затворени като Botanic Original | Firmness и Comfort са отворени `<section>` (както в Botanic); Why Dual Plush е отворен (концепцията); всички останали теми и всички "learn more" са затворени `<details>`. Скок от лентата или избор в селекта отваря нужната | `sec()`, `learn()` | Преглед в preview-то |
| 10 | Одобрените TV цветове в стандартния модул | Палитрата на TV (#383626, #4B4732, лайм #CACA4A, акцент #A7A93B, пергамент #FBF8EC) за лентата, picker-ите, избраното състояние, чертежите; Botanic стилът е прецветен от Rev03 | `EXTRA` CSS в `build-description.mjs` | Скрийншоти |
| 11 | Снимката в Comfort картата: без сянката-петно | Четирите изреза са генерирани наново от оригиналите: полупрозрачният сив ореол (alpha < 200) е махнат. Контактен лист на тъмен фон без петна | `assets/dual-plush-g-{adjustable,cutaway,covered,bare-cores}.webp`, `gallery-rev03.json` | `rev04-tv-comfort-no-duplicate.jpg` (картата с изчистения изрез) |
| — | Наследен бъг (от Botanic): всяко прерисуване в стандартния изглед връщаше страницата горе | `classic()` вече не скролва, ако страницата е била в стандартния изглед | patch `std no jump` | Смяна на dropdown на 6 000 px → остава на 6 000 px; избор в picker → позицията не се мени |

## K: интегрирани проверки

| # | Проверка | Резултат |
|---|---|---|
| K1 | Дубликати | TV: 0 съвпадения на 11 екрана. Стандартен модул: всеки чертеж 1×, всяка снимка под галерията 1× |
| K2 | Подредба | Текст вляво / sticky селект вдясно / галерия по средата; лента 67 px; скок → 125 px |
| K3 | Синхрон с Ecwid | 5 picker-а → 5 нативни менюта, цената £1 348, Add to Bag 1; двупосочно |
| K4 | Регресия на TV и phone | `lptest`: TV £1 242, състояние `90x190 / 28 / Extra Firm + Firm / 3 / 0`, Add to Bag през TV = 1; phone без грешки; 0 JS грешки |
| K5 | Точност | Нови инженерни стойности няма; 1 056 комбинации, проверени от build-а |
| K6 | Безопасност | Нищо не поръчва: picker-ите само сетват dropdown-а; preview-то има собствена симулирана чанта |

## Публикуване и staging

- **DDTV (bridge PR #113, без merge):** 5 нови job-а `ddtv-dual-plush-g-{adjustable,cutaway,covered,bare-cores}-rev04-20261206` и `ddtv-dual-plush-tv-rev04-20261206`. Всеки минава `read_manifest`. Публикуваните имена съвпадат със сочените от TV файла и описанието.
- **Live Preview:** artifact `8923e20d…`, версия `1796543875-f015`.
- **Описание:** upload `00a4c8f30229d0dd839a6a83b1dde2da`, sha `2db3e8ca679a43b12c111532732f22c466382a07d1f976d62f08b59882c7f33d`: качено и проверено (`verify` = ok, `ecwid_modified` = false). Preview отказва: "Product changed since approval; get a fresh fingerprint". Не е заобиколено.

## Следваща стъпка

1. Merge на bridge PR #113 (след отделна техническа проверка и разрешение): публикува изчистените изрези и новия TV файл.
2. Нов отпечатък за одобрение на тестовия продукт 881185369, след това прилагане на staged описанието (upload `00a4c8f3…`).
3. E2 на живата тестова страница: sticky лентата и sticky колоната на истинския Ecwid (ако родител на Ecwid има `overflow`, лентата ще скролва с текста; тогава се прави JS вариант), съгласие за анализи, phone. После E4 на реални устройства.
