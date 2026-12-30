"""The layers of every mattress, drawn in one perspective so that they lie exactly on each other. What a layer is made of comes from layers.json (thickness in cm, from
the published descriptions); here is only how cotton, latex, capsules and coconut coir look. Usage: python3 -I look-inside/render.py <out-folder> [model]"""
import sys, os, json, hashlib
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter
OUT = sys.argv[1]; HERE = os.path.dirname(os.path.abspath(__file__)); LAY = json.load(open(os.path.join(HERE, 'layers.json')))
SS, W, CM = 2, 1200, 6.0                      # drawn twice as large; picture width; pixels for one centimetre of height
Q = np.array([(34, 262), (742, 8), (1166, 120), (470, 432)], float)   # left, back, right and front corner of a mattress top, 200 x 100 cm
UV = np.array([(0, 0), (200, 0), (200, 100), (0, 100)], float)
def homog(a, b):
    A = []
    for (u, v), (x, y) in zip(a, b): A += [[u, v, 1, 0, 0, 0, -u * x, -v * x], [0, 0, 0, u, v, 1, -u * y, -v * y]]
    return np.append(np.linalg.solve(np.array(A), b.reshape(-1)), 1).reshape(3, 3)
Hm = homog(UV, Q); Hi = np.linalg.inv(Hm)
def pr(H, u, v): d = H[2, 0] * u + H[2, 1] * v + H[2, 2]; return (H[0, 0] * u + H[0, 1] * v + H[0, 2]) / d, (H[1, 0] * u + H[1, 1] * v + H[1, 2]) / d
rng = np.random.default_rng(11)
def blur(a, r): return gaussian_filter(a.astype("float32"), r, mode="nearest").astype(float)
def noise(h, w, r, k=1): n = rng.random((max(2, int(h / k)), max(2, int(w / k)))) - .5; n = np.asarray(Image.fromarray(n.astype('float32')).resize((w, h), Image.BICUBIC), float); n = blur(n, r) if r else n; return n / (n.std() + 1e-9)
def rrect(inset=0., r=5., n=14):
    p = []; a, b, c, d = inset, inset, 200 - inset, 100 - inset
    for cx, cy, t0 in ((c - r, d - r, 0), (a + r, d - r, 90), (a + r, b + r, 180), (c - r, b + r, 270)): p += [(cx + r * np.cos(np.radians(t0 + 90 * i / n)), cy + r * np.sin(np.radians(t0 + 90 * i / n))) for i in range(n + 1)]
    return np.array(p)
T = 14; TH, TW = 100 * T, 200 * T; ty, tx = np.mgrid[0:TH, 0:TW] / T
def relief(h, amp, k=.30):                    # light from the upper left; h in cm
    gy, gx = np.gradient(h * amp); return 1 + k * (-gx * .55 * T - gy * .85 * T) / np.sqrt(1 + (gx * T) ** 2 + (gy * T) ** 2)
