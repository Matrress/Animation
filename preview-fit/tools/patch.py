"""Point the first screen's small picture of four televisions at the whole version, and nothing else (the gallery and the topics keep their own).
Run: python3 -I preview-fit/tools/patch.py <folder with the live television files> <out folder>"""
import hashlib, os, shutil, sys, json
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); L, OUT = sys.argv[1:]; os.makedirs(OUT, exist_ok=True)
JOBS = [('644710849', 'ambient-tv-65116097a83ee4e7d64b.js', 'ambient-68d7279bae9eec77e7ea', 'ambient-cut', 'ambient'),
        ('644846882', 'orthopaedic-tv-a35b010efcb329ac8dff.js', 'orthopaedic-bdaa9dd259ecdcd1b34c', 'orthopaedic-faces', 'orthopaedic'),
        ('830495507', 'partners-tv-08bf3b9a60cd3926bdfe.js', 'partners-098f58f59403ca4d0441', 'partners-rolled', 'partners'),
        ('830537767', 'partners-topper-tv-e5ea8a9f14fe6566a8c2.js', 'partners-topper-6d2c50e8de13e0e303e4', 'partners-topper-sleepers', 'partners-topper')]
done = {}
for pid, tv, old, pic, pre in JOBS:
    b = open(os.path.join(R, 'media', pic + '.webp'), 'rb').read(); img = '%s-%s.webp' % (pre, hashlib.sha256(b).hexdigest()[:20]); open(os.path.join(OUT, img), 'wb').write(b)
    js = open(os.path.join(L, tv), encoding='utf-8').read(); was = '\\"img\\":{\\"src\\":\\"__BASE__%s.webp\\"' % old
    assert js.count(was) == 1, (tv, js.count(was)); js = js.replace(was, was.replace(old, img[:-5])).encode()
    new = '%s-tv-%s.js' % (pre, hashlib.sha256(js).hexdigest()[:20]); open(os.path.join(OUT, new), 'wb').write(js); done[pid] = {'old': tv, 'new': new, 'picture': img}
json.dump(done, open(os.path.join(R, 'release.json'), 'w'), indent=1); print(json.dumps(done))
