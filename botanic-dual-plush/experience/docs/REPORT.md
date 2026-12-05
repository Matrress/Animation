# Botanic Dual Plush Experience TV: отчет

## Revision 02 – Final Design Polish & Product Intelligence (5 декември 2026 г.)

**Builds:**

- TV: `dist/botanic-dual-plush-tv-77740b5f322835ea11d0.js` (591 KB).
- Phone: непроменен, `botanic-dual-plush-phone-ab802c51a38cbcbe9843.js`.
- Описание: `ecwid/description.html` (17 422 знака; сочи новия TV файл).

**Пълният регистър по задачи:** `docs/REGISTER-REV02.md`.

**Накратко:**

- Двата горни панела са по-светли. Активният бутон има отблясък. Елипсата е махната. Изборите на Size и Depth са в шоколадовия диапазон.
- Нова инженерна визуализация по оригиналния SVG: дълбочини, твърдости, калъфи, товари, двете 7-зонови ядра. Тя следва избора на клиента.
- Всяка тема започва с Dual Plush ("Dual Plush first. General technology second."). Нови са панелите What To Expect, Why Two Not Three, Sitting And Lying, Cloud Comfort и Two Cores.
- Custom Made е последна подкатегория. 1 056 е проверено срещу нативните опции.
- Синята 7-зонова снимка (A024) не се показва; ресурсът е запазен.
- Филмите:
  - Вече вървят в Live Preview.
  - A001 стартираше късно заради индекса в края на файла. Faststart копие под ново име е в bridge PR #113.

**Функционални проверки (E2, живата тестова страница):**

- 5 опции в двете посоки; цена £1 753.
- Phone: £877, Review, без overflow.
- 10 бутона в 2 реда.
- Съгласието работи както преди.

**Стъпки на собственика:**

1. Merge на bridge PR #113 (TV Rev02, phone, изрязаната снимка, faststart филмът).
2. Ново одобрение за запис в Ecwid за описанието на тестовия продукт, за версия `2ea36f68…` (staged upload `b76b604d1ee9da74a4f8cafc765706d5`). Bridge-ът отказва preview с "Product changed since approval"; изтеклото одобрение не е използвано. **Не прилагайте** по-старите uploads `59d7e0b7…`, `d7cd583d…` и `9e61dea4…`: сочат към bundles, които няма да бъдат публикувани.
3. Решения по O1, O2, O3, O5 (`CONFLICTS.md`).
4. Проверка на реални устройства (E4).

Търговска миграция не е правена. Merge по PR #113 или PR #10 не е правен.

---

# Development Revision 01 (предишен отчет)

**Продукти:**

- Тестов: 881185369.
- Референтен: Botanic Original 876405767, непроменен.
- Търговски: 775209252, непроменен, без миграция.

**Builds:**

- `dist/botanic-dual-plush-tv-6e40f284cf97d988c3e8.js` (563 KB).
- `dist/botanic-dual-plush-phone-ab802c51a38cbcbe9843.js` (80 KB).
- `ecwid/description.html` (17 429 знака, sha256 `e18b0f31…cdcc245`).

**Проверено:** 5 декември 2026 г. на живата тестова страница. Bundles се подават от теста (E2/E3); в описанието на магазина не е записвано нищо.

## 1. Какво е направено

- **Наследяване първо.** TV и phone се извличат от хеш-проверените bundles на Botanic с asserted patches. Build-ът спира, ако котва се премести или се появи текст от Original: 16 + 7, 24/26 cm, "two mattresses", kg извън 60/95.
- **Окончателните решения C1–C10** са приложени. Подробности в REGISTER.md и CONFLICTS.md.
- **Phone TV (нов, задължителен).** Size → Depth → Firmness Mix → Covers (материя, после Cover Finish) → Review.
  - Без поле за тегло или ръст.
  - Трите микса показват състав, препоръчителен диапазон и как работи комбинацията.
  - Тук се избира, тук се добавя в количката. Традиционните менюта са на един бутон разстояние.
- **TV:**
  - 4 стъпки и Review: "Step 4 of 4 · Covers", после "Review".
  - Covers е на два етапа, с done card ("Change fabric" / "Change Cover Finish").
  - Нито един избор не се сменя автоматично.
  - Луната в Review е 30 px. Водят конфигурацията, визуализацията на системата и цената.
- **Навигация:**
  - 2 реда, 10 бутона.
  - Един бутон QUALITY: Overview, Warranty & Durability, условията, Certificates & Standards, Origin & Manufacturing.
  - Delivery 20 days е малък чип.
  - WHY DUAL PLUSH? има sheen микроанимация, която спира при reduced motion.
- **Съдържание:**
  - Двата стълба: Natural Product и Custom Made.
  - 7 части WHY по веригата need → principle → solution → benefit → selection.
  - Custom Made 1 056 с трите слогана.
  - 7 зони без kg, ролята на топера и Stretching Effect.
