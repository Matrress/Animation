#!/usr/bin/env python3
"""Lists which gallery pictures are blank (fully transparent) for build-standard.mjs.

The content book has "enlarged" gallery layers that are empty: the television draws the normal picture underneath, so it
never shows. The Classic View shows one picture per slide, so it must use the normal one where the enlarged one is blank.
Run after build-bio.mjs (it reads dist/media and standard/data/<model>.C.json); writes standard/data/media-blank.json.
"""
import json, os
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
out = {}
for key in ('bio-comfort', 'bio-comfort-dual-plush'):
    C = json.load(open(os.path.join(HERE, 'data', key + '.C.json')))
    for s in C['gallery']:
        for k in ('img', 'big'):
            if not s.get(k): continue
            name = s[k]['src'].replace('__BASE__', '')
            im = Image.open(os.path.join(ROOT, 'dist', 'media', name))
            out[name] = im.mode in ('RGBA', 'LA') and im.getchannel('A').getextrema()[1] == 0
json.dump(dict(sorted(out.items())), open(os.path.join(HERE, 'data', 'media-blank.json'), 'w'), indent=1)
print(sum(out.values()), 'blank of', len(out), 'gallery pictures')
