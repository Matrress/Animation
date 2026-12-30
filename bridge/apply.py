#!/usr/bin/env python3
"""The bridge: "Healthy Sleep" (how the product helps the body) and "Our Models" (the way to every other product), in both views of a finished product page.
   python3 bridge/apply.py <product id> <description.html> <tv.js or -> <out dir>
   Runs after everything else (certificates, look-inside, name-button, alt-texts, way-home, card-logo). Only additions: nothing that was on the page is removed or reworded."""
import hashlib, html, json, pathlib, re, sys
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H)); import content as C, scene, shrink
MODELS = json.loads((H.parent / 'certificates/models.json').read_text()); PICS = json.loads((H / 'pictures.json').read_text()) if (H / 'pictures.json').exists() else {}
MEDIA = 'https://media.divinedunlop.com/ddtv/'; NAMES = ['BG', 'CARD', 'SOFT', 'TEXT', 'INK2', 'LINE', 'MAIN', 'ON', 'ACC', 'ONACC']; HOT = '#4FA7D8'
esc = lambda s: html.escape(s, quote=False); rich = lambda s: re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', esc(s))
def skin(s, pid): c = dict(zip(NAMES, MODELS[pid]['skin']), BODY=MODELS[pid]['skin'][6], HOT=HOT); return re.sub(r'\b(%s)\b' % '|'.join(c), lambda m: c[m[0]], s)
def words(pid):
    m = C.B[pid]; who = 'Your Child’s Body' if m.get('baby') else 'Your Body'
    return m, 'How %s Helps %s' % (m['name'] + (' Pillow' if pid == '670346291' else ''), who), C.CHAIN_BABY if m.get('baby') else C.CHAIN
def groups(pid):
    own = next(g for i, n, g, u, t in C.LINKS if i == pid); order = [own] + [g for g in C.GROUPS if g != own]
    return [(C.GROUPS[g] if g != own else 'All ' + C.GROUPS[g], [l for l in C.LINKS if l[2] == g]) for g in order]
def picture(pid): return MEDIA + PICS[pid]['file'] if pid in PICS else ''
def tv_html(pid):
    m, title, chain = words(pid)
    pic = skin(scene.scene(m, None, title), pid) if not m.get('img') else '<img src="%s" alt="%s">' % (picture(pid), html.escape(PICS[pid]['alt']))
    cap = m['cap'] or PICS[pid]['alt']
    out = '<div class="ddb-h"><div><h2 class="ddb-hb">%s</h2><h2 class="ddb-hm">Our Models</h2><p class="ddb-hb">One goal: deep, restorative sleep. Tap an aspect to see it.</p><p class="ddb-hm">One natural latex, made for different people. Each page opens in a new tab, so your choices stay here.</p></div><button type="button" data-ddb="body" aria-pressed="true">Healthy Sleep</button><button type="button" data-ddb="models" aria-pressed="false">Our Models</button><button type="button" class="ddb-x" data-ddb="x">Close</button></div>' % esc(title)
    out += '<div class="ddb-w"><div class="ddb-s">%s<small>%s</small></div><div class="ddb-t" aria-live="polite">' % (pic, esc(cap)) + ''.join('<div class="t-%s"><h3>%s</h3><p>%s</p><small>%s</small></div>' % (k, esc(m['t'][k][0]), rich(m['t'][k][1]), esc(m['t'][k][2])) for k, _, _ in C.ASPECTS)
    out += '</div><div class="ddb-a">' + ''.join('<button type="button" data-ddb="v%s" aria-pressed="false"><b>%s</b><span>%s</span></button>' % (k, n, s) for k, n, s in C.ASPECTS)
    out += '</div><div class="ddb-g"><div><h4>%s</h4><p>%s</p></div><div><h4>%s</h4><p>%s</p></div></div></div><div class="ddb-r">' % (C.GOAL, rich(chain), esc(C.NOTE[0]), esc(C.NOTE[1]))
    for g, L in groups(pid):
        out += '<h3>%s</h3><ul>' % g
        for i, n, _, u, t in L:
            inner = '<img src="%s" alt="" loading="lazy"><b>%s</b><span>%s</span>' % (MEDIA + PICS[i]['small'], esc(n), esc(t))
            out += '<li>' + ('<div class="me" aria-current="page">%s</div>' % inner.replace(esc(t), 'You are here') if i == pid else '<a href="%s" target="_blank" rel="noopener">%s</a>' % (C.P + u, inner)) + '</li>'
        out += '</ul>'
    return out + '</div>'
