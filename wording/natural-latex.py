"""The owner's wording rule of 24 Dec 2026, for every model: "Organic" stays in names, titles and headings; sentences, key facts and
specifications say "Natural". Works on the LIVE files (television bundle and product description), so nothing else can change.
Untouched: organic cotton (it is about the cotton), volatile organic compounds, addresses.
Run it on the output of every later build of these models, until their sources carry the wording.
Usage: python3 -I wording/natural-latex.py <dir with live files> <out dir>"""
import re, sys, hashlib, difflib, glob, os
W = r'(?:\s|\*\*|<[^>]*>)*'
NOT = r'(?!' + W + r'(?:compound|cotton))'
def base(t, log):
    def sub(p, r, s):
        def f(m): out = m.expand(r) if isinstance(r, str) else r(m); log.append((m[0], out)); return out
        return re.sub(p, f, s)
    art = lambda m: m[1][:-1] + m[2] + ('Natural' if m[3][0] == 'O' else 'natural')
    t = sub(r'(?<![-/\w])()()100% organic natural latex', '100% natural latex', t); t = sub(r'(?<![-/\w])organic natural latex', 'natural latex', t)
    t = sub(r'\b([Aa]n)(' + W + r')(organic)(?![-\w])' + NOT, art, t)
    t = sub(r'(?<![-/\w])organic(?![-\w])' + NOT, 'natural', t)
    t = sub(r'\bOrganic(?= Dunlop latex\b)', 'Natural', t); t = sub(r'\bDunlop Organic Latex\b', 'Dunlop Natural Latex', t); t = sub(r'\bOrganic Original Dunlop latex', 'Natural Original Dunlop latex', t)
    t = sub(r'\bOrganic(?= latex\b)', 'Natural', t)
    return t
def tv(t, log):
    t = base(t, log)
    def sub(p, r, s):
        def f(m): log.append((m[0], m.expand(r))); return m.expand(r)
        return re.sub(p, f, s)
    t = sub(r'\*\*Organic Latex (Topper|Mattress)\*\*', r'**Natural Latex \1**', t)
    return sub(r'(\{\\?"t\\?":\\?")100% Organic Dunlop Latex(?=\\?",\\?"x\\?")', r'\g<1>100% Natural Dunlop Latex', t)     # words on the Orthopaedic cutaway
HEAD = {'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'summary', 'nav'}; HCLS = {'dd-title', 'dd-t__s', 'dd-grp', 'dd-eyebrow', 'dd-t__h'}
VOID = {'img', 'br', 'input', 'source', 'hr', 'meta', 'link'}
def desc(t, log):
    parts = re.split(r'(<style.*?</style>|<svg.*?</svg>|<[^>]+>)', t, flags=re.S); st, out, run = [], [], []
    def flush():
        if run: s = ''.join(run); out.append(base(s, log)); run.clear()
    for p in parts:
        if not p: continue
        if p[0] == '<' and not p.startswith(('<style', '<svg')):
            m = re.match(r'<(/?)(\w+)([^>]*)', p)
            if not m: (run if run else out).append(p); continue   # a comment
            c = set((re.search(r'class="([^"]*)"', m[3]) or ['', ''])[1].split()); inline = m[2] in ('strong', 'b', 'em', 'span', 'i') and not c & HCLS
            if m[1]:
                while st and st.pop()[0] != m[2]: pass
            elif m[2] not in VOID and not p.endswith('/>'): st.append((m[2], c))
            head = any(a in HEAD or b & HCLS for a, b in st)
            if not inline or head: flush()
            if m[2] == 'img': p = re.sub(r'(alt=")([^"]*)', lambda q: q[1] + base(q[2], log), p)
            (run if inline and not head else out).append(p); continue
        if p.startswith(('<style', '<svg')): flush(); out.append(p); continue
        if any(a in HEAD or b & HCLS for a, b in st): flush(); out.append(p); continue
        if st and st[-1][0] in ('li', 'dd', 'td') and 'Organic Dunlop Latex' in p: log.append((p, p.replace('Organic Dunlop', 'Natural Dunlop'))); p = p.replace('Organic Dunlop', 'Natural Dunlop')
        if '100% Organic Dunlop Latex 7-Zone' in p: log.append((p[:60], 'Natural')); p = p.replace('100% Organic Dunlop Latex 7-Zone', '100% Natural Dunlop Latex 7-Zone')   # the specification list
        run.append(p)
    flush(); return ''.join(out)
if __name__ == '__main__':
    src, dst = sys.argv[1:3]; new = {}
    for f in sorted(glob.glob(src + '/*-tv-*.js')):
        a = open(f, newline='').read(); log = []; b = tv(a, log); n = os.path.basename(f); h = hashlib.sha256(b.encode()).hexdigest(); m = re.fullmatch(r'(.+)-[0-9a-f]{20}\.js', n); nn = '%s-%s.js' % (m[1], h[:20]); new[n] = nn
        open(dst + '/' + nn, 'w', newline='').write(b); print('\n#', n, '->', nn, len(log), 'changes; left:', len(re.findall('organic', b, re.I)))
        for x, y in log: print('   ', repr(x), '->', repr(y))
    for f in sorted(glob.glob(src + '/*.desc.html')):
        a = open(f, newline='').read(); log = []; b = desc(a, log)
        if '644710849' in f: continue
        for o, n in new.items(): b = b.replace(o, n)
        open(dst + '/' + os.path.basename(f), 'w', newline='').write(b); print('\n#', os.path.basename(f), len(a), '->', len(b), len(log), 'changes')
        for x, y in log: print('   ', repr(x), '->', repr(y))
