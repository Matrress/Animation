#!/usr/bin/env python3
"""The shop's one Custom JS field holds three loaders together: collection, models, languages. Ecwid keeps 6000 characters.
This is the only way to make a file for the owner to paste; it refuses anything that does not fit.
  python3 -I ddtv-loader/field.py build <out.html>   puts the three parts together
  python3 -I ddtv-loader/field.py live               compares the field on the live pages with the three parts
"""
import pathlib, re, sys, urllib.request
LIMIT = 6000
R = pathlib.Path(__file__).resolve().parent
PARTS = [('collection', R / 'ddc-block-3.15.0.html', '__ddcLoader'), ('models', R / 'ddtv-loader-v3.0.min.js', '__ddtvLoader'), ('languages', R.parent / 'i18n/site/loader.min.html', '__ddLangLoader')]
PAGES = ['/', '/quality', '/it/quality', '/products/latex-mattresses-collection', '/it/products/ambient-best-price-100-natural-dunlop-latex-mattress']
def build():
    out = []
    for name, p, mark in PARTS:
        t = re.sub(r'^/\*.*?\*/\s*', '', p.read_text('utf-8').strip(), flags=re.S)
        if not t.startswith('<script>'): t = '<script>' + t + '</script>'
        assert t.count('<script') == t.count('</script>') == 1 and mark in t, name + ': not one whole script'
        out.append((name, t))
    return out
def check(text):
    n = len(text.encode('utf-16-le')) // 2                      # as a browser counts
    for name, _, mark in PARTS: assert mark in text, name + ' loader is missing: the paste replaces the whole field'
    if n > LIMIT: sys.exit(f'REFUSED: {n} characters, the Ecwid field keeps {LIMIT} ({n - LIMIT} too many)')
    return n
def main():
    a = sys.argv[1:]; parts = build(); text = ''.join(t for _, t in parts); n = check(text)
    print(', '.join(f'{k} {len(t)}' for k, t in parts), f'| {n} of {LIMIT}, {LIMIT - n} left')
    if a and a[0] == 'build': pathlib.Path(a[1]).write_text(text, 'utf-8'); print('written', a[1])
    elif a and a[0] == 'live':
        bad = 0
        for p in PAGES:
            h = urllib.request.urlopen(urllib.request.Request('https://divinedunlop.com' + p, headers={'User-Agent': 'Mozilla/5.0'}), timeout=90).read().decode('utf-8', 'replace')
            miss = [k for k, t in parts if t not in h]; bad += bool(miss); print(p, 'as here' if not miss else 'differs: ' + ', '.join(miss))
        sys.exit(1 if bad else 0)
if __name__ == '__main__': main()
