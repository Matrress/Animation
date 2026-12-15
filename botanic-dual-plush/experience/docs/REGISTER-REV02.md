# Регистър на резултатите: Revision 02 (Final Design Polish & Product Intelligence)

**Обхват:**

- Тестов продукт 881185369.
- Botanic Original 876405767 и търговският продукт 775209252 не са пипани.

**Builds:**

- `dist/botanic-dual-plush-tv-77740b5f322835ea11d0.js` (591 KB).
- Phone: `botanic-dual-plush-phone-ab802c51a38cbcbe9843.js`, непроменен.

**Ниво на доказателство:**

| Ниво | Значение |
|---|---|
| E1 | Live Preview (симулирана Ecwid страница) |
| E2 | Живата тестова страница, с bundle-а, подаден от теста |
| E4 | Реални устройства (не е проверено тук) |

**Ред на изпълнение:** 03 → 01 → 07 → 02 → 04/08 → 15 → 10–14 → 09 → 06 → 05 → проверки.

| # | Промяна | Къде | Как е проверено | Остава |
|---|---|---|---|---|
| 01 | Explore панел #BDBFAA, Select & Buy панел #B8B499 (по image 1). Бутоните остават #646245 и #4B4732. Етикетите са тъмни (#2F2D21). Чипът Delivery е тъмен бутон. Rail-ът остава тъмномаслинен | `src/theme.css` (`--panel`, `--nav`, `--rail`) | Скрийншоти 1440×900 и 820×1180 (E1) | — |
| 02 | Същият бавен отблясък като WHY DUAL PLUSH? минава по АКТИВНИЯ бутон в Explore, в Select & Buy и в rail-а. Зависи от състоянието (`aria-current`), не от hover. WHY запазва зеления акцент и своя sheen. Изключва се при `prefers-reduced-motion` | `src/theme.css` (`dpSheenBg`) | CSS правилото и reduced-motion блокът са в bundle-а; визуално (E1) | Анимацията не личи на статичен скрийншот |
| 03 | Причина: наследеното `.ctc` (`bottom:10px; left:50%; translateX`) плюс моето `top` разтягаше пилюлата във вертикална елипса. Нулирани са `bottom`, `left`, `transform` и `height`; пилюлата стои върху рамката. Проверени са Size, Depth, Firmness, Covers (fabric) и Cover Finish | `src/theme.css` (`.mixcard .ctc`, `.fincard .ctc`, `.cosmos .ctc`) | Скрийншоти на петте вида карти (E1) | — |
| 04 | Нов параметричен инженерен SVG (`isoSvg`) по геометрията на оригиналния `Dual Plush icon .svg`: горната страна L-B-R-F, заоблените ъгли и по-късите далечни страни. Реални дебелини 18 + 5 / 20 + 8. Порите и тонът следват твърдостта. Separate Covers (два контура, процеп, два ципа) срещу One Shared Cover (един контур). Надписи с водещи линии и коти. Ползва се в Depth, Firmness, Cover Finish, Review, Your Selection, WHY и всички нови Dual Plush панели. Следва реалния избор на клиента | `src/views.dp.js` (`isoSvg`, `sysSvg`) | Скрийншоти на всяка стъпка и на Review (E1) | — |
| 05 | Причини: (1) artifact-ът пуска само собствени файлове, а preview build-ът пропускаше mp4; (2) A001 е с индекса в края на файла. Филмите вече са в preview-то, след преглед кадър по кадър. A001 върви като faststart копие под ново име (DDTV job в bridge PR #113); оригиналът не е пипан. A002 остава само в YouTube | `preview/build-preview.mjs`, `src/content.mjs` (`VIDEOS`), `assets/dual-plush-main-loop-faststart.mp4`, `test/video.cjs` | E1: и шестте филма с `readyState 4`. E2: оригиналът е `readyState 0` на 6-ата секунда; faststart копието е `readyState 4` на 7-ата | Merge на PR #113 (публикува faststart файла). A002 не може да се вгради (външен плейър) |
| 06 | Броят е проверен срещу нативните опции: SIZE има 23 избора, единият е "For More Options CONTACT US" (изключен); combinations = 0. Резултат: 22 × 2 × 3 × 4 × 2 = 1 056 (без Cover Finish: 528). Custom Made е ПОСЛЕДНАТА подкатегория на Discover ("Custom Made: 1,056"). Числото стои веднъж в заглавието и веднъж в доказателството. Големият дублиран надпис и третият слоган са махнати. Стълбът Custom Made е с равна тежест, но с визуализация вместо число | `src/content.mjs` (`DISCOVER_PANELS`, `PILLARS`, `CUSTOM`, `IGNITION`), `customView` | Build-ът спира, ако произведението ≠ 1 056 или има combinations. Скрийншот (E1) | — |
| 07 | Семействата Size, размерите и картите Depth са в тъмния шоколадов диапазон. Разграничени са фон (маслинен), бутон (#4B4732 → #3E3B29), заглавие (#FFFEF7), вторичен етикет (74 % ivory), активно състояние (лайм рамка) и потвърдено (#2C2A1E) | `src/theme.css` | Скрийншоти Size и Depth (E1) | — |
| 08 | Опростени схеми с два правоъгълника остават в компактните места: phone layer-а и малките двойки в WHY. Основната визуализация навсякъде другаде е перспективната | `phone.views.js`, `sysSvg({ flat: true })` | Phone flow (E2) | — |
| 09 | A024 (синята 7-зонова снимка) е махната от галерията; на мястото ѝ в Support е A015. Ресурсът остава в `MEDIA` и в библиотеката. Информацията ѝ (зони, концентриран и разпределен товар) е изобразена наново | `src/content.mjs` (`GALLERY`) | Проверка в DOM: 0 срещания на A024 (E1) | Останалите снимки са без промяна; нови изрязвания не са правени |
| 10 | Comfort / What To Expect е преписан за Dual Plush: "Lighter Comfort. Greater Adaptation. Preserved Support." Отговаря на 4-те въпроса. Визуализацията е с маркиран топер | `DP_FIRST.comfort` | Скрийншот (E1) | — |
| 11 | Benefits започва с "Two Close Firmnesses, Engineered Together". Нов панел "Why Two Firmnesses, Not Three?": пример Firm + Medium, без трети Soft слой, принципът и "In fairness". Визуално сравнение 2 срещу излишен трети слой (пунктирно, "not needed"). Без атаки и без цифри | `DP_FIRST.benefits` | Скрийншот (E1) | — |
| 12 | Support започва с "Lighter Feel Does Not Mean Less Support". Панел седене срещу лежане с визуализация на товара. Панел за ролята на Dunlop латекса с граница "not a medical promise". Принципът "съди легнал" е наследен от Botanic | `DP_FIRST.support` | Скрийншот (E1) | — |
| 13 | Adaptation започва с "Cloud Comfort, Regulated From Below": матракът винаги е по-твърд от топера; Support Mattress / Comfort Topper. Фразата "The lower layer supports. The upper layer adapts." е подзаглавие в Comfort, Support и Adaptation, без да се повтаря на един екран | `DP_FIRST.adaptation` | Скрийншот (E1) | — |
| 14 | 7-Zone започва с "Two Cores. One Coordinated 7-Zone System.": две 7-зонови ядра в разглобен изглед, номерирани зони 1–7, Stretching Effect. Заглавието "One core. Seven calibrated responses." е заменено. Без 14 зони, без "двойна опора", без числа | `DP_FIRST.zones`, `ZONES_DP` | Скрийншот (E1) | Вижте CONFLICTS C11 |
| 15 | Всяка тема от Explore (Comfort, Benefits, Support, Adaptation, 7-Zone, Ventilation, Hypoallergenic, Quality) започва с панел за Dual Plush: функция → защо е важно → как работи → какво означава, с визуализация. Общото съдържание на Botanic следва непроменено. В Comfort наследеният "What To Expect" е преименуван на "Latex Comfort In General" | `src/content.mjs` (`DP_FIRST`), `build.mjs` (`dpFirst`), `dpfView` | Скрийншоти; заглавията на темите са сменени (E1) | — |

## K: интегрирани проверки

| # | Проверка | Резултат |
|---|---|---|
| K1 | Дизайн | Скрийншоти `docs/screenshots/rev02-*` (desktop, tablet, phone) |
| K2 | Използване на SVG | Перспективният SVG е във всяка визуализация на системата освен компактните |
| K3 | Медия | Филмите: E1 6/6; E2 A001 faststart. A024 не се показва |
| K4 | Йерархия | 8 теми започват с Dual Plush |
| K5 | Точност | 1 056 е проверено от build-а. Нови инженерни стойности няма. Диапазоните са C1 |
| K6 | Функции | E2, 1440×900: 5 нативни опции, £1 753 на двете места, shop → TV. Phone 390×844: £877, Review с 4 реда, без overflow, без поле за тегло. Tour: 10 бутона в 2 реда плюс чипа. Съгласие: 0 без, 1 със, нито едно ново след отказ |
| K7 | Корекционен цикъл | Поправени са: Custom Made (4 пъти 1 056 на екран), надписите на SVG (застъпване), пилюлата върху името на микса, текстът в картите Depth, таблетното подреждане |
