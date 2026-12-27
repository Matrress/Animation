# Custom Made

The owner's decision of 26 December 2026: every mattress and topper is Custom Made, and the customer sees it wherever they meet the order, said with pride and without covering anything else.

| Where | What it says |
|---|---|
| Name of the product in the shop (lists, bag, checkout, order) and the page title | "Custom Made" (`words.py`) |
| Interactive View | a mark above the title, the line under the name, "Your Selection", the steps, the review ("Your Custom Made Mattress") |
| Classic View | beside the name; "Our Models" groups |
| Shop column, every screen, phones included | "Custom Made for You" above the choices; one line above Add to Bag that changes when every choice is made (`src/assist.js`) |

`apply.py` makes exact, counted replacements on a finished page, after the bridge; `bridge/make.sh` calls it. `test/custom.cjs` checks it on three screens, with the choices and the price.
The shop's label "In stock" reads "Made to order" on these twelve pages (`src/assist.js`, on the page only: the shop's stock settings are as they were, and "Out of stock" would still show). `test/label.cjs` checks it, pillows included.
Pillows are not Custom Made: they have `pillows/src/case.js`. Prices, bag and checkout are not touched. Seven addresses followed the new names (644846882, 644897086, 644988233, 645573429, 647618428, 775209252, 876311857: the shop makes them from the name); the old ones answer with a permanent redirect (301) and the new ones are canonical. The other five have their own fixed address.
The Ambient topper has no Interactive View: on a computer it carries the name and the statement on its page, on a phone the small layer too.

## Live since 26 December 2026
Media: divine-siteground-bridge pull request 194. The same release brought the pillows with or without a case; in five of them the shop's option is now "Pillow Case" with "Without a Case (Pillow Only)", same prices.
Way back: restore the backups below on the server (`ecwid_catalog_restore` for the last column).

