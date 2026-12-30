#!/usr/bin/env python3
"""The seven-zone scene for Ambient, cut from the owner's shared film natural-latex-7-zone-spinal-alignment.mp4 (which is not changed).
   Kept: the evening bedroom, 12.2 to 31.2 s, where the seven zones and their arrows rise. Not kept: the allergy panel before it and the medical captions after
   it. The caption in the scene is covered with the same still background from the scene's own clean end (the camera does not move).
   Usage: zones-film.py <shared film> <work folder>. Writes ambient/source/film/ambient-seven-zones.mp4 and the pictures sleep, postz, poste, postd."""
import subprocess, sys, os, glob
import numpy as np
from PIL import Image, ImageFilter
V, T = sys.argv[1], sys.argv[2]; HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'source', 'media-web'); FILM = os.path.join(HERE, '..', 'source', 'film', 'ambient-seven-zones.mp4')
run = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)
os.makedirs(T + '/a', exist_ok=True)
run('-ss', '30.6', '-t', '0.6', '-i', V, T + '/a/%02d.png')
clean = Image.fromarray(np.median(np.stack([np.asarray(Image.open(f).convert('RGB'), float) for f in sorted(glob.glob(T + '/a/*.png'))]), 0).round().astype('uint8'))
mask = Image.new('L', clean.size, 0); mask.paste(255, (432, 20, 896, 100)); mask = mask.filter(ImageFilter.GaussianBlur(7))
patch = clean.convert('RGBA'); patch.putalpha(mask); patch.save(T + '/patch.png')
run('-ss', '12.2', '-t', '19', '-i', V, '-i', T + '/patch.png', '-filter_complex', '[0:v][1:v]overlay=0:0,format=yuv420p', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-movflags', '+faststart', '-map_metadata', '-1', FILM)
clean.resize((1820, 1024), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 70, 2)).save(OUT + '/sleep.webp', 'WEBP', quality=88, method=6)
run('-ss', '11.5', '-i', FILM, '-frames:v', '1', T + '/pz.png'); Image.open(T + '/pz.png').convert('RGB').save(OUT + '/postz.jpg', quality=84)
D = os.path.dirname(os.path.abspath(V))
for f, t, n in (('natural-latex-elasticity-adjustable-bed', '4.6', 'poste'), ('natural-latex-durability-pressure-test', '11.4', 'postd')):
    run('-ss', t, '-i', D + '/' + f + '.mp4', '-frames:v', '1', T + '/p.png'); Image.open(T + '/p.png').convert('RGB').save(OUT + '/' + n + '.jpg', quality=84)
