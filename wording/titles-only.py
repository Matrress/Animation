"""Owner, 27 Dec 2026: "Organic" stays in the product TITLE and for the COTTON of covers and pillow cases (always "Organic Cotton"; wool stays "Natural Wool").
Everywhere else it says "Natural". Untouched: page addresses, "volatile organic compounds". Works on the LIVE files, like natural-latex.py; run it last on later builds.
Usage: python3 -I wording/titles-only.py <dir with product.json and the live *.js> <out dir>     (--check: only list what is left, exit 1 if any)"""
import re, sys, json, hashlib, glob, os, shutil
# Kept as they are: the product titles (capitalised forms only, so a heading such as "Choose Your Organic Latex Mattress Depth" is not one).
TITLES = [r'<h2 class="dd-title".*?</h2>', r'\\?"sub\\?"\s*:\s*\\?"[^"\\]*?Organic[^"\\]*', r'100% Organic Latex (?:Mattress|Topper)', r'Custom Made Organic Latex Mattress',
          r'\u2013 Organic Latex Mattress \+ Latex Topper', r'<em>Organic Latex</em> Mattress', r'"Organic Latex Mattress" stays below', r'Global Organic[^<"\\]*']
GAP = r'(?:\s|\*\*|&nbsp;|<[^>]*>)'
FREE = re.compile(r'(?<![-/\w])organic(?![-\w])(?!' + GAP + r'*(?:compound|cotton))', re.I)
def change(t, log):
    hold = []
    def keep(m): hold.append(m[0]); return '\0%d\0' % (len(hold) - 1)
    for s in TITLES: t = re.sub(s, keep, t, flags=re.S)
    def sub(p, r, s, fl=0):
        def f(m): out = m.expand(r) if isinstance(r, str) else r(m); log.append((m[0], out)); return out
        return re.sub(p, f, s, flags=fl)
    cap = lambda word, like: word.capitalize() if like[0].isupper() else word
    # cotton (covers and pillow cases): always organic; wool stays natural
    t = sub(r'(?<![-/\w])(natural\s+organic)(?=' + GAP + r'+cotton)', lambda m: cap('organic', m[1]), t, re.I)
    t = sub(r'\b(a) (?=natural' + GAP + r'+cotton)', r'\1n ', t, re.I)
    t = sub(r'(?<![-/\w])(natural)(?=' + GAP + r'+(?:[a-z-]+ )?cotton\b)', lambda m: cap('organic', m[1]), t, re.I)
    # everything else: natural
    t = sub(r'(?<![-/\w])organic (natural latex)', lambda m: m[1], t, re.I)
    t = sub(r'\b([Aa])n (?=organic(?![-\w])(?!' + GAP + r'*(?:compound|cotton)))', r'\1 ', t)
    t = sub(FREE.pattern, lambda m: cap('natural', m[0]) if not m[0].isupper() else 'NATURAL', t, re.I)
    for i in range(len(hold) - 1, -1, -1): t = t.replace('\0%d\0' % i, hold[i])
    return t
def left(t):
    for s in TITLES: t = re.sub(s, '', t, flags=re.S)
    found = [t[max(0, m.start() - 40):m.end() + 30] for m in FREE.finditer(t)]
    return found + [t[max(0, m.start() - 40):m.end() + 30] for m in re.finditer(r'(?<![-/\w])natural' + GAP + r'+(?:[a-z-]+ )?cotton\b', t, re.I)]
if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if a != '--check']; src = args[0]; p = json.load(open(src + '/product.json', encoding='utf-8'))
    if '--check' in sys.argv:
        found = left(p['description']) + [x for f in glob.glob(src + '/*.js') for x in left(open(f, encoding='utf-8', newline='').read())]
        for x in found: print(' ', x.replace('\n', ' '))
        print('wording against the rule:', len(found)); sys.exit(1 if found else 0)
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
