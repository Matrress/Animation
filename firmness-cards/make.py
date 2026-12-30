#!/usr/bin/env python3
"""The firmness pictures with the owner's current body weights. Only the lines with numbers change: each is lifted off its background and set again
in the same place, size, colour and lettering. old/ holds the pictures as they were (never written to). Usage: python3 firmness-cards/make.py
The brand font Chillax is not kept here (its licence): put its ttf files as font/200.ttf ... font/700.ttf, from api.fontshare.com."""
import json, os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

H = os.path.dirname(os.path.abspath(__file__))
F = {w: f'{H}/font/{w}.ttf' for w in (200, 300, 400, 500, 600, 700)}
A = {400: '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf', 700: '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'}
S_ST, M_ST, F_ST = '7.6 St.', '7.7–13.1 St.', '13.2–18.0 St.'
M_KG, F_KG = '49–83 kg.', '84–114 kg.'
# picture: [rough box, old words, new words, alignment (l, c, r)]; boxes are on a 600-wide view of the picture, or 1200-wide for the two gallery collages
L = 600
C = {
    32: (L, [[(160, 105, 320, 145), '18.9 St.', '18.1 St.', 'r', 500], [(62, 147, 322, 193), 'over 120 kg.', 'from 115 kg.', 'r', 700]]),
    33: (L, [[(205, 137, 400, 173), '88-120 kg.', F_KG, 'c', 700], [(205, 176, 396, 204), '13.9-18.9 St.', F_ST, 'c', 600]]),
    34: (L, [[(172, 173, 390, 213), '47-88 kg.', M_KG, 'l', 700], [(172, 222, 385, 258), '7.4-13.9 St.', M_ST, 'l', 500]]),
    35: (L, [[(268, 110, 396, 150), '7.4 St.', S_ST, 'r', 500], [(186, 155, 390, 194), 'max 47 kg.', 'max [48 kg.]', 'r', 300]]),
    24: (L, [[(18, 270, 360, 322), '88-120 kg.', F_KG, 'l', 700], [(18, 340, 358, 394), '13.9-18.9 St.', F_ST, 'l', 400]]),
    25: (L, [[(50, 258, 325, 304), '47-88 kg.', M_KG, 'l', 700], [(50, 326, 325, 377), '7.4-13.9 St.', M_ST, 'l', 400]]),
    26: (L, [[(70, 254, 282, 308), '47 kg.', '48 kg.', 'c', 700], [(70, 326, 282, 380), '7.4 St.', S_ST, 'c', 500]]),
    94: (L, [[(195, 138, 300, 172), 'OVER', 'FROM', 'r', 400], [(130, 175, 312, 217), '18.9 St.', '18.1 St.', 'r', 600], [(22, 222, 322, 274), 'over 120 kg.', 'from 115 kg.', 'r', 700]]),
    95: (L, [[(22, 196, 280, 243), '88-120 kg.', F_KG, 'l', 700], [(22, 253, 278, 292), '13.9-18.9 St.', F_ST, 'l', 600]]),
    96: (L, [[(18, 188, 265, 231), '47-88 kg.', M_KG, 'l', 700], [(18, 243, 262, 287), '7.4-13.9 St.', M_ST, 'l', 500]]),
    97: (L, [[(120, 192, 255, 235), '7.4 St.', S_ST, 'r', 600], [(40, 242, 252, 285), 'max 47 kg.', 'max [48 kg.]', 'r', 300]]),
    81: (L, [[(204, 349, 298, 366), '13.9 - 18.9  st.', '13.2 - 18.0  st.', 'r', 400], [(32, 363, 296, 381), 'FOR A PERSON BETWEN 88-120 Kg.', 'FOR A PERSON BETWEEN 84-114 Kg.', 'l', 600],
             [(505, 343, 582, 364), '18.9 st.', '18.1 st.', 'r', 400], [(320, 363, 585, 381), 'FOR A PERSON OVER-120Kg.', 'FOR A PERSON FROM 115 Kg.', 'l', 600]]),
    82: (L, [[(200, 341, 288, 359), '7.4 - 13.9  st.', '7.7 - 13.1  st.', 'r', 400], [(12, 356, 290, 374), 'FOR A PERSON BETWEN 47 -88 KG.', 'FOR A PERSON BETWEEN 49-83 KG.', 'l', 600],
             [(508, 338, 586, 358), '18.9 st.', '18.1 st.', 'r', 400], [(322, 357, 586, 376), 'FOR A PERSON OVER-120Kg.', 'FOR A PERSON FROM 115 Kg.', 'l', 600]]),
    83: (L, [[(200, 345, 297, 363), '7.4 - 13.9  st.', '7.7 - 13.1  st.', 'r', 400], [(5, 363, 298, 381), 'FOR A PERSON BETWEN 47 -88 KG.', 'FOR A PERSON BETWEEN 49-83 KG.', 'l', 600],
             [(500, 345, 598, 364), '13.9 - 18.9  st.', '13.2 - 18.0  st.', 'r', 400], [(330, 363, 598, 381), 'FOR A PERSON BETWEN 88-120 KG.', 'FOR A PERSON BETWEEN 84-114 KG.', 'l', 600]]),
    88: (1200, [[(1028, 74, 1165, 96), '7.4 - 13.9  st.', '7.7 - 13.1  st.', 'r', 400], [(743, 97, 1166, 122), 'FOR A PERSON BETWEN 47 -88 KG.', 'FOR A PERSON BETWEEN 49-83 KG.', 'r', 600],
               [(1008, 216, 1162, 240), '13.9 - 18.9  st.', '13.2 - 18.0  st.', 'r', 400], [(740, 238, 1162, 265), 'FOR A PERSON BETWEN 88-120 KG.', 'FOR A PERSON BETWEEN 84-114 KG.', 'r', 600],
               [(1020, 386, 1164, 409), '13.9 - 18.9  st.', '13.2 - 18.0  st.', 'r', 400], [(742, 408, 1163, 434), 'FOR A PERSON BETWEN 88-120 Kg.', 'FOR A PERSON BETWEEN 84-114 Kg.', 'r', 600],
               [(1046, 507, 1150, 534), '18.9 st.', '18.1 st.', 'r', 400], [(732, 537, 1157, 567), 'FOR A PERSON OVER-120Kg.', 'FOR A PERSON FROM 115 Kg.', 'r', 600],
               [(1030, 690, 1156, 711), '7.4 - 13.9  st.', '7.7 - 13.1  st.', 'r', 400], [(745, 709, 1163, 735), 'FOR A PERSON BETWEN 47 -88 KG.', 'FOR A PERSON BETWEEN 49-83 KG.', 'r', 600],
               [(1048, 820, 1148, 846), '18.9 st.', '13.2 - 18.0  st.', 'r', 400], [(740, 843, 1159, 872), 'FOR A PERSON OVER-120Kg.', 'FOR A PERSON BETWEEN 84-114 Kg.', 'r', 600]]),
    141: (1200, [[(52, 754, 170, 778), 'max [65] kg.', 'max [48] kg.', 'l', 400], [(287, 754, 485, 778), 'between [55-95] kg.', 'between [49-83] kg.', 'l', 400],
                [(507, 754, 696, 778), 'between [95-130] kg', 'between [84-114] kg', 'l', 400]]),
}


