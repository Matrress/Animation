#!/usr/bin/env python3
"""Takes the bridge's product answers, which a session saves as text files, and stores the newest one of each product: collect.py <folder of answers> <reads> [minutes]"""
import json, os, pathlib, sys, time
src, dst, mins = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), float(sys.argv[3]) if len(sys.argv) > 3 else 600
dst.mkdir(parents=True, exist_ok=True); n = 0
for f in sorted(src.glob('*ecwid_get_product*'), key=os.path.getmtime):
    if time.time() - f.stat().st_mtime > mins * 60: continue
    t = f.read_text()
    try: d = json.loads(t[t.index('{'):]); i = d['product']['id']
    except (ValueError, KeyError, TypeError): continue
    (dst / f'{i}.json').write_text(json.dumps(d, ensure_ascii=False)); n += 1
print('stored', n)
