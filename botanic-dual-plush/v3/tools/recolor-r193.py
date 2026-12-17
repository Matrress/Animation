#!/usr/bin/env python3
"""Revision 19.3: the Botanic Original's book pictures carry the old green palette baked into their flat fills (the mint panels behind the live words,
the mid-green bars, the dark-green markers and arrows). The owner's colour system for the Original is olive-brown and cream (v3/src/models.mjs), so
these fills are moved to the new palette. Only pixels that lie on the line between white and one of the four old palette colours are touched (so every
anti-aliased edge keeps its softness); photographs, shadows and neutral greys are left alone.
  python3 v3/tools/recolor-r193.py            -> v3/source/botanic/media-r193/<same names>   (the source pictures are never overwritten)
"""
import glob
import os
import sys

import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'source', 'botanic', 'media')
OUT = os.path.join(HERE, '..', 'source', 'botanic', 'media-r193')
WHITE = np.array([255.0, 255.0, 255.0])
# old colour (as the book rendered it) -> new colour of the Revision 19.3 palette
ANCHORS = [
    ((231, 237, 228), (233, 231, 216)),   # mint panel            -> sand            #E9E7D8  (--sel)
    ((165, 191, 168), (207, 205, 187)),   # mid green bar          -> rule colour     #CFCDBB  (--line)
    ((53, 95, 78), (88, 88, 74)),         # dark green             -> olive-brown     #58584A  (--dark)
    ((33, 55, 49), (66, 66, 58)),         # darkest green          -> olive-brown     #42423A  (--text)
]
TOL = 3.6


def recolor(im, blank=False):
    """blank: the mint panels (a field for words that the screen does not use) are cleared to white instead of moved to sand"""
    a = np.asarray(im.convert('RGB'), dtype=np.float64)
    d = WHITE - a                                  # distance from white, per pixel
    best = np.full(a.shape[:2], 1e9)
    out = a.copy()
    changed = np.zeros(a.shape[:2], dtype=bool)
    for k, (old, new) in enumerate(ANCHORS):
        if blank and k == 0:
            new = (255, 255, 255)
        v = WHITE - np.array(old, dtype=np.float64)
        t = (d @ v) / (v @ v)
        res = np.linalg.norm(d - t[..., None] * v, axis=-1)
        ok = (res < TOL) & (t > 0.12) & (t < 1.12) & (res < best)
        best = np.where(ok, res, best)
        n = WHITE - t[..., None] * (WHITE - np.array(new, dtype=np.float64))
        out = np.where(ok[..., None], n, out)
        changed |= ok
    # the white of the picture frame becomes the cream of the Original's cards (#FBFBEF), so a picture sits in its card without a white box around it;
    # only near-white pixels move, in proportion to how white they are
    w = np.clip((out.min(axis=-1) - 236.0) / 19.0, 0.0, 1.0)[..., None]
    out = out - w * (WHITE - np.array([251.0, 251.0, 239.0]))
    return Image.fromarray(np.clip(out + 0.5, 0, 255).astype(np.uint8)), changed.mean()


def main():
    os.makedirs(OUT, exist_ok=True)
    rows = []
    for f in sorted(glob.glob(os.path.join(SRC, 'f-*.webp'))):   # the book's figure layers (drawings); the photographs (p-*) are never touched
        name = os.path.basename(f)
        im = Image.open(f)
        alpha = im.getchannel('A') if im.mode in ('RGBA', 'LA') else None
        new, frac = recolor(im, blank=name.endswith('-l515.webp'))   # the depth step's picture: its empty word-field is left out
        dst = os.path.join(OUT, name)
        if frac < 0.01:                 # nothing to move: a photograph or a picture without the old fills
            if os.path.exists(dst):
                os.remove(dst)
            rows.append((name, frac, False))
            continue
        if alpha is not None:
            new = new.convert('RGBA'); new.putalpha(alpha)
        new.save(dst, 'WEBP', quality=92, method=6, alpha_quality=100)
        rows.append((name, frac, True))
    for n, fr, w in rows:
        print('%-34s %5.1f%% %s' % (n, 100 * fr, 'recoloured' if w else 'unchanged'))


if __name__ == '__main__':
    sys.exit(main())
