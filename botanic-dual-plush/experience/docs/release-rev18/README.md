# Revision 18 — selection mechanism, typography, key words (both models)

Owner's list of 12 Dec, items 1–13. What changed in `src/tv2/engine.js`, `src/tv2/tv.css`, `src/tv2/content.mjs`:

1. **One selection mechanism.** Each choice opens the next open step until the cycle is complete. The progress and every change are in the Your Selection column and the Review button (no step rail above the content, at the owner's request).
2. **Double-click** on an option card or size tile chooses it at once (a single click compares).
3. **Size** as in the old version: family buttons with the number of sizes, tiles with the name, cm and inches, no drawings.
4. **Quick Answer / Full Explanation** as large segmented buttons with a second line.
5. **Key words in bold** from the old `D.terms.bold` lists, first occurrence per paragraph, in both models.
6. **Firmness calculator:** the result is selected automatically and the shop option set, with the note
   "Recommended by the Dunlop regulation for … : …" and a Continue button; any other firmness/mix can still be chosen
   ("Your own choice", "outside the regulation for your body"). Original Extra Firm stays the specialist route.
7. **Change at any stage:** every step stays open from the Your Selection column and the review.
8. **Title Case** on titles, tabs, buttons and labels (units stay lower case; "in" only after a number).
9. **Typography of the old version:** Light 300 for questions and leads, Regular 400 for text, Semi-bold 600 for titles and buttons, Bold 700 for key words.
10. **Dual Plush starts with Discover.**
11. **Adjustable beds:** "Suitable For Adjustable Beds" with the bent-mattress photo on Discover, and in the review note, for both models.

Also fixed: the zip note no longer repeats itself (Original), cover buttons read "Choose", badges sit in their own row
(Chosen beside Recommended), and a crash while typing the weight before the automatic choice.

Checked on the live pages with the local build routed in (1408×1088 and 1180×820): both models mount, the Ecwid selects follow
every choice (78 kg / 176 cm → Medium; manual Soft → SOFT; 100 kg → Power Mix), the only console error is the site's own.
Add to Bag was never pressed.

Release kit: `node make-release-rev18.mjs` → `release/rev18/` (two new TV files, two live descriptions; standard files unchanged).

## Published
12 Dec 2026, after the owner's word: bridge PR #124 (Matrress/divine-siteground-bridge) merged, workflow green, both TV files answer HTTP 200 with the right hash. Live descriptions written byte for byte (readback verified): Dual Plush 775209252 (backup product-775209252-57c022dabebb83175542c39c.json) and Original 831592302 (backup product-831592302-14b2023135e3332a1594676c.json). Both live pages load the new files.
