"""Web copies of the Baby & Junior pictures. Input folder: the live page's own pictures (addresses in PROJECT_STATUS.md) under short names, and the shared
bucket.webp / macro.webp / film posters of partners/source/media-web. The mattress is cut out by hand-traced lines and set on light airy grounds (white in the middle, a breath of ice blue at
the edges); cotton and latex are brought from the photograph's peach to the cotton white they have in daylight, nothing else is changed. Usage: python3 -I baby/tools/media.py <input-folder> <shared-media-folder> <repo>/baby"""
import sys, os, json
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
IN, SH, ROOT = sys.argv[1:4]
OUT = os.path.join(ROOT, 'source', 'media-web')
MID, PALE = (196, 222, 241), (222, 238, 249)
o = lambda n, d=IN: Image.open(os.path.join(d, n)).convert('RGB')
def air(W, H, edge):
    y, x = np.mgrid[0:H, 0:W].astype(float); t = np.clip(np.hypot((x - W * .46) / W, (y - H * .38) / H) * 1.45, 0, 1)[..., None] ** 1.4; return np.array([250., 253, 255]) * (1 - t) + np.array(edge, float) * t
def cotton(a, k=.5, up=1.03, deep=1.25):
    x = np.power(np.clip(a / 255, 0, 1), deep); y = (x * [.299, .587, .114]).sum(2, keepdims=True); return np.clip((x * (1 - k) + y * k * np.array([1.0, .996, .975])) * up, 0, 1) * 255
def save(im, n, q=84): im.save(os.path.join(OUT, n + '.webp'), quality=q, method=6)
OPEN = [(31,283),(33,274),(60,251),(90,222),(120,195),(150,168),(180,142),(205,122),(230,109),(255,102.5),(280,100),(300,100.5),(318,104),(345,118),(372,131),(400,126.5),(440,122.5),(455,118),(500,98),(560,70),(600,52),(640,40.5),(660,38.5),(672,40),(700,48),(760,64),(820,81),(880,97),(925,108),(940,113),(944.5,120),(943,150),(940,190),(936,198),(900,220),(800,286),(700,352),(600,416),(500,481),(455,511),(435,522),(415,526),(395,522),(300,484),(200,446),(100,404),(45,380),(32,372),(26,362),(23.5,330),(23.5,305),(25,292)]
SHUT = [(35,270),(39,262),(50,255),(100,235),(200,191),(350,133),(500,77),(600,40),(645,22.5),(668,22),(720,34.5),(800,55),(900,82),(950,94.5),(964,100),(969,108),(967,150),(965,183),(958,187),(800,292),(650,394),(500,495),(455,517),(430,522),(405,518),(300,479),(150,416),(40,370),(34,363),(32,300)]
def cut(name, poly, W, H, k, ox, oy, ground):
    """the crop (320,150)-(1300,720) of the picture at scale k with its corner at (ox, oy) on a W x H ground; outside the line the photograph's own soft shadow is kept"""
    src = o(name).crop((320, 150, 1300, 720)); s = 4
    m = Image.new('L', (980 * s, 570 * s)); ImageDraw.Draw(m).polygon([(x * s, y * s) for x, y in poly], fill=255); m = m.resize((980, 570), Image.LANCZOS)
    size = (round(980 * k), round(570 * k)); a = np.asarray(src.resize(size, Image.LANCZOS), float); m = np.asarray(m.resize(size, Image.LANCZOS), float)[..., None] / 255
    shade = np.clip(a.min(2, keepdims=True) / 250, 0, 1); shade[shade > .985] = 1
    G = air(W, H, ground); full = G.copy(); X0, Y0 = max(0, ox), max(0, oy); X1, Y1 = min(W, ox + size[0]), min(H, oy + size[1]); sl = (slice(Y0 - oy, Y1 - oy), slice(X0 - ox, X1 - ox))
    full[Y0:Y1, X0:X1] = cotton(a)[sl] * m[sl] + G[Y0:Y1, X0:X1] * shade[sl] ** 1.1 * (1 - m[sl])
    return Image.fromarray(np.clip(full, 0, 255).round().astype('uint8'))
