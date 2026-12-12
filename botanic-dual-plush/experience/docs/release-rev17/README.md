# Ревизия 17 — одобреният Experience TV (12 декември) за Dual Plush и Original

Ревизия 16 приложи корекциите върху стария TV. Ревизия 17 внедрява **самия одобрен интерфейс**: екрани O01–O11, D01–D10, R1, R2 и таблет, заедно с корекциите от 12 декември.

## Какво е внедрено
- **Заглавна лента:** лого, Botanic Dual Plush / Original, Select & Buy, Experience TV, Standard view.
- **Лента Explore:** два реда теми и бутон All topics. All topics е индекс, от който всяка част се отваря директно.
  - **What to expect** е на мястото на 7-Zone и съдържа само комфорта: какво да очаквате, първия допир и опората.
  - **7-Zone** е подточка на Support и има отделен бутон в различен цвят (тюркоаз).
- **Лява колона:** частите на темата (A, B, C…) с „Reading now“ и прогрес „n of N parts“, плюс „Where you came from“ (R1).
- **Център:**
  - табове Quick answer и Full explanation;
  - именувани части като бутони и „Part n of N“;
  - локални бутони Previous / Next, Next question, Next topic;
  - „Open in <стъпка>“ с връщане „Back to …“ (R2).
- **Видео:** филмът на темата води първия отговор (Discover, Benefits, Adaptation, 7-Zone, Ventilation, Quality, Certifications, What to expect). При Discover има и бутон за целия филм в YouTube.
- **Дясна колона „Your selection“:**
  - снимка, View gallery и редове 01–04 със състояние;
  - прогрес и цената от магазина (Starting price, Price so far, Your price);
  - Review selection, Add to Bag и Go to Checkout.
- **Галерия:** миниатюри, позиция, Enlarge, свързана тема, Explore this topic, а при влизане от тема или от избор — Back to my topic / Back to your choice.
- **Select & Buy:** една стъпка наведнъж, като карти.
  - Всяка карта има „Comparing“ и бутон „Choose …“. Има „Step n of 4“ (Dual Plush и „decision n of 5“), Back, Skip for now и Next.
  - Вляво са „Questions about …“ с „Reading help · Never changes a choice“.
  - Размер: семейства и размери.
  - Дълбочина: Original с 3 карти, Dual Plush с 2 карти; горният слой (topper) винаги е над матрака.
  - Твърдост: Original с калкулатор за тегло и ръст (DDFirmnessCore); Extra Firm остава само връзка към специалния модел. Dual Plush с три микса и ориентир по тегло.
  - Калъфи — **най-старата схема**: четирите снимки на материите и отделно описание на ципа с връзка към „Zip and washing“. Dual Plush: Fabric, после Finish с вашите две рисунки; Separate е Recommended, на същата цена.
- **Обзор:** Edit на всеки ред, Changed / Kept и съобщение за промяната с разликата в цената. Отдолу е сумата от магазина: Before discount, отстъпка, Total.

## Стандартният модул: дизайнът е непроменен, зарежда се при поискване
- Рисунките и избирачите му са в отделен файл (`*-std-*.js`). Той се тегли **само** при натискане на „Standard view“.
- Тест на живата страница: при отваряне 0 заявки към този файл. При натискане файлът идва и 26 рисунки и избирачи се попълват.
- Шестте видеа в описанието на Dual Plush вече не се теглят при отваряне, а при „Standard view“. На живо това става с промяната в описанието (`2-LIVE-…`: preload="none"). Докато описанието не е сменено, TV модулът ги спира, щом се зареди (около 4,5 s след началото).
- TV файлът е почти двойно по-лек: Dual Plush 366 KB (беше 678 KB), Original 306 KB (беше 586 KB).

## Проверки (на живите страници; TV файлът се подава от локалната сборка; нищо не е записано в магазина; количката не е натискана)
- **Dual Plush:**
  - пълен път: Size UK King → Depth 28 → Safe Mix → Cotton → Separate → обзор;
  - Edit на Depth → 23 cm → Changed / Kept;
  - падащите менюта на Ecwid получиха същите стойности;
  - R2: „One cover or two?“ → Open in Covers → Back to One cover or two?
- **Original:**
  - пълен път: UK King → 24 cm → Medium → Cashmere;
  - обзор £1 566 → −£313,20 → £1 252,80, точно като в одобрения O11.
- **Таблет 1180×820:** двата модела.
- **Грешки от нашия код:** няма. Единственото съобщение „Uncaught (in promise)“ идва от външен скрипт на сайта и се появява и без нашия файл.

Снимките в тази папка са от тези проверки.

## Отворено
- Снимката „ръце върху отворен Botanic“ от Explore PDF на Original (xref 228) още не е на media хоста. Трите страници, които я ползват, показват засега филма или текста. Публикува се заедно с файловете.
- Публикуване, тест на тестовите продукти и смяна на описанията — само след „Публикувай“ и отделно одобрение за живите продукти.

Файлове за поставяне: `release/rev17/` (README вътре). Сборка: `node build-tv2.mjs && node make-release-rev17.mjs`. Тестове: `test/rev17-live.cjs`, `test/rev17-std.cjs`.

## Тегла (решение на собственика, 12 декември)
- Original: в картите за твърдост Medium е 49–83 kg, Firm 84–114 kg, Soft до 48 kg, Extra Firm от 115 kg. Това са стойностите от описанието. Калкулаторът (тегло и ръст) не е променен.
- Dual Plush: Power Mix „95 kg and over“, както и досега.
- Опциите в самия Ecwid още казват 48–85 kg (Original) и over 120 kg (Dual Plush). Те не са пипани: промяна там е запис в живия продукт.
