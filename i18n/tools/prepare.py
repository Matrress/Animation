#!/usr/bin/env python3
"""A whole language, built and tested before a customer can see any of it. Nothing is written to the shop or the media server.
  python3 -I i18n/tools/prepare.py <store> <lang> <reads> <work> [--quick]
In one pass: every text judged; all models, both guides and all pages built; every model clicked through on computer and phone beside the English;
cut-off words looked for on four screens; every page opened with the language file. Ends with READY or with the list of what is still to do.
--quick   without the pictures of the four screens. The same command serves a live language after a larger change."""
import concurrent.futures, json, pathlib, re, subprocess, sys, urllib.request
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H)); import lang as L, sync
I = H.parent; run = lambda *a, **k: subprocess.run(list(map(str, a)), capture_output=True, text=True, cwd=I, **k)
PAGES = {'home': '', 'quality': 'quality', 'firmnesses': 'firmnesses', 'abouteus': 'abouteus', 'explore': 'explore', 'contacts': 'contacts', 'customsizes': 'customsizes', 'sizes': 'latex-mattress-sizes/', 'mattresses': 'products/latex-mattresses-collection', 'toppers': 'products/latex-toppers-collection'}

def guides(store, lang, work):
    """The buying guides, from the English master kept in the store."""
    todo = []; uses = L.load(store / 'uses.json'); (work / 'empty.json').write_text('{}'); keys = set()
    for f in sorted((store / 'category').glob('*.en.html')):
        i = f.name.split('.')[0]; out = work / f'{i}.{lang}.html'; run('node', H / 'category.mjs', f, work / 'empty.json', lang, work / f'{i}.keys.html'); keys |= set(json.loads((work / f'{i}.keys.html.missing.json').read_text()))
        r = run('node', H / 'category.mjs', f, store / f'{lang}.json', lang, out, *([store / f'category.{lang}.json'] if (store / f'category.{lang}.json').exists() else []))
        if r.returncode: todo.append(f'guide {i}: {(r.stdout or r.stderr).strip()[-160:]}')
    uses['guides'] = sorted(keys); uses['pages'] = sorted({L.uid(t[1]) for p in L.load(store / 'site/pages.en.json').values() for t in p['texts']}); (store / 'uses.json').write_text(json.dumps(uses, separators=(',', ':'), sort_keys=True))
    return todo

def pages(store, lang, work, widths=(1440, 390)):
    """Every page with code sections: the English page as it is live now, opened as this language with its own file."""
    todo = []; js = work / f'site-{lang}.js'; r = run('python3', '-I', H / 'site.py', lang, store / 'site/pages.en.json', '--out', js, '--store', store)
    if r.returncode: return [f'pages: {r.stderr.strip()[-300:]}']
    print('  ', r.stdout.strip()); d = work / 'pages'; d.mkdir(exist_ok=True); (d / 'paths.json').write_text(json.dumps(PAGES))
    def fetch(x):
        h = urllib.request.urlopen(urllib.request.Request(L.SITE + '/' + x[1], headers={'User-Agent': 'Mozilla/5.0'}), timeout=90).read().decode('utf-8', 'replace')
        h = re.sub(r"<script>\(function\(w,d\)\{var m=/\^[\s\S]*?__ddLangLoader[\s\S]*?</script>", '', h); h, n = re.subn(r'(<html\b[^>]*\blang=")en[^"]*', r'\g<1>' + lang, h, count=1); assert n == 1, x[0] + ': no language on the page'
        (d / f'{x[0]}.{lang}.html').write_text(h)
    with concurrent.futures.ThreadPoolExecutor(4) as ex: list(ex.map(fetch, PAGES.items()))
    env = {**__import__('os').environ, 'SITE_DIR': str(d), 'PICS_DIR': str(work / 'pics'), 'BROWSER_LANG': 'fr-FR' if lang == 'de' else 'de-DE'}  # a visitor whose browser speaks another language than the page
    for w in widths:
        r = run('node', I / 'test/site.cjs', lang, js, w, '-', *PAGES, env=env); f = d / f'texts.{lang}.layer.{w}.json'
        if r.returncode or not f.exists(): todo.append(f'pages {w}: {r.stderr.strip()[-300:]}'); continue
        for n, p in json.loads(f.read_text()).items():
            er = [e for e in p['er'] if not re.search(r'OnPageLoaded|onEcommerceReady', e)]                # the shop's own script is not part of this test
            if er: todo.append(f'page {n} {w}: {er[0]}')
            if p.get('pics', [0, 0])[1]: todo.append(f'page {n} {w}: {p["pics"][1]} pictures still English')
            if p['wide'] > 0: todo.append(f'page {n} {w}: {p["wide"]} px wider than the screen')
            if len(p['links']) > 1: todo.append(f'page {n} {w}: {len(p["links"])} links leave the language, e.g. {p["links"][1]}')
    return todo

