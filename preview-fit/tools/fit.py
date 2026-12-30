"""Pictures for the small window under the television's first screen (403 x 190, 2.125:1). The window fills itself with the picture, so a picture of another
shape was cut: each one here is composed to the window's own shape, whole (30 Dec 2026, the owner). Sources are the live media files in <orig>.
Run: python3 -I preview-fit/tools/fit.py <orig folder>"""
import os, sys
import numpy as np
from PIL import Image, ImageFilter
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); OUT = os.path.join(R, 'preview-fit/media'); O = sys.argv[1]
W, H = 1600, 752
def save(im, n):
    p = os.path.join(OUT, n + '.webp'); im.save(p, 'WEBP', quality=86, method=6); print(n, im.size, os.path.getsize(p) // 1024, 'KB')
# Ambient: the cut-back mattress from its transparent source, on the pale sage-white ground of the photograph above it
m = Image.open(os.path.join(R, 'botanic-dual-plush/v3/source/botanic/media/p-bc4c079da007f491.webp')).convert('RGBA')
a = np.asarray(m).astype(np.float32); rgb = a[..., :3]; lum = rgb @ [.3, .59, .11]; cov = (np.arange(m.width)[None, :] < m.width * .365).astype(np.float32)[..., None]
rgb = rgb * (1 - cov) + (lum[..., None] * [.985, 1.0, 1.015]) * cov; rgb = np.clip((rgb - 128) * 1.16 + 122, 0, 255)
m = Image.fromarray(np.dstack([rgb, a[..., 3]]).astype(np.uint8), 'RGBA'); m = m.crop(m.split()[3].point(lambda v: 255 if v > 24 else 0).getbbox())
s = min(W * .86 / m.width, H * .82 / m.height); k = m.resize((round(m.width * s), round(m.height * s)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 60, 2))
yy, xx = np.mgrid[0:H, 0:W]; d = np.clip(np.hypot((xx - W * .42) / W, (yy - H * .5) / H) * 1.6, 0, 1)[..., None]
g = Image.fromarray((np.array([246, 248, 245]) * d + np.array([214, 224, 220]) * (1 - d)).astype(np.uint8)).convert('RGBA')
X, Y = (W - k.width) // 2, (H - k.height) // 2 - 8
sh = Image.new('RGBA', g.size, (40, 62, 58, 0)); t = Image.new('RGBA', k.size, (40, 62, 58, 0)); t.putalpha(k.split()[3].point(lambda v: v * 110 // 255))
sh.paste(t, (X, Y + 26), t); g.alpha_composite(sh.filter(ImageFilter.GaussianBlur(20))); g.paste(k, (X, Y), k); save(g.convert('RGB'), 'ambient-cut')
# Orthopaedic: the drawings of both faces at the three heights (the headings, A and B rows), on the sheet's own paper
o = Image.open(os.path.join(O, 'orthopaedic-bdaa9dd259ecdcd1b34c.webp')).convert('RGB')
c = o.crop((0, 140, o.width, 806)); bg = o.getpixel((8, 140)); c.paste(bg, (0, 792 - 140, 950, 806 - 140)); cw = max(c.width + 20, round((c.height + 44) * W / H)); ch = round(cw * H / W)
g = Image.new('RGB', (cw, ch), bg); g.paste(c, ((cw - c.width) // 2, (ch - c.height) // 2)); save(g.resize((W, H), Image.LANCZOS), 'orthopaedic-faces')
# Partners: the rolled topper, whole; the soft ground carried on to both sides
p = np.asarray(Image.open(os.path.join(O, 'partners-098f58f59403ca4d0441.webp')).convert('RGB')).astype(np.float32)
ph, pw = p.shape[:2]; nw = round(ph * W / H); l = (nw - pw) // 2; r = nw - pw - l
p = np.concatenate([np.repeat(p[:, :6].mean(1, keepdims=True), l, 1), p, np.repeat(p[:, -6:].mean(1, keepdims=True), r, 1)], 1)
save(Image.fromarray(p.astype(np.uint8)).resize((W, H), Image.LANCZOS), 'partners-rolled')
# Partners Topper: the two sleepers' drawing with a margin on every side
q = Image.open(os.path.join(O, 'partners-topper-6d2c50e8de13e0e303e4.webp')).convert('RGB'); cw = q.width + 56; ch = round(cw * H / W)
g = Image.new('RGB', (cw, ch), q.getpixel((3, 3))); g.paste(q, ((cw - q.width) // 2, (ch - q.height) // 2)); save(g.resize((W, H), Image.LANCZOS), 'partners-topper-sleepers')
