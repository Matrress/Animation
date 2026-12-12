#!/usr/bin/env python3
"""Revision 16b: the four cover fabrics as cubes made of the real fabric photographs (owner, 12 Dec: "the textures in cubism").

Each cube is the fabric itself: the top and the two visible sides are cut from the shop's own texture photo
(source/cover-textures/), mapped onto an isometric cube and lit softly (top brightest, right side a little darker,
left side darkest). The cube is baked into one picture, so every browser (Safari included) shows exactly the same thing.

Usage: python3 tools/make-cover-cubes.py   -> assets/cover-cubes/cover-cube-<fabric>.webp
"""
import math
import os
import sys

from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'source', 'cover-textures')
OUT = os.path.join(ROOT, 'assets', 'cover-cubes')

SS = 2                      # supersampling for clean edges
W, H = 760, 560             # final picture (shown at about half size, sharp on retina screens)
EDGE = 300                  # cube edge in final pixels (top-face sides)
HEIGHT = 210                # cube height in final pixels
INK = (46, 54, 51)          # the design's dark ink (#2E3633)

# (output name, source file, top crop, left crop, right crop); crops are (x0, y0, x1, y1) in the 1400 x 1400 photo
FABRICS = [
    ('organic-cotton', 'natural-cotton-cover-texture.webp',
     (60, 80, 1340, 1360), (0, 760, 760, 1292), (640, 860, 1400, 1392)),
    ('cotton-wool', 'cotton-wool-cover-texture.webp',
     (260, 0, 1140, 575), (0, 40, 700, 520), (0, 680, 1400, 1400)),
    ('aloe-vera', 'aloe-vera-cotton-viscose-cover-texture.webp',
     (100, 100, 1300, 1300), (0, 820, 780, 1366), (620, 820, 1400, 1366)),
    ('cashmere-silver', 'cashmere-silver-ions-cover-texture.webp',
     (0, 0, 1400, 1400), (0, 700, 800, 1260), (600, 800, 1400, 1360)),
]


def affine_into(canvas, tex, o, ax, ay):
    """Paint tex onto canvas so that tex (0,0) -> o, (w,0) -> o+ax, (0,h) -> o+ay (an affine parallelogram)."""
    w, h = tex.size
    # forward map: P = o + (x/w) ax + (y/h) ay ; PIL wants the inverse: (x, y) from P
    a, b = ax[0] / w, ay[0] / h
    c, d = ax[1] / w, ay[1] / h
    det = a * d - b * c
    ia, ib, ic, id_ = d / det, -b / det, -c / det, a / det
    tx = -(ia * o[0] + ib * o[1])
    ty = -(ic * o[0] + id_ * o[1])
    warped = tex.convert('RGBA').transform(canvas.size, Image.AFFINE, (ia, ib, tx, ic, id_, ty), resample=Image.BICUBIC)
    mask = Image.new('L', canvas.size, 0)
    pts = [o, (o[0] + ax[0], o[1] + ax[1]), (o[0] + ax[0] + ay[0], o[1] + ax[1] + ay[1]), (o[0] + ay[0], o[1] + ay[1])]
    ImageDraw.Draw(mask).polygon(pts, fill=255)
    canvas.paste(warped, (0, 0), mask)
    return pts


def shade(img, k, warm=0):
    """Darken a face by k (1 = as photographed) and add a soft fall-off away from the light."""
    img = ImageEnhance.Brightness(img).enhance(k)
    if warm:
        r, g, b = img.split()[:3]
        img = Image.merge('RGB', (r.point(lambda v: min(255, v + warm)), g, b.point(lambda v: max(0, v - warm))))
    return img


def gradient(size, top, bottom):
    g = Image.new('L', (1, 256))
    for y in range(256):
        g.putpixel((0, y), int(top + (bottom - top) * y / 255))
    return g.resize(size)


def cube(name, src, top_c, left_c, right_c):
    photo = Image.open(os.path.join(SRC, src)).convert('RGB')
    s = SS
    cw, ch = W * s, H * s
    canvas = Image.new('RGBA', (cw, ch), (0, 0, 0, 0))

    e, hgt = EDGE * s, HEIGHT * s
    cx = cw / 2
    ux, uy = e * math.cos(math.radians(30)), e * math.sin(math.radians(30))
    total = 2 * uy + hgt
    top_y = (ch - total) / 2 - 10 * s
    P0 = (cx, top_y)                      # back corner of the top face
    u = (ux, uy)                          # to the right corner
    v = (-ux, uy)                         # to the left corner
    h = (0, hgt)                          # down
    F = (P0[0] + u[0] + v[0], P0[1] + u[1] + v[1])   # front corner
    R = (P0[0] + u[0], P0[1] + u[1])
    L = (P0[0] + v[0], P0[1] + v[1])

    # contact shadow: a soft, wide ellipse under the cube
    sh = Image.new('L', (cw, ch), 0)
    base_y = F[1] + hgt
    ImageDraw.Draw(sh).polygon([(L[0] - 6 * s, L[1] + hgt + 4 * s), (F[0], base_y + 18 * s), (R[0] + 6 * s, R[1] + hgt + 4 * s), (P0[0], P0[1] + hgt + 10 * s)], fill=120)
    sh = sh.filter(ImageFilter.GaussianBlur(22 * s))
    canvas.paste(Image.new('RGBA', (cw, ch), INK + (255,)), (0, 0), sh.point(lambda p: int(p * 0.55)))

    # faces: top (light from the upper left), left side darker, right side in between
    top = photo.crop(top_c).resize((900, 900), Image.LANCZOS)
    left = shade(photo.crop(left_c).resize((900, int(900 * HEIGHT / EDGE)), Image.LANCZOS), 0.80)
    right = shade(photo.crop(right_c).resize((900, int(900 * HEIGHT / EDGE)), Image.LANCZOS), 0.92)
    # a gentle fall-off down each side, as on a real block of fabric
    for face in (left, right):
        face.putalpha(255)
        dark = Image.new('RGBA', face.size, INK + (255,))
        face.paste(dark, (0, 0), gradient(face.size, 0, 46))
    affine_into(canvas, left, L, (F[0] - L[0], F[1] - L[1]), h)
    affine_into(canvas, right, F, (R[0] - F[0], R[1] - F[1]), h)
    affine_into(canvas, top, P0, u, v)

    # edges: a fine light seam on the top ridges (the piping of the cover) and a soft ink outline around the block
    d = ImageDraw.Draw(canvas)
    seam = (255, 255, 250, 200)
    d.line([L, F, R], fill=seam, width=3 * s)
    d.line([F, (F[0], F[1] + hgt)], fill=(255, 255, 250, 110), width=2 * s)
    outline = [P0, R, (R[0], R[1] + hgt), (F[0], F[1] + hgt), (L[0], L[1] + hgt), L, P0]
    d.line(outline, fill=INK + (150,), width=2 * s, joint='curve')

    out = canvas.resize((W, H), Image.LANCZOS)
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, 'cover-cube-' + name + '.webp')
    out.save(path, 'WEBP', quality=84, method=6)
    return path


if __name__ == '__main__':
    for f in FABRICS:
        print(cube(*f))
    sys.exit(0)