def parts(t, w, arial):
    """[..] is set bold."""
    return [(x, 700 if i % 2 else w) for i, x in enumerate(t.replace(']', '[').split('[')) if x]


def render(t, w, size, arial):
    fs = [(x, ImageFont.truetype((A if arial else F)[b], size)) for x, b in parts(t, w, arial)]
    m = Image.new('L', (int(sum(f.getlength(x) for x, f in fs)) + 60, int(size * 2.2)), 0); d = ImageDraw.Draw(m); x = 30
    for t_, f in fs:
        d.text((x, int(size * 1.5)), t_, font=f, fill=255, anchor='ls'); x += f.getlength(t_)
    return m.crop(m.getbbox())


def clean(a, box):
    """The background of a box without its words, from the strips left and right of it."""
    x0, y0, x1, y1 = box; k = 26
    def smooth(c):
        p = np.pad(c, ((6, 6), (0, 0)), mode='edge')
        return np.stack([p[i:i + 13].mean(axis=0) for i in range(len(c))])
    left = smooth(np.median(a[y0:y1, max(0, x0 - k):x0], axis=1)); right = smooth(np.median(a[y0:y1, x1:x1 + k], axis=1))
    if np.abs(left - right).mean() > 45: right = left   # an object stands on the right of the words
    t = np.linspace(0, 1, x1 - x0)[None, :, None]
    return left[:, None, :] * (1 - t) + right[:, None, :] * t


