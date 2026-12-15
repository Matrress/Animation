# The screen rule: one topic, one screen, nothing leaves the glass

Owner, 4 December 2026 (Round LVII). This rule is part of the **template** for every model (Botanic, baby, Dual Plush and the ones after them). The television is a screen view with easy controls and navigation. It has **no scrolls** like an ordinary web page.

## The basis: the smallest and most complicated screen
The rule is built on the **iPad in landscape** (the smallest glass the television is designed for; about 1024 to 1194 px wide and 690 to 760 px high in Safari with its toolbar) and then holds for every larger screen. A phone does not get the television (it gets the classic view).

"The glass" is the visible height of the browser window (`innerHeight`, less 4 px). On a screen of at least **800 px wide and 600 px high** the television is exactly that high. Nothing is longer, nothing scrolls inside it, and the page itself does not have to be moved to see all of a topic.

## What stands in the glass
1. **The menus on top** (Explore and Select & Buy) stay in view. On a short glass their rows are lower (40 px, then 36 px); from 960 px wide they stand side by side.
2. **The tree of the topic** on the left (its own scale when it needs it).
3. **The middle**: the label, the title band, the part itself, and the way on (Back / Next). The Back / Next row is part of the screen and never covers the text.
4. **Your selection** on the right (it keeps its own steps: smaller photograph, no cup, tighter buttons).

## How a part is made to fit (the stabiliser, `fitExplore()` in the template)
The middle is measured after every draw. It is tightened **one step at a time until it stands in the height that is there**:

| step | tightness | scale |
|---|---|---|
| 0 | as designed | 1 |
| 1 | `fd1`: title band and cards a little tighter | 1 then .95 |
| 2 | `fd2`: tighter again | .95, .90, .86 |
| 3 | `fd3`: the tightest spacing | .86, .82, .80 |

The scale is never below **.80** (text of 16 px is then never under 12.8 px). The topic tree has its own scale (`--kr`, down to .78). On the choosing steps the older steps `fc2` (the long drawing leaves) and `fc3` (the explanation leaves, it stays one tap away in "Helps you choose") come first.

If a reading part still does not stand at the smallest step, it is divided into **one page more** (`window.__ddMore[key]`, `fitMore()` in the template) and fitted again, never into micro buttons and never into one sentence per page. The balance rules of Round LVI (a page of 90 to 270 words) still hold.

## How a drawn view is made (not plain text)
A view with pictures is not made smaller as a column; it is **laid out in rows and columns** so that nothing is dropped: Benefits / Origin (five cards and the film in three columns), Support / Bearing Force (four rows two by two, then the drawing), Ventilation / Airflow (four cards in a row, the film, the five steps and the line under them), Certifications (the first with its film across the top, five in three columns, the mark beside its name), 7-Zone / Zone Map (the drawing, then the key beside the film). These rules sit in the template under `.stab` and are the example for a new model.

## The picture with its explanation (highest form of presenting)
Text **and** a sketch or a picture with a logical link, a picture with its explanation, is the best way to present. It is pursued together with compactness: when a part has a picture or a drawing (the zones, the airflow, the stretching effect, the cover cross-section, the delivery steps), the picture stays and the text is arranged around it. Information is never removed to make a screen fit; it is only assembled differently, put into columns, or divided into pages with names that mean something.

## No gap under the site menu
The television stands **directly under the site menu**: no white strip between them (`engine/experience-host.js`, the page rule for `#tile-product-details .ins-tile__wrap` is `margin-top: 0`).

## What a new model must do
- Put its content in the same structures (`reader`, `points`, `certs`, `zones`, `numerals`, `journey`, `prep`, `density`, `adjust`, `cond`), because the fitting is done for those.
- Add a **new drawn view** only with its `.stab` layout (rows and columns) and a proof at the three glass sizes below.
- Run test **R68** (every part of every topic at 1366 x 845, 1194 x 700 and 1080 x 690: the screen is exactly the glass, nothing in the middle, the tree or Your selection is longer than its box). A model is not ready while any part is outside the glass at these sizes.

## Honest limits
- The scale is a measured step, not a promise of one size of text. At the smallest glass some parts are shown at .8 of their size; the same text at the larger glass is shown whole and large.
- The measurement is made in the browser after the fonts have loaded; on a very slow device the first draw may be corrected a moment later (it is measured again when the fonts are ready and when the window changes size).
- Safari on the iPad has been checked in the Chromium engine of the test bench; it must be looked at on a real iPad in the next test (owner).
- The iPad in **portrait** (about 820 px wide) keeps its stacked layout. Most parts stand in the tall glass, but four (Discover / Introduction, Height / Heights, Adaptation / Elasticity and the first choosing step) are taller than it: the stabiliser lets go and the page scrolls, nothing is cut off. The rule and test R68 are built on the landscape glass.
- The scale holds the top line of the title band still (the three columns keep one top line, test R4); the room that a tighter step would save above the band is not given back.
