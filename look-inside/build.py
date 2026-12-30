"""Look Inside for one model: build(key, skin) gives the module for the television and the block for the Classic View. Used by certificates/apply.py.
   Where each layer lies is worked out here from the thicknesses in layers.json; the texts are in texts.json; the pictures are in dist/media (render.py)."""
import json, re, html, pathlib
H = pathlib.Path(__file__).parent; LAY = json.loads((H/'layers.json').read_text()); TXT = json.loads((H/'texts.json').read_text()); PIC = json.loads((H/'pictures.json').read_text())
BASE, CM, VH, TOP = 'https://media.divinedunlop.com/ddtv/', 6, 1080, 446
Q = [(34, 262), (742, 8), (1166, 120), (470, 432)]
esc = lambda s: html.escape(s, quote=False); rich = lambda s: re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', esc(s))
def has(key): return key in TXT or key.startswith('pillow-')
def lay(key, names):
    """[(picture, closed y, apart y, order from the top, position)] from the lowest to the highest in the drawing"""
    P = LAY[key]['pictures']; at, groups, g = 0, [], []
    for n in names:
        g.append(n)
        if n[0] == 'L': groups.append(g); g = []
    out, i, n, z = [], 0, len(names), 0; total = sum(2.5 + P[g[-1]]['cm'] for g in groups); y0 = (VH - TOP - total * CM) / 2
    gap = min(165, (VH - 26 - TOP - sum(P[x]['cm'] for x in names) * CM) / (n - 1)); a = 6
    for g in groups:
        rows, c = [], z + 1
        for x in g:
            cm = z if x == 'U' else z + 2.5 if x[0] == 'L' else c
            if x != 'U' and x[0] != 'L': c += P[x]['cm']
            rows.append((x, round(y0 + cm * CM), round(a), i)); a += P[x]['cm'] * CM + gap; i += 1
        L = rows[-1]; out = [L, *rows[-2:0:-1], ('F' + L[0][1:], *L[1:]), rows[0]] + out; z += 2.5 + P[g[-1]]['cm']
    return out, n
def pt(u, v):   # a point of the top, u along 200 cm, v along 100 cm (the same perspective as render.py)
    import itertools
    A = [];
    for (a, b), (x, y) in zip([(0, 0), (200, 0), (200, 100), (0, 100)], Q): A += [[a, b, 1, 0, 0, 0, -a * x, -b * x, x], [0, 0, 0, a, b, 1, -a * y, -b * y, y]]
    n = 8
    for i in range(n):
        p = max(range(i, n), key=lambda r: abs(A[r][i])); A[i], A[p] = A[p], A[i]; A[i] = [x / A[i][i] for x in A[i]]
        for r in range(n):
            if r != i: A[r] = [x - A[r][i] * y for x, y in zip(A[r], A[i])]
    h = [r[8] for r in A] + [1]; d = h[6] * u + h[7] * v + 1; return round((h[0] * u + h[1] * v + h[2]) / d), round((h[3] * u + h[4] * v + h[5]) / d)
# The owner's ventilation arrows (his drawing of 25 Dec 2026): straight, warm orange at the foot and light blue at the head, standing where he placed them.
# A band of colour travels up each one; at rest it looks exactly as he drew it. Only transform moves.
ARROWS = ((127, 296), (267, 302), (371, 383), (481, 418), (563, 348), (675, 292), (781, 283), (890, 213), (977, 171), (1096, 144))
def airflow(key, arrows=ARROWS):
    H9, P9 = 96, 154
    band = ((0, '#00F2FF'), (.18, '#00F2FF'), (.34, '#4BD8B4'), (.50, '#FF9800'), (.625, '#FF9800'), (.78, '#4BD8B4'), (.94, '#00F2FF'), (1, '#00F2FF'))
    stops = ''.join('<stop offset="%.3f" stop-color="%s"/>' % ((n + f) / 2, c) for n in (0, 1) for f, c in band)
    out = '<defs><linearGradient id="va-%s" x1="0" y1="0" x2="0" y2="1">%s</linearGradient>' % (key, stops)
    for k, (x, y) in enumerate(arrows):
        t = y - H9
        out += '<clipPath id="vc-%s-%d"><path d="M%d %dL%d %dH%dV%dH%dV%dH%dZ"/></clipPath>' % (key, k, x, t, x + 19, t + 19, x + 10, y, x - 9, t + 19, x - 19)
    out += '</defs>'
    for k, (x, y) in enumerate(arrows):
        out += '<g clip-path="url(#vc-%s-%d)"><rect class="ddi-fl" style="animation-delay:-%.2fs" x="%d" y="%d" width="38" height="%d" fill="url(#va-%s)"/></g>' % (key, k, (k * .53) % 2.2, x - 19, y - H9, 2 * P9, key)
    return out
def overlay(key, name, hgt):
    out = ''; parts = TXT[key]['parts']; E = [2, 22, 52, 78, 112, 140, 172, 198]
    for i, p in enumerate(parts):
        if name != 'K': continue
        if p[0] == 'Seven Zones': body = ''.join('<polygon class="ddi-z%s" points="%s"/>' % (' ddi-zy' if k % 2 else '', ' '.join('%d,%d' % pt(*q) for q in ((a, 2), (b, 2), (b, 98), (a, 98)))) for k, (a, b) in enumerate(zip(E, E[1:])))
        elif p[0] == 'Channels': body = airflow(key)
        else: continue
        out += '<svg class="ddi-o" data-o="%d" viewBox="0 0 1200 %d" style="width:100%%;height:100%%" aria-hidden="true">%s</svg>' % (i, hgt, body)
    return out