def run(n):
    width, lines = C[n]
    src = Image.open(f'{H}/old/{n}').convert('RGB'); raw = np.asarray(src); a = raw.astype(float); s = src.width / width; todo = []
    erase = np.zeros(raw.shape[:2], np.uint8); noise = 0
    for box, old, new, al, w in lines:
        x0, y0, x1, y1 = [int(round(v * s)) for v in box]
        bg = clean(a, (x0, y0, x1, y1)); reg = a[y0:y1, x0:x1]
        y2 = min(raw.shape[0], y1 + int(round(7 * s)) if width == L else y1)   # the tail of a "g" may reach below the box
        soft = cv2.medianBlur(raw[y0:y2, x0:x1], 5).astype(float)   # the grain of the background is not lettering
        bg2 = np.concatenate([bg, np.repeat(bg[-1:], y2 - y1, axis=0)])
        d2 = np.sqrt(((soft - bg2) ** 2).sum(axis=2))
        thr = max(50, np.percentile(d2[:y1 - y0], 99) * .45)
        _, lab = cv2.connectedComponents((d2 > thr).astype(np.uint8))
        keep = np.unique(lab[:y1 - y0]); keep = keep[keep > 0]
        full = np.isin(lab, keep)
        if full.sum() < 30: raise SystemExit(f'{n}: nothing found for {old} in {box}')
        ys = np.where(full.sum(axis=1) > 2)[0]; xs = np.where(full.sum(axis=0) > 2)[0]
        bx0, bx1, by0, by1 = xs[0], xs[-1] + 1, ys[0], ys[-1] + 1
        dist = d2[:y1 - y0]; mask = full[:y1 - y0]
        _, lab = cv2.connectedComponents((d2 > 24).astype(np.uint8))
        keep = np.unique(lab[:y1 - y0]); keep = keep[keep > 0]
        strong = mask & (dist >= np.percentile(dist[mask], 55)); colour = tuple(int(v) for v in np.median(reg[strong], axis=0))
        k = max(5, (by1 - by0) // 9) | 1
        erase[y0:y2, x0:x1] |= cv2.dilate(np.isin(lab, keep).astype(np.uint8) * 255, np.ones((k, k), np.uint8))
        side = a[y0:y1, max(0, x0 - 26):x0]
        noise = max(noise, float(np.std(side - np.median(side, axis=1)[:, None, :])))
        arial = n == 141
        size = 100
        for _ in range(4):
            size = max(6, round(size * (bx1 - bx0) / render(old, w, size, arial).width))
        m = render(new, w, size, arial); hm = render(old, w, size, arial).height
        tall = (by1 - by0) / hm   # keep the old height of the letters as well
        if .8 < tall < 1.25: m = m.resize((m.width, max(1, round(m.height * tall))), Image.LANCZOS)
        px = {'l': x0 + bx0, 'r': x0 + bx1 - m.width, 'c': x0 + (bx0 + bx1) // 2 - m.width // 2}[al]
        todo.append((m, px, y0 + by0, colour, size, round(tall, 2)))
    out = cv2.inpaint(raw.copy(), erase, 7, cv2.INPAINT_TELEA).astype(float)
    if n in (24, 25, 26):   # grainy background: take the grain itself, from the clean band under the words
        top, low = int(2048 * 402 / 450), int(2048 * 446 / 450)
        rows = np.arange(raw.shape[0]) % (2 * (low - top)); rows = top + np.where(rows < low - top, rows, 2 * (low - top) - 1 - rows)
        patch = raw[rows].astype(float)
        hole = cv2.GaussianBlur(cv2.dilate(erase, np.ones((31, 31), np.uint8)).astype(float) / 255, (41, 41), 0)[..., None]
        hole = np.maximum(hole, erase[..., None] / 255.0)
        out = raw * (1 - hole) + patch * hole
    elif noise > 3:
        grain = np.random.default_rng(n).normal(0, min(noise, 10), raw.shape[:2])
        out += np.where(erase > 0, grain, 0)[..., None]
    im = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))
    for m, px, py, colour, size, tall in todo:
        px = max(4, min(px, im.width - m.width - 4)); im.paste(Image.new('RGB', m.size, colour), (px, py), m)
    os.makedirs(f'{H}/new', exist_ok=True); im.save(f'{H}/new/{n}.jpg', quality=92, subsampling=0)
    print(n, [(t[4], t[5]) for t in todo])


for n in C: run(n)