def put_tv(js, pid):
    A = 'global.__DDCERT(R); '; assert js.count(A) == 1 and '__DDBODY' not in js
    css = (H / 'src/tv.css').read_text().replace('__SHOW__', ''.join('.ddb[data-v=%s] :is(.b-%s){opacity:1}.ddb[data-v=%s] .t-%s{display:block}' % (k, k, k, k) for k, _, _ in C.ASPECTS))
    css = re.sub(r'(?<![\w#.])(\d+(?:\.\d+)?)u\b', r'calc(var(--u)*\1)', re.sub(r'\n+', '', skin(css, pid)))
    js = js.replace(A, 'global.__DDBODY(R); ' + A)
    # the way back: while this panel lies over the screen the model name is the house button too (way-home)
    a, b = "'.ddi, .ddq", "'.ddq .ddq-x',"
    assert js.count(a) == 1 and js.count(b) == 1; js = js.replace(a, "'.ddi, .ddq, .ddb").replace(b, b + " '.ddb .ddb-x',")
    return (H / 'src/tv.js').read_text().replace('__HTML__', json.dumps(tv_html(pid), ensure_ascii=False)).replace('__CSS__', json.dumps(css, ensure_ascii=False)) + js
def classic(pid):
    m, title, chain = words(pid); s = '<section id="dd-body"><style>%s</style><h2>%s</h2><p>One goal: deep, restorative sleep.</p>' % (re.sub(r'\n+', '', skin((H / 'src/classic.css').read_text(), pid)), esc(title))
    if pid in PICS: s += '<img src="%s" alt="%s" loading="lazy">' % (picture(pid), html.escape(PICS[pid]['alt'])) + ('<small>%s</small>' % esc(m['cap']) if m['cap'] else '')
    s += '<div class="f">' + ''.join('<div><span>%s</span><h3>%s</h3><p>%s</p><small>%s</small></div>' % (n, esc(m['t'][k][0]), rich(m['t'][k][1]), esc(m['t'][k][2])) for k, n, _ in C.ASPECTS)
    s += '<div class="g"><h3>%s</h3><p>%s</p></div></div><div class="n"><h3>%s</h3><p>%s</p></div><div id="dd-models">' % (C.GOAL, rich(chain), esc(C.NOTE[0]), esc(C.NOTE[1]))
    for g, L in groups(pid): s += '<h4>%s</h4><ul>%s</ul>' % (g, ''.join('<li>' + ('<span class="m">%s</span>' % esc(n) if i == pid else '<a href="%s">%s</a>' % (C.P.replace('https://divinedunlop.com', '') + u, esc(n))) + '</li>' for i, n, _, u, t in L))
    return s + '</div></section>'
def put_classic(d, pid, js=''):
    assert 'id="dd-body"' not in d; b = classic(pid); at = next(x for x in ('<section id="dd-in"', '<section id="dd-cert"') if x in d); assert d.count(at) == 1
    i = d.index(at); d = d[:i] + b + d[i:]
    m = re.search(r'<a href="#dd-(?:in|cert)">', d[:i])
    if m: d = d[:m.start()] + '<a href="#dd-body">Healthy Sleep</a><a href="#dd-models">Our Models</a>' + d[m.start():]
    return shrink.fit(d, js)
def main():
    pid, desc, tv, out = sys.argv[1:5]; out = pathlib.Path(out); out.mkdir(parents=True, exist_ok=True); d = pathlib.Path(desc).read_text(); amp = '&amp;' in d; name = '-'
    if tv != '-':
        old = pathlib.Path(tv).name; js = put_tv(pathlib.Path(tv).read_text(), pid); name = re.sub(r'-[0-9a-f]{20}\.js$', '', old) + '-' + hashlib.sha256(js.encode()).hexdigest()[:20] + '.js'
        assert d.count(old) >= 1, old; d = d.replace(old, name); (out / name).write_text(js)
    else: js = ''
    d = put_classic(d, pid, js)
    if not amp: d = d.replace('&amp;', '&')   # Ecwid stores a bare & and the byte check compares the text it returns
    assert len(d) <= 250000, (pid, len(d)); (out / (pid + '.desc.html')).write_text(d); print(pid, C.B[pid]['name'], name, len(d), 'characters')
if __name__ == '__main__': main()