def scene(key, names, tv):
    rows, n = lay(key, names); parts = TXT[key]['parts']; out = ''; seen = set()
    for x, c, a, i in rows:
        f, w, h = PIC[key][x]; own = [k for k, p in enumerate(parts) if any((s == i) if isinstance(s, int) else (s == x or s == 'L' + x[1:] and x[0] == 'F') for s in p[1])]
        num = ''
        if tv and x[0] != 'F':
            for j, k in enumerate(own):
                if k in seen or n > 5 and parts[k][0] == 'Channels' or parts[k][0] == 'Mattress' and x[0] == 'L' or (parts[k][0] in ('Cover', 'Topper', 'Mattress') and x != 'U'): continue
                seen.add(k); X, Y = (pt(52, 80) if parts[k][0] == 'Seven Zones' else pt(20, 78) if parts[k][0] == 'Channels' else pt(150 if x == 'U' else 128, 100)); Y += 0 if parts[k][0] in ('Seven Zones', 'Channels') else round((h - TOP - 14) / 2)
                num += '<i style="left:%.1f%%;top:%.1f%%">%d</i>' % (X / 12, Y / h * 100, k + 1)
        img = '<img src="%s%s" alt="" width="%d" height="%d"%s>' % (BASE, f, w, h, '' if tv else ' loading="lazy"')
        out += ('<div class="ddi-l" data-p="%s" data-h="%d" style="--c:%d;--a:%d;--i:%d;--n:%d">' % (' '.join(map(str, own)), h - TOP - 14, c, a, i, n) if tv else '<div class="ddi-l" style="--c:%d;--a:%d;--i:%d;--n:%d">' % (c, a, i, n)) + img + (overlay(key, x, h) if tv else '') + num + '</div>'
    return '<div class="ddi-m">%s</div>' % out
def build(key, skin):
    if key.startswith('pillow-'): import pillow, build as me; return pillow.build(key, skin, me)   # pillows/: their own parts, the same module
    T = TXT[key]; st = LAY[key]['stacks']; sc = [scene(key, v, True) for v in st.values()]; u = lambda css: re.sub(r'(?<![\w#.])(\d+(?:\.\d+)?)u\b', r'calc(var(--u)*\1)', css)
    head = '<div class="ddi-h"><div><h2>Look Inside</h2><p>%s</p></div><button type="button" class="ddi-b" data-ddi="x">Close</button></div>' % esc(T['sub'])
    tabs = '<div class="ddi-k" role="group" aria-label="Height">%s</div>' % ''.join('<button type="button" class="ddi-b" data-ddi="s%d">%s</button>' % (i, esc(n)) for i, n in enumerate(st)) if len(st) > 1 else ''
    body = head + '<div class="ddi-s"><div class="ddi-w">%s</div><button type="button" class="ddi-b ddi-d" data-ddi="a">Take It Apart</button>%s</div>' % (sc[0], tabs) + \
        '<div class="ddi-c"><div class="ddi-g" role="group" aria-label="Parts">%s</div><div class="ddi-t" aria-live="polite"></div><button type="button" class="ddi-b ddi-d" data-ddi="buy">Select & Buy</button></div>' % ''.join('<button type="button" data-ddi="p%d"><i>%d</i>%s</button>' % (i, i + 1, esc(p[0])) for i, p in enumerate(T['parts']))
    D = {'html': body, 'intro': '<h3>%s</h3><p>%s</p>' % (esc(T['intro'][0]), rich(T['intro'][1])), 'parts': ['<h3>%s</h3><p>%s</p><img src="%s%s" alt="%s">' % (esc(p[2]), rich(p[3]), BASE, p[4], esc(p[5])) for p in T['parts']], 'stacks': sc if len(sc) > 1 else []}
    css = u(skin((H/'src/scene.css').read_text() + (H/'src/tv.css').read_text())); js = (H/'src/tv.js').read_text().replace('__DATA__', json.dumps(D, ensure_ascii=False)).replace('__CSS__', json.dumps(css, ensure_ascii=False))
    alt = 'The %s taken apart into its layers' % ('topper' if key.endswith('topper') else 'mattress and topper' if 'dual' in key else 'mattress')
    cl = '<section id="dd-in"><style>%s</style><h2>Look Inside</h2><p>%s</p><div class="b" role="img" aria-label="%s">%s</div><details><summary><span class="o">Take It Apart</span><span class="t">Put It Together</span></summary></details><div class="g">%s</div></section>' % (
        skin(re.sub(r'(?m)^\.ddi', '#dd-in .ddi', (H/'src/scene.css').read_text()).replace('{.ddi-l{transition:none', '{#dd-in .ddi-l{transition:none').replace('#dd-in .ddi-ap .ddi-l{transform:translateY(calc(var(--a)*100cqw/1200));transition-delay:calc(var(--i)*70ms),0s,0s}\n', '').replace(',opacity .3s,filter .3s', '') + (H/'src/classic.css').read_text()), esc(T['intro'][1]).replace('**', '').replace('Choose a height below the picture to see what changes.', 'The drawing shows the 25 cm mattress.'), alt, scene(key, next(iter(st.values())), False), ''.join('<div><h3>%s</h3><p>%s</p></div>' % (esc(p[0]), rich(p[3])) for p in T['parts']))
    return js, cl
