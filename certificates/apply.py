#!/usr/bin/env python3
"""Puts Quality & Certificates into a finished model: the Interactive View bundle and the Classic View description.
   python3 certificates/apply.py <product id> <description.html> <tv.js or -> <out dir>
   Run it LAST, on the finished files, on every later build. Only additions: nothing that was in either file is removed or changed, except the name of the television in the pointer
   (and decoding="async", dropped where a description would pass the shop's limit of 250,000 characters)."""
import sys, re, json, hashlib, html, pathlib
H = pathlib.Path(__file__).parent; D = json.loads((H/'data.json').read_text()); MODELS = json.loads((H/'models.json').read_text())
PHOTO = 'https://media.divinedunlop.com/ddtv/partners-9202ac0db525a8dadebb.webp'; ALT = 'Natural latex milk running from the bark of a rubber tree into a collecting bowl'
sys.path.insert(0, str(H.parent/'look-inside')); import build as inside   # Look Inside, for the models that have it
NAMES = ['BG', 'CARD', 'SOFT', 'TEXT', 'INK2', 'LINE', 'MAIN', 'ON', 'ACC', 'ONACC']
esc = lambda s: html.escape(s, quote=False)
def skin(css, m):
    c = dict(zip(NAMES, m['skin'])); css = re.sub(r'\b(%s)\b' % '|'.join(NAMES), lambda k: c[k[0]], css); return re.sub(r'\n+', '', css)
def rich(s, m): return re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', esc(s.replace('{thing}', m['thing'])))
def tv_html(m):
    s, b = D['statement'], D['highlight']
    cats = ''.join('<section><h4>%s</h4><ul>%s</ul></section>' % (esc(c['name']), ''.join('<li><b>%s</b><span>%s</span></li>' % (esc(n), esc(t)) for n, t in c['records'])) for c in D['categories'])
    return ('<div class="ddq-h"><div><h2>%s</h2><p>%s</p></div><button type="button" data-ddq="q" aria-pressed="true">Quick View</button><button type="button" data-ddq="e" aria-pressed="false">Explore Quality</button><button type="button" class="ddq-x" aria-label="Close certificates">Close</button></div>'
      '<div class="ddq-s"><div><h3>%s</h3><p>%s</p><p>%s</p><small>%s</small></div><img src="%s" alt="%s"></div><div class="ddq-b"><b>%s</b><br>%s<small>%s</small></div><div class="ddq-c">%s</div>') % (
      esc(D['title']), esc(D['sub']), esc(s['title']), rich(s['text'], m), rich(s['goal'], m), esc(s['note']), PHOTO, ALT, esc(b['title']), esc(b['text']), esc(b['note']), cats)
def classic(m, photo):
    s, b = D['statement'], D['highlight']
    more = ''.join('<div><h4>%s</h4><ul>%s</ul></div>' % (esc(c['name']), ''.join('<li>%s<span>%s</span></li>' % (esc(n), esc(t)) for n, t in c['records'])) for c in D['categories'])
    img = '<img src="%s" alt="%s" loading="lazy">' % (PHOTO, ALT) if photo else ''
    return ('<section id="dd-cert"><style>%s</style><h2>%s</h2><p>%s</p><div class="s"><div><h3>%s</h3><p>%s</p><p>%s</p><small>%s</small></div>%s</div>'
      '<details><summary>Explore Quality</summary><div class="b"><b>%s</b><br>%s<small>%s</small></div></details><div class="c">%s</div></section>') % (
      skin((H/'src/classic.css').read_text(), m), esc(D['title']), esc(D['sub']), esc(s['title']), rich(s['text'], m), rich(s['goal'], m), esc(s['note']), img, esc(b['title']), esc(b['text']), esc(b['note']), more)
def put_tv(js, m):
    A = 'app = global.__DDTVX_TV(R, {'; assert js.count(A) == 1 and '__DDCERT' not in js
    css = re.sub(r'(?<![\w#.])(\d+(?:\.\d+)?)u\b', r'calc(var(--u)*\1)', skin((H/'src/tv.css').read_text(), m))
    mod = (H/'src/tv.js').read_text().replace('__HTML__', json.dumps(tv_html(m), ensure_ascii=False)).replace('__CSS__', json.dumps(css, ensure_ascii=False))
    more, call = (inside.build(m['key'], lambda c: skin(c, m))[0], 'global.__DDINSIDE(R); ') if inside.has(m['key']) else ('', '')
    return mod + more + js.replace(A, 'global.__DDCERT(R); ' + call + A)
