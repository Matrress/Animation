#!/usr/bin/env python3
"""Every live model through one compatibility test, for all languages at once.
  python3 -I i18n/tools/models.py <reads> <store> <work> [--only id,id] [--lang it]
For each model: (1) without translations the build is the live English again; (2) a made-up language leaves no English word on the screen,
computer and phone; (3) in the real language the same clicks give the same choices, prices and bag. Nothing is written to the shop."""
import concurrent.futures, json, pathlib, subprocess, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)); import sync
R = sync.ROOT; run = lambda *a: subprocess.run(list(map(str, a)), capture_output=True, text=True, cwd=R / 'i18n')
def one(i, d, store, work, lang):
    p = d['product']; w = work / i; s = w / 'in'; s.mkdir(parents=True, exist_ok=True); (s / 'product.json').write_text(json.dumps(p, ensure_ascii=False)); o = {'name': p['name'][:44]}
    for n in sync.tv_names(p['description']):
        if not (s / n).exists(): sync.fetch(n, s / n)
    (w / 'empty.json').write_text('{}'); B = R / 'i18n/tools/build.mjs'
    a = run('node', B, s, w / 'empty.json', lang, w / 'same'); a = a if a.returncode else run('node', R / 'i18n/test/identity.mjs', s, w / 'same'); o['same'] = 'ok' if not a.returncode else 'FAULT ' + (a.stderr or a.stdout)[-200:]
    x = run('node', B, s, '--pseudo', 'xx', w / 'xx'); o['build'] = 'ok' if not x.returncode else 'FAULT ' + x.stderr[-300:]
    t = run('node', B, s, store / f'{lang}.json', lang, w / lang); miss = json.loads((w / lang / 'missing.json').read_text()) if not t.returncode else {}; o['missing'] = len(miss) if not t.returncode else 'FAULT ' + t.stderr[-300:]
    for src, dst in ((s, 'pen'), (w / 'xx', 'pxx'), (w / lang, 'p' + lang)):
        r = run('bash', R / 'i18n/tools/preview.sh', src, w / dst)
        if r.returncode: o['preview'] = dst + ' ' + r.stderr[-200:]
    q = run('node', R / 'i18n/test/parity.cjs', w / 'pen', w / ('p' + lang)); o['clicks'] = 'ok' if not q.returncode else 'FAULT ' + (q.stdout + q.stderr)[-300:]
    l = run('node', R / 'i18n/test/leftover.cjs', w / 'pxx'); o['screen'] = json.loads(l.stdout)[i] if not l.returncode else l.stderr[-300:]
    return o
def main():
    a = sys.argv[1:]; opt = lambda n, x: a[a.index(n) + 1] if n in a else x; lang = opt('--lang', 'it'); only = opt('--only', ''); reads, store, work = map(pathlib.Path, a[:3]); live = {i: d for i, d in sync.newest(reads).items() if not only or i in only.split(',')}
    with concurrent.futures.ThreadPoolExecutor(3) as ex: out = dict(zip(live, ex.map(lambda i: one(i, live[i], store.resolve(), work.resolve(), lang), live)))
    (work / 'models.json').write_text(json.dumps(out, ensure_ascii=False, indent=1)); bad = 0
    for i, o in sorted(out.items(), key=lambda x: x[1]['name']):
        s = o['screen'] if isinstance(o['screen'], dict) else {}; left = sorted({t for k in s.values() for t in k['left']}); er = [e for k in s.values() for e in k['errors']]; ok = o['same'] == o['build'] == o['clicks'] == 'ok' and o['missing'] == 0 and not left and not er and 'preview' not in o and s; bad += not ok
        print('ok  ' if ok else 'LOOK', i, o['name'], '| same', o['same'], '| build', o['build'], '| missing', o['missing'], '| clicks', o['clicks'], '| English left', len(left), left[:6], er[:2], o.get('preview', ''))
    print('models', len(out), 'to look at', bad); sys.exit(2 if bad else 0)
if __name__ == '__main__': main()