def on(name, poly, size, ground):
    """a detail on white paper: outside the traced line the paper becomes the ground and keeps its soft shadow"""
    im = o(name); s = 4; m = Image.new('L', (im.width * s, im.height * s)); ImageDraw.Draw(m).polygon([(x * s, y * s) for x, y in poly], fill=255)
    a = np.asarray(im.resize(size, Image.LANCZOS), float); m = np.asarray(m.resize(size, Image.LANCZOS), float)[..., None] / 255; sh = np.clip(a.min(2, keepdims=True) / 250, 0, 1); sh[sh > .985] = 1
    return Image.fromarray(np.clip(cotton(a) * m + air(size[0], size[1], ground) * sh * (1 - m), 0, 255).round().astype('uint8'))
save(cut('open.webp', OPEN, 1270, 842, 1.22, 40, 95, MID), 'open')
save(cut('closed.webp', SHUT, 1200, 640, 1.08, 72, 32, MID), 'closed')
save(cut('closed.webp', SHUT, 760, 330, .56, 105, 8, PALE), 'sel')
# Look Inside, taken apart: the closed mattress is cut along its zip into the upper and the lower cover (both the live photograph); the latex core between them is drawn in the same
# perspective, in the colour of the core in the live picture of the opened mattress. All are 1480 x 1070 with a transparent ground and lie exactly on each other when it is closed.
K, OX, OY, SW, SHT = 1.2, 30, 225, 1480, 1070
BACK = SHUT[:SHUT.index((969, 108)) + 1]; FOOT = SHUT[SHUT.index((967, 150)):]
ZIP = [(35,281),(60,288),(100,301),(200,334),(300,370),(380,400),(408,409),(425,411),(445,409),(470,398),(520,368),(600,318),(700,259),(800,200),(900,140),(950,112),(968,106)]
P2 = lambda P, dx=0, dy=0: [((x + dx) * K + OX, (y + dy) * K + OY) for x, y in P]
def mask(P, soft=0):
    m = Image.new('L', (SW * 2, SHT * 2)); ImageDraw.Draw(m).polygon([(x * 2, y * 2) for x, y in P], fill=255); m = m.resize((SW, SHT), Image.LANCZOS)
    return np.asarray(m.filter(ImageFilter.GaussianBlur(soft)) if soft else m, float)[..., None] / 255
