"""Web copies of the Partners pictures. Input: the owner's originals (folder A), the live product gallery (folder L) and Ambient's web copies (shared
latex and fabric close-ups, film posters); all of them stay untouched. Output: partners/source/media-web.
The product photographs were delivered on white with baked claims and leader lines: the mattress is cut out, its own soft shadow kept, and it is set on one
matt graphite ground so that the perforations, the edge of the topper and the join can be seen. Nothing is drawn onto the product.
Run: python3 -I partners/tools/media.py <owner-folder> <live-folder>   (needs opencv-python-headless, numpy, pillow)"""
import os, sys, numpy as np, cv2
from PIL import Image
A, L = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'source', 'media-web'); AMB = os.path.join(HERE, '..', '..', 'ambient', 'source', 'media-web')
os.makedirs(OUT, exist_ok=True)
GROUND = np.array([206, 225, 240], np.float32)   # light air: white in the middle, ice blue at the edges (25 Dec 2026, the owner: fresh, no dark grounds)
def rgb(p): return np.array(Image.open(p).convert('RGB'))
def cotton(x, k=.52, up=1.05):
    """x: 0..1; the photograph's peach is brought to the cotton white that natural latex has in daylight"""
    y = (x * [.299, .587, .114]).sum(axis=2, keepdims=True); return np.clip((x * (1 - k) + y * k * np.array([1.0, .995, .97], np.float32)) * up, 0, 1)
def save(a, name, lim=1920, q=84):
    im = a if isinstance(a, Image.Image) else Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    if max(im.size) > lim: s = lim / max(im.size); im = im.resize((round(im.size[0] * s), round(im.size[1] * s)), Image.LANCZOS)
    p = os.path.join(OUT, name + '.webp'); im.save(p, 'WEBP', quality=q, method=6); print(name, im.size, os.path.getsize(p) // 1024, 'KB')
def studio(a, mask, clean=(), depth=1.0, cast=False, tint=(.985, 1.004, .99), cot=(.52, 1.05)):
    """a: the photograph on white; mask: 0..1 the mattress; clean: boxes of baked words outside the mattress"""
    f = a.astype(np.float32); lum = f.min(axis=2) / 254.0
    sh = np.clip(cv2.GaussianBlur(lum, (0, 0), 5), 0, 1)
    for x0, y0, x1, y1 in clean: sh[y0:y1, x0:x1] = 1
    if cast:   # the original's shadow lies under the baked words: a plain soft one from the outline instead
        k = cv2.warpAffine(mask, np.float32([[1, 0, 10], [0, 1, 34]]), (mask.shape[1], mask.shape[0])); sh = 1 - .30 * cv2.GaussianBlur(k, (0, 0), 24)
    sh = cv2.GaussianBlur(sh, (0, 0), 7)
    h, w = lum.shape; yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); light = 1.42 - .52 * np.clip(np.hypot((xx - w * .45) / w, (yy - h * .35) / h), 0, 1)
    bg = GROUND * (light * (1 - (1 - sh) * 1.25))[..., None]
    g = (f / 255.0); g = cotton(np.power(g, 1.0 + .75 * depth) * np.array(tint, np.float32), *cot)      # the perforations and the edges, a little deeper; the hue is the photograph's own
    m = mask[..., None]; return bg * (1 - m) + g * 255 * m
def solid(m, close=25, er=2):
    m = cv2.morphologyEx(m.astype(np.uint8) * 255, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (close, close)))
    c, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); c = max(c, key=cv2.contourArea)
    o = np.zeros_like(m); cv2.drawContours(o, [c], -1, 255, -1); o = cv2.morphologyEx(o, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (33, 33)))
    o = cv2.erode(o, np.ones((3, 3), np.uint8), iterations=er); return cv2.GaussianBlur(o, (0, 0), 1.4).astype(np.float32) / 255
def chroma(a, t): f = cv2.GaussianBlur(a, (0, 0), 1.2).astype(np.int16); return (f[..., 0] - f[..., 2]) > t

