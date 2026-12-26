"""The very last step of a pillow, after the bridge: pillows/src/case.js ("Pillow Only" or "Pillow + Case") goes beside the television and alone onto phones.
Usage: python3 pillows/tools/case.py <release folder> <product id>"""
import hashlib, pathlib, re, sys
out, pid = pathlib.Path(sys.argv[1]), sys.argv[2]; js = (pathlib.Path(__file__).resolve().parent.parent/'src'/'case.js').read_text(); name = 'pillow-assist-%s.js' % hashlib.sha256(js.encode()).hexdigest()[:20]
f = out/(pid + '.desc.html'); s, n = re.subn(r'data-ddtv-tv="(pillow-tv-[0-9a-f]{20}\.js)"', lambda m: 'data-ddtv-tv="%s %s" data-ddtv-phone="%s"' % (m[1], name, name), f.read_text()); assert n == 1, pid
f.write_text(s); (out/name).write_text(js); print(pid, name)
