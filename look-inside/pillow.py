"""Look Inside for the pillows (keys pillow-...): the same module, words and behaviour as for the mattresses, with a pillow's own parts:
the optional case (two halves), the latex, its shape and its channels. Pictures and outlines: pillows/inside.json (pillows/tools/inside.py)."""
import json, re, pathlib
R = pathlib.Path(__file__).parent.parent/'pillows'; W, H = 1200, 760
NAME = {'classic': 'Classic', 'bio': 'BIO Anatomic', 'thin': 'Classic Thin', 'king': 'Classic 90 cm', 'super-king': 'Classic 150 cm', 'baby': 'Baby'}
SHAPE = {
 'classic': ('Flat, 14 cm high', 'No hollow is moulded in advance: **your head makes its own**. Both sides are the same, and every edge is **rounded**.'),
 'bio': ('A wave with two heights', 'The raised edges are **12 cm** and **10 cm** high, with a **hollow** for your head between them. **Turn it round** to change the height at your neck.'),
 'thin': ('Flat, only 7 cm high', 'Half the height of Classic. Use it **on its own**, or **under or on top of** the pillow you have.'),
 'king': ('Flat, 90 cm wide', 'The Classic section, **14 cm** high, across the whole width of a **single bed**. No join and no change in feel.'),
 'super-king': ('Flat, 150 cm wide', 'The Classic section, **14 cm** high, across the width of a **king-size bed**. One piece, without a join.'),
 'baby': ('Flat, only 6 cm high', 'Small shoulders need **little height**. Every edge is **rounded**. For children **from 12 months**.')}
def parts(k):
    return [('Pillow Case', 'UL', 'Optional, with a zip', 'The pillow comes **without a case**. You can add one of **three fabrics**. It has **no padding**, so the height stays the same, and it unzips for washing.', 'weave'),
            ('Latex', 'K', 'One solid piece', '**100% natural Dunlop latex** from edge to edge. No layers, no loose filling and no glue.', 'block'),
            ('Shape', 'K', *SHAPE[k], 'open' if k in ('king', 'super-king') else 'cased' if k == 'baby' else 'hero'),
            ('Channels', 'K', 'Openings from top to bottom', '**Vertical channels** run through the pillow. Air can pass from one side to the other as you move, and moisture has a way out.', 'cv0')]