# 1. the front view (A09): two cores, one topper
a = rgb(os.path.join(A, 'Untitled Copy 2.webp'))[380:1560, 0:1846]
front = studio(a, solid(chroma(a, 7))); save(front, 'front')
# 1b. the same photograph in two parts, for "Touch the Bed": the two mattresses with their tops shown (the topper's own surface, laid 45 px lower and parted at
#     the join) and the topper alone on a transparent ground. An illustration made of the photograph's own surfaces.
H, W2 = a.shape[:2]; m0 = solid(chroma(a, 7)); PAD = 77
def quad(im, src, dst): return cv2.warpPerspective(im, cv2.getPerspectiveTransform(np.float32(src), np.float32(dst)), (W2, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
latex = cotton(np.power(a.astype(np.float32) / 255, 1.75) * np.array([.985, 1.004, .99], np.float32)) * 255
S0 = [(330, 392), (1440, 392), (1630, 684), (142, 684)]; tops = np.zeros((H, W2), np.float32); T = np.zeros_like(latex)
for (x0, x1, xa, xb) in [(120, 883, 316, 884), (885, 1651, 889, 1456)]:
    u0 = (x0 - 120) / 1531; u1 = (x1 - 120) / 1531; src = [(330 + 1110 * u0, 392), (330 + 1110 * u1, 392), (142 + 1488 * u1, 684), (142 + 1488 * u0, 684)]; dst = [(xa, 432), (xb, 432), (x1 - 2, 764), (x0 + 3, 764)]
    k = np.zeros((H * 2, W2 * 2), np.uint8); cv2.fillConvexPoly(k, (np.float32(dst) * 2).astype(np.int32), 255); k = cv2.resize(k, (W2, H), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    k = cv2.GaussianBlur(k, (0, 0), 1.2); T = T * (1 - k[..., None]) + quad(latex, src, dst) * k[..., None]; tops = np.maximum(tops, k)
yy = np.mgrid[0:H, 0:W2][0]; face = m0 * np.clip((yy - 760) / 6.0, 0, 1); T *= np.clip(.90 + .1 * (yy - 432) / 330, .9, 1)[..., None]
def ground(h, w):
    y, x = np.mgrid[0:h, 0:w].astype(np.float32); return GROUND * (1.42 - .52 * np.clip(np.hypot((x - w * .5) / w, (y - h * .42) / h), 0, 1))[..., None]
big = ground(H + 2 * PAD, W2); mm = np.maximum(tops, face); sh = cv2.GaussianBlur(cv2.warpAffine(mm, np.float32([[1, 0, 0], [0, 1, 26]]), (W2, H)), (0, 0), 22)
R = big[PAD:PAD + H]; R *= (1 - .42 * sh)[..., None]; R[:] = R * (1 - tops[..., None]) + T * tops[..., None]; R[:] = R * (1 - face[..., None]) + latex * face[..., None]
M2 = T * tops[..., None] + latex * face[..., None] * (1 - tops[..., None]); am = np.maximum(tops, face); t = np.dstack([M2 / np.maximum(am, .02)[..., None], am * 255]).clip(0, 255).astype(np.uint8)   # the two mattresses alone, for the take-apart motion
Image.fromarray(t, 'RGBA').crop((0, 420, W2, 910)).save(os.path.join(OUT, 'touchmats.webp'), 'WEBP', quality=86, method=6)
al = m0 * np.clip((733 - yy) / 2.5, 0, 1); t = np.dstack([latex, al * 255]).clip(0, 255).astype(np.uint8)[370:745, 110:1665]; Image.fromarray(t, 'RGBA').save(os.path.join(OUT, 'touchtop.webp'), 'WEBP', quality=86, method=6)
# 2. the three-quarter view (A08): the leader lines are taken out of the latex, the words outside it are left behind
a = rgb(os.path.join(A, 'Untitled.webp'))[300:1700, 0:1930].copy()
g = cv2.cvtColor(a, cv2.COLOR_RGB2GRAY); ln = np.zeros_like(g)
for (x0, y0), (x1, y1) in [((300, 455), (882, 635)), ((180, 1455), (362, 1210)), ((750, 1660), (975, 1393))]: cv2.line(ln, (x0, y0 - 300), (x1, y1 - 300), 255, 13)
dark = (g.astype(np.int16) - cv2.medianBlur(g, 21).astype(np.int16)) < -14; ln = cv2.dilate((ln > 0).astype(np.uint8) * dark.astype(np.uint8), np.ones((5, 5), np.uint8))
a = cv2.inpaint(a, ln, 6, cv2.INPAINT_TELEA)
words = [(0, 60, 720, 300), (0, 1090, 620, 1400), (560, 1330, 1240, 1400)]
b = a.copy()
for x0, y0, x1, y1 in [(0, 60, 720, 160), (0, 1125, 620, 1400), (560, 1345, 1200, 1400)]: b[y0:y1, x0:x1] = 254
save(studio(b, solid(chroma(b, 7)), words), 'angle')
# 3. the topper rolled back over the two cores, and the finished mattress (A01, with its own transparency)
im = Image.open(os.path.join(A, 'Untitled.png')).convert('RGBA'); al = np.array(im)[..., 3].astype(np.float32) / 255
w = Image.new('RGB', im.size, (254, 254, 254)); w.paste(im, mask=im.split()[3]); a = np.array(w)
def part(x0, x1, y0, y1, wipe, name, t, close=25, **kw):
    p = a[y0:y1, x0:x1].copy()
    for q in wipe: p[q[1]:q[3], q[0]:q[2]] = 254
    save(studio(p, solid(t(p), close), wipe, **kw), name)
part(60, 1400, 60, 912, [(660, 0, 1340, 38), (878, 36, 944, 82), (0, 555, 480, 660), (60, 515, 290, 562), (838, 730, 1340, 852)], 'reveal', lambda p: (cv2.GaussianBlur(p, (0, 0), 1.2).min(axis=2) < 246) & (np.array(al[60:912, 60:1400]) > .97), 31, cast=True, tint=(1.0, 1.0, .985))
part(1420, 2732, 200, 860, [(0, 0, 1312, 45), (0, 520, 260, 660)], 'finished', lambda p: chroma(p, 9), 25, depth=.55, tint=(1.0, .985, .955), cot=(.7, 1.22))
Image.open(os.path.join(OUT, 'finished.webp')).crop((58, 22, 1262, 560)).save(os.path.join(OUT, 'sel.webp'), 'WEBP', quality=86, method=6)
# 4. the couple: a close crop between the baked words, toned to a cool morning light (tone only: nothing about the people is changed)
a = rgb(os.path.join(A, '2025_General_Rate_Card_Dunlop_VAT_included_zones_updated.webp'))[372:1270, 330:2560].astype(np.float32)
y = (a * [.299, .587, .114]).sum(axis=2, keepdims=True); warm = np.array([.97, 1.0, 1.04], np.float32); t = (a * .30 + y * .70) * warm * 1.62 / 255; t = np.clip(t, 0, 1); save((t * t * (3 - 2 * t) * .55 + t * .45) * 255, 'couple')
# 5. the material, close (live gallery): the claims panel at the right is cropped away
a = rgb(os.path.join(L, '5726504897.webp')); print(a.shape); g = cotton(np.power(a.astype(np.float32) / 255, 1.35), .5) * 255; save(g[0:, :int(a.shape[1] * .67)], 'macro', 1600)
save(a[int(a.shape[0]*.55):int(a.shape[0]*.9), int(a.shape[1]*.02):int(a.shape[1]*.42)], 'band', 320)
# 6. natural latex runs from the tree into the bowl (the owner, 25 Dec 2026)
if len(sys.argv) > 3: save(rgb(sys.argv[3]), 'bucket', 1578, 82)
for n in ['cv0', 'cv1', 'cv2', 'cv3', 'side', 'pillow', 'postv0', 'postv1', 'postz', 'postd', 'poste']:
    p = [x for x in os.listdir(AMB) if os.path.splitext(x)[0] == n]
    if not p: print('missing', n); continue
    open(os.path.join(OUT, p[0]), 'wb').write(open(os.path.join(AMB, p[0]), 'rb').read())