- **Традиционна страница:** описанието е обновено. Съдържа диапазони в kg и st, 18 + 5 / 20 + 8, Quality (15 г., 50 дни, 20–25 г. отделно), 7-те зони и pointer към двата нови файла.

## 2. Синхронизация и цена

Ecwid остава единственият търговски източник на истина. TV-то и телефонът задават собствените селекти на Ecwid и четат обратно цената на Ecwid.

| Проверка | Резултат |
|---|---|
| TV → 5 нативни опции (1440×900) | ✔ всяка вярна; цена £1 753 и на двете места |
| Shop → TV (Cover Finish сменен в Ecwid) | ✔ TV-то следва |
| Phone → 5 нативни опции (390×844) | ✔ всяка вярна; цена £877 и на двете места; Review с 4 реда; без overflow |
| £0 като цена | ✔ никъде; преди размер стои "—" |
| Live Preview (симулирано): Add to Bag през TV-то | ✔ симулираната количка; лицето "Go to Checkout"; не се създава поръчка |

## 3. Цветове (мокъпа)

| Елемент | Цвят |
|---|---|
| Фон | #D7D5C4 |
| Explore панел | #908C62 |
| Explore бутони | #646245, бял текст |
| Активна линия | #CACA4A |
| Select & Buy панел | #666145 |
| Select & Buy бутони | #4B4732 (рамка #5C5943) |
| Header | #383626 |
| Rail | #EFF0E7 / #666145 |
| Текстова карта | #FCFAF8 |
| Медия | #C3BFAA / видео #8E8364 |
| Your Selection | #4B4732, бели карти |
| CTA | #A7A93B |
| Шрифт | Само Chillax, премерен bold |

Скрийншотите на Revision 01 са заменени с `docs/screenshots/rev02-*`.

## 4. Анализ

- Изключен по подразбиране. Праща само при `window.__ddtvAnalytics === true` и съгласие в банера на Ecwid.
- Нови събития:
  - `ddtv_review_view`.
  - `ddtv_purchase_handoff`: hand-off към бутона на Ecwid, не conversion.
  - Cover Finish като група в `ddtv_selection_change`.
  - Phone layer-ът със `ddtv_surface = phone`.
- Тест на съгласието:
  - 0 изпратени без съгласие.
  - 1 със съгласие.
  - Нито едно ново след отказ.
- Никакви телесни данни, никакви стойности на избора, никакви собствени bag, checkout или purchase събития.

## 5. Ресурси и инфраструктура

- **Bridge PR #113** (`Matrress/divine-siteground-bridge`): три нови имена – TV, phone и изрязаната снимка. Нищо на Botanic не се презаписва. След merge публикацията тръгва през workflow-а на DDTV.
- **Описанието** е в private staging на bridge-а (upload `59d7e0b7fd4c2866d971f566f386e6ec`, sha `e18b0f31…`).
  - Preview-то отказва с "Product changed since approval". Изтеклото одобрение не е използвано.
  - **Не прилагайте** по-старите staged uploads `d7cd583d…` и `9e61dea4…`: сочат към bundles, които няма да бъдат публикувани.
- **Live Preview:** artifact "Dual Plush Live Preview".
  - Реалните TV и phone builds върху симулирана Ecwid страница.
  - Режими: TV, Phone и Standard page.
  - Количката е безопасна и всичко симулирано е отбелязано.
  - Без филми и без Chillax, понеже хостовете им са недостъпни от preview-то.

## 6. Самопроверка (WP11): намерено и поправено

- В Phone build-а беше останал текст на Original ("Three heights"): заменен с данните на Dual Plush.
- Phone-ът не броеше Cover Finish за избран: правилото selNow вече брои 5 опции.
- `keyFeatures` липсваше: грешката "filter of undefined" е оправена.
- Текстът за комбинирания комфорт се скриваше: оправен.
- Броячът на стъпките в TV ("Step X of 5"): вече "Step 4 of 4", после "Review".
- Етикетите в мини-визуализацията на Your Selection се режеха: махнати.
- Галерията на standard view показваше A034/A035 с "two mattresses": махнати.
- Гаранционните условия носеха "2 cm = над 12 %" от Original: процентът е задържан (O2).
- Описанието вече не показва снимка A035; Quality е отделна секция.

## 7. Отворени точки и стъпки на собственика

1. **Merge на bridge PR #113.** Публикува трите файла.
2. **Ново одобрение за запис в Ecwid** за тестовия продукт 881185369, за конкретната версия `e18b0f31…`. След това се прилага staged upload `59d7e0b7…`. Pointer-ът е на канал `test`, така че TV-то виждат само посетители с `?ddtv=test`.
3. **Решения:** O1 (бележката "over 120 kg" в Ecwid), O2 (2 cm / процент), O3 (A002 като mp4). Вижте CONFLICTS.md.
4. **E4:** проверка на реални iPhone и iPad след публикуването.
5. **Търговската миграция** не е извършена. Пакетът е в MIGRATION.md и иска отделно одобрение.
