"""Look Inside for the pillows: the five pictures of each (case upper half, core, case lower half, its front wall) as web files with their published names, and what the
drawing needs to know about them: outlines, the owner's arrows' places and the profile line. Input: the 3D pictures and geo-<key>.json of render3d.py (same camera, so they lie on each other).
Run: python3 pillows/tools/inside.py <3D folder>   -> pillows/source/inside/*.webp, pillows/inside.json"""
import sys, os, json, hashlib, io
from PIL import Image
import numpy as np
from scipy.spatial import ConvexHull
F = sys.argv[1]; R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); D = os.path.join(R, 'source', 'inside'); os.makedirs(D, exist_ok=True); [os.remove(os.path.join(D, f)) for f in os.listdir(D)]
out = {}
for k in ('classic', 'bio', 'thin', 'king', 'super-king', 'baby'):
    o = {'pic': {}}; g = json.load(open(os.path.join(F, 'geo-%s.json' % k))); ext = {}
    for job, n in (('top', 'U'), ('core', 'K'), ('tray', 'L'), ('wall', 'F')):
        im = Image.open(os.path.join(F, '%s-%s.png' % (job, k))).convert('RGBA'); b = io.BytesIO(); im.save(b, 'WEBP', quality=84, alpha_quality=88, method=6); h = hashlib.sha256(b.getvalue()).hexdigest()[:20]; f = 'pillow-%s.webp' % h; open(os.path.join(D, f), 'wb').write(b.getvalue()); o['pic'][n] = f
        a = np.asarray(im.split()[3]) > 40; ys = np.where(a.any(1))[0]; ext[n] = (int(ys[0]), int(ys[-1]))
        if n == 'U': y, x = np.where(a[::4, ::4]); P = np.stack([x, y], 1) * 4; o['hull'] = [[int(v) for v in P[i]] for i in ConvexHull(P).vertices][::2]
    # closed: all on each other, in the middle of a 1200 x 1080 picture; apart: spread over its height
    lo, hi = min(v[0] for v in ext.values()), max(v[1] for v in ext.values()); c = round(540 - (lo + hi) / 2); H = [ext[n][1] - ext[n][0] for n in 'UKL']; gap = max(-190, min(60, (1000 - sum(H)) / 2)); y = 540 - (sum(H) + 2 * gap) / 2
    o['c'] = c; o['a'] = {}
    for n, h in zip('UKL', H): o['a'][n] = round(y - ext[n][0]); y += h + gap
    air = sorted(g['air']); o['air'] = [[round(v) for v in air[i]] for i in np.linspace(1, len(air) - 2, 10).round().astype(int)]
    o['profile'] = [[round(v) for v in p] for p in g['profile'][::2] + g['profile'][-1:]] + [[round(v) for v in p] for p in g['base'][::-1]]; o['ext'] = ext; out[k] = o; print(k, c, o['a'], round(gap))
json.dump(out, open(os.path.join(R, 'inside.json'), 'w'), indent=1)
