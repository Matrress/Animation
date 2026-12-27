"""Owner, 27 Dec 2026: "Organic" stays only in the product TITLE; everywhere else it says "Natural" (section headings, body text, alt texts, covers).
Untouched: the product titles below, page addresses, "volatile organic compounds". Works on the LIVE files, like natural-latex.py; run it last on later builds.
Usage: python3 -I wording/titles-only.py <dir with product.json and the live *.js> <out dir>     (--check: only list what is left, exit 1 if any)"""
import re, sys, json, hashlib, glob, os, shutil
TITLES = ['100% Organic Latex Mattress', '<em>Organic Latex</em> Mattress', '"Organic Latex Mattress" stays below']
FREE = re.compile(r'(?<![-/\w])organic(?![-\w])(?!\s+compounds)', re.I)
def change(t, log):
    hold = []
    for i, s in enumerate(TITLES): t = t.replace(s, '\0%d\0' % i)
    def sub(p, r, s):
        def f(m): out = m.expand(r); log.append((m[0], out)); return out
        return re.sub(p, f, s)
    t = sub(r'(?<![-/\w])(O)rganic ([Nn]atural [Ll]atex)', r'\2', t)          # "Organic Natural Latex" is "Natural Latex"
    t = sub(r'\b([Aa])n (?=organic(?![-\w])(?!\s+compounds))', r'\1 ', t)
    t = sub(r'(?<![-/\w])organic(?![-\w])(?!\s+compounds)', 'natural', t)
    t = sub(r'(?<![-/\w])Organic(?![-\w])(?!\s+compounds)', 'Natural', t)
    for i, s in enumerate(TITLES): t = t.replace('\0%d\0' % i, s)
    return t
def left(t):
    for s in TITLES: t = t.replace(s, '')
    return [t[max(0, m.start() - 40):m.end() + 30] for m in FREE.finditer(t)]
if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if a != '--check']; src = args[0]; p = json.load(open(src + '/product.json', encoding='utf-8'))
    if '--check' in sys.argv:
        found = left(p['description']) + [x for f in glob.glob(src + '/*.js') for x in left(open(f, encoding='utf-8', newline='').read())]
        for x in found: print(' ', x.replace('\n', ' '))
        print('organic outside titles:', len(found)); sys.exit(1 if found else 0)
    dst = args[1]; os.makedirs(dst, exist_ok=True); names = {}
    for f in sorted(glob.glob(src + '/*.js')):
        a = open(f, encoding='utf-8', newline='').read(); log = []; b = change(a, log); n = os.path.basename(f)
        if log:
            names[n] = re.sub(r'-[0-9a-f]{20}(?=(-[0-9a-f]{20})?\.js$)', '', n)[:-3] + '-' + hashlib.sha256(b.encode()).hexdigest()[:20] + '.js'
        open(dst + '/' + names.get(n, n), 'w', encoding='utf-8', newline='').write(b); print(n[:34], len(log), 'changes')
    log = []; d = change(p['description'], log); print('description', len(log), 'changes')
    for o, n in names.items(): d = d.replace(o, n)
    p['description'] = d
    if (p.get('descriptionTranslated') or {}).get('en'): p['descriptionTranslated']['en'] = d
    json.dump(p, open(dst + '/product.json', 'w', encoding='utf-8'), ensure_ascii=False)
