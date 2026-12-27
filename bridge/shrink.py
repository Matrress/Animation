"""Bio Comfort and Bio Comfort Dual Plush fill the shop's 250,000 characters. The same look in fewer characters: long class names that only the page itself uses become two letters, and an inline style
that is repeated becomes one class, and colour names get two letters. Nothing visible changes (bridge/test/same.cjs compares every element before and after). The page has rules that ask for part of a class name (dd-n...) or whether a picture has a style of its own: those are left alone. Only pages that need it are touched."""
import collections, itertools, pathlib, re
LIMIT = 249900
def fit(d, js=''):
    if len(d) <= LIMIT: return d
    js += (pathlib.Path(__file__).parent.parent / 'ddtv-loader/ddtv-loader-v3.0.js').read_text()
    word = lambda t, s: len(re.findall(r'(?<![\w-])' + re.escape(t) + r'(?![\w-])', s))
    used = set(re.findall(r'[A-Za-z][\w-]*', d)); names = (a + b for a, b in itertools.product('qxzjvwuyk', 'abcdefghijklmnopqrstuvwxyz0123456789') if a + b not in used and not word(a + b, js))
    count = collections.Counter(t for c in re.findall(r' class="([^"]*)"', d) for t in c.split())
    long = sorted((t for t in count if len(t) > 2 and t not in ('dd-std', 'dd-live', 'dd-hit') and not re.match(r'ec-|form-|product-|details-|dd-n', t) and not word(t, js) and not re.search(r'id="%s"' % re.escape(t), d) and count[t] > 2), key=lambda t: -count[t] * len(t))
    M = {}
    def cls(m): return ' class="' + ' '.join(M.get(t, t) for t in m[1].split(' ')) + '"'
    def css(m): return m[1] + re.sub(r'\.(-?[A-Za-z_][\w-]*)', lambda k: '.' + M.get(k[1], k[1]), m[2]) + m[3]
    rules, TOP = [], re.search(r'id="(b(?:d)?p-top)" class="dd-std', d)[1]
    d = re.sub(r'(<span class="(?:fl|dd-fx__l) b"[^>]*>)<strong>([^<]*)</strong></span>', r'\1\2</span>', d)   # a label that is bold by its class needs no second bold inside
    for st, n in collections.Counter(re.findall(r'<(?:span|div(?! class="fc)|p)\b[^>]* style="([^"]+)"[^>]*>', d)).most_common():   # repeated inline styles
        if n < 3 or 'grid' in st or 'url(' in st or 'important' in st or '--' in st: continue
        rule = '#%s#%s .@@{' % (TOP, TOP) + st.strip(';') + '}'   # stronger than the page's own rules, weaker than its !important: exactly what an inline style is
        if n * (len(st) + 9 - 3) <= len(rule) + 12: continue
        q = next(names); rules.append(rule.replace('@@', q))
        def one(m, st=st, q=q):
            t = m[0].replace(' style="%s"' % st, '', 1); return re.sub(r' class="([^"]*)"', r' class="\1 %s"' % q, t, count=1) if ' class="' in t else re.sub(r'^<\w+', lambda k: k[0] + ' class="%s"' % q, t)
        d = re.sub(r'<(?:span|div(?! class="fc)|p)\b[^>]* style="%s"[^>]*>' % re.escape(st), one, d)
    TAG = r'<(?:span|div(?! class="fc)|p)\b[^>]* style="([^"]+)"[^>]*>'   # what is left: one class for each repeated part of a style (a left edge, a row, a letter size)
    part = collections.Counter(x for st in re.findall(TAG, d) for x in st.split(';') if x and 'grid' not in st and 'url(' not in x and 'important' not in x and '--' not in x); P = {}
    def split(m):
        keep, add = [], []
        if 'grid' in m[1]: return m[0]   # the page has rules that read these styles
        for x in m[1].split(';'):
            if part[x] > 2 and len(x) > 6 and (part[x] - 0) * (len(x) - 3) > 24 + len(x):
                if x not in P: P[x] = next(names); rules.append('#%s#%s .%s{%s}' % (TOP, TOP, P[x], x))
                add.append(P[x])
            elif x: keep.append(x)
        if not add: return m[0]
        t = m[0].replace(' style="%s"' % m[1], ' style="%s"' % ';'.join(keep) if keep else '', 1); add = ' '.join(add)
        return re.sub(r' class="([^"]*)"', lambda k: ' class="%s %s"' % (k[1], add), t, count=1) if ' class="' in t else re.sub(r'^<\w+', lambda k: k[0] + ' class="%s"' % add, t)
    d = re.sub(TAG, split, d)
    i = d.index('</style>'); d = d[:i] + ''.join(rules) + d[i:]
    for t in long: M[t] = next(names)
    d = re.sub(r' class="([^"]*)"', cls, d); d = re.sub(r'(<style[^>]*>)([\s\S]*?)(</style>)', css, d)
    if len(d) > LIMIT: d = d.replace('dd-body', 'db').replace('dd-models', 'dm')   # the bridge's own two addresses
    # colour names of the page's own rules (the television's script knows some of them by name: those stay)
    V = [v for v in set(re.findall(r'--([a-z][\w-]+)', ''.join(re.findall(r'<style[^>]*>[\s\S]*?</style>', d)))) if len(v) > 2 and not re.search(r'--%s(?![\w-])' % re.escape(v), js)]
    for v in sorted(V): d = re.sub(r'--%s(?![\w-])' % re.escape(v), '--' + next(names), d)
    return d
