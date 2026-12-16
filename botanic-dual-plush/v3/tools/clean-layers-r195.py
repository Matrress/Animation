#!/usr/bin/env python3
"""Revision 19.5: the owner's exploded view of Botanic Dual Plush (a PNG with its title, pill, layer labels, bracket and chips drawn into it) -> the layers alone.
   Every word of that picture is live text in the Interactive View and the Classic View (src/layers-r195.mjs), so the words are taken out of the picture:
     1. the navy ink inside the stack's window (leader lines, dots) is masked and filled by diffusion from its surroundings;
     2. six short smears where the leader lines ended on the layers are filled the same way (the ribs of the mattress core are copied back from one period to the left);
     3. the stack is cropped to 994 x 740 and written as webp, with a 400 px thumbnail, named <stem>-<16 hex of its sha256>.webp for the media publisher.
   usage: python3 tools/clean-layers-r195.py <owner's png> <out dir>      (needs Pillow and numpy) */"""
import hashlib, os, sys
import numpy as np
from PIL import Image, ImageFilter

src, out_dir = sys.argv[1], sys.argv[2]
os.makedirs(out_dir, exist_ok=True)
a = np.asarray(Image.open(src).convert('RGB')).astype(np.int16)
H, W, _ = a.shape
r, g, b = a[..., 0], a[..., 1], a[..., 2]
lum = (r * 3 + g * 6 + b) // 10
win = np.zeros((H, W), bool); win[165:905, 0:1010] = True
mask = np.asarray(Image.fromarray((((b > r + 20) & (lum < 140) & win) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7))) > 0
cur = a.astype(np.float32); cur[mask] = 250
for _ in range(220):
    p = np.pad(cur, ((1, 1), (1, 1), (0, 0)), mode='edge')
    cur[mask] = ((p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 4)[mask]
full = np.clip(cur, 0, 255).astype(np.uint8)
box = (8, 168, 1002, 908)
stack = full[box[1]:box[3], box[0]:box[2]].copy()           # 994 x 740
raw = stack.copy()

# 2. the smears at the leader lines' ends (x0, y centre, half height), filled by diffusion
H2, W2, _ = stack.shape
m2 = np.zeros((H2, W2), bool)
for x0, yc, hh in [(890, 100, 15), (905, 223, 15), (900, 306, 16), (906, 394, 15), (926, 503, 15), (930, 628, 15)]:
    m2[yc - hh:yc + hh, x0:W2] = True
img = stack.astype(np.float64); img[m2] = img[~m2].mean(0)
for _ in range(1500):
    p = np.pad(img, ((1, 1), (1, 1), (0, 0)), mode='edge')
    img[m2] = ((p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 4)[m2]
stack = np.clip(img, 0, 255).astype(np.uint8)
# the ribs at the right end of the mattress core: one period (70 px) to the left, feathered
s, y0, y1, x0, x1 = 70, 489, 518, 924, 974
patch = raw[y0:y1, x0 - s:x1 - s].astype(float); curp = stack[y0:y1, x0:x1].astype(float)
h = y1 - y0; w = x1 - x0
fy = np.clip(np.minimum(np.arange(h), np.arange(h)[::-1]) / 4.0, 0, 1)[:, None, None]
fx = np.clip(np.arange(w) / 5.0, 0, 1)[None, :, None]; fxr = np.clip((w - 1 - np.arange(w)) / 4.0, 0, 1)[None, :, None]
f = fy * np.minimum(fx, fxr)
stack[y0:y1, x0:x1] = np.clip(patch * f + curp * (1 - f), 0, 255).astype('uint8')

def save(img, stem, quality):
    tmp = os.path.join(out_dir, stem + '.tmp.webp'); img.save(tmp, 'WEBP', quality=quality, method=6)
    data = open(tmp, 'rb').read(); os.remove(tmp)
    name = '%s-%s.webp' % (stem, hashlib.sha256(data).hexdigest()[:16]); open(os.path.join(out_dir, name), 'wb').write(data); print(name, len(data))
im = Image.fromarray(stack)
save(im, 'layers', 88)
save(im.resize((400, int(740 * 400 / 994)), Image.LANCZOS), 'layersth', 82)
