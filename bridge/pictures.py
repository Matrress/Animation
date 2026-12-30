#!/usr/bin/env python3
"""The picture of the Classic View: the same drawing as in the Interactive View, as one webp per product (the shop strips transforms and moves the words of an inline drawing). No words are drawn into it.
   python3 bridge/pictures.py   -> bridge/media/bridge-<20 hex>.webp and bridge/pictures.json"""
import base64, hashlib, json, pathlib, subprocess, sys, tempfile
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H)); import apply as A, content as C, scene
(H / 'media').mkdir(exist_ok=True); [x.unlink() for x in (H / 'media').glob('*.webp')]; T = pathlib.Path(tempfile.mkdtemp()); jobs, P = [], {}
OWN = {'876311857': ('baby-52c0a9469c38e199a5da.webp', 'A young child asleep on their side on a 100% natural latex Baby & Junior mattress, a hand resting on a small pillow'),
       '670336274': ('pillow-9f31c8c08e7556a14e6e.webp', 'A woman asleep on her back, her neck resting on the raised wave of a BIO Anatomic 100% natural latex orthopaedic pillow'),
       '670249293': ('pillow-1ecc8fde5569ef64b7cf.webp', 'A woman seen from behind, asleep on her side with her head level on a 100% natural latex pillow'),
       '670346291': ('pillow-e94c71462c8331664bde.webp', 'A girl asleep on her side with her head on a low 100% natural latex pillow for children')}
for pid, m in C.B.items():
    if pid in OWN: P[pid] = dict(file=OWN[pid][0], alt=OWN[pid][1]); continue
    svg = A.skin(scene.scene(m, 'all'), pid); (T / (pid + '.html')).write_text('<body style="margin:0;background:%s"><div id="b" style="width:1400px;padding:26px 30px 0;box-sizing:border-box">%s</div>' % (A.skin('CARD', pid), svg.replace('<svg ', '<svg style="display:block;width:100%" '))); jobs.append(pid)
(T / 'r.cjs').write_text("const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});for(const i of process.argv.slice(3)){await p.goto('file://'+process.argv[2]+'/'+i+'.html');await(await p.$('#b')).screenshot({path:process.argv[2]+'/'+i+'.png'})}await b.close()})()")
subprocess.run(['node', str(T / 'r.cjs'), str(T), *jobs], check=True)
from PIL import Image
KIND = {'m': 'mattress', 't': 'topper', 'p': 'pillow'}
for pid in jobs:
    im = Image.open(T / (pid + '.png')).convert('RGB'); f = T / 'o.webp'; im.save(f, quality=84, method=6); b = f.read_bytes(); n = 'bridge-%s.webp' % hashlib.sha256(b).hexdigest()[:20]; (H / 'media' / n).write_bytes(b); m = C.B[pid]; kind = KIND[next(l[2] for l in C.LINKS if l[0] == pid)]
    alt = ('A person asleep on their side with the head on the %s 100%% natural latex pillow: neck and back in one level line, even contact and air rising' if kind == 'pillow' else 'A person asleep on their side on the %s 100%% natural latex ' + kind + ': the spine in a level line, even orthopaedic support under the whole body and air rising through the core') % m['name']
    P[pid] = dict(file=n, alt=alt, w=im.width, h=im.height)
# the small pictures of "Our Models": one clean picture of each product's own gallery, no lettering in it
THUMB = {'831592302': 'v3-p-b39ca274d45316bcf395', '775209252': 'v3-p-7e40b7294b4bcaea39d4', '644897086': 'bio-comfort-9cd3961ec4cc4121322b', '775209253': 'bio-comfort-dual-plush-c11539c71c5b1eed2227', '644846882': 'orthopaedic-1b0ab55ea4ccbd82f383', '644710849': 'ambient-2503b45b60261475aeba', '830495507': 'partners-858e6f7095bade6fb450', '876311857': 'baby-70b6b683ff029d1a6224', '647618428': 'bio-support-6ea0c86b90999ec8ad5d', '644988233': 'bio-support-dual-37fba516c0ceab3aa700', '830537767': 'partners-topper-dd6b7565e347dfc12b73', '645868022': 'pillow-e07a439e452d18de09f0', '670336274': 'pillow-c85cd9ce3159cdbd2ca5', '670249293': 'pillow-415a06b896cfe6a9fa75', '670336950': 'pillow-4a349a1810e9d6302cbc', '670344884': 'pillow-fb0d4ae84d7b04361c30', '670346291': 'pillow-6d25da031b35954b12f4'}
import urllib.request
def fetch(n):
    f = H.parent / 'pillows/release/media' / n
    if f.exists(): return Image.open(f)
    f = T / n; f.write_bytes(urllib.request.urlopen(urllib.request.Request(A.MEDIA + n, headers={'User-Agent': 'Mozilla/5.0'})).read()); return Image.open(f)
for pid in C.B:
    if pid in THUMB: im = fetch(THUMB[pid] + '.webp')
    else: f = T / 'ambient-topper.webp'; f.write_bytes(urllib.request.urlopen('https://d2j6dbq0eux0bg.cloudfront.net/images/100333285/5499236849.webp').read()); im = Image.open(f)
    im = im.convert('RGBA'); im = im.crop((0, 0, round(im.width * .7), im.height)) if pid == '644897086' else im   # without the lettering on its right side
    clear = im.getextrema()[3][0] < 250; W, Q = 440, 264; bg = Image.new('RGBA', (W, Q), '#F4F8FA')
    if clear: im = im.crop(im.getbbox()); k = min(W * .88 / im.width, Q * .84 / im.height)
    else: k = max(W / im.width, Q / im.height)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); x, y = (W - im.width) // 2, (Q - im.height) // 2; bg.alpha_composite(im.crop((max(0, -x), max(0, -y), max(0, -x) + W, max(0, -y) + Q)) if not clear else im, (max(0, x), max(0, y)))
    f = T / 't.webp'; bg.convert('RGB').save(f, quality=82, method=6); b = f.read_bytes(); n = 'bridge-%s.webp' % hashlib.sha256(b).hexdigest()[:20]; (H / 'media' / n).write_bytes(b); P[pid]['small'] = n
(H / 'pictures.json').write_text(json.dumps(P, indent=1, ensure_ascii=False) + '\n'); print(len(P), 'pictures', sum(x.stat().st_size for x in (H / 'media').glob('*')) // 1024, 'KB')
