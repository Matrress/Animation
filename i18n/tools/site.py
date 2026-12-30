#!/usr/bin/env python3
"""Builds the Instant Site language file: site/site-lang.js filled with one language.

  python3 -I i18n/tools/site.py <lang> <texts.json ...> --out <file.js>

texts.json comes from the page reader: {page: {"texts": [[section, text, kind, whole sentence, hero], ...]}} read on the ENGLISH wording.
Translations come from locales/all/<lang>.json (fingerprint: text), locales/site.<lang>.tsv (English <tab> translation, wins),
locales/site.<lang>.blocks.tsv (a sentence cut by bold words: English <tab> pieces divided by |) and locales/site.<lang>.rules.json (names, combinations, texts with numbers).
Only texts that occur on the pages or in the section scripts go into the file. Texts without a translation are listed, never guessed."""
import hashlib, itertools, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__)); I18N = os.path.dirname(HERE)
M = 0xffffffff
def norm(t): return re.sub(r'\s+', ' ', t.replace('\u00a0', ' ')).strip()
def key(t): return hashlib.sha256(t.encode()).hexdigest()[:12]
def b36(n):
    s = ''
    while n: n, r = divmod(n, 36); s = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + s
    return s or '0'
def sid(t):
    """The same fingerprint site-lang.js computes in the browser (UTF-16 units, 32-bit products)."""
    a, b = 0xdeadbeef, 0x41c6ce57; u = t.encode('utf-16-le')
    for i in range(0, len(u), 2):
        c = u[i] | u[i + 1] << 8; a = (a ^ c) * 2654435761 & M; b = (b ^ c) * 1597334677 & M
    a = ((a ^ a >> 16) * 2246822507 & M) ^ ((b ^ b >> 13) * 3266489909 & M)
    b = ((b ^ b >> 16) * 2246822507 & M) ^ ((a ^ a >> 13) * 3266489909 & M)
    return b36(4294967296 * (2097151 & b) + a)
def tsv(p):
    if not os.path.exists(p): return {}
    return dict((norm(a), b) for a, b in (l.rstrip('\n').split('\t') for l in open(p, encoding='utf-8') if '\t' in l))

def combos(R):
    """Every wording the calculators compose from the firmness names."""
    out = {}; F = R['firmness']
    for x in R['combinations']:
        n = len(set(re.findall(r'\{([FG])\}', x[0]))) or 1
        for f, g in itertools.product(F, F):
            if n == 1 and f is not g: continue
            m = {'F': f[0], 'G': g[0], 'a': 'an' if f[0][0] == 'E' else 'a', 'A': 'An' if f[0][0] == 'E' else 'A', 'b': 'an' if g[0][0] == 'E' else 'a'}
            t = {'f': f[1], 'g': g[1], 'F': f[1][0].upper() + f[1][1:], 'G': g[1][0].upper() + g[1][1:]}
            out[norm(re.sub(r'\{(\w)\}', lambda k: m[k[1]], x[0]))] = re.sub(r'\{(\w)\}', lambda k: t[k[1]], x[1])
    return out

def main():
    a = sys.argv[1:]; out = a[a.index('--out') + 1]; a = a[:a.index('--out')]; lang, files = a[0], a[1:]
    T = json.load(open(f'{I18N}/locales/all/{lang}.json', encoding='utf-8')); X = tsv(f'{I18N}/locales/site.{lang}.tsv'); R = json.load(open(f'{I18N}/locales/site.{lang}.rules.json', encoding='utf-8'))
    C = combos(R); X = {**C, **X, **R.get('names', {})}; known = set(map(norm, T.values())) | set(map(norm, X.values()))
    D, miss, sents = {}, {}, {}
    def tr(t): return X[t] if t in X else T.get(key(t))
    for t, v in X.items(): D[sid(t)] = v
    for f in files:
        for page, P in json.load(open(f, encoding='utf-8')).items():
            for sec, t, kind, block, hero in P['texts']:
                t = norm(t)
                if hero or not re.search(r'[A-Za-z]{2}', t): continue
                v = tr(t)
                if v is not None: D[sid(t)] = v
                elif t not in known and kind != 'svg': miss.setdefault(t, page + ' ' + sec)
    for a_, b_ in R.get('replace', []): D = {k: v.replace(a_, b_) for k, v in D.items()}
    clash = {}
    for t in list(X) : clash.setdefault(sid(t), set()).add(t)
    assert all(len(v) == 1 for v in clash.values()), 'fingerprints collide'
    B = {sid(t): v.split('|') for t, v in tsv(f'{I18N}/locales/site.{lang}.blocks.tsv').items()}
    js = open(f'{I18N}/site/site-lang.js', encoding='utf-8').read(); j = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    head, body = js.split('*/', 1); head = head.replace('__LANG__', lang).replace('__DICT__', 'the texts').replace('__BLOCKS__', 'the sentences').replace('__RULES__', 'the rules').replace('__CSS__', 'the styles')
    body = body.replace('__CSS__', j(R.get('css', ''))).replace('__RULES__', j(R['rules'])).replace('__BLOCKS__', j(B)).replace("'__LANG__'", j(lang)).replace('__DICT__', j(D))
    open(out, 'w', encoding='utf-8').write(head + '*/' + body)
    json.dump(miss, open(out + '.missing.json', 'w'), ensure_ascii=False, indent=1)
    print(f'{lang}: {len(D)} texts, {len(B)} sentences, {len(R["rules"])} rules, {os.path.getsize(out)} bytes; without translation {len(miss)}')
if __name__ == '__main__': main()
