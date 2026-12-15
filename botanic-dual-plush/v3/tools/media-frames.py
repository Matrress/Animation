"""Revision 19: is the film on the screen the right film? (the content, not only the address)

    python3 -I v3/tools/media-frames.py <vids-dir> <captures.json>

test/v3-media.cjs captures every film it plays at 1.0 s, cut to the picture itself. This script takes the frame at 1.0 s of each of the
seven films with ffmpeg and compares every capture with all seven (grey, 64 x 36, mean difference). The capture must be nearest to the
film it should be, by a clear margin. Prints one line per capture and exits 1 when one is not."""
import json, os, subprocess, sys, tempfile
from PIL import Image

vids, caps = sys.argv[1], json.load(open(sys.argv[2]))
SIZE = (64, 36)


def grey(img):
    g = img.convert('L').resize(SIZE, Image.BILINEAR)
    return list(g.get_flattened_data() if hasattr(g, 'get_flattened_data') else g.getdata())


def diff(a, b):
    return sum(abs(x - y) for x, y in zip(a, b)) / len(a)


refs = {}
with tempfile.TemporaryDirectory() as tmp:
    for f in sorted(os.listdir(vids)):
        if not f.endswith('.mp4'):
            continue
        out = os.path.join(tmp, f + '.png')
        subprocess.run(['ffmpeg', '-v', 'error', '-ss', '1.0', '-i', os.path.join(vids, f), '-frames:v', '1', out], check=True)
        refs[f] = grey(Image.open(out))

bad = 0
for c in caps:
    g = grey(Image.open(c['file']))
    d = sorted((diff(g, r), f) for f, r in refs.items())
    best, second = d[0], d[1]
    good = best[1] == c['want'] and second[0] - best[0] > 8
    bad += not good
    print(('ok   ' if good else 'FAIL ') + os.path.basename(c['file']) + ': nearest ' + best[1] + ' (%.1f), next %s (%.1f)' % (best[0], second[1], second[0]))
print('%d of %d captures show the right film' % (len(caps) - bad, len(caps)))
sys.exit(1 if bad else 0)
