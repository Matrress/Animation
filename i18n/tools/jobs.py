#!/usr/bin/env python3
"""Packs the files a synchronisation needs for the media server: jobs.py <work>/publish.json <bridge repo>. Files that already answer there are left out."""
import concurrent.futures, json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)); from lang import job; import urllib.request
F = {}
for p in json.load(open(sys.argv[1])).values():
    for v in p.values(): F.update({n: pathlib.Path(v['dir']) / n for n in v['files']})
def up(n):
    try: return urllib.request.urlopen(urllib.request.Request('https://media.divinedunlop.com/ddtv/' + n, headers={'User-Agent': 'Mozilla/5.0'}), timeout=90).read() == F[n].read_bytes()
    except Exception: return False
new = [n for n, ok in zip(F, concurrent.futures.ThreadPoolExecutor(5).map(up, F)) if not ok]
if '--wait' not in sys.argv:
    for n in sorted(new): j, sha = job(sys.argv[2], 'publish', re.sub(r'-[0-9a-f]{20}(\.\w+)$', r'\1', n), F[n].read_bytes(), 'language file ' + n); assert sha[:20] in n, n
print('files', len(F), '| not on the server yet', len(new)); sys.exit(3 if new and '--wait' in sys.argv else 0)
