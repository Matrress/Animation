#!/usr/bin/env python3
"""The bridge between the live models and their translations: what changed in English, what each language still lacks, and the files ready to publish.
Nothing here writes to the shop or the media server.

  python3 -I i18n/tools/sync.py <reads> <dictionaries> <work> [--record <id,id>] [--lang <lang>]

<reads>         folder with saved product reads ({"product":..,"snapshot_sha256":..}); the newest read of each product counts
Every language is built every time and compared with what the shop shows in that language now. So a changed model, a corrected translation, a better tool or a
page somebody overwrote are all found the same way, and what is already right is left alone.
<dictionaries>  private folder: <lang>.json per language, languages.json (which are live), uses.json (which text belongs to which model) and state.json
--lang          one language that is still being prepared; without it only the live languages are built, so an unfinished one never disturbs the daily run
<work>          per product and language: in/, out/ (files to publish), and pending.json / publish.json at the top
--record        after publishing: remember these products' current English as done in every language built clean
"""
import hashlib, html, json, os, pathlib, re, shutil, subprocess, sys, urllib.request
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)); from slim import slim, rules
ROOT = pathlib.Path(__file__).resolve().parents[2]
MEDIA = 'https://media.divinedunlop.com/ddtv/'
LIMIT, AIM = 249500, 246000

norm = lambda t: re.sub(r'\s+', ' ', t).strip()
key = lambda t: hashlib.sha256(norm(t).encode()).hexdigest()[:12]
tv_names = lambda d: sorted({n for x in re.findall(r'data-ddtv-(?:tv|phone)="([^"]*)"', d) for n in x.split()})

def english(p):
    """Everything a translation depends on. Prices and stock do not count."""
    return {'name': p.get('name'), 'seoTitle': p.get('seoTitle'), 'seoDescription': p.get('seoDescription'), 'subtitle': p.get('subtitle'),
            'options': [[o.get('name'), [c.get('text') for c in o.get('choices', [])]] for o in p.get('options', [])],
            'description': p.get('description'), 'tv': tv_names(p.get('description') or '')}
fingerprint = lambda p: hashlib.sha256(json.dumps(english(p), sort_keys=True, ensure_ascii=False).encode()).hexdigest()

def live_languages(dicts):
    """Only these are written, checked every day and changed together with the English."""
    return sorted(k for k, v in json.loads((pathlib.Path(dicts) / 'languages.json').read_text()).items() if v['state'] == 'live')

def newest(reads):
    live = {}
    for f in sorted(pathlib.Path(reads).glob('*'), key=os.path.getmtime):
        try: d = json.loads(f.read_text()); live[str(d['product']['id'])] = d
        except (ValueError, KeyError, TypeError, IsADirectoryError, UnicodeDecodeError): pass
    return live

