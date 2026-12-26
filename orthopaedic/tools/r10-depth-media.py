"""Revision 10 media (21 Dec 2026): the owner's "Choose Your Orthopaedic Mattress Height" picture, cut into the three buttons of the depth selection.
Run: python3 -I orthopaedic/tools/r10-depth-media.py   (reads source/r10/depth-height-master.jpg, the picture as delivered)

The master shows three cutaways (17, 20, 25 cm) side by side, with their titles, layer lists and one-line notes baked in. A selection button needs
three pictures of the same size, so that the three cards line up, and its words as live text (readable at the size of a button, translatable,
read by a screen reader), so this tool keeps only the drawing of each mattress (cutaway + its height ruler and label):
  * one crop per height, cut inside the free space between the neighbours, never through another height's ruler;
  * the same canvas for all three (1100 x 745 px), every drawing centred, all three standing on the same base line, so that the heights stay
    comparable side by side (the master's own scale is kept: nothing is redrawn or resized per height);
  * the page background of the master is a soft gradient (not flat), so the canvas is filled from the crop's own edge colours, row by row, and
    the crop is feathered into it: no seam;
  * the words under each drawing (title, cm core + cover, layers, note) are NOT in the picture: they are in source r10-content.mjs.
Outputs: source/media/depth-<cm>.webp (1100 x 745, WebP 92) and source/media-web/depth-<cm>.webp (880 x 596, WebP 84, the file the build publishes)."""
import os, sys
import numpy as np
from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')
SRC = os.path.join(ROOT, 'source', 'r10', 'depth-height-master.jpg')
OUT_FULL = os.path.join(ROOT, 'source', 'media'); OUT_WEB = os.path.join(ROOT, 'source', 'media-web')

# measured on the master (2555 x 1689): left of the ruler label .. right edge of the mattress, per height; the free zone is where the
# neighbours are absent. y 340 .. 1085 holds the tallest mattress (top 384), its shadow and the base line (about 1053).
BOX = {17: (71, 825), 20: (872, 1600), 25: (1662, 2482)}
FREE = {17: (0, 862), 20: (846, 1650), 25: (1640, 2555)}
Y0, Y1 = 340, 1085
CW, CH = 1100, Y1 - Y0                # canvas (wide enough for the three-button row: the buttons are about 1.45 : 1)
FEATHER = 26

im = Image.open(SRC).convert('RGB'); A = np.asarray(im).astype(np.float32)
H, W, _ = A.shape

def one(cm):
    l, r = BOX[cm]; fl, fr = FREE[cm]
    m = 34
    x0, x1 = max(fl, l - m), min(fr, r + m)
    crop = A[Y0:Y1, x0:x1]
    w = x1 - x0
    # canvas background: the crop's own edge colours per row (smoothed along y), left of it and right of it
    k = 9
    ker = np.ones(31) / 31
    def smooth(col):
        out = np.empty_like(col)
        for c in range(3): out[:, c] = np.convolve(np.pad(col[:, c], (15, 15), mode='edge'), ker, mode='valid')
        return out
    left_col = smooth(crop[:, :k].mean(1)); right_col = smooth(crop[:, -k:].mean(1))
    cx = (l + r) / 2.0
    px0 = int(round(CW / 2.0 - (cx - x0)))          # where the crop starts on the canvas, so the drawing is centred
    px0 = max(0, min(CW - w, px0))
    canvas = np.empty((CH, CW, 3), np.float32)
    xs = np.arange(CW)
    # left of the crop: its left edge colour; right of it: its right edge colour; in between: the crop
    for x in range(CW):
        if x < px0: canvas[:, x] = left_col
        elif x >= px0 + w: canvas[:, x] = right_col
        else: canvas[:, x] = crop[:, x - px0]
    # feather the two joins over FEATHER px (the crop's outer columns are background: the join is invisible)
    for j, edge in ((px0, left_col), (px0 + w, right_col)):
        for t in range(FEATHER):
            a = t / float(FEATHER)
            xa = j + t if edge is left_col else j - 1 - t
            if 0 <= xa < CW:
                canvas[:, xa] = canvas[:, xa] * a + edge * (1 - a)
    return Image.fromarray(np.clip(canvas, 0, 255).astype(np.uint8)), px0, w

os.makedirs(OUT_FULL, exist_ok=True); os.makedirs(OUT_WEB, exist_ok=True)
for cm in (17, 20, 25):
    img, px0, w = one(cm)
    img.save(os.path.join(OUT_FULL, f'depth-{cm}.webp'), 'WEBP', quality=92, method=6)
    web = img.resize((880, round(880 * CH / CW)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=0.9, percent=40, threshold=2))
    p = os.path.join(OUT_WEB, f'depth-{cm}.webp'); web.save(p, 'WEBP', quality=84, method=6)
    print(f'depth-{cm}: crop {w}px at x={px0} on {CW}x{CH}; web {web.size}, {os.path.getsize(p)/1024:.0f} KB')