def layout(work, lang, ids):
    """Words that do not fit where the English fits."""
    def one(i):
        r = run('node', I / 'test/screens.cjs', work / 'gate' / i / 'pen', work / 'gate' / i / f'p{lang}', work / 'pictures' / i); n = re.search(r'(\d+) new cut-off', r.stdout)
        return f'layout {i}: {r.stderr.strip()[-200:]}' if not n else None if n[1] == '0' else f'layout {i}: {n[1]} places\n      ' + '\n      '.join(l[:210] for l in r.stdout.split('\n')[:6] if 'new cut-off' not in l and l.strip())
    with concurrent.futures.ThreadPoolExecutor(3) as ex: return [x for x in ex.map(one, ids) if x]

def main():
    a = sys.argv[1:]; quick = '--quick' in a; a = [x for x in a if x != '--quick']; store, lang, reads, work = pathlib.Path(a[0]).resolve(), a[1], pathlib.Path(a[2]).resolve(), pathlib.Path(a[3]).resolve(); work.mkdir(parents=True, exist_ok=True); todo = []
    todo += guides(store, lang, work); st = L.Store(store)
    if L.status(st, lang): todo.append('texts are missing: lang.py pack'); 
    if not L.audit(st, lang): todo.append('faults in the texts: lang.py audit')
    if L.letters(st, lang): todo.append('the font has no ' + ' '.join(L.letters(st, lang)) + ': add a companion in site/fonts.json')
    r = run('python3', '-I', H / 'sync.py', reads, store, work / 'models', '--lang', lang); print(r.stdout[-1400:] or r.stderr[-600:]); ids = sorted(sync.newest(reads))
    n = len(re.findall(rf'^\d+ {lang} (?:ready|live and right)', r.stdout, re.M))
    if r.returncode or n < len(ids): todo.append(f'models built {n} of {len(ids)}')
    r = run('python3', '-I', H / 'pictures.py', store, lang, work / 'pics'); print(r.stdout.strip()[-900:])         # the owner's pictures that hold words
    if r.returncode: todo.append('pictures with words: ' + (r.stdout.strip().split('\n') or [''])[-1][-200:] + r.stderr[-200:])
    todo += ['a word is too long for its picture: ' + l.strip()[6:] for l in r.stdout.split('\n') if l.startswith('  small')]
    todo += pages(store, lang, work)
    r = run('python3', '-I', H / 'models.py', reads, store, work / 'gate', '--lang', lang); print(r.stdout.strip())
    if r.returncode: todo.append('models gate: ' + (r.stdout.strip().split('\n') or [''])[-1] + r.stderr[-200:])
    if not quick: todo += layout(work, lang, ids)
    print('\nREADY: ' + lang + ' can be switched on and written' if not todo else f'\nNOT READY, {len(todo)} points'); [print(' -', t) for t in todo]; sys.exit(2 if todo else 0)
if __name__ == '__main__': main()