| Product | Live description, sha256 | Television | Page before | Name, title or options before (catalog backup) |
|---|---|---|---|---|
| 831592302 | `b295fb142a4d17f9` | botanic-tv-a3daa682b0a4954678b7.js | `product-831592302-90d82aa3a8b875b148c4f354.json` | `18d42f41ae9b2721ba1cb74bfaf21da0` |
| 775209252 | `7c3d6216c4468a48` | botanic-dual-plush-tv-c5666aa44188dcb791f2.js | `product-775209252-da77dccadaeb81c121445d75.json` | `461264e526e3f0dce4aab8f6af021475` |
| 644897086 | `fc738bde264a7709` | bio-comfort-tv-834eb0b1f0f051a2ee09.js | `product-644897086-d857935e17c37da5a674b8b0.json` | `713c866ce2fdcf94b3c01c02df9616f1` |
| 775209253 | `1c40675b1a90570e` | bio-comfort-dual-plush-tv-c4b84fd6d2bf4fc2475e.js | `product-775209253-15a6f35a5fe369254da274fd.json` | `7ffd74613ad0254b0961d03e39ab8256` |
| 644846882 | `1e13334a80fcb241` | orthopaedic-tv-73ec3030d194de749093.js | `product-644846882-77e8d25a067eb0eb36bf09e1.json` | `6cbcab13a54135a6a9bf4dbd8810a92a` |
| 644710849 | `bbd49e74a514fca4` | ambient-tv-dac48ad3d2aa620788d7.js | `product-644710849-328ecebe20e4d9cbe5304f9a.json` | `a96c470735321e04da0bfff91272f46d` |
| 830495507 | `ce79ca76f0ad0087` | partners-tv-9d0bbcc4981c48484968.js | `product-830495507-aeb7a5d7b2e8b2e4cfb5c23b.json` | `fd6b4ed46cd6deffe6da950e0a7c2f45` |
| 876311857 | `97a402353718dbe8` | baby-tv-a5a2df388378bca30960.js | `product-876311857-84d1932e31978c5f10f4c1d7.json` | `983309f01a7f0490aeaf8d76b949b3f3` |
| 647618428 | `e53be89021712eb1` | bio-support-tv-9e9ee01a5d2e4d3f7e39.js | `product-647618428-4fd0d9b22bd734f17fc63f63.json` | `dad30864225686ed4878f50605880d11` |
| 644988233 | `f5a1e0e6d4cd5560` | bio-support-dual-tv-0d75f07d7a46ef819875.js | `product-644988233-5544430d6fa2ade4fa18faa9.json` | `5f8ffd4eee8f1979b9ce4af175de1b74` |
| 830537767 | `9be9544f6e9fffff` | partners-topper-tv-df9ba228dd13c49b5e5f.js | `product-830537767-edd29a57e8103b8c21762b05.json` | `0391086e94f10bfebf60303a660f3b82` |
| 645573429 | `4ae255fc9e0dce10` | Classic View only | `product-645573429-c83d4eaab3b894fce41a6331.json` | `03bebaf37ad5c0ea8b5f00627d7901df` |
| 645868022 | `975441cd105bd5dd` | pillow-tv-b6f4a19adbb7631c055f.js | `product-645868022-25a875fef52f0f128e9563fb.json` | `4e3b376164bbebb6614c6b2b80725428` |
| 670336274 | `a3d5ce861a9ea30e` | pillow-tv-c9d936dff57f6924d813.js | `product-670336274-939a43acb69061b4669c5495.json` | `9eafb09778328c0c99ebac79847f3b22` |
| 670249293 | `b7617b8dc4a206dc` | pillow-tv-f4e57125887143aa27b1.js | `product-670249293-037c384646d0b4bce5fa749e.json` | `47952a686651745eb7fb18470c77f84c` |
| 670336950 | `f0aa6ab488b73932` | pillow-tv-4eaf36ff9e001510d9f3.js | `product-670336950-96d86a6a0818449525e7cdaa.json` | `18ab71497de00d690e6b91e55f16fab7` |
| 670344884 | `7aa9268834c7501a` | pillow-tv-0eb7e208ffc9c787cd7a.js | `product-670344884-0d7bde1ff92e0e85f751168d.json` | `7f4a46dd334fb21eaa56318895f8850e` |
| 670346291 | `1c304c28d676d0b8` | pillow-tv-8d2f8819c941c980b51b.js | `product-670346291-c8b64bb45fbd42e15018190f.json` | `not changed` |

## "Made to order", 27 December 2026 (what is live now for the twelve)
Media: divine-siteground-bridge pull request 195. Only the file `<model>-assist-custom-...js` changed in each page; the Ambient topper now loads it on computers too.

| Product | Live description, sha256 | Page before |
|---|---|---|
| 831592302 | `e4ba90abc20a6827` | `product-831592302-8ce1738db0174518b9403ea5.json` |
| 775209252 | `b520f885ad9f77ca` | `product-775209252-e2f17c0a5d44cdfadbab13e8.json` |
| 644897086 | `5825ee6a0fda8765` | `product-644897086-212bcf31dab4a6591620681f.json` |
| 775209253 | `eccd7055c4f55388` | `product-775209253-daf22e04e0ccf42449faac0e.json` |
| 644846882 | `3d103e20ab70cbca` | `product-644846882-f32990d90ea140621f115991.json` |
| 644710849 | `ba08da237f47197b` | `product-644710849-b86e1c587e2f2cb2a4d71df3.json` |
| 830495507 | `1e25e7591c1ebca6` | `product-830495507-2d8f93c8ff2f0b2b3543f96a.json` |
| 876311857 | `c97eb27d06e2c59a` | `product-876311857-7f642097195892088c6aac65.json` |
| 647618428 | `2cf96593b9e285ab` | `product-647618428-3fe9c714083ca631d0765cf0.json` |
| 644988233 | `8c62a67db0bf4164` | `product-644988233-3f02cefa450cba617d69c37e.json` |
| 830537767 | `5c76a9cfb5eea44e` | `product-830537767-712e6685e59db06660364c5e.json` |
| 645573429 | `98abaada4c3db0bf` | `product-645573429-ff6130fa306f1988d92dde4a.json` |