ph = np.full((SHT, SW, 3), 255.); sz = (round(980 * K), round(570 * K)); big = np.asarray(o('closed.webp').crop((320, 150, 1300, 720)).resize(sz, Image.LANCZOS), float); ph[OY:OY + sz[1], OX:OX + sz[0]] = big
def layer(rgb, al, n): save(Image.fromarray(np.concatenate([np.clip(rgb, 0, 255), np.clip(al, 0, 1) * 255], 2).round().astype('uint8'), 'RGBA'), n, 82)
UPOLY = P2(BACK + ZIP[::-1]); layer(cotton(ph), mask(UPOLY), 'upper')
rng = np.random.default_rng(7)
def grain(v): n = Image.fromarray((rng.random((SHT, SW)) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.1)); n = np.asarray(n, float); return ((n - n.mean()) / n.std() * v)[..., None]
# the lower cover: the photographed sides, and the plain inside of the cover above them (back wall, floor, the zip on its rim)
side = mask(P2(ZIP + FOOT)); well = mask(P2(BACK + ZIP[::-1])); floor = mask(P2([(x, y + 58) for x, y in BACK] + ZIP[::-1]), 7) * well
inner = np.array([231., 230, 226]) * (1 - floor) + np.array([245., 244, 240]) * floor + grain(1.6)
rim = Image.new('L', (SW * 2, SHT * 2)); d = ImageDraw.Draw(rim); d.line([(x * 2, y * 2) for x, y in P2(BACK, 0, 3)], fill=255, width=15, joint='curve'); d.line([(x * 2, y * 2) for x, y in P2(ZIP, 0, 1)], fill=255, width=9, joint='curve'); rim = np.asarray(rim.resize((SW, SHT), Image.LANCZOS), float)[..., None] / 255 * well
inner = inner * (1 - rim) + np.array([250., 251, 253]) * rim
shade = np.clip(ph.min(2, keepdims=True) / 250, 0, 1); shade[shade > .985] = 1; shade = np.where(mask(P2(BACK + FOOT)) > .02, 1, shade); body = np.maximum(side, well)
rgb = np.where(body > 0, cotton(ph) * side + inner * (1 - side), np.array([58., 84, 108])); layer(rgb, np.maximum(body, (1 - shade) * .8), 'lower'); layer(cotton(ph), side, 'sides')
# the core: the same outline a little smaller, 60 deep; its channels stand in rows, seen through the perspective of the top
C0 = (500, 215); IN_ = lambda P: [(C0[0] + (x - C0[0]) * .965, C0[1] + (y - C0[1]) * .955) for x, y in P]
top = IN_(BACK + ZIP[::-1]); rimk = IN_(ZIP); KP = IN_(BACK) + [(x, y + 60) for x, y in rimk[::-1]]
q0 = [(0, 0), (1, 0), (1, 1), (0, 1)]; q1 = IN_([(20, 268), (655, 12), (985, 100), (430, 424)]); A = []
for (u, v), (x, y) in zip(q0, q1): A += [[u, v, 1, 0, 0, 0, -u * x, -v * x], [0, 0, 0, u, v, 1, -u * y, -v * y]]
Hm = np.linalg.solve(np.array(A, float), np.array([c for p in q1 for c in p], float)); hm = lambda u, v: ((Hm[0] * u + Hm[1] * v + Hm[2]) / (Hm[6] * u + Hm[7] * v + 1), (Hm[3] * u + Hm[4] * v + Hm[5]) / (Hm[6] * u + Hm[7] * v + 1))
dots = Image.new('L', (SW * 2, SHT * 2)); lip = Image.new('L', (SW * 2, SHT * 2)); dd, dl, holes = ImageDraw.Draw(dots), ImageDraw.Draw(lip), []
for r in range(22):
    for c in range(9 if r % 2 else 10):
        u, v = .045 + r * .0434, .06 + (c + (.5 if r % 2 else 0)) * .0978; ring = P2([hm(u + .0052 * np.cos(t), v + .0118 * np.sin(t)) for t in np.linspace(0, 2 * np.pi, 20)[:-1]])
        dd.polygon([(x * 2, y * 2) for x, y in ring], fill=255); dl.polygon([(x * 2, y * 2 + 3) for x, y in ring], fill=255); x, y = P2([hm(u, v)])[0]; holes.append((round(x), round(y)))
