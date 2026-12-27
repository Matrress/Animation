"""The last steps for one pillow, after certificates/apply.py: the name as the way back (name-button), a way back over every panel (way-home), and the published name
pillow-tv-<hash>.js that the loader expects. The shared tools are used as they are; only this pillow's four button colours are given to them.
Usage: python3 pillows/tools/finish.py <key> <product id> <folder of certificates/apply.py> <release folder>"""
import sys, re, json, glob, hashlib, importlib.util, pathlib
key, pid, src, out = sys.argv[1:5]; R = pathlib.Path(__file__).resolve().parent.parent.parent; src, out = pathlib.Path(src), pathlib.Path(out); out.mkdir(parents=True, exist_ok=True)
def load(n):
    s = importlib.util.spec_from_file_location(n.replace('-', '_'), R/n/'apply.py'); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
nb, wh = load('name-button'), load('way-home'); sk = json.loads((R/'certificates'/'models.json').read_text())[pid]['skin']
nb.SKIN['pillow'] = (sk[2], sk[6], '#fff', sk[3]); K = 'pillow'
js = (src/glob.glob('pillow-tv-*.js', root_dir=src)[0]).read_text(); d = (src/(pid + '.desc.html')).read_text()
js = wh.tv(nb.tv(js, K), K); name = 'pillow-tv-%s.js' % hashlib.sha256(js.encode()).hexdigest()[:20]
d = wh.desc(nb.desc(d, name, K), name, K)
assert d.startswith('<div id="ddtv-pointer" hidden="" aria-label="ddtv-pointer-live" data-ddtv-v="1" data-ddtv-model="pillow" data-ddtv-channel="live" data-ddtv-product="%s" data-ddtv-tv="%s"></div>' % (pid, name)), d[:260]
(out/name).write_text(js); (out/(pid + '.desc.html')).write_text(d); (out/(key + '.json')).write_text(json.dumps({'product': int(pid), 'tv': name, 'characters': len(d)}))
print(key, name, len(js.encode()) // 1024, 'KB; description', len(d), 'characters')
