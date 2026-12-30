"""Web copies of Ambient's pictures (24 Dec 2026). Input: the owner's seven originals (folder A) and the live product gallery (folder L); both stay
untouched. Output: ambient/source/media-web. Every operation is a crop, a scale or a re-encode; two small retouches are named below.
Baked-in claims of the older graphics (blood circulation, spinal health, no overheating, anti-mite, 100% biodegradable) are cropped away, never shown.
Run: python3 -I ambient/tools/media.py <owner-folder> <live-gallery-folder>"""
import os, sys
from PIL import Image
A, L = sys.argv[1], sys.argv[2]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'source', 'media-web'); os.makedirs(OUT, exist_ok=True)
def op(p, bg=(255, 255, 255)):
    im = Image.open(p)
    if im.mode == 'RGBA': b = Image.new('RGB', im.size, bg); b.paste(im, mask=im.split()[3]); return b
    return im.convert('RGB')
def save(im, name, lim=1920, q=82):
    if max(im.size) > lim: s = lim / max(im.size); im = im.resize((round(im.size[0] * s), round(im.size[1] * s)), Image.LANCZOS)
    p = os.path.join(OUT, name + '.webp'); im.save(p, 'WEBP', quality=q, method=6); print(name, im.size, os.path.getsize(p) // 1024, 'KB')
a = lambda f: os.path.join(A, f)
l = lambda n: os.path.join(L, 'g%d' % n)
save(op(a('cover lux.webp'), (247, 250, 251)), 'finished', 2048)                                  # finished mattress, whole frame
save(op(a('Untitled.webp')).crop((0, 0, 4961, 3400)), 'cutaway', 2048)                            # open zip, latex core
save(op(a('Untitled Copy.webp')).crop((250, 470, 2650, 1900)), 'core')                            # seven-zone core, empty margins cropped
r = op(a('Untitled 3.webp'))                                                                      # retouch 1: a one-pixel guide line left in the original
px = r.load()
for y in range(1500, 1710):
    for x in range(1970, 2002):
        t = (x - 1969) / 33; p0, p1 = px[1969, y], px[2002, y]; px[x, y] = tuple(round(p0[i] * (1 - t) + p1[i] * t) for i in range(3))
save(r.crop((0, 640, 2700, 2048)), 'rear')
save(op(a('Untitled 2.webp')).crop((0, 1080, 1950, 2040)), 'side')                                # the claims panel at the right is cropped away
save(op(a('dunlop latex mattresss best price.webp')).crop((0, 0, 1930, 2048)), 'quilt', 1600)     # the claims panel at the right is cropped away
save(op(l(19)).crop((0, 0, 1975, 2048)), 'room', 1600)
save(op(l(22)).crop((0, 0, 1850, 2048)), 'block', 1600)
save(op(l(3)).rotate(90, expand=True).crop((60, 40, 2680, 2010)), 'perforation')
save(op(l(12)).crop((95, 640, 1840, 1290)), 'body')                                               # the middle sleeper, whole body
save(op(l(11)).crop((1690, 480, 2310, 820)), 'pillow', 1200)
save(op(l(16)).crop((0, 60, 2560, 1500)), 'base')
z = op(a('Untitled.webp')); save(z.crop((3500, 350, 4961, 1250)), 'zip', 1400); save(z.crop((900, 560, 3700, 1500)), 'surface', 1600)
save(op(l(22)).crop((250, 0, 1050, 756)), 'band', 320)
for i, n in enumerate(['natural-cotton', 'cotton-wool', 'aloe-vera-cotton-viscose', 'cashmere-silver-ions']): save(op(os.path.join(L, 's-%s-cover-texture.webp' % n)), 'cv%d' % i, 700)
save(op(l(2)).crop((60, 330, 2240, 1230)), 'quilted', 1400)
