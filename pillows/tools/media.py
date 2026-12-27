"""Web copies of the pictures in the six products' galleries (26 Dec 2026) and the drawings. The shop's own pictures are never changed and stay in the galleries.
Every operation is a crop, a scale, a cut-out set on the model's own colours, or a re-encode. Words and measures baked into the graphics are cropped away: on the page they are live text.
Run: python3 -I pillows/tools/media.py <folder with raw/, draw/> <folder of the 3D pictures> [part]"""
import os, sys, json, shutil
from PIL import Image, ImageFilter, ImageDraw, ImageChops
import numpy as np
Z, F = sys.argv[1], sys.argv[2]; H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, '..', 'source'); AMB = os.path.join(H, '..', '..', 'ambient', 'source', 'media-web')
ID = {'classic': 645868022, 'bio': 670336274, 'thin': 670249293, 'king': 670336950, 'super-king': 670344884, 'baby': 670346291}
SKY = {'classic': ('#F1FAFE', '#B4E1F2'), 'bio': ('#F3F9F8', '#D3E6E3'), 'thin': ('#F4FBFB', '#CFE9E9'), 'king': ('#EAF6FC', '#A9D6EC'), 'super-king': ('#E3F1FA', '#8FC6E4'), 'baby': ('#F3FAFB', '#CFE6EA')}
raw = lambda k, n: Image.open(os.path.join(Z, 'raw', '%d-%d' % (ID[k], n)))
hx = lambda c: tuple(int(c[i:i + 2], 16) for i in (1, 3, 5))
def sky(k, w, h):   # a quiet slope from the model's palest to its light colour, no glow
    a, b = (np.array(hx(c), float) for c in SKY[k]); y, x = np.mgrid[0:h, 0:w]; t = np.clip((y / h) * .8 + (1 - x / w) * .2, 0, 1)[..., None]; g = np.random.default_rng(3).normal(0, .6, (h, w, 1)); return Image.fromarray(np.clip(a * (1 - t) + b * t + g, 0, 255).astype('uint8'))
def flat(im, bg=(255, 255, 255)):
    if im.mode != 'RGBA': return im.convert('RGB')
    b = Image.new('RGB', im.size, bg); b.paste(im, mask=im.split()[3]); return b
EDGE = {   # the outline of the pillow in its studio photograph, on a 1200 px wide frame
    'bio': [(70, 352), (72, 300), (85, 250), (118, 218), (165, 203), (215, 185), (262, 140), (300, 95), (330, 78), (365, 76), (420, 92), (600, 143), (800, 205), (960, 252), (1050, 275), (1080, 295), (1087, 335), (1087, 385), (1060, 420), (980, 505), (900, 585), (850, 640), (822, 652), (780, 640), (600, 570), (400, 487), (200, 418), (90, 378)],
    'thin': [(108, 310), (112, 285), (128, 268), (160, 258), (400, 215), (700, 163), (835, 141), (855, 143), (880, 155), (980, 240), (1080, 320), (1125, 360), (1141, 395), (1140, 425), (1118, 447), (1080, 458), (800, 530), (500, 600), (345, 623), (322, 620), (305, 603), (210, 470), (120, 340)]}
def onto(k, im, white=255):   # a studio photograph with its own light and shadow: only its backdrop takes the model's colour; the pillow keeps the colour it was photographed in
    im = im.convert('RGB'); a = np.asarray(im, float); q = im.width / 1200; m = Image.new('L', im.size, 0); ImageDraw.Draw(m).polygon([(x * q, y * q) for x, y in EDGE[k]], fill=255)
    m = np.asarray(m.filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(5 * q)), float)[..., None] / 255
    return Image.fromarray(np.clip(np.clip(a / white, 0, 1) * np.asarray(sky(k, *im.size), float) * (1 - m) + a * m, 0, 255).astype('uint8'))
