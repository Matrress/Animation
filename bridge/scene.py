"""The owner's own sleeper (partners/src/sleeper.mjs, never reshaped, only scaled evenly) on this product's own layers, drawn to one scale. The five aspects are five overlays on the same picture."""
import json, pathlib, re
SL = json.loads(re.search(r'SLEEP = (\{.*?\});?\s*$', (pathlib.Path(__file__).parent.parent / 'partners/src/sleeper.mjs').read_text(), re.S | re.M)[1])
U = SL['w'] / 200; W = SL['w']   # units per centimetre: his mattress is 2 m long
_s = SL['surf']; PTS = [tuple(p) for p in _s] if isinstance(_s[0], list) else list(zip(_s[::2], _s[1::2]))
while len(PTS) > 1 and PTS[0][0] <= 0: PTS.pop(0)
PTS = [(0, 0)] + [p for p in PTS if 0 < p[0] < W] + [(W, 0)]
f = lambda v: ('%.1f' % v).rstrip('0').rstrip('.')
def line(d): k = max(0, 1 - d / (16 * U)); return [(x, d + max(y, 0) * k + (min(y, 0) if d == 0 else 0)) for x, y in PTS]
def at(L, x):
    for (a, b), (c, d) in zip(L, L[1:]):
        if a <= x <= c: return b + (d - b) * (x - a) / ((c - a) or 1)
    return L[-1][1]
