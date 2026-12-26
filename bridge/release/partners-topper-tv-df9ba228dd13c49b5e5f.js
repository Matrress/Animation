/* The bridge in the Interactive View: "Healthy Sleep" (how this product helps the body, five aspects on one picture) and "Our Models" (the way to every other product).
   One button in the menu on every screen, two on the opening screen. Shared by every model; words, picture and colours are filled in by bridge/apply.py. It only reads: no option, price or choice is touched. */
window.__DDBODY = function (R) {
  'use strict';
  var HTML = "<div class=\"ddb-h\"><div><h2 class=\"ddb-hb\">How Partners Topper Helps Your Body</h2><h2 class=\"ddb-hm\">Our Models</h2><p class=\"ddb-hb\">One goal: deep, restorative sleep. Tap an aspect to see it.</p><p class=\"ddb-hm\">One natural latex, made for different people. Each page opens in a new tab, so your choices stay here.</p></div><button type=\"button\" data-ddb=\"body\" aria-pressed=\"true\">Healthy Sleep</button><button type=\"button\" data-ddb=\"models\" aria-pressed=\"false\">Our Models</button><button type=\"button\" class=\"ddb-x\" data-ddb=\"x\">Close</button></div><div class=\"ddb-w\"><div class=\"ddb-s\"><svg viewBox=\"-14 -276 1506 509.7\" role=\"img\" aria-label=\"How Partners Topper Helps Your Body\" preserveAspectRatio=\"xMidYMax meet\" fill=\"none\"><path d=\"M0 0L16 -10L60 -4L168 -1L288 8L304 11L312 29L320 40L328 46L336 47L396 38L448 23L552 10L620 14L720 32L764 36L812 34L932 12L1012 1L1080 0L1200 8L1256 1L1356 -1L1444 17L1456 16L1460 12L1478 0L1478 14.8L1460 25.3L1456 28.8L1444 29.7L1356 14.8L1256 15.7L1200 21.8L1080 14.8L1012 15.7L932 25.3L812 44.5L764 46.3L720 42.8L620 27L552 23.5L448 34.9L396 48L336 55.9L328 55L320 49.8L312 40.2L304 24.4L288 21.8L168 14.8L60 14.8L16 14.8L0 14.8Z\" fill=\"#F6F0DF\" stroke=\"#fff\" stroke-width=\"2.5\"/><path d=\"M13 -1.1V7.8M39 0.1V7.8M65 3.1V7.8M91 3.9V7.8M117 4.6V7.8M143 5.3V7.8M169 6.1V7.8M195 8V9.4M221 10V10.9M247 11.9V12.4M259.5 12.9V13.1M278.5 14.3V14.2M297.5 16.8V16.3M316.5 42.2V38.6M335.5 53.9V48.9M354.5 51.2V46.5M373.5 48.4V44M392.5 45.5V41.5M411.5 40.5V37.1M430.5 35V32.3M449.5 29.8V27.7M468.5 27.4V25.7M487.5 25.1V23.6M506.5 22.7V21.5M525.5 20.3V19.4M544.5 17.9V17.4M573.5 18.3V17.6M600.5 19.9V19M627.5 22.4V21.2M654.5 27.2V25.5M681.5 32.1V29.7M705.5 36.4V33.5M736.5 40.5V37.1M767.5 42.9V39.2M798.5 41.6V38M829.5 37.8V34.7M860.5 32.1V29.7M891.5 26.4V24.8M913 22.5V21.3M939 18V17.4M965 14.5V14.3M991 10.9V11.2M1017 7.9V8.6M1043 7.5V8.3M1069 7.2V7.9M1103 8.5V9.1M1129 10.3V10.6M1155 12V12.2M1181 13.7V13.7M1207 14.1V14M1233 10.9V11.2M1259 7.9V8.6M1285 7.4V8.4M1302 7.1V8.3M1326 6.6V8M1350 6.1V7.8M1374 9.7V10.8M1398 14.6V14.9M1422 19.5V18.9M1446 23.8V22.5M1470 12.3V12.4\" stroke=\"#CFC19B\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M0 14.8L16 14.8L60 14.8L168 14.8L288 21.8L304 24.4L312 40.2L320 49.8L328 55L336 55.9L396 48L448 34.9L552 23.5L620 27L720 42.8L764 46.3L812 44.5L932 25.3L1012 15.7L1080 14.8L1200 21.8L1256 15.7L1356 14.8L1444 29.7L1456 28.8L1460 25.3L1478 14.8L1478 73.9L1460 78.4L1456 79.9L1444 80.3L1356 73.9L1256 74.3L1200 76.9L1080 73.9L1012 74.3L932 78.4L812 86.6L764 87.4L720 85.9L620 79.1L552 77.6L448 82.5L396 88.1L336 91.5L328 91.1L320 88.9L312 84.8L304 78L288 76.9L168 73.9L60 73.9L16 73.9L0 73.9Z\" fill=\"#EBE1C8\" stroke=\"#fff\" stroke-width=\"2.5\"/><path d=\"M13 21.8V66.9M39 21.8V66.9M65 21.8V66.9M91 21.8V66.9M117 21.8V66.9M143 21.8V66.9M169 21.8V66.9M195 23.4V67.6M221 24.9V68.2M247 26.4V68.9M259.5 27.1V69.2M278.5 28.2V69.7M297.5 30.3V70.6M316.5 52.6V80.1M335.5 62.9V84.5M354.5 60.5V83.5M373.5 58V82.4M392.5 55.5V81.3M411.5 51.1V79.5M430.5 46.3V77.4M449.5 41.7V75.5M468.5 39.7V74.6M487.5 37.6V73.7M506.5 35.5V72.8M525.5 33.4V71.9M544.5 31.4V71M573.5 31.6V71.1M600.5 33V71.7M627.5 35.2V72.7M654.5 39.5V74.5M681.5 43.7V76.3M705.5 47.5V77.9M736.5 51.1V79.5M767.5 53.2V80.3M798.5 52V79.9M829.5 48.7V78.4M860.5 43.7V76.3M891.5 38.8V74.2M913 35.3V72.7M939 31.4V71M965 28.3V69.7M991 25.2V68.4M1017 22.6V67.2M1043 22.3V67.1M1069 21.9V67M1103 23.1V67.5M1129 24.6V68.1M1155 26.2V68.8M1181 27.7V69.4M1207 28V69.6M1233 25.2V68.4M1259 22.6V67.3M1285 22.4V67.2M1302 22.3V67.1M1326 22V67M1350 21.8V66.9M1374 24.8V68.2M1398 28.9V69.9M1422 32.9V71.7M1446 36.5V73.2M1470 26.4V68.9\" stroke=\"#CFC19B\" stroke-width=\"3.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M0 73.9L16 73.9L60 73.9L168 73.9L288 76.9L304 78L312 84.8L320 88.9L328 91.1L336 91.5L396 88.1L448 82.5L552 77.6L620 79.1L720 85.9L764 87.4L812 86.6L932 78.4L1012 74.3L1080 73.9L1200 76.9L1256 74.3L1356 73.9L1444 80.3L1456 79.9L1460 78.4L1478 73.9L1478 221.7L0 221.7Z\" fill=\"#C5DCEB\" stroke=\"#fff\" stroke-width=\"2.5\"/><path d=\"M125 -128C126 -132 117 -130 114 -128C108 -125 97 -118 91 -113C86 -109 82 -105 77 -101C73 -97 68 -93 63 -90C58 -85 51 -79 46 -75C41 -70 36 -66 32 -62C28 -57 24 -52 21 -46C17 -41 15 -35 13 -29C12 -23 11 -15 9 -11C7 -8 0 -5 0 -5L17 -11C27 -9 48 -5 61 -4C72 -3 83 -4 93 -4C103 -4 113 -3 123 -2C135 -2 150 -2 164 -2C185 -1 228 2 248 4C262 5 280 7 290 8C295 9 300 13 304 11C309 9 312 2 315 -3C318 -8 324 -21 322 -20L300 -70 186 -125Z\" fill=\"#FBF7EA\" stroke=\"#C5DCEB\" stroke-width=\"3\"/><path d=\"M1460 7C1461 5 1455 3 1455 2C1455 0 1459 0 1459 -2C1459 -6 1457 -14 1455 -18C1454 -20 1450 -22 1448 -23C1446 -24 1444 -25 1443 -26C1442 -28 1443 -30 1444 -31C1445 -32 1449 -31 1451 -32C1453 -34 1456 -38 1457 -40C1457 -43 1454 -47 1453 -50C1453 -53 1454 -58 1453 -62C1452 -65 1451 -69 1450 -71C1449 -73 1446 -74 1445 -76C1444 -77 1444 -79 1443 -81C1441 -82 1439 -84 1437 -85C1435 -86 1432 -85 1430 -86C1428 -86 1425 -88 1423 -89C1421 -89 1419 -90 1417 -90C1413 -89 1405 -89 1400 -88C1396 -88 1391 -86 1387 -85C1382 -85 1377 -84 1372 -84C1367 -83 1360 -81 1356 -82C1353 -82 1349 -83 1346 -84C1341 -86 1333 -88 1327 -89C1322 -90 1316 -89 1310 -90C1303 -92 1291 -95 1285 -97C1281 -99 1278 -101 1274 -102C1262 -105 1234 -111 1216 -114C1200 -118 1182 -122 1166 -125C1152 -127 1137 -129 1123 -130C1112 -131 1098 -130 1088 -131C1080 -131 1072 -131 1064 -132C1054 -133 1036 -135 1024 -137C1014 -138 1004 -141 995 -143C982 -147 962 -152 946 -156C929 -161 911 -164 896 -169C883 -173 869 -178 856 -182C843 -186 830 -192 818 -195C807 -198 795 -199 784 -199C772 -199 760 -197 748 -195C736 -192 720 -188 708 -184C697 -180 686 -177 675 -172C664 -168 651 -161 641 -157C633 -154 622 -151 617 -150C615 -150 613 -151 611 -151C609 -151 604 -149 604 -150C604 -151 610 -153 612 -155C614 -156 615 -159 616 -161C617 -165 618 -172 616 -175C615 -179 611 -181 607 -183C597 -186 574 -193 556 -197C536 -202 500 -207 483 -210C473 -211 462 -213 452 -214C440 -215 423 -217 412 -217C405 -217 395 -216 389 -214C384 -211 381 -206 378 -201C374 -195 370 -184 366 -176C363 -169 361 -162 357 -155C352 -148 347 -140 340 -135C333 -130 324 -126 317 -125C311 -124 304 -125 299 -127C294 -129 291 -133 287 -136C283 -139 278 -142 273 -145C268 -148 259 -153 254 -155C249 -157 244 -157 240 -158C235 -159 231 -160 226 -161C222 -163 217 -167 212 -169C206 -171 197 -172 192 -173C188 -174 184 -178 180 -177C175 -175 168 -167 162 -163C155 -159 147 -155 142 -151C138 -148 133 -143 130 -140C129 -139 127 -137 127 -134C125 -130 124 -121 121 -116C119 -110 112 -107 112 -101C112 -95 118 -87 123 -81C128 -75 135 -70 141 -65C147 -59 154 -52 162 -48C172 -44 191 -37 202 -36C210 -36 218 -40 226 -43C233 -46 240 -52 248 -54C258 -55 276 -56 288 -51C300 -46 314 -30 319 -24C322 -21 320 -16 320 -12C318 -6 312 7 312 14C311 20 312 27 315 31C319 37 326 45 334 47C342 49 357 44 367 42C376 41 385 40 393 38C402 36 412 33 421 31C429 28 437 25 445 24C465 20 511 13 537 11C559 9 583 11 602 12C617 13 632 15 647 17C664 20 686 26 704 29C722 32 740 35 756 36C772 37 789 36 804 34C818 33 832 30 845 27C856 25 867 23 878 21C894 18 922 13 943 10C962 7 984 3 1001 2C1014 1 1029 2 1042 1C1054 1 1068 0 1079 0C1090 0 1101 2 1112 3C1124 4 1137 5 1150 6C1165 7 1186 9 1202 8C1218 8 1233 3 1249 1C1264 0 1281 0 1296 0C1310 0 1328 0 1339 0C1346 0 1356 -1 1362 0C1366 0 1370 2 1375 3C1381 4 1390 6 1398 8C1408 10 1425 13 1434 15C1440 16 1448 18 1453 17C1457 15 1460 10 1460 7Z\" fill=\"#134A70\"/><g class=\"b-o\"><path d=\"M90 54.8L90 33.5\" stroke=\"#134A70\" stroke-width=\"8.1\" stroke-linecap=\"round\"/><path d=\"M77 33.5L90 8.8L103 33.5Z\" fill=\"#134A70\"/><path d=\"M350 120.9L350 81.6\" stroke=\"#134A70\" stroke-width=\"8.1\" stroke-linecap=\"round\"/><path d=\"M337 81.6L350 56.9L363 81.6Z\" fill=\"#134A70\"/><path d=\"M440 105.3L440 62\" stroke=\"#134A70\" stroke-width=\"8.1\" stroke-linecap=\"round\"/><path d=\"M427 62L440 37.3L453 62Z\" fill=\"#134A70\"/><path d=\"M600 84.8L600 49.5\" stroke=\"#134A70\" stroke-width=\"8.1\" stroke-linecap=\"round\"/><path d=\"M587 49.5L600 24.8L613 49.5Z\" fill=\"#134A70\"/><path d=\"M700 126.4L700 65.1\" stroke=\"#134A70\" stroke-width=\"8.1\" stroke-linecap=\"round\"/><path d=\"M687 65.1L700 40.4L713 65.1Z\" fill=\"#134A70\"/><path d=\"M775 145.5L775 72.2\" stroke=\"#134A70\" stroke-width=\"8.1\" stroke-linecap=\"round\"/><path d=\"M762 72.2L775 47.5L788 72.2Z\" fill=\"#134A70\"/><path d=\"M850 125L850 63.7\" stroke=\"#134A70\" stroke-width=\"8.1\" stroke-linecap=\"round\"/><path d=\"M837 63.7L850 39L863 63.7Z\" fill=\"#134A70\"/><path d=\"M1010 73.3L1010 38\" stroke=\"#134A70\" stroke-width=\"8.1\" stroke-linecap=\"round\"/><path d=\"M997 38L1010 13.3L1023 38Z\" fill=\"#134A70\"/><path d=\"M1190 73.3L1190 44\" stroke=\"#134A70\" stroke-width=\"8.1\" stroke-linecap=\"round\"/><path d=\"M1177 44L1190 19.3L1203 44Z\" fill=\"#134A70\"/><path d=\"M1400 66L1400 44.7\" stroke=\"#134A70\" stroke-width=\"8.1\" stroke-linecap=\"round\"/><path d=\"M1387 44.7L1400 20L1413 44.7Z\" fill=\"#134A70\"/></g><g class=\"b-a\"><path d=\"M320 40L328 46L336 47L396 38L448 23L552 10L620 14L720 32L764 36L812 34L932 12L1012 1L1080 0L1200 8L1256 1L1356 -1\" stroke=\"#4FA7D8\" stroke-width=\"13\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g class=\"b-s\"><path d=\"M225 -108L800 -100\" stroke=\"#fff\" stroke-width=\"4\" stroke-dasharray=\"2 16\" stroke-linecap=\"round\"/><circle cx=\"240\" cy=\"-107.8\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"268\" cy=\"-107.4\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"296\" cy=\"-107\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"324\" cy=\"-106.6\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"352\" cy=\"-106.2\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"380\" cy=\"-105.8\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"408\" cy=\"-105.5\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"436\" cy=\"-105.1\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"464\" cy=\"-104.7\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"492\" cy=\"-104.3\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"520\" cy=\"-103.9\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"548\" cy=\"-103.5\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"576\" cy=\"-103.1\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"604\" cy=\"-102.7\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"632\" cy=\"-102.3\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"660\" cy=\"-101.9\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"688\" cy=\"-101.6\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"716\" cy=\"-101.2\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"744\" cy=\"-100.8\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"772\" cy=\"-100.4\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"800\" cy=\"-100\" r=\"7.5\" fill=\"#fff\"/><path d=\"M205 -108H-6M822 -99H1486\" stroke=\"#4FA7D8\" stroke-width=\"5\" stroke-dasharray=\"14 11\"/></g><g class=\"b-c\"><circle cx=\"318\" cy=\"52.2\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"344\" cy=\"60.8\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"370\" cy=\"56.9\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"396\" cy=\"53\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"422\" cy=\"45.5\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"448\" cy=\"38\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"474\" cy=\"34.8\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"500\" cy=\"31.5\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"526\" cy=\"28.2\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"552\" cy=\"25\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"578\" cy=\"26.5\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"604\" cy=\"28.1\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"630\" cy=\"30.8\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"656\" cy=\"35.5\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"682\" cy=\"40.2\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"708\" cy=\"44.8\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"734\" cy=\"48.3\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"760\" cy=\"50.6\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"786\" cy=\"50.1\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"812\" cy=\"49\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"838\" cy=\"44.2\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"864\" cy=\"39.5\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"890\" cy=\"34.7\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"916\" cy=\"29.9\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"942\" cy=\"25.6\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"968\" cy=\"22.1\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"994\" cy=\"18.5\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1020\" cy=\"15.9\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1046\" cy=\"15.5\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1072\" cy=\"15.1\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1098\" cy=\"16.2\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1124\" cy=\"17.9\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1150\" cy=\"19.7\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1176\" cy=\"21.4\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1202\" cy=\"22.8\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1228\" cy=\"19.5\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1254\" cy=\"16.2\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1280\" cy=\"15.5\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1306\" cy=\"15\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1332\" cy=\"14.5\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1358\" cy=\"14.4\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1384\" cy=\"19.7\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1410\" cy=\"25\" r=\"8\" fill=\"#4FA7D8\"/><circle cx=\"1436\" cy=\"30.4\" r=\"8\" fill=\"#4FA7D8\"/></g><g class=\"b-k\"><path d=\"M80 63.9V6.6\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M154 63.9V8.6\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M228 63.9V13.5\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M302 63.9V20.6\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M376 63.9V51\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M450 63.9V32.8\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M524 63.9V23.5\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M598 63.9V22.7\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M672 63.9V33.4\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M746 63.9V44.4\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M820 63.9V42.5\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M894 63.9V29\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M968 63.9V17.1\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M1042 63.9V10.6\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M1116 63.9V12.4\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M1190 63.9V17.3\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M1264 63.9V10.8\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M1338 63.9V9.4\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M1412 63.9V20.5\" stroke=\"#4FA7D8\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-dasharray=\"1 15\"/><path d=\"M56 -120c-20 -24 20 -40 0 -66\" stroke=\"#4FA7D8\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M300 -166c-20 -24 20 -40 0 -66\" stroke=\"#4FA7D8\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M660 -190c-20 -24 20 -40 0 -66\" stroke=\"#4FA7D8\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M960 -176c-20 -24 20 -40 0 -66\" stroke=\"#4FA7D8\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M1130 -150c-20 -24 20 -40 0 -66\" stroke=\"#4FA7D8\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M1300 -126c-20 -24 20 -40 0 -66\" stroke=\"#4FA7D8\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M1420 -112c-20 -24 20 -40 0 -66\" stroke=\"#4FA7D8\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\"/></g></svg><small>Your side of the 12 cm topper, on your own mattress</small></div><div class=\"ddb-t\" aria-live=\"polite\"><div class=\"t-o\"><h3>The Right Support on Each Side</h3><p>One bed, two weights. The Medium side and the Firm side each <b>carry the person they were made for</b>, so nobody has to give way.</p><small>Medium 49–83 kg · Firm 84–114 kg</small></div><div class=\"t-a\"><h3>One Surface, Two Answers</h3><p>A shared 2 cm latex layer joins the sides into one surface. Below it, <b>your own seven zones</b> make room for your shoulder and hold your pelvis.</p><small>6 to 12 cm of your own firmness, under a 2 cm layer</small></div><div class=\"t-s\"><h3>Both of You Lie Level</h3><p>The heavier one no longer sinks and the lighter one no longer lies on top. Each <b>spine can rest in its natural line</b>, side by side.</p><small>Lay Medium and Firm left or right, as you like</small></div><div class=\"t-c\"><h3>Pressure Fitted to Your Weight</h3><p>Too firm presses, too soft folds. With the resistance matched to you, weight spreads evenly, muscles let go and <b>circulation can do its work</b>.</p><small>Density 75 and 85 kg per m³</small></div><div class=\"t-k\"><h3>Air Passes Between the Sides</h3><p>The parts lie next to each other without glue, so air moves <b>through the latex and between the sides</b>. Warmth and moisture leave more easily, for two.</p><small>Three separate latex parts in one cover</small></div></div><div class=\"ddb-a\"><button type=\"button\" data-ddb=\"vo\" aria-pressed=\"false\"><b>Orthopaedic</b><span>Support</span></button><button type=\"button\" data-ddb=\"va\" aria-pressed=\"false\"><b>Anatomical</b><span>Your shape</span></button><button type=\"button\" data-ddb=\"vs\" aria-pressed=\"false\"><b>Spinal</b><span>A level line</span></button><button type=\"button\" data-ddb=\"vc\" aria-pressed=\"false\"><b>Circulation</b><span>Even pressure</span></button><button type=\"button\" data-ddb=\"vk\" aria-pressed=\"false\"><b>Climate Comfort</b><span>Air and warmth</span></button></div><div class=\"ddb-g\"><div><h4>Deep, Restorative Sleep</h4><p>Support lets muscles rest. Even pressure leaves the blood free to flow. Moving air keeps you comfortable. Together they give your body the calm it needs for <b>deep, restorative sleep</b>.</p></div><div><h4>A Healthy Product, Not a Medical Device</h4><p>It does not treat a condition. It really helps: a natural environment in which your body’s own systems can do their work. If you have a medical condition, ask your doctor what suits you.</p></div></div></div><div class=\"ddb-r\"><h3>All Custom Made Latex Toppers</h3><ul><li><a href=\"https://divinedunlop.com/products/bio-support-100-organic-latex-topper-dunlop-technology\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-4399eae61cfec6e681ea.webp\" alt=\"\" loading=\"lazy\"><b>Bio Support</b><span>A new feel for your own bed</span></a></li><li><a href=\"https://divinedunlop.com/products/bio-support-plus-100-organic-latex-topper\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-22b3ea7c78fa2df3323f.webp\" alt=\"\" loading=\"lazy\"><b>Bio Support Dual</b><span>Two layers you can swap</span></a></li><li><div class=\"me\" aria-current=\"page\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-6574e8a7465729ab37c8.webp\" alt=\"\" loading=\"lazy\"><b>Partners Topper</b><span>You are here</span></div></li><li><a href=\"https://divinedunlop.com/products/latex-topper-ambient-100-natural-latex-best-value\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-128b30dbe5557c5ffe8a.webp\" alt=\"\" loading=\"lazy\"><b>Ambient Topper</b><span>Medium, 5 or 7 cm</span></a></li></ul><h3>Custom Made Latex Mattresses</h3><ul><li><a href=\"https://divinedunlop.com/products/botanic-original-100-organic-latex-mattress-dunlop\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-522d71da43872eb96fb8.webp\" alt=\"\" loading=\"lazy\"><b>Botanic Original</b><span>One clear firmness, by your weight</span></a></li><li><a href=\"https://divinedunlop.com/products/botanic-dual-plush-100-organic-latex-mattress-organic-latex-topper\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-7e8aceea20d021255a2f.webp\" alt=\"\" loading=\"lazy\"><b>Botanic Dual Plush</b><span>Support below, a softer topper above</span></a></li><li><a href=\"https://divinedunlop.com/products/bio-comfort-100-organic-latex-mattress-innovation-cloud-comfort\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-b5be8569c0332aed8b3a.webp\" alt=\"\" loading=\"lazy\"><b>Bio Comfort</b><span>The capsule core, our airiest</span></a></li><li><a href=\"https://divinedunlop.com/products/bio-comfort-dual-plush-100-organic-latex-mattress-innovation\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-cfac74e7c858f4920159.webp\" alt=\"\" loading=\"lazy\"><b>Bio Comfort Dual Plush</b><span>Capsule core with a latex topper</span></a></li><li><a href=\"https://divinedunlop.com/products/orthopaedic-coconut-coirs-100-organic-latex\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-447921301b84b46dda9f.webp\" alt=\"\" loading=\"lazy\"><b>Orthopaedic</b><span>Extra Firm, with coconut coir</span></a></li><li><a href=\"https://divinedunlop.com/products/ambient-best-price-100-natural-dunlop-latex-mattress\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-3381a0799a9695adda68.webp\" alt=\"\" loading=\"lazy\"><b>Ambient</b><span>Natural latex, more accessible</span></a></li><li><a href=\"https://divinedunlop.com/products/latex-mattress-for-partners-organic-latex\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-2d0b414268e892f29096.webp\" alt=\"\" loading=\"lazy\"><b>Partners</b><span>A firmness for each of you</span></a></li><li><a href=\"https://divinedunlop.com/products/dunlop-100-natural-baby--junior-mattress\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-f7a75b9621a8ce3e5bdc.webp\" alt=\"\" loading=\"lazy\"><b>Baby &amp; Junior</b><span>From the cot to the first bed</span></a></li></ul><h3>Latex Pillows</h3><ul><li><a href=\"https://divinedunlop.com/products/pillow-classic-100-latex-60x40x14-cm-23-6-x-15-7-x-5-5\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-006e15e4bf1922e71c05.webp\" alt=\"\" loading=\"lazy\"><b>Classic</b><span>60 × 40 × 14 cm</span></a></li><li><a href=\"https://divinedunlop.com/products/pillow-bio-anatomic-60x40x12-10-cm-23-6-x-15-7-x-4-7-3-9\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-11524302b3b91fb9721b.webp\" alt=\"\" loading=\"lazy\"><b>BIO Anatomic</b><span>60 × 40 × 12–10 cm, with the wave</span></a></li><li><a href=\"https://divinedunlop.com/products/pillow-classic-100-latex-thin-60x40x7-cm-23-6-x-15-7-x-2-8\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-5c79251d2de62c13db24.webp\" alt=\"\" loading=\"lazy\"><b>Classic Thin</b><span>60 × 40 × 7 cm</span></a></li><li><a href=\"https://divinedunlop.com/products/pillow-classic-100-latex-90x40x14-cm-35-4-x-15-7-x-5-5\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-de0fcd7df9c7b8697be7.webp\" alt=\"\" loading=\"lazy\"><b>Classic 90 cm</b><span>90 × 40 × 14 cm</span></a></li><li><a href=\"https://divinedunlop.com/products/pillow-classic-100-latex-150x40x14-cm-59-1-x-15-7-x-5-5-super-king-size\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-4e1535228e7d8fc96bc9.webp\" alt=\"\" loading=\"lazy\"><b>Classic 150 cm</b><span>150 × 40 × 14 cm</span></a></li><li><a href=\"https://divinedunlop.com/products/100-latex-baby-pillow-30x50x6-cm\" target=\"_blank\" rel=\"noopener\"><img src=\"https://media.divinedunlop.com/ddtv/bridge-337973fd0e869d7c0002.webp\" alt=\"\" loading=\"lazy\"><b>Baby</b><span>30 × 50 × 6 cm, from 12 months</span></a></li></ul></div>", CSS = ".nav.ddb-6{gap:0}.v3:not(.pt) .nav.ddb-6{width:calc(var(--u)*704);left:calc(var(--u)*462)}.nav.ddb-6>.nv{flex:1 1 auto;width:auto;padding:0 calc(var(--u)*4);white-space:nowrap}.pt .nav.ddb-6>.nv{font-size:calc(var(--u)*19)}.onav.ddb-6{gap:calc(var(--u)*36)!important}.onav.ddb-6>*{white-space:nowrap}.ddb-n.dcb{left:calc(var(--u)*600)}.ddb-n[aria-expanded=true]{background:#DCECF7!important;border-radius:calc(var(--u)*10)}.onav>.ddb-n[aria-expanded=true]{box-shadow:0 0 0 calc(var(--u)*8) #DCECF7}.ddb-go{position:absolute;z-index:3;right:calc(var(--u)*12);top:calc(var(--u)*14);height:calc(var(--u)*44);padding:0 calc(var(--u)*18);display:flex;align-items:center;border:0;border-radius:calc(var(--u)*10);background:#FFFFFF;color:#134A70;font:600 calc(var(--u)*17)/1 Chillax,\"Chillax-Variable\",\"Helvetica Neue\",Arial,sans-serif;cursor:pointer;box-shadow:0 calc(var(--u)*2) calc(var(--u)*10) rgba(20,40,60,.18);white-space:nowrap}.ddb-go:hover{background:#DCECF7}.ddb-go:focus-visible{outline:calc(var(--u)*3) solid #134A70;outline-offset:calc(var(--u)*2)}.ddb-l{margin-right:calc(var(--u)*26)!important}.ddb{position:absolute;left:0;right:0;bottom:0;z-index:31;overflow:auto;background:#F4F9FD;color:#134A70;padding:calc(var(--u)*22) calc(var(--u)*34) calc(var(--u)*26);font-family:Chillax,\"Chillax-Variable\",\"Helvetica Neue\",Arial,sans-serif;line-height:1.4;animation:ddbin .3s ease-out}@keyframes ddbin{from{opacity:0;transform:translateY(8px)}}.ddb *{box-sizing:border-box}.ddb :is(h2,h3,h4,p,ul){margin:0;padding:0}.ddb b{font-weight:600}.ddb button,.ddb a{all:unset;box-sizing:border-box;cursor:pointer}.ddb :is(button,a):focus-visible{outline:calc(var(--u)*3) solid #134A70;outline-offset:calc(var(--u)*2)}.ddb-h{display:flex;align-items:center;gap:calc(var(--u)*10)}.ddb-h>div{flex:1}.ddb-h h2{font-size:calc(var(--u)*36);font-weight:600;line-height:1.15}.ddb-h p{font-size:calc(var(--u)*18);color:#34617F}.ddb-h button{padding:calc(var(--u)*12) calc(var(--u)*20);border-radius:calc(var(--u)*10);background:#DCECF7;color:#134A70;font-weight:600;font-size:calc(var(--u)*17);min-height:calc(var(--u)*46);white-space:nowrap}.ddb-h [aria-pressed=true]{background:#134A70;color:#FFFFFF}.ddb[data-t=body] .ddb-r,.ddb[data-t=models] .ddb-w,.ddb[data-t=models] .ddb-hb,.ddb[data-t=body] .ddb-hm{display:none}.ddb-w{display:grid;grid-template-columns:minmax(0,1fr) calc(var(--u)*436);gap:calc(var(--u)*16);margin-top:calc(var(--u)*18)}.ddb-s{grid-column:1;background:#FFFFFF;border-radius:calc(var(--u)*20);padding:calc(var(--u)*20) calc(var(--u)*26) calc(var(--u)*14)}.ddb-s svg,.ddb-s img{display:block;width:100%;height:calc(var(--u)*262)}.ddb-s img{object-fit:cover;border-radius:calc(var(--u)*12)}.ddb-s small{display:block;font-size:calc(var(--u)*15.5);color:#34617F;margin-top:calc(var(--u)*8)}.ddb-s g{opacity:0;transition:opacity .45s}.ddb[data-v=o] :is(.b-o){opacity:1}.ddb[data-v=o] .t-o{display:block}.ddb[data-v=a] :is(.b-a){opacity:1}.ddb[data-v=a] .t-a{display:block}.ddb[data-v=s] :is(.b-s){opacity:1}.ddb[data-v=s] .t-s{display:block}.ddb[data-v=c] :is(.b-c){opacity:1}.ddb[data-v=c] .t-c{display:block}.ddb[data-v=k] :is(.b-k){opacity:1}.ddb[data-v=k] .t-k{display:block}.ddb-s .b-k path{animation:ddbair 2.4s linear infinite}@keyframes ddbair{to{stroke-dashoffset:-32}}.ddb-t{grid-column:1;background:#FFFFFF;border-radius:calc(var(--u)*20);padding:calc(var(--u)*22) calc(var(--u)*28);min-height:calc(var(--u)*212)}.ddb-t>div{display:none}.ddb-t h3{font-size:calc(var(--u)*30);font-weight:600;line-height:1.2}.ddb-t p{font-size:calc(var(--u)*21);margin-top:calc(var(--u)*8);max-width:46em}.ddb-t small{display:inline-block;margin-top:calc(var(--u)*14);padding:calc(var(--u)*8) calc(var(--u)*16);border-radius:calc(var(--u)*10);background:#DCECF7;color:#134A70;font-size:calc(var(--u)*17);font-weight:600}.ddb-a{grid-column:2;grid-row:1/3;display:flex;flex-direction:column;gap:calc(var(--u)*10)}.ddb-a button{flex:1;display:flex;flex-direction:column;justify-content:center;padding:calc(var(--u)*10) calc(var(--u)*24);border-radius:calc(var(--u)*16);background:#FFFFFF;border:calc(var(--u)*2) solid #C5DCEB;min-height:calc(var(--u)*64)}.ddb-a button b{font-size:calc(var(--u)*23);line-height:1.2}.ddb-a button span{font-size:calc(var(--u)*17.5);color:#34617F}.ddb-a [aria-pressed=true]{background:#134A70;border-color:#134A70;color:#FFFFFF}.ddb-a [aria-pressed=true] span{color:#FFFFFF}.ddb-g{grid-column:1/3;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);border-radius:calc(var(--u)*20);overflow:hidden;background:#DDEFFA;color:#134A70}.ddb-g>div{padding:calc(var(--u)*18) calc(var(--u)*28)}.ddb-g>div+div{background:#DCECF7;color:#134A70}.ddb-g h4{font-size:calc(var(--u)*22);font-weight:600}.ddb-g p{font-size:calc(var(--u)*18);margin-top:calc(var(--u)*4)}.ddb-r h3{font-size:calc(var(--u)*22);font-weight:600;margin:calc(var(--u)*14) 0 calc(var(--u)*7)}.ddb-r ul{list-style:none;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:calc(var(--u)*12)}.ddb-r li{display:flex}.ddb-r li>*{display:flex;flex-direction:column;width:100%;background:#FFFFFF;border:calc(var(--u)*2) solid #C5DCEB;border-radius:calc(var(--u)*16);overflow:hidden}.ddb-r img{width:100%;height:calc(var(--u)*100);object-fit:cover;display:block}.ddb-r div>b,.ddb-r a>b{font-size:calc(var(--u)*17.5);line-height:1.2;padding:calc(var(--u)*9) calc(var(--u)*12) 0}.ddb-r span{font-size:calc(var(--u)*15.5);line-height:1.28;color:#34617F;padding:calc(var(--u)*3) calc(var(--u)*12) calc(var(--u)*11)}.ddb-r .me{background:#134A70;border-color:#134A70;color:#FFFFFF}.ddb-r .me span{color:#FFFFFF}.ddb-r a:hover{border-color:#134A70}.pt .ddb-w{grid-template-columns:minmax(0,1fr)}.pt .ddb-w>*{grid-column:1;grid-row:auto}.pt .ddb-a{order:-1;display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}.pt .ddb-a button{padding:calc(var(--u)*12);text-align:center;align-items:center}.pt .ddb-a button b{font-size:calc(var(--u)*19)}.pt .ddb-a button span{display:none}.pt .ddb-g{grid-template-columns:1fr}.pt .ddb-r ul{grid-template-columns:repeat(4,minmax(0,1fr))}.pt .ddb-h p{display:none}.pt .ddb-h h2{font-size:calc(var(--u)*31)}.pt .ddb-t p{font-size:calc(var(--u)*24)}.pt .ddb-g p{font-size:calc(var(--u)*21)}.pt .ddb-r :is(div>b,a>b){font-size:calc(var(--u)*20)}.pt .ddb-r span{font-size:calc(var(--u)*18)}.pt .ddb-r img{height:calc(var(--u)*86)}@media(prefers-reduced-motion:reduce){.ddb,.ddb *{animation:none!important;transition:none!important}}", busy = 0, from = null;
  function q(s) { return R.querySelector(s); }
  function all(s, f, p) { [].forEach.call((p || R).querySelectorAll(s), f); }
  function make(cls, act, text) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('data-ddb', act); b.innerHTML = text; return b; }
  function place() {   /* the engine draws its menu and its opening picture again on every return, so each button is put back when it is missing */
    if (busy) return; busy = 1;
    if (!q('#ddb-css')) { var st = document.createElement('style'); st.id = 'ddb-css'; st.textContent = CSS; R.appendChild(st); }
    all('.nav,.onav,#hd .vw', function (n) {
      var vw = n.classList.contains('vw'), on = n.classList.contains('onav');
      if (vw && n.parentNode.querySelector('.nav,.onav')) return;
      var c = n.querySelector('[data-cert]') || vw && n.parentNode.querySelector('[data-cert]'); if (!c || c.parentNode.querySelector('[data-ddb="body"]')) return;
      var b = make((on ? 'on1' : vw ? 'dcb' : 'nv') + ' ddb-n', 'body', 'Healthy Sleep'); b.setAttribute('aria-expanded', String(!!q('.ddb'))); c.parentNode.insertBefore(b, c); n.classList.add('ddb-6');
    });
    var go = q('.ddi-go'), h = go ? go.parentNode : q('.m-home .pvw'), w;
    if (h) {
      if (!go) all('.pvw *', function (x) { if (!x.children.length && /^touch the bed$/i.test(x.textContent.trim())) go = x; });
      var g = h.querySelector('.ddb-go'); if (!g) { g = make('ddb-go', 'body', 'Healthy Sleep'); h.appendChild(g); }
      if (go && !g.hasAttribute('data-at')) { var a = h.getBoundingClientRect(), c2 = go.getBoundingClientRect(); w = a.width || 1; if (c2.width) { g.setAttribute('data-at', '');
        if (h.closest('.hph') || !go.classList.contains('ddi-go')) { g.style.right = ((a.right - c2.right) / w * 100) + '%'; g.style.top = ((c2.bottom - a.top) / (a.height || 1) * 100 + 2) + '%'; }   /* no room beside it: under it */
        else { g.style.right = ((a.right - c2.left) / w * 100 + 1.3) + '%'; g.style.top = ((c2.top - a.top) / (a.height || 1) * 100) + '%'; } } }
    }
    var l = q('.m-home .ovt .olk') || q('.hero .htx .hlink'), m = l && l.parentNode;
    if (m && !m.querySelector('.ddb-m')) {
      var o = make(l.className + ' ddb-m', 'models', 'Our Models '), i = l.querySelector('i,svg'); if (i) o.appendChild(i.cloneNode(true)); l.parentNode.insertBefore(o, l.nextSibling);
      if (getComputedStyle(l).position === 'absolute') { o.style.left = ((l.offsetLeft + l.offsetWidth) / (m.clientWidth || 1) * 100 + 6) + '%'; } else l.classList.add('ddb-l');
    }
    if (q('.ddb') && (q('.ddq') || q('.ddi'))) close();
    busy = 0;
  }
  function mark(v) { all('.ddb-n', function (b) { b.setAttribute('aria-expanded', String(v)); }); }
  function close(back) { var p = q('.ddb'); if (!p) return; p.remove(); mark(false); if (back) { var b = null; all('[data-ddb="' + (from || 'body') + '"]', function (x) { if (!b && x.offsetWidth) b = x; }); if (b) b.focus({ preventScroll: true }); } }
  function tab(p, t) { p.dataset.t = t; all('.ddb-h [data-ddb]', function (x) { if (x.hasAttribute('aria-pressed')) x.setAttribute('aria-pressed', String(x.getAttribute('data-ddb') === t)); }, p); p.scrollTop = 0; }
  function view(p, v) { p.dataset.v = v; all('.ddb-a button', function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-ddb') === 'v' + v)); }, p); }
  function open(t) {
    all('.ddq .ddq-x,.ddi [data-ddi="x"]', function (x) { x.click(); });
    var st = q('.st'), c = q('[data-cert]'), hd = c && c.closest('header') || q('#hd') || q('header') || c.parentNode, p = document.createElement('section'); from = t;
    p.className = 'ddb'; p.setAttribute('aria-label', 'Healthy sleep and our models'); p.style.top = Math.round(hd.getBoundingClientRect().bottom - st.getBoundingClientRect().top) + 'px'; p.innerHTML = HTML; st.appendChild(p); tab(p, t); view(p, 'o'); mark(true); p.querySelector('.ddb-x').focus({ preventScroll: true });
  }
  R.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('button,a') : null; if (!t) return; var p = q('.ddb'), a = t.getAttribute('data-ddb'), inside = p && p.contains(t);
    if (!inside && !a) { close(); return; }   /* any other button works as before; the panel only steps aside */
    e.stopImmediatePropagation(); if (t.tagName !== 'A') e.preventDefault();
    if (!inside) { if (p && p.dataset.t === a) close(1); else { close(); open(a); } }
    else if (a === 'x') close(1); else if (a === 'body' || a === 'models') tab(p, a); else if (a) view(p, a.slice(1));
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && q('.ddb')) { e.stopPropagation(); close(1); } }, true);
  if (window.MutationObserver) new MutationObserver(place).observe(R, { childList: true, subtree: true });
  setTimeout(place, 0);
};
/* Always a way back: over "Look Inside" and "Certificates" the model name is the house button too. It only closes the panel. */
window.__DDWAY = function (R) {
  'use strict';
  var HOUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 11.4L12 4.2l8.4 7.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.2 10v9h4.1v-5.2h3.4V19h4.1v-9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', busy = 0;
  function q(s) { return R.querySelector(s); }
  function place() {
    if (busy) return; busy = 1;
    var panel = q('.ddi, .ddq, .ddb'), mine = q('[data-way]'), real = q('.ovb:not([data-way])'), name = q('button.sig:not([data-way]), header .nm, header .obr');
    if (panel && !real && name && !mine) {
      var n1 = name.querySelector('.n1') || name.firstChild, b = document.createElement('button'), shown = n1 ? (n1.innerHTML || n1.textContent.replace(/&/g, '&amp;').replace(/</g, '&lt;')) : '';
      b.type = 'button'; b.setAttribute('data-way', ''); b.className = (name.classList.contains('sig') ? 'sig ' : '') + 'ovb';
      b.setAttribute('aria-label', (n1 ? n1.textContent : '') + ': back to the Overview');
      b.innerHTML = '<span class="hi">' + HOUSE + '</span><span class="ht"><span class="n1">' + shown.replace(/<\/?button[^>]*>/g, '') + '</span><span class="n2">Back to Overview</span></span>';
      b.addEventListener('click', function () { ['.ddi [data-ddi="x"]', '.ddq .ddq-x', '.ddb .ddb-x', '.shs [data-sheet="close"]'].forEach(function (s) { var x = q(s); if (x) x.click(); }); });
      name.style.display = 'none'; name.parentNode.insertBefore(b, name);
    } else if (mine && (!panel || real)) {
      var after = mine.nextElementSibling; mine.remove(); if (after) after.style.display = '';
    }
    busy = 0;
  }
  if (window.MutationObserver) new MutationObserver(place).observe(R, { childList: true, subtree: true });
};
/* Quality & Certificates in the Interactive View: one button in the model's own menu, one panel under it. Shared by every model; the texts and the
   colours are filled in by certificates/apply.py. It only reads: no option, price or choice is touched. */
window.__DDCERT = function (R) {
  'use strict';
  var HTML = "<div class=\"ddq-h\"><div><h2>Quality &amp; Certificates</h2><p>One quality standard. Individual product identity.</p></div><button type=\"button\" data-ddq=\"q\" aria-pressed=\"true\">Quick View</button><button type=\"button\" data-ddq=\"e\" aria-pressed=\"false\">Explore Quality</button><button type=\"button\" class=\"ddq-x\" aria-label=\"Close certificates\">Close</button></div><div class=\"ddq-s\"><div><h3>Made in Europe, for Europe</h3><p>A <b>chain of European manufacturers</b>, certified for the European market, with European laboratories, European standards and European customers.</p><p>Every process serves one thing: a <b>100% Natural Latex Topper</b>.</p><small>The latex milk comes from Indonesia.</small></div><img src=\"https://media.divinedunlop.com/ddtv/partners-9202ac0db525a8dadebb.webp\" alt=\"Natural latex milk running from the bark of a rubber tree into a collecting bowl\"></div><div class=\"ddq-b\"><b>Baby-Safe Certified Materials</b><br>Tested to the strictest OEKO-TEX STANDARD 100 Product Class I requirements for materials intended for babies and young children.<small>Part of OEKO-TEX Product Class I, not a separate certificate.</small></div><div class=\"ddq-c\"><section><h4>Material Purity &amp; Safety</h4><ul><li><b>OEKO-TEX STANDARD 100</b><span>Tested for harmful substances.</span></li><li><b>OEKO-TEX Product Class I</b><span>The strictest requirements for materials intended for babies and young children.</span></li><li><b>ECO-Institut</b><span>German laboratory verification for purity and low emissions.</span></li></ul></section><section><h4>Independent Laboratory Verification</h4><ul><li><b>Hohenstein</b><span>Independent European textile testing and quality assurance.</span></li><li><b>Intertek</b><span>Independent material testing and quality verification.</span></li><li><b>Control Union</b><span>Latex foam composition verification and analytical documentation.</span></li><li><b>Tun Foam Quality Research Centre, UK</b><span>Specialist foam material testing and research documentation.</span></li></ul></section><section><h4>Manufacturing &amp; Environmental Standards</h4><ul><li><b>ISO 9001</b><span>Quality management across production.</span></li><li><b>ISO 14001</b><span>Environmental management standards.</span></li><li><b>OHSAS / ISO 45001</b><span>Occupational health and safety management.</span></li><li><b>Global Recycled Standard</b><span>Recycled material verification, supply-chain sustainability and traceability.</span></li></ul></section><section><h4>Production Technology &amp; Monitoring</h4><ul><li><b>Siemens Monitoring</b><span>Automated production monitoring and process consistency.</span></li></ul></section></div>", CSS = ".v3:not(.pt) .nav{gap:calc(var(--u)*4)}.pt .nav{gap:calc(var(--u)*8)}[data-cert][aria-expanded=true]{background:#DCECF7!important;border-radius:calc(var(--u)*10)}.dcb{position:absolute;left:calc(var(--u)*742);top:calc(var(--u)*14);height:calc(var(--u)*36);padding:0 calc(var(--u)*14)!important;display:flex!important;align-items:center;color:#134A70;font-weight:600;font-size:calc(var(--u)*17)}.ddq{position:absolute;left:0;right:0;bottom:0;z-index:30;overflow:auto;background:#F4F9FD;color:#134A70;padding:calc(var(--u)*26) calc(var(--u)*34) calc(var(--u)*30);font-family:Chillax,\"Chillax-Variable\",\"Helvetica Neue\",Arial,sans-serif;line-height:1.4;animation:ddqin .3s ease-out}@keyframes ddqin{from{opacity:0;transform:translateY(8px)}}@media(prefers-reduced-motion:reduce){.ddq,.ddq *{animation:none!important}}.ddq *{box-sizing:border-box}.ddq :is(h2,h3,h4,p,ul){margin:0;padding:0}.ddq ul{list-style:none}.ddq b{font-weight:600}.ddq button{all:unset;box-sizing:border-box;cursor:pointer}.ddq button:focus-visible{outline:calc(var(--u)*3) solid #134A70;outline-offset:calc(var(--u)*2)}.ddq-h{display:flex;align-items:center;gap:calc(var(--u)*10)}.ddq-h>div{flex:1}.ddq-h h2{font-size:calc(var(--u)*36);font-weight:600;line-height:1.15}.ddq-h p{font-size:calc(var(--u)*18);color:#34617F}.ddq-h button{padding:calc(var(--u)*12) calc(var(--u)*20);border-radius:calc(var(--u)*10);background:#DCECF7;color:#134A70;font-weight:600;font-size:calc(var(--u)*17);min-height:calc(var(--u)*46)}.ddq-h [aria-pressed=true]{background:#134A70;color:#FFFFFF}.ddq-s{display:grid;grid-template-columns:1fr 34%;margin-top:calc(var(--u)*22);border-radius:calc(var(--u)*20);overflow:hidden;background:#DDEFFA;color:#134A70}.ddq-s>div{padding:calc(var(--u)*36) calc(var(--u)*38)}.ddq-s h3{font-size:calc(var(--u)*30);font-weight:600}.ddq-s p{font-size:calc(var(--u)*21);margin-top:calc(var(--u)*10);max-width:42em}.ddq-s small{display:block;font-size:calc(var(--u)*16);margin-top:calc(var(--u)*14)}.ddq-s img{width:100%;height:100%;min-height:calc(var(--u)*270);max-height:calc(var(--u)*330);object-fit:cover;display:block}.ddq-c{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*16);margin-top:calc(var(--u)*16)}.ddq-c>section{background:#FFFFFF;border-radius:calc(var(--u)*18);padding:calc(var(--u)*22)}.ddq-c h4{font-size:calc(var(--u)*19);font-weight:600;line-height:1.25;min-height:2.5em}.ddq-c li{padding:calc(var(--u)*9) 0;border-top:1px solid #C5DCEB;font-size:calc(var(--u)*17)}.ddq-c ul{margin-top:calc(var(--u)*12)}.ddq-c span{display:block;font-size:calc(var(--u)*16);color:#34617F;line-height:1.35}.ddq-b{margin-top:calc(var(--u)*16);padding:calc(var(--u)*18) calc(var(--u)*24);border-radius:calc(var(--u)*18);background:#DDEFFA;color:#134A70;font-size:calc(var(--u)*18)}.ddq-b b{font-size:calc(var(--u)*20)}.ddq-b small{display:block;font-size:calc(var(--u)*15)}.ddq[data-v=q] .ddq-c span,.ddq[data-v=q] .ddq-b,.ddq[data-v=e] .ddq-s{display:none}.ddq[data-v=e] .ddq-c{grid-template-columns:1fr 1fr}.ddq[data-v=e] .ddq-c h4{min-height:0;font-size:calc(var(--u)*21)}.ddq[data-v=e] .ddq-c li b{font-size:calc(var(--u)*18)}.ddq[data-v=e] .ddq-c>section{padding:calc(var(--u)*16) calc(var(--u)*22)}.ddq[data-v=e] .ddq-c li{padding:calc(var(--u)*5) 0}.ddq[data-v=e] .ddq-c{gap:calc(var(--u)*12);margin-top:calc(var(--u)*12)}.ddq[data-v=e] .ddq-b{padding:calc(var(--u)*14) calc(var(--u)*22)}.ddq[data-v=e]{padding-bottom:calc(var(--u)*14)}.pt .ddq-c{grid-template-columns:1fr 1fr}.pt .ddq-c h4{min-height:0;font-size:calc(var(--u)*22)}.pt .ddq-c li{font-size:calc(var(--u)*20)}.pt .ddq-c span{font-size:calc(var(--u)*18.5)}.pt .ddq-s p{font-size:calc(var(--u)*23)}.pt .ddq-h p{display:none}", busy = 0, opener = null;
  function q(s) { return R.querySelector(s); }
  function place() {   /* the engine draws its menu again on every screen, so the button is put back when it is missing */
    if (busy) return; busy = 1;
    if (!q('#ddq-css')) { var st = document.createElement('style'); st.id = 'ddq-css'; st.textContent = CSS; R.appendChild(st); }
    [].forEach.call(R.querySelectorAll('.nav,.onav,#hd .vw'), function (n) {
      var vw = n.classList.contains('vw'), nav = n.classList.contains('nav') || n.classList.contains('onav');
      if (vw && n.parentNode.querySelector('.nav,.onav')) return;
      if ((vw ? n.parentNode : n).querySelector('[data-cert]')) return;
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-cert', ''); b.setAttribute('aria-expanded', 'false'); b.textContent = 'Certificates';
      b.className = n.classList.contains('onav') ? 'on1' : nav ? 'nv' : 'dcb'; if (nav) n.appendChild(b); else n.parentNode.insertBefore(b, n);
    });
    busy = 0;
  }
  function close(back) { var p = q('.ddq'); if (!p) return; p.remove(); [].forEach.call(R.querySelectorAll('[data-cert]'), function (b) { b.setAttribute('aria-expanded', 'false'); }); if (back) { var b = q('[data-cert]'); [].forEach.call(R.querySelectorAll('[data-cert]'), function (x) { if (x.offsetParent) b = x; }); if (b) b.focus(); } }
  function open(b) {
    var st = q('.st'), hd = b.closest('header') || b.parentNode, p = document.createElement('section'), top = hd.getBoundingClientRect().bottom - st.getBoundingClientRect().top;
    p.className = 'ddq'; p.dataset.v = 'q'; p.setAttribute('aria-label', 'Quality and certificates'); p.style.top = Math.round(top) + 'px'; p.innerHTML = HTML; st.appendChild(p); b.setAttribute('aria-expanded', 'true'); p.querySelector('.ddq-x').focus({ preventScroll: true });
  }
  R.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('button,a') : null; if (!t) return;
    if (t.hasAttribute('data-cert')) { e.stopImmediatePropagation(); e.preventDefault(); if (q('.ddq')) close(1); else open(t); return; }
    var p = t.closest('.ddq');
    if (p) { e.stopImmediatePropagation(); e.preventDefault(); if (t.classList.contains('ddq-x')) close(1); else if (t.dataset.ddq) { p.dataset.v = t.dataset.ddq; [].forEach.call(p.querySelectorAll('[data-ddq]'), function (x) { x.setAttribute('aria-pressed', x.dataset.ddq === t.dataset.ddq); }); p.scrollTop = 0; } return; }
    close();
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && q('.ddq')) { e.stopPropagation(); close(1); } }, true);
  if (window.MutationObserver) new MutationObserver(place).observe(R, { childList: true, subtree: true });
  setTimeout(place, 0);
};
/* Look Inside in the Interactive View: the mattress comes apart, goes together, and each part answers. One button on the opening picture, one panel under the menu.
   Shared by every model; pictures, texts and colours are filled in by look-inside/build.py. It only reads: no option, price or choice is touched. */
window.__DDINSIDE = function (R) {
  'use strict';
  var D = {"html": "<div class=\"ddi-h\"><div><h2>Look Inside</h2><p>Two sides, one shared layer and one cover. Take the topper apart, and put it together again.</p></div><button type=\"button\" class=\"ddi-b\" data-ddi=\"x\">Close</button></div><div class=\"ddi-s\"><div class=\"ddi-w\"><div class=\"ddi-m\"><div class=\"ddi-l\" data-p=\"0\" data-h=\"57\" style=\"--c:296;--a:557;--i:3;--n:4\"><img src=\"https://media.divinedunlop.com/ddtv/inside-2435a0f7c14cd1f521a4.webp\" alt=\"\" width=\"1200\" height=\"517\"></div><div class=\"ddi-l\" data-p=\"2 3 4\" data-h=\"48\" style=\"--c:299;--a:351;--i:2;--n:4\"><img src=\"https://media.divinedunlop.com/ddtv/inside-53865235559f773314e4.webp\" alt=\"\" width=\"1200\" height=\"508\"><svg class=\"ddi-o\" data-o=\"3\" viewBox=\"0 0 1200 508\" style=\"width:100%;height:100%\" aria-hidden=\"true\"><polygon class=\"ddi-z\" points=\"50,262 134,232 552,387 469,424\"/><polygon class=\"ddi-z ddi-zy\" points=\"134,232 253,189 671,334 552,387\"/><polygon class=\"ddi-z\" points=\"253,189 351,154 768,291 671,334\"/><polygon class=\"ddi-z ddi-zy\" points=\"351,154 471,110 886,238 768,291\"/><polygon class=\"ddi-z\" points=\"471,110 565,77 977,198 886,238\"/><polygon class=\"ddi-z ddi-zy\" points=\"565,77 666,40 1076,154 977,198\"/><polygon class=\"ddi-z\" points=\"666,40 744,12 1151,120 1076,154\"/></svg><svg class=\"ddi-o\" data-o=\"4\" viewBox=\"0 0 1200 508\" style=\"width:100%;height:100%\" aria-hidden=\"true\"><defs><linearGradient id=\"va-partners-topper\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.000\" stop-color=\"#00F2FF\"/><stop offset=\"0.090\" stop-color=\"#00F2FF\"/><stop offset=\"0.170\" stop-color=\"#4BD8B4\"/><stop offset=\"0.250\" stop-color=\"#FF9800\"/><stop offset=\"0.312\" stop-color=\"#FF9800\"/><stop offset=\"0.390\" stop-color=\"#4BD8B4\"/><stop offset=\"0.470\" stop-color=\"#00F2FF\"/><stop offset=\"0.500\" stop-color=\"#00F2FF\"/><stop offset=\"0.500\" stop-color=\"#00F2FF\"/><stop offset=\"0.590\" stop-color=\"#00F2FF\"/><stop offset=\"0.670\" stop-color=\"#4BD8B4\"/><stop offset=\"0.750\" stop-color=\"#FF9800\"/><stop offset=\"0.812\" stop-color=\"#FF9800\"/><stop offset=\"0.890\" stop-color=\"#4BD8B4\"/><stop offset=\"0.970\" stop-color=\"#00F2FF\"/><stop offset=\"1.000\" stop-color=\"#00F2FF\"/></linearGradient><clipPath id=\"vc-partners-topper-0\"><path d=\"M127 200L146 219H137V296H118V219H108Z\"/></clipPath><clipPath id=\"vc-partners-topper-1\"><path d=\"M267 206L286 225H277V302H258V225H248Z\"/></clipPath><clipPath id=\"vc-partners-topper-2\"><path d=\"M371 287L390 306H381V383H362V306H352Z\"/></clipPath><clipPath id=\"vc-partners-topper-3\"><path d=\"M481 322L500 341H491V418H472V341H462Z\"/></clipPath><clipPath id=\"vc-partners-topper-4\"><path d=\"M563 252L582 271H573V348H554V271H544Z\"/></clipPath><clipPath id=\"vc-partners-topper-5\"><path d=\"M675 196L694 215H685V292H666V215H656Z\"/></clipPath><clipPath id=\"vc-partners-topper-6\"><path d=\"M781 187L800 206H791V283H772V206H762Z\"/></clipPath><clipPath id=\"vc-partners-topper-7\"><path d=\"M890 117L909 136H900V213H881V136H871Z\"/></clipPath><clipPath id=\"vc-partners-topper-8\"><path d=\"M977 75L996 94H987V171H968V94H958Z\"/></clipPath><clipPath id=\"vc-partners-topper-9\"><path d=\"M1096 48L1115 67H1106V144H1087V67H1077Z\"/></clipPath></defs><g clip-path=\"url(#vc-partners-topper-0)\"><rect class=\"ddi-fl\" style=\"animation-delay:-0.00s\" x=\"108\" y=\"200\" width=\"38\" height=\"308\" fill=\"url(#va-partners-topper)\"/></g><g clip-path=\"url(#vc-partners-topper-1)\"><rect class=\"ddi-fl\" style=\"animation-delay:-0.53s\" x=\"248\" y=\"206\" width=\"38\" height=\"308\" fill=\"url(#va-partners-topper)\"/></g><g clip-path=\"url(#vc-partners-topper-2)\"><rect class=\"ddi-fl\" style=\"animation-delay:-1.06s\" x=\"352\" y=\"287\" width=\"38\" height=\"308\" fill=\"url(#va-partners-topper)\"/></g><g clip-path=\"url(#vc-partners-topper-3)\"><rect class=\"ddi-fl\" style=\"animation-delay:-1.59s\" x=\"462\" y=\"322\" width=\"38\" height=\"308\" fill=\"url(#va-partners-topper)\"/></g><g clip-path=\"url(#vc-partners-topper-4)\"><rect class=\"ddi-fl\" style=\"animation-delay:-2.12s\" x=\"544\" y=\"252\" width=\"38\" height=\"308\" fill=\"url(#va-partners-topper)\"/></g><g clip-path=\"url(#vc-partners-topper-5)\"><rect class=\"ddi-fl\" style=\"animation-delay:-0.45s\" x=\"656\" y=\"196\" width=\"38\" height=\"308\" fill=\"url(#va-partners-topper)\"/></g><g clip-path=\"url(#vc-partners-topper-6)\"><rect class=\"ddi-fl\" style=\"animation-delay:-0.98s\" x=\"762\" y=\"187\" width=\"38\" height=\"308\" fill=\"url(#va-partners-topper)\"/></g><g clip-path=\"url(#vc-partners-topper-7)\"><rect class=\"ddi-fl\" style=\"animation-delay:-1.51s\" x=\"871\" y=\"117\" width=\"38\" height=\"308\" fill=\"url(#va-partners-topper)\"/></g><g clip-path=\"url(#vc-partners-topper-8)\"><rect class=\"ddi-fl\" style=\"animation-delay:-2.04s\" x=\"958\" y=\"75\" width=\"38\" height=\"308\" fill=\"url(#va-partners-topper)\"/></g><g clip-path=\"url(#vc-partners-topper-9)\"><rect class=\"ddi-fl\" style=\"animation-delay:-0.37s\" x=\"1077\" y=\"48\" width=\"38\" height=\"308\" fill=\"url(#va-partners-topper)\"/></g></svg><i style=\"left:79.0%;top:47.6%\">3</i><i style=\"left:48.8%;top:60.0%\">4</i><i style=\"left:37.4%;top:69.9%\">5</i></div><div class=\"ddi-l\" data-p=\"1\" data-h=\"12\" style=\"--c:287;--a:182;--i:1;--n:4\"><img src=\"https://media.divinedunlop.com/ddtv/inside-38610e2f70fdd3d7641a.webp\" alt=\"\" width=\"1200\" height=\"472\"><i style=\"left:79.0%;top:47.5%\">2</i></div><div class=\"ddi-l\" data-p=\"0\" data-h=\"57\" style=\"--c:296;--a:557;--i:3;--n:4\"><img src=\"https://media.divinedunlop.com/ddtv/inside-50988e33cbaf18d98662.webp\" alt=\"\" width=\"1200\" height=\"517\"></div><div class=\"ddi-l\" data-p=\"0\" data-h=\"18\" style=\"--c:281;--a:6;--i:0;--n:4\"><img src=\"https://media.divinedunlop.com/ddtv/inside-fa674ad86b14fb0d81fe.webp\" alt=\"\" width=\"1200\" height=\"478\"><i style=\"left:84.8%;top:40.8%\">1</i></div></div></div><button type=\"button\" class=\"ddi-b ddi-d\" data-ddi=\"a\">Take It Apart</button></div><div class=\"ddi-c\"><div class=\"ddi-g\" role=\"group\" aria-label=\"Parts\"><button type=\"button\" data-ddi=\"p0\"><i>1</i>Cover</button><button type=\"button\" data-ddi=\"p1\"><i>2</i>Shared Layer</button><button type=\"button\" data-ddi=\"p2\"><i>3</i>Two Sides</button><button type=\"button\" data-ddi=\"p3\"><i>4</i>Seven Zones</button><button type=\"button\" data-ddi=\"p4\"><i>5</i>Channels</button></div><div class=\"ddi-t\" aria-live=\"polite\"></div><button type=\"button\" class=\"ddi-b ddi-d\" data-ddi=\"buy\">Select & Buy</button></div>", "intro": "<h3>Two sides, one cover</h3><p>Open the zip and all the parts are in view: a <b>shared layer</b> across the whole width and <b>two sides</b> beneath it, <b>not glued</b>. The drawing shows the 12 cm topper.</p>", "parts": ["<h3>It comes off for washing</h3><p>The quilted cover is <b>included in the height</b>: <b>1 cm above</b> the latex and <b>1 cm below</b> it. It unzips for washing at <b>up to 40 °C</b>; follow the care label. Choose from four fabrics.</p><img src=\"https://media.divinedunlop.com/ddtv/ambient-dac338490f106661bd9b.webp\" alt=\"The zip of the quilted cover, partly open\">", "<h3>One surface for both of you</h3><p><b>2 cm</b> of natural latex lies across both sides and softens the feel of the line between them.</p><img src=\"https://media.divinedunlop.com/ddtv/partners-topper-96135d0dbe7ba0f2e007.webp\" alt=\"The shared latex layer rolled back over the two sides\">", "<h3>Medium and Firm</h3><p><b>Medium</b> is for a body weight of 49–83 kg, <b>Firm</b> for 84–114 kg. Either side can lie on the left or on the right.</p><img src=\"https://media.divinedunlop.com/ddtv/partners-topper-df02307164c1fbaa4969.webp\" alt=\"The two latex sides under the shared layer\">", "<h3>Seven areas from head to foot</h3><p>The pattern of openings changes along the body, so each area is held a little differently.</p><img src=\"https://media.divinedunlop.com/ddtv/partners-topper-42e859afb23bd7fc9ef7.webp\" alt=\"A person lying on their side above the seven support zones\">", "<h3>Air moves through the latex</h3><p><b>Open cells</b> and <b>ventilation channels</b> let air move through the latex, not only across its top.</p><img src=\"https://media.divinedunlop.com/ddtv/ambient-a61b131f0bac8bc3a376.webp\" alt=\"Cut latex block with its open ventilation channels\">"], "stacks": []}, CSS = ".ddi-m{position:relative;container-type:inline-size;width:100%;aspect-ratio:1200/1080}.ddi-l{position:absolute;left:0;top:0;width:100%;transform:translateY(calc(var(--c)*100cqw/1200));transition:transform .6s cubic-bezier(.3,1.25,.5,1) calc(var(--n)*70ms - var(--i)*70ms),opacity .3s,filter .3s}.ddi-l img{display:block;width:100%;height:auto}.ddi-ap .ddi-l{transform:translateY(calc(var(--a)*100cqw/1200));transition-delay:calc(var(--i)*70ms),0s,0s}@media(prefers-reduced-motion:reduce){.ddi-l{transition:none!important}}.ddi-go{position:absolute!important;right:calc(var(--u)*14);top:calc(var(--u)*14);z-index:6;box-sizing:border-box;min-height:calc(var(--u)*44);padding:calc(var(--u)*10) calc(var(--u)*20)!important;border:0;border-radius:calc(var(--u)*10)!important;background:#134A70!important;color:#FFFFFF!important;font-family:inherit;font-weight:600!important;font-size:calc(var(--u)*17)!important;line-height:1.2!important;cursor:pointer;width:auto!important}.ddi-go:focus-visible{outline:calc(var(--u)*3) solid #FFFFFF;outline-offset:-calc(var(--u)*6)}.pvb~.ddi-go{top:auto;bottom:calc(var(--u)*47)}.hph .ddi-go{right:auto;left:calc(var(--u)*150);top:calc(var(--u)*20)}.ddi{position:absolute;left:0;right:0;bottom:0;z-index:31;overflow:auto;display:grid;grid-template-columns:minmax(0,58fr) minmax(0,42fr);grid-template-rows:auto minmax(0,1fr);gap:calc(var(--u)*14) calc(var(--u)*22);background:#F4F9FD;color:#134A70;padding:calc(var(--u)*20) calc(var(--u)*34) calc(var(--u)*24);font-family:Chillax,\"Chillax-Variable\",\"Helvetica Neue\",Arial,sans-serif;line-height:1.4;animation:ddiin .3s ease-out}@keyframes ddiin{from{opacity:0;transform:translateY(8px)}}.ddi *{box-sizing:border-box}.ddi :is(h2,h3,p){margin:0;padding:0}.ddi b{font-weight:600}.ddi button{all:unset;box-sizing:border-box;cursor:pointer}.ddi button:focus-visible{outline:calc(var(--u)*3) solid #134A70;outline-offset:calc(var(--u)*2)}.ddi-h{grid-column:1/-1;display:flex;align-items:center;gap:calc(var(--u)*10)}.ddi-h>div{flex:1}.ddi-h h2{font-size:calc(var(--u)*36);font-weight:600;line-height:1.15}.ddi-h p{font-size:calc(var(--u)*18);color:#34617F}.ddi .ddi-b{padding:calc(var(--u)*12) calc(var(--u)*20);border-radius:calc(var(--u)*10);background:#DCECF7;color:#134A70;font-weight:600;font-size:calc(var(--u)*17);min-height:calc(var(--u)*46);text-align:center}.ddi .ddi-d{background:#134A70;color:#FFFFFF}.ddi-s{position:relative;border-radius:calc(var(--u)*20);background:radial-gradient(circle at 45% 38%,#fff,#DCECF7 88%);overflow:hidden;display:flex;align-items:center;justify-content:center;min-height:0;cursor:pointer}.ddi-w{width:min(100%,calc(var(--u)*740))}.ddi-s>.ddi-d{position:absolute;left:calc(var(--u)*18);bottom:calc(var(--u)*18)}.ddi-k{position:absolute;right:calc(var(--u)*18);bottom:calc(var(--u)*18);display:flex;gap:calc(var(--u)*6);padding:calc(var(--u)*6);border-radius:calc(var(--u)*14);background:#FFFFFF}.ddi-k .ddi-b{background:none;min-height:calc(var(--u)*40);padding:calc(var(--u)*8) calc(var(--u)*14)}.ddi-k .ddi-b[aria-pressed=true]{background:#134A70;color:#FFFFFF}.ddi-c{display:flex;flex-direction:column;gap:calc(var(--u)*14);background:#FFFFFF;border-radius:calc(var(--u)*20);padding:calc(var(--u)*24);min-height:0}.ddi-g{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*10)}.ddi .ddi-g button{display:flex;align-items:center;gap:calc(var(--u)*12);min-height:calc(var(--u)*52);padding:calc(var(--u)*8) calc(var(--u)*14);border:1px solid #C5DCEB;border-radius:calc(var(--u)*12);font-weight:600;font-size:calc(var(--u)*18)}.ddi .ddi-g button[aria-pressed=true]{background:#DCECF7;border-color:#134A70}.ddi i{font-style:normal;display:grid;place-items:center;width:calc(var(--u)*28);height:calc(var(--u)*28);border-radius:50%;background:#DCECF7;font-size:calc(var(--u)*15);font-weight:600;flex:none}.ddi [aria-pressed=true] i{background:#134A70;color:#FFFFFF}.ddi-t{flex:1;min-height:0;display:flex;flex-direction:column}.ddi-t img{flex:1 1 0;min-height:0;width:100%;object-fit:cover;border-radius:calc(var(--u)*14);margin-top:calc(var(--u)*18);display:block}.ddi-t h3{font-size:calc(var(--u)*29);font-weight:600;line-height:1.2;margin-top:calc(var(--u)*8)}.ddi-t p{font-size:calc(var(--u)*21);margin-top:calc(var(--u)*12)}.ddi-l>i{position:absolute;transform:translate(-50%,-50%);width:calc(var(--u)*36);height:calc(var(--u)*36);font-size:calc(var(--u)*18);background:#134A70;color:#FFFFFF;border:calc(var(--u)*2) solid #fff;transition:opacity .3s}.ddi-m:not(.ddi-ap) .ddi-l>i{opacity:0}.ddi-sel .ddi-l{opacity:.34}.ddi-sel .ddi-l.ddi-on{opacity:1;filter:drop-shadow(0 0 1.1cqw #134A70) brightness(1.03)}.ddi-o{position:absolute;left:0;top:0;width:100%;height:auto;opacity:0;transition:opacity .35s;pointer-events:none}.ddi-o.ddi-on{opacity:1}.ddi-o .ddi-z{fill:#134A70;fill-opacity:.30;stroke:#fff;stroke-width:2}.ddi-o .ddi-zy{fill-opacity:.12}@media(prefers-reduced-motion:no-preference){.ddi-o.ddi-on .ddi-fl{animation:ddiflow 2.2s linear infinite}}@keyframes ddiflow{to{transform:translateY(-154px)}}@media(prefers-reduced-motion:reduce){.ddi{animation:none}}.pt .ddi{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr)}.pt .ddi-w{width:min(100%,calc(var(--u)*590))}.pt .ddi-h p{display:none}.pt .ddi-g{grid-template-columns:repeat(4,1fr)}.pt .ddi .ddi-g button{padding:calc(var(--u)*8) calc(var(--u)*10);font-size:calc(var(--u)*18);gap:calc(var(--u)*8)}.pt .ddi-t p{font-size:calc(var(--u)*23)}.pt .ddi-go{font-size:calc(var(--u)*18)!important}", busy = 0, S = {};
  function q(s) { return R.querySelector(s); }
  function all(s, f) { [].forEach.call(R.querySelectorAll(s), f); }
  function place() {   /* the engine draws its opening picture again on every return, so the button is put back when it is missing */
    if (busy) return; busy = 1;
    if (!q('#ddi-css')) { var st = document.createElement('style'); st.id = 'ddi-css'; st.textContent = CSS; R.appendChild(st); }
    var h = q('.m-home .pvw, .pvw, .hph'); if (h && !h.querySelector('[data-ddi="open"]')) { var b = document.createElement('button'); b.type = 'button'; b.className = 'ddi-go'; b.setAttribute('data-ddi', 'open'); b.textContent = 'Look Inside'; h.appendChild(b); }
    if (q('.ddi') && q('.ddq')) q('.ddi').remove();   /* certificates opened from the menu take its place */
    busy = 0;
  }
  function close(back) { var p = q('.ddi'); if (!p) return; p.remove(); if (back) { var b = q('[data-ddi="open"]'); if (b) b.focus({ preventScroll: true }); } }
  function rich() {
    var p = q('.ddi'), P = S.p < 0 ? D.intro : D.parts[S.p], sc = p.querySelector('.ddi-m');
    p.querySelector('.ddi-t').innerHTML = P; sc.classList.toggle('ddi-ap', S.ap); sc.classList.toggle('ddi-sel', S.p >= 0);
    [].forEach.call(p.querySelectorAll('.ddi-l'), function (l) { l.classList.toggle('ddi-on', S.p >= 0 && l.getAttribute('data-p').split(' ').indexOf(String(S.p)) >= 0); });
    [].forEach.call(p.querySelectorAll('.ddi-o'), function (o) { o.classList.toggle('ddi-on', o.getAttribute('data-o') === String(S.p)); });
    [].forEach.call(p.querySelectorAll('[data-ddi^="p"]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ddi') === 'p' + S.p); });
    [].forEach.call(p.querySelectorAll('[data-ddi^="s"]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ddi') === 's' + S.s); });
    p.querySelector('[data-ddi="a"]').textContent = S.ap ? 'Put It Together' : 'Take It Apart';
  }
  function open(b) {
    var st = q('.st'), hd = q('#hd') || q('header'), nv = q('[data-cert]'), p = document.createElement('section'), box = nv && nv.closest('header') || hd || nv.parentNode;
    S = { p: -1, s: 0, ap: false }; p.className = 'ddi'; p.setAttribute('aria-label', 'Look inside'); p.style.top = Math.round(box.getBoundingClientRect().bottom - st.getBoundingClientRect().top) + 'px';
    p.innerHTML = D.html; st.appendChild(p); rich(); p.querySelector('[data-ddi="a"]').focus({ preventScroll: true });
    if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) setTimeout(function () { if (q('.ddi') === p && !S.ap && S.p < 0) { S.ap = true; rich(); } }, 750);   /* it opens by itself once, to show what it can do */
  }
  function inside(P, x, y) { var i, j, c = false; for (i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
  function touch(e) {   /* which layer lies under the finger: the highest one first */
    var m = q('.ddi-m'), r = m.getBoundingClientRect(), k = 1200 / r.width, x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k, L = [].slice.call(m.querySelectorAll('.ddi-l')).reverse(), i, l, h, t;
    for (i = 0; i < L.length; i++) { l = L[i]; h = +l.getAttribute('data-h'); t = y - (l.getBoundingClientRect().top - r.top) * k; if (l.getAttribute('data-p') && inside([[34, 262], [742, 8], [1166, 120], [1166, 120 + h], [470, 432 + h], [34, 262 + h]], x, t)) return +l.getAttribute('data-p').split(' ')[0]; }
    return -1;
  }
  R.addEventListener('click', function (e) {
    var c = e.target.closest, t = c ? e.target.closest('button,a') : null, p = e.target.closest && e.target.closest('.ddi'), v = t && t.getAttribute('data-ddi'), n;
    if (v === 'open') { e.stopImmediatePropagation(); e.preventDefault(); close(); open(t); return; }
    if (!p) { if (t) close(); return; }
    e.stopImmediatePropagation(); e.preventDefault();
    if (v === 'x') close(1);
    else if (v === 'buy') { close(); var b = null; all('.nav .nv, .onav button, #hd button', function (x) { if (!b && /select|buy/i.test(x.textContent)) b = x; }); if (!b) all('.st button', function (x) { if (!b && x.offsetWidth && /choose/i.test(x.textContent)) b = x; }); if (b) b.click(); }
    else if (v === 'a') { S.ap = !S.ap; S.p = -1; rich(); }
    else if (v && v[0] === 's') { S.s = +v.slice(1); p.querySelector('.ddi-w').innerHTML = D.stacks[S.s]; p.querySelector('.ddi-m').classList.toggle('ddi-ap', S.ap); void p.offsetWidth; S.ap = true; rich(); }
    else if (v && v[0] === 'p') { n = +v.slice(1); S.p = S.p === n ? -1 : n; S.ap = true; rich(); }
    else if (!t && e.target.closest('.ddi-m')) { n = touch(e); if (n >= 0) { S.p = S.p === n ? -1 : n; S.ap = true; rich(); } }
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && q('.ddi')) { e.stopPropagation(); close(1); } }, true);
  if (window.MutationObserver) new MutationObserver(place).observe(R, { childList: true, subtree: true });
  setTimeout(place, 0);
};
/* Partners Topper (natural latex topper) Experience TV. Built by toppers/build-toppers.mjs from the approved Botanic Original Revision 18 start and host
   (botanic-tv-98b1fc000afb7b52177f.js, sha256 98b1fc000afb7b52) and the shared V3 engine. Ecwid stays the executor: options, price, bag and
   checkout are the shop's own. Starts only on the listed product, never on phones. ?ddtv=off switches it off. */
(function () {
  if (/[?&]ddtv=off\b/.test(location.search) || window.__DDTVX_TV) return;
  var me = document.currentScript && document.currentScript.src || '';
  var base = me ? me.replace(/[^/]*$/, '') : "https://media.divinedunlop.com/ddtv/";
  window.__DDTVX_CONFIG = window.__DDTVX_CONFIG || { version: "2a4bd97720", products: [830537767], phoneMaxShortSide: 600,
    base: base, fontCss: "https://api.fontshare.com/v2/css?f[]=chillax@400,500,600&display=swap" };
/* Firmness rule, EXTRACTED unchanged from the published Divine Firmness Navigator (divine-firmness front release 0.7.0, git 0ea446ec5df0).
   Only the pure decision (weight kg, height cm -> firmness) is taken; none of the 130 KB of scene, sketches or fonts. Generated by tools/build-premium-preview.mjs. */
(function (w) {
  var c={base:{softMax:48,mediumMax:87,firmMax:114,extraFirmMin:115},limits:{weight:[30,250],height:[120,230]},extraWindowsEnabled:true,windows:[{id:'xf_absolute',w:[115,999],h:[0,300],first:'X',second:null,display:'EXTRA FIRM',priority:100},{id:'xf_under_178',w:[107,114],h:[0,177],first:'X',second:null,display:'EXTRA FIRM',priority:95},{id:'firm_xf_tall_107_114',w:[107,114],h:[178,300],first:'F',second:'XF',display:'FIRM',priority:94},{id:'w106_short',w:[106,106],h:[0,169],first:'F',second:'XF',display:'FIRM',priority:93},{id:'w106_mid',w:[106,106],h:[170,187],first:'F',second:null,display:'FIRM',priority:92},{id:'w106_tall',w:[106,106],h:[188,300],first:'F',second:'FM',display:'FIRM',priority:91},{id:'firm_xf_short_88_105',w:[88,105],h:[0,166],first:'F',second:'XF',display:'FIRM',priority:90},{id:'firm_only_mid_88_105',w:[88,105],h:[167,177],first:'F',second:null,display:'FIRM',priority:89},{id:'firm_xf_tall_88_105',w:[88,105],h:[178,300],first:'F',second:'XF',display:'FIRM',priority:88},{id:'dual_first_170_175_72_88',w:[72,88],h:[170,175],first:'FM',second:'M',display:'MEDIUM',priority:87},{id:'dual_first_165_169_75_88',w:[75,88],h:[165,169],first:'FM',second:'M',display:'MEDIUM',priority:86},{id:'medium_first_exact_167_67',w:[67,67],h:[167,167],first:'M',second:'FM',display:'MEDIUM',priority:85},{id:'medium_first_exact_165_61',w:[61,63],h:[165,165],first:'M',second:'FM',display:'MEDIUM',priority:84},{id:'dual_first_61_73_158_165',w:[61,73],h:[158,165],first:'FM',second:'M',display:'MEDIUM',priority:83},{id:'dual_first_73_78_150_169',w:[73,78],h:[150,169],first:'FM',second:'M',display:'MEDIUM',priority:82},{id:'medium_first_170_175_49_60',w:[49,60],h:[170,175],first:'M',second:'FM',display:'MEDIUM',priority:81},{id:'medium_first_81_87_tall',w:[81,87],h:[180,300],first:'M',second:'FM',display:'MEDIUM',priority:80},{id:'medium_first_51_78_h160',w:[51,78],h:[160,300],first:'M',second:'FM',display:'MEDIUM',priority:79},{id:'x_dual_73_80',w:[73,80],h:[150,190],first:'M',second:'FM',display:'MEDIUM',priority:78,extra:true},{id:'x_dual_62_73_shorter',w:[62,73],h:[150,164],first:'M',second:'FM',display:'MEDIUM',priority:75,extra:true},{id:'x_dual_58_63_compact',w:[58,63],h:[158,163],first:'M',second:'FM',display:'MEDIUM',priority:74,extra:true},{id:'x_medium_soft_49_62',w:[49,62],h:[150,164],first:'M',second:'MS',display:'MEDIUM',priority:73,extra:true}]};
  var e={'SOFT':'S','MEDIUM':'M','FIRM':'F','EXTRA FIRM':'X'};
  function Q(bH,aU,aS){return bH>=aU&&bH<=aS;}
  function Y(bG){return Math.round(bG);}
  function D(bJ){if(bJ<=c.base.softMax)return'SOFT';if(bJ<=c.base.mediumMax)return'MEDIUM';if(bJ<=c.base.firmMax)return'FIRM';return'EXTRA FIRM';}
  function L(bJ,aD){const m=c.windows.filter(function(bK){return c.extraWindowsEnabled||!bK.extra;}).sort(function(i,o){return o.priority-i.priority;});for(let aG=0;aG<m.length;aG++){if(Q(bJ,m[aG].w[0],m[aG].w[1])&&Q(aD,m[aG].h[0],m[aG].h[1]))return m[aG];}return null;}
  function ai(bJ,aD){const bI=Y(bJ),aC=Y(aD);if(bI>=100&&bI<=114)return{first:'X',second:'XF',display:'EXTRA FIRM',source:'v5_xf_coir_dual_100_114',locked:true};if(aC>=150&&aC<=210&&bI>=80&&bI<=87)return{first:'F',second:'FM',display:'FIRM',source:'v4_firm_80_87',locked:true};if(bI>=72&&bI<=79&&aC>=170&&aC<=175)return{first:'F',second:'FM',display:'FIRM',source:'v4_firm_72_79_170_175',locked:true};if(bI>=75&&bI<=79&&aC>=165&&aC<=169)return{first:'F',second:'FM',display:'FIRM',source:'v4_firm_75_79_165_169',locked:true};if(aC>=150&&aC<=210&&bI>=115)return{first:'X',second:null,display:'EXTRA FIRM',source:'v4_xf_from_115',locked:true};let bt;const aE=L(bI,aC);if(aE)bt={first:aE.first,second:aE.second,display:aE.display,source:aE.id};else{const p=D(bI);bt={first:e[p],second:null,display:p,source:'base'};}if(bI>=67&&bI<=78&&aC>=150&&aC<=175&&bt.first!=='FM'&&bt.second!=='FM')bt.second='FM';return bt;}
  w.DDFirmnessCore = { limits: c.limits, bands: { softMax: c.base.softMax, mediumMax: c.base.mediumMax, firmMax: c.base.firmMax, extraFirmMin: c.base.extraFirmMin }, recommend: function (weight, height) { var r = ai(weight, height); return { display: r.display, first: r.first, second: r.second, source: r.source }; } };
}(window));
/* SELECTION RULES of the Botanic configuration: one place for the laws the owner set (12 November 2026), shared by the large
   television and the mobile configuration. Pure functions, no page, no store: they decide what the single Add to Bag button
   shows and what the checkout is made of. Formatting of money is left to the screen; nothing here calculates a store price.

   The four choices, in the order the customer makes them: size, firmness, depth, cover.
   The five factors of a price: size, firmness, depth, cover and the promotion Ecwid applies (never its name).

   LAWS
   1. The button is READY only when all four choices are covered. READY lights it (larger, crisp ring); clicking it adds the mattress.
   2. Once the four are covered, changing any one of them keeps the button active: it is READY again for the new configuration.
   3. When the bag holds exactly the four choices, the same button is Go to Checkout (a second click opens the shopping cart).
   4. Whatever is missing is named, so the customer always knows where they are: "Still to choose: Size · Cover".
   5. Go to Checkout opens the SHOPPING CART (Ecwid's own protocol). The order there is built by Ecwid and Equity from the four
      choices and the promotion; the five factors are its lines. The customer enters the e-mail in the cart, then continues to
      checkout. A coupon or an e-mail code is entered there, never here.

   Each choice is an object with a key that identifies the choice (a value, an index or a label); a missing choice is null/undefined. */
(function (g) {
  'use strict';
  var ORDER = [['size', 'Size'], ['firmness', 'Firmness'], ['depth', 'Depth'], ['cover', 'Cover']];
  var ORDER_SHOP = [ORDER[0], ORDER[2], ORDER[1], ORDER[3]];   // Size, Depth, Firmness, Cover

  /* the names of the choices that are still missing, in the customer's order */
  function missing(sel, order) {
    return (order || ORDER).filter(function (o) { return !(sel && sel[o[0]] && sel[o[0]].key != null && sel[o[0]].key !== ''); }).map(function (o) { return o[1]; });
  }
  function complete(sel) { return missing(sel).length === 0; }

  /* identifies one whole configuration; '' while anything is missing */
  function signature(sel) {
    if (!complete(sel)) return '';
    return ORDER.map(function (o) { return o[0] + '=' + sel[o[0]].key; }).join('|');
  }

  /* the face of the one bag button.
     bagSig: the signature Ecwid confirmed as being in the bag (or '' when nothing is in the bag). */
  function bagFace(sel, bagSig, order) {   // order (optional): the order the screen asks in; the large television asks Size, Depth, Firmness, Cover like the shop's own options
    if (!complete(sel)) return { face: 'add', enabled: false, ready: false, text: 'Add to Bag', guide: 'Still to choose: ' + missing(sel, order).join(' · ') };
    if (bagSig && bagSig === signature(sel)) return { face: 'checkout', enabled: true, ready: false, text: 'Go to Checkout', guide: 'Added to your bag' };
    return { face: 'add', enabled: true, ready: true, text: 'Add to Bag', guide: bagSig ? 'Your new choice is not in the bag yet: Add to Bag again' : 'Ready to order: all four choices are made' };
  }

  /* the lines the shopping cart is built from: the five factors, in order, and the promotion as the store shows it */
  function checkoutLines(sel, promoPct) {
    var lines = ORDER.map(function (o) { return { factor: o[1], value: sel && sel[o[0]] ? sel[o[0]].label : null }; });
    lines.push({ factor: 'Promotion', value: promoPct ? 'Save ' + promoPct + '%' : null });
    return lines;
  }

  var api = { ORDER: ORDER, ORDER_SHOP: ORDER_SHOP, missing: missing, complete: complete, signature: signature, bagFace: bagFace, checkoutLines: checkoutLines };
  g.DDRules = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
}(typeof window !== 'undefined' ? window : globalThis));

  /* A TOPPER on the shared V3 engine: every change is a counted patch of ambient/src/engine-patches.mjs and toppers/src/topper-patches.mjs.
     BOTANIC EXPERIENCE, VERSION 3 (the owner's V3 books, 15 Dec 2026). One engine for Botanic Dual Plush and Botanic Original.
     Overview (the first screen: the model's preview film, the band, Comfort / Adaptation / Support, Your Selection) · the reading
     (two rows of topics, the questions, Quick Answer / Deep Dive) · A Closer Look · Gallery · the full film · Select & Buy · Review.
     Inherited from the Bio Comfort engine (BC06): one stage in frame units, one state object that keeps the reading place, the entry
     point of the gallery and A Closer Look, and every choice, while the customer moves between screens and the two views.
     Ecwid stays the executor: the host (below) sets the shop's own dropdowns, reads the shop's own price and presses the shop's own
     Add to Bag, only when the customer presses ours. Sizes, depths and fabrics are read from the shop's own options, never typed here;
     no price is calculated here. Reading never selects; a suggestion never selects.
     Placeholders (__X__) are filled in by v3/build-v3.mjs. */
  window.__DDTVX_TV = function (R, H) {
    'use strict';
    var CSS = ".v3{--w:#fff;font-family:Chillax,'Chillax',system-ui,-apple-system,'Segoe UI',sans-serif;color:var(--text);-webkit-font-smoothing:antialiased;width:100%;display:flex;justify-content:center;line-height:1.35}:where(.v3) *{box-sizing:border-box;margin:0;padding:0}:where(.v3) :where(button,a,input){font:inherit;color:inherit}:where(.v3) button{background:none;border:0;cursor:pointer;text-align:left}:where(.v3) button:disabled{cursor:default}.v3 b{font-weight:600}.v3 svg{width:calc(var(--u)*16);height:calc(var(--u)*16);flex:none}.v3 :focus-visible{outline:calc(var(--u)*3) solid var(--dark);outline-offset:calc(var(--u)*2);border-radius:calc(var(--u)*8)}.st{position:relative;background:var(--bg);overflow:hidden}.st>*{position:absolute}.v3 [hidden]{display:none!important}.v3 h1[tabindex=\"-1\"]:focus{outline:none}.hd{left:0;top:0;width:calc(var(--u)*1560);height:calc(var(--u)*82);background:var(--w);display:block}.sig{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*6);padding:calc(var(--u)*4) calc(var(--u)*6);display:flex;flex-direction:column;gap:calc(var(--u)*2);border-radius:calc(var(--u)*10)}.sig .n1{font-size:calc(var(--u)*32);font-weight:600;line-height:1.1;letter-spacing:calc(var(--u)*-.2)}.sig .n1 em{font-style:normal;color:var(--acc2,var(--dark))}.sig .n2{font-size:calc(var(--u)*15);font-weight:400;color:var(--text)}.nav{position:absolute;left:calc(var(--u)*468);top:calc(var(--u)*9);display:flex;gap:calc(var(--u)*16)}.nv{width:calc(var(--u)*134);height:calc(var(--u)*65);display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*18);font-weight:600;position:relative;color:var(--text)}.nv.on::after{content:'';position:absolute;left:calc(var(--u)*18);right:calc(var(--u)*18);bottom:calc(var(--u)*8);height:calc(var(--u)*4);border-radius:calc(var(--u)*2);background:var(--uline,var(--line))}.nv:hover{color:var(--dark)}.vw{position:absolute;left:calc(var(--u)*1178);top:calc(var(--u)*19);display:flex}.vt{width:calc(var(--u)*166);height:calc(var(--u)*45);border-radius:calc(var(--u)*10);font-size:calc(var(--u)*16);font-weight:600;display:flex;align-items:center;justify-content:center;background:var(--mute)}.vt.on{background:var(--text);color:#fff}.vt:not(.on):hover{background:var(--sel)}.fb{height:calc(var(--u)*51);padding:0 calc(var(--u)*22);border-radius:calc(var(--u)*12);background:var(--sel);border:calc(var(--u)*1.5) solid var(--fbl,transparent);font-size:calc(var(--u)*18);font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:calc(var(--u)*10);white-space:nowrap}.fb:hover{background:var(--line)}.fb.dk{background:var(--text);color:#fff;border-color:var(--text)}.fb.dk:hover{background:var(--dark)}.fb.sm{height:calc(var(--u)*43);font-size:calc(var(--u)*16);padding:0 calc(var(--u)*18)}.fb i,.nv i,.ygl i,.ott i,.sth p i{font-style:normal;color:var(--line);padding:0 calc(var(--u)*4)}.fb.dk svg{width:calc(var(--u)*18);height:calc(var(--u)*18)}.lk{font-size:calc(var(--u)*18);font-weight:600;color:var(--dark);display:inline-flex;align-items:center;gap:calc(var(--u)*8);padding:calc(var(--u)*6) calc(var(--u)*4);text-decoration:none}.lk:hover{text-decoration:underline;text-underline-offset:calc(var(--u)*5)}.rt{left:calc(var(--u)*1163);top:calc(var(--u)*104);width:calc(var(--u)*371);height:calc(var(--u)*831);background:var(--w);border-radius:calc(var(--u)*24);overflow:hidden;display:flex;flex-direction:column}.k-q .rt{left:calc(var(--u)*1145);top:calc(var(--u)*205);width:calc(var(--u)*389);height:calc(var(--u)*730);border-radius:calc(var(--u)*18)}.ysh{background:var(--text);color:#fff;padding:calc(var(--u)*20) calc(var(--u)*24) calc(var(--u)*18);height:calc(var(--u)*97)}.ysh h2{font-size:calc(var(--u)*28);font-weight:600}.ysh p{font-size:calc(var(--u)*17);font-weight:600;margin-top:calc(var(--u)*4);color:#E9DFD6}.ysh.lt{background:none;color:var(--text);height:auto;padding:calc(var(--u)*30) calc(var(--u)*22) calc(var(--u)*6)}.ysh.lt h2{font-size:calc(var(--u)*27)}.yph{display:block;margin:calc(var(--u)*20) auto 0;width:calc(var(--u)*333);height:calc(var(--u)*107);border-radius:calc(var(--u)*6);overflow:hidden}.k-q .yph{width:calc(var(--u)*346);height:calc(var(--u)*111);margin-top:calc(var(--u)*14)}.yph img{width:100%;height:100%;object-fit:cover;display:block}.ygl{display:block;margin:calc(var(--u)*12) auto 0;font-size:calc(var(--u)*16);font-weight:600;color:var(--dark);text-align:center;padding:calc(var(--u)*4) calc(var(--u)*8)}.ys{list-style:none;margin:calc(var(--u)*10) calc(var(--u)*19) 0;border-top:calc(var(--u)*1.5) solid var(--sel)}.k-q .ys{margin-top:calc(var(--u)*24)}.yr{width:100%;height:calc(var(--u)*75);display:flex;align-items:center;gap:calc(var(--u)*14);padding:0 calc(var(--u)*4);border-bottom:calc(var(--u)*1.5) solid var(--sel)}.k-q .yr{height:calc(var(--u)*66)}.yr .nu{width:calc(var(--u)*34);font-size:calc(var(--u)*19);font-weight:600}.yr .tx{flex:1;display:flex;flex-direction:column;min-width:0}.yr .tx b{font-size:calc(var(--u)*20)}.k-q .yr .tx b{font-size:calc(var(--u)*19)}.yr .tx span{font-size:calc(var(--u)*16);color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.yr.done .tx span{color:var(--dark);font-weight:600;font-size:calc(var(--u)*15)}.yr svg{width:calc(var(--u)*22);height:calc(var(--u)*22)}.yr em{font-style:normal;font-size:calc(var(--u)*15);font-weight:600;color:var(--dark);border-bottom:calc(var(--u)*2) solid var(--line)}.yr:hover,.yr.cur{background:var(--sel)}.yp{margin:calc(var(--u)*14) calc(var(--u)*23) 0;min-height:calc(var(--u)*58)}.yp .p1{font-size:calc(var(--u)*21);font-weight:600}.yp .p0{font-size:calc(var(--u)*24);font-weight:600;color:var(--dark)}.yp .p0 s{font-size:calc(var(--u)*17);color:var(--ink2);font-weight:400;margin-left:calc(var(--u)*6)}.yp .pb{font-size:calc(var(--u)*14);font-weight:600;color:var(--dark)}.yp .p2{font-size:calc(var(--u)*14);color:var(--ink2);line-height:1.3}.yrv{margin:auto calc(var(--u)*22) 0;height:calc(var(--u)*46);border-radius:calc(var(--u)*10);background:var(--sel);border:calc(var(--u)*1.5) solid var(--fbl,transparent);font-size:calc(var(--u)*18);font-weight:600;display:flex;align-items:center;justify-content:center}.yrv:hover{background:var(--line)}.bag{margin:calc(var(--u)*12) calc(var(--u)*22) calc(var(--u)*22);height:calc(var(--u)*46);border-radius:calc(var(--u)*10);background:var(--mute);color:#8F8580;font-size:calc(var(--u)*18);font-weight:600;display:flex;align-items:center;justify-content:center}.bag.ok{background:var(--acc,var(--dark));color:var(--acct,#fff)}.bag.ok:hover{background:var(--acch,var(--text));color:var(--acct,#fff)}.mn{left:0;top:0;width:calc(var(--u)*1560);height:calc(var(--u)*960);pointer-events:none}.mn>*{pointer-events:auto;position:absolute}.kk{font-size:calc(var(--u)*16);font-weight:600;letter-spacing:calc(var(--u)*.6);text-transform:uppercase;color:var(--acc2,var(--dark))}.ovm{left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*416);background:var(--w);border-radius:calc(var(--u)*20)}.ovt{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*28);width:calc(var(--u)*560)}.ott{margin-top:calc(var(--u)*16);display:flex;flex-direction:column}.ott span{line-height:1.15;letter-spacing:calc(var(--u)*-.2)}.otx{margin-top:calc(var(--u)*22);font-size:calc(var(--u)*22)}.oac{margin-top:calc(var(--u)*24);display:flex;gap:calc(var(--u)*10)}.oac .fb{height:calc(var(--u)*54)}.oac .fb.dk{border-radius:calc(var(--u)*27);padding:0 calc(var(--u)*26) 0 calc(var(--u)*22)}.olk{margin-top:calc(var(--u)*12);font-size:calc(var(--u)*17);font-weight:600;color:var(--dark);display:inline-flex;align-items:center;gap:calc(var(--u)*10);padding:calc(var(--u)*6) calc(var(--u)*2)}.pvw{position:absolute}.pv{position:relative;background:#211b18;overflow:hidden}.pv video{width:100%;height:100%;object-fit:cover;display:block;background:#211b18}.pve{position:absolute;left:0;right:0;bottom:0;padding:calc(var(--u)*10) calc(var(--u)*14);background:rgba(33,27,24,.82);color:#fff;font-size:calc(var(--u)*15)}.pvb{display:flex;justify-content:space-between;align-items:center;margin-top:calc(var(--u)*4);font-size:calc(var(--u)*16);color:var(--ink2)}.pvc{font-size:calc(var(--u)*16);font-weight:600;color:var(--dark);padding:calc(var(--u)*4) 0;border-bottom:calc(var(--u)*3) solid var(--uline,var(--line))}.pvb i{font-style:normal;padding:0 calc(var(--u)*8)}.pvw.in{position:relative;display:flex;flex-direction:column;align-items:center}.oband{left:calc(var(--u)*26);top:calc(var(--u)*522);width:calc(var(--u)*1114);height:calc(var(--u)*80);background:var(--text);border-radius:calc(var(--u)*14);display:flex;align-items:stretch;overflow:hidden}.ob{color:#fff;display:flex;align-items:center;padding:0 calc(var(--u)*12);border-left:calc(var(--u)*1.5) solid rgba(255,255,255,.35);margin:calc(var(--u)*16) 0;font-size:calc(var(--u)*18);white-space:nowrap}.ob:hover{background:rgba(255,255,255,.08)}.ob.o0{border:0;margin:0;padding:0 calc(var(--u)*22) 0 0;gap:calc(var(--u)*18);width:calc(var(--u)*312)}.ob.o0 img{width:calc(var(--u)*78);height:calc(var(--u)*76);object-fit:cover;margin:calc(var(--u)*2) 0 0 calc(var(--u)*12);border-radius:calc(var(--u)*4)}.ob.o0 span{display:flex;flex-direction:column}.ob.o0 b{font-size:calc(var(--u)*20)}.ob.o0 small{font-size:calc(var(--u)*14);color:var(--accl,#E9DFD6);display:flex;align-items:center;gap:calc(var(--u)*6)}.ob.o0 svg{width:calc(var(--u)*12);height:calc(var(--u)*12)}.ob:nth-child(2){width:calc(var(--u)*222);justify-content:center}.ob:nth-child(3){width:calc(var(--u)*246);justify-content:center}.ob:nth-child(4){flex:1;justify-content:center}.olow{left:calc(var(--u)*26);top:calc(var(--u)*605);width:calc(var(--u)*1114);height:calc(var(--u)*330);background:var(--w);border-radius:calc(var(--u)*20)}.otabs{position:absolute;left:calc(var(--u)*25);top:calc(var(--u)*12);width:calc(var(--u)*540);display:flex;border-bottom:calc(var(--u)*1.5) solid var(--sel)}.otab,.om{height:calc(var(--u)*51);flex:1;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*20);font-weight:600;color:var(--dark);position:relative}.otab.on,.om.on{color:var(--text)}.otab.on::after,.om.on::after{content:'';position:absolute;left:0;right:0;bottom:calc(var(--u)*-2);height:calc(var(--u)*4);background:var(--uline,var(--line))}.omode{position:absolute;left:calc(var(--u)*697);top:calc(var(--u)*12);width:calc(var(--u)*380);display:flex;border-bottom:calc(var(--u)*1.5) solid var(--sel)}.olim{position:absolute;left:calc(var(--u)*17);top:calc(var(--u)*77);width:calc(var(--u)*403);height:calc(var(--u)*240);display:flex;flex-direction:column;align-items:center}.oim{width:calc(var(--u)*403);height:calc(var(--u)*190);display:flex;align-items:center;justify-content:center}.oim img{max-width:100%;max-height:100%;object-fit:contain}.olk2,.olk3{font-size:calc(var(--u)*16);font-weight:600;color:var(--dark);display:inline-flex;align-items:center;gap:calc(var(--u)*10);margin-top:calc(var(--u)*10);padding:calc(var(--u)*4)}.olk2 svg,.olk3 svg,.olk svg{width:calc(var(--u)*14);height:calc(var(--u)*14)}.ocard{position:absolute;left:calc(var(--u)*438);top:calc(var(--u)*80);width:calc(var(--u)*640);height:calc(var(--u)*240)}.ocard h2{font-size:calc(var(--u)*30);font-weight:600}.ocard p{font-size:calc(var(--u)*22);margin-top:calc(var(--u)*14)}.olk3{position:absolute;left:0;bottom:0;font-size:calc(var(--u)*18)}.band{left:calc(var(--u)*26);top:calc(var(--u)*98);width:calc(var(--u)*1508);display:grid;grid-template-columns:repeat(6,calc(var(--u)*246));column-gap:calc(var(--u)*5.4);row-gap:calc(var(--u)*5)}.tb{height:calc(var(--u)*45);background:var(--w);border-radius:calc(var(--u)*8);font-size:calc(var(--u)*17);font-weight:600;display:flex;align-items:center;justify-content:center;border-bottom:calc(var(--u)*2) solid var(--sel)}.tb:hover{background:var(--sel)}.tb.on{background:var(--sel);border-bottom:calc(var(--u)*4) solid var(--dark)}.tb.gv{background:var(--sel)}.lc{left:calc(var(--u)*26);top:calc(var(--u)*205);width:calc(var(--u)*329);height:calc(var(--u)*730);background:var(--w);border-radius:calc(var(--u)*18);padding:calc(var(--u)*22) calc(var(--u)*9) 0}.lh{font-size:calc(var(--u)*28);font-weight:600;padding:calc(var(--u)*8) calc(var(--u)*11) calc(var(--u)*22)}.ql{list-style:none}.qb{width:calc(var(--u)*312);height:calc(var(--u)*64);display:flex;align-items:center;justify-content:space-between;padding:0 calc(var(--u)*18) 0 calc(var(--u)*16);font-size:calc(var(--u)*18);font-weight:600;border-bottom:calc(var(--u)*1.5) solid var(--sel);border-left:calc(var(--u)*5) solid transparent}.ql.dn .qb{height:calc(var(--u)*58);font-size:calc(var(--u)*17)}.qb:hover{background:var(--sel)}.qb.on{background:var(--sel);border-left-color:var(--dark)}.qb svg{width:calc(var(--u)*18);height:calc(var(--u)*18)}.lc .all{position:absolute;left:calc(var(--u)*19);bottom:calc(var(--u)*16);width:calc(var(--u)*268);height:calc(var(--u)*40)}.cc{left:calc(var(--u)*370);top:calc(var(--u)*205);width:calc(var(--u)*760);height:calc(var(--u)*730);background:var(--w);border-radius:calc(var(--u)*18)}.tabs{position:absolute;left:calc(var(--u)*27);top:calc(var(--u)*18);width:calc(var(--u)*702);display:flex;border-bottom:calc(var(--u)*1.5) solid var(--sel)}.tab{flex:1;height:calc(var(--u)*51);display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*20);font-weight:600;color:var(--dark);position:relative}.tab.on{color:var(--text)}.tab.on::after{content:'';position:absolute;left:0;right:0;bottom:calc(var(--u)*-2);height:calc(var(--u)*4);background:var(--uline,var(--line))}.tab:disabled{opacity:.4}.qt{position:absolute;left:calc(var(--u)*29);top:calc(var(--u)*84);width:calc(var(--u)*700);font-size:calc(var(--u)*32);font-weight:600;line-height:1.2}.qf{position:absolute;left:calc(var(--u)*10);top:calc(var(--u)*139);width:calc(var(--u)*740);height:calc(var(--u)*241);display:flex;align-items:center;justify-content:center}.row{position:absolute;left:calc(var(--u)*35);top:calc(var(--u)*387);width:calc(var(--u)*690);display:flex;gap:calc(var(--u)*16);justify-content:space-between}.row .fb{flex:1}.row .fb.dk{flex:0 0 calc(var(--u)*243);border-radius:calc(var(--u)*26)}.row.one .fb{flex:1}.lead{position:absolute;left:calc(var(--u)*35);top:calc(var(--u)*458);width:calc(var(--u)*690);font-size:calc(var(--u)*24)}.part{position:absolute;left:calc(var(--u)*34);top:calc(var(--u)*446);width:calc(var(--u)*690);display:flex;justify-content:space-between;align-items:baseline}.part h2{font-size:calc(var(--u)*22);font-weight:600;color:var(--dark)}.part .pn{font-size:calc(var(--u)*19);font-weight:600}.body{position:absolute;left:calc(var(--u)*34);top:calc(var(--u)*492);width:calc(var(--u)*690);font-size:calc(var(--u)*22)}.cc .ft{position:absolute;left:calc(var(--u)*34);top:calc(var(--u)*650);width:calc(var(--u)*690);display:flex;gap:calc(var(--u)*28)}.cc .ft .fb{flex:1}.cc .ft .fb:first-child{flex:0 0 calc(var(--u)*302)}.fig{position:relative;flex:none}.fig>img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:block;user-select:none}.fig .lb{position:absolute;white-space:nowrap;line-height:1.1;font-weight:400}.fig .lb b{font-weight:600}.fig .lb.w{color:#fff}.fig .lb.hi{color:var(--dark)}.fig .lb.hi b{color:var(--dark)}.fig .lb[data-lg]{padding:calc(var(--u)*2) calc(var(--u)*6);margin:calc(var(--u)*-2) calc(var(--u)*-6);border-radius:calc(var(--u)*6)}.fig .lb[data-lg].hi{background:var(--sel)}.fig .mk{position:absolute;width:calc(var(--u)*44);height:calc(var(--u)*34);border-radius:calc(var(--u)*7);background:transparent;color:#fff;font-size:calc(var(--u)*16);font-weight:600;display:flex;align-items:center;justify-content:center;z-index:3}.fig .mk.hi,.fig .mk:hover{box-shadow:0 0 0 calc(var(--u)*3) var(--w),0 0 0 calc(var(--u)*6) var(--line)}.fig .hot{position:absolute;z-index:3}.m-all .ah{left:calc(var(--u)*26);top:calc(var(--u)*96);width:calc(var(--u)*1508);height:calc(var(--u)*64);display:flex;align-items:center;gap:calc(var(--u)*20)}.ah h1{font-size:calc(var(--u)*29);font-weight:600;margin-right:auto;padding-left:calc(var(--u)*14)}.ah h1 i{font-style:normal;color:var(--line)}.m-all .cols{left:calc(var(--u)*26);top:calc(var(--u)*172);width:calc(var(--u)*1508);height:calc(var(--u)*763);background:var(--w);border-radius:calc(var(--u)*18);padding:calc(var(--u)*16) calc(var(--u)*3)}.arow{display:grid;grid-template-columns:repeat(4,1fr);gap:0 calc(var(--u)*20);margin-bottom:calc(var(--u)*18)}.tg h2{font-size:calc(var(--u)*22);font-weight:600;padding:calc(var(--u)*6) calc(var(--u)*20) calc(var(--u)*10)}.tg ol{list-style:none}.ab{width:100%;height:calc(var(--u)*37);display:flex;align-items:center;justify-content:space-between;padding:0 calc(var(--u)*20);font-size:calc(var(--u)*17)}.ab:hover{background:var(--sel)}.ab svg{width:calc(var(--u)*15);height:calc(var(--u)*15);color:var(--dark)}.m-gal .gh,.m-big .gh{left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*80);display:flex;align-items:center;gap:calc(var(--u)*14);padding:0 calc(var(--u)*22);background:var(--w);border-radius:calc(var(--u)*20) calc(var(--u)*20) 0 0}.gh h1{font-size:calc(var(--u)*30);font-weight:600;margin-right:auto}.m-gal .gg,.m-big .gg{left:calc(var(--u)*26);top:calc(var(--u)*184);width:calc(var(--u)*1114);height:calc(var(--u)*751);background:var(--w);border-radius:0 0 calc(var(--u)*20) calc(var(--u)*20);list-style:none;display:grid;grid-template-columns:repeat(3,calc(var(--u)*354));grid-auto-rows:calc(var(--u)*168);gap:calc(var(--u)*12) calc(var(--u)*14);padding:calc(var(--u)*14) calc(var(--u)*8)}.m-gal .gg.dg{grid-auto-rows:calc(var(--u)*132);gap:calc(var(--u)*12) calc(var(--u)*14)}.gg.dg .gt{height:calc(var(--u)*132);padding:calc(var(--u)*6) calc(var(--u)*8)}.gg.dg .gt .im{height:calc(var(--u)*86)}.gg.dg .gt .cp{margin-top:calc(var(--u)*4);font-size:calc(var(--u)*15)}.gt{width:calc(var(--u)*354);height:calc(var(--u)*168);display:flex;flex-direction:column;align-items:center;border-radius:calc(var(--u)*12);padding:calc(var(--u)*8)}.gt:hover{background:var(--sel)}.gt .im{height:calc(var(--u)*106);width:100%;display:flex;align-items:center;justify-content:center}.gt img{max-width:100%;max-height:100%;object-fit:contain}.gt .cp{font-size:calc(var(--u)*16);font-weight:600;margin-top:calc(var(--u)*7);text-align:center;line-height:1.15}.m-gal .gm,.m-big .gm{left:calc(var(--u)*110);top:calc(var(--u)*184);width:calc(var(--u)*946);height:calc(var(--u)*560);background:var(--w);display:flex;align-items:center;justify-content:center;padding:calc(var(--u)*8) calc(var(--u)*6);cursor:zoom-in}.m-gal .gx,.m-big .gx{top:calc(var(--u)*184);width:calc(var(--u)*84);height:calc(var(--u)*560);background:var(--w);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*8);font-size:calc(var(--u)*17);font-weight:600;color:var(--dark)}.gx.pr{left:calc(var(--u)*26)}.gx.nx{left:calc(var(--u)*1056);flex-direction:column-reverse}.gx svg{width:calc(var(--u)*34);height:calc(var(--u)*34);padding:calc(var(--u)*7);border-radius:50%;background:var(--sel);box-sizing:border-box;transition:background .15s}.gx:hover svg,.gx:focus-visible svg{background:var(--text);color:#fff}.m-gal .gs,.m-big .gs{left:calc(var(--u)*26);top:calc(var(--u)*744);width:calc(var(--u)*1114);height:calc(var(--u)*91);background:var(--w);list-style:none;display:flex;gap:calc(var(--u)*7);align-items:center;padding:0 calc(var(--u)*20);border-top:calc(var(--u)*1.5) solid var(--sel)}.gs li{flex:1 1 0;min-width:0;max-width:calc(var(--u)*92)}.gsb{width:100%;height:calc(var(--u)*66);border-radius:calc(var(--u)*9);padding:calc(var(--u)*3);display:flex;align-items:center;justify-content:center;border:calc(var(--u)*2.5) solid transparent;background:var(--bg);opacity:.78}.gsb:hover{opacity:1;border-color:var(--line)}.gsb.on{opacity:1;border-color:var(--dark);background:var(--w)}.gsb img{max-width:100%;max-height:100%;object-fit:contain}.gm img{max-width:100%;max-height:100%;object-fit:contain}.m-gal .gn,.m-big .gn{left:calc(var(--u)*26);top:calc(var(--u)*835);width:calc(var(--u)*1114);height:calc(var(--u)*100);background:var(--w);border-radius:0 0 calc(var(--u)*20) calc(var(--u)*20);display:flex;align-items:center;gap:calc(var(--u)*14);padding:0 calc(var(--u)*20)}.gn p{font-size:calc(var(--u)*20);font-weight:600;margin:0 auto 0 calc(var(--u)*6)}.ov{left:0;top:0;width:calc(var(--u)*1560);height:calc(var(--u)*960);background:rgba(33,27,24,.94);z-index:20}.bgh{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*20);width:calc(var(--u)*1500);display:flex;align-items:center;gap:calc(var(--u)*14);color:#fff}.bgh h1{font-size:calc(var(--u)*26);font-weight:600;margin-right:auto}.xc{width:calc(var(--u)*51);height:calc(var(--u)*51);border-radius:calc(var(--u)*12);background:var(--sel);color:var(--text);display:flex;align-items:center;justify-content:center}.xc svg{width:calc(var(--u)*22);height:calc(var(--u)*22)}.bgi{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*92);width:calc(var(--u)*1500);height:calc(var(--u)*846);display:flex;align-items:center;justify-content:center}.bgi img{max-width:100%;max-height:100%;object-fit:contain}.m-study .sh{left:calc(var(--u)*26);top:calc(var(--u)*96);width:calc(var(--u)*1508);height:calc(var(--u)*130)}.sh .kk{position:absolute;left:calc(var(--u)*22);top:calc(var(--u)*24);font-size:calc(var(--u)*16)}.sh h1{position:absolute;left:calc(var(--u)*20);top:calc(var(--u)*50);font-size:calc(var(--u)*42);font-weight:600}.sh .fb{position:absolute;right:calc(var(--u)*29);top:calc(var(--u)*34);width:calc(var(--u)*262)}.m-study .sfig{left:calc(var(--u)*34);top:calc(var(--u)*240);width:calc(var(--u)*888);height:calc(var(--u)*642);background:var(--w);border-radius:calc(var(--u)*18);display:flex;align-items:center;justify-content:center}.m-study .sic{left:calc(var(--u)*946);top:calc(var(--u)*240);width:calc(var(--u)*581);height:calc(var(--u)*642);background:var(--w);border-radius:calc(var(--u)*18);padding:calc(var(--u)*16) calc(var(--u)*30) 0}.sh.hs h1{top:calc(var(--u)*42)}.sh .sb{position:absolute;left:calc(var(--u)*20);top:calc(var(--u)*97);width:calc(var(--u)*1000);font-size:calc(var(--u)*18);color:var(--ink2,var(--text))}.m-study .sfig.lay{overflow:hidden}.lyb{position:relative}.lyb .lyp{position:absolute;display:block;max-width:none;user-select:none}.lyb .bd{position:absolute;z-index:1;background:transparent;border:0;border-radius:calc(var(--u)*14);cursor:pointer;transition:background .15s,box-shadow .15s}.lyb .bd.hi{background:rgba(120,78,61,.10);box-shadow:inset 0 0 0 calc(var(--u)*3) var(--dark)}.lyb .gb{position:absolute;left:calc(var(--u)*44);width:calc(var(--u)*6);border-radius:calc(var(--u)*3);background:var(--line)}.lyb .gl{position:absolute;left:calc(var(--u)*8);width:calc(var(--u)*30);display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;transform:rotate(180deg);font-size:calc(var(--u)*13);font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--ink2,var(--text));white-space:nowrap;overflow:hidden}.lyb .ld{position:absolute;height:0;border-top:calc(var(--u)*2) dotted var(--line);transform:translateY(calc(var(--u)*-1))}.lyb .mk{position:absolute;z-index:3;width:calc(var(--u)*30);height:calc(var(--u)*30);border-radius:50%;background:var(--text);color:#fff;font-size:calc(var(--u)*13);font-weight:600;display:flex;align-items:center;justify-content:center;padding:0;border:0}.lyb .mk:hover,.lyb .mk.hi{background:var(--dark);box-shadow:0 0 0 calc(var(--u)*3) var(--w),0 0 0 calc(var(--u)*6) var(--dark)}.lyb .chs{position:absolute;left:calc(var(--u)*24);right:calc(var(--u)*24);list-style:none;display:flex;gap:calc(var(--u)*8);height:calc(var(--u)*46)}.lyb .chs li{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 calc(var(--u)*8);border-radius:calc(var(--u)*10);background:var(--sel);color:var(--text);font-size:calc(var(--u)*13);font-weight:600;letter-spacing:.06em;text-transform:uppercase;line-height:1.2}.si.six{display:grid;grid-template-rows:repeat(4,1fr);height:calc(100% - calc(var(--u)*4))}.si.six li{margin:0;padding:calc(var(--u)*12) calc(var(--u)*8) calc(var(--u)*8) calc(var(--u)*54);min-height:0;overflow:hidden}.si.six .no{top:calc(var(--u)*14);font-size:calc(var(--u)*20);left:calc(var(--u)*6)}.si.six h2{font-size:calc(var(--u)*23);line-height:1.2}.si.six p{font-size:calc(var(--u)*17);margin-top:calc(var(--u)*4);line-height:1.3}.si.six .no{margin-top:0}.m-study .sic:has(.si.six){padding:calc(var(--u)*14) calc(var(--u)*26) 0}.m-study .sic:has(.si.six) .cta{height:calc(var(--u)*54);bottom:calc(var(--u)*22)}.m-study .sic:has(.si.six) .si.six{height:calc(100% - calc(var(--u)*82))}.si.six li.hi{background:var(--sel)}.pt .m-study .sic:has(.si.six) .si.six{grid-template-columns:1fr 1fr;grid-template-rows:repeat(2,1fr);grid-auto-flow:column;column-gap:calc(var(--u)*30);height:calc(100% - calc(var(--u)*92))}.pt .si.six p{font-size:calc(var(--u)*19)}.si{list-style:none}.si li{position:relative;padding:calc(var(--u)*12) calc(var(--u)*8) calc(var(--u)*26) calc(var(--u)*58);border-bottom:calc(var(--u)*1.5) solid var(--sel);margin-bottom:calc(var(--u)*12);border-radius:calc(var(--u)*10)}.si li:last-child{border-bottom:0}.si li.hi{background:var(--sel)}.si .no{position:absolute;left:calc(var(--u)*4);top:calc(var(--u)*14);font-size:calc(var(--u)*19);font-weight:600;color:var(--dark)}.si h2{font-size:calc(var(--u)*23);font-weight:600}.si p{font-size:calc(var(--u)*19);margin-top:calc(var(--u)*8)}.sic .cta{position:absolute;left:calc(var(--u)*33);right:calc(var(--u)*33);bottom:calc(var(--u)*33);height:calc(var(--u)*60)}.m-study .sn{left:calc(var(--u)*26);top:calc(var(--u)*893);width:calc(var(--u)*1508);height:calc(var(--u)*56);display:flex;align-items:center;justify-content:space-between;padding:0 calc(var(--u)*14) 0 calc(var(--u)*20)}.sn nav{display:flex;gap:calc(var(--u)*13)}.sno{width:calc(var(--u)*80);height:calc(var(--u)*46);border-radius:calc(var(--u)*10);background:var(--w);font-size:calc(var(--u)*18);font-weight:600;display:flex;align-items:center;justify-content:center}.sno.on{background:var(--text);color:#fff}.sno:hover:not(.on){background:var(--sel)}.m-fit::before{content:'';position:absolute;left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*831);background:var(--w);border-radius:calc(var(--u)*20)}.m-fit .kk2{left:calc(var(--u)*61);top:calc(var(--u)*135);font-size:calc(var(--u)*18);font-weight:600;color:var(--dark)}.m-fit .ft1{left:calc(var(--u)*60);top:calc(var(--u)*168);font-size:calc(var(--u)*41);font-weight:600}.m-fit .fitf{position:absolute;left:calc(var(--u)*62);top:calc(var(--u)*258)}.m-fit .fi{left:calc(var(--u)*600);top:calc(var(--u)*250);width:calc(var(--u)*510);height:calc(var(--u)*560);display:flex;flex-direction:column;gap:calc(var(--u)*30)}.fi section{font-size:calc(var(--u)*20)}.fi h2{font-size:calc(var(--u)*24);font-weight:600;margin-bottom:calc(var(--u)*8)}.fi section.alt{position:absolute;left:calc(var(--u)*-517);top:calc(var(--u)*392);width:calc(var(--u)*1000);background:var(--sel);border-radius:calc(var(--u)*16);padding:calc(var(--u)*20) calc(var(--u)*24)}.fi section.alt h2{font-size:calc(var(--u)*25)}.fi section.alt p{font-size:calc(var(--u)*22)}.m-fit .ft{left:calc(var(--u)*59);top:calc(var(--u)*835);width:calc(var(--u)*1047);display:flex;gap:calc(var(--u)*23)}.m-fit .ft .fb{flex:1;height:calc(var(--u)*57)}.m-film::before{content:'';position:absolute;left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*831);background:var(--w);border-radius:calc(var(--u)*20)}.m-film .fmh{left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*96);display:flex;align-items:center;padding:0 calc(var(--u)*29) 0 calc(var(--u)*27)}.fmh h1{font-size:calc(var(--u)*29);font-weight:600;margin-right:auto}.fmh h1 i{font-style:normal;color:var(--line);padding:0 calc(var(--u)*8)}.m-film .fmp{left:calc(var(--u)*45);top:calc(var(--u)*201);width:calc(var(--u)*1076);height:calc(var(--u)*610);background:#211b18;border-radius:calc(var(--u)*8);overflow:hidden}.fmp iframe{width:100%;height:100%;border:0;display:block}.fmpo{width:100%;height:100%;position:relative;display:block}.fmpo img{width:100%;height:100%;object-fit:contain;display:block}.fmpo span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;gap:calc(var(--u)*12);align-items:center;background:rgba(33,27,24,.8);color:#fff;border-radius:calc(var(--u)*30);padding:calc(var(--u)*14) calc(var(--u)*26);font-size:calc(var(--u)*20);font-weight:600}.fmpo span svg{width:calc(var(--u)*22);height:calc(var(--u)*22)}.m-film .fmf{left:calc(var(--u)*45);top:calc(var(--u)*826);width:calc(var(--u)*1076);height:calc(var(--u)*90);display:flex;align-items:center;justify-content:space-between}.fmf p{font-size:calc(var(--u)*23);font-weight:600;display:flex;flex-direction:column}.fmf small{font-size:calc(var(--u)*15);font-weight:400;color:var(--ink2)}.fmf .fb{width:calc(var(--u)*341);height:calc(var(--u)*54)}.m-step::before,.m-review::before{content:'';position:absolute;left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*831);background:var(--w);border-radius:calc(var(--u)*20)}.m-step .sth,.m-review .sth{left:calc(var(--u)*62);top:calc(var(--u)*126);width:calc(var(--u)*1040);display:flex;justify-content:space-between;align-items:baseline}.sth h1{font-size:calc(var(--u)*39);font-weight:600}.sth p{font-size:calc(var(--u)*19);font-weight:600;color:var(--ink2)}.m-step .sbody{left:calc(var(--u)*62);top:calc(var(--u)*220);width:calc(var(--u)*1040);height:calc(var(--u)*560)}.s2{font-size:calc(var(--u)*23);font-weight:600;margin:calc(var(--u)*4) 0 calc(var(--u)*16)}.s3{font-size:calc(var(--u)*21);font-weight:600;margin:calc(var(--u)*30) 0 calc(var(--u)*14)}.s3 i{font-style:normal;color:var(--line);padding:0 calc(var(--u)*6)}.sz{display:grid;grid-template-columns:repeat(3,calc(var(--u)*332));grid-auto-rows:calc(var(--u)*56);gap:calc(var(--u)*9) calc(var(--u)*18);margin-top:calc(var(--u)*4)}.zt{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--u)*10);padding:0 calc(var(--u)*16);border:calc(var(--u)*1.5) solid var(--sel);border-radius:calc(var(--u)*10);font-size:calc(var(--u)*16);text-decoration:none;background:var(--w)}.zt b{font-weight:600}.zt:hover{background:var(--sel)}.zt.on{background:var(--sel);border:calc(var(--u)*2.5) solid var(--dark)}.zt.on svg{color:var(--dark)}.zt.cu{background:var(--bg);font-weight:600}.dl{display:flex;gap:calc(var(--u)*40);align-items:flex-start;margin-top:calc(var(--u)*40)}.dl .dfig{border-radius:calc(var(--u)*10);overflow:hidden}.dr{display:flex;flex-direction:column;gap:calc(var(--u)*24);width:calc(var(--u)*491)}.dn{margin-top:calc(var(--u)*46);position:relative}.dn h2{font-size:calc(var(--u)*25);font-weight:600}.dn .fb{position:absolute;right:calc(var(--u)*15);top:calc(var(--u)*-4);width:calc(var(--u)*315);height:calc(var(--u)*49)}.dn p{font-size:calc(var(--u)*22);margin-top:calc(var(--u)*16);width:calc(var(--u)*960)}.k-depth .lk{margin-top:calc(var(--u)*-6)}.inp{display:flex;gap:calc(var(--u)*30);align-items:flex-end}.inp label{display:flex;flex-direction:column;gap:calc(var(--u)*8);font-size:calc(var(--u)*19);font-weight:600}.inp input{width:calc(var(--u)*300);height:calc(var(--u)*54);border:calc(var(--u)*1.5) solid var(--line);border-radius:calc(var(--u)*10);padding:0 calc(var(--u)*16);font-size:calc(var(--u)*22);background:var(--w)}.inp input:focus{outline:calc(var(--u)*3) solid var(--dark);outline-offset:calc(var(--u)*1)}.sgl{font-size:calc(var(--u)*18);color:var(--ink2);max-width:calc(var(--u)*420);padding-bottom:calc(var(--u)*4)}.sgl b{color:var(--dark)}.fc{display:grid;gap:calc(var(--u)*14)}.fc.n3{grid-template-columns:repeat(3,calc(var(--u)*330))}.fc.n4{grid-template-columns:repeat(4,calc(var(--u)*244))}.gd{font-size:calc(var(--u)*23);margin-top:calc(var(--u)*26);width:calc(var(--u)*1000)}.gl2{display:flex;gap:calc(var(--u)*40);margin-top:calc(var(--u)*10)}.cv{display:grid;grid-template-columns:repeat(2,calc(var(--u)*504));gap:calc(var(--u)*16) calc(var(--u)*18);margin-bottom:calc(var(--u)*26)}.cv{grid-auto-rows:calc(var(--u)*83)}.cv .cc{grid-auto-rows:auto;grid-template-rows:auto auto}.cv .cc{height:calc(var(--u)*83);border:calc(var(--u)*1.5) solid var(--sel);border-radius:calc(var(--u)*12);padding:0 calc(var(--u)*22);display:grid;grid-template-columns:1fr calc(var(--u)*24);align-content:center;column-gap:calc(var(--u)*10);position:static;width:auto;background:var(--w)}.cv .cc b{font-size:calc(var(--u)*21)}.cv .cc span{font-size:calc(var(--u)*16);grid-column:1}.cv .cc svg{grid-row:1/3;grid-column:2;align-self:center;width:calc(var(--u)*22);height:calc(var(--u)*22)}.cv .cc:hover{background:var(--sel)}.cv .cc.on{background:var(--sel);border:calc(var(--u)*2.5) solid var(--dark)}.cv .cc.on svg{color:var(--dark)}.note{font-size:calc(var(--u)*18);color:var(--ink2);margin-top:calc(var(--u)*16)}.m-step .slk{left:calc(var(--u)*62);top:calc(var(--u)*793);width:calc(var(--u)*1040);display:flex;gap:calc(var(--u)*21)}.m-step .slk .fb{width:calc(var(--u)*327);font-weight:600;background:var(--bg)}.m-step .slk .fb:hover{background:var(--sel)}.m-step .ft,.m-review .ft{left:calc(var(--u)*63);top:calc(var(--u)*862);width:calc(var(--u)*1024);display:flex;justify-content:space-between}.m-step .ft .fb:first-child,.m-review .ft .fb:first-child{width:calc(var(--u)*210);height:calc(var(--u)*49)}.m-step .ft .fb.dk,.m-review .ft .fb.dk{width:calc(var(--u)*367);height:calc(var(--u)*49)}.m-review .rv{left:calc(var(--u)*65);top:calc(var(--u)*240);width:calc(var(--u)*1020);display:flex;flex-direction:column;gap:calc(var(--u)*20)}.rr{height:calc(var(--u)*90);border:calc(var(--u)*1.5) solid var(--sel);border-radius:calc(var(--u)*12);display:grid;grid-template-columns:calc(var(--u)*320) 1fr calc(var(--u)*120);align-items:center;padding:0 calc(var(--u)*22)}.rr b{font-size:calc(var(--u)*21)}.rr span{font-size:calc(var(--u)*18);color:var(--ink2)}.rr.done span{color:var(--text);font-weight:600;font-size:calc(var(--u)*20)}.rr.need{border:calc(var(--u)*2.5) solid var(--dark);background:var(--sel)}.rr .fb{width:calc(var(--u)*117);height:calc(var(--u)*50);padding:0}.m-review .rs{left:calc(var(--u)*65);top:calc(var(--u)*705);width:calc(var(--u)*1020)}.rs h2{font-size:calc(var(--u)*26);font-weight:600}.rs p{font-size:calc(var(--u)*19);margin-top:calc(var(--u)*6)}.rs .rp{font-size:calc(var(--u)*24);font-weight:600;color:var(--dark)}.rs .rp s{font-size:calc(var(--u)*17);color:var(--ink2);font-weight:400}.toast{left:50%;top:calc(var(--u)*92);transform:translateX(-50%) translateY(calc(var(--u)*-12));background:var(--text);color:#fff;font-size:calc(var(--u)*17);font-weight:600;padding:calc(var(--u)*12) calc(var(--u)*22);border-radius:calc(var(--u)*12);opacity:0;transition:.25s;pointer-events:none;z-index:30;max-width:calc(var(--u)*700);text-align:center}.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}.full .mn{height:calc(var(--u)*960)}@media (prefers-reduced-motion:reduce){.v3 *{transition:none!important;animation:none!important}}.dl0{color:var(--ink2);font-weight:600}.dl1{color:var(--dark);font-weight:600}.dl1 small,.pr small{font-weight:400;color:var(--ink2);font-size:.86em}.cv .cc span .dl0,.cv .cc span .dl1{font-size:calc(var(--u)*15)}.s2.szh{display:flex;justify-content:space-between;align-items:baseline;width:calc(var(--u)*1032)}.s2.szh span{font-size:calc(var(--u)*15);font-weight:600;letter-spacing:.02em;padding:calc(var(--u)*5) calc(var(--u)*12);border-radius:calc(var(--u)*8);background:var(--sel)}.s2.szh span i{font-style:normal;opacity:.5}.m-research::before{content:'';position:absolute;left:calc(var(--u)*26);top:calc(var(--u)*96);width:calc(var(--u)*1508);height:calc(var(--u)*851);background:var(--w);border-radius:calc(var(--u)*20)}.m-research .rsh{left:calc(var(--u)*60);top:calc(var(--u)*118);width:calc(var(--u)*1400)}.m-research .rsh .kk2{position:static;font-size:calc(var(--u)*18);font-weight:600;color:var(--dark);margin-bottom:calc(var(--u)*6)}.m-research .rsh h1{font-size:calc(var(--u)*39);font-weight:600}.m-research .rsl{left:calc(var(--u)*60);top:calc(var(--u)*222);width:calc(var(--u)*1440);list-style:none;display:flex;flex-direction:column;gap:calc(var(--u)*22)}.rsl li{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--u)*40);min-height:calc(var(--u)*150);padding:calc(var(--u)*20) calc(var(--u)*24);border-radius:calc(var(--u)*16);background:var(--bg)}.rsl h2{font-size:calc(var(--u)*24);font-weight:600;margin-bottom:calc(var(--u)*10)}.rsl p{font-size:calc(var(--u)*20);max-width:calc(var(--u)*1000)}.rsl .rsa{flex:none;width:calc(var(--u)*277);height:calc(var(--u)*56);display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*8);text-decoration:none}.m-research .rsn{left:calc(var(--u)*60);top:calc(var(--u)*768);width:calc(var(--u)*1440);font-size:calc(var(--u)*21);font-weight:600;padding:calc(var(--u)*14) calc(var(--u)*20);border-left:calc(var(--u)*4) solid var(--dark);background:var(--sel);border-radius:0 calc(var(--u)*12) calc(var(--u)*12) 0}.m-research .ft{left:calc(var(--u)*58);top:calc(var(--u)*862);display:flex;gap:calc(var(--u)*20)}.m-research .ft .fb{height:calc(var(--u)*57);min-width:calc(var(--u)*324)}.pt .hd{width:calc(var(--u)*1166);height:calc(var(--u)*150)}.pt .nav{left:calc(var(--u)*26);top:calc(var(--u)*86);width:calc(var(--u)*1114);gap:calc(var(--u)*10)}.pt .nv{flex:1;height:calc(var(--u)*56);font-size:calc(var(--u)*21);background:var(--bg);border-radius:calc(var(--u)*10)}.pt .nv.on{background:var(--sel)}.pt .nv.on::after{bottom:calc(var(--u)*6)}.pt .vw{left:calc(var(--u)*808)}.pt .mn{top:calc(var(--u)*68);width:calc(var(--u)*1166)}.pt .ov{width:calc(var(--u)*1166);height:100%}.pt .toast{top:calc(var(--u)*160);font-size:calc(var(--u)*19);max-width:calc(var(--u)*900)}.pt .band{width:calc(var(--u)*1114);grid-template-columns:repeat(6,1fr);column-gap:calc(var(--u)*6)}.pt .tb{font-size:calc(var(--u)*17)}.pt .rt{left:calc(var(--u)*26);top:calc(var(--u)*1018);width:calc(var(--u)*1114);height:calc(var(--u)*302);border-radius:calc(var(--u)*20);display:grid;grid-template-columns:calc(var(--u)*292) minmax(0,1fr) calc(var(--u)*300);grid-template-rows:calc(var(--u)*62) 1fr calc(var(--u)*58) calc(var(--u)*62);grid-template-areas:\"h h h\" \"ph st pr\" \"gl st rv\" \"gl st bg\"}.pt .ysh{grid-area:h;height:calc(var(--u)*62);display:flex;align-items:baseline;gap:calc(var(--u)*18);padding:calc(var(--u)*14) calc(var(--u)*24)}.pt .ysh.lt{padding:calc(var(--u)*14) calc(var(--u)*24);background:var(--sel)}.pt .ysh h2{font-size:calc(var(--u)*27)}.pt .ysh p{margin:0;font-size:calc(var(--u)*18)}.pt .yph{grid-area:ph;margin:calc(var(--u)*14) 0 0 calc(var(--u)*20);width:calc(var(--u)*262);height:auto;min-height:calc(var(--u)*90)}.pt .ygl{grid-area:gl;margin:calc(var(--u)*8) 0 0 calc(var(--u)*20);width:calc(var(--u)*262);font-size:calc(var(--u)*17)}.pt .ys{grid-area:st;min-width:0;margin:calc(var(--u)*8) calc(var(--u)*12) calc(var(--u)*8) calc(var(--u)*18);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:calc(var(--u)*18);border-top:0;align-content:start}.pt .yr{height:calc(var(--u)*84);border-bottom:calc(var(--u)*1.5) solid var(--sel)}.pt .yr .tx b{font-size:calc(var(--u)*20)}.pt .yr .tx span{font-size:calc(var(--u)*17)}.pt .yr.done .tx span{font-size:calc(var(--u)*16)}.pt .yp{grid-area:pr;margin:calc(var(--u)*12) calc(var(--u)*20) 0 calc(var(--u)*4);min-height:0}.pt .yp .p2,.pt .yp .pb{font-size:calc(var(--u)*15)}.pt .yrv{grid-area:rv;margin:calc(var(--u)*6) calc(var(--u)*20) 0 calc(var(--u)*4);height:calc(var(--u)*48)}.pt .bag{grid-area:bg;margin:calc(var(--u)*8) calc(var(--u)*20) calc(var(--u)*14) calc(var(--u)*4);height:calc(var(--u)*48)}.pt .m-all .ah,.pt .m-all .cols{width:calc(var(--u)*1114)}.pt .m-all .cols{height:auto;min-height:calc(var(--u)*763)}.pt .m-all .ah .fb{font-size:calc(var(--u)*17)}.pt .ab{font-size:calc(var(--u)*17.5);height:auto;min-height:calc(var(--u)*37);padding:calc(var(--u)*4) calc(var(--u)*18)}.pt .m-study .sh{width:calc(var(--u)*1114)}.pt .m-study .sfig{left:calc(var(--u)*26);width:calc(var(--u)*1114)}.pt .m-study .sic{left:calc(var(--u)*26);top:calc(var(--u)*896);width:calc(var(--u)*1114);height:calc(var(--u)*470);padding:calc(var(--u)*18) calc(var(--u)*34) 0}.pt .si p{font-size:calc(var(--u)*20)}.pt .m-study .sn{top:calc(var(--u)*1380);width:calc(var(--u)*1114)}.pt.k-research .mn::before,.pt .m-research::before{width:calc(var(--u)*1114)}.pt .m-research .rsh,.pt .m-research .rsl,.pt .m-research .rsn{width:calc(var(--u)*1060)}.pt .rsl p{max-width:calc(var(--u)*700);font-size:calc(var(--u)*21)}.pt .rsl .rsa{width:calc(var(--u)*236)}.pt .m-research .ft .fb{min-width:calc(var(--u)*300)}.pt .sgl{font-size:calc(var(--u)*17.5)}.pt .zt{font-size:calc(var(--u)*17)}.lc .cmo{margin:calc(var(--u)*-16) calc(var(--u)*7) calc(var(--u)*12);font-size:calc(var(--u)*16)}.how{display:flex;align-items:center;gap:calc(var(--u)*10);font-size:calc(var(--u)*17);line-height:1.3;color:var(--text);background:var(--sel);border-radius:calc(var(--u)*10);padding:calc(var(--u)*8) calc(var(--u)*16) calc(var(--u)*8) calc(var(--u)*12);margin:0 0 calc(var(--u)*14);width:max-content;max-width:calc(var(--u)*1032)}.how svg{width:calc(var(--u)*26);height:calc(var(--u)*26);color:var(--dark)}.how b{font-weight:600}.dr .how{width:auto;margin:0}.sz{grid-auto-rows:calc(var(--u)*52);gap:calc(var(--u)*8) calc(var(--u)*18)}.zt{justify-content:flex-start;gap:calc(var(--u)*12);border:calc(var(--u)*1.5) solid var(--line);box-shadow:0 calc(var(--u)*3) 0 var(--sel);transition:transform .12s ease,box-shadow .12s ease,background .12s ease;cursor:pointer}.zt span{flex:1;min-width:0}.zt .rd{width:calc(var(--u)*20);height:calc(var(--u)*20);border-radius:50%;border:calc(var(--u)*2) solid var(--line);flex:none;display:flex;align-items:center;justify-content:center;background:var(--w)}.zt .rd svg{width:calc(var(--u)*22);height:calc(var(--u)*22);color:var(--dark)}.zt:hover{transform:translateY(calc(var(--u)*-2));border-color:var(--dark);background:var(--w);box-shadow:0 calc(var(--u)*8) calc(var(--u)*14) calc(var(--u)*-8) rgba(0,0,0,.35),0 calc(var(--u)*3) 0 var(--line)}.zt:hover .rd{border-color:var(--dark)}.zt.on,.zt.on:hover{background:var(--sel);border:calc(var(--u)*2.5) solid var(--dark);box-shadow:0 calc(var(--u)*3) 0 var(--dark)}.zt.on .rd{border:0;background:none}.zt.cu .rd{display:none}.zt.cu{box-shadow:none;border-style:dashed}.cv{grid-auto-rows:auto}.cv .cc.fab{height:calc(var(--u)*96);grid-template-columns:calc(var(--u)*76) 1fr calc(var(--u)*24);grid-template-rows:auto auto;column-gap:calc(var(--u)*18);padding:0 calc(var(--u)*22) 0 calc(var(--u)*10);border:calc(var(--u)*1.5) solid var(--line);box-shadow:0 calc(var(--u)*3) 0 var(--sel);transition:transform .12s ease,box-shadow .12s ease}.cv .cc.fab .sw{grid-row:1/3;grid-column:1;width:calc(var(--u)*76);height:calc(var(--u)*76);border-radius:calc(var(--u)*10);background:var(--sel) center/cover no-repeat;box-shadow:inset 0 0 0 calc(var(--u)*1.5) rgba(0,0,0,.08)}.cv .cc.fab b{grid-column:2;align-self:end}.cv .cc.fab span{grid-column:2;align-self:start}.cv .cc.fab svg{grid-column:3}.cv .cc.fab:hover,.cv .cc.fdr:hover{transform:translateY(calc(var(--u)*-2));border-color:var(--dark);box-shadow:0 calc(var(--u)*8) calc(var(--u)*14) calc(var(--u)*-8) rgba(0,0,0,.35),0 calc(var(--u)*3) 0 var(--line)}.cv .cc.fab.on,.cv .cc.fdr.on{border:calc(var(--u)*2.5) solid var(--dark);box-shadow:0 calc(var(--u)*3) 0 var(--dark)}.cv .cc.fdr{height:calc(var(--u)*132);grid-template-columns:calc(var(--u)*210) 1fr calc(var(--u)*24);grid-template-rows:auto auto;column-gap:calc(var(--u)*18);padding:0 calc(var(--u)*22) 0 calc(var(--u)*10);border:calc(var(--u)*1.5) solid var(--line);box-shadow:0 calc(var(--u)*3) 0 var(--sel);transition:transform .12s ease,box-shadow .12s ease}.cv .cc.fdr .fd{grid-row:1/3;grid-column:1;height:calc(var(--u)*112);border-radius:calc(var(--u)*10);background:var(--bg);display:flex;align-items:center;justify-content:center;position:relative;padding:calc(var(--u)*22) calc(var(--u)*10) calc(var(--u)*8)}.cv .cc.fdr .fd svg{width:100%;height:100%;color:var(--text)}.cv .cc.fdr .fd em{position:absolute;left:calc(var(--u)*8);top:calc(var(--u)*6);font-style:normal;font-size:calc(var(--u)*12.5);font-weight:600;background:var(--w);border-radius:calc(var(--u)*6);padding:calc(var(--u)*1) calc(var(--u)*8)}.cv .cc.fdr b{grid-column:2;align-self:end}.cv .cc.fdr span{grid-column:2;align-self:start}.cv .cc.fdr>svg{grid-column:3;grid-row:1/3}.yph.cut{height:calc(var(--u)*128);background:var(--bg);padding:calc(var(--u)*8) calc(var(--u)*14)}.yph.cut img{object-fit:contain}.pt .yph.cut{height:calc(var(--u)*112);min-height:0;padding:calc(var(--u)*6) calc(var(--u)*10)}.pt .how{font-size:calc(var(--u)*19.5)}.pt .how svg{width:calc(var(--u)*28);height:calc(var(--u)*28)}.pt .yph:not(.cut){min-height:0;align-self:start}.pt .yph:not(.cut) img{height:auto}.pbr{display:block;height:.5em}.ocard.l1 p{font-size:calc(var(--u)*19.5);margin-top:calc(var(--u)*12)}.ocard.l2{top:calc(var(--u)*64);height:calc(var(--u)*256)}.ocard.l2 p{font-size:calc(var(--u)*17);margin-top:calc(var(--u)*8)}.ocard.l2 h2{font-size:calc(var(--u)*27)}.ocard .pbr{height:.35em}.body.two{font-size:calc(var(--u)*19.5)}.body.two .pbr{height:.3em}.ovt .kk.kl{font-size:calc(var(--u)*13.5);letter-spacing:calc(var(--u)*.4)}.otx.l1{font-size:calc(var(--u)*19);margin-top:calc(var(--u)*18)}.otx .pbr{height:.35em}.ovt.tight .ott{margin-top:calc(var(--u)*10)}.ovt.tight .otx{margin-top:calc(var(--u)*12)}.ovt.tight .oac{margin-top:calc(var(--u)*16)}.ovt.tight .olk{margin-top:calc(var(--u)*4)}.fig.clip{position:relative;flex:none;overflow:hidden;border-radius:calc(var(--u)*14);background:#34342d}.fig.clip.ct{background:#0b0b0a}.fig.clip>img.fp{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;max-height:none;object-fit:cover}.fig.clip.ct>img.fp{object-fit:contain}.fig.clip video{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;background:transparent;z-index:2}.fig.clip.ct video{object-fit:contain}.fig.clip .fcap{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:calc(var(--u)*26) calc(var(--u)*14) calc(var(--u)*9);font-size:calc(var(--u)*12.5);font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#FBFBEF;background:linear-gradient(to top,rgba(30,30,25,.6),rgba(30,30,25,0));pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fig.clip .cpl{position:absolute;left:0;top:0;right:0;bottom:0;z-index:4;display:flex;align-items:center;justify-content:center;background:transparent;border-radius:inherit;padding:0;cursor:pointer}.fig.clip .cpl i{display:none;width:calc(var(--u)*56);height:calc(var(--u)*56);border-radius:50%;background:rgba(251,251,239,.94);color:var(--text);align-items:center;justify-content:center;box-shadow:0 calc(var(--u)*6) calc(var(--u)*18) rgba(0,0,0,.32)}.fig.clip .cpl i svg{width:calc(var(--u)*22);height:calc(var(--u)*22);margin-left:calc(var(--u)*3)}.fig.clip.hold .cpl i{display:flex}.fig.clip .cpl:focus-visible{outline:calc(var(--u)*3) solid var(--text);outline-offset:calc(var(--u)*-3)}.oim.fig.clip{width:calc(var(--u)*403);height:calc(var(--u)*190)}.lv{position:relative;background:#fbfaf7;color:var(--text);border:calc(var(--u)*1.5) solid var(--sel);border-radius:calc(var(--u)*18);box-shadow:0 calc(var(--u)*8) calc(var(--u)*16) calc(var(--u)*-12) rgba(0,0,0,.28);cursor:pointer;text-decoration:none;transition:transform .14s ease,border-color .14s ease,background .14s ease;text-align:center}.lv:hover{transform:translateY(calc(var(--u)*-2));border-color:var(--text)}.lv b{font-weight:600;color:inherit}.lv .dots{display:flex;gap:calc(var(--u)*7);justify-content:center}.lv .dots s,.lv .lvb s{text-decoration:none;display:block}.lv .dots s{width:calc(var(--u)*11);height:calc(var(--u)*11);border-radius:50%;background:var(--text)}.lv .lvb{display:flex;gap:calc(var(--u)*5)}.lv .lvb s{flex:1;height:calc(var(--u)*8);border-radius:calc(var(--u)*4);background:#d9d6cf}.lv .lvb s.f{background:var(--text)}.lv .rg{color:var(--text);font-size:calc(var(--u)*16)}.lv .pr{font-style:normal;font-size:calc(var(--u)*15);color:var(--ink2)}.lv .pr .dl0,.lv .pr .dl1{color:inherit}.lv .tag{position:absolute;top:calc(var(--u)*8);right:calc(var(--u)*8);font-style:normal;font-size:calc(var(--u)*12.5);font-weight:600;background:transparent;color:var(--text);border:calc(var(--u)*1.5) solid var(--text);border-radius:calc(var(--u)*8);padding:calc(var(--u)*1) calc(var(--u)*8);display:inline-flex;align-items:center;gap:calc(var(--u)*4)}.lv .tag svg{width:calc(var(--u)*12);height:calc(var(--u)*12)}.lv.sug:not(.on){border-color:var(--text)}.lv.on,.lv.on:hover{background:var(--text);color:#fff;border-color:var(--text);transform:none}.lv.on .dots s{background:#fff}.lv.on .lvb s{background:rgba(255,255,255,.34)}.lv.on .lvb s.f{background:#fff}.lv.on .rg,.lv.on .pr,.lv.on .pr .dl0,.lv.on .pr small,.lv.on .sh2{color:#fff}.lv.on .tag{color:#fff;border-color:rgba(255,255,255,.7)}.lv.on svg{color:#fff}.lv.lf{min-height:calc(var(--u)*218);padding:calc(var(--u)*44) calc(var(--u)*14) calc(var(--u)*14);display:flex;flex-direction:column;align-items:stretch;gap:calc(var(--u)*9)}.lv.lf b{font-size:calc(var(--u)*25);line-height:1.1}.lv.lf .sh2{font-size:calc(var(--u)*15);color:var(--ink2);font-weight:400}.lv.lf .lvb{margin:calc(var(--u)*2) calc(var(--u)*4) 0}.lv.lf .rg{border-top:calc(var(--u)*1.5) solid var(--sel);padding-top:calc(var(--u)*9);margin:0 calc(var(--u)*4)}.lv.lf.on .rg{border-top-color:rgba(255,255,255,.3)}.lv.lf .pr{margin-top:auto}.lv.lf.spec .sp{font-size:calc(var(--u)*14);font-weight:600;color:var(--text);margin-top:calc(var(--u)*2)}.lv.lf.spec.on .sp{color:#fff}.lv.ld{min-height:calc(var(--u)*80);padding:calc(var(--u)*10) calc(var(--u)*16);display:grid;grid-template-columns:calc(var(--u)*78) 1fr auto;align-items:center;column-gap:calc(var(--u)*16);text-align:left}.dr{gap:calc(var(--u)*12)}.lv.ld .lvg{display:flex;flex-direction:column;gap:calc(var(--u)*9)}.lv.ld .dots{justify-content:flex-start}.lv.ld .lvx{min-width:0;display:flex;flex-direction:column;gap:calc(var(--u)*2)}.lv.ld .lvx b{font-size:calc(var(--u)*23);line-height:1.15}.lv.ld .rg{font-size:calc(var(--u)*15);line-height:1.2}.lv.ld .lvr{display:flex;align-items:center;gap:calc(var(--u)*8)}.lv.ld .lvr svg{width:calc(var(--u)*22);height:calc(var(--u)*22)}.pt .lv .rg,.pt .lv .pr{font-size:calc(var(--u)*16.5)}.lv.lf.on .sh2{color:rgba(255,255,255,.86)}.dsel .ysh p{color:var(--acc)}.dsel .oband svg{color:var(--acc)}.dsel .ob.o0 small{color:var(--w)}.dsel .tb.on{background:var(--text);color:var(--w);border-bottom:calc(var(--u)*4) solid var(--acc)}.dsel .tb.on:hover{background:var(--text)}.dsel .qb.on,.dsel .qb.on:hover{background:var(--text);color:var(--w);border-left-color:var(--acc)}.dsel .zt.on,.dsel .zt.on:hover,.dsel .cv .cc.on,.dsel .cv .cc.on:hover{background:var(--text);color:var(--w);border-color:var(--text);box-shadow:0 calc(var(--u)*3) 0 var(--dark)}.dsel .zt.on .rd{background:var(--w);border-color:var(--w)}.dsel .zt.on .rd svg{color:var(--w)}.dsel .zt.on .rd svg path{stroke:var(--text)}.dsel .lv.sug .tag,.dsel .lv .tag{background:var(--acc);border-color:var(--acc);color:var(--acct)}.dsel .lv.on .tag{background:var(--acc);border-color:var(--acc);color:var(--acct)}.fig[data-gi]>img{cursor:zoom-in}.fig .gz{position:absolute;right:calc(var(--u)*8);bottom:calc(var(--u)*8);height:calc(var(--u)*34);padding:0 calc(var(--u)*14) 0 calc(var(--u)*11);border-radius:calc(var(--u)*9);background:rgba(255,255,255,.93);color:var(--dark);font-size:calc(var(--u)*14.5);font-weight:600;display:flex;align-items:center;gap:calc(var(--u)*7);z-index:4;box-shadow:0 calc(var(--u)*1) calc(var(--u)*6) rgba(0,0,0,.18)}.fig .gz svg{width:calc(var(--u)*17);height:calc(var(--u)*17)}.fig .gz:hover,.fig .gz:focus-visible{background:var(--text);color:#fff}.oac .fb.ed{height:calc(var(--u)*56);padding:0 calc(var(--u)*8) 0 calc(var(--u)*26);gap:calc(var(--u)*16);border-radius:calc(var(--u)*28);background:var(--w);color:var(--text);border:calc(var(--u)*2.5) solid var(--text);font-size:calc(var(--u)*19);font-weight:700;box-shadow:0 calc(var(--u)*3) calc(var(--u)*10) rgba(56,54,38,.16)}.oac .fb.ed .ec{width:calc(var(--u)*38);height:calc(var(--u)*38);border-radius:50%;background:var(--text);color:#fff;display:flex;align-items:center;justify-content:center;transition:transform .18s}.oac .fb.ed .ec svg{width:calc(var(--u)*19);height:calc(var(--u)*19)}.oac .fb.ed:hover,.oac .fb.ed:focus-visible{background:var(--text);color:#fff;box-shadow:0 calc(var(--u)*5) calc(var(--u)*14) rgba(56,54,38,.28)}.oac .fb.ed:hover .ec,.oac .fb.ed:focus-visible .ec{background:#fff;color:var(--text);transform:translateX(calc(var(--u)*3))}.lyb .mk.ek{cursor:default;opacity:.92}.lyb .mk.ek.hi{background:var(--dark);box-shadow:0 0 0 calc(var(--u)*3) var(--w),0 0 0 calc(var(--u)*6) var(--dark)}.qf.lq{left:calc(var(--u)*30);width:calc(var(--u)*700);align-items:flex-start;justify-content:flex-start}.lyc .mk{width:calc(var(--u)*20);height:calc(var(--u)*20);font-size:calc(var(--u)*10)}.lyc .ld{border-top-width:calc(var(--u)*1.5)}.lyc .bd{border-radius:calc(var(--u)*8)}.lyc .lyl{position:absolute;top:0;height:100%;list-style:none;display:grid;grid-template-rows:repeat(4,1fr);gap:calc(var(--u)*8)}.lyc .lyl li{min-height:0}.lyc .lyi{width:100%;height:100%;display:flex;align-items:center;gap:calc(var(--u)*12);padding:0 calc(var(--u)*14);border-radius:calc(var(--u)*11);background:var(--sel);color:var(--text);font-size:calc(var(--u)*18);font-weight:600;text-align:left;line-height:1.2;border:calc(var(--u)*2) solid transparent;transition:background .15s,border-color .15s}.lyc .lyi b{flex:none;width:calc(var(--u)*30);height:calc(var(--u)*30);border-radius:50%;background:var(--text);color:#fff;font-size:calc(var(--u)*13);display:flex;align-items:center;justify-content:center}.lyc .lyi:hover,.lyc .lyi:focus-visible,.lyc .lyi.hi{background:var(--w);border-color:var(--dark)}.lyc .lyi:hover b,.lyc .lyi.hi b,.lyc .lyi:focus-visible b{background:var(--dark)}.band.b7{grid-template-columns:repeat(7,1fr)}.pt .band.b7{grid-template-columns:repeat(7,1fr)}.band.b7 .tb{font-size:calc(var(--u)*15.5);padding:0 calc(var(--u)*4)}.tb.ex{color:var(--dark);border-bottom:calc(var(--u)*2) solid var(--line)}.hmb{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*21);width:calc(var(--u)*40);height:calc(var(--u)*40);border-radius:calc(var(--u)*12);background:var(--w);border:calc(var(--u)*1.5) solid var(--line);color:var(--dark);display:grid;place-items:center;z-index:3}.hmb svg{width:calc(var(--u)*23);height:calc(var(--u)*23)}.hmb:hover,.hmb:focus-visible{background:var(--dark);border-color:var(--dark);color:#fff}.hmb.on{background:var(--sel)}.sig.hh{left:calc(var(--u)*80)}.sig.hh .n2{font-size:calc(var(--u)*14)}.pt .hmb{left:calc(var(--u)*752);top:calc(var(--u)*19)}.pt .sig.hh{left:calc(var(--u)*30)}.oac.nr{gap:calc(var(--u)*8)}.oac.nr .fb.dk{font-size:calc(var(--u)*16);padding:0 calc(var(--u)*18) 0 calc(var(--u)*16);gap:calc(var(--u)*7)}.oac.nr .fb.ed{font-size:calc(var(--u)*16);padding:0 calc(var(--u)*7) 0 calc(var(--u)*18);gap:calc(var(--u)*10)}.oac.nr .fb.ed .ec{width:calc(var(--u)*34);height:calc(var(--u)*34)}.v3 .sig .n1{font-size:calc(var(--u)*26)}.v3 .sig .n1 em{font-weight:400}.v3 .hd{background:#FFFFFF}.v3 .ovm{background:#DCECF7;overflow:hidden}.heroPhoto{display:block;width:calc(var(--u)*635);height:calc(var(--u)*416)}.heroPhoto img{width:100%;height:100%;object-fit:cover}.v3 .ovm .pvw{top:0!important;right:0;left:auto!important}.v3 .ovt .ott{margin-top:calc(var(--u)*8)}.v3 .ovt .otx{font-size:calc(var(--u)*20);margin-top:calc(var(--u)*14)}.v3 .ovt .oac{margin-top:calc(var(--u)*15)}.v3 .oac .fb.ed,.v3 .oband,.v3 .fb.dk,.v3 .qb.on,.v3 .tb.on,.v3 .bag:not(:disabled){background:#134A70;color:#FFFFFF}.v3 .oac .fb.ed .ec{background:#2878AE;color:#134A70}.v3 .oband .ob,.v3 .oband .ob.o0 small{color:#FFFFFF}.v3 .rt{background:#DCECF7}.v3 .ysh{background:#134A70;color:#FFFFFF}.v3 .ysh h2{color:#DCECF7}.v3 .ysh p{color:#FFFFFF}.v3 .qt{font-size:calc(var(--u)*26);line-height:1.08;top:calc(var(--u)*78)}.v3 .body{font-size:calc(var(--u)*21)}.v3 .lead{font-size:calc(var(--u)*23)}.v3 .lh,.v3 .tg h2{text-transform:uppercase}.v3 .otx b,.v3 .lead b,.v3 .body b{color:#34617F}.v3 .oim img{width:100%;height:100%;object-fit:cover;border-radius:calc(var(--u)*10)}.v3 .fig.qa>img{border-radius:calc(var(--u)*10)}.v3 .yph img{object-position:center 55%}.v3 .gv{color:#34617F}.v3 .sno.on,.v3 .sno.on:hover{color:#FFFFFF;background:#134A70}.v3 .bag:disabled{background:#C5DCEB;color:#34617F;opacity:1}.v3 .toast{background:#134A70;color:#FFFFFF}.v3 .rt .yph{background:#DCECF7}.v3 .rt .yph img{object-fit:contain;mix-blend-mode:multiply}.v3 .pt .rt .yph img,.v3.pt .rt .yph img{height:100%}.v3 .qt{top:calc(var(--u)*77)}.v3 .fig.qa.wide>img{object-fit:cover}.v3 .ob.o0 img{background:#DCECF7}.v3 .ovm .oac .fb.dk{background:transparent;color:#34617F;border:1px solid #134A70}.v3 .ovm .oac .ed{box-shadow:none}.v3 .otx{line-height:1.32}.v3 .oband,.v3 .ovm,.v3 .rt,.v3 .olow{border-radius:calc(var(--u)*12)}.v3.pt .ysh.lt{background:#134A70}.v3 .m-step .ld .rg{font-size:calc(var(--u)*17)}.v3 .gsb img{width:100%;height:100%}.v3 .gt img{width:100%;height:100%}.v3 .oim img{width:100%}.v3 .m-q .cc .body{line-height:1.3}.v3 .fig .gz{background:#FFFFFF;color:#34617F}.v3 .arow{grid-template-columns:repeat(3,1fr);margin:calc(var(--u)*15) calc(var(--u)*22) calc(var(--u)*22)}.v3 .arow .ab{height:calc(var(--u)*46);border-bottom:1px solid var(--line);font-size:calc(var(--u)*19)}.v3 .arow .tg h2{color:#34617F;background:#DCECF7;border-top:calc(var(--u)*3) solid #C5DCEB}.v3 .arow:first-child{min-height:calc(var(--u)*305)}.v3 .ld .lvx .rg{white-space:normal}.v3 .k-q .qt{line-height:1.04}.v3 .oac .fb.ed{font-weight:600}.v3 .nav .nv,.v3 .om,.v3 .otab{font-weight:500}.v3 .nav .on,.v3 .om.on,.v3 .otab.on{font-weight:600}.v3 .sig .n1{font-size:calc(var(--u)*27)}.v3 .rt .yph{background:#DCECF7}.v3 .rt .yph img{object-fit:cover;object-position:50% 62%;mix-blend-mode:normal}.v3 .ygl{color:#34617F}.v3 .selcut{display:none}.v3 .sig .n1 em{color:#34617F}.v3 .hd{background:#FFFFFF}.v3 .ysh,.v3.pt .ysh.lt{background:#134A70;color:#FFFFFF}.v3 .ysh h2,.v3 .ysh p{color:#FFFFFF}.v3 .qb.on,.v3 .tb.on,.v3 .fb.dk,.v3 .bag:not(:disabled),.v3 .sno.on,.v3 .sno.on:hover,.v3 .vt.on{background:#134A70;color:#FFFFFF}.v3 .oac .fb.ed,.v3 .oband{background:#134A70;color:#FFFFFF}.v3 .oband .ob,.v3 .oband .ob.o0 small{color:#FFFFFF}.v3 .otx b,.v3 .lead b,.v3 .body b{color:#134A70}.v3 .ovt .kk,.v3 .lh,.v3 .tg h2{color:#34617F}.v3 .st{background:#DCECF7}.v3 .hd{background:#FFFFFF;box-shadow:inset 0 calc(var(--u)*-1) 0 #C5DCEB}.v3 .oband,.v3 .oband .ob,.v3 .oband .ob.o0 small,.v3 .oband .ob b,.v3 .ysh,.v3 .ysh h2,.v3 .ysh p,.v3 .toast{color:#FFFFFF}.v3 .qb.on,.v3 .tb.on,.v3 .fb.dk,.v3 .vt.on,.v3 .oac .fb.ed,.v3 .bag:not(:disabled),.v3 .sno.on,.v3 .sno.on:hover,.v3 .lv.on,.v3 .zt.on,.v3 .cv .cc.on{color:#FFFFFF!important;background:#134A70}.v3 .lv.on :is(b,span,em,small),.v3 .zt.on :is(b,span,em,small),.v3 .cv .cc.on :is(b,span,em,small){color:#FFFFFF!important}.v3 .qb.on,.v3 .tb.on{border-left-color:#134A70}.v3 .oac .fb.ed .ec{background:#2878AE;color:#134A70}.v3 .ovm .oac .fb.dk{background:transparent;color:#34617F!important}.v3 .m-all .ah,.v3 .m-study .sh,.v3 .m-study .sn{background:#FFFFFF;border-radius:calc(var(--u)*10);padding:calc(var(--u)*10)}.v3 .m-all .ah{padding-left:calc(var(--u)*15)}.v3 .m-study .sh{padding-left:calc(var(--u)*20)}.v3 .m-study .sn{padding:0 calc(var(--u)*20)}.v3 .ov{background:#134A70}.v3 .ov .bgh{color:white}.v3 .ov>*{z-index:1}.v3 .dsel .oband svg{color:#2878AE}.v3 .dsel .lv .tag,.v3 .dsel .lv.sug .tag,.v3 .dsel .lv.on .tag{background:#DCECF7;border-color:#C5DCEB;color:#134A70!important}.v3 .st{background:#F4F9FD}.v3 .ovm{background:#DCECF7}.v3 .vt:not(.on){background:#DCECF7;color:#134A70;border:calc(var(--u)*1.5) solid #134A70}.v3:not(.pt) .vw{gap:calc(var(--u)*21.4)}.v3 .oac .fb.ed .ec{background:#2878AE;color:#FFFFFF}.v3 .oband .ob svg{color:#C5DCEB}.v3 .ob.o0 small{margin-top:calc(var(--u)*3)}.v3 .ob.o0 img{width:calc(var(--u)*75);height:calc(var(--u)*71);margin-left:calc(var(--u)*5)}.v3 .ob.o0{gap:calc(var(--u)*28)}.v3 .ysh{position:relative}.v3 .ysh::after{content:\"\";position:absolute;right:calc(var(--u)*30);top:50%;transform:translateY(-50%);width:calc(var(--u)*56);height:calc(var(--u)*52);background:#C5DCEB;-webkit-mask:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAABoCAQAAACDbLw2AAAK+UlEQVR42u2caXAUxxXHf9qV0EoYkECABAYJxVDcEHMoHAYJhZhQxIlxbJxUbI5KYle4YlJxOcHGLhwKzBEIkAAhZYejDAmHAw7GBgzhNKKMDBanEKCbS/e1l3aVD+jY6ZmdmV3N6qB4/Wl3p9/0v9/rd3X3wmNq3RQEQBJHA/aGGlw4sVHCXTK5xlccbkqAwR4wAzWFwQQTRiS9GFX7XQW5XOI4e7jTNDCTqGmm5uQ2q+gaaIATmg1gXbvHZgY9ihKUtmK2M/pRBviwlbGFpEcZ4MNWwCK6PDpr0FvbTn8j/GAyR1Sk6x/fsPpmoS296EMfIv3g5OZfLCIjcCpqJEUwmuks47TPkvwbHQKlooGicSzkIOW6Id7npUBI0BZgD2xmCntw6AR5gG7+vSa5GSToSVHMI00XxBJmtuQ1qE4j2K0L5H7aGydBG01Lg9iLWxNiBvGtZQ0qg/xEE2Qpk1qnBOtoPNkaEF283lol+JDasklTVZe3XgnWjStPA+Ka1uEmvFMHvtSA+F5rVdGGosoeDYi/bkywbcdi8IBNRNCDWLoQQQcsmAkiiBqc2CiniGyyyKdC0mcdc1Q4OnmGFPWik3cKNRBaKPEMZSixdCaK9rQljBDMtb+6cGKlgkIKuMd1zpJGQe1vc7nH+175hrCfgTxoXhXtxBTW8T8yKMeloxT1gG/Yx0KG1U/xYtUeJ5vTyHRkGrtJ1wWtobmp5gHn2UAy7QDYq/r8280jwVAmsJtcbDoCMGV3XsFNtpJEGBaNgHxkU/vBIGJ4rxHgGmRpJY/19KUnhSrPpTatippJ4nyjwTWAtJPOK/xA9alXmk5Fg/mN7jRWf6tmFRtVfs/35tSMlmB71qhKw4WDSorIJ5MMMsgkjwLKsFGNW0Pmx8lR+XWOr7tL/jj6zqzkVa81MjvF3OUCR0jhLlW131uIojfjGUkPoogkBJNX/neJ9vpbNrGBVtFoNmL3YhGLSWUDI1T7tyGJbaSQi92rLO2+rkPjVLQra6hQVMsqUllMT518wniRPaRRpQhSzZ+e8a1saPNx7b1NgeKAstlGgoraKctyLJu5qChJtXXaN1BFJzOvkqnwajtfMZPOfpkrC+PZRIZPzmZpoFR0IEdwyvpXcIBkL0F9G3oxhok8SyL96OTlqS5M55TqupO2K/Jswu110HYfSgwvMlQ2xCoOsZSvZRMVwXiGEUkMXQkjCAcFFFBKGac5hkPy7H12kMl8JvKErpH0ozt5xodqSZyVKZKVT3la9uSTLGUnl6jCJenhxkUVqXzI64TJ3NlgtlCqU4azjFfRdiyjTBZ3nGWYcMAhhNkcpEzVDlaTw795uT5TrKM+bFW00PL2D+ONzBhOCPJzk8MkwW52ZgW5VOs6nHCTv9JDeEtvDusKAFOMziZCWECR0LOKN2kjeao7mynWbQ/dlHOQZEFRh3NDBwe70dtnsWyRKd1JYQehA2sp88ncu7FzlimCK5pHlY6+3zFWRSeSKjMvCUKpaS55PqdObqo5RaIQ4xzR0TNR6iZMjXITZuLFGeOgsA76MUnY23Nzh20cIhc7FqIYxBTG0U5ilIIwM4o55HCz/jsrv+WczMrKLbWBVrQzKwXZ2ITyQSiLJIrlJodZsh37IHown1syl25lSW1Vpo4+1NSFt4xcg0PZL/Q5JziHfnwigZdBP5W53ygzRZf4scRp9FOMeBV3LUweWaG/KhpNL8nnGo5IJsZEguT8UjkzuOqVWy6zeYcHEg79eU6idJkc1pj6tlKAjaNIIQF1cUgwC7FEeay9fZxS5ediPcsolSjvZMYQUv/ZwS6cvgB0NwqgpYEdADYyhSSqq8dEOvhAB8+NfCyBEM0oj0lycV7jIGaYFGDj5Gj2mNuHECqFMK6TROlzdPC0sprrkm/GEe+xlCq5rNq/2kgVla/gGiEpskiinickk9OR7opZQj5bGoYJ9CHOI1dxqKxioEHBgw0A6BZUPFgoVDklpiqUMeyqXynj+CHtyOEzUoUkycpRSj1kb+FJwurVtlpMiPwFqGd3yUW1JOpsI0iknEKJzH7JHtyAiQEs5mlMVDKaRUI1pYYSbkmUuzvhlNW/s0R1TGVGqqhTCMnbCOWJUvIlyjaWGQQBETzPMExAWxL5PhECXxu3hcze4rHGMsnVI0GTwprx1Q9WSkw6mBgoZPVXyfL4HM47vMlghvBC/fo1M1aWHLmEbdBwD2fvIpUdKmMq1Ovo9VAJ94VvRgjKlsIpySTG8ju2sk4SIATLtClUiCircCnJSJGuGqmi98kWvhkrZON5fOERLkMQnRnCAIkFOCtTuXChAHhfWAoDVMxeml6AeozMPTIFJY8XZOhmP3sF7ygWp65QJDifSOFIc7bAYZhXbpcbxmOEBIu5RrHg+t+SrdMV7Pa6omtYzwFhktrzC4m7cXFPIsEhKrctvvU0COqkx8i4ucYlYXiThTQVCpjHP2vzBCk4J/9lhzBFEMULks83yZIEb8+rjOhbo2sykaySZXEZPCV7zsTLfEM57vrm5AE7FZTNwjKhpLhRMDkXVJKlBOPLhj/hspDDVXNUcaulHUtIIY3rXOY8B5mhuEE3RjjsXMFrEnsQpzLiO76U7vUWfruwCZus7256e3k+hr70EIJ0z4T2llCbOcR3JU+sUD3AHpD9wakyGdZg5T8M8dmQDeeY7JLIXEkVxiIrMnu25EBIEDqxmhJZfyuH+JEPN1hMJHNG4OFgp+AR31C9GGQK1PbZMI4o1J2rSWclk3Vtn3VlOmlChdXNBZ4TAocs3xTUqHMyZl7iisKugxs7l1jLLPp7XXUQxU9Zzx2ZmueyQMhO3lAt+ffwDaBvW9jh/IocxZKeGwd5fMpy5jCWKI/o10wU41nAZq7hkPUtYq1gi6NVL5N8JA4p2ABH7xlw7SSYhXSThe9BhNCNGCZSTCY5FGDHCQQTRkfiiCcCs6yXlS/ZKJQ4/qKyS+jmT8o/GHlOph3TSNc8geagigoqqMIu7BJKdxfF7bdnVfl+7G1Qxp5VCyVR8yCydrOyi4GCReymWvC1K5+RMR7gw92Kd3VuVnqDt4I4QXpmvlbt80fvAwrEacP2TOKYTydEG1oh0xSu061W7ZMu2xEOMEAw04WZXPRx08zOGkmBsI5ma/QbqTaUCQEBWJe7z+SkzkMgxfydwYqhnRa8terDCPTts3CeYTnnKKASGw5c9a0aJzYqKeAk8+npJW79vQa8M1pV6aa5VmAhlgE8RU96EoIJEzVYKeQ2V7lIllD4baClsvqAWBPSOHPfcq/2gIntmodkE7TZtNSbL2Ec1ly3r+lh1DJugIr0Pa5pwpuvj1XLU9FQ/qzpQ9367/O2tNtnU4SShXI8+3P9DFuSig7kC10+c6ovTFuKBOPYogtcDoN9Y9z8a9DMVD7XGdSdoKOv7JtXgkNZwn3dsepKtaC6pUlwOMu44UMgftvfP9Jp6j/riGYW28j3MYl6359XBf5vxzwpgeEMJ0HlIJc3OsFMbvkPUE1OiY0MsLsTQwwxxCqc3tZHV/kD+xo3s8kt9i+PbvCzxumX1rWC5qQc3pXXOf0D2PLoAOv53AhGLQ9gCWvZwF2j2KkBrPGaY2slqSaC/Nj9t/MZazhh7HypndkOMvRvAtTIwSmWczgQtqB5VdRFJsfZysnAmTltP2g8uSkli/N8xOnAvyy4iSBVUkQu6ZzhQFP9aapn2TCOGbWf+/j7z2UeYJy1O0cVlHCHq1zAymN6TH7S/wHzvC6ytGL5ggAAAABJRU5ErkJggg==) center/contain no-repeat;mask:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAABoCAQAAACDbLw2AAAK+UlEQVR42u2caXAUxxXHf9qV0EoYkECABAYJxVDcEHMoHAYJhZhQxIlxbJxUbI5KYle4YlJxOcHGLhwKzBEIkAAhZYejDAmHAw7GBgzhNKKMDBanEKCbS/e1l3aVD+jY6ZmdmV3N6qB4/Wl3p9/0v9/rd3X3wmNq3RQEQBJHA/aGGlw4sVHCXTK5xlccbkqAwR4wAzWFwQQTRiS9GFX7XQW5XOI4e7jTNDCTqGmm5uQ2q+gaaIATmg1gXbvHZgY9ihKUtmK2M/pRBviwlbGFpEcZ4MNWwCK6PDpr0FvbTn8j/GAyR1Sk6x/fsPpmoS296EMfIv3g5OZfLCIjcCpqJEUwmuks47TPkvwbHQKlooGicSzkIOW6Id7npUBI0BZgD2xmCntw6AR5gG7+vSa5GSToSVHMI00XxBJmtuQ1qE4j2K0L5H7aGydBG01Lg9iLWxNiBvGtZQ0qg/xEE2Qpk1qnBOtoPNkaEF283lol+JDasklTVZe3XgnWjStPA+Ka1uEmvFMHvtSA+F5rVdGGosoeDYi/bkywbcdi8IBNRNCDWLoQQQcsmAkiiBqc2CiniGyyyKdC0mcdc1Q4OnmGFPWik3cKNRBaKPEMZSixdCaK9rQljBDMtb+6cGKlgkIKuMd1zpJGQe1vc7nH+175hrCfgTxoXhXtxBTW8T8yKMeloxT1gG/Yx0KG1U/xYtUeJ5vTyHRkGrtJ1wWtobmp5gHn2UAy7QDYq/r8280jwVAmsJtcbDoCMGV3XsFNtpJEGBaNgHxkU/vBIGJ4rxHgGmRpJY/19KUnhSrPpTatippJ4nyjwTWAtJPOK/xA9alXmk5Fg/mN7jRWf6tmFRtVfs/35tSMlmB71qhKw4WDSorIJ5MMMsgkjwLKsFGNW0Pmx8lR+XWOr7tL/jj6zqzkVa81MjvF3OUCR0jhLlW131uIojfjGUkPoogkBJNX/neJ9vpbNrGBVtFoNmL3YhGLSWUDI1T7tyGJbaSQi92rLO2+rkPjVLQra6hQVMsqUllMT518wniRPaRRpQhSzZ+e8a1saPNx7b1NgeKAstlGgoraKctyLJu5qChJtXXaN1BFJzOvkqnwajtfMZPOfpkrC+PZRIZPzmZpoFR0IEdwyvpXcIBkL0F9G3oxhok8SyL96OTlqS5M55TqupO2K/Jswu110HYfSgwvMlQ2xCoOsZSvZRMVwXiGEUkMXQkjCAcFFFBKGac5hkPy7H12kMl8JvKErpH0ozt5xodqSZyVKZKVT3la9uSTLGUnl6jCJenhxkUVqXzI64TJ3NlgtlCqU4azjFfRdiyjTBZ3nGWYcMAhhNkcpEzVDlaTw795uT5TrKM+bFW00PL2D+ONzBhOCPJzk8MkwW52ZgW5VOs6nHCTv9JDeEtvDusKAFOMziZCWECR0LOKN2kjeao7mynWbQ/dlHOQZEFRh3NDBwe70dtnsWyRKd1JYQehA2sp88ncu7FzlimCK5pHlY6+3zFWRSeSKjMvCUKpaS55PqdObqo5RaIQ4xzR0TNR6iZMjXITZuLFGeOgsA76MUnY23Nzh20cIhc7FqIYxBTG0U5ilIIwM4o55HCz/jsrv+WczMrKLbWBVrQzKwXZ2ITyQSiLJIrlJodZsh37IHown1syl25lSW1Vpo4+1NSFt4xcg0PZL/Q5JziHfnwigZdBP5W53ygzRZf4scRp9FOMeBV3LUweWaG/KhpNL8nnGo5IJsZEguT8UjkzuOqVWy6zeYcHEg79eU6idJkc1pj6tlKAjaNIIQF1cUgwC7FEeay9fZxS5ediPcsolSjvZMYQUv/ZwS6cvgB0NwqgpYEdADYyhSSqq8dEOvhAB8+NfCyBEM0oj0lycV7jIGaYFGDj5Gj2mNuHECqFMK6TROlzdPC0sprrkm/GEe+xlCq5rNq/2kgVla/gGiEpskiinickk9OR7opZQj5bGoYJ9CHOI1dxqKxioEHBgw0A6BZUPFgoVDklpiqUMeyqXynj+CHtyOEzUoUkycpRSj1kb+FJwurVtlpMiPwFqGd3yUW1JOpsI0iknEKJzH7JHtyAiQEs5mlMVDKaRUI1pYYSbkmUuzvhlNW/s0R1TGVGqqhTCMnbCOWJUvIlyjaWGQQBETzPMExAWxL5PhECXxu3hcze4rHGMsnVI0GTwprx1Q9WSkw6mBgoZPVXyfL4HM47vMlghvBC/fo1M1aWHLmEbdBwD2fvIpUdKmMq1Ovo9VAJ94VvRgjKlsIpySTG8ju2sk4SIATLtClUiCircCnJSJGuGqmi98kWvhkrZON5fOERLkMQnRnCAIkFOCtTuXChAHhfWAoDVMxeml6AeozMPTIFJY8XZOhmP3sF7ygWp65QJDifSOFIc7bAYZhXbpcbxmOEBIu5RrHg+t+SrdMV7Pa6omtYzwFhktrzC4m7cXFPIsEhKrctvvU0COqkx8i4ucYlYXiThTQVCpjHP2vzBCk4J/9lhzBFEMULks83yZIEb8+rjOhbo2sykaySZXEZPCV7zsTLfEM57vrm5AE7FZTNwjKhpLhRMDkXVJKlBOPLhj/hspDDVXNUcaulHUtIIY3rXOY8B5mhuEE3RjjsXMFrEnsQpzLiO76U7vUWfruwCZus7256e3k+hr70EIJ0z4T2llCbOcR3JU+sUD3AHpD9wakyGdZg5T8M8dmQDeeY7JLIXEkVxiIrMnu25EBIEDqxmhJZfyuH+JEPN1hMJHNG4OFgp+AR31C9GGQK1PbZMI4o1J2rSWclk3Vtn3VlOmlChdXNBZ4TAocs3xTUqHMyZl7iisKugxs7l1jLLPp7XXUQxU9Zzx2ZmueyQMhO3lAt+ffwDaBvW9jh/IocxZKeGwd5fMpy5jCWKI/o10wU41nAZq7hkPUtYq1gi6NVL5N8JA4p2ABH7xlw7SSYhXSThe9BhNCNGCZSTCY5FGDHCQQTRkfiiCcCs6yXlS/ZKJQ4/qKyS+jmT8o/GHlOph3TSNc8geagigoqqMIu7BJKdxfF7bdnVfl+7G1Qxp5VCyVR8yCydrOyi4GCReymWvC1K5+RMR7gw92Kd3VuVnqDt4I4QXpmvlbt80fvAwrEacP2TOKYTydEG1oh0xSu061W7ZMu2xEOMEAw04WZXPRx08zOGkmBsI5ma/QbqTaUCQEBWJe7z+SkzkMgxfydwYqhnRa8terDCPTts3CeYTnnKKASGw5c9a0aJzYqKeAk8+npJW79vQa8M1pV6aa5VmAhlgE8RU96EoIJEzVYKeQ2V7lIllD4baClsvqAWBPSOHPfcq/2gIntmodkE7TZtNSbL2Ec1ly3r+lh1DJugIr0Pa5pwpuvj1XLU9FQ/qzpQ9367/O2tNtnU4SShXI8+3P9DFuSig7kC10+c6ovTFuKBOPYogtcDoN9Y9z8a9DMVD7XGdSdoKOv7JtXgkNZwn3dsepKtaC6pUlwOMu44UMgftvfP9Jp6j/riGYW28j3MYl6359XBf5vxzwpgeEMJ0HlIJc3OsFMbvkPUE1OiY0MsLsTQwwxxCqc3tZHV/kD+xo3s8kt9i+PbvCzxumX1rWC5qQc3pXXOf0D2PLoAOv53AhGLQ9gCWvZwF2j2KkBrPGaY2slqSaC/Nj9t/MZazhh7HypndkOMvRvAtTIwSmWczgQtqB5VdRFJsfZysnAmTltP2g8uSkli/N8xOnAvyy4iSBVUkQu6ZzhQFP9aapn2TCOGbWf+/j7z2UeYJy1O0cVlHCHq1zAymN6TH7S/wHzvC6ytGL5ggAAAABJRU5ErkJggg==) center/contain no-repeat;opacity:.9;pointer-events:none}.v3 .yrv,.v3 .bag,.v3 .bag:disabled{background:#134A70;color:#FFFFFF!important;position:relative;opacity:1}.v3 .yrv{border:calc(var(--u)*1.5) solid #C5DCEB}.v3 .yrv:hover,.v3 .bag.ok:hover{background:#134A70;color:white}.v3:not(.pt) .m-home .ovm{left:calc(var(--u)*18.7);top:calc(var(--u)*96.8);height:calc(var(--u)*421.4)}.v3:not(.pt) .m-home .ovt{left:calc(var(--u)*37.3);top:calc(var(--u)*35.2)}.v3:not(.pt) .m-home .heroPhoto{width:calc(var(--u)*633);height:calc(var(--u)*421.4)}.v3:not(.pt) .m-home .rt{top:calc(var(--u)*96);height:calc(var(--u)*839)}.v3:not(.pt) .m-home .ysh{height:calc(var(--u)*104)}.v3:not(.pt) .m-home .ysh h2{margin-top:calc(var(--u)*0)}.v3.pt .ysh::after{width:calc(var(--u)*45);height:calc(var(--u)*42);right:calc(var(--u)*17)}.v3:not(.pt) .st:has(.m-home) .rt{top:calc(var(--u)*96);height:calc(var(--u)*839)}.v3:not(.pt) .st:has(.m-home) .ysh{height:calc(var(--u)*104)}.v3 .yrv{box-shadow:0 0 0 calc(var(--u)*.12) #C5DCEB}.lvf .lfh{margin:0;font-size:calc(var(--u)*14.5);font-weight:600;color:#34617F}.lvf .lff{margin:0;font-size:calc(var(--u)*12.5);color:#34617F}.lvf .lfc{list-style:none;margin:0;padding:0;display:grid;gap:calc(var(--u)*10);flex:1;min-height:0;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column}.lvf .lfc li{margin:0;background:#FFFFFF;border:calc(var(--u)*1) solid #C5DCEB;border-radius:calc(var(--u)*12);padding:calc(var(--u)*10) calc(var(--u)*12);display:flex;flex-direction:column;justify-content:center;gap:calc(var(--u)*4);color:#134A70;text-align:left;min-width:0}.lvf .lfc li.on{background:#134A70;border-color:#134A70;color:#FFFFFF}.lvf .lfc b{font-size:calc(var(--u)*16);font-weight:600;line-height:1.2;color:inherit}.lvf .lfc strong{font-size:calc(var(--u)*27);font-weight:600;line-height:1.1;color:inherit}.lvf .lfc small{font-size:calc(var(--u)*13.5);line-height:1.3;color:inherit}.lvf .lfn{font-style:normal;font-size:calc(var(--u)*14);font-weight:600;color:#34617F}.lvf .lfd{display:flex;gap:calc(var(--u)*5)}.lvf .lfd s{display:block;width:calc(var(--u)*9);height:calc(var(--u)*9);border-radius:50%;background:#2878AE}.lvf .lfc.im li{padding:0 0 calc(var(--u)*9);overflow:hidden;justify-content:flex-start;gap:calc(var(--u)*7)}.lvf .lfc.im img{display:block;width:100%;flex:1;min-height:0;object-fit:cover}.lvf .lfc.im b{font-size:calc(var(--u)*13);padding:0 calc(var(--u)*9)}.lvf .lfb{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;justify-content:center;gap:calc(var(--u)*11);flex:1}.lvf .lfb li{margin:0;padding:0;display:grid;grid-template-columns:calc(var(--u)*118) minmax(0,1fr) calc(var(--u)*118);align-items:center;gap:calc(var(--u)*12);color:#134A70}.lvf .lfb b{font-size:calc(var(--u)*15);font-weight:600}.lvf .lfb em{font-style:normal;font-size:calc(var(--u)*16);font-weight:600}.lvf .lfb .tr{display:flex;height:calc(var(--u)*22);border-radius:calc(var(--u)*7);background:#FFFFFF;overflow:hidden;box-shadow:inset 0 0 0 calc(var(--u)*1) #C5DCEB}.lvf .lfb .tr i{display:block;height:100%;background:#5B87A6}.lvf .lfb li.on .tr i{background:#134A70}.lvf .lfb .tr i.co{width:8%;background:repeating-linear-gradient(135deg,#134A70 0 calc(var(--u)*3),#5B87A6 calc(var(--u)*3) calc(var(--u)*6))}.lvf .lft{border-collapse:separate;border-spacing:0;width:100%;margin:0;flex:1;font-size:calc(var(--u)*14.5);color:#134A70;background:#FFFFFF;border:calc(var(--u)*1) solid #C5DCEB;border-radius:calc(var(--u)*12);overflow:hidden}.lvf .lft th,.lvf .lft td{text-align:left;padding:calc(var(--u)*5) calc(var(--u)*11);border:0;border-top:calc(var(--u)*1) solid #C5DCEB;vertical-align:middle;line-height:1.2;font-weight:400;background:transparent;color:#134A70}.lvf .lft tbody th{font-weight:600}.lvf .lft thead th{border-top:0;background:#134A70;color:#FFFFFF;font-weight:600}.lvf .lft.c3 td:nth-child(2){background:#F4F9FD;font-weight:600}.v3 .ovm{background:#DCECF7}.v3 .ott span:first-child{color:#134A70;letter-spacing:.005em}.v3 .ott span+span{color:#34617F;margin-top:calc(var(--u)*2)}.v3 .ovt .otx{margin-top:calc(var(--u)*16)}.v3 .ovm .oac{margin-top:calc(var(--u)*20);gap:calc(var(--u)*12)}.v3 .oac.nr .fb.dk{padding:0 calc(var(--u)*18);font-size:calc(var(--u)*16)}.v3 .oac .fb.ed .ec{background:#2878AE;color:#fff}.v3 .oband{background:linear-gradient(90deg,#134A70 30%,#34617F 100%)}.v3 .ob.o0 b{font-size:calc(var(--u)*20)}.v3 .ob.o0 small{font-size:calc(var(--u)*14)}.v3 .heroPhoto{position:relative;overflow:hidden;border-radius:0 calc(var(--u)*12) calc(var(--u)*12) 0}.v3 .heroPhoto img{object-position:52% 60%}.v3 .ysh,.v3.pt .ysh.lt{background:linear-gradient(90deg,#134A70 40%,#34617F 100%)}.v3 .rt{background:linear-gradient(180deg,#FFFFFF 40%,#DCECF7 100%)}.v3 .rt .yph{background:#FFFFFF}.v3 .rt .yph img{object-position:50% 50%}.v3 .rt .yrv:hover,.v3 .rt .bag.ok:hover,.v3 .fb.dk:hover{background:#34617F}.v3 .rt .bag:disabled{background:#5B87A6;color:#FFFFFF!important}.v3 .olow{background:#FFFFFF}.v3 .nav .nv.on::after,.v3 .otab.on::after{background:#2878AE}.v3 .oim{background:#F4F9FD;border-radius:calc(var(--u)*12);overflow:hidden}.v3 .oim img{object-fit:cover;object-position:50% 72%}.v3 .oim img[src*=\"depths\"],.v3 .oim img[alt^=\"Drawing\"]{object-fit:contain;object-position:50% 50%}.v3 .oim img[alt^=\"The Ambient cover\"]{object-position:50% 38%}.v3 .lv{background:#FFFFFF}.v3 .lv .lvb s{background:#DCECF7}.v3 .fig.clip,.v3 .oim.fig.clip{background:#134A70}.fig .lb.ctr{transform:translateX(-50%);text-align:center}.fig .lb{color:#134A70}.fig .lb.w{color:#FFFFFF}.v3 .fig .mk{width:calc(var(--u)*34);border-radius:50%;background:#134A70;color:#FFFFFF;border:calc(var(--u)*2) solid #FFFFFF}.v3 .fig .mk.hi,.v3 .fig .mk:hover{background:#2878AE}.v3 .fig.lvf{display:flex;flex-direction:column;justify-content:center;gap:calc(var(--u)*9);padding:calc(var(--u)*14) calc(var(--u)*16);box-sizing:border-box;background:#F4F9FD;border-radius:calc(var(--u)*14)}.v3 .fig.lvf .lft{height:0;min-height:calc(var(--u)*100)}.v3 .fig.lvf.big{padding:calc(var(--u)*34) calc(var(--u)*40);gap:calc(var(--u)*22)}.v3 .fig.lvf.big .lft{font-size:calc(var(--u)*24);border-radius:calc(var(--u)*16)}.v3 .fig.lvf.big .lft th,.v3 .fig.lvf.big .lft td{padding:calc(var(--u)*16) calc(var(--u)*24);line-height:1.25}.v3 .fig.lvf.big .lff{font-size:calc(var(--u)*18)}.v3 .m-study .sfig{overflow:hidden}.v3 .m-study .sf.wide{border-radius:calc(var(--u)*14);overflow:hidden}.m-step .dpx{display:block;margin-top:calc(var(--u)*6)}.m-step .sth .how{margin:0;align-self:center}.dpg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:calc(var(--u)*14);align-items:stretch}.lv.dpc{display:flex;flex-direction:column;align-items:stretch;gap:calc(var(--u)*5);padding:calc(var(--u)*10) calc(var(--u)*11) calc(var(--u)*14);text-align:left;border-radius:calc(var(--u)*16);font-size:calc(var(--u)*15)}.dpc .dpa{display:block;border-radius:calc(var(--u)*10);overflow:hidden;background:#F4F9FD;margin-bottom:calc(var(--u)*6);aspect-ratio:1100/745}.dpc .dpa img{display:block;width:100%;height:100%;object-fit:cover}.dpc .dph{display:grid;grid-template-columns:minmax(0,1fr) calc(var(--u)*22);align-items:center;column-gap:calc(var(--u)*8)}.dpc .dph b{font-size:calc(var(--u)*26);line-height:1.1;font-weight:600}.dpc .dph .rd{width:calc(var(--u)*20);height:calc(var(--u)*20);border-radius:50%;border:calc(var(--u)*2) solid #C5DCEB;display:flex;align-items:center;justify-content:center;background:#fff;box-sizing:border-box}.dpc .dph .rd svg{width:calc(var(--u)*18);height:calc(var(--u)*18);color:#134A70}.dpc .dpk{font-size:calc(var(--u)*16.5);line-height:1.25;font-weight:600}.dpc .dpy{font-size:calc(var(--u)*14.5);line-height:1.3;color:#34617F}.dpc .dpn{font-size:calc(var(--u)*14.5);line-height:1.3;color:#34617F}.dpc .dpp{margin-top:auto;padding-top:calc(var(--u)*8);font-size:calc(var(--u)*16);font-weight:600}.lv.dpc.on,.lv.dpc.on:hover{background:#134A70;color:#fff;border-color:#134A70;transform:none}.lv.dpc.on :is(b,span){color:#fff!important}.lv.dpc.on .dph .rd{background:#fff;border-color:#fff}.lv.dpc.on .dph .rd svg{color:#134A70}.k-depth .dn{margin-top:calc(var(--u)*22)}.k-firmness .fc.n4{grid-template-columns:repeat(4,minmax(0,1fr))}.k-firmness .lv.lf{min-height:calc(var(--u)*250);padding:calc(var(--u)*48) calc(var(--u)*18) calc(var(--u)*18);gap:calc(var(--u)*11)}.k-firmness .lv.lf .sh2{font-size:calc(var(--u)*18);color:#34617F}.k-firmness .lv.lf .rg{font-size:calc(var(--u)*15.5)}.k-firmness .lv.lf.on .sh2{color:#fff}.hold{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:calc(var(--u)*30);align-items:center;margin-top:calc(var(--u)*26);padding:calc(var(--u)*20) calc(var(--u)*26);border-radius:calc(var(--u)*16);background:#F4F9FD;border:calc(var(--u)*1) solid #C5DCEB}.hold h2{font-size:calc(var(--u)*21);font-weight:600}.hold p{font-size:calc(var(--u)*18);line-height:1.35;margin-top:calc(var(--u)*6)}.hold .hb{display:flex;flex-direction:column;gap:calc(var(--u)*10)}.hold .hb .fb{min-width:calc(var(--u)*230)}.fi .fml{display:flex;gap:calc(var(--u)*18);margin-top:calc(var(--u)*8);flex-wrap:wrap}.fi .fml .lk{font-size:calc(var(--u)*17);font-weight:600;color:#34617F;display:inline-flex;align-items:center;gap:calc(var(--u)*6)}.fi .fml .lk svg{width:calc(var(--u)*13);height:calc(var(--u)*13)}.v3 .m-fit .fitf{border-radius:calc(var(--u)*14);overflow:hidden}.pt .dpg{grid-template-columns:repeat(4,minmax(0,1fr));gap:calc(var(--u)*10)}.pt .lv.dpc{padding:calc(var(--u)*8) calc(var(--u)*9) calc(var(--u)*12)}.pt .dpc .dph b{font-size:calc(var(--u)*23)}.pt .k-firmness .fc.n4{grid-template-columns:repeat(4,minmax(0,1fr));gap:calc(var(--u)*10)}.pt .k-firmness .lv.lf{min-height:calc(var(--u)*230);padding:calc(var(--u)*36) calc(var(--u)*12) calc(var(--u)*14);gap:calc(var(--u)*9)}.pt .hold{margin-top:calc(var(--u)*16);padding:calc(var(--u)*14) calc(var(--u)*22)}.pt .m-study .six li{padding-top:calc(var(--u)*10);padding-bottom:calc(var(--u)*10)}.v3 .fig.wide>img{object-fit:cover}.fi .fml{margin-top:calc(var(--u)*4)}.v3 .m-fit .fi section:not(.alt){padding-bottom:0}.v3 .lvf .lfc.n3 b{font-size:calc(var(--u)*19)}.v3 .lvf .lfc.n3 small{font-size:calc(var(--u)*15.5)}.v3 .lvf .lfc.n4 b{font-size:calc(var(--u)*17)}.v3 .lvf .lfc.n4.im b{font-size:calc(var(--u)*14)}.v3 .lvf .lfc small{font-size:calc(var(--u)*14.5)}.v3.pt .vw{gap:calc(var(--u)*10)}.v3 .sthd .kk,.v3 .m-study .kk,.v3 .kk{color:#34617F}.v3 .lvf .lfc.n4 strong{font-size:calc(var(--u)*16.5)}.k-firmness .inp{margin-bottom:calc(var(--u)*12)}.k-firmness .hold{margin-top:calc(var(--u)*16);padding:calc(var(--u)*14) calc(var(--u)*26)}.k-firmness .lv.lf{min-height:calc(var(--u)*222);padding-top:calc(var(--u)*42)}.k-firmness .lv.lf .rg{font-size:calc(var(--u)*18);font-weight:600}.pt .k-firmness .lv.lf{min-height:calc(var(--u)*205)}.v3 .k-firmness .lv.lf.on .tag.on,.v3 .k-firmness .lv.lf.on .tag.on *{background:#FFFFFF;color:#134A70!important}.v3 .k-firmness .lv.lf.on .tag.on svg{background:none}.v3 .otabs{width:calc(var(--u)*690)}.v3 .otab{flex:1 1 auto;font-size:calc(var(--u)*17.5);padding:0 calc(var(--u)*6)}.v3 .omode{left:calc(var(--u)*790);width:calc(var(--u)*300)}.v3 .om{font-size:calc(var(--u)*17.5)}.v3 .fig.clip[data-clip=\"zones\"]>img.fp,.v3 .fig.clip[data-clip=\"zones\"] video{object-position:50% 100%}.v3 .fig.clip[data-clip=\"zones\"] .fcap{display:none}.v3 .fig.clip.ct{background:#000}.v3 .fig.clip[data-clip=\"durability\"] .fcap{display:none}.v3 .fig.clip[data-clip=\"durability\"]>img.fp,.v3 .fig.clip[data-clip=\"durability\"] video{object-position:50% 0}.dpg.n3{grid-template-columns:repeat(3,minmax(0,1fr))}.pt .dpg.n3{grid-template-columns:repeat(3,minmax(0,1fr))}.k-firmness .fc.n2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(var(--u)*18)}.pt .k-firmness .fc.n2{gap:calc(var(--u)*12)}.v3 .fmp .fmpo img{object-fit:cover}.v3 .ovb{position:absolute;left:calc(var(--u)*18);top:calc(var(--u)*8);display:flex;flex-direction:row;align-items:center;gap:calc(var(--u)*12);padding:calc(var(--u)*7) calc(var(--u)*18) calc(var(--u)*7) calc(var(--u)*8);border:0;border-radius:calc(var(--u)*14);background:#DCECF7;color:#134A70;text-align:left;cursor:pointer;z-index:4;white-space:nowrap}.v3 .ovb::before{content:none}.v3 .ovb .hi{flex:none;width:calc(var(--u)*44);height:calc(var(--u)*44);border-radius:calc(var(--u)*11);background:#134A70;color:#fff;display:grid;place-items:center}.v3 .ovb .hi svg{width:calc(var(--u)*27);height:calc(var(--u)*27)}.v3 .ovb .ht{display:flex;flex-direction:column;gap:calc(var(--u)*2)}.v3 .ovb .n1{font-size:calc(var(--u)*23);font-weight:600;line-height:1.1;color:#134A70;position:static;margin:0}.v3 .ovb .n1 em{font-style:normal;color:#134A70}.v3 .ovb .n2{font-size:calc(var(--u)*14.5);font-weight:600;line-height:1.2;color:#134A70;position:static;margin:0}.v3 .ovb:hover .n2,.v3 .ovb:focus-visible .n2{text-decoration:underline;text-underline-offset:calc(var(--u)*3)}.v3 .ovb:focus-visible{outline:calc(var(--u)*2.5) solid #134A70;outline-offset:calc(var(--u)*2)}";
    function frontLabels(root) {
      var F = C.frontLabels; if (!F || !root || !window.MutationObserver) return;
      var name = F.pic.split('/').pop(), NS = 'http://www.w3.org/2000/svg';
      function place(img) {
        var s = img.__frl, p = img.parentNode; if (!p) return;
        var w = img.offsetWidth, h = img.offsetHeight, cs = getComputedStyle(img), fit = cs.objectFit, pos = cs.objectPosition.split(' ');
        var k = fit === 'cover' ? Math.max(w / 2000, h / 1500) : Math.min(w / 2000, h / 1500);
        var at = function (v, free) { return v && v.indexOf('%') > 0 ? free * parseFloat(v) / 100 : (parseFloat(v) || free / 2); };
        s.style.cssText = 'position:absolute;pointer-events:none;overflow:hidden;margin:0;left:' + img.offsetLeft + 'px;top:' + img.offsetTop + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + cs.borderRadius;
        s.setAttribute('viewBox', '0 0 ' + (w || 1) + ' ' + (h || 1));
        s.firstChild.setAttribute('style', 'transform:translate(' + at(pos[0], w - 2000 * k) + 'px,' + at(pos[1], h - 1500 * k) + 'px) scale(' + k + ')!important;transform-origin:0 0!important');
      }
      function add(img) {
        var p = img.parentNode; if (img.__frl || !p || (img.getAttribute('src') || '').indexOf(name) < 0) return;
        if (img.nextElementSibling && img.nextElementSibling.getAttribute('data-frl') !== null) return;
        var s = document.createElementNS(NS, 'svg'), g = document.createElementNS(NS, 'g'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('data-frl', 'js'); s.appendChild(g);
        F.words.forEach(function (d) {
          var t = document.createElementNS(NS, 'text'), a = { style: 'transform:translate(' + d.x + 'px,' + d.y + 'px) rotate(' + d.a + 'deg)!important;transform-origin:0 0!important', 'text-anchor': d.mid ? 'middle' : 'start', textLength: d.len, lengthAdjust: 'spacing', fill: d.c, 'font-family': "Chillax, 'Helvetica Neue', Arial, sans-serif", 'font-weight': 600, 'font-size': d.size };
          Object.keys(a).forEach(function (n) { t.setAttribute(n, a[n]); }); t.textContent = d.t; g.appendChild(t);
        });
        if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
        p.insertBefore(s, img.nextSibling); img.__frl = s; place(img); img.addEventListener('load', function () { place(img); });
        if (window.ResizeObserver) new ResizeObserver(function () { place(img); }).observe(img);
      }
      function scan() { var l = root.querySelectorAll('img'); for (var i = 0; i < l.length; i++) add(l[i]); }
      new MutationObserver(scan).observe(root === document ? document.documentElement : root, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] }); scan();
    }
    var C = JSON.parse("{\"model\":{\"key\":\"partners-topper\",\"name\":[\"Partners\",\"Latex Topper\"],\"sub\":\"Custom Made 100% Organic Latex Topper\",\"palette\":{\"bg\":\"#F4F9FD\",\"w\":\"#FFFFFF\",\"text\":\"#134A70\",\"dark\":\"#134A70\",\"line\":\"#C5DCEB\",\"sel\":\"#DCECF7\",\"ink2\":\"#34617F\",\"mute\":\"#DCECF7\",\"acc\":\"#C5DCEB\",\"acc2\":\"#2878AE\",\"acct\":\"#134A70\",\"uline\":\"#2878AE\",\"fbl\":\"#C5DCEB\",\"dsel\":1},\"steps\":[{\"role\":\"size\",\"kind\":\"size\",\"title\":\"Choose Size\",\"hint\":\"Width × length\"},{\"role\":\"depth\",\"kind\":\"depth\",\"title\":\"Choose Height\",\"hint\":\"Four heights\"},{\"role\":\"cover\",\"kind\":\"cover\",\"title\":\"Choose Cover\",\"hint\":\"Four fabrics\"}],\"depths\":{\"10\":{\"line\":\"2 cm layer + 6 cm sides\",\"pic\":\"__BASE__partners-topper-3331f3fb62d943b912b9.webp\",\"name\":\"10 cm\",\"core\":\"2 cm layer + 6 cm sides\",\"note\":\"Essential Latex Upgrade\",\"alt\":\"Drawing to scale of the 10 cm topper: a 2 cm shared latex layer above a Medium and a Firm side of 6 cm, in a quilted cover\"},\"12\":{\"line\":\"2 cm layer + 8 cm sides\",\"pic\":\"__BASE__partners-topper-9295a477999345d9d8a1.webp\",\"name\":\"12 cm\",\"core\":\"2 cm layer + 8 cm sides\",\"note\":\"Perfect Balance Upgrade\",\"alt\":\"Drawing to scale of the 12 cm topper: a 2 cm shared latex layer above a Medium and a Firm side of 8 cm, in a quilted cover\"},\"14\":{\"line\":\"2 cm layer + 10 cm sides\",\"pic\":\"__BASE__partners-topper-8dd30daebd1a86815aff.webp\",\"name\":\"14 cm\",\"core\":\"2 cm layer + 10 cm sides\",\"note\":\"Perfect Support And Adaptation\",\"alt\":\"Drawing to scale of the 14 cm topper: a 2 cm shared latex layer above a Medium and a Firm side of 10 cm, in a quilted cover\"},\"16\":{\"line\":\"2 cm layer + 12 cm sides\",\"pic\":\"__BASE__partners-topper-97e62536b9ac0bc5135f.webp\",\"name\":\"16 cm\",\"core\":\"2 cm layer + 12 cm sides\",\"note\":\"Almost Matchless\",\"alt\":\"Drawing to scale of the 16 cm topper: a 2 cm shared latex layer above a Medium and a Firm side of 12 cm, in a quilted cover\"}},\"firmness\":{\"rule\":\"none\",\"bands\":[]},\"film\":null,\"contactUrl\":\"https://divinedunlop.com/contacts\"},\"home\":{\"kicker\":\"TWO BODIES. ONE TOPPER.\",\"title\":[{\"t\":\"Partners Topper\",\"size\":46,\"bold\":true},{\"t\":\"100% Organic Latex Topper\",\"size\":27,\"bold\":false}],\"text\":\"**Medium** on one side, **Firm** on the other, and one **shared layer** of natural latex across both. Each of you has the support your own body needs.\",\"deeper\":{\"k\":\"q\",\"t\":0,\"q\":0,\"tab\":\"qa\"},\"fitLabel\":\"Is It for Us?\",\"filmLabel\":\"Compare Heights\",\"filmTo\":{\"k\":\"study\",\"i\":2},\"video\":{\"x\":506,\"y\":120,\"w\":608,\"h\":342},\"bandPhoto\":\"__BASE__partners-topper-c82f22aa09d5c02558de.webp\",\"band\":[{\"text\":\"100% Natural Latex\",\"sub\":\"From the rubber tree\",\"to\":{\"k\":\"q\",\"t\":2,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"A Side for Each of You\",\"to\":{\"k\":\"study\",\"i\":1}},{\"text\":\"Custom Made to Order\",\"to\":{\"k\":\"q\",\"t\":11,\"q\":0,\"tab\":\"qa\"}},{\"text\":\"Buy Direct from the Manufacturer\",\"to\":{\"k\":\"step\",\"role\":\"size\"}}],\"tabs\":[{\"name\":\"Ventilation\",\"title\":\"Air moves as you do\",\"body\":\"Air travels through the **open cells** in the latex and the **channels** through the core.\",\"clip\":\"air\",\"imgTo\":{\"k\":\"q\",\"t\":7,\"q\":0,\"tab\":\"qa\"},\"imgLabel\":\"How Air Moves\",\"explore\":{\"text\":\"Explore Breathability\",\"to\":{\"k\":\"q\",\"t\":7,\"q\":1,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":7,\"q\":0,\"tab\":\"dd\"}},{\"name\":\"7 Zones\",\"title\":\"Room for your shoulder\",\"body\":\"Your **shoulder** can settle into the surface while your **pelvis** has steadier support.\",\"clip\":\"zones\",\"imgTo\":{\"k\":\"study\",\"i\":3},\"imgLabel\":\"Explore the Seven Zones\",\"explore\":{\"text\":\"Explore the Zones\",\"to\":{\"k\":\"q\",\"t\":6,\"q\":0,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":6,\"q\":0,\"tab\":\"dd\"}},{\"name\":\"Origin\",\"title\":\"It begins with a tree\",\"body\":\"The **Dunlop process** turns liquid latex from **rubber trees** into resilient foam.\",\"clip\":\"origin\",\"imgTo\":{\"k\":\"q\",\"t\":2,\"q\":1,\"tab\":\"qa\"},\"imgLabel\":\"Where Latex Comes From\",\"explore\":{\"text\":\"Explore the Latex\",\"to\":{\"k\":\"q\",\"t\":2,\"q\":0,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":2,\"q\":1,\"tab\":\"dd\"}},{\"name\":\"Comfort\",\"title\":\"Your own side\",\"body\":\"You each rest on the firmness for **your own weight**.\",\"img\":{\"src\":\"__BASE__partners-topper-6d2c50e8de13e0e303e4.webp\",\"alt\":\"Two sleepers on their own sides, under one shared layer: Medium for 49 to 83 kg, Firm for 84 to 114 kg\"},\"imgTo\":{\"k\":\"study\",\"i\":1},\"imgLabel\":\"Compare the Two Sides\",\"explore\":{\"text\":\"Explore Comfort\",\"to\":{\"k\":\"q\",\"t\":3,\"q\":0,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":3,\"q\":0,\"tab\":\"dd\"}},{\"name\":\"Heights\",\"title\":\"From 10 to 16 cm\",\"body\":\"More height gives your shoulder and hip **more room** and hides more of the mattress beneath.\",\"img\":{\"src\":\"__BASE__partners-topper-446e5d7e455c7400a7ad.webp\",\"alt\":\"Drawing to scale of the four heights: 10, 12, 14 and 16 cm\"},\"imgTo\":{\"k\":\"study\",\"i\":2},\"imgLabel\":\"Compare Heights\",\"explore\":{\"text\":\"Explore Heights\",\"to\":{\"k\":\"q\",\"t\":5,\"q\":0,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":5,\"q\":2,\"tab\":\"dd\"}},{\"name\":\"Durability\",\"title\":\"Pressed again and again\",\"body\":\"This quality control film shows a press working a **latex core**. Your core has a **15-year warranty**.\",\"clip\":\"durability\",\"imgTo\":{\"k\":\"q\",\"t\":10,\"q\":1,\"tab\":\"qa\"},\"imgLabel\":\"How Long It Should Last\",\"explore\":{\"text\":\"Explore Quality\",\"to\":{\"k\":\"q\",\"t\":10,\"q\":0,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":10,\"q\":1,\"tab\":\"dd\"}}],\"heroAlt\":\"The Partners topper with its shared latex layer rolled back over the two sides\",\"heroPhoto\":\"__BASE__partners-topper-00eba1d89d84cc6640e6.webp\",\"classicPhoto\":\"__BASE__partners-topper-f071e7358678ad305049.webp\",\"heroLabels\":[]},\"topics\":[{\"page\":0,\"title\":\"Why Partners?\",\"qs\":[{\"title\":\"Why two firmness levels?\",\"label\":\"Why two firmness levels\",\"lead\":\"Two people of different weight need **different support**. Partners gives each of you **your own side** in one shared topper.\",\"fig\":{\"src\":\"__BASE__partners-topper-6d2c50e8de13e0e303e4.webp\",\"w\":524,\"h\":232,\"labels\":[{\"text\":\"**Medium** · 49–83 kg\",\"x\":134,\"y\":196,\"size\":17,\"c\":1},{\"text\":\"**Firm** · 84–114 kg\",\"x\":390,\"y\":196,\"size\":17,\"c\":1}],\"links\":[],\"wide\":false},\"figAlt\":\"Two sleepers on their own sides, under one shared layer: Medium for 49 to 83 kg, Firm for 84 to 114 kg\",\"row\":[{\"text\":\"How the Two Sides Work\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":0,\"tab\":\"qa\"}},{\"text\":\"Compare the Two Sides\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"No middle ground needed\",\"b\":\"On one firmness, the lighter person often rests on top while the heavier one goes deeper. Two sides mean neither of you has to give way.\"},{\"h\":\"Still one bed\",\"b\":\"A 2 cm layer of natural latex lies across both sides, so you meet one continuous surface.\"}]},{\"title\":\"Do we feel the join?\",\"label\":\"The join in the middle\",\"lead\":\"The two sides meet beneath a **shared 2 cm latex layer**. It **softens the feel** of the line between them.\",\"fig\":{\"src\":\"__BASE__partners-topper-914d509a047cbaeca063.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 50%\"},\"figAlt\":\"The two latex sides of the Partners topper from the front, lying under one shared latex layer\",\"row\":[{\"text\":\"Inside the Topper\",\"to\":{\"k\":\"study\",\"i\":0}},{\"text\":\"How the Two Sides Work\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"What the shared layer does\",\"b\":\"It carries you evenly from one side to the other and lets the two sides work as one surface. The sides themselves are not glued, so they are easy to lift and to place.\"}]},{\"title\":\"Is it right for us?\",\"label\":\"Is it right for us?\",\"lead\":\"Choose Partners when one of you weighs **49–83 kg** and the other **84–114 kg**. In the same range, one firmness suits you both.\",\"fig\":{\"src\":\"__BASE__topper-52ae67f4fafc3c8f47c8.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"40% 60%\"},\"figAlt\":\"A quilted natural latex topper lying on an upholstered bed\",\"row\":[{\"text\":\"Is It for Us?\",\"to\":{\"k\":\"fit\"}},{\"text\":\"Which Mattress Suits It?\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":1,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"If you are in the same range\",\"b\":\"A topper with one firmness, such as Bio Support, is the simpler choice.\"},{\"h\":\"Outside these ranges\",\"b\":\"Write to us with both weights. We can talk about other combinations, Extra Firm included.\"}]}],\"bandAs\":0},{\"page\":0,\"title\":\"Two Sides, One Topper\",\"qs\":[{\"title\":\"How do two sides work together?\",\"label\":\"How the sides work\",\"lead\":\"One side is **Medium**, the other **Firm**. They lie next to each other, **not glued**, under one shared latex layer.\",\"fig\":{\"src\":\"__BASE__partners-topper-3f91098611b54bf933a5.webp\",\"w\":524,\"h\":232,\"labels\":[{\"text\":\"**Shared layer, 2 cm**\",\"x\":235,\"y\":114,\"size\":14,\"c\":1},{\"text\":\"**Medium**\",\"x\":155,\"y\":152,\"size\":17,\"c\":1},{\"text\":\"**Firm**\",\"x\":315,\"y\":152,\"size\":17,\"c\":1}],\"links\":[],\"wide\":false},\"figAlt\":\"Section of the 12 cm topper: a shared latex layer above a Medium side and a Firm side\",\"row\":[{\"text\":\"Inside the Topper\",\"to\":{\"k\":\"study\",\"i\":0}},{\"text\":\"Which Side Is Whose?\",\"to\":{\"k\":\"q\",\"t\":4,\"q\":1,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Left or right, as you like\",\"b\":\"Open the zip and you can lay the two sides whichever way round suits your bed. Make sure the shared layer goes back on top.\"},{\"h\":\"Air between the parts\",\"b\":\"There is no glue between the parts, so air can pass between them as well as through the latex.\"}]},{\"title\":\"Which mattress suits it?\",\"label\":\"Which mattress suits it\",\"lead\":\"It works on **spring, foam, hybrid and latex** mattresses. The mattress beneath should be **even and stable**.\",\"fig\":{\"src\":\"__BASE__partners-topper-aafab574fd7a2c019be8.webp\",\"w\":524,\"h\":232,\"labels\":[{\"text\":\"**Your mattress**\",\"x\":262,\"y\":176,\"size\":17,\"c\":1}],\"links\":[],\"wide\":false},\"figAlt\":\"Drawing: a sleeper on their side on a natural latex topper that lies on their own mattress\",\"row\":[{\"text\":\"What Height Do I Need?\",\"to\":{\"k\":\"q\",\"t\":5,\"q\":2,\"tab\":\"qa\"}},{\"text\":\"How Does It Stay in Place?\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":2,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Order the size of the mattress\",\"b\":\"Choose the same width and length as the mattress itself. If yours is not in the list, write to us: we make other sizes to order.\"},{\"h\":\"Check your sheets\",\"b\":\"A topper adds 10 to 16 cm to your bed. Measure the height of the mattress and the topper together before you buy new fitted sheets.\"}]},{\"title\":\"How does it stay in place?\",\"label\":\"How it stays in place\",\"lead\":\"It lies **flat across the whole bed** and its weight keeps it steady. The quilted cover holds all the parts together.\",\"fig\":{\"src\":\"__BASE__partners-topper-df02307164c1fbaa4969.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 50%\"},\"figAlt\":\"The Partners topper without its cover: two latex sides under one shared layer\",\"row\":[{\"text\":\"How the Cover Is Washed\",\"to\":{\"k\":\"q\",\"t\":9,\"q\":2,\"tab\":\"qa\"}},{\"text\":\"Delivery and First Days\",\"to\":{\"k\":\"q\",\"t\":11,\"q\":2,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Turn it now and then\",\"b\":\"Lift the topper now and then and let the mattress beneath it breathe. With separate sides this is easier than with one heavy piece.\"}]}],\"bandAs\":1},{\"title\":\"Natural Latex\",\"page\":0,\"qs\":[{\"title\":\"What is it made of?\",\"label\":\"What it is made of\",\"lead\":\"**100% natural Dunlop latex**, foamed from the milk of the **rubber tree**. There are no springs and no memory foam.\",\"fig\":{\"src\":\"__BASE__partners-topper-7ae80d8b7b25b89c9f6e.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 40%\"},\"figAlt\":\"Perforated natural latex bent over, showing its cut edge and channels\",\"row\":[{\"text\":\"Inside the Topper\",\"to\":{\"k\":\"study\",\"i\":0}},{\"text\":\"Where Latex Comes From\",\"to\":{\"k\":\"q\",\"t\":2,\"q\":1,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"What you can see\",\"b\":\"Pale cream foam with rows of openings. The larger ones are the channels left by the pins of the mould; between them are countless small connected cells.\"}]},{\"title\":\"Where does latex come from?\",\"label\":\"Where latex comes from\",\"lead\":\"The **Dunlop process** turns liquid latex from **rubber trees** into resilient foam.\",\"fig\":{\"clip\":\"origin\",\"w\":524,\"h\":232},\"figAlt\":\"Short film, no sound: latex collected from the rubber tree and made into foam\",\"row\":[{\"text\":\"Why Natural Latex?\",\"to\":{\"k\":\"q\",\"t\":8,\"q\":2,\"tab\":\"qa\"}},{\"text\":\"What Is It Made Of?\",\"to\":{\"k\":\"q\",\"t\":2,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"From the tree\",\"b\":\"Rubber trees give a milky sap when their bark is tapped. It is collected in small bowls and becomes the raw material of the foam. Ours comes from Indonesia.\"},{\"h\":\"Into the mould\",\"b\":\"In the Dunlop process the liquid latex is whipped with air, poured into a mould and set with heat. The latex foam itself is made in Europe.\"}]},{\"title\":\"What makes it different?\",\"label\":\"What makes it different\",\"lead\":\"It is **dense and elastic** at the same time: it **holds you up** and still follows every movement.\",\"fig\":{\"src\":\"__BASE__topper-9a7206b4ece587f71f58.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"30% 50%\"},\"figAlt\":\"Close view of perforated natural latex\",\"row\":[{\"text\":\"What Is the Latex Triad?\",\"to\":{\"k\":\"q\",\"t\":8,\"q\":0,\"tab\":\"qa\"}},{\"text\":\"How Latex Responds\",\"to\":{\"k\":\"q\",\"t\":3,\"q\":1,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Try it with your hand\",\"b\":\"Press your palm in and the latex bends around it. Lift your hand and the surface is level again. That quick return is what you feel every time you turn.\"}]}],\"bandAs\":2},{\"title\":\"Comfort & Adaptation\",\"page\":0,\"qs\":[{\"title\":\"What should I feel?\",\"label\":\"What you should feel\",\"lead\":\"A **gentle give** at the surface, **even contact** along your body and fewer hard places from the mattress below.\",\"fig\":{\"src\":\"__BASE__ambient-9b81ba62f54aeba034f0.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 78%\"},\"figAlt\":\"A sleeper on their side on natural latex\",\"row\":[{\"text\":\"Explore the Seven Zones\",\"to\":{\"k\":\"study\",\"i\":3}},{\"text\":\"What Height Do I Need?\",\"to\":{\"k\":\"q\",\"t\":5,\"q\":2,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Judge it lying down\",\"b\":\"Press with one hand or sit on the edge and all the pressure falls on one small spot. Lie down and your weight spreads over your shoulders, back and hips. That is the feeling to judge, and a few nights tell you more than a few seconds.\"}]},{\"title\":\"How does latex respond?\",\"label\":\"How latex responds\",\"lead\":\"As you turn, the latex **returns to shape** and answers the new pressure **straight away**.\",\"fig\":{\"src\":\"__BASE__ambient-1ece01c653adc9e291e0.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 62%\"},\"figAlt\":\"A sleeper on their side seen from behind, the shoulder settling into the latex\",\"row\":[{\"text\":\"What Is the Latex Triad?\",\"to\":{\"k\":\"q\",\"t\":8,\"q\":0,\"tab\":\"qa\"}},{\"text\":\"Explore the Seven Zones\",\"to\":{\"k\":\"study\",\"i\":3}}],\"dd\":[{\"h\":\"When the pressure moves\",\"b\":\"The place you have left recovers while the place you have reached gives way. You do not have to climb out of a hollow to change position.\"}]},{\"title\":\"Does my sleeping position matter?\",\"label\":\"Your sleeping position\",\"lead\":\"On your **side**, your shoulder and hip press deepest and need **more height**. On your **back**, the load is more even.\",\"fig\":{\"src\":\"__BASE__partners-topper-aafab574fd7a2c019be8.webp\",\"w\":524,\"h\":232,\"labels\":[{\"text\":\"**Your mattress**\",\"x\":262,\"y\":176,\"size\":17,\"c\":1}],\"links\":[],\"wide\":false},\"figAlt\":\"Drawing: a sleeper on their side on a natural latex topper that lies on their own mattress\",\"row\":[{\"text\":\"Compare Heights\",\"to\":{\"k\":\"study\",\"i\":2}},{\"text\":\"Explore the Seven Zones\",\"to\":{\"k\":\"study\",\"i\":3}}],\"dd\":[{\"h\":\"On your side\",\"b\":\"Your weight rests on a narrow line. The latex compresses most at the shoulder and the hip and keeps contact with your waist between them.\"},{\"h\":\"On your back\",\"b\":\"The pelvis is the heaviest part. The latex needs to resist there while still reaching up to the small of your back.\"}]}],\"bandAs\":3},{\"page\":0,\"title\":\"Firmness on Each Side\",\"qs\":[{\"title\":\"Which side suits whom?\",\"label\":\"Which side suits whom\",\"lead\":\"**Medium** is for a body weight of **49–83 kg**. **Firm** is for **84–114 kg**. Each side is one firmness from head to foot.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"Medium\",\"v\":\"49–83 kg\",\"s\":\"ILD 28 · 75 kg/m³\"},{\"t\":\"Firm\",\"v\":\"84–114 kg\",\"s\":\"ILD 36 · 85 kg/m³\",\"on\":1}]},\"figAlt\":\"Medium for 49 to 83 kg, ILD 28; Firm for 84 to 114 kg, ILD 36\",\"row\":[{\"text\":\"Compare the Two Sides\",\"to\":{\"k\":\"study\",\"i\":1}},{\"text\":\"Outside These Ranges?\",\"to\":{\"k\":\"q\",\"t\":4,\"q\":2,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Each person alone\",\"b\":\"Do not add your weights together or look for an average. Read the guide once for each of you.\"},{\"h\":\"What the figures mean\",\"b\":\"Density is how much latex there is in a cubic metre. ILD measures how strongly it resists when pressed. Firm has more of both.\"}]},{\"title\":\"Which side goes where?\",\"label\":\"Which side goes where\",\"lead\":\"**You decide.** The two sides are separate, so either can lie on the left or on the right of your bed.\",\"fig\":{\"src\":\"__BASE__partners-topper-96135d0dbe7ba0f2e007.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 60%\"},\"figAlt\":\"The shared latex layer rolled back to show the two sides of the Partners topper\",\"row\":[{\"text\":\"How the Sides Work\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":0,\"tab\":\"qa\"}},{\"text\":\"Inside the Topper\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Changing places\",\"b\":\"If you swap sides of the bed, unzip the cover, lift the shared layer, change the two sides over and close it again. It is easier with two people.\"}]},{\"title\":\"What if we are outside these ranges?\",\"label\":\"Outside these ranges\",\"lead\":\"Write to us with **both weights**, your heights and how you usually sleep. We can discuss **other combinations**.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"Both weights\"},{\"t\":\"Both heights\"},{\"t\":\"Your sleeping positions\"},{\"t\":\"Your present mattress\"}],\"num\":1},\"figAlt\":\"What to tell us: both weights, both heights, your sleeping positions and your present mattress\",\"row\":[{\"text\":\"Contact Us\",\"to\":{\"k\":\"contact\"}},{\"text\":\"Is It for Us?\",\"to\":{\"k\":\"fit\"}}],\"dd\":[{\"h\":\"Extra Firm\",\"b\":\"For a body weight of 115 kg and over we use Extra Firm latex, 91 kg/m³ and ILD 43, with no coconut layer. It is not in the shop's list for this topper, so please ask us first.\"}]}],\"bandAs\":4},{\"page\":0,\"title\":\"Height & Construction\",\"qs\":[{\"title\":\"What heights are available?\",\"label\":\"Available heights\",\"lead\":\"Choose **10, 12, 14 or 16 cm**. The quilted cover is **included**: it is **2 cm** of every height.\",\"fig\":{\"src\":\"__BASE__partners-topper-446e5d7e455c7400a7ad.webp\",\"w\":524,\"h\":232,\"labels\":[{\"text\":\"**10 cm**\",\"x\":65.5,\"y\":192,\"size\":17,\"c\":1},{\"text\":\"2 + 6 cm latex\",\"x\":65.5,\"y\":212,\"size\":12.5,\"c\":1},{\"text\":\"**12 cm**\",\"x\":196.5,\"y\":192,\"size\":17,\"c\":1},{\"text\":\"2 + 8 cm latex\",\"x\":196.5,\"y\":212,\"size\":12.5,\"c\":1},{\"text\":\"**14 cm**\",\"x\":327.5,\"y\":192,\"size\":17,\"c\":1},{\"text\":\"2 + 10 cm latex\",\"x\":327.5,\"y\":212,\"size\":12.5,\"c\":1},{\"text\":\"**16 cm**\",\"x\":458.5,\"y\":192,\"size\":17,\"c\":1},{\"text\":\"2 + 12 cm latex\",\"x\":458.5,\"y\":212,\"size\":12.5,\"c\":1}],\"links\":[],\"wide\":false},\"figAlt\":\"Drawing to scale of the four heights: 10, 12, 14 and 16 cm\",\"row\":[{\"text\":\"Compare Heights\",\"to\":{\"k\":\"study\",\"i\":2}},{\"text\":\"Choose Height\",\"to\":{\"k\":\"step\",\"role\":\"depth\"}}],\"dd\":[{\"h\":\"Think of the whole bed\",\"b\":\"Add the topper to the height of your mattress and base to see how high you will sit, and check it against your headboard and bedside tables.\"}]},{\"title\":\"What is inside each height?\",\"label\":\"Inside each height\",\"lead\":\"The shared layer is always **2 cm**. The Medium and Firm sides grow from **6 to 12 cm**.\",\"fig\":{\"live\":\"table\",\"w\":524,\"h\":232,\"head\":[\"Finished height\",\"10 cm\",\"12 cm\",\"14 cm\",\"16 cm\"],\"rows\":[[\"Shared layer\",\"2 cm\",\"2 cm\",\"2 cm\",\"2 cm\"],[\"Medium and Firm sides\",\"6 cm\",\"8 cm\",\"10 cm\",\"12 cm\"],[\"Quilted cover\",\"2 cm\",\"2 cm\",\"2 cm\",\"2 cm\"]],\"foot\":\"The cover is 1 cm above the latex and 1 cm below it.\"},\"figAlt\":\"Inside each height: a 2 cm shared layer, sides of 6, 8, 10 or 12 cm and 2 cm of cover\",\"row\":[{\"text\":\"Compare Heights\",\"to\":{\"k\":\"study\",\"i\":2}},{\"text\":\"Inside the Topper\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"The part that is yours\",\"b\":\"More height means more latex in the Medium and Firm sides, so each person's own firmness has more to work with.\"}]},{\"title\":\"What height do I need?\",\"label\":\"What height you need\",\"lead\":\"The **harder or more uneven** your mattress, the **more latex** you want above it. You choose the height once for both sides.\",\"fig\":{\"src\":\"__BASE__partners-topper-fbfedd2e873df9e621ca.webp\",\"w\":524,\"h\":232,\"labels\":[{\"text\":\"**10 cm**\",\"x\":125,\"y\":194,\"size\":18,\"c\":1},{\"text\":\"**16 cm**\",\"x\":370,\"y\":194,\"size\":18,\"c\":1}],\"links\":[],\"wide\":false},\"figAlt\":\"Drawing to scale of the 10 cm and the 16 cm topper side by side\",\"row\":[{\"text\":\"Compare Heights\",\"to\":{\"k\":\"study\",\"i\":2}},{\"text\":\"Choose Height\",\"to\":{\"k\":\"step\",\"role\":\"depth\"}}],\"dd\":[{\"h\":\"Small change or large\",\"b\":\"10 cm is a clear change to a mattress you already like. 16 cm gives your shoulder and hip the most room and hides more of what lies beneath.\"},{\"h\":\"It remains a topper\",\"b\":\"Even the highest one is made to lie on a mattress. It changes the surface; the mattress still carries the bed.\"}]}],\"bandAs\":5},{\"title\":\"7-Zone System\",\"page\":1,\"qs\":[{\"title\":\"How are zones created?\",\"label\":\"How zones are created\",\"lead\":\"The **size and spacing of the openings** change how the latex responds along your body.\",\"fig\":{\"src\":\"__BASE__topper-f5155732a934e0431f1a.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 50%\"},\"figAlt\":\"The openings of the latex seen from above, changing from zone to zone\",\"row\":[{\"text\":\"Explore the Seven Zones\",\"to\":{\"k\":\"study\",\"i\":3}},{\"text\":\"Which Seven Zones?\",\"to\":{\"k\":\"q\",\"t\":6,\"q\":1,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"One piece of latex\",\"b\":\"The zones are moulded into one continuous sheet. Where there are more openings, less latex carries you and the surface yields more. Where there are fewer, it resists more.\"}]},{\"title\":\"Which seven zones?\",\"label\":\"Which seven zones\",\"lead\":\"**Head and neck**, **shoulders**, **back**, **pelvis and lower back**, **knees**, **legs**, then **ankles and feet**.\",\"fig\":{\"src\":\"__BASE__partners-topper-42e859afb23bd7fc9ef7.webp\",\"w\":524,\"h\":232,\"labels\":[{\"text\":\"**Head**\",\"x\":42,\"y\":205,\"size\":13,\"c\":1},{\"text\":\"**Shoulders**\",\"x\":114.7,\"y\":205,\"size\":13,\"c\":1,\"light\":1},{\"text\":\"**Back**\",\"x\":187.4,\"y\":205,\"size\":13,\"c\":1},{\"text\":\"**Pelvis**\",\"x\":260.1,\"y\":205,\"size\":13,\"c\":1,\"light\":1},{\"text\":\"**Knees**\",\"x\":332.8,\"y\":205,\"size\":13,\"c\":1},{\"text\":\"**Legs**\",\"x\":405.5,\"y\":205,\"size\":13,\"c\":1},{\"text\":\"**Ankles**\",\"x\":478.20000000000005,\"y\":205,\"size\":13,\"c\":1}],\"links\":[],\"wide\":false},\"figAlt\":\"The seven zones along the body: head and neck, shoulders, back, pelvis and lower back, knees, legs, ankles and feet\",\"row\":[{\"text\":\"Explore the Seven Zones\",\"to\":{\"k\":\"study\",\"i\":3}},{\"text\":\"How Zones Are Created\",\"to\":{\"k\":\"q\",\"t\":6,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Which way round\",\"b\":\"The pattern follows the body from head to foot, so the topper needs to lie lengthways on your bed. The zones run across the full width, on both sides.\"}]},{\"title\":\"What do the zones do for me?\",\"label\":\"What the zones do\",\"lead\":\"**More give around your shoulders** and **steadier support beneath your pelvis** help distribute your weight.\",\"fig\":{\"clip\":\"zones\",\"w\":524,\"h\":232},\"figAlt\":\"Short film, no sound: seven zones appear beneath a sleeper on their side, with an arrow for how firmly each one answers\",\"row\":[{\"text\":\"Explore the Seven Zones\",\"to\":{\"k\":\"study\",\"i\":3}},{\"text\":\"Your Sleeping Position\",\"to\":{\"k\":\"q\",\"t\":3,\"q\":2,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Two needs at the same time\",\"b\":\"On your side the shoulder wants to sink a little, while the pelvis wants to be held. Zones let the latex give more in one place and resist more in the other.\"},{\"h\":\"What we do not promise\",\"b\":\"A topper can support the position you sleep in. It does not treat a medical condition. If you have one, ask your doctor what suits you.\"}]}],\"bandAs\":6},{\"title\":\"Breathability\",\"page\":1,\"qs\":[{\"title\":\"How does air move?\",\"label\":\"How air moves\",\"lead\":\"Air travels through the **open cells** in the latex and the **channels** through it.\",\"fig\":{\"clip\":\"air\",\"w\":524,\"h\":232},\"figAlt\":\"Short film, no sound: a fine cloth lifts above perforated latex as air passes through\",\"row\":[{\"text\":\"Inside the Topper\",\"to\":{\"k\":\"study\",\"i\":0}},{\"text\":\"What Affects Temperature?\",\"to\":{\"k\":\"q\",\"t\":7,\"q\":2,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Two kinds of path\",\"b\":\"The foam is made of small connected cells, so air can pass from one to the next. The moulded channels add wider vertical paths, and your movement during the night pushes air through both.\"}]},{\"title\":\"What is the sleep microclimate?\",\"label\":\"The sleep microclimate\",\"lead\":\"It is the **warmth and moisture** around you as you sleep. Airflow helps **moisture disperse**.\",\"fig\":{\"src\":\"__BASE__topper-cfb82d5f453e418a16eb.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"30% 40%\"},\"figAlt\":\"Openings in a sheet of natural latex, folded over\",\"row\":[{\"text\":\"How Air Moves\",\"to\":{\"k\":\"q\",\"t\":7,\"q\":0,\"tab\":\"qa\"}},{\"text\":\"Which Covers?\",\"to\":{\"k\":\"q\",\"t\":9,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"The space between you and your bed\",\"b\":\"Everyone gives off warmth and moisture at night. They collect in the thin space around the body. When air can move, moisture has somewhere to go and the bed feels fresher in the morning.\"}]},{\"title\":\"What affects temperature?\",\"label\":\"What affects temperature\",\"lead\":\"Your **cover, bedding and room temperature** all affect how warm you feel.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"Cover\",\"s\":\"Cotton feels airy; wool is warmer\"},{\"t\":\"Bedding\",\"s\":\"The weight of your duvet, the fabric of your sheets\"},{\"t\":\"Room\",\"s\":\"Temperature and fresh air\"}]},\"figAlt\":\"What affects how warm you feel: the cover, the bedding and the room\",\"row\":[{\"text\":\"Compare the Covers\",\"to\":{\"k\":\"q\",\"t\":9,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"Choose Cover\",\"to\":{\"k\":\"step\",\"role\":\"cover\"}}],\"dd\":[{\"h\":\"Two examples\",\"b\":\"A heavy duvet keeps you warm on the airiest bed. A bedroom that is a few degrees warmer in summer changes the whole night. The latex helps air to move; it does not set a temperature.\"}]}],\"bandAs\":7},{\"title\":\"Latex Benefits\",\"page\":1,\"qs\":[{\"title\":\"What is the Latex Triad?\",\"label\":\"The Latex Triad\",\"lead\":\"**Density** describes how much material there is. **Elasticity** lets it flex. **Rapid recovery** lets it follow you as you turn.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"Density\",\"s\":\"Material in a given volume\"},{\"t\":\"Elasticity\",\"s\":\"It flexes under you\"},{\"t\":\"Rapid recovery\",\"s\":\"It follows as you turn\"}],\"num\":1},\"figAlt\":\"The Latex Triad: density, elasticity and rapid recovery\",\"row\":[{\"text\":\"How Latex Responds\",\"to\":{\"k\":\"q\",\"t\":3,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"What Is It Made Of?\",\"to\":{\"k\":\"q\",\"t\":2,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Density is not firmness\",\"b\":\"Density is measured in kilograms per cubic metre. Firmness is how much the surface resists you. They are related, and they are still two different things.\"}]},{\"title\":\"How does it compare with memory foam?\",\"label\":\"Compared with memory foam\",\"lead\":\"Latex **springs back quickly** after pressure lifts. Memory foam usually recovers **more slowly**.\",\"fig\":{\"live\":\"table\",\"w\":524,\"h\":232,\"head\":[\"\",\"Natural latex\",\"Memory foam\"],\"rows\":[[\"When pressure lifts\",\"Springs back quickly\",\"Usually recovers slowly\"],[\"As you turn\",\"Follows you at once\",\"Takes time to reshape\"],[\"Surface feel\",\"On the surface\",\"In the surface\"]],\"foot\":\"A general comparison. Individual products differ.\"},\"figAlt\":\"Natural latex springs back quickly; memory foam usually recovers more slowly\",\"row\":[{\"text\":\"How Latex Responds\",\"to\":{\"k\":\"q\",\"t\":3,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"What Makes It Different?\",\"to\":{\"k\":\"q\",\"t\":2,\"q\":2,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Two ways of being held\",\"b\":\"Latex rises with your hand. A slow foam keeps the print of your palm for a while. Neither is wrong: choose the one you like to lie on.\"}]},{\"title\":\"Why natural latex?\",\"label\":\"Why natural latex\",\"lead\":\"Everything we do serves one thing: a **100% natural latex topper**. **Rubber-tree latex** combines flexibility with resilience.\",\"fig\":{\"src\":\"__BASE__ambient-3740f51fe180bda4006a.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 62%\"},\"figAlt\":\"Natural latex, a white milky sap, running from a tapped rubber tree into a collecting bowl\",\"row\":[{\"text\":\"Where Latex Comes From\",\"to\":{\"k\":\"q\",\"t\":2,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"How Long It Should Last\",\"to\":{\"k\":\"q\",\"t\":10,\"q\":1,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"A material that keeps its shape\",\"b\":\"Latex is elastic by nature: it stretches, compresses and returns. A night brings many small movements, and the topper answers each of them and comes back to level.\"},{\"h\":\"If you have a latex allergy\",\"b\":\"This topper contains natural rubber latex. If you are allergic to latex, ask your doctor before you choose it.\"}]}],\"bandAs\":8},{\"title\":\"Cover System\",\"page\":1,\"qs\":[{\"title\":\"Which covers can I choose?\",\"label\":\"Which covers\",\"lead\":\"Choose **Natural Cotton**, **Cotton & Wool**, **Aloe Vera with Cotton & Viscose**, or **Cashmere with Silver Ions**.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"Natural Cotton\",\"img\":\"__BASE__ambient-40cb4dd10c72436ae0e9.webp\"},{\"t\":\"Cotton & Wool\",\"img\":\"__BASE__ambient-82dcaa489e7b196c538f.webp\"},{\"t\":\"Aloe Vera Blend\",\"img\":\"__BASE__ambient-9034a5720f90b7adcf4d.webp\"},{\"t\":\"Cashmere & Silver Ions\",\"img\":\"__BASE__ambient-23d20ce211b81dc582e9.webp\"}]},\"figAlt\":\"The four cover fabrics: natural cotton, cotton and wool, aloe vera with cotton and viscose, cashmere with silver ions\",\"row\":[{\"text\":\"Choose Cover\",\"to\":{\"k\":\"step\",\"role\":\"cover\"}},{\"text\":\"Their Characteristics\",\"to\":{\"k\":\"q\",\"t\":9,\"q\":1,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"One construction, four fabrics\",\"b\":\"Every cover is quilted with cotton wadding, zips off and can be washed. What you choose is the fabric that touches your sheet and the way it feels.\"}]},{\"title\":\"What are their characteristics?\",\"label\":\"Their characteristics\",\"lead\":\"**Cotton** feels airy. **Wool** offers a warmer reverse side. The **Aloe Vera** blend stretches gently. **Cashmere** adds a softer touch.\",\"fig\":{\"live\":\"table\",\"w\":524,\"h\":232,\"head\":[\"\",\"Touch\",\"Good to know\"],\"rows\":[[\"Natural Cotton\",\"Airy, neutral\",\"All year round\"],[\"Cotton & Wool\",\"Airy or warm\",\"Two seasonal sides\"],[\"Aloe Vera Blend\",\"Soft, elastic\",\"With cotton and viscose\"],[\"Cashmere\",\"The softest touch\",\"With silver ions\"]]},\"figAlt\":\"The touch of the four cover fabrics compared\",\"row\":[{\"text\":\"Choose Cover\",\"to\":{\"k\":\"step\",\"role\":\"cover\"}},{\"text\":\"How It Is Washed\",\"to\":{\"k\":\"q\",\"t\":9,\"q\":2,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Two seasons in one cover\",\"b\":\"Cotton & Wool has cotton on one side and wool on the other: the cotton side for summer, the wool side for winter. When you change it, turn only the cover and keep the latex the same way up.\"}]},{\"title\":\"How is the cover built and washed?\",\"label\":\"Construction and washing\",\"lead\":\"The padded cover is **1 cm above and 1 cm below**, counted in the height. Unzip it, wash gently at **up to 40°C** and let it **dry completely**.\",\"fig\":{\"src\":\"__BASE__ambient-dac338490f106661bd9b.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 55%\"},\"figAlt\":\"The zip of the quilted cover at the corner\",\"row\":[{\"text\":\"Choose Cover\",\"to\":{\"k\":\"step\",\"role\":\"cover\"}},{\"text\":\"Inside the Topper\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Taking it off\",\"b\":\"Open the zip all the way round and lift the top half away first. Leave the latex lying flat, out of direct sunlight, while the cover is in the wash.\"},{\"h\":\"Putting it back\",\"b\":\"Follow the care label. When the cover is dry through, lay the two sides first, the shared layer over them, then close the zip slowly.\"}]}],\"bandAs\":9},{\"title\":\"Quality & Durability\",\"page\":1,\"qs\":[{\"title\":\"Which checks matter?\",\"label\":\"Which checks matter\",\"lead\":\"Some tests cover **the latex**, some **the fabric**, and some **the way a factory works**. Open **Certificates** in the menu to see ours.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"The latex\",\"s\":\"Tests of the core material\"},{\"t\":\"The textile\",\"s\":\"Tests of the cover fabric\"},{\"t\":\"The factory\",\"s\":\"How production is controlled\"}]},\"figAlt\":\"Three kinds of check: the latex, the textile and the factory\",\"row\":[{\"text\":\"How Long It Should Last\",\"to\":{\"k\":\"q\",\"t\":10,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"Contact Us\",\"to\":{\"k\":\"contact\"}}],\"dd\":[{\"h\":\"Read the name on the document\",\"b\":\"A certificate belongs to what was tested. If you would like the current document for the latex or for the cover you have in mind, write to us.\"}]},{\"title\":\"How long should it last?\",\"label\":\"How long it should last\",\"lead\":\"The latex core has a **15-year warranty** under normal use. We expect a working life of around **25 years** on a stable base.\",\"fig\":{\"live\":\"bars\",\"w\":524,\"h\":232,\"head\":\"The latex core, in years\",\"rows\":[{\"n\":\"Warranty\",\"v\":\"15 years\",\"p\":60,\"on\":1},{\"n\":\"Estimate\",\"v\":\"around 25\",\"p\":100}],\"foot\":\"The estimate assumes normal use on a stable mattress.\"},\"figAlt\":\"The latex core: a 15-year warranty and an estimated working life of around 25 years\",\"row\":[{\"text\":\"Care and Maintenance\",\"to\":{\"k\":\"q\",\"t\":10,\"q\":2,\"tab\":\"qa\"}},{\"text\":\"Contact Us\",\"to\":{\"k\":\"contact\"}}],\"dd\":[{\"h\":\"The warranty\",\"b\":\"Fifteen years for the latex. The textile cover is separate from it.\"},{\"h\":\"The estimate\",\"b\":\"It is what we expect with ordinary use, and not a second warranty. How you use and care for the topper makes a difference.\"}]},{\"title\":\"How do I look after it?\",\"label\":\"Care and maintenance\",\"lead\":\"Air it, keep the latex **dry and out of the sun**, and follow the **care label** of the cover.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"Beneath\",\"s\":\"An even, stable mattress\"},{\"t\":\"Cover\",\"s\":\"Gentle wash, up to 40°C\"},{\"t\":\"Latex\",\"s\":\"Keep it dry and out of the sun\"}]},\"figAlt\":\"Care: an even mattress beneath, a gentle wash for the cover, dry latex away from sunlight\",\"row\":[{\"text\":\"How the Cover Is Washed\",\"to\":{\"k\":\"q\",\"t\":9,\"q\":2,\"tab\":\"qa\"}},{\"text\":\"How It Stays in Place\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":2,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Looking after the latex\",\"b\":\"Never wash the latex itself. Direct sunlight ages natural rubber, so keep it covered when you air the bed.\"},{\"h\":\"Who it is made for\",\"b\":\"This is a topper for adults. The material tests we hold describe materials; they are not an approval for infant sleep.\"}]}],\"bandAs\":10},{\"title\":\"Made to Order\",\"page\":1,\"qs\":[{\"title\":\"How is my topper made?\",\"label\":\"How it is made\",\"lead\":\"We make it to the **size, height and cover** you confirm. Contact us for a **custom size**.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"Size\"},{\"t\":\"Height\"},{\"t\":\"Cover\"}],\"num\":1},\"figAlt\":\"Three choices make your topper: size, height and cover\",\"row\":[{\"text\":\"Choose Size\",\"to\":{\"k\":\"step\",\"role\":\"size\"}},{\"text\":\"Contact Us\",\"to\":{\"k\":\"contact\"}}],\"dd\":[{\"h\":\"When it begins\",\"b\":\"Production starts from your confirmed order. Read your choices once more on the review screen: that is the topper we make.\"},{\"h\":\"A size that is not in the list\",\"b\":\"The list begins at Double, because the topper is made for two. For another size, send us the width and length you need.\"}]},{\"title\":\"What is included?\",\"label\":\"What is included\",\"lead\":\"**Two Classic latex pillows** measuring **60 × 40 × 14 cm** each come with your topper.\",\"fig\":{\"src\":\"__BASE__ambient-48cf4e230d212dece3d4.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 45%\"},\"figAlt\":\"Classic latex pillow\",\"row\":[{\"text\":\"Choose Size\",\"to\":{\"k\":\"step\",\"role\":\"size\"}},{\"text\":\"Which Covers?\",\"to\":{\"k\":\"q\",\"t\":9,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"With every Partners topper\",\"b\":\"The topper in the cover you choose and two Classic latex pillows. The pillows are included in the price.\"}]},{\"title\":\"What about delivery and returns?\",\"label\":\"Delivery and first days\",\"lead\":\"We confirm the **delivery date** for your order after you place it. Returns follow our **current policy**.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"Unfold\",\"s\":\"Lay it flat on your mattress\"},{\"t\":\"Air\",\"s\":\"Give it time to breathe\"},{\"t\":\"Sleep\",\"s\":\"Judge it after several nights\"}],\"num\":1},\"figAlt\":\"The first days: unfold the topper, let it air, judge it after several nights\",\"row\":[{\"text\":\"How It Stays in Place\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":2,\"tab\":\"qa\"}},{\"text\":\"Contact Us\",\"to\":{\"k\":\"contact\"}}],\"dd\":[{\"h\":\"The first days\",\"b\":\"Lay the topper flat and let it air before you make the bed. New latex can have a light scent that fades.\"},{\"h\":\"Give it a few nights\",\"b\":\"Your body is used to your present bed. Sleep on the topper for several nights before you decide.\"}]}],\"bandAs\":11}],\"band\":[0,1,2,3,4,5,6,7,8,9,10,11],\"index\":[[[0,1,2],[3,4,5]],[[6,7,8],[9,10,11]]],\"gallery\":[{\"img\":\"__BASE__partners-topper-00eba1d89d84cc6640e6.webp\",\"thumb\":\"__BASE__partners-topper-00eba1d89d84cc6640e6.webp\",\"title\":\"Partners Topper\",\"caption\":\"Partners Topper\",\"alt\":\"Partners Topper in layers for two sleepers: a Medium side and a Firm side under one shared layer\",\"about\":{\"k\":\"q\",\"t\":0,\"q\":0,\"tab\":\"qa\"}},{\"img\":\"__BASE__partners-topper-dd6b7565e347dfc12b73.webp\",\"thumb\":\"__BASE__partners-topper-dd6b7565e347dfc12b73.webp\",\"title\":\"Without the cover\",\"caption\":\"Without the cover\",\"alt\":\"The Partners topper without its cover: two latex sides under one shared layer\",\"about\":{\"k\":\"q\",\"t\":0,\"q\":0,\"tab\":\"qa\"}},{\"img\":\"__BASE__partners-topper-96135d0dbe7ba0f2e007.webp\",\"thumb\":\"__BASE__partners-topper-96135d0dbe7ba0f2e007.webp\",\"title\":\"The shared layer\",\"caption\":\"The shared layer\",\"alt\":\"The shared latex layer rolled back to show the two sides\",\"about\":{\"k\":\"q\",\"t\":1,\"q\":0,\"tab\":\"qa\"}},{\"img\":\"__BASE__partners-topper-914d509a047cbaeca063.webp\",\"thumb\":\"__BASE__partners-topper-914d509a047cbaeca063.webp\",\"title\":\"From the front\",\"caption\":\"From the front\",\"alt\":\"The two latex sides from the front, under one shared layer\",\"about\":{\"k\":\"q\",\"t\":0,\"q\":1,\"tab\":\"qa\"}},{\"img\":\"__BASE__topper-52ae67f4fafc3c8f47c8.webp\",\"thumb\":\"__BASE__topper-52ae67f4fafc3c8f47c8.webp\",\"title\":\"On the bed\",\"caption\":\"On the bed\",\"alt\":\"A quilted topper lying on an upholstered bed\",\"about\":{\"k\":\"q\",\"t\":1,\"q\":1,\"tab\":\"qa\"}},{\"img\":\"__BASE__topper-9a7206b4ece587f71f58.webp\",\"thumb\":\"__BASE__topper-9a7206b4ece587f71f58.webp\",\"title\":\"It bends\",\"caption\":\"It bends\",\"alt\":\"Perforated natural latex bent over, showing its cut edge\",\"about\":{\"k\":\"q\",\"t\":3,\"q\":1,\"tab\":\"qa\"}},{\"img\":\"__BASE__topper-cfb82d5f453e418a16eb.webp\",\"thumb\":\"__BASE__topper-cfb82d5f453e418a16eb.webp\",\"title\":\"Flexible sheets\",\"caption\":\"Flexible sheets\",\"alt\":\"Sheets of perforated natural latex folded over the edge of a bed\",\"about\":{\"k\":\"q\",\"t\":2,\"q\":0,\"tab\":\"qa\"}},{\"img\":\"__BASE__topper-f5155732a934e0431f1a.webp\",\"thumb\":\"__BASE__topper-f5155732a934e0431f1a.webp\",\"title\":\"Seven zones from above\",\"caption\":\"Seven zones from above\",\"alt\":\"The openings of the seven zones seen from above\",\"about\":{\"k\":\"q\",\"t\":6,\"q\":0,\"tab\":\"qa\"}},{\"img\":\"__BASE__ambient-1ece01c653adc9e291e0.webp\",\"thumb\":\"__BASE__ambient-1ece01c653adc9e291e0.webp\",\"title\":\"Body contact\",\"caption\":\"Body contact\",\"alt\":\"A sleeper seen from behind on natural latex\",\"about\":{\"k\":\"q\",\"t\":3,\"q\":1,\"tab\":\"qa\"}},{\"img\":\"__BASE__ambient-9b81ba62f54aeba034f0.webp\",\"thumb\":\"__BASE__ambient-9b81ba62f54aeba034f0.webp\",\"title\":\"Side sleeping\",\"caption\":\"Side sleeping\",\"alt\":\"A sleeper on their side on natural latex\",\"about\":{\"k\":\"q\",\"t\":3,\"q\":0,\"tab\":\"qa\"}},{\"img\":\"__BASE__ambient-3740f51fe180bda4006a.webp\",\"thumb\":\"__BASE__ambient-3740f51fe180bda4006a.webp\",\"title\":\"From the tree\",\"caption\":\"From the tree\",\"alt\":\"Natural latex running from a tapped rubber tree into a collecting bowl\",\"about\":{\"k\":\"q\",\"t\":2,\"q\":1,\"tab\":\"qa\"}}],\"selPhoto\":\"__BASE__partners-topper-dd6b7565e347dfc12b73.webp\",\"frontLabels\":{\"pic\":\"__BASE__partners-topper-00eba1d89d84cc6640e6.webp\",\"words\":[{\"t\":\"MEDIUM\",\"x\":634,\"y\":1126,\"a\":0,\"size\":44,\"len\":190,\"c\":\"#111111\",\"mid\":1},{\"t\":\"FIRM\",\"x\":1348,\"y\":1126,\"a\":0,\"size\":44,\"len\":116,\"c\":\"#111111\",\"mid\":1}]},\"studies\":[{\"title\":\"Inside the Topper\",\"sub\":\"Two sides beneath one shared layer.\",\"fig\":{\"src\":\"__BASE__partners-topper-96135d0dbe7ba0f2e007.webp\",\"w\":842,\"h\":616,\"labels\":[{\"text\":\"01\",\"x\":560,\"y\":80,\"size\":16},{\"text\":\"02\",\"x\":220,\"y\":370,\"size\":16},{\"text\":\"03\",\"x\":500,\"y\":470,\"size\":16}],\"links\":[],\"wide\":false},\"alt\":\"The shared latex layer rolled back to show the two sides of the Partners topper\",\"items\":[{\"num\":\"01\",\"h\":\"The shared layer\",\"b\":\"2 cm of natural latex across the whole width, above both sides.\"},{\"num\":\"02\",\"h\":\"One side Medium\",\"b\":\"For a body weight of 49–83 kg.\"},{\"num\":\"03\",\"h\":\"One side Firm\",\"b\":\"For 84–114 kg. The sides are not glued, so either can lie on the left or on the right.\"}],\"cta\":{\"text\":\"How Do the Sides Work?\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":0,\"tab\":\"qa\"}},\"kicker\":\"A CLOSER LOOK   /   01\"},{\"title\":\"Compare the Two Sides\",\"sub\":\"The same latex, two firmness levels.\",\"fig\":{\"src\":\"__BASE__partners-topper-b61f2951e8f08c837723.webp\",\"w\":842,\"h\":616,\"labels\":[{\"text\":\"**Medium**\",\"x\":575,\"y\":135,\"size\":30},{\"text\":\"49–83 kg\",\"x\":575,\"y\":175,\"size\":24},{\"text\":\"ILD 28 · 75 kg/m³\",\"x\":575,\"y\":210,\"size\":18},{\"text\":\"**Firm**\",\"x\":575,\"y\":420,\"size\":30},{\"text\":\"84–114 kg\",\"x\":575,\"y\":460,\"size\":24},{\"text\":\"ILD 36 · 85 kg/m³\",\"x\":575,\"y\":495,\"size\":18}],\"links\":[],\"wide\":false},\"alt\":\"Two sleepers on their own sides, under one shared layer: Medium for 49 to 83 kg, Firm for 84 to 114 kg\",\"items\":[{\"num\":\"01\",\"h\":\"Medium\",\"b\":\"For 49–83 kg. It gives a little sooner.\"},{\"num\":\"02\",\"h\":\"Firm\",\"b\":\"For 84–114 kg. It resists more.\"},{\"num\":\"03\",\"h\":\"Similar depth\",\"b\":\"Each side is matched to its sleeper, so you both rest at a similar level.\"}],\"cta\":{\"text\":\"Which Side Goes Where?\",\"to\":{\"k\":\"q\",\"t\":4,\"q\":1,\"tab\":\"qa\"}},\"kicker\":\"A CLOSER LOOK   /   02\"},{\"title\":\"Compare Heights\",\"sub\":\"Choose how much latex you want above your mattress.\",\"fig\":{\"src\":\"__BASE__partners-topper-94df935a03146faa76bd.webp\",\"w\":842,\"h\":616,\"labels\":[{\"text\":\"**10 cm**\",\"x\":105.25,\"y\":496,\"size\":28,\"c\":1},{\"text\":\"2 + 6 cm of latex\",\"x\":105.25,\"y\":534,\"size\":15.5,\"c\":1},{\"text\":\"**12 cm**\",\"x\":315.75,\"y\":496,\"size\":28,\"c\":1},{\"text\":\"2 + 8 cm of latex\",\"x\":315.75,\"y\":534,\"size\":15.5,\"c\":1},{\"text\":\"**14 cm**\",\"x\":526.25,\"y\":496,\"size\":28,\"c\":1},{\"text\":\"2 + 10 cm of latex\",\"x\":526.25,\"y\":534,\"size\":15.5,\"c\":1},{\"text\":\"**16 cm**\",\"x\":736.75,\"y\":496,\"size\":28,\"c\":1},{\"text\":\"2 + 12 cm of latex\",\"x\":736.75,\"y\":534,\"size\":15.5,\"c\":1}],\"links\":[],\"wide\":false},\"alt\":\"Drawing to scale of the four heights: 10, 12, 14 and 16 cm\",\"items\":[{\"num\":\"01\",\"h\":\"The cover\",\"b\":\"It is included in every height: 2 cm in all, 1 cm above the latex and 1 cm below it.\"},{\"num\":\"02\",\"h\":\"More height\",\"b\":\"More latex gives your shoulder and hip more room and hides more of the mattress beneath.\"},{\"num\":\"03\",\"h\":\"The sides grow\",\"b\":\"The shared layer is always 2 cm. The Medium and Firm sides are 6, 8, 10 or 12 cm.\"}],\"cta\":{\"text\":\"Choose Height\",\"to\":{\"k\":\"step\",\"role\":\"depth\"}},\"kicker\":\"A CLOSER LOOK   /   03\"},{\"title\":\"The Seven Zones\",\"sub\":\"See how the latex adapts along your body.\",\"fig\":{\"src\":\"__BASE__partners-topper-95edeb8675b1bb523f51.webp\",\"w\":842,\"h\":616,\"labels\":[{\"text\":\"**1**\",\"x\":67.6,\"y\":522,\"size\":22,\"c\":1},{\"text\":\"**Head & neck**\",\"x\":67.6,\"y\":557,\"size\":14.5,\"c\":1},{\"text\":\"**2**\",\"x\":184.5,\"y\":522,\"size\":22,\"c\":1,\"light\":1},{\"text\":\"**Shoulders**\",\"x\":184.5,\"y\":557,\"size\":14.5,\"c\":1,\"light\":1},{\"text\":\"**3**\",\"x\":301.4,\"y\":522,\"size\":22,\"c\":1},{\"text\":\"**Back**\",\"x\":301.4,\"y\":557,\"size\":14.5,\"c\":1},{\"text\":\"**4**\",\"x\":418.30000000000007,\"y\":522,\"size\":22,\"c\":1,\"light\":1},{\"text\":\"**Pelvis**\",\"x\":418.30000000000007,\"y\":557,\"size\":14.5,\"c\":1,\"light\":1},{\"text\":\"**5**\",\"x\":535.2,\"y\":522,\"size\":22,\"c\":1},{\"text\":\"**Knees**\",\"x\":535.2,\"y\":557,\"size\":14.5,\"c\":1},{\"text\":\"**6**\",\"x\":652.1,\"y\":522,\"size\":22,\"c\":1},{\"text\":\"**Legs**\",\"x\":652.1,\"y\":557,\"size\":14.5,\"c\":1},{\"text\":\"**7**\",\"x\":769.0000000000001,\"y\":522,\"size\":22,\"c\":1},{\"text\":\"**Ankles**\",\"x\":769.0000000000001,\"y\":557,\"size\":14.5,\"c\":1}],\"links\":[],\"wide\":false},\"alt\":\"The seven zones along the body: head and neck, shoulders, back, pelvis and lower back, knees, legs, ankles and feet\",\"items\":[{\"num\":\"01\",\"h\":\"Head and neck\",\"b\":\"They rest on a steady surface.\"},{\"num\":\"02\",\"h\":\"Shoulders\",\"b\":\"This section yields more, so your shoulder can settle.\"},{\"num\":\"03\",\"h\":\"Back and pelvis\",\"b\":\"Your upper back and pelvis have firmer support. The other zones follow your knees, legs and feet.\"}],\"cta\":{\"text\":\"How Are Zones Created?\",\"to\":{\"k\":\"q\",\"t\":6,\"q\":0,\"tab\":\"qa\"}},\"kicker\":\"A CLOSER LOOK   /   04\"},{\"title\":\"Is It for Us?\",\"sub\":\"Find the topper that suits you best.\",\"fig\":{\"src\":\"__BASE__topper-52ae67f4fafc3c8f47c8.webp\",\"w\":842,\"h\":616,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"40% 50%\"},\"alt\":\"A quilted natural latex topper lying on an upholstered bed\",\"items\":[{\"num\":\"01\",\"h\":\"Bio Support\",\"b\":\"One layer, one firmness, chosen by your weight.\"},{\"num\":\"02\",\"h\":\"Bio Support Dual\",\"b\":\"Two layers: softer above, firmer below.\"},{\"num\":\"03\",\"h\":\"Partners Topper\",\"b\":\"Two sides, for two people who need different support.\"}],\"cta\":{\"text\":\"Find Out More\",\"to\":{\"k\":\"fit\"}},\"kicker\":\"A CLOSER LOOK   /   05\"}],\"fit\":{\"kicker\":\"WHO IT IS FOR\",\"title\":\"Is It for Us?\",\"img\":{\"src\":\"__BASE__ambient-9b81ba62f54aeba034f0.webp\",\"w\":500,\"h\":374,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"30% 50%\"},\"alt\":\"A sleeper on their side on natural latex\",\"items\":[{\"h\":\"One of you is lighter, one heavier\",\"b\":\"Choose Partners when you weigh **49–83 kg** and **84–114 kg**.\"},{\"h\":\"You are both in the same range\",\"b\":\"One firmness suits you both.\",\"more\":[{\"text\":\"Open Bio Support\",\"to\":{\"k\":\"external\",\"url\":\"https://divinedunlop.com/products/bio-support-100-organic-latex-topper-dunlop-technology\"}}]},{\"h\":\"You both want a softer touch\",\"b\":\"Two layers: softer above, firmer below.\",\"more\":[{\"text\":\"Open Bio Support Dual\",\"to\":{\"k\":\"external\",\"url\":\"https://divinedunlop.com/products/bio-support-plus-100-organic-latex-topper\"}}]},{\"h\":\"You are not sure\",\"b\":\"Tell us your heights, weights and usual sleeping positions. We will help you choose.\"}],\"how\":{\"text\":\"Compare Heights\",\"to\":{\"k\":\"study\",\"i\":2}},\"choose\":{\"text\":\"Choose Size\",\"to\":{\"k\":\"step\",\"role\":\"size\"}}},\"stepPages\":{\"size\":{\"links\":[]},\"depth\":{\"head\":\"One height for both sides\",\"text\":\"The quilted cover is included: it is 2 cm of every height. More latex gives your shoulder and hip more room and hides more of the mattress beneath.\",\"compare\":{\"text\":\"Compare Heights\",\"to\":{\"k\":\"study\",\"i\":2}},\"links\":[]},\"cover\":{\"links\":[{\"text\":\"Compare the Covers\",\"to\":{\"k\":\"q\",\"t\":9,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"Washing\",\"to\":{\"k\":\"q\",\"t\":9,\"q\":2,\"tab\":\"qa\"}}]}},\"fabrics\":[\"Natural Cotton\",\"Cotton & Wool\",\"Aloe Vera Blend\",\"Cashmere & Silver Ions\"],\"clips\":{\"origin\":{\"id\":\"v0\",\"cap\":\"Natural origin\",\"alt\":\"Short film, no sound: latex collected from the rubber tree and made into Dunlop latex foam\",\"poster\":\"__BASE__ambient-9f2d140fb1108e50a0dd.jpg\",\"file\":\"https://media.divinedunlop.com/videos/natural-latex-milk-to-foam-origin.mp4\"},\"air\":{\"id\":\"v1\",\"cap\":\"Air through latex\",\"alt\":\"Short film, no sound: a fine cloth lifts above perforated latex as air passes through\",\"poster\":\"__BASE__ambient-e15f5bba2a16679bab11.jpg\",\"file\":\"https://media.divinedunlop.com/videos/natural-latex-airflow-ventilation-channels.mp4\"},\"zones\":{\"id\":\"v2\",\"cap\":\"Seven zones\",\"alt\":\"Short film, no sound: seven zones appear beneath a sleeper on their side, with an arrow for how firmly each one answers\",\"poster\":\"__BASE__ambient-b402dbbaafca13b7375d.jpg\",\"file\":\"https://media.divinedunlop.com/ddtv/ambient-seven-zones-66afa559a28a1b1cb49d.mp4\"},\"durability\":{\"id\":\"v3\",\"cap\":\"Quality control\",\"t0\":5,\"alt\":\"Short film, no sound: a press works a latex core again and again during quality control\",\"poster\":\"__BASE__ambient-fb8b0667ddbc896def30.jpg\",\"file\":\"https://media.divinedunlop.com/videos/natural-latex-durability-pressure-test.mp4\"}},\"film\":{\"poster\":\"__BASE__partners-topper-f071e7358678ad305049.webp\"},\"coverTex\":[\"__BASE__ambient-40cb4dd10c72436ae0e9.webp\",\"__BASE__ambient-82dcaa489e7b196c538f.webp\",\"__BASE__ambient-9034a5720f90b7adcf4d.webp\",\"__BASE__ambient-23d20ce211b81dc582e9.webp\"]}".split('__BASE__').join(window.__DDTVX_CONFIG.base));
    var D18 = { covers: (C.coverTex || []).map(function (s) { return { img: s }; }) };
    var FIN = null;   /* Revision 19.1: the Dual Plush finish drawings of Revision 18 (Two covers / One cover), as published there */   /* the Revision 18 product data, used only to hand the Classic View's own drawings the objects they know */
    var M = C.model, STEPS = M.steps, ROLES = STEPS.reduce(function (a, s) { a.push(s.role); if (s.also) a.push(s.also); return a; }, []);
    var KEY = 'ddtv-v3:' + M.key, DP = M.key === 'botanic-dual-plush';
    var BW = 1560, BH = 960;

    R.innerHTML = '<style>' + CSS + '.cmk{display:inline-block;background:var(--dark,#0A3D62);color:#fff;border-radius:calc(var(--u)*6);padding:calc(var(--u)*3) calc(var(--u)*10);margin-right:calc(var(--u)*8);font-size:calc(var(--u)*15);line-height:1.2;font-weight:600;letter-spacing:.02em;text-transform:none;flex:none}.ovt .kk:has(.cmk){display:flex;align-items:center;line-height:1.15}p.cmk{font-size:calc(var(--u)*13);padding:calc(var(--u)*2) calc(var(--u)*9);display:block;width:fit-content;margin:calc(var(--u)*-3) 0 calc(var(--u)*3)}.ysh p i{margin:0 calc(var(--u)*4)}</style><div class="v3" id="v3" style="' + Object.keys(M.palette).map(function (k) { return '--' + k + ':' + M.palette[k]; }).join(';') + '">' +
      '<div class="st" id="st" role="application" aria-roledescription="Interactive product guide" aria-label="' + esc(M.name.join(' ')) + ': interactive product guide">' +
      '<header class="hd" id="hd"></header><div class="mn" id="mn"></div><aside class="rt" id="rt" aria-label="Your Selection"></aside>' +
      '<div class="ov" id="ov" hidden></div><div class="toast" id="toast" role="status" aria-live="polite"></div></div></div>';
    var W = R.querySelector('#v3'), ST = R.querySelector('#st');
    frontLabels(R); frontLabels(document);
    function $(s) { return R.querySelector(s); }
    function $$(s) { return [].slice.call(R.querySelectorAll(s)); }
    function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    /* the book's emphasis: **word** is Chillax 600 */
    function rich(s) { return esc(s).replace(/\*\*([\s\S]+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<span class="pbr"></span>'); }   /* Revision 19.2: a line break in the copy is a paragraph break */
    function plain(s) { return String(s || '').replace(/\*\*/g, ''); }
    function pad(n) { return (n < 10 ? '0' : '') + n; }

    /* ---------- the stage: the 1560 x 960 frame of the book, scaled to the width the page gives it ---------- */
    /* Revision 19: a tablet held upright gets its own composition, 1166 units wide (the menu on a second row, Your Selection under the
       screen, A Closer Look stacked), so its text is about a third larger than the 1560 frame scaled down; the phone has its own file */
    var PW = 1166;
    function portrait(w) { return w < 1100 && (window.innerHeight || 0) > (window.innerWidth || 0) * 1.05; }
    function stageHeight(pt) {
      if (!pt) return BH;
      var k = S && S.at ? S.at.k : 'home';
      return k === 'study' ? 1520 : (k === 'all' || k === 'research') ? 1040 : 1346;
    }
    function fit() {
      var w = W.clientWidth || (R.host && R.host.clientWidth) || BW, pt = portrait(w), bw = pt ? PW : BW;
      W.classList.toggle('pt', pt);
      var u = Math.max(0.42, Math.min(1, w / bw));
      W.style.setProperty('--u', u.toFixed(4) + 'px');
      ST.style.width = Math.round(bw * u) + 'px'; ST.style.height = Math.round(stageHeight(pt) * u) + 'px';
      if (pt) {   /* upright: the stage ends under the lowest card of this screen */
        var top = ST.getBoundingClientRect().top, low = 0;
        [].slice.call(R.querySelectorAll('#mn > *, #rt')).forEach(function (e) { if (e.hidden) return; var b = e.getBoundingClientRect(); if (b.height) low = Math.max(low, b.bottom - top); });
        if (low) ST.style.height = Math.round(Math.max(low + 26 * u, (S.at.k === 'research' ? 1040 : 960) * u)) + 'px';
      }
    }
    if (window.ResizeObserver) { try { new ResizeObserver(fit).observe(W); } catch (e) { /* the resize event does it */ } }
    window.addEventListener('resize', fit);

    var IC = {
      ch: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5l5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      hm: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 11.4L12 4.2l8.4 7.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.2 10v9h4.1v-5.2h3.4V19h4.1v-9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      bk: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      ok: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor"/><path d="M5.6 10.4l2.9 2.9 5.9-6.1" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      pl: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4l10 6-10 6z" fill="currentColor"/></svg>',
      x: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
      cam: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6.5A1.5 1.5 0 014.5 5h2l1-1.5h5L13.5 5h2A1.5 1.5 0 0117 6.5v8A1.5 1.5 0 0115.5 16h-11A1.5 1.5 0 013 14.5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="10" cy="10.5" r="2.8" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
      tap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11.5V5.2a1.7 1.7 0 013.4 0v5.3m0-1.3a1.7 1.7 0 013.4 0v1.6m0-.6a1.7 1.7 0 013.2.8v4.2c0 3.6-2.5 6.3-6 6.3h-.6c-2.1 0-3.6-.9-4.8-2.6L4.6 15a1.6 1.6 0 012.5-2l1.9 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.4 4.6l-1.6-1M3.6 7.6H1.8M14.6 4.6l1.6-1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
    };

    /* ---------- the shop's options -> the television's data (D). The host maps both sides with the same keys. ---------- */
    var D = { sizes: [], depths: [], covers: [], finishes: [] };
    function readOptions() {
      if (!H.options) return false;
      D.sizes = H.options('size').map(function (o) {
        var m = /(\d{2,3})\s*[x×]\s*(\d{2,3})/.exec(o.text); if (!m) return null;
        var name = o.text.slice(0, m.index).replace(/[\s:–-]+$/, '').trim();
        return { dims: [+m[1], +m[2]], name: name, text: o.text, mod: o.mod };
      }).filter(Boolean);
      D.depths = H.options('depth').map(function (o) { var m = /(\d{1,2})\s*cm/i.exec(o.text); return m ? { cm: +m[1], text: o.text, mod: o.mod } : null; }).filter(Boolean);
      D.covers = [];
      H.options('cover').forEach(function (o) {
        var t = o.text, k = /cashmere|silver/i.test(t) ? 3 : /aloe/i.test(t) ? 2 : /wool/i.test(t) ? 1 : /cotton/i.test(t) ? 0 : -1;
        if (k >= 0) D.covers[k] = { i: k, name: C.fabrics[k], text: t, mod: o.mod };
      });
      D.finishes = [];
      if (DP) H.options('finish').forEach(function (o) {   /* the host keys it 0 = separate covers, 1 = one shared cover */
        var t = o.text, k = /under\s+one|one\s+cover|shared/i.test(t) ? 1 : /separate/i.test(t) ? 0 : -1;
        if (k >= 0) D.finishes[k] = { i: k, name: M.finishes[k].name, text: t, mod: o.mod };
      });
      D.firmMod = {};   /* the shop's modifier of each firmness, by the host's own key (Revision 18: the Power Mix +£88) */
      H.options('firmness').forEach(function (o) { if (o.key) D.firmMod[o.key] = o.mod; });
      return D.sizes.length > 0;
    }
    readOptions();

    /* ---------- state ---------- */
    var S = { view: 'tv', at: { k: 'home' }, ht: 0, ret: null, from: null, kg: '', cm: '', bagged: '' };
    ROLES.forEach(function (r) { S[r] = null; });
    try {   /* the reading place and the guide's inputs are kept for this visit (the choices themselves live in the shop's own dropdowns) */
      var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (saved && saved.at) { S.at = saved.at; S.ht = saved.ht || 0; S.kg = saved.kg || ''; S.cm = saved.cm || ''; S.ret = saved.ret || null; S.from = saved.from || null; }
    } catch (e) { /* private mode: start at the beginning */ }
    function keep() { try { sessionStorage.setItem(KEY, JSON.stringify({ at: S.at, ht: S.ht, kg: S.kg, cm: S.cm, ret: S.ret, from: S.from })); } catch (e) { /* nothing to keep */ } }

    function qOf(at) { var t = C.topics[at.t]; return t && t.qs[at.q]; }

    /* ---------- the choices ---------- */
    function stepOf(role) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].role === role || STEPS[i].also === role) return STEPS[i]; return null; }
    function keyOf(role) {
      var v = S[role]; if (v == null) return null;
      if (role === 'size') return v.dims ? v.dims.join('x') : null;
      if (role === 'depth') return String(v.cm);
      if (role === 'firmness') return String(v);
      return v.i != null ? String(v.i) : null;
    }
    function bandOf(v) { var B = M.firmness.bands; for (var i = 0; i < B.length; i++) if (B[i].key === v) return B[i]; return null; }
    function sizeText(v) { return v ? (v.name ? v.name + ' / ' : '') + v.dims[0] + ' × ' + v.dims[1] + ' cm' : ''; }
    function valueText(role) {
      var v = S[role]; if (v == null) return '';
      if (role === 'size') return sizeText(v);
      if (role === 'depth') { var d = M.depths[v.cm]; return v.cm + ' cm' + (DP && d ? ' / ' + d.short : ''); }
      if (role === 'firmness') { var b = bandOf(v); return b ? (DP ? b.title + ' / ' + b.show : b.title) : String(v); }
      return v.name || '';
    }
    /* a step's line in Your Selection and the review: the confirmed value(s), or what is still open */
    function stepValue(s) {
      if (s.also) { var a = valueText(s.role), b = valueText(s.also); return a && b ? a + ' / ' + b : a ? a + ' / choose the finish' : b ? 'Choose the fabric / ' + b : ''; }
      return valueText(s.role);
    }
    function stepDone(s) { return keyOf(s.role) != null && (!s.also || keyOf(s.also) != null); }
    function missing() { return STEPS.filter(function (s) { return !stepDone(s); }); }
    function signature() { return missing().length ? '' : ROLES.map(function (r) { return r + '=' + keyOf(r); }).join('|'); }
    function choose(role, v, opts) {
      opts = opts || {};
      S[role] = v;
      try { H.after(); } catch (e) { /* the shop catches up on its next look */ }
      draw();
      var s = stepOf(role);
      toast(opts.toast || (s.title.replace(/^Choose /, '') + ': ' + valueText(role) + (missing().length ? '' : ' / Your selection is complete')));
      if (opts.stay) return;
      /* a choice on a step leads to the next open step (or the review when all are made); the order stays free */
      if (S.at.k === 'step' && stepDone(s) && stepOf(S.at.role) === s) {
        clearTimeout(choose.t);
        choose.t = setTimeout(function () { if (S.at.k === 'step' && stepOf(S.at.role) === s) go(nextAfter(s)); }, 750);
      }
    }
    function nextAfter(s) {
      var i = STEPS.indexOf(s), open = missing();
      for (var j = 1; j <= STEPS.length; j++) { var n = STEPS[(i + j) % STEPS.length]; if (open.indexOf(n) >= 0) return { k: 'step', role: n.role }; }
      return { k: 'review' };
    }

    /* the guide: the rules already in force (Revision 18). A suggestion is shown, never chosen.
       - 'dual': by weight, under 60 kg Light Mix, under 95 kg Safe Mix, then Power Mix; limits 30–250 kg
       - 'original': DDFirmnessCore of the approved start, by weight and height; limits 30–250 kg, 120–230 cm */
    function num(v) { var n = parseFloat(String(v).replace(',', '.')); return isFinite(n) && n > 0 ? n : null; }
    function suggestion() {
      var kg = num(S.kg), cm = num(S.cm), L = (window.DDFirmnessCore && DDFirmnessCore.limits) || { weight: [30, 250], height: [120, 230] };
      if (kg == null) return null;
      kg = Math.round(kg);
      if (kg < L.weight[0] || kg > L.weight[1]) return { outside: true };
      if (M.firmness.rule === 'dual') return { i: kg < 60 ? 0 : kg < 95 ? 1 : 2 };
      if (M.firmness.rule === 'table') { var mx = M.firmness.max, ti = 0; while (ti < mx.length && kg > mx[ti]) ti++; if (!M.firmness.bands[ti]) return { outside: true }; return { i: ti, specialist: !!M.firmness.bands[ti].special }; }   /* Extra Firm costs more: recommended, never chosen for the customer */
      if (cm == null) return null;
      cm = Math.round(cm);
      if (cm < L.height[0] || cm > L.height[1] || !window.DDFirmnessCore) return { outside: true };
      var d = DDFirmnessCore.recommend(kg, cm).display, k = { 'SOFT': 0, 'MEDIUM': 1, 'FIRM': 2, 'EXTRA FIRM': 3 }[d];
      return k == null ? { outside: true } : { i: k, specialist: k === 3 };
    }

    /* ---------- the shop's price: its own texts, nothing calculated here ---------- */
    function shopNow() { var p = null; try { p = H.shop ? H.shop(S) : null; } catch (e) { p = null; } return p && p.cur && p.cur !== '…' ? p : null; }

    /* a choice's price on its card, as in Revision 18: the shop's own modifier of that option; while the shop shows an offer (an earlier
       price struck through), the same share is taken off, as the shop does on the total. Nothing else is calculated here. */
    function moneyNum(t) { var n = parseFloat(String(t || '').replace(/[^\d.]/g, '')); return isFinite(n) ? n : 0; }
    function factor() { var p = shopNow(); if (!p || !p.old) return null; var a = moneyNum(p.old), b = moneyNum(p.cur); return a > 0 && b > 0 && b < a ? b / a : null; }
    function curSym() { var p = shopNow(), m = p && String(p.cur).match(/^[^\d]*/); return m && m[0].trim() ? m[0].trim() : '£'; }
    function money(v) { var t = Math.abs(v).toFixed(2).split('.'); return curSym() + t[0].replace(/\B(?=(\d{3})+$)/g, ',') + '.' + t[1]; }
    function delta(mod) {
      if (mod == null) return '';
      if (!mod) return '<span class="dl0">Included</span>';
      var f = factor(); return '<span class="dl1">' + (mod > 0 ? '+ ' : '− ') + money(mod * (f || 1)) + (f ? ' <small>' + Math.round((1 - f) * 100) + '% off included</small>' : '') + '</span>';
    }

    /* ---------- navigation ---------- */
    var AWAY = /^(gal|big|study|film|fit|research)$/;
    function go(at, opts) {
      opts = opts || {};
      if (at.k === 'contact') { if (M.contactUrl) window.open(M.contactUrl, '_blank', 'noopener'); return; }
      if (at.k === 'external') { if (/^https:\/\/divinedunlop\.com\//.test(at.url || '')) window.open(at.url, '_blank', 'noopener'); return; }
      if (at.k === 'classic') { if (H.classic) H.classic(); return; }   /* the book's Classic View page is the shop page itself */
      /* the gallery, A Closer Look, the film and Is It for Me? remember where the customer came from (the real entry, not the book's sample) */
      if (opts.remember !== false && AWAY.test(at.k) && !AWAY.test(S.at.k)) S.ret = S.at;
      if (at.k === 'home' && at.ht != null) S.ht = at.ht;
      S.at = at; keep(); draw();
      if (opts.focus !== false) { var h = $('#mn h1, #ov h1'); if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) { /* older browser */ } } }
    }
    function back() { var r = S.ret; S.ret = null; go(r || { k: 'home' }, { remember: false }); }
    function firstOpenStep() { var m = missing(); return m.length ? { k: 'step', role: m[0].role } : { k: 'review' }; }

    /* ---------- drawing helpers ---------- */
    function btn(cls, attrs, html) { return '<button type="button" class="' + cls + '" ' + attrs + '>' + html + '</button>'; }
    function a(at) { return "data-go='" + esc(JSON.stringify(at)) + "'"; }
    function u(n) { return 'calc(var(--u)*' + n + ')'; }
    function link(b, cls, extra) { return b && b.to ? btn(cls, a(b.to), esc(b.text) + (extra || '')) : ''; }

    function header() {
      var k = S.at.k, nav = [['Overview', { k: 'home' }, k === 'home'], ['Gallery', { k: 'gal', i: -1 }, k === 'gal' || k === 'big'], ['All Topics', { k: 'all', p: 0 }, k === 'all' || k === 'q' || k === 'study' || k === 'fit' || k === 'research'],
        ['Select & Buy', firstOpenStep(), k === 'step' || k === 'review']];
      /* Revision 19.8 (owner, 17 Dec): the Home icon leads to the start, so it stands on every screen but the start itself */
      var hi = k !== 'home';   /* the name is the way back: a house, the name and "Back to Overview" */
      return btn('sig' + (hi ? ' ovb' : ''), a({ k: 'home' }) + ' aria-label="' + esc(M.name.join(' ')) + ': back to the Overview"', (hi ? '<span class="hi">' + IC.hm + '</span><span class="ht">' : '') + '<span class="n1">' + esc(M.name[0]) + ' <em>' + esc(M.name[1]) + '</em></span><span class="n2">' + (hi ? 'Back to Overview' : esc(M.sub)) + '</span>' + (hi ? '</span>' : '')) +
        '<nav class="nav" aria-label="Experience">' + nav.map(function (n) { return btn('nv' + (n[2] ? ' on' : ''), a(n[1]) + (n[2] ? ' aria-current="page"' : ''), esc(n[0])); }).join('') + '</nav>' +
        '<div class="vw" role="group" aria-label="View">' + btn('vt on', 'aria-pressed="true"', 'Interactive View') + btn('vt', 'data-classic aria-pressed="false"', 'Classic View') + '</div>';
    }

    /* a figure of the book: its picture (rendered without its words) with the words as live text, its markers and links */
    function liveFig(f, esc) {
      var h = '';
      if (f.head && typeof f.head === 'string') h += '<p class="lfh">' + esc(f.head) + '</p>';
      if (f.live === 'cards') h += '<ul class="lfc n' + f.cards.length + (f.cards[0].img ? ' im' : '') + '">' + f.cards.map(function (c, i) {
        var dots = ''; if (f.dots) { for (var k = 0; k <= i; k++) dots += '<s></s>'; dots = '<i class="lfd" aria-hidden="true">' + dots + '</i>'; }
        return '<li' + (c.on ? ' class="on"' : '') + '>' + (c.img ? '<img src="' + esc(c.img) + '" alt="" loading="lazy" draggable="false">' : '') + dots + (f.num ? '<i class="lfn">0' + (i + 1) + '</i>' : '') + '<b>' + esc(c.t) + '</b>' + (c.v ? '<strong>' + esc(c.v) + '</strong>' : '') + (c.s ? '<small>' + esc(c.s) + '</small>' : '') + '</li>'; }).join('') + '</ul>';
      if (f.live === 'bars') h += '<ul class="lfb">' + f.rows.map(function (r) {
        return '<li' + (r.on ? ' class="on"' : '') + '><b>' + esc(r.n) + '</b><span class="tr" aria-hidden="true"><i style="width:' + r.p.toFixed(2) + '%"></i>' + (r.coir ? '<i class="co"></i>' : '') + '</span><em>' + esc(r.v) + '</em></li>'; }).join('') + '</ul>';
      if (f.live === 'table') h += '<table class="lft c' + f.head.length + '"><thead><tr>' + f.head.map(function (x) { return '<th scope="col">' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' + f.rows.map(function (r) {
        return '<tr>' + r.map(function (x, i) { return i ? '<td>' + esc(x) + '</td>' : '<th scope="row">' + esc(x) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
      return h + (f.foot ? '<p class="lff">' + esc(f.foot) + '</p>' : '');
    }
    function figure(f, alt, cls, opts) {
      if (!f) return '';
      if (f.live) return '<div class="fig lvf ' + (cls || '') + (f.big ? ' big' : '') + '" role="group" aria-label="' + esc(alt || '') + '" style="width:' + u(f.w) + ';height:' + u(f.h) + '">' + liveFig(f, esc) + '</div>';
      opts = opts || {};
      var clip = f.clip ? C.clips[f.clip] : null;
      if (clip) return filmBox(f.clip, cls, 'width:' + u(f.w) + ';height:' + u(f.h));   /* Revision 19.3: the film is the figure, playing in its place */
      var gi = opts.nogal ? -1 : galleryOf(f.src);   /* Revision 19.6: a picture that is also a gallery photo opens the gallery at it */
      var h = '<div class="fig ' + (cls || '') + (f.wide ? ' wide' : '') + '"' + (gi >= 0 ? ' data-gi="' + gi + '"' : '') + ' style="width:' + u(f.w) + ';height:' + u(f.h) + '">';
      h += '<img src="' + f.src + '" alt="' + esc(alt || '') + '"' + (f.pos ? ' style="object-position:' + f.pos + '"' : '') + ' draggable="false"' + (opts.lazy ? ' loading="lazy"' : '') + '>';
      (f.labels || []).forEach(function (l, i) {
        var mk = /^0\d$/.test(plain(l.text));
        if (mk) h += btn('mk', 'data-mk="' + plain(l.text) + '" aria-label="Point ' + plain(l.text) + '" style="left:' + u(l.x - 13) + ';top:' + u(l.y - 8) + '"', esc(plain(l.text)));
        else h += '<span class="lb' + (l.light ? ' w' : '') + (l.c ? ' ctr' : '') + '"' + (/^0\d\s/.test(plain(l.text)) ? ' data-lg="' + plain(l.text).slice(0, 2) + '"' : '') + ' style="left:' + u(l.x) + ';top:' + u(l.y) + ';font-size:' + u(l.size) + '">' + rich(l.text) + '</span>';
      });
      (f.links || []).forEach(function (l) { if (l.to) h += '<button type="button" class="hot" ' + a(l.to) + ' aria-label="Open" style="left:' + u(l.x) + ';top:' + u(l.y) + ';width:' + u(l.w) + ';height:' + u(l.h) + '"></button>'; });
      if (gi >= 0 && !(f.links || []).length) h += btn('gz', a({ k: 'gal', i: gi }) + ' aria-label="Open this picture in the Gallery"', IC.cam + 'Gallery');
      return h + '</div>';
    }
    function galleryOf(src) { for (var i = 0; i < C.gallery.length; i++) { if (C.gallery[i].img === src || C.gallery[i].thumb === src) return i; } return -1; }
    /* Revision 19.3 (owner): a topic's film is shown, playing, where its picture was: no Play Clip button, no loading. The box holds the film's first frame
       (a poster of a few KB) until the player, warmed in the background, is in it; one transparent control over it pauses and resumes (and plays it
       where the browser holds back an autoplay), so the film can always be stopped */
    function filmBox(id, cls, st) {
      var c = C.clips[id];
      return '<div class="fig clip ' + (cls || '') + (c.fit === 'contain' ? ' ct' : '') + '" data-clip="' + esc(id) + '" style="' + st + '"><img class="fp" src="' + c.poster + '" alt="" draggable="false">' +
        '<span class="fcap">' + esc(c.cap) + '</span>' + btn('cpl', 'data-cliptoggle aria-label="Pause or play the short film: ' + esc(c.cap) + '"', '<i>' + IC.pl + '</i>') + '</div>';
    }

    /* ---------- the preview film (V1 / V0): one active player, muted, in place, while it is visible ---------- */
    var PV = { state: 'idle', user: false };   /* idle | playing | paused | ended | error | poster */
    var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var SAVE = !!(navigator.connection && navigator.connection.saveData);
    function preview(box) {   /* box: the place in frame units; the same player for the Overview and Discover */
      var st = PV.state === 'idle' && (REDUCED || SAVE) ? 'poster' : PV.state;
      var lab = st === 'playing' ? 'Pause Preview' : st === 'paused' ? 'Resume Preview' : st === 'ended' ? 'Replay Preview' : st === 'error' ? 'Try Again' : 'Play Preview';
      return '<div class="pv" style="width:' + u(box.w) + ';height:' + u(box.h) + '"><video id="pvv" muted playsinline' + (DP ? ' loop' : '') + ' preload="' + (REDUCED || SAVE ? 'none' : 'auto') + '"' + (REDUCED || SAVE || st === 'error' ? '' : ' src="' + C.film.preview + '"') + ' poster="' + C.film.poster + '" aria-label="' + esc(M.name.join(' ')) + ': a short preview without sound"></video>' +
        (st === 'error' ? '<p class="pve">The preview could not load. The picture and the text stay here.</p>' : '') + '</div>' +
        '<div class="pvb" style="width:' + u(box.w) + '">' + btn('pvc', 'data-pv aria-pressed="' + (st === 'playing') + '"', esc(lab)) + '<span>' + pad(C.film.secs) + ' sec <i>/</i> Sound Off</span></div>';
    }
    var IO = null;
    function wirePreview() {
      var v = $('#pvv'); if (!v) { if (IO) { IO.disconnect(); IO = null; } return; }
      v.addEventListener('playing', function () { setPV('playing'); });
      v.addEventListener('pause', function () { if (!v.ended && v.isConnected && PV.state === 'playing') setPV('paused'); });   /* a player taken off the screen by a move keeps its state */
      v.addEventListener('ended', function () { setPV('ended'); });
      if (DP) v.loop = true;   /* Revision 19.7 (owner, 17 Dec): on Dual Plush the preview film plays on in a loop, not once */
      v.addEventListener('error', function () { setPV('error'); }, true);
      if (PV.state === 'playing' || (PV.state === 'paused' && PV.t)) { v.src = C.film.preview; try { v.currentTime = PV.t || 0; } catch (e) { /* from the start */ } if (PV.state === 'playing') safePlay(v); }
      if (IO) IO.disconnect();
      if (!window.IntersectionObserver) return;
      IO = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && e.intersectionRatio > 0.5) {
            /* muted start in place, when visible; never after the customer paused it, never with reduced motion or data saving */
            /* back in view after the page paused it (not the customer): it carries on from where it stopped */
            if (((PV.state === 'idle' && !PV.user) || (PV.state === 'paused' && PV.auto)) && !REDUCED && !SAVE) uiReady(function () {
              if (!v.isConnected || !((PV.state === 'idle' && !PV.user) || (PV.state === 'paused' && PV.auto))) return;
              if (!v.getAttribute('src')) v.src = C.film.preview; PV.auto = false; safePlay(v);
            });
          } else if (PV.state === 'playing') { try { v.pause(); } catch (er) { /* stopped */ } setPV('paused'); PV.auto = true; }
        });
      }, { threshold: [0, 0.5, 1] });
      IO.observe(v);
    }
    /* Revision 19: the pictures of the first screen come first; the preview film starts after them (at most 2.5 s later) */
    function uiReady(cb) {
      var imgs = $$('#mn img, #rt img').filter(function (i) { return !i.complete; }), n = imgs.length, done = false;
      function go() { if (!done) { done = true; cb(); } }
      if (!n) return go();
      imgs.forEach(function (i) { var f = function () { if (--n <= 0) go(); }; i.addEventListener('load', f, { once: true }); i.addEventListener('error', f, { once: true }); });
      setTimeout(go, 500);   /* Revision 19.3: the preview film is not held back for long: it is on screen almost at once */
    }
    function safePlay(v) {
      v.muted = true;
      var p; try { p = v.play(); } catch (e) { p = null; }
      if (p && p.catch) p.catch(function () { if (PV.state !== 'playing' && PV.state !== 'error' && !v.error) setPV('poster'); });   /* the browser held back the start: the poster and Play Preview (a film that could not load keeps Try Again) */
    }
    function setPV(s) {
      PV.state = s; var v = $('#pvv'); if (v) PV.t = v.currentTime || 0;
      var b = $('[data-pv]'); if (!b) return;
      b.textContent = s === 'playing' ? 'Pause Preview' : s === 'paused' ? 'Resume Preview' : s === 'ended' ? 'Replay Preview' : s === 'error' ? 'Try Again' : 'Play Preview';
      b.setAttribute('aria-pressed', String(s === 'playing'));
      var box = b.closest('.pvw'); if (box) box.classList.toggle('err', s === 'error');
      var pvb = v && v.parentNode, msg = pvb && pvb.querySelector('.pve');   /* the note under a film that could not load, in place */
      if (s === 'error' && pvb && !msg) { msg = document.createElement('p'); msg.className = 'pve'; msg.textContent = 'The preview could not load. The picture and the text stay here.'; pvb.appendChild(msg); }
      if (s !== 'error' && msg) msg.remove();
    }
    function pvButton() {
      var v = $('#pvv'); if (!v) return;
      PV.user = true; PV.auto = false;
      if (PV.state === 'playing') { v.pause(); setPV('paused'); return; }
      if (PV.state === 'ended') { try { v.currentTime = 0; } catch (e) { /* reload */ } }
      if (PV.state === 'error') { v.removeAttribute('src'); v.load(); }
      if (!v.getAttribute('src')) v.src = C.film.preview;
      safePlay(v);
    }
    /* ---------- the topic films (Revision 19.3): muted, looping, in place, from the first moment ---------- */
    var CV = {}, FIO = null, WARM = false;
    function filmPlayer(id) {   /* one warm player per film, kept for the whole visit: a screen that shows it again gets it already loaded */
      var c = C.clips[id], v = CV[id];
      if (v && v.error) { delete CV[id]; v = null; }   /* a player that failed is not kept: the next screen asks the network again */
      if (v && v.isConnected) v = null;   /* already on this screen (the same film twice): a second player, not kept */
      if (!v) {
        v = document.createElement('video'); v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('loop', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', ''); v.setAttribute('aria-label', c.alt);
        v.preload = REDUCED || SAVE ? 'none' : 'auto'; v.poster = c.poster; v.src = c.file;
        if (c.t0) v.addEventListener('loadedmetadata', function () { try { if (!v.__go && v.currentTime < c.t0) v.currentTime = c.t0; } catch (e) { /* from the start */ } }, { once: true });
        v.addEventListener('playing', function () { v.__go = true; if (v.__fig) v.__fig.classList.remove('hold', 'err'); });
        v.addEventListener('error', function () { if (v.__fig) v.__fig.classList.add('hold', 'err'); }, true);
        if (!CV[id]) CV[id] = v;
      }
      return v;
    }
    function filmPlay(v) {
      v.muted = true;
      var p; try { p = v.play(); } catch (e) { p = null; }
      if (p && p.catch) p.catch(function (e) { if (e && e.name !== 'AbortError' && v.__fig) v.__fig.classList.add('hold'); });   /* the browser held the start back: the play sign, one touch */
    }
    function mountFilms() {
      var figs = $$('.fig.clip[data-clip]');
      if (FIO) { FIO.disconnect(); FIO = null; }
      figs.forEach(function (fig) {
        var id = fig.getAttribute('data-clip'); if (!C.clips[id] || fig.querySelector('video')) return;
        var v = filmPlayer(id); v.__fig = fig; v.__user = false; fig.insertBefore(v, fig.querySelector('.fcap'));
        if (REDUCED || SAVE) { fig.classList.add('hold'); return; }   /* reduced motion or data saving: the first frame, and one touch to play */
        fig.classList.remove('hold', 'err'); filmPlay(v);
      });
      if (!figs.length || !window.IntersectionObserver) return;
      FIO = new IntersectionObserver(function (es) {   /* a film out of sight rests (battery); back in sight it carries on, unless the customer stopped it */
        es.forEach(function (e) {
          var v = e.target.querySelector('video'); if (!v) return;
          if (e.isIntersecting) { if (!v.__user && !REDUCED && !SAVE && v.paused) filmPlay(v); } else if (!v.paused) { try { v.pause(); } catch (er) { /* stopped */ } }
        });
      }, { threshold: [0, 0.25] });
      figs.forEach(function (fig) { FIO.observe(fig); });
    }
    function toggleFilm(fig) {
      var v = fig && fig.querySelector('video'); if (!v) return;
      if (v.paused || v.error) { v.__user = false; fig.classList.remove('hold', 'err'); if (v.error) v.load(); filmPlay(v); }
      else { v.__user = true; try { v.pause(); } catch (e) { /* stopped */ } fig.classList.add('hold'); }
    }
    /* warm-up: after the first screen is on, the posters and then each film are fetched in the background, one at a time, so a screen's film starts at once */
    function warmFilms() {
      if (WARM || REDUCED || SAVE) return; WARM = true;
      var net = navigator.connection && navigator.connection.effectiveType; if (net && /(^|-)2g$/.test(net)) return;
      var ids = Object.keys(C.clips).sort(function (x, y) { return C.clips[x].id < C.clips[y].id ? -1 : 1; });
      ids.forEach(function (id) { var im = new Image(); im.src = C.clips[id].poster; });
      var i = 0;
      function next() {
        if (i >= ids.length) return;
        var id = ids[i++], v = filmPlayer(id);
        var go = function () { setTimeout(next, 120); }, to = setTimeout(go, 6000);
        v.addEventListener('canplaythrough', function () { clearTimeout(to); go(); }, { once: true });
        v.addEventListener('error', function () { clearTimeout(to); go(); }, { once: true });
        try { v.load(); } catch (e) { go(); }
      }
      next();
    }

    /* ----- the right column: Your Selection, on every screen but All Topics and A Closer Look ----- */
    function right() {
      var onStep = S.at.k === 'step' ? stepOf(S.at.role) : null, n = STEPS.length - missing().length, light = S.at.k === 'q';
      var h = '<div class="ysh' + (light ? ' lt' : '') + '"><h2>Your Selection</h2>' + (light ? '' : '<p>' + (n ? 'Custom Made <i>/</i> ' + n + ' of ' + STEPS.length : 'Custom Made for You') + '</p>') + '</div>';
      h += btn('yph' + (C.selCut ? ' cut' : ''), a({ k: 'gal', i: -1 }) + ' aria-label="View the gallery, ' + C.gallery.length + ' photos"', '<img src="' + C.selPhoto + '" alt="" draggable="false" fetchpriority="high">') +
        (light ? '' : btn('ygl', a({ k: 'gal', i: -1 }), 'View Gallery <i>/</i> ' + C.gallery.length + ' Photos'));
      h += '<ol class="ys">';
      STEPS.forEach(function (s, i) {
        var has = stepDone(s), val = stepValue(s), cur = onStep === s;
        h += '<li>' + btn('yr' + (cur ? ' cur' : '') + (has ? ' done' : ''), a({ k: 'step', role: s.role }) + (cur ? ' aria-current="step"' : ''),
          '<span class="nu">' + pad(i + 1) + '</span><span class="tx"><b>' + esc(s.title) + '</b>' + (light && !val ? '' : '<span>' + esc(val || s.hint) + '</span>') + '</span>' + (has ? '<em>Edit</em>' : IC.ch)) + '</li>';
      });
      h += '</ol><div class="yp" id="price">' + priceHtml(light) + '</div>';
      h += btn('yrv', a({ k: 'review' }), 'Review Selection') + bagHtml();
      return h;
    }
    function priceHtml(light) {
      var p = shopNow();
      if (!S.size) return (light ? '' : '<p class="p1">Your Price</p>') + '<p class="p2">Choose a size to see the price.</p>';
      var all = !missing().length;
      if (!p) return '<p class="p1">' + (all ? 'Your Price' : 'Price So Far') + '</p><p class="p2">The shop is updating the price…</p>';
      return '<p class="p1">' + (all ? 'Your Price' : 'Price So Far') + '</p><p class="p0">' + esc(p.cur) + (p.old ? ' <s>' + esc(p.old) + '</s>' : '') + '</p>' +
        (p.old ? '<p class="pb">' + esc(p.save ? p.save.pct + '% off, applied by the shop' : p.badge || 'Offer applied by the shop') + '</p>' : '') +
        '<p class="p2">' + (all ? 'Incl. taxes. The bag shows the final price.' : 'Incl. taxes. Complete every step for your price.') + '</p>';
    }
    function bagHtml() {
      var m = missing(), sig = signature();
      if (m.length) return '<button type="button" class="bag" disabled aria-disabled="true" title="Still to choose: ' + esc(m.map(function (s) { return s.title.replace(/^Choose /, ''); }).join(', ')) + '">Add to Bag</button>';
      if (S.bagged && S.bagged === sig) return btn('bag ok', 'data-bag="checkout"', 'Go to Checkout');
      return btn('bag ok', 'data-bag="add"', 'Add to Bag');
    }

    /* ----- Overview: the first screen ----- */
    function home() {
      var O = C.home, t = O.tabs[S.ht] || O.tabs[0];
      var h = '<section class="ovm"><div class="ovt' + (plain(O.text).length > 160 ? ' tight' : '') + '" style="width:' + u(O.video.x - 26 - 56) + '"><p class="kk' + (O.kicker.length > 40 ? ' kl' : '') + '"><b class="cmk">Custom Made</b><span>' + esc(O.kicker) + '</span></p><h1 class="ott">' + O.title.map(function (l) {
        return '<span style="font-size:' + u(l.size) + ';font-weight:' + (l.bold ? 600 : 400) + '">' + esc(l.t) + '</span>'; }).join('') + '</h1>' +
        '<p class="otx' + (plain(O.text).length > 160 ? ' l1' : '') + '">' + rich(O.text) + '</p><div class="oac' + (O.video.x - 82 < 500 ? ' nr' : '') + '">' + btn('fb ed', a(O.deeper), 'Explore Deeper<span class="ec">' + IC.ch + '</span>') + btn('fb dk', a({ k: 'fit' }), esc(O.fitLabel)) + '</div>' +
        btn('olk', a(O.filmTo), esc(O.filmLabel) + ' ' + IC.ch) + '</div>' +
        '<div class="pvw" style="left:' + u(O.video.x - 26) + ';top:' + u(O.video.y - 104) + '">' + btn('heroPhoto', a({ k: 'study', i: 0 }) + ' aria-label="A Closer Look: ' + esc(C.studies[0].title) + '"', '<img src="' + O.heroPhoto + '" alt="' + esc(O.heroAlt || '') + '" draggable="false" fetchpriority="high">') + '</div></section>';
      h += '<nav class="oband" aria-label="About ' + esc(M.name.join(' ')) + '">' + O.band.map(function (b, i) {
        return i === 0 ? btn('ob o0', a(b.to), '<img src="' + O.bandPhoto + '" alt="" draggable="false"><span><b>' + esc(b.text) + '</b><small>' + esc(b.sub) + ' ' + IC.ch + '</small></span>') : btn('ob', a(b.to), '<b>' + esc(b.text) + '</b>');
      }).join('') + '</nav>';
      h += '<section class="olow"><div class="otabs" role="tablist" aria-label="' + esc(O.tabs.map(function (x) { return x.name; }).join(', ')) + '">' + O.tabs.map(function (x, i) {
        var on = i === S.ht; return btn('otab' + (on ? ' on' : ''), 'role="tab" aria-selected="' + on + '" data-ht="' + i + '"', esc(x.name)); }).join('') + '</div>' +
        '<div class="omode">' + btn('om on', 'aria-pressed="true"', 'Quick Answer') + btn('om', a(t.depth), 'In Depth') + '</div>' +
        '<div class="olim">' + (t.clip && C.clips[t.clip] ? filmBox(t.clip, 'oim', '') : btn('oim', a(t.imgTo), '<img src="' + t.img.src + '" alt="' + esc(t.img.alt) + '" draggable="false" fetchpriority="high">')) + btn('olk2', a(t.imgTo), esc(t.imgLabel) + ' ' + IC.ch) + '</div>' +
        '<div class="ocard' + (plain(t.body).length > 300 ? ' l2' : plain(t.body).length > 210 ? ' l1' : '') + '" role="tabpanel" aria-live="polite"><h2>' + esc(t.title) + '</h2><p>' + rich(t.body) + '</p>' + btn('olk3', a(t.explore.to), esc(t.explore.text) + ' ' + IC.ch) + '</div></section>';
      return h;
    }

    /* ----- the reading: two rows of topics, the questions of the topic, Quick Answer / Deep Dive ----- */
    function band() {
      var cur = S.at.k === 'q' ? C.topics[S.at.t].bandAs : -1, X = C.bandExtra || [], cells = [];
      C.band.forEach(function (ti) {
        var t = C.topics[ti], on = ti === cur;
        cells.push(btn('tb' + (on ? ' on' : ''), a({ k: 'q', t: ti, q: 0, tab: 'qa' }) + (on ? ' aria-current="true"' : ''), esc(t.title)));
        X.forEach(function (x) { if (x.after === ti) cells.push(btn('tb ex', a(x.to), esc(x.text))); });   /* a section that opens its own screen (Dual Plush Concept) */
      });
      cells.push(btn('tb gv', a({ k: 'gal', i: -1 }), 'View Gallery'));
      return '<nav class="band' + (cells.length > 12 ? ' b7' : '') + '" aria-label="Topics">' + cells.join('') + '</nav>';
    }
    function reading() {
      var t = C.topics[S.at.t], q = qOf(S.at), dd = S.at.tab === 'dd', p = Math.min(S.at.p || 0, q.dd.length - 1);
      var h = band() + '<div class="lc"><h2 class="lh">' + esc(t.title) + '</h2>' + (S.at.t === 0 && !DP ? btn('lk cmo', a({ k: 'step', role: 'size' }), 'Custom Made to Order ' + IC.ch) : '') + '<ul class="ql' + (t.qs.length > 7 ? ' dn' : '') + '">';
      t.qs.forEach(function (x, i) { var on = i === S.at.q; h += '<li>' + btn('qb' + (on ? ' on' : ''), a({ k: 'q', t: S.at.t, q: i, tab: 'qa' }) + (on ? ' aria-current="true"' : ''), '<span>' + esc(x.label) + '</span>' + IC.ch) + '</li>'; });
      h += '</ul>' + btn('fb sm all', a({ k: 'all', p: C.topics[S.at.t].page || 0 }), 'All Topics') + '</div>';
      h += '<div class="cc"><div class="tabs" role="tablist" aria-label="Answer">' + btn('tab' + (!dd ? ' on' : ''), 'role="tab" aria-selected="' + !dd + '" ' + a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'qa' }), 'Quick Answer') +
        btn('tab' + (dd ? ' on' : ''), 'role="tab" aria-selected="' + dd + '" ' + a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: 0 }) + (q.dd.length ? '' : ' disabled'), 'Deep Dive') + '</div>';
      h += '<h1 class="qt">' + esc(q.title) + '</h1>';
      var fig = dd && q.dd[p].fig ? q.dd[p].fig : q.fig;
      h += '<div class="qf' + (q.lay && !dd ? ' lq' : '') + '">' + (q.lay && !dd ? layerCompact() : fig && fig.preview ? '<div class="pvw in">' + preview({ w: fig.w, h: fig.h }) + '</div>' : figure(fig, q.figAlt, 'qa')) + '</div>';
      h += '<div class="row' + (q.row.length === 1 ? ' one' : '') + '">' + q.row.map(function (b, i) {
        if (b.film) return btn('fb dk', 'data-film', IC.pl + esc(b.text));
        return b.to ? btn('fb' + (q.row.length === 1 ? ' wide' : ''), a(b.to), esc(b.text) + ' ' + IC.ch) : '';
      }).join('') + '</div>';
      if (!dd) {
        h += '<p class="lead">' + rich(q.lead) + '</p>';
        h += '<div class="ft">' + (q.dd.length ? btn('fb dk', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: 0 }), 'Read the Full Answer ' + IC.ch) : '<span></span>') + btn('fb', a({ k: 'fit' }), 'Is It for Me?') + '</div>';
      } else {
        var part = q.dd[p];
        h += '<div class="part"><h2>' + esc(part.h) + '</h2><p class="pn">' + (p + 1) + ' / ' + q.dd.length + '</p></div><p class="body' + (/\n/.test(part.b) ? ' two' : '') + '">' + rich(part.b) + '</p>';
        h += '<div class="ft">' + (p > 0 ? btn('fb', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: p - 1 }), 'Previous') : btn('fb', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'qa' }), 'Quick Answer')) +
          (p + 1 < q.dd.length ? btn('fb dk', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: p + 1 }), 'Next <i>/</i> ' + esc(q.dd[p + 1].h)) : btn('fb dk', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'qa' }), 'Back to ' + esc(q.label))) + '</div>';
      }
      return h + '</div>';
    }

    /* ----- All Topics: two pages, as the book's index ----- */
    function allTopics() {
      var p = S.at.p || 0, P = C.index[p];
      var h = '<div class="ah"><h1>All Topics <i>/</i> ' + (p + 1) + ' of ' + C.index.length + '</h1>' + btn('fb', a({ k: 'study', i: 0 }), 'A Closer Look') + btn('fb', a({ k: 'fit' }), 'Is It for Me?') +
        btn('fb', a({ k: 'all', p: (p + 1) % C.index.length }), p ? 'Previous Topics' : 'More Topics') + '</div><div class="cols">';
      P.forEach(function (row) {
        h += '<div class="arow">';
        row.forEach(function (ti) {
          var t = C.topics[ti];
          h += '<section class="tg"><h2>' + esc(t.title) + '</h2><ol>' + t.qs.map(function (q, qi) { return '<li>' + btn('ab', a({ k: 'q', t: ti, q: qi, tab: 'qa' }), '<span>' + esc(q.label) + '</span>' + IC.ch) + '</li>'; }).join('') + '</ol></section>';
        });
        h += '</div>';
      });
      return h + '</div>';
    }

    /* ----- Gallery: the grid, one photo, the enlarged photo ----- */
    function backLabel() { return S.ret ? 'Back to My Topic' : 'Back to Overview'; }
    function gallery() {
      var i = S.at.i, G = C.gallery, h;
      if (i < 0) {
        h = '<div class="gh"><h1>Gallery</h1>' + btn('fb', 'data-back', esc(backLabel())) + '</div><ul class="gg' + (G.length > 12 ? ' dg' : '') + '">';
        G.forEach(function (g, k) { h += '<li>' + btn('gt', a({ k: 'gal', i: k }), '<span class="im"><img src="' + g.thumb + '" alt="" loading="lazy" draggable="false"></span><span class="cp">' + esc(g.caption) + '</span>') + '</li>'; });
        return h + '</ul>';
      }
      var g = G[i], P = (i + G.length - 1) % G.length, N = (i + 1) % G.length;
      /* Revision 19.6: a side arrow each side of the photo, a strip of all the photos under it (the one shown is marked) and a way back to the selection */
      h = '<div class="gh"><h1>' + esc(g.title) + '</h1>' + btn('fb', 'data-back', esc(backLabel())) + btn('fb', a({ k: 'gal', i: -1 }), 'All Photos') + '</div>';
      h += btn('gx pr', a({ k: 'gal', i: P }) + ' aria-label="Previous photo: ' + esc(G[P].title) + '"', IC.bk + '<span>Prev</span>');
      h += btn('gm', a({ k: 'big', i: i }) + ' aria-label="Enlarge Photo: ' + esc(g.title) + '"', '<img src="' + g.img + '" alt="' + esc(g.alt) + '" draggable="false">');
      h += btn('gx nx', a({ k: 'gal', i: N }) + ' aria-label="Next photo: ' + esc(G[N].title) + '"', '<span>Next</span>' + IC.ch);
      h += '<ul class="gs" aria-label="All photos">' + G.map(function (x, k) {
        return '<li>' + btn('gsb' + (k === i ? ' on' : ''), a({ k: 'gal', i: k }) + ' aria-label="' + esc(x.title) + '"' + (k === i ? ' aria-current="true"' : ''), '<img src="' + x.thumb + '" alt="" loading="lazy" draggable="false">') + '</li>'; }).join('') + '</ul>';
      h += '<div class="gn"><p>' + (i + 1) + ' / ' + G.length + '</p>' + btn('fb', a({ k: 'big', i: i }), 'Enlarge Photo') +
        (g.about ? btn('fb', a(g.about), 'Read About It') : '') + btn('fb dk', a(firstOpenStep()), 'Continue Your Selection ' + IC.ch) + '</div>';
      return h;
    }
    function enlarged() {
      var g = C.gallery[S.at.i];
      return '<div class="bgh"><h1>' + esc(g.title) + '</h1>' + btn('fb', a({ k: 'gal', i: S.at.i }), 'All Photos') + btn('xc', 'data-close aria-label="Close the enlarged photo"', IC.x) + '</div>' +
        '<div class="bgi"><img src="' + g.img + '" alt="' + esc(g.alt) + '" draggable="false"></div>';
    }

    /* ----- A Closer Look 08, the exploded view (Revision 19.5): the picture has no words in it; the numbers, the two group names, the six layer bands and the
       five chips are live text. A number, a band and its point in the list light together (hover, focus, touch); the 888 x 642 card is laid out in frame units */
    function layerBoard(s) {
      var L = s.layers, f = s.fig, PX = 120, PY = 12, PW = 744, K = PW / f.w, PH = f.h * K;   /* the picture sits right of a 120-unit gutter that holds the bracket, the group names and the numbers */
      var h = '<div class="lyb" style="width:' + u(888) + ';height:' + u(642) + '"><img class="lyp" src="' + f.src + '" alt="' + esc(s.alt) + '" draggable="false" style="left:' + u(PX) + ';top:' + u(PY) + ';width:' + u(PW) + ';height:' + u(PH) + '">';
      var seen = {};
      L.bands.forEach(function (b) {   /* every band of a selection is a button of that selection: a touch or a click on either lights both */
        var y0 = PY + b.y0 * K, y1 = PY + b.y1 * K;
        h += '<button type="button" class="bd" data-mk="' + b.num + '" tabindex="-1" aria-hidden="true" style="left:' + u(PX + 10) + ';top:' + u(y0) + ';width:' + u(PW - 20) + ';height:' + u(y1 - y0) + '"></button>';
      });
      L.groups.forEach(function (g) {
        var y0 = PY + g.y0 * K + 4, y1 = PY + g.y1 * K - 4;
        h += '<div class="gb" style="top:' + u(y0) + ';height:' + u(y1 - y0) + '"></div><p class="gl" style="top:' + u(y0) + ';height:' + u(y1 - y0) + '">' + esc(g.label) + '</p>';
      });
      L.bands.forEach(function (b) {
        var mid = PY + (b.y0 + b.y1) / 2 * K, first = !seen[b.num], it = nameOf(s, b.num); seen[b.num] = 1;
        h += '<i class="ld" style="top:' + u(mid) + ';left:' + u(88) + ';width:' + u(PX + 14 - 88) + '"></i>' +
          (first ? btn('mk', 'data-mk="' + b.num + '" aria-label="' + esc(it.h) + '" style="left:' + u(58) + ';top:' + u(mid - 15) + '"', esc(b.num))
            : '<span class="mk ek" data-mk="' + b.num + '" aria-hidden="true" style="left:' + u(58) + ';top:' + u(mid - 15) + '">' + esc(b.num) + '</span>');   /* the same number again on the selection's second band: it lights with it */
      });
      h += '<ul class="chs" aria-label="' + esc(L.pill) + '" style="top:' + u(PY + PH + 14) + '">' + L.chips.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>';
      return h;
    }
    function nameOf(s, num) { for (var i = 0; i < s.items.length; i++) { if (s.items[i].num === num) return s.items[i]; } return { h: num }; }
    /* the same picture and the same four selections as a compact board, for Combined Comfort: the picture left with its numbers, the four buttons right */
    function layerCompact() {
      var s = null, i; for (i = 0; i < C.studies.length; i++) { if (C.studies[i].layers) s = C.studies[i]; }
      if (!s) return '';
      var L = s.layers, f = s.fig, PH = 233, K = PH / f.h, PW = f.w * K, PX = 40, seen = {};
      var h = '<div class="lyb lyc" style="width:' + u(700) + ';height:' + u(233) + '"><img class="lyp" src="' + f.src + '" alt="' + esc(s.alt) + '" draggable="false" style="left:' + u(PX) + ';top:0;width:' + u(PW) + ';height:' + u(PH) + '">';
      L.bands.forEach(function (b) {
        var y0 = b.y0 * K, y1 = b.y1 * K;
        h += '<button type="button" class="bd" data-mk="' + b.num + '" tabindex="-1" aria-hidden="true" style="left:' + u(PX + 4) + ';top:' + u(y0) + ';width:' + u(PW - 8) + ';height:' + u(y1 - y0) + '"></button>';
      });
      L.bands.forEach(function (b) {
        var mid = (b.y0 + b.y1) / 2 * K, first = !seen[b.num]; seen[b.num] = 1;
        h += '<i class="ld" style="top:' + u(mid) + ';left:' + u(26) + ';width:' + u(PX + 8 - 26) + '"></i>' +
          (first ? btn('mk', 'data-mk="' + b.num + '" aria-label="' + esc(nameOf(s, b.num).h) + '" style="left:' + u(4) + ';top:' + u(mid - 10) + '"', esc(b.num))
            : '<span class="mk ek" data-mk="' + b.num + '" aria-hidden="true" style="left:' + u(4) + ';top:' + u(mid - 10) + '">' + esc(b.num) + '</span>');
      });
      h += '<ol class="lyl" style="left:' + u(PX + PW + 24) + ';width:' + u(700 - PX - PW - 24) + '">' + s.items.map(function (it) {
        return '<li>' + btn('lyi', 'data-mk="' + it.num + '"', '<b>' + esc(it.num) + '</b><span>' + esc(it.h) + '</span>') + '</li>'; }).join('') + '</ol></div>';
      return h;
    }

    /* ----- A Closer Look ----- */
    function study() {
      var s = C.studies[S.at.i], n = C.studies.length;
      var L = s.layers;
      var h = '<div class="sh' + (s.sub ? ' hs' : '') + '"><p class="kk">' + esc(s.kicker) + '</p><h1>' + esc(s.title) + '</h1>' + (s.sub ? '<p class="sb">' + rich(s.sub) + '</p>' : '') + btn('fb', 'data-back', esc(backLabel())) + '</div>';
      h += '<div class="sfig' + (L ? ' lay' : '') + '">' + (L ? layerBoard(s) : figure(s.fig, s.alt, 'sf', { nogal: true })) + '</div><div class="sic"><ol class="si' + (L ? ' six' : '') + '">' + s.items.map(function (it) {
        return '<li data-it="' + esc(it.num) + '"><p class="no">' + esc(it.num) + '</p><h2>' + esc(it.h) + '</h2><p>' + rich(it.b) + '</p></li>'; }).join('') + '</ol>';
      if (s.cta) h += (s.cta.film ? btn('fb dk cta', 'data-film', IC.pl + esc(s.cta.text)) : btn('fb dk cta', a(s.cta.to), esc(s.cta.text) + ' ' + IC.ch));
      h += '</div><div class="sn">' + btn('lk', a({ k: 'gal', i: -1 }), 'View Gallery ' + IC.ch) + '<nav aria-label="A Closer Look">' + C.studies.map(function (x, k) {
        var on = k === S.at.i; return btn('sno' + (on ? ' on' : ''), a({ k: 'study', i: k }) + ' aria-label="' + esc(x.title) + '"' + (on ? ' aria-current="true"' : ''), pad(k + 1)); }).join('') + '</nav>' +
        btn('lk', a(firstOpenStep()), 'Your Selection ' + IC.ch) + '</div>';
      return h;
    }

    /* ----- Is It for Me? ----- */
    function fitScreen() {
      var F = C.fit;
      var h = '<p class="kk2">' + esc(F.kicker) + '</p><h1 class="ft1">' + esc(F.title) + '</h1>' + figure(F.img, F.alt, 'fitf');
      h += '<div class="fi">' + F.items.map(function (it, i) { return '<section class="' + (i === F.items.length - 1 ? 'alt' : '') + '"><h2>' + esc(it.h) + '</h2><p>' + rich(it.b) + '</p>' + (it.more ? '<p class="fml">' + [].concat(it.more).map(function (m) { return btn('lk', a(m.to), esc(m.text) + ' ' + IC.ch); }).join('') + '</p>' : '') + '</section>'; }).join('') + '</div>';
      h += '<div class="ft">' + btn('fb', 'data-back', esc(S.ret ? 'Back to My Topic' : 'Back to Overview')) + link(F.how, 'fb') + link(F.choose, 'fb dk') + '</div>';
      return h;
    }

    /* ----- Research & Sources: the book's evidence page; each source opens on its own site, the limit of the claim stays in view ----- */
    function research() {
      var E = C.research, h = '<div class="rsh"><p class="kk2">Research &amp; Sources</p><h1>' + esc(E.title) + '</h1></div><ol class="rsl">';
      E.items.forEach(function (it) {
        h += '<li><div><h2>' + esc(it.h) + '</h2><p>' + rich(it.text) + '</p></div><a class="fb rsa" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer" aria-label="Read Source: ' + esc(it.h) + ' (opens a new tab)">Read Source ' + IC.ch + '</a></li>';
      });
      h += '</ol><p class="rsn">' + rich(E.note) + '</p><div class="ft">';
      E.buttons.forEach(function (b, i) {
        var mine = i === 0 && S.ret && S.ret.k === 'q' && b.to.k === 'q' && S.ret.t === b.to.t && S.ret.q === b.to.q;   /* back to the very part the customer came from */
        h += mine ? btn('fb', 'data-back', esc(b.text)) : link(b, 'fb' + (i ? ' dk' : ''));
      });
      return h + '</div>';
    }

    /* ----- the full film: the model's own film, loaded only when asked for; Close Film returns to the place ----- */
    function film() {
      var where = S.ret && S.ret.k === 'q' ? C.topics[S.ret.t].title : S.ret && S.ret.k === 'study' ? 'A Closer Look' : 'Overview';
      var on = !!S.at.play;
      var h = '<div class="fmh"><h1>' + esc(M.name.join(' ')) + ' <i>/</i> ' + esc(where) + '</h1>' + btn('fb', 'data-back', 'Close Film') + '</div>';
      h += '<div class="fmp">' + (on ? '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(M.film.youtube) + '?autoplay=1&rel=0&playsinline=1&cc_load_policy=1" title="' + esc(M.name.join(' ')) + ': the full film" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>' :
        btn('fmpo', 'data-filmplay aria-label="Play the full film"', '<img src="' + C.film.poster + '" alt="" draggable="false"><span>' + IC.pl + 'Play the Full Film</span>')) + '</div>';
      h += '<div class="fmf"><p>Watch the Full Film <small>The film opens from YouTube with sound and captions.</small></p>' + btn('fb', 'data-back', 'Read the Answer') + '</div>';
      return h;
    }

    /* ----- Select & Buy: one step at a time, in any order; the shop's own options ----- */
    function stepScreen() {
      var s = stepOf(S.at.role), i = STEPS.indexOf(s), P = C.stepPages[s.kind] || {}, h = '';
      h += '<div class="sth"><h1>' + esc(s.title) + '</h1>' + (s.kind === 'depth' ? how('<b>Tap a height to select it.</b>') : '') + '<p>Custom Made to Order <i>/</i> Step ' + (i + 1) + ' of ' + STEPS.length + '</p></div><div class="sbody k-' + s.kind + '">';
      if (s.kind === 'size') {
        h += '<h2 class="s2 szh">Width × Length in cm<span>Custom Made to Order' + (D.sizes.length ? ' <i>/</i> ' + D.sizes.length + ' Sizes' : '') + '</span></h2>' +
          how('<b>Tap a size to select it.</b> Your size is ticked, added to Your Selection, and the shop\'s price appears.') + '<div class="sz">';
        D.sizes.forEach(function (z) { var on = S.size && S.size.dims.join('x') === z.dims.join('x');
          h += btn('zt' + (on ? ' on' : ''), 'data-pick="size" data-v="' + z.dims.join('x') + '" aria-pressed="' + on + '"', '<i class="rd">' + (on ? IC.ok : '') + '</i><span>' + esc(z.name || 'Size') + '</span><b>' + z.dims[0] + ' × ' + z.dims[1] + '</b>'); });
        h += '<a class="zt cu" href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener"><i class="rd"></i><span>Contact Us</span><b>More Sizes</b></a></div>';
        if (!D.sizes.length) h += '<p class="note">The sizes appear as soon as the shop has loaded its options.</p>';
      } else if (s.kind === 'depth') {
        h += '<div class="dl dpx"><div class="dpg n4">';   /* Ambient: the four drawings to scale are the buttons */
        D.depths.forEach(function (d) { var on = S.depth && S.depth.cm === d.cm, w = M.depths[d.cm] || {};
          h += btn('lv dpc' + (on ? ' on' : ''), 'data-pick="depth" data-v="' + d.cm + '" aria-pressed="' + on + '"',
            '<span class="dpa">' + (w.pic ? '<img src="' + esc(w.pic) + '" alt="" decoding="async">' : '') + '</span><span class="dph"><b>' + esc(w.name || d.cm + ' cm') + '</b><i class="rd">' + (on ? IC.ok : '') + '</i></span>' +
            (w.core ? '<span class="dpk">' + esc(w.core) + '</span>' : '') + (w.note ? '<span class="dpn">' + esc(w.note) + '</span>' : '') + '<span class="dpp">' + delta(d.mod) + '</span>'); });
        h += '</div></div>';
        h += '<div class="dn"><h2>' + esc(P.head || '') + '</h2>' + (P.compare ? btn('fb', a(P.compare.to), esc(P.compare.text)) : '') + '<p>' + rich(P.text || '') + '</p></div>';
      } else if (s.kind === 'firmness' && M.firmness.rule === 'table') {   /* Ambient: the owner's weight table (Botanic's), one field, four native choices */
        var sq = suggestion();
        h += '<h2 class="s2">Find Your Firmness</h2><div class="inp"><label><span>Body Weight (kg)</span><input type="number" inputmode="decimal" min="30" max="250" id="kg" value="' + esc(S.kg) + '"></label><p class="sgl" aria-live="polite">' + sugLine(sq) + '</p></div>' + how('<b>Tap a firmness to select it.</b>') + '<div class="fc n' + M.firmness.bands.length + '">';
        M.firmness.bands.forEach(function (b, k) { var on = S.firmness === b.key, rec = sq && !sq.outside && sq.i === k;
          if (!(b.key in D.firmMod)) return;   /* only what the shop offers */
          h += btn('lv lf' + (on ? ' on' : '') + (rec ? ' sug' : ''), 'data-pick="firmness" data-v="' + esc(b.key) + '" aria-pressed="' + on + '"', lvDots(k) + '<b>' + esc(b.title) + '</b><span class="sh2">' + esc(b.show) + '</span>' + lvBar(k, M.firmness.bands.length) + '<span class="rg">' + esc(b.label) + '</span><span class="pr">' + delta(D.firmMod[b.key]) + '</span>' +
            (on ? '<em class="tag on">' + IC.ok + (rec ? ' Recommended' : ' Selected') + '</em>' : rec ? '<em class="tag">Recommended</em>' : '')); });
        h += '</div><div class="hold"><div><h2>' + esc(P.hold.h) + '</h2><p>' + esc(P.hold.b) + '</p></div><div class="hb">' + btn('fb dk', a({ k: 'contact' }), 'Contact Us') + btn('fb', a(P.order.to), esc(P.order.text)) + '</div></div>';
      } else if (s.kind === 'mix' || s.kind === 'firmness') {
        var sg = suggestion(), B = M.firmness.bands, mix = s.kind === 'mix';
        h += '<h2 class="s2">' + (mix ? 'Find Your Mix' : 'Find Your Firmness') + '</h2><div class="inp"><label><span>Body Weight (kg)</span><input type="number" inputmode="decimal" min="30" max="250" id="kg" value="' + esc(S.kg) + '"></label>' +
          (mix ? '' : '<label><span>Height (cm)</span><input type="number" inputmode="decimal" min="120" max="230" id="cm" value="' + esc(S.cm) + '"></label>') + '<p class="sgl" aria-live="polite">' + sugLine(sg) + '</p></div>';
        h += '<h3 class="s3">' + (mix ? 'Latex Mattress First <i>/</i> Latex Topper Second' : 'Compare Firmness Options') + '</h3>' +
          how('<b>Tap a ' + (mix ? 'mix' : 'firmness') + ' to select it.</b> Or type your details above: the recommended one is selected for you, and you can still choose any other.') + '<div class="fc n' + B.length + '">';
        B.forEach(function (b, k) {
          var on = S.firmness === b.key, rec = sg && !sg.outside && sg.i === k, spec = !mix && b.key === 'Extra Firm' && D18.specialist;
          var body = lvDots(k) + '<b>' + esc(b.title) + '</b>' + (mix ? '<span class="sh2">' + esc(b.show) + '</span>' : '') + lvBar(k, B.length) + '<span class="rg">' + esc(b.label) + '</span>';
          if (spec) { h += '<a class="lv lf spec' + (rec ? ' sug' : '') + '" href="' + esc(D18.specialist.url) + '" target="_blank" rel="noopener">' + body + '<span class="sp">' + esc(D18.specialist.label) + '</span><em class="tag">' + (rec ? 'Recommended for You' : 'Specialist') + '</em></a>'; return; }
          var md = mix ? D.firmMod[b.key] : null;
          h += btn('lv lf' + (on ? ' on' : '') + (rec ? ' sug' : ''), 'data-pick="firmness" data-v="' + esc(b.key) + '" aria-pressed="' + on + '"', body +
            '<span class="pr">' + (mix ? delta(md) : '<span class="dl0">Included</span> <small>same price</small>') + '</span>' +
            (on ? '<em class="tag on">' + IC.ok + (rec ? ' Recommended for You' : sg && !sg.outside ? ' Your Own Choice' : ' Selected') + '</em>' : rec ? '<em class="tag">Recommended for You</em>' : ''));
        });
        h += '</div>';   /* Revision 19.1: the instruction line above the buttons says it; the paragraph that repeated it is gone */
        h += '<div class="gl2">' + (P.order ? btn('lk', a(P.order.to), esc(P.order.text) + ' ' + IC.ch) : '') + (sg && (sg.outside || sg.specialist) ? '<a class="lk" href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener">Outside the Guide? Ask Us ' + IC.ch + '</a>' : '') + '</div>';
      } else if (s.kind === 'covers' || s.kind === 'cover') {
        h += '<h2 class="s2">Choose Your Fabric</h2>' + how('<b>Tap a fabric to select it.</b>' + (s.also ? ' Then choose the finish below.' : '')) + '<div class="cv">';
        D.covers.forEach(function (c) { if (!c) return; var on = S.cover && S.cover.i === c.i, f18 = (D18.covers || [])[c.i] || {};
          h += btn('cc fab' + (on ? ' on' : ''), 'data-pick="cover" data-v="' + c.i + '" aria-pressed="' + on + '"',
            '<i class="sw"' + (f18.img ? ' style="background-image:url(\'' + esc(f18.img) + '\')"' : '') + '></i><b>' + esc(c.name) + '</b><span>' + delta(c.mod) + '</span>' + (on ? IC.ok : IC.ch)); });
        h += '</div>';
        if (s.also) {
          h += '<h2 class="s2">Choose Your Finish</h2><div class="cv">';
          D.finishes.forEach(function (f) { if (!f) return; var on = S.finish && S.finish.i === f.i;
            var fg = FIN && FIN[f.i ? 'one' : 'sep'];
            h += btn('cc fin' + (fg ? ' fdr' : '') + (on ? ' on' : ''), 'data-pick="finish" data-v="' + f.i + '" aria-pressed="' + on + '"', (fg ? '<i class="fd"><em>' + (f.i ? 'One cover' : 'Two covers') + '</em><svg viewBox="' + fg.vb + '" role="img" aria-label="' + esc(f.name) + ' drawing">' + fg.body + '</svg></i>' : '') + '<b>' + esc(f.name) + '</b><span>' + esc(M.finishes[f.i].line) + (f.mod ? ' ' + delta(f.mod) : '') + '</span>' + (on ? IC.ok : IC.ch)); });
          h += '</div>';
        }
      }
      h += '</div>' + (P.links && P.links.length ? '<div class="slk">' + P.links.map(function (l) { return btn('fb sm', a(l.to), esc(l.text)); }).join('') + '</div>' : '');
      var nx = i + 1 < STEPS.length ? { k: 'step', role: STEPS[i + 1].role } : { k: 'review' };
      h += '<div class="ft">' + btn('fb', a({ k: 'home' }), 'Overview') + btn('fb dk', a(nx), i + 1 < STEPS.length ? 'Next <i>/</i> ' + esc(STEPS[i + 1].title) : 'Review Selection') + '</div>';
      return h;
    }
    /* Revision 19.1: every choice step says plainly that its buttons are chosen by a tap (the owner, 15 Dec: "not just a table of sizes") */
    /* Revision 19.2: the level tiles of the owner's reference (light tile, dots, the name, a segmented bar, the range; dark with white words when chosen).
   The dots and the bar count the position among the options the shop offers: nothing is typed here. */
  function lvDots(i) { var h = '<i class="dots" aria-hidden="true">'; for (var k = 0; k <= i; k++) h += '<s></s>'; return h + '</i>'; }
  function lvBar(i, n) { var h = '<i class="lvb" aria-hidden="true">'; for (var k = 0; k < n; k++) h += '<s' + (k <= i ? ' class="f"' : '') + '></s>'; return h + '</i>'; }
  function how(t) { return '<p class="how">' + IC.tap + '<span>' + t + '</span></p>'; }
    function recName(i) { var b = M.firmness.bands[i]; return b.title + (b.show ? ' / ' + b.show : ''); }
    function sugLine(sg) {
      if (M.firmness.rule === 'table') {
        if (!sg) return 'Type your weight: the recommended firmness is selected for you.';
        if (sg.outside) return 'This weight is outside the guide. Choose by hand, or ask us.';
        var bt = M.firmness.bands[sg.i], wh = Math.round(num(S.kg)) + ' kg';
        if (sg.specialist && S.firmness !== bt.key) return '<b>Recommended for ' + wh + ': Extra Firm.</b> It has its own price, shown on its card. Tap the card to choose it.';
        return '<b>Recommended for ' + wh + ': ' + esc(bt.title) + '.</b> ' + (S.firmness === bt.key ? 'It is selected. You can choose any other.' : !S.firmness ? 'It is being selected for you now.' : 'You chose ' + esc(valueText('firmness')) + '.');
      }
      var mix = M.firmness.rule === 'dual';
      if (!sg) return mix ? 'Type your weight: the recommended mix is selected for you.' : 'Type your weight and height: the recommended firmness is selected for you.';
      if (sg.outside) return 'Your details are outside the guide. Choose by hand, or ask us for personal guidance.';
      var who = Math.round(num(S.kg)) + ' kg' + (mix ? '' : ' / ' + Math.round(num(S.cm)) + ' cm'), b = M.firmness.bands[sg.i], mine = S.firmness === b.key;
      if (sg.specialist) return '<b>Recommended by the Dunlop regulation for ' + who + ': Extra Firm.</b> Extra Firm is our specialist model; open it from its card, or choose another firmness outside the regulation.';
      return '<b>Recommended by the Dunlop regulation for ' + who + ': ' + esc(recName(sg.i)) + '.</b> ' + (mine ? 'It is selected for you. ' : !S.firmness ? 'It is being selected for you now. ' : 'You chose ' + esc(valueText('firmness')) + ', outside the regulation for your body. ') + 'You can choose any other ' + (mix ? 'mix' : 'firmness') + '.';
    }
    /* Revision 18 autoRec: 0.9 s after typing, the recommendation becomes the selection (never the Original's Extra Firm, the specialist
       model); the field keeps its focus and the screen stays on the step. The customer can choose any other card afterwards. */
    function autoRec(fid) {
      var sg = suggestion(); if (!sg || sg.outside || sg.specialist || S.at.k !== 'step' || stepOf(S.at.role).role !== 'firmness') return;
      var b = M.firmness.bands[sg.i]; if (!b || S.firmness === b.key) return;
      var f = $('#' + fid), at = f ? f.selectionStart : null;
      choose('firmness', b.key, { stay: true, toast: (M.firmness.rule === 'dual' ? 'Firmness Mix' : 'Firmness') + ': ' + recName(sg.i) + ', recommended for your weight. The shop\'s option is set.' });
      var g = $('#' + fid); if (g) { try { g.focus({ preventScroll: true }); if (at != null) g.setSelectionRange(at, at); } catch (e) { /* number inputs */ } }
    }
    function reviewScreen() {
      var m = missing(), first = m[0], p = shopNow();
      var h = '<div class="sth"><h1>Review Selection</h1><p>' + esc(M.name.join(' ')) + ' <i>/</i> Custom Made to Order</p></div><div class="rv">';
      STEPS.forEach(function (s) {
        var done = stepDone(s), v = stepValue(s);
        h += '<div class="rr' + (done ? ' done' : '') + (s === first ? ' need' : '') + '"><b>' + esc(s.title) + '</b><span>' + (done ? esc(v) : esc(v || (s.also ? 'Choose both fabric and finish' : 'Choose an option'))) + '</span>' +
          btn('fb sm', a({ k: 'step', role: s.role }), done ? 'Edit' : 'Choose') + '</div>';
      });
      h += '</div>';
      if (m.length) h += '<div class="rs"><h2>Complete Your Selection to See Your Price</h2><p>Still to choose: ' + esc(m.map(function (s) { return s.title.replace(/^Choose /, ''); }).join(', ')) + '.</p></div>';
      else h += '<div class="rs ok"><h2>Your Custom Made Topper</h2><p>Your selection is complete. Made to order for you, to exactly this specification. Check the details above before adding to your bag.</p>' + (p ? '<p class="rp">' + esc(p.cur) + (p.old ? ' <s>' + esc(p.old) + '</s>' : '') + '</p>' : '') + '</div>';
      h += '<div class="ft">' + btn('fb', a({ k: 'home' }), 'Overview') + btn('fb dk', a(m.length ? { k: 'step', role: m[0].role } : { k: 'step', role: STEPS[0].role }), m.length ? 'Back to Selection' : 'Edit Selection') + '</div>';
      return h;
    }

    /* ---------- the whole screen ---------- */
    function draw() {
      if (!D.sizes.length) readOptions();
      var k = S.at.k;
      if (k === 'q' && !qOf(S.at)) S.at = { k: 'q', t: 0, q: 0, tab: 'qa' };
      if ((k === 'gal' || k === 'big') && !C.gallery[S.at.i] && S.at.i !== -1) S.at = { k: 'gal', i: -1 };
      if (k === 'big' && S.at.i < 0) S.at = { k: 'gal', i: -1 };
      if (k === 'study' && !C.studies[S.at.i]) S.at = { k: 'study', i: 0 };
      if (k === 'step' && !stepOf(S.at.role)) S.at = { k: 'step', role: STEPS[0].role };
      k = S.at.k;
      if (k === 'research' && !C.research) S.at = { k: 'home' }, k = 'home';
      var full = k === 'all' || k === 'study' || k === 'research';
      W.className = 'v3 k-' + k + (full ? ' full' : '') + (M.palette.dsel ? ' dsel' : '');
      var pv0 = $('#pvv'); if (pv0 && pv0.getAttribute('src')) PV.t = pv0.currentTime || PV.t || 0;   /* where the preview was, before the screen changes */
      $('#hd').innerHTML = header();
      var html = k === 'home' ? home() : k === 'q' ? reading() : k === 'all' ? allTopics() : (k === 'gal' || k === 'big') ? gallery() : k === 'study' ? study() :
        k === 'fit' ? fitScreen() : k === 'research' ? research() : k === 'film' ? film() : k === 'step' ? stepScreen() : k === 'review' ? reviewScreen() : home();
      var mn = $('#mn'); mn.className = 'mn m-' + k; mn.innerHTML = html;
      var ov = $('#ov'); ov.hidden = k !== 'big'; ov.innerHTML = k === 'big' ? enlarged() : '';
      if (k === 'big') { ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Enlarged photo'); }
      $('#rt').innerHTML = full ? '' : right();
      $('#rt').hidden = full;
      wirePreview();
      mountFilms();
      fit();
    }
    function drawPrice() {   /* the shop's price changed (an offer arrived or ended): only what shows a price follows */
      var p = $('#price'); if (p) p.innerHTML = priceHtml(S.at.k === 'q');
      if (S.at.k === 'review') { var mn = $('#mn'); mn.innerHTML = reviewScreen(); }
    }
    function toast(m) { var t = $('#toast'); t.textContent = m; t.className = 'toast on'; clearTimeout(toast.t); toast.t = setTimeout(function () { t.className = 'toast'; }, 2600); }

    /* ---------- input ---------- */
    R.addEventListener('click', function (e) {
      var gp = e.target.closest && e.target.closest('.fig[data-gi]'); if (gp && !e.target.closest('button,a')) { go({ k: 'gal', i: +gp.getAttribute('data-gi') }); return; }   /* the picture itself, not a control on it */
      var el = e.target.closest ? e.target.closest('button,a') : null; if (!el || !R.contains(el)) return;
      var g = el.getAttribute('data-go');
      if (g) { e.preventDefault(); go(JSON.parse(g)); return; }
      if (el.hasAttribute('data-classic')) { if (H.classic) H.classic(); return; }
      if (el.hasAttribute('data-film')) { go({ k: 'film' }); return; }
      if (el.hasAttribute('data-filmplay')) { var pv = $('#pvv'); if (pv) pv.pause(); S.at.play = 1; draw(); return; }
      if (el.hasAttribute('data-pv')) { pvButton(); return; }
      if (el.hasAttribute('data-cliptoggle')) { toggleFilm(el.closest('.fig')); return; }
      if (el.hasAttribute('data-back')) { back(); return; }
      if (el.hasAttribute('data-close')) { go({ k: 'gal', i: S.at.i }, { remember: false }); return; }
      var ht = el.getAttribute('data-ht');
      if (ht != null) { S.ht = +ht; keep(); var mn = $('#mn'), lo = mn.querySelector('.olow'), tmp = document.createElement('div'); tmp.innerHTML = home(); lo.parentNode.replaceChild(tmp.querySelector('.olow'), lo); mountFilms(); var f3 = $('[data-ht="' + ht + '"]'); if (f3) f3.focus({ preventScroll: true }); return; }
      var mk = el.getAttribute('data-mk');
      if (mk) { markers(mk, true); return; }
      var pk = el.getAttribute('data-pick');
      if (pk) { var v = valueOf(pk, el.getAttribute('data-v')); if (v != null) { choose(pk, v); var f4 = $('[data-pick="' + pk + '"][data-v="' + el.getAttribute('data-v') + '"]'); if (f4) f4.focus({ preventScroll: true }); } return; }
      var bg = el.getAttribute('data-bag');
      if (bg === 'add') { var ok = false; try { ok = H.addToBag(signature()); } catch (er) { ok = false; } if (ok) S.bagged = signature(); toast(ok ? 'Adding to your bag…' : 'The shop is not ready yet. Please try again in a moment.'); return; }
      if (bg === 'checkout') { try { H.checkout(); } catch (er) { /* the shop's own cart link remains */ } return; }
    });
    /* A Closer Look: a marker lights its own words on the figure and its point beside it, on focus, hover or touch */
    function markers(n, on) {
      $$('[data-lg],[data-it],[data-mk]').forEach(function (x) { x.classList.remove('hi'); });
      if (!on) return;
      $$('[data-lg="' + n + '"],[data-it="' + n + '"],[data-mk="' + n + '"]').forEach(function (x) { x.classList.add('hi'); });
    }
    R.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('.six [data-it]'); if (t) markers(t.getAttribute('data-it'), true); });   /* a touch on a point lights its layer */
    R.addEventListener('focusin', function (e) { var m = e.target.getAttribute && e.target.getAttribute('data-mk'); if (m) markers(m, true); });
    R.addEventListener('mouseover', function (e) { var t = e.target.closest && e.target.closest('[data-mk],.six [data-it]'); if (t) markers(t.getAttribute('data-mk') || t.getAttribute('data-it'), true); });
    R.addEventListener('mouseout', function (e) { var t = e.target.closest && e.target.closest('.lyb [data-mk],.six [data-it]'); if (t && !(e.relatedTarget && t.contains && t.contains(e.relatedTarget))) markers('', false); });
    function valueOf(pk, val) {
      var i;
      if (pk === 'size') for (i = 0; i < D.sizes.length; i++) { if (D.sizes[i].dims.join('x') === val) return D.sizes[i]; }
      if (pk === 'depth') for (i = 0; i < D.depths.length; i++) { if (String(D.depths[i].cm) === val) return Object.assign({ i: i }, D.depths[i]); }
      if (pk === 'firmness') return bandOf(val) ? val : null;
      if (pk === 'cover') return D.covers[+val] || null;
      if (pk === 'finish') return D.finishes[+val] ? Object.assign({}, D.finishes[+val]) : null;
      return null;
    }
    R.addEventListener('input', function (e) {
      var t = e.target; if (!t || (t.id !== 'kg' && t.id !== 'cm')) return;
      S[t.id] = t.value; keep();
      clearTimeout(R.__t); R.__t = setTimeout(function () {   /* the recommendation and the cards follow; the field keeps the finger */
        var pos = t.selectionStart, id = t.id, mn = $('#mn'); mn.innerHTML = stepScreen();
        var n = $('#' + id); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(pos, pos); } catch (er) { /* number inputs */ } }
      }, 350);
      clearTimeout(autoRec.t); autoRec.t = setTimeout(function () { autoRec(t.id); }, 900);
    });
    /* keys on the document, only while the television is shown and never while the customer types in a field */
    document.addEventListener('keydown', function (e) {
      var t = e.composedPath ? e.composedPath()[0] : e.target, D0 = document;
      if (t && !(R.contains(t) || t === R.host || t === D0.body || t === D0.documentElement)) return;
      if (!R.host || !R.host.isConnected || !R.host.getClientRects().length) return;
      if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      if (e.key === 'Escape') {
        if (S.at.k === 'big') { e.preventDefault(); go({ k: 'gal', i: S.at.i }, { remember: false }); }
        else if (/^(gal|study|film|fit)$/.test(S.at.k)) { e.preventDefault(); back(); }
      }
      if ((S.at.k === 'gal' && S.at.i >= 0) && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); var n = C.gallery.length; go({ k: 'gal', i: (S.at.i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n }, { remember: false }); }
    });

    /* ---------- the Classic View's own drawings and pickers: from the unchanged standard file, loaded only when it is opened (Revision 17/18) ---------- */
    /* ---------- Ambient: the Classic View kit ----------
       The pickers of the Classic View (size, depth, firmness, cover), with the markup and class names of the approved Standard View, filled with
       the shop's own options. A press goes to the host (data-pk / data-k), which sets the shop's own dropdown; nothing here sets a price. */
    var STD_CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    var STD_FAM = [   /* the Botanic size families (same widths), in the Ambient palette */
      { id: 'single', name: 'Single', c: '#34617F', lo: 0, hi: 100 }, { id: 'smalldouble', name: 'Small Double', c: '#34617F', lo: 101, hi: 129 },
      { id: 'double', name: 'Double', c: '#34617F', lo: 130, hi: 149 }, { id: 'king', name: 'King', c: '#134A70', lo: 150, hi: 179 },
      { id: 'superking', name: 'Super King', c: '#34617F', lo: 180, hi: 199 }, { id: 'emperor', name: 'Emperor', c: '#134A70', lo: 200, hi: 9999 }];
    function stdFamOf(z) { for (var k = 0; k < STD_FAM.length; k++) if (z.dims[0] >= STD_FAM[k].lo && z.dims[0] <= STD_FAM[k].hi) return STD_FAM[k]; return STD_FAM[STD_FAM.length - 1]; }
    function stdFamSizes(g) { return D.sizes.filter(function (z) { return stdFamOf(z) === g; }); }
    function stdInch(cm) { return (cm / 2.54).toFixed(1); }
    function stdPlain(m) { return delta(m).replace(/<[^>]+>/g, ''); }
    function stdBtn(role, key, on, cls, inner, st) {
      return '<button type="button" class="pk-c ' + cls + '" data-pk="' + role + '" data-k="' + esc(key) + '" aria-pressed="' + on + '"' + (st ? ' style="' + st + '"' : '') + '>' +
        (on ? '<em class="pk-ok">' + STD_CHECK + 'Selected</em>' : '') + inner + '</button>';
    }
    function stdDepthIcon(cm) {   /* the Botanic edge drawing of the mattress at its real thickness */
      var hi = Math.max.apply(null, D.depths.map(function (d) { return d.cm; }).concat([cm])), t = cm * 0.95, T = hi * 0.95, L = [24, 40], F = [100, 60], R2 = [176, 40], B = [100, 20];
      var ink = '#134A70', top = '#F4F9FD', sl = '#C5DCEB', sr = '#DCECF7', sw = 'stroke="' + ink + '" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
      var pt = function (q, dy) { return q[0] + ' ' + (q[1] + (dy || 0)); };
      return '<svg viewBox="0 0 200 ' + Math.round(70 + T) + '" role="img" aria-label="Topper edge, ' + cm + ' cm thick"><title>Topper edge, ' + cm + ' cm thick</title>' +
        (cm < hi ? '<path d="M' + pt(L, T) + 'L' + pt(F, T) + 'L' + pt(R2, T) + 'M' + pt(L, t) + 'V' + (L[1] + T) + 'M' + pt(F, t) + 'V' + (F[1] + T) + 'M' + pt(R2, t) + 'V' + (R2[1] + T) + '" fill="none" stroke="#C5DCEB" stroke-width="1.8" stroke-dasharray="4 4" stroke-linecap="round"/>' : '') +
        '<path d="M' + pt(L) + 'L' + pt(F) + 'L' + pt(F, t) + 'L' + pt(L, t) + 'Z" fill="' + sl + '" ' + sw + '/>' +
        '<path d="M' + pt(F) + 'L' + pt(R2) + 'L' + pt(R2, t) + 'L' + pt(F, t) + 'Z" fill="' + sr + '" ' + sw + '/>' +
        '<path d="M' + pt(L) + 'L' + pt(B) + 'L' + pt(R2) + 'L' + pt(F) + 'Z" fill="' + top + '" ' + sw + '/></svg>';
    }
    function stdContact() { return M.contactUrl ? ' <a href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener">Need a different size? Contact us.</a>' : ''; }
    function stdPick(r, ui) {
      if (!D.sizes.length) readOptions();
      if (r === 'size') {
        var cur = S.size, fam = (ui && ui.fam) ? STD_FAM.filter(function (x) { return x.id === ui.fam; })[0] : (cur ? stdFamOf(cur) : null), fams = STD_FAM.filter(function (g) { return stdFamSizes(g).length; });
        if (!fams.length) return '';
        if (!fam || fams.indexOf(fam) < 0) fam = fams[0];
        var h = '<div class="pk-fams" role="group" aria-label="Size families">' + fams.map(function (g) { var n = stdFamSizes(g).length, on = fam === g;
          return '<button type="button" class="pk-fam" data-pk="fam" data-k="' + g.id + '" aria-pressed="' + on + '" style="--g:' + g.c + '"><b>' + esc(g.name) + '</b><small><strong>' + n + '</strong> ' + (n === 1 ? 'size' : 'sizes') + '</small>' + (cur && stdFamOf(cur) === g ? '<em class="pk-mine">' + STD_CHECK + esc(cur.name || g.name) + '</em>' : '') + '</button>'; }).join('') + '</div>';
        h += '<div class="pk-sizes" role="group" aria-label="' + esc(fam.name) + ' sizes">' + stdFamSizes(fam).map(function (z) { var k = z.dims.join('x'), on = !!cur && cur.dims.join('x') === k;
          return stdBtn('size', k, on, 'pk-sz', '<b>' + esc(z.name || fam.name) + '</b><span>' + z.dims[0] + ' × ' + z.dims[1] + ' cm</span><small>' + stdInch(z.dims[0]) + ' × ' + stdInch(z.dims[1]) + ' in</small>', '--g:' + fam.c); }).join('') + '</div>';
        return h + '<p class="pk-now">' + (cur ? 'Your size: <b>' + esc(sizeText(cur)) + '</b>.' : 'No size chosen yet.') + ' The same choice as the shop\'s SIZE selector beside this text.' + stdContact() + '</p>';
      }
      if (r === 'depth') {
        if (!D.depths.length) return '';
        return '<div class="pk-row pk-dpr pk-n4">' + D.depths.map(function (d) { var on = !!S.depth && String(S.depth.cm) === String(d.cm), w = (M.depths && M.depths[d.cm]) || {};
          return stdBtn('depth', String(d.cm), on, 'pk-dp' + (w.pic ? ' pk-dpp' : ''),
            '<span class="pk-art">' + (w.pic ? '<img src="' + esc(w.pic) + '" alt="" loading="lazy" decoding="async">' : stdDepthIcon(d.cm)) + '</span>' +
            '<span class="pk-dh"><b>' + esc(w.name || d.cm + ' cm') + '<i>' + stdInch(d.cm) + ' in</i></b>' + (d.mod != null ? '<small>' + stdPlain(d.mod) + '</small>' : '') + '</span>' +
            (w.core ? '<span class="pk-dk">' + esc(w.core) + '</span>' : (w.line ? '<span class="pk-dk">' + esc(w.line) + '</span>' : '')) +
            (w.note ? '<span class="pk-dn">' + esc(w.note) + '</span>' : '')); }).join('') + '</div>' +
          '<p class="pk-now">' + (S.depth ? 'Your height: <b>' + S.depth.cm + ' cm</b>.' : 'No height chosen yet.') + ' The quilted cover is included: it is 2 cm of every height. The same choice as the shop\'s DEPTH selector.</p>';
      }
      if (r === 'firmness') {   /* four native levels with the owner's weight table */
        var B = M.firmness.bands.filter(function (b) { return b.key in D.firmMod; }); if (!B.length) return '';
        return '<div class="pk-row pk-n' + B.length + '">' + B.map(function (b, k) { var on = S.firmness === b.key;
          return stdBtn('firmness', b.key, on, 'pk-fm', '<b>' + esc(b.title) + '</b><span class="pk-dk">' + esc(b.show) + '</span><span class="pk-dk">' + esc(b.label) + '</span><small>' + stdPlain(D.firmMod[b.key]) + '</small>'); }).join('') + '</div>' +
          '<p class="pk-now">' + (S.firmness ? 'Your firmness: <b>' + esc(valueText('firmness')) + '</b>.' : 'No firmness chosen yet.') + ' Between two levels? <a href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener">Tell us your height, weight and usual sleeping position.</a></p>';
      }
      if (r === 'cover') {
        if (!D.covers.filter(Boolean).length) return '';
        var c = S.cover;
        return '<div class="pk-row pk-n4">' + D.covers.filter(Boolean).map(function (x) { var on = !!c && c.i === x.i, tx = (D18.covers[x.i] || {}).img;
          return stdBtn('cover', String(x.i), on, 'pk-cv', '<span class="pk-tex"' + (tx ? ' style="background-image:url(' + esc(tx) + ')"' : '') + ' role="img" aria-label="' + esc(x.name) + '"></span><b>' + esc(x.name) + '</b>' + (x.mod != null ? '<small>' + stdPlain(x.mod) + '</small>' : '')); }).join('') + '</div>' +
          '<p class="pk-now">' + (c ? 'Your cover: <b>' + esc(c.name) + '</b>.' : 'Tap a fabric to choose it.') + ' The same choice as the shop\'s COVER selector.</p>';
      }
      return '';
    }
    function stdArt() { return ''; }
    function stdCalc() { return ''; }

    /* ---------- start: test addresses ?ddat=<route json> ---------- */
    (function () {
      var m = location.search.match(/[?&]ddat=([^&]+)/);
      if (m) { try { S.at = JSON.parse(decodeURIComponent(m[1])); } catch (e) { /* keep */ } }
      if (/[?&]ddhome=1/.test(location.search)) S.at = { k: 'home' };
    })();
    draw();
    H.attach({ S: S, go: go, draw: draw, drawPrice: drawPrice, D: D, art: stdArt, pick: stdPick, calc: stdCalc });
    /* Revision 19.3: the preview film comes first; once it is loaded (or after 3.5 s) the topic films are fetched in the background, one by one */
    setTimeout(function () {
      var pv = $('#pvv');
      if (pv && pv.readyState < 4 && !pv.error && !REDUCED && !SAVE) { var t = setTimeout(warmFilms, 3500); pv.addEventListener('canplaythrough', function () { clearTimeout(t); setTimeout(warmFilms, 300); }, { once: true }); }
      else warmFilms();
    }, 600);
    var app = { S: S, draw: draw, go: go, C: C, PV: PV };
    window.__ddtvApp = app;   /* for the checks and for support: read the state, open a screen (no shop data is changed through it) */
    return app;
  };
})();
/* Topper Experience: the host of the television (Botanic Revision 18 host, reused; see toppers/build-toppers.mjs for every change) on the Ecwid product page.
 *
 * Ecwid is the executor. This file mounts the approved television (built from docs/tv-preview by tools/build-experience.mjs)
 * above Ecwid's own product block, in its own Shadow DOM, and binds it to the shop:
 *   - a choice on the television is set on Ecwid's own dropdown, exactly as a customer would (value + input + change);
 *   - a choice in Ecwid's dropdown appears on the television (OnProductSelectedOptionsChanged, change events, a slow poll);
 *   - the price texts (price, struck price, discount note) are read from what Ecwid shows; nothing is computed here;
 *   - Add to Bag on the television presses Ecwid's own Add to Bag, only when the customer presses it; Go to Checkout opens Ecwid's cart.
 * Nothing in the store is written, no text of the description is changed, Ecwid's own options and button never leave the page.
 * ?ddtv=off switches everything off. Only listed products start it. Phones get the phone layer, never this file's television.
 *
 * Exposes window.DDTVX (mount, unmount, state, version) for the tests and for support.
 */
(function (global, doc) {
  'use strict';
  if (/[?&]ddtv=off\b/.test((global.location && global.location.search) || '')) return;
  if (global.DDTVX) return;

  var CFG = global.__DDTVX_CONFIG || {};                         // set by the build (products, phone limit, assets base)
  var PRODUCTS = (global.__ddtvAllow || CFG.products || []).map(Number);
  var PHONE_MAX_SHORT_SIDE = CFG.phoneMaxShortSide || 600;
  var ROLE = { size: /^\s*size\b/i, depth: /depth|height/i, firmness: /firmness/i, cover: /cover/i };
  var ROLES = ['size', 'depth', 'firmness', 'cover'];
  var host = null, app = null, mo = null, poll = null, pending = null, bagAt = 0, lastPid = null, foldBtn = null, infoBox = null;

  function txt(n) { return n ? (n.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  var ro;   /* a ResizeObserver on the shop's column and the page width: a re-laid column or a scrollbar that comes and goes re-centres the television (declared, not assigned: mount can run before this line) */
  var ignited = false;   /* the start-up has played in this page load (in memory, so a fresh load plays it again) */
  var AP = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>';
  var AN = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>';
  var AX = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var HIDE = { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', 'clip-path': 'inset(50%)', opacity: '0', 'pointer-events': 'none', margin: '0', padding: '0', border: '0' };
  function isPhone() { var s = global.screen || {}; return Math.min(s.width || 9999, s.height || 9999) < PHONE_MAX_SHORT_SIDE; }
  function fire(node, type) { if (!node || node.__radio) return; var ev; try { ev = new Event(type, { bubbles: true, cancelable: true }); } catch (e) { ev = doc.createEvent('Event'); ev.initEvent(type, true, true); } node.dispatchEvent(ev); }

  /* ---------- the shop's own product block (the visible copy: Ecwid can keep two on slow phones) ---------- */
  function shopRoot() {
    var c = doc.querySelectorAll('.product-details');
    for (var i = 0; i < c.length; i++) if (c[i].offsetParent || c[i].getClientRects().length) return c[i];
    return c[0] || null;
  }
  function radioFor(box) {
    var r = [].slice.call(box.querySelectorAll('input[type=radio]')); if (!r.length) return null;
    var o = { __radio: 1, options: r.map(function (x) { return { textContent: x.value || '', disabled: x.disabled }; }) };
    Object.defineProperty(o, 'selectedIndex', { get: function () { for (var k = 0; k < r.length; k++) if (r[k].checked) return k; return -1; }, set: function (k) { if (r[k] && !r[k].checked) r[k].click(); } });
    return o;
  }
  function selectFor(role) {
    var r = shopRoot(); if (!r) return null;
    var bs = r.querySelectorAll('.details-product-option');
    for (var i = 0; i < bs.length; i++) {
      var t = txt(bs[i].querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label'));
      if (ROLE[role].test(t)) return bs[i].querySelector('select') || radioFor(bs[i]);
    }
    return null;
  }
  function chosenText(sel) {
    if (!sel || sel.selectedIndex < 0) return null;
    var o = sel.options[sel.selectedIndex], t = txt(o);
    if (!t || o.disabled || /^please\s+choose/i.test(t) || /contact\s+us/i.test(t)) return null;
    return t;
  }

  /* ---------- how a shop label maps onto the television's data (D) ---------- */
  function dimsOf(t) { var m = String(t || '').match(/(\d{2,3})\s*[x×]\s*(\d{2,3})/); return m ? [+m[1], +m[2]] : null; }
  function cmOf(t) { var m = String(t || '').match(/(\d{1,2})\s*cm/i); return m ? m[1] : null; }
  function firmOf(t) { t = String(t || ''); if (/base\s+layer\s+medium/i.test(t)) return 'Medium + Soft'; if (/base\s+layer\s+firm/i.test(t)) return 'Firm + Medium'; return /extra/i.test(t) ? 'Extra Firm' : /\bfirm\b/i.test(t) ? 'Firm' : /medium/i.test(t) ? 'Medium' : /soft/i.test(t) ? 'Soft' : null; }
  function coverOf(t) { t = String(t || ''); return /cashmere|silver/i.test(t) ? 3 : /aloe/i.test(t) ? 2 : /wool/i.test(t) ? 1 : /cotton/i.test(t) ? 0 : -1; }
  /* the same key for both sides, so a difference is a real difference */
  function shopKey(role, t) {
    if (t == null) return null;
    if (role === 'size') { var d = dimsOf(t); return d ? d.join('x') : null; }
    if (role === 'depth') return cmOf(t);
    if (role === 'firmness') return firmOf(t);
    var c = coverOf(t); return c < 0 ? null : String(c);
  }
  function tvKey(role, S) {
    var v = S[role]; if (v == null) return null;
    if (role === 'size') return v.dims ? v.dims.join('x') : null;
    if (role === 'depth') return String(v.cm);
    if (role === 'firmness') return String(v);
    return v.i != null ? String(v.i) : null;
  }
  function tvValue(role, key, D) {
    var i;
    if (role === 'size') { for (i = 0; i < D.sizes.length; i++) if (D.sizes[i].dims.join('x') === key) return D.sizes[i]; return null; }
    if (role === 'depth') { for (i = 0; i < D.depths.length; i++) if (String(D.depths[i].cm) === key) return Object.assign({ i: i }, D.depths[i]); return null; }
    if (role === 'firmness') return key;
    var k = +key; return D.covers[k] ? Object.assign({ i: k }, D.covers[k]) : null;
  }

  /* ---------- the television's side of the binding (A = { S, draw, D } given by the television when it starts) ---------- */
  var A = null, busy = false;
  function readShop() { var o = {}; ROLES.forEach(function (r) { o[r] = shopKey(r, chosenText(selectFor(r))); }); return o; }

  /* the shop changed (or the price arrived): bring the television up to date, never the other way round in the same step */
  function pull() {
    if (!A || busy) return;
    var shop = readShop(), S = A.S, changed = false;
    ROLES.forEach(function (r) {
      if (tvKey(r, S) === shop[r]) return;
      if (shop[r] == null) { S[r] = null; changed = true; return; }
      var v = tvValue(r, shop[r], A.D); if (v == null) return;
      S[r] = v; if (S.pick) S.pick[r] = null; if (S.edit) S.edit[r] = false; changed = true;
    });
    /* a change of the choices draws the whole screen; a change of the price alone draws only what shows a price (the screen does not blink
       while the shop's price arrives a moment after a choice) */
    var ps = priceSig(), priceChanged = ps !== pull.ps; if (priceChanged) pull.ps = ps;
    if (changed || priceChanged) { busy = true; try { if (!changed && A.drawPrice) A.drawPrice(); else A.draw(); } finally { busy = false; } }
  }

  /* the television changed: set the shop's own dropdowns, the way a customer would */
  function push() {
    if (!A || busy) return;
    var shop = readShop(), S = A.S;
    ROLES.forEach(function (r) {
      var want = tvKey(r, S);
      if (want == null || want === shop[r]) return;
      var sel = selectFor(r); if (!sel) return;
      for (var i = 0; i < sel.options.length; i++) {
        if (shopKey(r, txt(sel.options[i])) === want && !sel.options[i].disabled) {
          sel.selectedIndex = i; fire(sel, 'input'); fire(sel, 'change');
          return;
        }
      }
    });
  }

  /* ---------- price: Ecwid's own texts ---------- */

  /* the number inside one of Ecwid's price texts: £1 003 · £1,003.50 · 1.003,50 € */
  function ddNum(t) {
    var s = String(t || '').replace(/[\s\u00a0\u202f]/g, '').replace(/[^\d.,]/g, ''); if (!s) return NaN;
    var c = s.lastIndexOf(','), d = s.lastIndexOf('.'), k = Math.max(c, d); if (k < 0) return +s;
    var frac = s.length - k - 1;
    if ((c >= 0 && d >= 0) || frac <= 2) return +(s.slice(0, k).replace(/[.,]/g, '') + '.' + s.slice(k + 1));
    return +s.replace(/[.,]/g, '');
  }
  /* { amount: '£100', pct: 10 } when the shop shows an earlier, higher price; otherwise null */
  function ddSave(cur, old) {
    var a = ddNum(old), b = ddNum(cur); if (!(a > b) || !(b > 0)) return null;
    var diff = a - b, c = String(cur), pre = (c.match(/^[^\d]*/) || [''])[0].replace(/[\s\u00a0]+$/, ''), post = pre ? '' : ((c.match(/[^\d]*$/) || [''])[0]);
    var sep = /\d[\s\u00a0\u202f]\d{3}/.test(c) ? ' ' : /\d,\d{3}/.test(c) ? ',' : '';
    var two = /[.,]\d{2}\s*[^\d]*$/.test(c) || Math.abs(diff - Math.round(diff)) > 0.004, n = two ? diff.toFixed(2) : String(Math.round(diff));
    var parts = n.split('.'); parts[0] = parts[0].replace(/\B(?=(\d{3})+$)/g, sep || '');
    return { amount: pre + parts.join('.') + post, pct: Math.round(diff / a * 100) };
  }
  function priceTexts() {
    var r = shopRoot(); if (!r) return null;
    var cur = txt(r.querySelector('.details-product-price__value'));
    /* the struck earlier price and the discount note exist only while the store has a promotion; whatever its kind (a percentage, an
       amount, a sale price), the television shows the shop's own texts and nothing else */
    var old = txt(r.querySelector('.details-product-price-compare__container s, .details-product-price-compare__container del, .details-product-price-compare__price, .product-details__product-price s, .product-details__product-price del'));
    var badge = txt(r.querySelector('.product-details__product-price-discount, .details-product-price-compare__discount'));
    old = old && old !== cur ? old : '';
    return { cur: cur, old: old, badge: badge, save: ddSave(cur, old) };
  }
  function priceSig() { var p = priceTexts(); return p ? p.cur + '|' + p.old + '|' + p.badge : ''; }
  /* what the television shows: nothing before a size, Ecwid's texts after it, a quiet ellipsis while Ecwid is still updating */
  function shop(S) {
    if (!S.size) return null;
    var p = priceTexts(); if (!p || !p.cur) return null;
    if (/^[^\d]*0([.,]0+)?[^\d]*$/.test(p.cur.replace(/[\s\u00a0]/g, ''))) return { cur: '…', old: '', badge: '' };   /* Ecwid is still updating (its base price is zero): never show a zero */
    return p;
  }

  /* ---------- the bag: Ecwid's own button, pressed only by the customer ---------- */
  function shopBagButton() {
    var r = shopRoot(); if (!r) return null;
    var b = r.querySelectorAll('button');
    for (var i = 0; i < b.length; i++) if (/add\s+to\s+(bag|cart)/i.test(txt(b[i]))) return b[i];
    return null;
  }
  function addToBag(sig) {
    push();
    var b = shopBagButton(); if (!b) return false;
    bagAt = Date.now(); addToBag.sig = sig;
    b.click();
    return true;
  }
  function onCart() {
    if (!A || !bagAt || Date.now() - bagAt > 15000) return;
    bagAt = 0; A.S.bagged = addToBag.sig; A.draw();
  }
  function checkout() { if (global.Ecwid && global.Ecwid.openPage) global.Ecwid.openPage('cart'); }

  /* ---------- the long description: still in the page (it is the indexed text), folded under the television ---------- */
  var PAGE_CSS = 'html.ddtv-on .product-details__gallery,html.ddtv-on .product-details__sidebar,html.ddtv-on .details-product-share{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;opacity:0!important;pointer-events:none!important;border:0!important;margin:0!important;padding:0!important}' +
    /* owner, 26 Nov: the row "Home / Store / Collection" with its two arrows and the 100 px the page leaves above it are not needed with the television
       (the site menu and the logo already lead everywhere); the row stays in the page for readers and search engines, only not shown;
       the standard view gives the page back exactly as the shop made it */
    /* owner, 26 Nov: the shop's own product title (a draft name on the test product) is not shown above the television; it stays in the page */
    'html.ddtv-on .product-details__product-title{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;opacity:0!important;pointer-events:none!important;border:0!important;padding:0!important;margin:0!important}' +
    'html.ddtv-on .product-details__top{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;opacity:0!important;pointer-events:none!important;border:0!important;padding:0!important;margin:0!important}' +
    /* owner, 4 Dec (Round LVII): the television stands directly under the site menu, no white strip between them */
    'html.ddtv-on #tile-product-details .ins-tile__wrap{margin-top:0!important}' +
    /* owner, 26 Nov: no peek and no fade ("snow"): folded, the text is simply not shown (it stays in the page); one centred button opens it */
    'html.ddtv-on:not(.ddtv-desc-open) .product-details__description{max-height:0;overflow:hidden;padding:0!important;margin:0!important}' +
    /* owner, 26 Nov: where the two views meet, a short information block says what each is for (so nobody does the choosing twice);
       rounded boxes, no pills; a button is only drawn where it does something; the colours are the television's */
    '.ddtv-info{display:block!important;clear:both!important;float:none!important;box-sizing:border-box!important;max-width:100%!important;margin:18px 0 10px!important;padding:16px 18px!important;border:1px solid #C5DCEB!important;border-left:4px solid #134A70!important;border-radius:14px!important;background:#F4F9FD!important;color:#134A70!important;font:400 15px/1.55 Chillax,"Helvetica Neue",Arial,sans-serif!important}' +
    '.ddtv-info p{margin:0 0 8px!important;color:#134A70!important;font:inherit!important}' +
    '.ddtv-info .ddtv-info__h{margin:0 0 10px!important;font:700 17px/1.3 Chillax,"Helvetica Neue",Arial,sans-serif!important}' +
    '.ddtv-info__g{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))!important;gap:10px!important;margin:0 0 10px!important}' +
    '.ddtv-info__c{margin:0!important;padding:10px 14px!important;border:1px solid #C5DCEB!important;border-radius:12px!important;background:#FFFFFF!important}' +
    '.ddtv-info__c b{display:block;margin:0 0 2px;font-weight:700}' +
    '.ddtv-info__a{display:flex!important;flex-wrap:wrap!important;gap:10px!important;margin:12px 0 0!important}' +
    '.ddtv-btn,.ddtv-fold,#ddtv-back{display:inline-block!important;float:none!important;box-sizing:border-box!important;width:auto!important;max-width:100%!important;margin:0!important;padding:11px 20px!important;border-radius:12px!important;font:700 15px/1.2 Chillax,"Helvetica Neue",Arial,sans-serif!important;text-align:center!important;cursor:pointer!important}' +
    '.ddtv-btn,#ddtv-back{border:1.5px solid #134A70!important;background:#134A70!important;color:#FFFFFF!important}' +
    '.ddtv-btn:hover,#ddtv-back:hover{background:#34617F!important;border-color:#34617F!important}' +
    '.ddtv-fold{border:1.5px solid #34617F!important;background:#FFFFFF!important;color:#134A70!important}' +
    '.ddtv-fold:hover{background:#34617F!important;color:#F4F9FD!important}' +
    'html.ddtv-classic #ddtv-info{display:none!important}' +
    '#ddtv-backbox.ddtv-info{display:flex!important;flex-wrap:wrap!important;align-items:center!important;justify-content:space-between!important;gap:10px 22px!important;margin:6px 0 18px!important;padding:14px 18px!important}#ddtv-backbox .ddtv-sw__t{flex:1 1 360px;min-width:0}#ddtv-backbox .ddtv-sw__t p{margin:0 0 4px!important;line-height:1.5!important}#ddtv-backbox .ddtv-info__a{margin:0!important;flex:0 0 auto}#ddtv-backbox .ddtv-info__h{margin:0 0 4px!important}' +
    /* owner, 26-27 Nov: the gallery of the standard module: dots that can be tapped, and its enlargement (a picture at most 70 % of the screen, no field behind it, a close X; Esc and a tap outside close it) */
    '.dd-gal__dot:focus-visible{outline:2px solid #134A70;outline-offset:2px}' +
    '#ddtv-lb{position:fixed;inset:0;z-index:2147483000;box-sizing:border-box;background:rgba(19,74,112,.96);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-family:Chillax,"Helvetica Neue",Arial,sans-serif}' +
    '#ddtv-lb .ddtv-lb__b{flex:none;position:relative;width:auto;height:auto;max-width:90vw;max-height:82vh;display:flex;align-items:center;justify-content:center;background:none}#ddtv-lb img{display:block;width:auto;height:auto;max-width:90vw;max-height:82vh;object-fit:contain;background:none;-webkit-user-drag:none;user-select:none}#ddtv-lb .ddtv-lb__b.cut img{filter:drop-shadow(0 14px 16px rgba(0,0,0,.45))}#ddtv-lb .ddtv-lb__b.whole img{border-radius:12px}' +
    '#ddtv-lb .ddtv-lb__t{flex:none;color:rgba(244,249,253,.88);font:600 12px/16px Chillax,"Helvetica Neue",Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase}#ddtv-lb .ddtv-lb__d{flex:none;display:flex;justify-content:center;height:15px}' +
    '#ddtv-lb .ddtv-lb__d i{all:unset;box-sizing:content-box;width:7px;height:7px;padding:4px;background:rgba(255,255,255,.42) content-box;border-radius:50%;cursor:pointer}#ddtv-lb .ddtv-lb__d i.on{background-color:#F4F9FD}' +
    '#ddtv-lb button{all:unset;box-sizing:border-box;position:absolute;top:-12px;right:-12px;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:rgba(19,74,112,.86);color:#F4F9FD;cursor:pointer;border:1.5px solid rgba(244,249,253,.5);z-index:2}#ddtv-lb button:hover{background:#F4F9FD;color:#134A70}#ddtv-lb button:focus-visible{outline:2px solid #F4F9FD;outline-offset:2px}' +
    '#ddtv-lb button[data-s="p"],#ddtv-lb button[data-s="n"]{top:50%;margin-top:-23px;right:auto}#ddtv-lb button[data-s="p"]{left:max(12px,env(safe-area-inset-left))}#ddtv-lb button[data-s="n"]{right:max(12px,env(safe-area-inset-right))}' +
    'html.ddtv-on,html.ddtv-on body{overflow-x:hidden}@supports (overflow:clip){html.ddtv-on,html.ddtv-on body{overflow-x:clip}}' +
    '#ddtv-experience{display:block;width:100%;margin:0 0 24px;clear:both}' +
    'html.ddtv-classic #ddtv-experience{display:none}';

  function pageStyle() {
    if (doc.getElementById('ddtv-page-css')) return;
    var st = doc.createElement('style'); st.id = 'ddtv-page-css'; st.textContent = PAGE_CSS; (doc.head || doc.documentElement).appendChild(st);
    /* owner, 26 Nov (iPad): Safari holds back the page's style updates while a stylesheet link added to the head is still loading, so the television stood
       with the shop's top row, sidebar and old description around it until the font host answered. The font is therefore fetched as a print-media link in the
       body (never render-blocking) and switched on when it has arrived; the page's own rules are inline text and do not wait for any network. */
    if (CFG.fontCss && !doc.getElementById('ddtv-font')) { var l = doc.createElement('link'); l.id = 'ddtv-font'; l.rel = 'stylesheet'; l.media = 'print'; l.onload = function () { l.media = 'all'; }; l.href = CFG.fontCss; (doc.body || doc.head || doc.documentElement).appendChild(l); }
  }
  var BOTH = 'Both show the same topper and the same choices, so you only need one of them.';
  function infoHtml(inStd) {
    if (inStd) return '<div class="ddtv-sw__t"><p class="ddtv-info__h">You are in the Classic View</p><p>The full page: every detail, every question in a menu and the drop-down selectors beside the text. Prefer a guided screen? The Interactive View shows the same topper and the same choices.</p></div>';
    var tv = '<div class="ddtv-info__c"><b>Interactive View</b>The guided way: explore the answers and make your choices in one screen.</div>',
        sd = '<div class="ddtv-info__c"><b>Classic View</b>The full page: drop-down selectors beside the text and all the information in menus.</div>';
    return '<p class="ddtv-info__h">You are in the Interactive View</p><div class="ddtv-info__g">' + tv + sd + '</div><p>' + BOTH + '</p>';
  }
  function ensureFold() {
    if (doc.documentElement.classList.contains('ddtv-classic')) return;   // the standard view has its own block and no fold
    var d = doc.querySelector('.product-details__description'); if (!d) return;
    if (infoBox && infoBox.parentNode && infoBox.nextSibling === d) return;
    if (!infoBox) {
      infoBox = doc.createElement('div'); infoBox.id = 'ddtv-info'; infoBox.className = 'ddtv-info'; infoBox.setAttribute('role', 'region'); infoBox.setAttribute('aria-label', 'Two ways to view this topper');
      infoBox.innerHTML = infoHtml(false) + '<div class="ddtv-info__a"></div>';
      var to = doc.createElement('button'); to.type = 'button'; to.className = 'ddtv-btn'; to.id = 'ddtv-to-standard'; to.textContent = 'Open the Classic View'; to.onclick = classic;
      foldBtn = doc.createElement('button'); foldBtn.type = 'button'; foldBtn.className = 'ddtv-fold';
      foldBtn.onclick = function () { var on = doc.documentElement.classList.toggle('ddtv-desc-open'); foldBtn.setAttribute('aria-expanded', String(on)); foldBtn.textContent = on ? 'Fold the description' : 'Read the full description'; if (fallback) inlineApply(true); };
      var a = infoBox.querySelector('.ddtv-info__a'); a.appendChild(to); a.appendChild(foldBtn);
    }
    var open = doc.documentElement.classList.contains('ddtv-desc-open');
    foldBtn.setAttribute('aria-expanded', String(open)); foldBtn.textContent = open ? 'Fold the description' : 'Read the full description';
    d.parentNode.insertBefore(infoBox, d);
  }

  /* the classic view: the shop's own page, the television steps aside; one button brings it back */
  /* Revision 17: while the television is shown, the films of the folded description do not download; the Standard view wakes them */
  function ddHush() {
    if (doc.documentElement.classList.contains('ddtv-classic')) return;
    var v = doc.querySelectorAll('.product-details__description video'), i, j, s;
    for (i = 0; i < v.length; i++) {
      if (v[i].__ddh) continue; v[i].__ddh = 1;
      try { v[i].pause(); } catch (e) { /* not playing */ }
      if (v[i].hasAttribute('autoplay')) { v[i].setAttribute('data-ddtv-autoplay', ''); v[i].removeAttribute('autoplay'); }
      if (v[i].getAttribute('src')) { v[i].setAttribute('data-ddtv-src', v[i].getAttribute('src')); v[i].removeAttribute('src'); }
      s = v[i].querySelectorAll('source[src]'); for (j = 0; j < s.length; j++) { s[j].setAttribute('data-ddtv-src', s[j].getAttribute('src')); s[j].removeAttribute('src'); }
      v[i].setAttribute('preload', 'none'); try { v[i].load(); } catch (e) { /* nothing to stop */ }
    }
  }
  function ddWake() {
    var v = doc.querySelectorAll('.product-details__description video'), i, j, s;
    for (i = 0; i < v.length; i++) {
      if (!v[i].__ddh) continue; v[i].__ddh = 0;
      s = v[i].querySelectorAll('source[data-ddtv-src]'); for (j = 0; j < s.length; j++) s[j].setAttribute('src', s[j].getAttribute('data-ddtv-src'));
      if (v[i].getAttribute('data-ddtv-src')) v[i].setAttribute('src', v[i].getAttribute('data-ddtv-src'));
      v[i].setAttribute('preload', 'metadata');
      if (v[i].hasAttribute('data-ddtv-autoplay')) { v[i].setAttribute('autoplay', ''); v[i].muted = true; }
      try { v[i].load(); if (v[i].autoplay) { var pr = v[i].play(); if (pr && pr.catch) pr.catch(function () {}); } } catch (e) { /* the film stays still */ }
    }
  }
  function classic() {
    try { setTimeout(ddWake, 0); } catch (e) { /* the films are an extra */ }
    if (!host) return; var wasStd = doc.documentElement.classList.contains('ddtv-classic') || !classic.done; classic.done = true;   /* the page's first draw is the start, not a step: no scrolling */
    if (fallback) inlineApply(false);
    doc.documentElement.classList.remove('ddtv-on', 'ddtv-desc-open');
    doc.documentElement.classList.add('ddtv-classic');
    if (infoBox && infoBox.parentNode) infoBox.parentNode.removeChild(infoBox); infoBox = null; foldBtn = null;
    if (!doc.getElementById('ddtv-backbox')) {
      var r = shopRoot(); if (!r) return;
      var bx = doc.createElement('div'); bx.id = 'ddtv-backbox'; bx.className = 'ddtv-info'; bx.setAttribute('role', 'region'); bx.setAttribute('aria-label', 'Two ways to view this topper');
      bx.innerHTML = infoHtml(true) + '<div class="ddtv-info__a"></div>';
      var bk = doc.createElement('button'); bk.id = 'ddtv-back'; bk.type = 'button'; bk.textContent = 'Open the Interactive View'; bk.onclick = tvOn;
      bx.querySelector('.ddtv-info__a').appendChild(bk); r.parentNode.insertBefore(bx, r);
    }
    if (!wasStd) try { global.scrollTo && global.scrollTo(0, Math.max(0, (doc.getElementById('ddtv-backbox').getBoundingClientRect().top + (global.pageYOffset || 0)) - 80)); } catch (e) { /* the page stays where it is */ }
  }
  function tvOn() {
    try { setTimeout(ddHush, 0); } catch (e) { /* the films are an extra */ }
    doc.documentElement.classList.remove('ddtv-classic');
    doc.documentElement.classList.add('ddtv-on');
    var bx = doc.getElementById('ddtv-backbox'); if (bx && bx.parentNode) bx.parentNode.removeChild(bx);
    if (A) { A.S.view = 'tv'; A.draw(); }
    ensureFold();
    try { var hy = host ? host.getBoundingClientRect().top + (global.pageYOffset || 0) : 0; global.scrollTo(0, Math.max(0, hy - 8)); } catch (e) { /* the page stays where it is */ }   /* the Compact Module opens at its own top, wherever the visitor was in the Standard Module */
    /* the television's start-up plays the first time the visitor opens the Compact Module (never in automated browsers or with ?ignite=0) */
    /* Version 3: the start-up animation is not played; the Overview is the start */
  }

  /* The approved design is drawn for the whole width of the screen (its own maximum is 1440 px, centred); the shop's column is
     narrower (1120 px). The television therefore takes the page's full width and the design centres itself, as approved. */
  /* full width (the television spans the whole screen whatever column the shop puts it in). Owner, 27 Nov (iPad): after a choice the television was
     pushed to the right by ~270 px. The old code measured the host against the VIEWPORT (getBoundingClientRect) and only on 'resize'; on an iPad the
     viewport itself moves (the toolbar, the rubber-band bounce, zoom) and the shop re-lays its columns after a choice, so a measurement taken at the
     wrong moment, or never retaken, left the television off-centre. Now the position is taken in DOCUMENT coordinates (the offset chain, which no
     scrolling, bounce or zoom can disturb), it is re-checked whenever the shop's page changes or anything resizes, and the page cannot scroll sideways. */
  function docLeft(el) { var x = 0; for (var e = el; e; e = e.offsetParent) x += e.offsetLeft || 0; return x; }
  function bleed() {
    if (!host || !host.parentNode) return;
    var cw = doc.documentElement.clientWidth || global.innerWidth;
    var cur = parseFloat(host.style.marginLeft) || 0, natural = docLeft(host) - cur;
    var vv = global.visualViewport, r = host.getBoundingClientRect(), sx = global.pageXOffset || 0;
    /* the box measurement is exact to the sub-pixel, but only to be trusted when the viewport is plain (no zoom, no offset) and agrees with the offsets */
    if ((!vv || (Math.abs(vv.scale - 1) < 0.001 && !vv.offsetLeft)) && Math.abs((r.left + sx - cur) - natural) < 2) natural = r.left + sx - cur;
    host.style.maxWidth = 'none';
    if (host.style.width !== cw + 'px') host.style.width = cw + 'px';
    if (Math.abs(-natural - cur) > 0.5) host.style.marginLeft = (-natural) + 'px';
  }
  var onResize = function () { clearTimeout(onResize.t); onResize.t = setTimeout(bleed, 60); };

  /* ---------- mount and unmount (Ecwid swaps product pages without reloading) ---------- */
  function schedule() { if (pending) return; pending = setTimeout(function () { pending = null; try { ddHush(); } catch (e) { /* the films are an extra */ } pull(); ensureFold(); galScan(); loopScan(); stdLive(); bleed(); }, 80); }
  function mount(pid) {
    if (host && doc.body.contains(host)) return host;
    if (isPhone() && !global.__ddtvForceTv) return null;
    var pd = shopRoot(); if (!pd || !pd.parentNode) return null;
    pageStyle();
    /* first of all: from this moment the shop's own top row (the path Home / Store / ..., the title, the 100 px above) is hidden, so the loader's
       hold can pass the job on without a gap and nothing shows while the television is built (on a slow tablet that takes seconds) */
    doc.documentElement.classList.add('ddtv-on');
    try {
    host = doc.createElement('div'); host.id = 'ddtv-experience'; host.setAttribute('data-ddtv', 'tv');
    pd.parentNode.insertBefore(host, pd);
    var R = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    global.__DDBODY(R); global.__DDCERT(R); global.__DDINSIDE(R); global.__DDWAY(R); app = global.__DDTVX_TV(R, {   // the television, built from the approved design
      options: function (role) { var s = ROLE[role] ? selectFor(role) : null; if (!s) return []; var o = [], i, t; for (i = 0; i < s.options.length; i++) { t = txt(s.options[i]); if (!t || s.options[i].disabled || /^please\s+choose/i.test(t) || /contact\s+us/i.test(t)) continue; var b = t.replace(/\s*\([+−-][^)]*\)\s*$/, ''), m = /\(\s*([+−-])\s*([^)]*)\)\s*$/.exec(t), v = m && !/%/.test(m[2]) ? ddNum(m[2]) : NaN; o.push({ text: b, mod: m && v === v ? (m[1] === '+' ? v : -v) : (m ? null : 0), key: role === 'firmness' ? shopKey('firmness', b) : null }); } return o; },
      shop: shop, addToBag: addToBag, checkout: checkout, classic: classic, after: push, stdReady: function () { try { stdLive(true); } catch (e) { /* the drawings are an extra */ } },
      firstTime: function () { return false; },   // Version 3: no start-up animation
      attach: function (api) { A = api; pull.ps = priceSig(); pull(); }
    });
    } catch (err) { unmount(); return null; }   // if the television cannot be built, the shop's page is given back whole
    bleed(); global.addEventListener('resize', onResize); global.addEventListener('orientationchange', onResize);
    if (global.visualViewport) global.visualViewport.addEventListener('resize', onResize);
    if (global.ResizeObserver) { try { ro = new global.ResizeObserver(onResize); ro.observe(doc.documentElement); if (host.parentNode) ro.observe(host.parentNode); } catch (e) { ro = null; } }
    ensureFold();
    mo = new MutationObserver(schedule);
    mo.observe(pd, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'selected', 'disabled'] });
    doc.addEventListener('change', onNativeChange, true); doc.addEventListener('focusin', stdFocus, true); doc.addEventListener('pointerdown', stdFocus, true);
    poll = setInterval(function () { if (!doc.hidden) { keep(); pull(); } }, 1500);
    lastPid = pid;
    galScan(); loopScan();
    keep();
    return host;
  }
  /* the page's state is asserted, not assumed: if the shop's own script ever removes the style or the class while the television is on, it is put back within a moment */
  function keep() {
    var cl = doc.documentElement.classList; if (!host || !A) return;
    if (!doc.getElementById('ddtv-page-css')) pageStyle();
    galScan(); loopScan();
    if (A.S && A.S.view === 'tv' && !cl.contains('ddtv-classic')) {
      if (!cl.contains('ddtv-on')) cl.add('ddtv-on');
      if (!inForce()) { adopt(); fallback = true; }
      if (fallback) inlineApply(true);
    }
  }
  function onNativeChange(e) { if (e.target && e.target.closest && e.target.closest('.details-product-option')) schedule(); }
  function unmount() {
    if (mo) mo.disconnect(); mo = null; clearInterval(poll); poll = null;
    doc.removeEventListener('change', onNativeChange, true); doc.removeEventListener('focusin', stdFocus, true); doc.removeEventListener('pointerdown', stdFocus, true); global.removeEventListener('resize', onResize);
    global.removeEventListener('orientationchange', onResize); if (global.visualViewport) global.visualViewport.removeEventListener('resize', onResize); if (ro) ro.disconnect(); ro = null;
    if (host && host.parentNode) host.parentNode.removeChild(host);
    if (infoBox && infoBox.parentNode) infoBox.parentNode.removeChild(infoBox);
    if (fallback) inlineApply(false); fallback = false;
    host = null; app = null; A = null; foldBtn = null; infoBox = null;
    doc.documentElement.classList.remove('ddtv-on', 'ddtv-desc-open', 'ddtv-classic');
    var bx = doc.getElementById('ddtv-backbox'); if (bx && bx.parentNode) bx.parentNode.removeChild(bx);
  }

  function onPage(page) {
    var pid = page && page.type === 'PRODUCT' ? Number(page.productId) : null;
    if (pid != null && PRODUCTS.indexOf(pid) >= 0) { if (lastPid !== pid) unmount(); var tries = 0; (function go() { if (!mount(pid) && ++tries < 40 && !isPhone()) setTimeout(go, 150); })(); }
    else unmount();
  }
  /* The id of the product page on screen (the class Ecwid puts on it); used when Ecwid announced the page before this file ran. */
  function currentProductId() {
    var n = doc.querySelector('[class*="ecwid-productBrowser-ProductPage-"]');
    var m = n && /ecwid-productBrowser-ProductPage-(\d+)/.exec(String(n.className));
    return m ? Number(m[1]) : null;
  }
  var booted = false;
  function boot() {
    if (booted) return; booted = true;
    var E = global.Ecwid;
    E.OnPageLoaded.add(onPage);
    if (E.OnProductSelectedOptionsChanged) E.OnProductSelectedOptionsChanged.add(function () { schedule(); });
    if (E.OnCartChanged) E.OnCartChanged.add(onCart);
    var id = currentProductId(); if (id == null && global.__ddtvPage) id = Number(global.__ddtvPage.productId);
    if (id != null) onPage({ type: 'PRODUCT', productId: id });
  }
  (function waitEcwid(n) {
    if (global.Ecwid && global.Ecwid.OnPageLoaded) { boot(); return; }
    if (n < 300) setTimeout(function () { waitEcwid(n + 1); }, 100);
  })(0);

  /* the page's rules are checked, not assumed: if the stylesheet is in the page but not in force (a browser that holds style updates), the same rules
     are also given as a constructable sheet, which does not depend on the head */
  var adopted, fallback;   // (declared, not assigned here: boot() above has already mounted and may have set them)
  function inForce() {
    try {
      var t = doc.querySelector('.product-details__top'); if (t) return global.getComputedStyle(t).width === '1px';
      if (infoBox && infoBox.isConnected) return global.getComputedStyle(infoBox).borderLeftWidth === '4px';
    } catch (e) { /* cannot tell: leave it */ }
    return true;
  }
  function adopt() { if (adopted) return; try { var sh = new global.CSSStyleSheet(); sh.replaceSync(PAGE_CSS); doc.adoptedStyleSheets = (doc.adoptedStyleSheets || []).concat([sh]); adopted = true; } catch (e) { /* an older browser: nothing more to try */ } }
  /* insurance by effect, not by cause (owner, 26 Nov, iPad: the television stood with the shop's top row, sidebar and old description around it until
     something made Safari apply the page's rules): if the rules are not in force while the television is on, the same hiding is also written on the elements
     themselves; it is taken back with the classic view and with unmount */
  function inlineApply(on) {
    var each = function (sel, props, set) { var n = doc.querySelectorAll(sel); for (var i = 0; i < n.length; i++) for (var k in props) { if (set) n[i].style.setProperty(k, props[k], 'important'); else n[i].style.removeProperty(k); } };
    each('.product-details__top,.product-details__product-title,.product-details__sidebar,.details-product-share', HIDE, on);
    each('#tile-product-details .ins-tile__wrap', { 'margin-top': '0' }, on);
    each('.product-details__description', { 'max-height': '0', overflow: 'hidden', padding: '0', margin: '0' }, on && !doc.documentElement.classList.contains('ddtv-desc-open'));
  }

  /* ===== the gallery of the standard module (owner, 26 Nov). The module's markup (.dd-gal) is a plain slider that works without script; the engine makes the dots
     tappable, adds the arrows and a mouse drag, and opens the picture large (a lightbox) with a close button, Esc and a tap outside. ===== */
  var lb, lbKey, lbFrom;
  function lbClose() {
    if (!lb) return; if (lb.parentNode) lb.parentNode.removeChild(lb); lb = null; doc.removeEventListener('keydown', lbKey, true); doc.documentElement.style.overflow = '';
    if (lbFrom && lbFrom.focus) try { lbFrom.focus({ preventScroll: true }); } catch (e) { /* none */ } lbFrom = null;
  }
  function lbShow(items, i, from) {
    i = (i + items.length) % items.length; var it = items[i]; lbFrom = from || lbFrom;
    if (!lb) {
      lb = doc.createElement('div'); lb.id = 'ddtv-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Picture');
      lb.addEventListener('click', function (e) { var t = e.target.closest ? e.target.closest('button,i') : null; if (t) { var ds = t.getAttribute('data-s'); if (ds === 'p') lbShow(items, lb.__i - 1); else if (ds === 'n') lbShow(items, lb.__i + 1); else if (t.tagName === 'BUTTON') lbClose(); else lbShow(items, +t.getAttribute('data-i')); return; } if (e.target === lb || (e.target.classList && e.target.classList.contains('ddtv-lb__b'))) lbClose(); });
      var sx = null; lb.addEventListener('pointerdown', function (e) { sx = e.clientX; }); lb.addEventListener('pointerup', function (e) { if (sx == null) return; var dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 60) lbShow(items, lb.__i + (dx < 0 ? 1 : -1)); });
      lbKey = function (e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); lbClose(); } else if (e.key === 'ArrowRight') { e.preventDefault(); lbShow(items, lb.__i + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); lbShow(items, lb.__i - 1); } };
      doc.addEventListener('keydown', lbKey, true); doc.documentElement.style.overflow = 'hidden'; (doc.body || doc.documentElement).appendChild(lb);
    }
    lb.__i = i; var dots = ''; for (var k = 0; k < items.length; k++) dots += '<i data-i="' + k + '"' + (k === i ? ' class="on"' : '') + '></i>';
    lb.innerHTML = '<div class="ddtv-lb__b' + (it.cut ? ' cut' : ' whole') + '"><img alt=""><button type="button" data-s="x" aria-label="Close the picture">' + AX + '</button></div><div class="ddtv-lb__t"></div><div class="ddtv-lb__d">' + dots + '</div>' + (items.length > 1 ? '<button type="button" data-s="p" aria-label="Previous picture">' + AP + '</button><button type="button" data-s="n" aria-label="Next picture">' + AN + '</button>' : '');
    lb.querySelector('img').src = it.url; lb.querySelector('img').setAttribute('alt', it.alt || ''); lb.querySelector('.ddtv-lb__t').textContent = it.label || '';
    var c = lb.querySelector('button'); if (c && c.focus) try { c.focus({ preventScroll: true }); } catch (e) { /* none */ }
  }
  function galWire(g) {
    var v = g.querySelector('.dd-gal__v'); if (!v) return; g.setAttribute('data-ddg', '1');
    var sl = v.querySelectorAll('.dd-gal__s'), dots = g.querySelectorAll('.dd-gal__dot'), n = sl.length, raf = 0, drag = null, moved = false, cur = 0;
    var items = []; for (var k = 0; k < n; k++) { var im = sl[k].querySelector('img'); items.push({ url: im ? (im.currentSrc || im.src) : '', alt: im ? im.getAttribute('alt') : '', label: g.getAttribute('data-label') || '', cut: /\bdd-cut\b/.test(sl[k].className) }); }
    var show = function (i) { cur = i; for (var d = 0; d < dots.length; d++) dots[d].className = 'dd-gal__dot' + (d === i ? ' on' : ''); };
    var go = function (i, smooth) { i = Math.max(0, Math.min(n - 1, i)); v.scrollTo({ left: i * v.clientWidth, behavior: smooth ? 'smooth' : 'auto' }); show(i); };
    show(0);
    for (var d = 0; d < dots.length; d++) (function (d2) { dots[d2].setAttribute('role', 'button'); dots[d2].setAttribute('tabindex', '0'); dots[d2].setAttribute('aria-label', 'Picture ' + (d2 + 1) + ' of ' + n); dots[d2].addEventListener('click', function () { go(d2, true); }); dots[d2].addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(d2, true); } }); })(d);
    g.removeAttribute('aria-hidden'); var dw = g.querySelector('.dd-gal__d'); if (dw) dw.removeAttribute('aria-hidden');
    v.addEventListener('scroll', function () { if (raf) return; raf = global.requestAnimationFrame(function () { raf = 0; var i = Math.max(0, Math.min(n - 1, Math.round(v.scrollLeft / (v.clientWidth || 1)))); if (i !== cur) show(i); }); });
    v.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button !== 0) return; drag = { x: e.clientX, s: v.scrollLeft, i: cur }; moved = false; });
    v.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x; if (!moved && Math.abs(dx) > 5) { moved = true; v.className += ' dd-drag'; try { v.setPointerCapture(e.pointerId); } catch (x) { /* none */ } } if (moved) v.scrollLeft = drag.s - dx; });
    var end = function (e) { if (!drag) return; var dd = drag, dx = e.clientX - dd.x; drag = null; v.__moved = moved; if (!moved) return; v.className = v.className.replace(/\s*dd-drag/, ''); var t = Math.round(v.scrollLeft / (v.clientWidth || 1)); if (t === dd.i && Math.abs(dx) > 40) t = dd.i + (dx < 0 ? 1 : -1); go(t, true); };
    v.addEventListener('pointerup', end); v.addEventListener('pointercancel', end);
    v.addEventListener('click', function (e) { if (v.__moved) { v.__moved = false; return; } var s = e.target.closest ? e.target.closest('.dd-gal__s') : null; if (!s) return; if (e.target.closest('summary')) e.preventDefault(); var i = 0; while ((s = s.previousElementSibling)) i++; lbShow(items, i, e.target); });
  }
  /* ===== Revision 04: THE LIVE LAYER OF THE STANDARD MODULE. The shop's description holds the text; the television (already on the page)
     fills its drawings and pickers, keeps them in step with the shop's own dropdowns, and, when the customer opens a dropdown beside the text,
     brings the topic of that choice into view. A picker never orders anything: it sets the shop's dropdown, as the customer would. ===== */
  var stdFam = null, stdSig = '';
  var STD_SEC = { size: 'bp-size', depth: 'bp-height', firmness: 'bp-firmness', cover: 'bp-covers' };

  /* ===== Revision 08: THE GUIDED SELECTION. The television guides the visitor from one choice to the next; so does the Standard Module.
     Whatever the visitor chooses first (a picker beside the text, or the shop's own dropdown), the next choice still to make opens,
     comes into view and is marked "Step n of 4". When the four choices are made, the page leads to Add to Bag. Nothing is ordered: the
     visitor presses Add to Bag. ===== */
  var STD_ORDER = ['size','depth','cover'];
  var STD_ASK = { size: 'Choose your size', depth: 'Choose your depth', firmness: 'Choose your firmness', cover: 'Choose your cover' };
  function stdClearNext() { var o = doc.querySelectorAll('.dd-next'); for (var i = 0; i < o.length; i++) { o[i].classList.remove('dd-next'); o[i].removeAttribute('data-dd-step'); } }
  /* Owner, 7 Dec: selecting is a PROCESS first, automation second. While the customer chooses (focus on the shop's dropdown, or a card of the module), the module shows the place of that
     choice; when the choice is confirmed the chosen card winks once (a confirmation); only after that does the page move on to the next choice. */
  function stdRoleOf(sel) {
    var o = sel && sel.closest ? sel.closest('.details-product-option') : null; if (!o) return null;
    var t = txt(o.querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label'));
    for (var r in ROLE) if (ROLE[r].test(t)) return r; return null;
  }
  function stdFlash(role) {
    var c = role ? doc.querySelector('#bp-top [data-pk="' + role + '"][aria-pressed="true"]') : null; if (!c) return null;
    c.classList.remove('dd-flash'); void c.offsetWidth; c.classList.add('dd-flash'); clearTimeout(c.__fl); c.__fl = setTimeout(function () { c.classList.remove('dd-flash'); }, 1500); return c;
  }
  function stdAdvance(e) {
    if (!doc.documentElement.classList.contains('ddtv-classic') || !stdTop()) return;
    var o = e && e.target && e.target.closest ? e.target.closest('.details-product-option') : null; if (!o) return;
    var role = stdRoleOf(e.target);
    clearTimeout(stdAdvance.t); clearTimeout(stdAdvance.n); clearTimeout(stdAdvance.r);
    stdAdvance.t = setTimeout(function () {      // after the television has caught up with the shop's choice: first the confirmation, here, at the place of the choice
      var c = stdFlash(role), sec = role ? doc.getElementById(STD_SEC[role]) : null;
      if (c && sec) { stdOpen(sec); var rc = c.getBoundingClientRect(), vh = global.innerHeight || 800; if (rc.top < stdOff() || rc.bottom > vh - 10) stdScrollTo(sec); }
      stdAdvance.n = setTimeout(function () {    // then, once the customer has seen it, the next step
        var shop = readShop(), done = 0, next = null, r;
        for (var i = 0; i < STD_ORDER.length; i++) { r = STD_ORDER[i]; if (shop[r]) done++; else if (!next) next = r; }
        stdClearNext(); try { stdOrder(); } catch (x) { /* extra */ }
        if (next) {
          var el = doc.getElementById(STD_SEC[next]); if (!el) return;
          el.classList.add('dd-next'); el.setAttribute('data-dd-step', 'Next: ' + STD_ASK[next] + ' · ' + done + ' of ' + STD_ORDER.length + ' chosen');
          stdOpen(el); stdScrollTo(el); stdHit(el);
          // on a tablet the native picker closes after the choice and the page may be put back where it was; once the picker has gone, make sure the next topic is really in view
          try { if (e.target && e.target.blur) e.target.blur(); } catch (x) { /* extra */ }
          stdAdvance.r = setTimeout(function () { var rc2 = el.getBoundingClientRect(), vh2 = global.innerHeight || 800; if (rc2.top < stdOff() - 6 || rc2.top > vh2 * 0.45) stdScrollTo(el); }, 650);
        } else {
          var bag = doc.getElementById('ddtv-order') || doc.querySelector('.details-product-purchase__add-to-bag') || doc.querySelector('.details-product-purchase');
          if (bag) { try { bag.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (x) { bag.scrollIntoView(); } stdHit(bag); }
        }
      }, 1100);
    }, 260);
  }

  /* ===== Revision 09: YOUR ORDER. When every choice of the shop is made, the shop's own Add to Bag turns green and a short card under it says that the
     order is ready for Checkout and Place Your Order. Until then a quiet line says what is still to choose. Nothing is pressed or ordered here:
     the customer presses Add to Bag. ===== */
  var DDO_CSS = 'button.dd-ready{background:#134A70!important;color:#fff!important;border-color:#fff!important;box-shadow:0 0 0 3px #fff,0 0 0 6px #134A70!important;animation:ddoGlow 1.7s ease-out 1}' +
    'button.dd-ready:hover,button.dd-ready:focus-visible{background:#34617F!important;color:#fff!important}button.dd-ready .form-control__button-text::before{content:"\\2713\\00a0"}' +
    '@keyframes ddoGlow{0%{box-shadow:0 0 0 3px #fff,0 0 0 3px #134A70}45%{box-shadow:0 0 0 3px #fff,0 0 0 13px rgba(19,74,112,.28)}100%{box-shadow:0 0 0 3px #fff,0 0 0 6px #134A70}}' +
    '#ddtv-order{margin:12px 0 0;font-family:inherit;color:#134A70}#ddtv-order .ddo__c{background:#fff;border:1.5px solid #134A70;border-radius:12px;padding:12px 14px;box-shadow:0 6px 18px rgba(19,74,112,.10)}' +
    '#ddtv-order .ddo__h{display:flex;gap:10px;align-items:flex-start}#ddtv-order .ddo__t{flex:none;width:26px;height:26px;border-radius:8px;background:#134A70;color:#fff;display:grid;place-items:center}' +
    '#ddtv-order b{display:block;font-size:16px;font-weight:600;line-height:1.25;letter-spacing:.005em}#ddtv-order p{margin:3px 0 0;font-size:14px;font-weight:400;line-height:1.45;color:#34617F}#ddtv-order p strong{font-weight:700}' +
    '#ddtv-order .ddo__p{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:10px 0 0;padding-top:9px;border-top:1px solid #DCECF7}#ddtv-order .ddo__p span{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#34617F;margin-right:auto}#ddtv-order .ddo__p s{font-size:14px;font-weight:500;color:#34617F}#ddtv-order .ddo__p b{display:inline;font-size:22px;font-weight:700;color:#134A70}#ddtv-order .ddo__s{margin:4px 0 0;font-size:13px;color:#34617F}#ddtv-order .ddo__s strong{color:#34617F}' +
    '#ddtv-order ol{list-style:none;display:flex;gap:6px;margin:11px 0 0;padding:0}#ddtv-order li{flex:1 1 0;min-width:0;text-align:center;padding:6px 4px;border-radius:8px;border:1.5px solid #C5DCEB;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#34617F;background:#fff;line-height:1.2}' +
    '#ddtv-order li.on{background:#134A70;border-color:#134A70;color:#fff}#ddtv-order .ddo__hint{margin:0;font-size:13px;font-weight:500;color:#34617F}' +
    '@media (prefers-reduced-motion:reduce){button.dd-ready{animation:none}}';
  function ddEsc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var DDO_WORDS = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
  function stdOrder() {
    var old = doc.getElementById('ddtv-order'), btn = doc.documentElement.classList.contains('ddtv-classic') ? shopBagButton() : null;
    if (!btn) { if (old && old.parentNode) old.parentNode.removeChild(old); return; }
    if (!doc.getElementById('ddtv-order-css')) { var st = doc.createElement('style'); st.id = 'ddtv-order-css'; st.textContent = DDO_CSS; (doc.head || doc.documentElement).appendChild(st); }
    var r = shopRoot(), os = r ? r.querySelectorAll('.details-product-option') : [], n = 0, done = 0, miss = [], i, o, s, ok, t;
    for (i = 0; i < os.length; i++) {
      o = os[i]; s = o.querySelector('select');
      if (s) ok = !!chosenText(s); else if (o.querySelector('input[type=radio]')) ok = !!o.querySelector('input[type=radio]:checked'); else continue;
      n++; if (ok) done++; else { t = txt(o.querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label')); miss.push(t.charAt(0).toUpperCase() + t.slice(1).toLowerCase()); }
    }
    var ready = n > 0 && !miss.length, h = '', pt = ready ? priceTexts() : null, pr = '';
    if (pt && pt.cur) pr = '<div class="ddo__p"><span>Your price</span>' + (pt.old ? '<s>' + ddEsc(pt.old) + '</s>' : '') + '<b>' + ddEsc(pt.cur) + '</b></div>' + (pt.old ? '<p class="ddo__s">' + (pt.save ? '<strong>You save ' + ddEsc(pt.save.amount) + ' (' + pt.save.pct + '%)</strong>' : '<strong>Promotion applied</strong>') + (!pt.save && pt.badge ? ' &middot; ' + ddEsc(pt.badge) : '') + '. The discount is already in this price.</p>' : '');
    btn.classList.toggle('dd-ready', ready);
    if (ready) h = '<div class="ddo__c"><div class="ddo__h"><span class="ddo__t" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><div><b>Your Custom Made Topper</b><p>All ' + (DDO_WORDS[n] || n) + ' choices are made, and we make it to them. Press <strong>Add to Bag</strong>, then go on to Checkout and Place Your Order.</p></div></div>' + pr + '<ol aria-label="Your order, step by step"><li class="on">Choices</li><li>Add to Bag</li><li>Checkout</li><li>Place order</li></ol></div>';
    else if (done) h = '<p class="ddo__hint">Still to choose: ' + miss.join(' &middot; ') + '</p>';
    if (!h) { if (old && old.parentNode) old.parentNode.removeChild(old); return; }
    if (!old) { old = doc.createElement('div'); old.id = 'ddtv-order'; old.setAttribute('role', 'status'); old.setAttribute('aria-live', 'polite'); }
    var anchor = btn.closest('.details-product-purchase__add-to-bag') || btn;
    if (old.previousElementSibling !== anchor) anchor.insertAdjacentElement('afterend', old);
    if (old.__h !== h) { old.__h = h; old.innerHTML = h; }
  }
  function stdTop() { return doc.getElementById('bp-top'); }
  /* Owner, 7 Dec: the shop prices each size as a whole, so its list shows every size as "(+£797)", which reads as a fee. In the Standard Module the list shows the size alone;
     the real price is in the price line above and in the order card. Display only: the option's value, and the shop's own price, are not touched. */
  var STD_FEE = /\s*\(\s*[+\-\u2212]\s*£\s*[\d.,\s\u00a0]+\)\s*$/;
  function stdTidySizes() {
    var sel = selectFor('size'); if (!sel) return;
    for (var i = 0; i < sel.options.length; i++) { var o = sel.options[i], t = o.textContent || '';
      if (STD_FEE.test(t)) { if (!o.hasAttribute('data-dd-raw')) o.setAttribute('data-dd-raw', t); o.textContent = t.replace(STD_FEE, ''); } }
  }
  function stdHome() {
    if (!doc.documentElement.classList.contains('ddtv-classic')) return;
    var top = stdTop(); if (!top) return; var bar = top.querySelector('#bdp-bar,#bp-bar') || doc.getElementById('bdp-bar') || doc.getElementById('bp-bar'); if (!bar) return;
    if (!doc.getElementById('ddhome-css')) {
      var st = doc.createElement('style'); st.id = 'ddhome-css';
      st.textContent = '#bdp-bar a.bdp-home,#bp-bar a.bdp-home{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:27px;padding:0 10px;border-radius:8px;font-weight:600;background:var(--lime);border-color:var(--lime);color:#2C2A1E!important}#bdp-bar a.bdp-home svg,#bp-bar a.bdp-home svg{width:18px;height:18px}.dd-title[data-dd-home]{cursor:pointer}.dd-title[data-dd-home]:hover{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:6px}';
      doc.head.appendChild(st);
    }
    if (!bar.querySelector('.bdp-home')) {
      var h = doc.createElement('a'); h.className = 'bdp-home'; h.href = '#' + top.id; h.setAttribute('data-dd-home', '1'); h.setAttribute('aria-label', 'Back to Overview: the start of the Interactive View');
      h.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 11.4L12 4.2l8.4 7.2" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.2 10v9h4.1v-5.2h3.4V19h4.1v-9" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      h.innerHTML += '<span>Back to Overview</span>'; bar.insertBefore(h, bar.firstChild);
      var up = bar.querySelector('.bdp-up,.bp-up'); if (up) { up.textContent = '\u2191 Top'; h.style.setProperty('color', getComputedStyle(up).color, 'important'); }
    }
    var t = top.querySelector('.dd-title');
    if (t && !t.hasAttribute('data-dd-home')) {
      t.setAttribute('data-dd-home', '1'); t.setAttribute('role', 'link'); t.setAttribute('tabindex', '0'); t.title = 'Open the Interactive View';
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); t.click(); } });
    }
  }
  function stdLive(force) {
    try { stdHome(); } catch (e) { /* the Home icon is an extra */ }
    try { stdOrder(); } catch (e) { /* the order card is an extra */ }
    if (!doc.documentElement.classList.contains('ddtv-classic')) return;   /* Revision 17: the Standard Module's live layer works only while it is open */
    var top = stdTop(); if (!top || !A || !A.art || !A.pick) return;
    if (!top.__ddw) { top.__ddw = 1; top.addEventListener('click', stdClick); doc.addEventListener('change', stdAdvance, true); doc.addEventListener('wheel', stdStop, { passive: true }); doc.addEventListener('touchmove', stdStop, { passive: true }); }
    top.classList.add('dd-live');
    stdTidySizes();
    var sig = JSON.stringify(readShop()) + '|' + stdFam;
    if (!force && sig === stdSig && top.__ddd) return; stdSig = sig; top.__ddd = 1;
    var a = top.querySelectorAll('[data-dd-art]'), i, h;
    for (i = 0; i < a.length; i++) { try { h = A.art(a[i].getAttribute('data-dd-art')); } catch (e) { h = ''; } if (h) { a[i].innerHTML = h; a[i].classList.add('on'); } }
    var p = top.querySelectorAll('[data-dd-pick]');
    for (i = 0; i < p.length; i++) { try { h = A.pick(p[i].getAttribute('data-dd-pick'), { fam: stdFam }); } catch (e) { h = ''; } if (h) { p[i].innerHTML = h; p[i].classList.add('on'); } }
    // the firmness calculator (Round LXIV): built and wired ONCE, so that typing and sliding are never interrupted by a redraw; afterwards it only follows the shared body
    var c = top.querySelectorAll('[data-dd-calc]');
    for (i = 0; i < c.length; i++) { try { if (!A.calc) break;
      if (!c[i].__ddc) { h = A.calc('html'); if (!h) continue; c[i].innerHTML = h; c[i].classList.add('on'); c[i].__ddc = 1; A.calc('wire', c[i]); }
      A.calc('sync', c[i]); } catch (e) { /* the calculator is an extra: the pickers below keep working without it */ } }
  }
  function setNative(r, k) {
    var sel = selectFor(r); if (!sel) return false;
    for (var i = 0; i < sel.options.length; i++) if (shopKey(r, txt(sel.options[i])) === k && !sel.options[i].disabled) { if (sel.selectedIndex !== i) { sel.selectedIndex = i; fire(sel, 'input'); fire(sel, 'change'); } return true; }
    return false;
  }
  function stdOff() { var b = doc.getElementById('bp-bar'); return (b ? b.offsetHeight : 0) + 18; }
  function stdScrollTo(el) { if (!el) return; var y = el.getBoundingClientRect().top + (global.pageYOffset || 0) - stdOff(); try { global.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); } catch (e) { global.scrollTo(0, Math.max(0, y)); } }
  function stdOpen(el) { for (var e = el; e && e !== doc.body; e = e.parentNode) if (e.tagName === 'DETAILS') e.open = true;
    if (el && el.classList && el.classList.contains('bp-tw')) { var dd = el.querySelector(':scope > details'); if (dd) dd.open = true; } }   // Revision 07: a preview card (film or photograph) sits outside its section; opening the card's id opens the section below it
  function stdStop() { clearTimeout(stdAdvance.n); clearTimeout(stdAdvance.r); }   // the customer is steering: a pending step forward must not take the page back
  function stdJump(id) { var el = doc.getElementById(id); if (!el) return; stdStop(); stdOpen(el); stdScrollTo(el); stdHit(el); }
  function stdHit(el) { el.classList.add('dd-hit'); clearTimeout(el.__hit); el.__hit = setTimeout(function () { el.classList.remove('dd-hit'); }, 1700); }
  function stdClick(e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-pk],[data-dd-jump],[data-dd-top],[data-dd-compact],[data-dd-home],[data-dd-yt]') : null; if (!t) return;
    if (t.hasAttribute('data-dd-jump')) { e.preventDefault(); stdJump(t.getAttribute('data-dd-jump')); return; }
    if (t.hasAttribute('data-dd-top')) { e.preventDefault(); stdScrollTo(doc.getElementById('bp-top-head')); return; }
    if (t.hasAttribute('data-dd-compact')) { e.preventDefault(); tvOn(); return; }
    if (t.hasAttribute('data-dd-home')) { e.preventDefault(); tvOn(); try { if (A && A.go) A.go({ k: 'home' }); } catch (er) { /* the television stays where it is */ } return; }
    if (t.hasAttribute('data-dd-yt')) {   // Revision 07: the full film loads only now, in the privacy-enhanced player; the plain YouTube link stays under it in case the shop blocks embedded players
      e.preventDefault(); var yid = t.getAttribute('data-dd-yt'), yb = doc.createElement('div'); yb.className = 'bp-ytp';
      yb.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + yid + '?autoplay=1&rel=0&playsinline=1" title="The full film" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><a href="https://www.youtube.com/watch?v=' + yid + '" target="_blank" rel="noopener">Open the film on YouTube</a>';
      t.parentNode.replaceChild(yb, t); return;
    }
    var r = t.getAttribute('data-pk'), k = t.getAttribute('data-k');
    if (r === 'fam') { stdFam = k; stdLive(true); return; }
    if (setNative(r, k)) schedule();
  }
  /* the customer opens a dropdown beside the text: the topic of that choice comes into view, open, and answers the choice being made */
  function stdFocus(e) {
    if (!doc.documentElement.classList.contains('ddtv-classic')) return;
    var o = e.target && e.target.closest ? e.target.closest('.details-product-option') : null; if (!o || !stdTop()) return;
    var t = txt(o.querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label'));
    for (var r in ROLE) if (ROLE[r].test(t)) {
      var el = doc.getElementById(STD_SEC[r]); if (!el) return;
      if (stdFocus.r === r && Date.now() - stdFocus.t < 1500) return; stdFocus.r = r; stdFocus.t = Date.now();
      stdOpen(el); var rc = el.getBoundingClientRect(), vh = global.innerHeight || 800;
      if (rc.top < stdOff() - 4 || rc.top > vh * 0.4) stdScrollTo(el);
      stdHit(el); return;
    }
  }
  function galScan() { var g = doc.querySelectorAll('.dd-gal:not([data-ddg])'); for (var i = 0; i < g.length; i++) { try { galWire(g[i]); } catch (e) { g[i].setAttribute('data-ddg', 'x'); } } }
  /* Films of the Standard Module (owner, 6 Dec): the short film of a topic and the preview at the top only play, in their own frame, while they are on screen.
     They never open: no controls, no big-screen button. Nothing is downloaded until the frame comes near the screen; with "reduce motion" on, the first picture is shown and nothing moves. */
  var loopIO = null, calmMotion = false; try { calmMotion = !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
  function loopPlay(v, on) {
    try {
      if (on) { if (!v.getAttribute('src') && v.getAttribute('data-src')) v.setAttribute('src', v.getAttribute('data-src') + (calmMotion ? '#t=0.4' : ''));
        if (!calmMotion) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
      else if (v.getAttribute('src')) v.pause();
    } catch (e) {}
  }
  function loopScan() {
    var vs = doc.querySelectorAll('video.dd-loop:not([data-ddl])'); if (!vs.length) return;
    for (var i = 0; i < vs.length; i++) { var v = vs[i]; v.setAttribute('data-ddl', '1'); v.muted = true;
      if (global.IntersectionObserver) { if (!loopIO) loopIO = new global.IntersectionObserver(function (es) { for (var j = 0; j < es.length; j++) loopPlay(es[j].target, es[j].isIntersecting); }, { rootMargin: '160px 0px' }); loopIO.observe(v); }
      else loopPlay(v, true); }
  }

  /* ?ddtv=debug (kept for the tab, ?ddtv=nodebug ends it): a small read-out in the corner with what the page is doing, for a screenshot from a device that cannot be inspected */
  (function debugPanel() {
    var q = global.location.search, on = false;
    try { if (/[?&]ddtv=debug\b/.test(q)) global.sessionStorage.setItem('ddtvDebug', '1'); if (/[?&]ddtv=nodebug\b/.test(q)) global.sessionStorage.removeItem('ddtvDebug'); on = global.sessionStorage.getItem('ddtvDebug') === '1'; } catch (e) { on = /[?&]ddtv=debug\b/.test(q); }
    if (!on) return;
    var b = doc.createElement('pre'); b.id = 'ddtv-debug';
    b.setAttribute('style', 'position:fixed;left:6px;bottom:6px;z-index:2147483647;margin:0;padding:6px 8px;max-width:94vw;background:rgba(0,0,0,.82);color:#9f9;font:11px/1.35 Menlo,monospace;white-space:pre-wrap;pointer-events:none;border-radius:6px');
    var vis = function (sel) { var e = doc.querySelector(sel); if (!e) return '-'; var r = e.getBoundingClientRect(), cs = global.getComputedStyle(e); return (r.width > 2 && r.height > 2 && cs.visibility !== 'hidden' && cs.opacity !== '0') ? 'SHOWN ' + Math.round(r.height) : 'hidden'; };
    setInterval(function () {
      if (!b.parentNode) (doc.body || doc.documentElement).appendChild(b);
      var f = doc.getElementById('ddtv-font'), pc = doc.getElementById('ddtv-page-css'), e = doc.getElementById('ddtv-early'), h = doc.getElementById('ddtv-experience');
      b.textContent = 'ddtv ' + (CFG.version || 'dev') + '  t=' + Math.round(global.performance ? global.performance.now() : 0) + ' ms  ' + global.innerWidth + 'x' + global.innerHeight + ' screen ' + (global.screen && global.screen.width) + 'x' + (global.screen && global.screen.height) + '\n' +
        'html: ' + doc.documentElement.className.replace(/\s+/g, ' ') + '\n' +
        'page css: ' + (pc ? (pc.sheet ? pc.sheet.cssRules.length + ' rules' : 'NO SHEET') : 'MISSING') + '  in force: ' + (infoBox ? inForce() : 'n/a') + '  adopted: ' + adopted + '  inline: ' + fallback + '  early: ' + (e ? 'yes' : 'no') + '\n' +
        'font link: ' + (f ? 'media=' + f.media + (f.sheet ? ' loaded' : ' loading') : 'none') + '  fonts: ' + (doc.fonts ? doc.fonts.status : '?') + '\n' +
        'top row: ' + vis('.product-details__top') + '   title: ' + vis('.product-details__product-title') + '\n' +
        'sidebar: ' + vis('.product-details__sidebar') + '   description: ' + vis('.product-details__description') + '\n' +
        'host: ' + (h ? Math.round(h.getBoundingClientRect().height) : 'none') + '  A: ' + (A ? 'set' : 'null') + '  view: ' + (A && A.S ? A.S.view : '-') + '  hidden: ' + doc.hidden;
    }, 700);
  })();

  global.DDTVX = {
    version: CFG.version || 'dev', mount: mount, unmount: unmount, pull: pull, push: push,
    state: function () { return { shop: readShop(), tv: A ? ROLES.reduce(function (o, r) { o[r] = tvKey(r, A.S); return o; }, {}) : null, price: priceTexts(), mounted: !!host } },
    _test: { shopKey: shopKey, onPage: onPage, isPhone: isPhone, currentProductId: currentProductId }
  };
})(window, document);