def cut(im, thr=12): im = im.convert('RGBA'); return im.crop(im.split()[3].point(lambda v: 255 if v > thr else 0).getbbox())
def on(k, im, w, h, fill=.86, cy=.53, cx=.5, shade=70, own=False):   # a cut-out standing on the model's sky; own: the picture carries its own shadow
    b = sky(k, w, h); s = min(w * fill / im.width, h * fill / im.height); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS); x, y = round(w * cx - im.width / 2), round(h * cy - im.height / 2)
    if not own: a = im.split()[3]; sh = Image.new('L', (w, h), 0); sh.paste(a.point(lambda v: v * shade // 255), (x, y + round(h * .045))); b.paste((38, 78, 104), mask=sh.filter(ImageFilter.GaussianBlur(w / 45)))
    b.paste(im, (x, y), im); return b
def key(im, lo, hi, dark=False, grow=0):   # the backdrop becomes transparent: only what is joined to the border goes, softly
    im = im.convert('RGB'); a = np.asarray(im, float); v = a.max(2) if dark else 255 - np.abs(255 - a).max(2); m = Image.fromarray(np.where((v <= lo) if dark else (v >= hi), 255, 0).astype('uint8')); p = Image.new('L', (im.width + 2, im.height + 2), 255); p.paste(m, (1, 1)); ImageDraw.floodfill(p, (0, 0), 128)
    q = p.crop((1, 1, im.width + 1, im.height + 1)).point(lambda t: 0 if t == 128 else 255).filter(ImageFilter.MinFilter(3 + 2 * grow)).filter(ImageFilter.GaussianBlur(1.3)); im = im.convert('RGBA'); im.putalpha(q); return im.crop(q.getbbox())
def blob(im, test):   # the largest joined shape that passes the test
    from scipy.ndimage import label, binary_fill_holes, binary_opening, gaussian_filter
    a = np.asarray(im.convert('RGB'), float); m = binary_opening(test(a), iterations=3); l, n = label(m); c = np.bincount(l.ravel()); c[0] = 0; m = binary_fill_holes(l == c.argmax()); al = np.clip((gaussian_filter(m.astype(float), 2.2) - .55) / .4, 0, 1); im = im.convert('RGBA'); im.putalpha(Image.fromarray((al * 255).astype('uint8'))); return im.crop(im.split()[3].getbbox())
def save(k, im, name, lim=1800, q=82):
    if max(im.size) > lim: s = lim / max(im.size); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    d = os.path.join(R, k); os.makedirs(d, exist_ok=True); p = os.path.join(d, name + '.webp'); im.save(p, 'WEBP', quality=q, method=6, **({'alpha_quality': 88} if im.mode == 'RGBA' else {})); print(k, name, im.size, os.path.getsize(p) // 1024, 'KB')
def full(n): return Image.open(os.path.join(F, n + '.png'))
part = sys.argv[3] if len(sys.argv) > 3 else 'all'
if part in ('all', 'photo'):
    for a, b in (('cv0', 'cv1'), ('cv2', 'cv2'), ('cv3', 'cv3')): os.makedirs(os.path.join(R, 'shared'), exist_ok=True); shutil.copy(os.path.join(AMB, a + '.webp'), os.path.join(R, 'shared', b + '.webp'))
    for f in ('postv0.jpg', 'postv1.jpg', 'bucket.webp', 'block.webp'): shutil.copy(os.path.join(AMB, f), os.path.join(R, 'shared', f))
    wv = cut(raw('thin', 4)); a = wv.split()[3].getbbox(); wv = flat(wv); save('shared', wv.crop((4, 4, wv.width - 4, wv.height - 4)), 'weave', 1400)                       # half under cotton, half bare
    save('shared', wv.crop((round(wv.width * .46), 6, wv.width - 6, round(wv.height * .56))), 'cv0', 700)        # the bare latex: the choice "without a case"
    rear = cut(raw('classic', 3)); rear = rear.crop((round(rear.width * .30), 0, rear.width, rear.height)); child = flat(raw('classic', 1)).crop((900, 130, 2460, 1170)); cased = key(flat(raw('classic', 5)), 0, 250)
    for k in ('classic', 'thin'):
        w, h = 1684, 1120; b = sky(k, w, h); s = w / rear.width; im = rear.resize((w, round(rear.height * s)), Image.LANCZOS); b.paste(im, (0, h - im.height), im); save(k, b, 'sleeper'); save(k, child, 'child')
        save(k, on(k, cased, 1500, 1000, .74, .5), 'cased', 1300)
    c = cut(raw('classic', 0)); save('classic', on('classic', c, 1900, 1264, .82, .52), 'hero'); save('classic', on('classic', cut(raw('classic', 6), 90), 1684, 1120, .86, .5), 'cotton')
    save('classic', flat(raw('classic', 7)).crop((300, 120, 3850, 2500)), 'stones')
    n = raw('classic', 9).convert('RGB').crop((0, 0, 2732, 1690)); night = blob(n, lambda a: a.min(2) > 172); save('classic', on('classic', night, 1500, 1000, .84, .5), 'night')
    t = raw('thin', 0).convert('RGB'); save('thin', onto('thin', t.crop((60, 280, 2560, 1943)), 235), 'hero', 1900)
    lat = flat(raw('classic', 1)).crop((1500, 560, 2470, 1206))       # the bare latex of the Classic pillow in daylight, from the photograph with the sleeping child
    for k in ('classic', 'thin', 'king', 'super-king'): save(k, lat, 'finished', 1200)
    bk = Image.open(os.path.join(R, 'shared', 'block.webp')).convert('RGB'); bk.thumbnail((480, 480)); save('shared', bk, 'band', 320)
    save('bio', onto('bio', raw('bio', 0).convert('RGB').crop((60, 180, 2670, 1917))), 'hero', 1900); fo = flat(raw('bio', 1)); save('bio', fo.crop((120, 800, 1320, 1600)), 'finished', 1200)
    b5 = raw('bio', 5).convert('RGBA'); b5.putalpha(b5.split()[3].point(lambda v: max(0, (v - 10) * 255 // 245))); b5 = b5.crop((60, 160, 1000, 790)); save('bio', on('bio', b5, 1684, 1120, .9, .54, own=True), 'studio'); save('bio', on('bio', cut(raw('bio', 4), 90), 1684, 1120, .8, .5), 'cased'); save('bio', flat(raw('bio', 1)).crop((60, 480, 1960, 1921)), 'forest')
    m = flat(raw('bio', 2)); m = key(m.crop((10, 10, 1381, 640)), 0, 252); w, h = 1684, 1120; b = sky('bio', w, h); q = m.crop((round(m.width * .36), 0, m.width, m.height)); s = w / q.width; q = q.resize((w, round(q.height * s)), Image.LANCZOS); b.paste(q, (0, h - q.height), q); save('bio', b, 'sleeper')
    for k in ('king', 'super-king'):
        im = raw(k, 0).convert('RGB'); c = blob(im, lambda a: (a[..., 0] > 150)); print(k, 'cut', c.size); save(k, on(k, c, 1900, 1264, .9, .52), 'hero'); C = c.crop((round(c.width * (.5 if k == 'king' else .62)), 0, c.width, c.height)); C = C.crop(C.split()[3].getbbox()); w, h = 1684, 1120; q = min(w * .93 / C.width, h * .92 / C.height); C = C.resize((round(C.width * q), round(C.height * q)), Image.LANCZOS); b = sky(k, 1684, 1120); D = Image.new('RGBA', (C.width, h)); D.paste(C, (0, (h - C.height) // 2)); B = on(k, D, w, h, 1.0, .5, C.width / 2 / w); save(k, B, 'open')
    save('baby', flat(raw('baby', 1)), 'hero', 1900); save('baby', flat(raw('baby', 2)), 'girl'); save('baby', on('baby', cut(raw('baby', 0), 60), 1100, 733, .8, .5), 'cased', 1100)
if part in ('all', 'draw'):
    for k in ID:
        d = os.path.join(Z, 'draw', k)
        for f in sorted(os.listdir(d)): save(k, Image.open(os.path.join(d, f)).convert('RGB'), 'd-' + f[:-4], 1700, 88)
# the 3D pictures (render3d.py) are used only as the diagram of Look Inside (tools/inside.py): every picture of a pillow on the pages is a photograph (owner, 26 Dec 2026)