def poly(top, bot): return 'M' + 'L'.join(f(x) + ' ' + f(y) for x, y in top) + 'L' + 'L'.join(f(x) + ' ' + f(y) for x, y in reversed(bot)) + 'Z'
FILL = {'l': '#F6F0DF', 'L': '#EBE1C8', 'c': '#A9825B', 'k': '#F6F0DF', 'y': 'LINE'}
ZX = [0, 250, 560, 690, 900, 1090, 1290, W]   # head, shoulder, waist, pelvis, thigh, knee and calf, feet under his figure
def arrow(x, y0, y1, w=11, c='MAIN'): h = w * 1.9; return '<path d="M%s %sL%s %s" stroke="%s" stroke-width="%s" stroke-linecap="round"/><path d="M%s %sL%s %sL%s %sZ" fill="%s"/>' % (f(x), f(y0), f(x), f(y1 + h), c, f(w * .62), f(x - w), f(y1 + h), f(x), f(y1), f(x + w), f(y1 + h), c)
def scene(m, view=None, title=''):
    """view: one aspect only (a still); None: all five overlays, the page shows one at a time."""
    out, d, H = [], 0, sum(x for x, _ in m['stack']) * U
    for h, k in m['stack']:
        t = line(d); d += h * U; b = line(d) if d < sum(x for x, _ in m['stack']) * U - 1 else [(0, d), (W, d)]
        out.append('<path d="%s" fill="%s" stroke="#fff" stroke-width="2.5"/>' % (poly(t, b), 'SOFT' if k == 'y' and m.get('pillow') else FILL[k])); g = []
        if k in 'lL':   # channels: wider apart where the zone holds, closer where it gives
            for i in range(7):
                step = [26, 19, 27, 31, 26, 26, 24][i]; x = ZX[i] + step / 2
                while x < ZX[i + 1]: g.append('M%s %sV%s' % (f(x), f(at(t, x) + 7), f(at(b, x) - 7))); x += step
            out.append('<path d="%s" stroke="#CFC19B" stroke-width="%s" fill="none" stroke-linecap="round"/>' % (''.join(g), 4 if k == 'l' else 3.4))
        if k == 'c':
            for i in range(1, h): g.append('M' + 'L'.join('%s %s' % (f(x), f(at(t, x) + (at(b, x) - at(t, x)) * i / h)) for x in range(0, int(W) + 1, 82)))
            out.append('<path d="%s" stroke="#7E5C3A" stroke-width="2.6" fill="none"/>' % ''.join(g))
        if k == 'k':   # capsules: raised heads with a gap between them and a channel inside, over one solid base
            x = 20
            while x < W - 20: y = at(t, x); g.append('M%s %sv34M%s %sv%s' % (f(x - 18), f(y + 1), f(x), f(y + 8), f(min(h * U * .62, H - at(t, x) - 40)))); x += 36.5
            out.append('<path d="%s" stroke="#BFB085" stroke-width="5" fill="none" stroke-linecap="round"/>' % ''.join(g))
    L = sum(x for x, k in m['stack'] if k != 'y') * U; pillow = m.get('pillow'); P = SL['pillow'].rstrip('Zz') + 'Z'
    out.append('<path d="%s" fill="%s" stroke="%s" stroke-width="3"/>' % (P, '#FBF7EA', 'MAIN' if pillow else 'LINE'))
    if pillow: out.append('<path d="M60 -58V-14M88 -84V-14M116 -88V-14M144 -48V-12M172 -36V-10M200 -34V-9M228 -38V-7M256 -44V-6M284 -36V-3" stroke="#CFC19B" stroke-width="5" stroke-linecap="round"/>')
    out.append('<path d="%s" fill="BODY"/>' % SL['body']); top = line(0); Z = {}
    # orthopaedic: the bed answers with more force where the body is heavier
    if pillow: Z['o'] = ''.join(arrow(x, 62, y) for x, y in ((90, 6), (160, 6), (230, 8), (292, 14)))
    else: Z['o'] = ''.join(arrow(x, min(at(top, x) + 14 + n, max(H, 96) - 8), at(top, x) + 12, 13) for x, n in ((90, 44), (350, 62), (440, 66), (600, 58), (700, 84), (775, 96), (850, 84), (1010, 58), (1190, 52), (1400, 44)))
    # anatomical: the line of contact follows the body
    Z['a'] = '<path d="M%s" stroke="HOT" stroke-width="%s" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' % (('C'.join(('126 -82', '132 -66 146 -52 162 -44S196 -33 214 -36S250 -53 272 -50S306 -36 322 -14')), 11) if pillow else ('L'.join(f(x) + ' ' + f(y) for x, y in top if 318 <= x <= 1440), 13))
    # spinal: one straight line through neck and back
    e = 620 if pillow else 800
    Z['s'] = '<path d="M%d -108L%d -100" stroke="#fff" stroke-width="4" stroke-dasharray="2 16" stroke-linecap="round"/>' % (225, e) + ''.join('<circle cx="%s" cy="%s" r="7.5" fill="#fff"/>' % (f(x), f(-108 + 8 * (x - 225) / (e - 225))) for x in range(240, e + 1, 28)) + '<path d="M205 -108H-6M%d -99H%d" stroke="HOT" stroke-width="5" stroke-dasharray="14 11"/>' % (e + 22, 900 if pillow else W + 8)
    # circulation: equal small steps of pressure along the whole contact, none of them tall
    if pillow: Z['c'] = ''.join('<circle cx="%s" cy="%s" r="8" fill="HOT"/>' % (f(x), f(y)) for x, y in ((128, -78), (146, -58), (170, -42), (196, -33), (222, -34), (246, -46), (270, -48), (292, -42), (310, -26))) + ''.join('<circle cx="%s" cy="%s" r="8" fill="HOT"/>' % (f(x), f(at(top, x) + 15)) for x in range(350, 800, 30))
    else: Z['c'] = ''.join('<circle cx="%s" cy="%s" r="8" fill="HOT"/>' % (f(x), f(at(top, x) + 15)) for x in range(318, 1440, 26))
    # climate: air rises through the channels and leaves beside the body
    if pillow: Z['k'] = ''.join('<path d="M%d -14V%d" stroke="#4FA7D8" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 15"/>' % (x, y) for x, y in ((60, -56), (88, -82), (116, -96), (172, -36), (228, -38), (284, -34))) + ''.join('<path d="M%d %dc-16 -20 16 -34 0 -56" stroke="#4FA7D8" stroke-width="7" fill="none" stroke-linecap="round"/>' % (x, y) for x, y in ((40, -84), (72, -122), (108, -150)))
    else: Z['k'] = ''.join('<path d="M%d %sV%s" stroke="#4FA7D8" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 15"/>' % (x, f(L - 10), f(at(top, x) + 10)) for x in range(80, 1440, 74)) + ''.join('<path d="M%d %dc-20 -24 20 -40 0 -66" stroke="#4FA7D8" stroke-width="8" fill="none" stroke-linecap="round"/>' % (x, y) for x, y in ((56, -120), (300, -166), (660, -190), (960, -176), (1130, -150), (1300, -126), (1420, -112)))
    if view == 'all': Z['k'] = Z['k'][re.search(r'<path d="M\d+ -\d+c', Z['k']).start():]   # one still for all: the air above, without the dots
    for k, v in Z.items():
        if view is None or view == k or (view == 'all' and k in 'osk'): out.append('<g class="b-%s">%s</g>' % (k, v))
    x0, w = (-40, 940) if pillow else (-14, W + 28); y0 = -250 if pillow else -276; y1 = min(H, 150) if pillow else max(H, 0) + 12
    return '<svg viewBox="%s %s %s %s" role="img" aria-label="%s" preserveAspectRatio="xMidYMax meet" fill="none">%s</svg>' % (x0, y0, w, f(y1 - y0), title, ''.join(out))
