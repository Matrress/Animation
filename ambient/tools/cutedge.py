"""Ambient's mattress with the cover cut back at the edge (25 Dec 2026, the owner: no picture of the bare core). Source: the Botanic Original cut-away
already used on the shop (one Dunlop core under a quilted cover); its pink side border is brought to Ambient's white, the ground is Ambient's own pale blue.
Also the owner's photograph of latex running into a bucket (partners/source/media-web/bucket.webp).
Run: python3 -I ambient/tools/cutedge.py"""
import os
import numpy as np
from PIL import Image, ImageFilter
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); OUT = os.path.join(R, 'ambient/source/media-web')
m = Image.open(os.path.join(R, 'botanic-dual-plush/v3/source/botanic/media/p-bc4c079da007f491.webp')).convert('RGBA')
a = np.asarray(m).astype(np.float32); rgb = a[..., :3]; W = m.width; x = np.arange(W)[None, :]
lum = rgb @ [.3, .59, .11]; cov = (x < W * .365).astype(np.float32)[..., None]                       # the cover only: neutral, faintly cool
rgb = rgb * (1 - cov) + (lum[..., None] * [.985, 1.0, 1.015]) * cov
rgb = np.clip((rgb - 128) * 1.16 + 122, 0, 255)                                                      # more depth, not pale
m = Image.fromarray(np.dstack([rgb, a[..., 3]]).astype(np.uint8), 'RGBA')
def scene(w, h, mw, cx, cy):
    yy, xx = np.mgrid[0:h, 0:w]; d = np.clip(np.hypot((xx - w * .5) / w, (yy - h * .42) / h) * 1.5, 0, 1)[..., None]
    g = Image.fromarray((np.array([222, 235, 241]) * (1 - d) + np.array([150, 184, 201]) * d).astype(np.uint8)).convert('RGBA')
    k = m.resize((mw, round(m.height * mw / m.width)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 60, 2)); X, Y = round(cx - k.width / 2), round(cy - k.height / 2)
    sh = Image.new('RGBA', g.size, (18, 44, 60, 0)); s = Image.new('RGBA', k.size, (18, 44, 60, 0)); s.putalpha(k.split()[3].point(lambda v: v * 150 // 255))
    sh.paste(s, (X, Y + round(k.height * .06)), s); g.alpha_composite(sh.filter(ImageFilter.GaussianBlur(mw * .016))); g.paste(k, (X, Y), k); return g.convert('RGB')
def save(im, n): p = os.path.join(OUT, n + '.webp'); im.save(p, 'WEBP', quality=84, method=6); print(n, im.size, os.path.getsize(p) // 1024, 'KB')
save(scene(1684, 1232, 1500, 842, 600), 'cutaway')
save(scene(1800, 1100, 2500, 560, 420), 'core')                                                       # nearer: the edge where the cover ends and the latex begins
b = Image.open(os.path.join(R, 'partners/source/media-web/bucket.webp')); b.save(os.path.join(OUT, 'bucket.webp')); print('bucket', b.size)
s = scene(2600, 1300, 5000, -250, 620); save(s, 'surface')                                             # the open surface of the latex, close
