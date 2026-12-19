"""Web copies of the owner's pictures for the television (performance pass, 19 Dec 2026).
The owner's files in source/media stay as delivered. Here:
  * photographs wider than 2048 px are scaled to 2048 px on the long side (the stage is 1560 frame units; 2048 covers a 4K TV at full gallery size),
  * the band thumbnail (tapping, shown at 75 x 71 frame units) is scaled to 320 px,
  * the other photographs are re-encoded at WebP quality 82 when that saves at least a fifth,
  * everything else is copied unchanged (the owner's cutaways, covers, posters).
Output: source/media-web/<same name>. Run: python3 -I orthopaedic/tools/optimise-media.py"""
import os, shutil, sys
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, '..', 'source', 'media'); OUT = os.path.join(HERE, '..', 'source', 'media-web')
os.makedirs(OUT, exist_ok=True)
for f in sorted(os.listdir(SRC)):
    if not f.endswith(('.webp', '.jpg')): continue
    p, o = os.path.join(SRC, f), os.path.join(OUT, f)
    im = Image.open(p); lim = 320 if f.startswith('p-tapping') else 2048
    if max(im.size) > lim:
        s = lim / max(im.size); im = im.convert('RGB').resize((round(im.size[0] * s), round(im.size[1] * s)), Image.LANCZOS)
        if f.endswith('.jpg'): im.save(o, 'JPEG', quality=84, optimize=True, progressive=True)
        else: im.save(o, 'WEBP', quality=82, method=6)
    elif f.startswith('p-') and f.endswith('.webp') and not f.startswith('p-cv'):
        im.save(o, 'WEBP', quality=82, method=6)   # the photographs re-encoded at the quality of the scaled ones, kept only if clearly smaller
        if os.path.getsize(o) > 0.8 * os.path.getsize(p): shutil.copyfile(p, o)
    else: shutil.copyfile(p, o)
    print(f, Image.open(o).size, os.path.getsize(p) // 1024, '->', os.path.getsize(o) // 1024, 'KB')