def build(key, skin, B):   # B: look-inside/build.py, for the shared pieces
    k = key[7:]; G = json.loads((R/'inside.json').read_text())[k]; man = json.loads((R/'dist'/k/'manifest.json').read_text())['media']; T = parts(k); esc, rich, BASE = B.esc, B.rich, B.BASE
    pic = lambda n: BASE + (man.get(n + '.webp') or man[n + '.jpg'])
    P = G['profile']; cx = lambda q: sum(x for x, _ in q) / len(q); prof = ' '.join('%d,%d' % tuple(p) for p in P); air = [tuple(p) for p in G['air']]
    spots = {'U': [(0, (600, (G['ext']['U'][0] + G['ext']['U'][1]) / 2 - 20))], 'K': [(1, (930, (G['ext']['K'][0] + G['ext']['K'][1]) / 2 + 26)), (2, (cx(P), sum(y for _, y in P) / len(P))), (3, air[len(air) // 2])]}
    over = '<svg class="ddi-o" data-o="2" viewBox="0 0 %d %d" style="width:100%%;height:100%%" aria-hidden="true"><polygon class="ddi-z" points="%s"/></svg>' % (W, H, prof) + '<svg class="ddi-o" data-o="3" viewBox="0 0 %d %d" style="width:100%%;height:100%%" aria-hidden="true">%s</svg>' % (W, H, B.airflow(key, air))
    def scene(tv):
        out = ''
        for n, i, own in (('L', 2, '0'), ('K', 1, '1 2 3'), ('F', 2, '0'), ('U', 0, '0')):
            st = '--c:%d;--a:%d;--i:%d;--n:3' % (G['c'], G['a']['L' if n == 'F' else n], i)
            img = '<img src="%s%s" alt="" width="%d" height="%d"%s>' % (BASE, G['pic'][n], W, H, '' if tv else ' loading="lazy"')
            num = ''.join('<i style="left:%.1f%%;top:%.1f%%">%d</i>' % (x / W * 100, y / H * 100, j + 1) for j, (x, y) in spots.get(n, [])) if tv else ''
            out += '<div class="ddi-l"%s style="%s">%s%s%s</div>' % (' data-p="%s" data-h="1"' % own if tv else '', st, img, over if tv and n == 'K' else '', num)
        return '<div class="ddi-m">%s</div>' % out
    sub, intro = 'One piece of latex and an optional case. Take it apart, and put it together again.', ('One piece of latex', 'Open the zip and the whole pillow is in view: **100%% natural latex** with **channels** from top to bottom. The case is **optional**; the drawing shows %s with one.' % ('the ' + NAME[k] + ' pillow' if k == 'baby' else NAME[k]))
    body = '<div class="ddi-h"><div><h2>Look Inside</h2><p>%s</p></div><button type="button" class="ddi-b" data-ddi="x">Close</button></div>' % esc(sub) + \
        '<div class="ddi-s"><div class="ddi-w">%s</div><button type="button" class="ddi-b ddi-d" data-ddi="a">Take It Apart</button></div>' % scene(True) + \
        '<div class="ddi-c"><div class="ddi-g" role="group" aria-label="Parts">%s</div><div class="ddi-t" aria-live="polite"></div><button type="button" class="ddi-b ddi-d" data-ddi="buy">Select & Buy</button></div>' % ''.join('<button type="button" data-ddi="p%d"><i>%d</i>%s</button>' % (i, i + 1, esc(p[0])) for i, p in enumerate(T))
    ALT = json.loads((R/'standard'/'data'/(k + '.alts.json')).read_text())
    D = {'html': body, 'intro': '<h3>%s</h3><p>%s</p>' % (esc(intro[0]), rich(intro[1])), 'parts': ['<h3>%s</h3><p>%s</p><img src="%s" alt="%s">' % (esc(p[2]), rich(p[3]), pic(p[4]), esc(ALT[p[4]])) for p in T], 'stacks': []}
    u = lambda css: re.sub(r'(?<![\w#.])(\d+(?:\.\d+)?)u\b', r'calc(var(--u)*\1)', css)
    css = u(skin((B.H/'src/scene.css').read_text() + (B.H/'src/tv.css').read_text())); js = (B.H/'src/tv.js').read_text(); poly = '[[34, 262], [742, 8], [1166, 120], [1166, 120 + h], [470, 432 + h], [34, 262 + h]]'; assert js.count(poly) == 1
    js = js.replace(poly, json.dumps(G['hull'])).replace('__DATA__', json.dumps(D, ensure_ascii=False)).replace('__CSS__', json.dumps(css, ensure_ascii=False))
    alt = 'The %s pillow taken apart: the upper half of its optional case, the perforated natural latex and the lower half of the case' % NAME[k]
    cl = '<section id="dd-in"><style>%s</style><h2>Look Inside</h2><p>%s</p><div class="b" role="img" aria-label="%s">%s</div><details><summary><span class="o">Take It Apart</span><span class="t">Put It Together</span></summary></details><div class="g">%s</div></section>' % (
        skin(re.sub(r'(?m)^\.ddi', '#dd-in .ddi', (B.H/'src/scene.css').read_text()).replace('{.ddi-l{transition:none', '{#dd-in .ddi-l{transition:none').replace('#dd-in .ddi-ap .ddi-l{transform:translateY(calc(var(--a)*100cqw/1200));transition-delay:calc(var(--i)*70ms),0s,0s}\n', '').replace(',opacity .3s,filter .3s', '') + (B.H/'src/classic.css').read_text()),
        esc(intro[1]).replace('**', ''), alt, scene(False), ''.join('<div><h3>%s</h3><p>%s</p></div>' % (esc(p[0]), rich(p[3])) for p in T))
    return js, cl