def put_classic(d, pid, m):
    assert 'id="dd-cert"' not in d
    block = classic(m, not re.search(r'(partners-9202ac0d|ambient-3740f51f)', d)); link = '<a href="#dd-cert">Certificates</a>'
    if inside.has(m['key']): block = inside.build(m['key'], lambda c: skin(c, m))[1] + block; link = '<a href="#dd-in">Look Inside</a>' + link
    if '<aside class="dd-end' in d:
        i = d.rindex('<aside class="dd-end'); d = d[:i] + block + d[i:]
        n = re.search(r'(<nav id="(?:bp|bdp)-bar"[\s\S]*?<div class="(?:bp|bdp)-bar__r">[\s\S]*?)(</div>)', d); d = d[:n.end(1)] + link + d[n.end(1):]
    elif 'class="ptv5-btt"' in d:
        i = d.rindex('<a href="#ptv5-top" class="ptv5-btt"'); d = d[:i] + block + d[i:]; i = d.index('</nav>', d.index('<nav class="ptv5-nav"')); d = d[:i] + link + d[i:]
    elif '<!-- END .bsd-v4-page -->' in d:
        i = d.rindex('</div><!-- END .bsd-v4-page -->'); d = d[:i] + block + d[i:]; i = d.index('</ul>', d.index('<ul class="v4-nav-links">')); d = d[:i] + '<li>' + link + '</li>' + d[i:]
    elif 'id="bst-top"' in d:
        i = d.rindex('</div>'); d = d[:i] + block + d[i:]; i = d.index('</div>', d.index('<div class="bst-nav-inner">')); d = d[:i] + link + d[i:]
    else: d += block
    if len(d) > 249900:   # Bio Comfort: the same look in fewer characters (repeated inline styles become one rule each; nothing visible changes)
        d = d.replace(' decoding="async"', '')
        def once(d, tag, style):
            cls = tag.split(' ')[0]; full = '<div class="%s" style="%s">' % (tag, style); bare = '<div class="%s">' % tag
            if bare in d or full not in d: return d
            return d.replace(full, bare).replace('</style>', '#bp-top .%s:not([style]){%s}</style>' % (tag.replace(' ', '.'), style), 1)
        d = once(d, 'dd-fx__c', 'aspect-ratio:730/249')
        st = ' style="left:0.14%;top:0%;width:99.86%"'
        if not re.search(r'<div class="dd-fx__c"[^>]*><img(?![^>]*style=)[^>]*>', d): d = re.sub(r'(<div class="dd-fx__c"[^>]*><img[^>]*)' + re.escape(st) + '>', r'\1>', d).replace('</style>', '#bp-top .dd-fx__c>img:not([style]){left:.14%;top:0;width:99.86%}</style>', 1)
        if len(d) > 249900 and len(re.findall(r'<span class="dd-fx__l[ "]', d)) == len(re.findall(r'<span class="dd-fx__l(?: b)?" style="[^"]*;font-size:[\d.]+cqw">', d)):   # the usual label size becomes a rule
            d = re.sub(r'(<span class="dd-fx__l(?: b)?" style="[^"]*);font-size:2\.47cqw">', r'\1">', d).replace('</style>', '#bp-top .dd-fx__l{font-size:2.47cqw}</style>', 1)
            for a, b in (('dd-fx__l', 'fl'), ('dd-fx__c', 'fc'), ('dd-m__b', 'mb'), ('dd-lead', 'ld')):   # names used by this page alone, in its rules and its elements
                assert not re.search(r'[".]%s\b' % b, d); d = re.sub(r'(?<![\w-])%s(?![\w-])' % a, b, d)
        i = d.index('</style>'); d = d[:i].replace('#bp-top.dd-std', '#bp-top.d').replace(' !important', '!important') + d[i:].replace('id="bp-top" class="dd-std"', 'id="bp-top" class="dd-std d"', 1)
    return d
def main():
    pid, desc, tv, out = sys.argv[1:5]; m = MODELS[pid]; out = pathlib.Path(out); (out/'media').mkdir(parents=True, exist_ok=True); d = pathlib.Path(desc).read_text(); man = {}
    if tv != '-':
        old = pathlib.Path(tv).name; js = put_tv(pathlib.Path(tv).read_text(), m); name = re.sub(r'-[0-9a-f]{20}\.js$', '', old) + '-' + hashlib.sha256(js.encode()).hexdigest()[:20] + '.js'
        assert d.count(old) >= 1, old; d = d.replace(old, name); (out/name).write_text(js); man['tv'] = name
    before = d.count('&amp;'); d = put_classic(d, pid, m);
    if not before: d = d.replace('&amp;', '&')  # Ecwid stores a bare & and the byte check compares the text it returns
    (out/(pid + '.desc.html')).write_text(d); (out/'manifest.json').write_text(json.dumps(man))
    assert len(d) <= 250000 and 'GOLS' not in D, (pid, len(d))
    print(m['key'], man.get('tv', 'no television'), 'description', len(d), 'characters', len(d.encode()), 'bytes', hashlib.sha256(d.encode()).hexdigest())
main()
