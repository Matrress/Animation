Dunlop Baby & Junior · final technical version (description 1.20.0 · Experience 2.20.0 · site loader 1.0)

TWO places, nothing else is uploaded anywhere:

1-PRODUCT-DESCRIPTION.html
   Ecwid admin → Catalog → Products → Dunlop Baby & Junior (876311857) → Description → <> (source) → select all, paste this whole file, Save.
   It is the product's HTML only (the hidden pointer, the style and the page). Leave the product disabled.

2-SITE-LOADER-with-script-tags.html      <-- USE THIS ONE (the field takes HTML, so the code MUST sit inside <script> tags)
   Ecwid admin → Instant Site → Settings → the site-wide custom code field.
   1. Copy the current content of the field into a text file as a backup.
   2. Delete EVERYTHING that is there: the old Divine Collection <script>, the old Botanic TV "Experience loader v1.5" <script>, and any raw code pasted earlier.
      (Keep only the separate <style> block of the category widths, if it is in the same field.)
   3. Paste this one file. It already contains the <script> tags (3984 characters, the field limit is 4000).
   4. Save and open the Botanic page: the television shows. Also check ?ddtv=off (standard view) and the baby product with ?ddtv=test.
   It is ONE loader for the whole site: Divine Collection 3.13.2-configB, the Baby & Junior selector, and the Experience loader v1.5 of Botanic TV.
   Do NOT paste 2-SITE-LOADER.js into an HTML field: without <script> tags it is shown as text and the shop does not run it.
   2-SITE-LOADER.js is the same code without tags, only for a field that is JavaScript-only.

Both products are in LIVE in this loader (Botanic 876405767 and Baby & Junior 876311857), so both show the television with no ?ddtv=test, and one paste serves both.
The Baby & Junior product itself stays DISABLED in Ecwid until the final approval: only you can open it (admin preview); visitors cannot reach it.
When you enable the product, the television is shown to every visitor. Before that, to hide it again for the baby product: remove ",876311857" from LIVE=[...] at the top of the loader.

Test: ?ddtv=off shows the standard view on any page. ?ddtv=test opens the television on a product that is on the test channel.