f = lambda im, b: np.asarray(im.resize((SW, SHT), Image.LANCZOS).filter(ImageFilter.GaussianBlur(b)), float)[..., None] / 255
yy = np.linspace(0, 1, SHT)[:, None, None]; t = np.array([254., 251, 243]) * (1 - .035 * yy) + grain(2.2); hol, lp = f(dots, .7), f(lip, .7); t = t + 9 * np.clip(lp - hol, 0, 1); t = t * (1 - .62 * hol) + np.array([176., 158, 118]) * .62 * hol
front = [p for p in rimk if p[0] <= 426]; left = mask(P2(front + [(x, y + 62) for x, y in front[::-1]]), 5); sd = np.array([236., 231, 217]) * left + np.array([245., 241, 230]) * (1 - left) + grain(3.4)
tm = mask(P2(top), .8); edge = Image.new('L', (SW, SHT)); ImageDraw.Draw(edge).line(P2(rimk), fill=255, width=4, joint='curve'); e = np.asarray(edge.filter(ImageFilter.GaussianBlur(1.5)), float)[..., None] / 255
layer((t * tm + sd * (1 - tm)) * (1 - e * .5) + 255 * e * .5, mask(P2(KP)), 'latex')
save(Image.fromarray(air(SW, SHT, MID).round().astype('uint8')), 'ground', 70)
pt = lambda P: ' '.join(f'{round(x)},{round(y)}' for x, y in P)
json.dump({'w': SW, 'h': SHT, 'upper': pt(UPOLY), 'lower': pt(P2(BACK + FOOT)), 'core': pt(P2(KP)), 'zip': pt(P2(ZIP)), 'holes': holes}, open(os.path.join(ROOT, 'src', 'inside.json'), 'w'), separators=(',', ':'))
save(on('quilt.webp', [(0,177),(60,151),(240,79),(430,3),(440,0),(505,0),(560,15),(660,41.5),(660,217),(600,255),(528,300),(0,300)], (1056, 480), MID), 'quilt')
save(on('zip.webp', [(0,0),(340,0),(340,88),(280,124),(200,175),(145,211),(130,218),(105,218),(90,214),(0,183)], (680, 440), MID), 'zip')
# the cut core stands on orange-brown wood: the wood becomes light air with a soft shadow at its foot, the latex cotton white
a = np.asarray(o('core.webp').resize((1200, 799), Image.LANCZOS), float); sat = (a.max(2) - a.min(2)) / (a.max(2) + 1); wood = Image.fromarray((((sat > .33) | (a.max(2) < 95)) * 255).astype('uint8')).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(5))
for p in ((3, 400), (3, 60), (40, 790), (300, 790), (3, 790), (300, 10), (600, 790)):   # only the wood that touches the edge of the picture, never a shadow inside a channel
    if wood.getpixel(p) == 255: ImageDraw.floodfill(wood, p, 128)
W0 = wood.point([255 if v == 128 else 0 for v in range(256)]).filter(ImageFilter.MaxFilter(3)); w = np.asarray(W0.filter(ImageFilter.GaussianBlur(1.6)), float)[..., None] / 255
sh = np.roll(255 - np.asarray(W0, float), 26, 0); sh[:26] = 0; sh = 1 - .3 * np.asarray(Image.fromarray(sh.astype('uint8')).filter(ImageFilter.GaussianBlur(30)), float)[..., None] / 255
CORE_IMG = Image.fromarray(np.clip(cotton(a, .3, 1.08, .8) * (1 - w) + air(1200, 799, MID) * sh * w, 0, 255).round().astype('uint8')); save(CORE_IMG, 'core')
a = np.asarray(o('macro.webp', SH).crop((60, 0, 1430, 1100)).resize((1200, 964), Image.LANCZOS), float); low = np.asarray(Image.fromarray(a.astype('uint8')).filter(ImageFilter.GaussianBlur(90)), float).mean(2, keepdims=True); a = np.clip(a * (205 / low) ** .7, 0, 255); save(Image.fromarray(cotton(a, .6, 1.06, .9).round().astype('uint8')), 'macro')
a = np.asarray(o('bucket.webp', SH).crop((0, 330, 1578, 1540)).resize((1200, 920), Image.LANCZOS), float) / 255; save(Image.fromarray(np.clip(np.power(a, .78) * np.array([.99, 1.02, 1.05]) * 255, 0, 255).round().astype('uint8')), 'bucket', 80)
save(o('s6386699129.webp').crop((0, 100, 2732, 1900)).resize((1300, 857), Image.LANCZOS), 'child', 82)
save(o('pillow.webp').crop((60, 60, 1520, 760)).resize((1200, 575), Image.LANCZOS), 'pillow', 82)
save(CORE_IMG.crop((330, 60, 900, 600)).resize((170, 161), Image.LANCZOS), 'band')
# the first frame of the origin film is almost black: its poster is the tapping photograph of the Orthopaedic model (tapping.jpg)
Image.open(os.path.join(IN, 'tapping.jpg')).convert('RGB').crop((0, 96, 320, 276)).resize((600, 338), Image.LANCZOS).save(os.path.join(OUT, 'postv0.jpg'), quality=82, optimize=True)
for n in ('postv1.jpg', 'poste.jpg'): open(os.path.join(OUT, n), 'wb').write(open(os.path.join(SH, n), 'rb').read())
