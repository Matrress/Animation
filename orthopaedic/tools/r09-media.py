"""Revision 09 media (20 Dec 2026). Run: python3 -I orthopaedic/tools/r09-media.py <path to the owner's hero picture (PNG, from Orthopaedic-Explore-Affinity.svg)>
1. The owner's new hero photograph (the cutaway of the Explore design) -> source/media/p-hero09.webp (as delivered, lossless size) and
   source/media-web/p-hero09.webp (2048 px on the long side, WebP 84, alpha kept for the rounded corner of the design).
2. Revision 09 terminology in the owner's cutaway drawings: the titles and the two face pills drawn into owner-firm, owner-safe,
   owner-17, owner-20 and owner-25 named the faces "Firm Side" and "Safe Side". The background of those bands is flat (#FAF7ED), so the
   old words are painted out and the new names drawn in the same place, size and colours: "Coconut Deck Side" and "Extra Firm Safe Side".
   The originals stay in source/media/rev08/. owner-both (the owner's Affinity infographic) is not touched: its words sit on a
   gradient and are listed in the review package for a re-export from the owner's file."""
import os, shutil, sys
from PIL import Image, ImageDraw, ImageFont
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, '..', 'source', 'media'); WEB = os.path.join(HERE, '..', 'source', 'media-web')
OLD = os.path.join(SRC, 'rev08'); os.makedirs(OLD, exist_ok=True)
BOLD = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
BG = (250, 247, 237); INK = (60, 35, 19)

# 1. hero
if len(sys.argv) > 1:
    im = Image.open(sys.argv[1]).convert('RGBA')
    im.save(os.path.join(SRC, 'p-hero09.webp'), 'WEBP', quality=92, method=6)
    s = 2048 / max(im.size); w = im.resize((round(im.size[0] * s), round(im.size[1] * s)), Image.LANCZOS)
    w.save(os.path.join(WEB, 'p-hero09.webp'), 'WEBP', quality=84, method=6)
    print('hero', im.size, '->', w.size, os.path.getsize(os.path.join(WEB, 'p-hero09.webp')) // 1024, 'KB')

def centred(d, cx, cy, text, font, fill):
    b = d.textbbox((0, 0), text, font=font); d.text((cx - (b[2] - b[0]) / 2 - b[0], cy - (b[3] - b[1]) / 2 - b[1]), text, font=font, fill=fill)

TITLES = {'owner-firm': 'Coconut Deck Side | Deck Comfort', 'owner-safe': 'Extra Firm Safe Side | Controlled Adaptation'}
PILLS = ['owner-17', 'owner-20', 'owner-25']
for f in list(TITLES) + PILLS:
    p = os.path.join(SRC, f + '.webp'); keep = os.path.join(OLD, f + '.webp')
    if not os.path.exists(keep): shutil.copyfile(p, keep)          # the Revision 08 original, once
    im = Image.open(keep).convert('RGB'); a = np.array(im).astype(int); d = ImageDraw.Draw(im)
    if f in TITLES:
        d.rectangle([0, 30, im.size[0], 66], fill=BG)                # the old title (rows 36-61)
        centred(d, im.size[0] / 2, 48.5, TITLES[f], ImageFont.truetype(BOLD, 27), INK)
    else:
        dark = tuple(int(v) for v in a[106, 240]); light = tuple(int(v) for v in a[106, 664]); y0, y1 = 74, 113
        d.rectangle([150, 70, 950, 116], fill=BG)                    # both old pills
        if f == 'owner-25': d.rectangle([630, 116, 890, 121], fill=BG)   # the light pill's shadow line, 25 cm only
        font = ImageFont.truetype(BOLD, 21)
        for cx, text, fill, ink in ((340, 'Coconut Deck Side', dark, (255, 255, 255)), (760, 'Extra Firm Safe Side', light, INK)):
            tw = d.textlength(text, font=font); d.rounded_rectangle([cx - tw / 2 - 18, y0, cx + tw / 2 + 18, y1], radius=5, fill=fill)
            centred(d, cx, (y0 + y1) / 2, text, font, ink)
    im.save(p, 'WEBP', quality=95, method=6); shutil.copyfile(p, os.path.join(WEB, f + '.webp'))
    print(f, 'retitled')