def fetch(name, to):
    b = urllib.request.urlopen(urllib.request.Request(MEDIA + name, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60).read()
    assert name.rsplit('-', 1)[1].split('.')[0] == hashlib.sha256(b).hexdigest()[:20], name
    to.write_bytes(b)

def page(out, stem, lang, loader):
    """The description within the shop's limit; if it still does not fit, the end of its first style block becomes a file."""
    d = (out / 'description.html').read_text(); files = [p.name for p in out.glob('*.js')]
    if len(d) > LIMIT: d, _ = slim(d, loader + ''.join(p.read_text() for p in out.glob('*.js')))   # a description that fits stays as it is
    if len(d) > LIMIT:
        m = re.search(r'(<style[^>]*>)([\s\S]*?)</style>', d); R = rules(m[2]); n, k = 0, len(R)
        join = lambda r: ''.join(h + '{' + b + '}' for h, b in r)
        while n < len(d) - AIM and k: k -= 1; n += len(join(R[k:k + 1]))
        assert join(R) == m[2], 'style block not understood'
        css = join(R[k:]).encode(); name = '%s-page-%s-%s.css' % (stem, lang, hashlib.sha256(css).hexdigest()[:20])
        (out / name).write_bytes(css); files.append(name)
        d = d[:m.start()] + m[1] + join(R[:k]) + '</style><link rel=stylesheet href="%s%s">' % (MEDIA, name) + d[m.end():]
    assert len(d) <= LIMIT, 'still too long: %d' % len(d)
    (out / 'description.final.html').write_text(d); return files

def fields(p, out, T, lang, lacking):
    """The shop's own fields in the staged-upload form."""
    built = json.loads((out / 'fields.json').read_text()); f = {}
    for k in ('name', 'seoTitle', 'seoDescription', 'subtitle'):
        if not p.get(k): continue
        v = built.get(k + 'Translated', {}).get(lang) or T.get(key(p[k]))
        if v is None or v == p[k]: lacking[key(p[k])] = p[k]
        else: f[k] = v
    f['options'] = [{'name': o['name'], 'value': o['nameTranslated'][lang], 'choices': [{'text': c['text'], 'value': c['textTranslated'][lang]} for c in o.get('choices', [])]} for o in built.get('options', [])]
    (out / 'staged-fields.json').write_text(json.dumps(f, ensure_ascii=False))

plain = lambda t: re.sub(r'\s+', ' ', html.unescape(html.unescape(t or ''))).replace('> <', '><').strip()
def differs(p, out, lang):
    """Which parts of the live language are not what was just built."""
    d = []; f = json.loads((out / 'staged-fields.json').read_text()); tr = lambda o, k: (o.get(k + 'Translated') or {}).get(lang) or ''
    if plain(tr(p, 'description')) != plain((out / 'description.final.html').read_text()): d.append('description')
    d += [k for k in ('name', 'seoTitle', 'seoDescription', 'subtitle') if k in f and (k != 'subtitle' or 'subtitleTranslated' in p) and plain(tr(p, k)) != plain(f[k])]
    live = {o['name']: o for o in p.get('options', [])}
    if any(plain(tr(live[o['name']], 'name')) != plain(o['value']) or any(plain((next(x for x in live[o['name']]['choices'] if x['text'] == c['text']).get('textTranslated') or {}).get(lang)) != plain(c['value']) for c in o['choices']) for o in f['options']): d.append('options')
    return d

def main():
    args = sys.argv[1:]; record = None
    if '--record' in args: i = args.index('--record'); record = args[i + 1].split(','); del args[i:i + 2]
    one = None
    if '--lang' in args: i = args.index('--lang'); one = args[i + 1]; del args[i:i + 2]
    reads, dicts, work = map(pathlib.Path, args); work.mkdir(parents=True, exist_ok=True)
    langs = [one] if one else live_languages(dicts)
    state = json.loads((dicts / 'state.json').read_text()) if (dicts / 'state.json').exists() else {}
    live = newest(reads)
    if record:
        for i in record:
            for lang in langs: state.setdefault(i, {})[lang] = fingerprint(live[i]['product'])
        (dicts / 'state.json').write_text(json.dumps(state, indent=1, sort_keys=True)); print('recorded', len(record)); return
    loader = (ROOT / 'ddtv-loader/ddtv-loader-v3.0.js').read_text(); pending, publish = {}, {}
    E = json.loads((dicts / 'en.json').read_text()); known = len(E); uses = json.loads((dicts / 'uses.json').read_text()) if (dicts / 'uses.json').exists() else {}
    for i, d in sorted(live.items()):
        p = d['product']; fp = fingerprint(p)
        for lang in langs:
            out, src = work / i / lang, work / i / 'in'
            src.mkdir(parents=True, exist_ok=True); json.dump(p, open(src / 'product.json', 'w'), ensure_ascii=False)
            names = tv_names(p['description'])
            if not names: print(i, 'no television file, skipped'); continue
            for n in names:
                if not (src / n).exists(): fetch(n, src / n)
            r = subprocess.run(['node', str(ROOT / 'i18n/tools/build.mjs'), str(src), str(dicts / (lang + '.json')), lang, str(out)], capture_output=True, text=True, cwd=ROOT / 'i18n')
            if r.returncode: print(i, lang, 'BUILD FAILED', r.stderr.strip()[-400:]); continue
            pieces = json.loads((out / 'pieces.json').read_text()); uses[i] = sorted(pieces); E.update({k: v for k, v in pieces.items() if k not in E})
            lacking = json.loads((out / 'missing.json').read_text()); fields(p, out, json.loads((dicts / (lang + '.json')).read_text()), lang, lacking)
            if lacking: pending.setdefault(lang, {}).update(lacking); print(i, lang, 'needs', len(lacking), 'texts'); continue
            stem = re.sub(r'-tv-[0-9a-f]{20}\.js$', '', next(n for n in names if re.search(r'-tv-[0-9a-f]{20}\.js$', n)))
            files = page(out, stem, lang, loader)
            parts = differs(p, out, lang)
            if not parts: print(i, lang, 'live and right'); state.setdefault(i, {})[lang] = fp; continue
            publish.setdefault(i, {})[lang] = {'dir': str(out), 'files': sorted(files), 'parts': parts, 'snapshot_sha256': d.get('snapshot_sha256')}
            print(i, lang, 'ready:', ', '.join(parts))
    (dicts / 'uses.json').write_text(json.dumps(uses, separators=(',', ':'), sort_keys=True))
    if len(E) > known: (dicts / 'en.json').write_text(json.dumps(E, ensure_ascii=False, indent=1) + '\n'); print('new English texts', len(E) - known)
    (work / 'pending.json').write_text(json.dumps(pending, ensure_ascii=False, indent=1))
    (work / 'publish.json').write_text(json.dumps(publish, indent=1))
    print('languages', langs, '| ready', sum(map(len, publish.values())), '| texts to translate', {k: len(v) for k, v in pending.items()})

if __name__ == '__main__': main()
