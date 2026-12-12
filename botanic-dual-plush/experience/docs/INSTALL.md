# Installation code: from the test model to the main Dual Plush

**This is a move, not a copy of something different.** The test product (881185369) is the rehearsal. The same files, built from the same source, are what will move to the main Dual Plush (775209252). The code reads the shop's own five options **by name** and takes the price from Ecwid, so it works inside the environment of the original Dual Plush without changes to the code. **Nothing here has been applied to 775209252. A separate approval is required.**

## What is installed (three things, nothing else)

| # | What | Where it goes |
|---|------|---------------|
| 1 | `ecwid/description.html` (static HTML, no scripts: the Standard Module) | the product's description |
| 2 | the pointer line (below) | the last line of that description |
| 3 | `dist/botanic-dual-plush-tv-<hash>.js` and `dist/botanic-dual-plush-phone-<hash>.js` | the DDTV media publisher (a bridge PR), never pasted into the shop |

## The installation code (the pointer)

The loader on the site reads only this line. Test product, as it stands now:

```html
<!-- ecwid/install-pointer.test-881185369.html -->
<div id="ddtv-pointer" hidden aria-label="ddtv-pointer-test" data-ddtv-v="1" data-ddtv-model="botanic-dual-plush" data-ddtv-channel="test" data-ddtv-product="881185369" data-ddtv-tv="<tv file>" data-ddtv-phone="<phone file>"></div>
```

The same line for the main model changes **one number** (and the build writes the real file names): `data-ddtv-product="775209252"`. It is generated, ready, in `ecwid/install-pointer.MAIN-775209252.test-channel.html`. Channel **test** first: only visitors who open the page with `?ddtv=test` get the television; everyone else keeps the normal page.

## Compatibility with the original Dual Plush (read-only check, 6 Dec 2026)

Product 775209252 was **read only** (nothing written). Its five options compared with `src/native-options.json` (the test product's snapshot), choice by choice (text, order, price modifier, type):

| Option | Main (775209252) | Test (881185369) | Result |
|--------|------------------|------------------|--------|
| SIZE | 23 | 23 | identical |
| DEPTH | 2 | 2 | identical |
| FIRMNESS | 3 | 3 | identical |
| COVERS | 4 | 4 | identical |
| COVER FINISH | 2 | 2 | identical |

The main description today is 71,234 characters, already carries a `bdp-top` block, and has **no pointer**. So the move replaces that description (after a backup) and adds the pointer.

## Steps once approved (in order)

1. Re-read 775209252 and repeat the comparison above. **Stop on any difference.**
2. In `src/native-options.json` set the new `product_id`; run `node build.mjs && node build-phone.mjs && node build-description.mjs`.
3. Publish the two `dist/` files through the DDTV publisher (bridge PR). **Merging the bridge PR is its own approval.**
4. Back up the main description (the bridge keeps a backup on every apply).
5. Stage the new description with the bridge's upload ticket, verify and preview it, then apply it. The preview refuses if the product changed since the fingerprint; get a fresh one, never bypass it.
6. Test on the main page with `?ddtv=test`: five options, price, Add to Bag (Ecwid's own button).
7. Going live (the loader's `LIVE` list) is a shared-infrastructure change with its own approval.

## Rollback

Remove the `<div id="ddtv-pointer" …>` line: the page is the normal Ecwid page at once. Or re-apply the backed-up description. `?ddtv=off` turns the television off for one visitor.

## What is not proven from here

- The full YouTube film (A002) opens inside the shop only if the shop allows embedded players. A plain "Open the film on YouTube" link is always shown beside it.
- Films and images of this revision reach `media.divinedunlop.com` only after the bridge PR is published. Until then the shop cannot show them; the Live Preview serves its own copies.


## Revision 08: preview before installing

Open the Live Preview and choose **Before you install**. It shows what goes live and where, a check list (done / waits for you / not proven here), both pointer lines with a *Copy this code* button, the order of installation and the way back. **It installs nothing.**

- The phone module is never chosen by a button: on a phone the shop loads the phone file by itself; on a computer it never appears. (The preview's "Phone view" tab exists only to look at it.)
- Files for Revision 08: TV `dist/botanic-dual-plush-tv-9b2c8b5b350080b4ba63.js` (job `ddtv-dual-plush-tv-rev08-20261206`), phone `dist/botanic-dual-plush-phone-4001ec6c88e33ec6d2f0.js` (job `ddtv-dual-plush-phone-rev07-20261206`, unchanged).
- Pointer lines are regenerated at every build in `ecwid/install-pointer.test-881185369.html` and `ecwid/install-pointer.MAIN-775209252.test-channel.html`.

## Revision 10: prices and promotions

- The modules never calculate prices or discounts. They read the two prices Ecwid already shows (struck old price + new price) and show the saving. Cart, coupon codes and checkout stay Ecwid's.
- Files for Revision 10: TV `dist/botanic-dual-plush-tv-501c230aff2f90843eb0.js` (job `ddtv-dual-plush-tv-rev08-20261206`, refreshed), phone `dist/botanic-dual-plush-phone-c3aaa932da7d9d126aec.js` (new job `ddtv-dual-plush-phone-rev08-20261206`; the unpublished `-phone-rev07-` job was removed).
- Pointer lines changed with the new hashes; they are in `ecwid/install-pointer.test-881185369.html` and `ecwid/install-pointer.MAIN-775209252.test-channel.html`. Nothing is applied to any product.
- Test on the live test page before any main-product work: create a promotion in Ecwid, choose five options, check the saving line in each module, press Add to Bag, look at the cart, and stop before Place order.

## Revision 11: the order that avoids the empty gallery (mandatory)

1. Publish the files first: bridge PR #113 (needs the owner's go and a technical check). It carries the two bundles, the main film and the pictures.
2. Run `node test/preflight.mjs` in `botanic-dual-plush/experience`. It must print **READY**. If it prints NOT READY, stop: a description applied now shows empty frames and films that do not play.
3. Only then stage, preview and apply the description (`ecwid/description.html`, the pointer is its last line). Apply needs a fresh fingerprint and separate approval.
4. Open the test page with `?ddtv=test`: gallery shows its pictures, films play, five options, price, Add to Bag.
5. Rollback: remove the `<div id="ddtv-pointer" …>` line, or re-apply the backup.

The TV file now hides any picture or film that cannot be loaded and keeps the gallery honest (count, dots, hidden when empty). This is a safety net, not a replacement for steps 1–2.