ZONES = [(0, 22, .62), (22, 52, 1.0), (52, 78, .5), (78, 112, .8), (112, 140, .5), (140, 172, .72), (172, 200, .95)]   # seven areas, each with its own channel width
def holes(zoned):
    s = 2; im = Image.new('L', (TW * s // 2, TH * s // 2)); d = ImageDraw.Draw(im); f = T * s / 2
    x, i = 5.0, 0
    while x < 196:
        r = next(z[2] for z in ZONES if z[0] <= x < z[1]) if zoned else .8
        y = 5 + (2.5 if i % 2 else 0)
        while y < 96: d.ellipse([(x - r) * f, (y - r) * f, (x + r) * f, (y + r) * f], fill=255); y += 5
        x += 4.33; i += 1
    return np.asarray(im.resize((TW, TH), Image.LANCZOS), float) / 255
def top(kind):
    g = noise(TH, TW, 1.2); col = lambda *c: np.array(c, float)
    if kind.startswith('cotton'):
        if kind == 'cotton-zig': t = ((tx + 5 * np.abs(((ty / 10) % 2) - 1)) % 8.5) / 8.5; e = np.minimum(t, 1 - t) * 8.5
        elif kind == 'cotton-block': X, Y = tx % 9, (ty + 3.5 * (np.floor(tx / 9) % 2)) % 7; e = np.minimum(np.minimum(X, 9 - X), np.minimum(Y, 7 - Y))
        else: t = (tx % 10) / 10; e = np.minimum(t, 1 - t) * 10
        h = 1 - np.exp(-e / 1.5); h = blur(h + .045 * noise(TH, TW, 9, 3), 5); s = relief(h, 1.15, .20); st = np.exp(-(e / .28) ** 2) * (np.sin((tx + ty) * 9) > -.4)
        return col(250, 249, 245) * (s * (.95 + .055 * h) * (1 - .10 * blur(st, 1)))[..., None] + (g * 1.2)[..., None]
    if kind.startswith('latex'):
        o = holes('zone' in kind); lip = np.roll(o, 4, 0); a = col(253, 249, 238) * (1 + .012 * noise(TH, TW, 30, 8))[..., None] + (g * 1.7)[..., None]
        a = a + 10 * np.clip(lip - o, 0, 1)[..., None]; dk = .72 * o * (.75 + .25 * np.clip(np.roll(o, -5, 0), 0, 1)); a = a * (1 - dk[..., None]) + col(150, 130, 92) * dk[..., None]; j = np.exp(-((ty - 50) / .42) ** 2)[..., None] * .5 if 'split' in kind else 0; return a * (1 - j) + col(128, 112, 82) * j   # split: two sides lying next to each other, not glued
    if kind == 'capsule':
        c, ch = 10.4, 9.4; row = np.floor((ty - 3) / ch); ox = (row % 2) * c / 2; cx_ = (np.floor((tx - 4.5 - ox) / c) + .5) * c + 4.5 + ox; cy_ = (row + .5) * ch + 3
        X, Y = (tx - cx_) / (c / 2), (ty - cy_) / (ch / 2); inn = (cx_ > 9) & (cx_ < 191) & (cy_ > 7) & (cy_ < 93); r = np.hypot(X, Y); sq = (np.abs(X) ** 3.4 + np.abs(Y) ** 3.4) ** (1 / 3.4)
        dome = np.clip((.96 - sq) / .28, 0, 1); dome = dome * dome * (3 - 2 * dome); ring = np.exp(-((r - .5) / .17) ** 2) * .45; hole = np.clip((.27 - r) / .07, 0, 1); rim = ~inn
        h = np.where(rim, 1.0, dome * (.75 + ring)); h = blur(h, 4); s = relief(h, 1.7, .26); low = (1 - np.clip(blur(np.where(rim, 1, dome), 3), 0, 1))
        a = col(253, 249, 239) * s[..., None] + (g * 1.4)[..., None]; a = a * (1 - .30 * low[..., None]) + col(196, 184, 156) * .30 * low[..., None]; hole = np.where(rim, 0, hole)[..., None]
        return a * (1 - .78 * hole) + col(140, 122, 88) * .78 * hole
    if kind == 'coir':
        im = Image.new('L', (TW, TH), 118); d = ImageDraw.Draw(im)
        for i in range(30000):                # single fibres, lying every way
            x, y, t, l, v = rng.random() * TW, rng.random() * TH, rng.random() * np.pi, rng.uniform(20, 95), int(np.clip(rng.normal(122, 52), 8, 250)); bend = rng.uniform(-.5, .5); d.line([(x, y), (x + l / 2 * np.cos(t), y + l / 2 * np.sin(t)), (x + l / 2 * np.cos(t) + l / 2 * np.cos(t + bend), y + l / 2 * np.sin(t) + l / 2 * np.sin(t + bend))], fill=v, width=int(rng.integers(1, 4)))
        a = blur(np.asarray(im, float), .8); a = (a - a.mean()) / a.std(); return np.clip(col(124, 79, 46) + (a * 27)[..., None] * col(1, .82, .6), 18, 225)
def side(kind, s, z, h):                      # s: cm along the rim, z: 0 top .. 1 bottom, h: height in cm
    n = noise(*s.shape, 1.1)
    if kind.startswith('cotton'): t = (s % 6) / 6; q = np.sin(np.pi * t) ** .4; b = np.clip(np.minimum(z, 1 - z) * h / 1.6, 0, 1) ** .5; c = np.array([238., 237, 232]) * ((.90 + .10 * q) * (.90 + .10 * b))[..., None]; return c + (n * 1.6)[..., None]
    if kind == 'coir':
        lay = (z * h) % 1; k = noise(*s.shape, 0) * .5 + noise(*s.shape, 1.4); st = np.clip(np.abs(lay - .5) * 2, 0, 1) ** 6; return np.clip(np.array([92., 56, 31]) * (1 - .55 * st)[..., None] + (k * 17)[..., None] * np.array([1, .8, .55]), 14, 200)
    c = np.array([246., 240, 226]) + (n * 2.6)[..., None]
    if 'pins' in kind: p = np.abs((s % 5) - 2.5) < .32; m = (p & (z * h < h * .42) & (z * h > .1)) | ((np.abs(((s + 2.5) % 5) - 2.5) < .32) & (z * h > h * .56)); m = blur(m.astype(float), 1.0); c = c * (1 - .28 * m[..., None])
    return c
def layer(kind, cm, inset, r):
    """one slab: its picture (RGBA, twice as large) with the top corner of the drawing at y = 0"""
    hp = cm * CM; HH = int(446 + hp + 14); w, h = W * SS, HH * SS; yy, xx = np.mgrid[0:h, 0:w]; X, Y = (xx + .5) / SS, (yy + .5) / SS
    O = rrect(inset, r); ox, oy = pr(Hm, O[:, 0], O[:, 1]); poly = list(zip(ox * SS, oy * SS)); mt = Image.new('L', (w, h)); ImageDraw.Draw(mt).polygon(poly, fill=255)
    P = np.vstack([O, O[:1]]); px, py = np.append(ox, ox[0]), np.append(oy, oy[0]); L = np.append(0, np.cumsum(np.hypot(*np.diff(P, axis=0).T)))
    rim, arc, nx = np.full(w, -1e9), np.zeros(w), np.zeros(w); cx = (np.arange(w) + .5) / SS
    for i in range(len(O)):
        a, b = px[i], px[i + 1]
        if abs(b - a) < 1e-6: continue
        t = (cx - a) / (b - a); ok = (t >= 0) & (t <= 1); y = py[i] + t * (py[i + 1] - py[i]); better = ok & (y > rim); rim[better] = y[better]; arc[better] = (L[i] + t * (L[i + 1] - L[i]))[better]; nx[better] = np.arctan2(P[i + 1, 0] - P[i, 0], P[i, 1] - P[i + 1, 1])
    n = blur(np.repeat(np.cos(nx)[None], 3, 0), 3)[1]; z = (Y - rim[None]) / hp; ms = (z >= -.5 / hp) & (z <= 1) & (rim[None] > -1e8)
    u, v = pr(Hi, X, Y); tex = top(kind); iu, iv = np.clip(u * T, 0, TW - 1.01), np.clip(v * T, 0, TH - 1.01); a, b = iu.astype(int), iv.astype(int); fu, fv = (iu - a)[..., None], (iv - b)[..., None]
    t0 = (tex[b, a] * (1 - fu) + tex[b, np.minimum(a + 1, TW - 1)] * fu) * (1 - fv) + (tex[np.minimum(b + 1, TH - 1), a] * (1 - fu) + tex[np.minimum(b + 1, TH - 1), np.minimum(a + 1, TW - 1)] * fu) * fv
    t0 = t0 * (.985 + .03 * (1 - np.clip(Y / 446, 0, 1)))[..., None]
    sd = side(kind, np.repeat(arc[None], h, 0), np.clip(z, 0, 1), cm); lit = np.where(cx < 470, .93, .985); lit = blur(np.repeat(lit[None].astype(float), 3, 0), 22)[1]; sd = sd * (lit[None] * (1 - .05 * np.clip(z, 0, 1)))[..., None]
    if 'split' in kind: x0 = pr(Hm, inset, 50)[0]; j = (np.exp(-((cx - x0) / 1.5) ** 2) * .6)[None, :, None] * np.ones((h, 1, 1)); sd = sd * (1 - j) + np.array([128., 112, 82]) * j
    m = np.asarray(mt.filter(ImageFilter.GaussianBlur(.6)), float)[..., None] / 255; rgb = t0 * m + sd * (1 - m)
    e = Image.new('L', (w, h)); ImageDraw.Draw(e).line([(x * SS, y * SS) for x, y in zip(cx[rim > 0], rim[rim > 0])], fill=255, width=4 if kind != 'coir' else 2); e = np.asarray(e.filter(ImageFilter.GaussianBlur(2.2)), float)[..., None] / 255 * (.45 if kind != 'coir' else .12); rgb = rgb * (1 - e) + 255 * e
    al = np.maximum(m[..., 0], blur(ms.astype(float), .8)); return np.dstack([np.clip(rgb, 0, 255), al * 255])
def well(kind, cm, inset, r):
    """the lower half of a cover: its sides, and the plain inside of the cover seen from above"""
    a = layer(kind, cm, inset, r); h, w = a.shape[:2]; O = rrect(inset + .9, r); x, y = pr(Hm, O[:, 0], O[:, 1]); m = Image.new('L', (w, h)); ImageDraw.Draw(m).polygon(list(zip(x * SS, y * SS)), fill=255); m = np.asarray(m.filter(ImageFilter.GaussianBlur(1)), float)[..., None] / 255
    f = Image.new('L', (w, h)); dy = min(34, cm * CM * .6) * SS; ImageDraw.Draw(f).polygon([(i * SS, j * SS + dy) for i, j in zip(x, y)], fill=255); f = np.asarray(f.filter(ImageFilter.GaussianBlur(9)), float)[..., None] / 255
    inn = np.array([222., 221, 216]) * (1 - f) + np.array([243., 242, 238]) * f + (noise(h, w, 1.2) * 1.5)[..., None]; a[..., :3] = a[..., :3] * (1 - m) + np.clip(inn, 0, 255) * m; return a
def front(kind, cm, inset, r):
    """only the outer sides of the lower cover: when all is closed they stand in front of the core"""
    a = layer(kind, cm, inset, r); h, w = a.shape[:2]; O = rrect(inset, r); x, y = pr(Hm, O[:, 0], O[:, 1]); m = Image.new('L', (w, h)); ImageDraw.Draw(m).polygon(list(zip(x * SS, y * SS - 1)), fill=255); a[..., 3] *= 1 - np.asarray(m, float) / 255; return a
def main():
    man = {}; os.makedirs(OUT, exist_ok=True); done = {}
    for k, M in LAY.items():
        if len(sys.argv) > 2 and k != sys.argv[2]: continue
        man[k] = {}
        for n, L in M['pictures'].items():
            key = json.dumps(L)
            if key not in done:
                a = {'well': well, 'front': front}.get(L.get('cut'), layer)(L['kind'], L['cm'], L.get('inset', 0), L.get('r', 5)); im = Image.fromarray(a.round().astype('uint8'), 'RGBA'); im = im.resize((W, a.shape[0] // SS), Image.LANCZOS)
                p = os.path.join(OUT, 'x.webp'); im.save(p, quality=80, method=6, alpha_quality=85); h = hashlib.sha256(open(p, 'rb').read()).hexdigest()[:20]; f = f'inside-{h}.webp'; os.replace(p, os.path.join(OUT, f)); done[key] = [f, W, im.height]
            man[k][n] = done[key]
    json.dump(man, open(os.path.join(OUT, 'pictures.json'), 'w'), indent=1); print({k: len(v) for k, v in man.items()}, 'files', len(done), 'bytes', sum(os.path.getsize(os.path.join(OUT, f[0])) for f in done.values()))
main()
