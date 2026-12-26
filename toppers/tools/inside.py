"""Look Inside for the three toppers: writes their layers and texts into look-inside/ (layers.json, texts.json). The photo of each part is named by the finished build
(toppers/dist/<key>/manifest.json), so run it after build-toppers.mjs; then look-inside/render.py for new layers. Usage: python3 toppers/tools/inside.py"""
import json, pathlib
R = pathlib.Path(__file__).resolve().parents[2]; LI = R/'look-inside'; lay = json.loads((LI/'layers.json').read_text()); txt = json.loads((LI/'texts.json').read_text())
med = lambda k, n: next(v for f, v in json.loads((R/'toppers/dist'/k/'manifest.json').read_text())['media'].items() if f.rsplit('.', 1)[0] == n)
def cover(cm): return {'U': {'kind': 'cotton-zig', 'cm': 3, 'r': 6}, f'L{cm - 2.5}': {'kind': 'cotton-zig', 'cm': cm - 2.5, 'r': 6, 'cut': 'well'}, f'F{cm - 2.5}': {'kind': 'cotton-zig', 'cm': cm - 2.5, 'r': 6, 'cut': 'front'}}
def put(key, cert, cm, inner, sub, intro, parts):
    L = f'L{cm - 2.5}'; lay[cert] = {'pictures': {**cover(cm), **{n: {'kind': k, 'cm': c, 'inset': 1.5} for n, k, c in inner}}, 'stacks': {f'{cm} cm': ['U', *[n for n, _, _ in inner], L]}}
    cov = ['Cover', ['U', L], 'It comes off for washing', 'The quilted cover is **included in the height**: **1 cm above** the latex and **1 cm below** it. It unzips for washing at **up to 40 °C**; follow the care label. Choose from four fabrics.', med(key, 'zip'), 'The zip of the quilted cover, partly open']
    zon = ['Seven Zones', ['K'], 'Seven areas from head to foot', 'The pattern of openings changes along the body, so each area is held a little differently.', med(key, 'zones-row'), 'A person lying on their side above the seven support zones']
    air = ['Channels', ['K'], 'Air moves through the latex', '**Open cells** and **ventilation channels** let air move through the latex, not only across its top.', 'ambient-a61b131f0bac8bc3a376.webp', 'Cut latex block with its open ventilation channels']
    txt[cert] = {'sub': sub, 'intro': intro, 'parts': [cov, *parts, zon, air]}
put('bio-support', 'bio-support-topper', 10, [('K', 'latex-zone', 8)], 'One latex layer and one cover. Take the topper apart, and put it together again.',
    ['One layer, one cover', 'Open the zip and the whole topper is in view: **seven-zone natural latex** inside a quilted cover. The drawing shows the 10 cm topper: **8 cm of latex** and 2 cm of cover.'],
    [['Latex', ['K'], 'One layer of natural latex', '**100% natural Dunlop latex** in one of four firmness levels, chosen by your **body weight**. Nothing is glued to it.', med('bio-support', 'core'), 'The bare seven-zone latex core of the topper']])
put('bio-support-dual', 'bio-support-dual-topper', 12, [('K', 'latex-zone', 5), ('B', 'latex-zone', 5)], 'Support below, comfort above, one cover. Take the topper apart, and put it together again.',
    ['Support and comfort', 'Two layers of natural Dunlop latex: the lower one gives **support**, the upper one gives **comfort**. They are **not glued**, so you decide which one lies on top. The drawing shows the 12 cm topper.'],
    [['Comfort Layer', ['K'], 'The upper layer: you feel it first', 'The **softer** of the two. It adapts to your shoulder and hip and returns as you turn.', med('bio-support-dual', 'layers'), 'The comfort layer lifting away from the support layer'],
     ['Support Layer', ['B'], 'The lower layer: it carries you', 'One step **firmer** and **equal in height**. It holds your weight. For a steadier surface, change the two layers over.', med('bio-support-dual', 'corner'), 'The cut corner of one latex layer lying on another']])
put('partners-topper', 'partners-topper', 12, [('S', 'latex', 2), ('K', 'latex-zone-split', 8)], 'Two sides, one shared layer and one cover. Take the topper apart, and put it together again.',
    ['Two sides, one cover', 'Open the zip and all the parts are in view: a **shared layer** across the whole width and **two sides** beneath it, **not glued**. The drawing shows the 12 cm topper.'],
    [['Shared Layer', ['S'], 'One surface for both of you', '**2 cm** of natural latex lies across both sides and softens the feel of the line between them.', med('partners-topper', 'rolled'), 'The shared latex layer rolled back over the two sides'],
     ['Two Sides', ['K'], 'Medium and Firm', '**Medium** is for a body weight of 49–83 kg, **Firm** for 84–114 kg. Either side can lie on the left or on the right.', med('partners-topper', 'halves'), 'The two latex sides under the shared layer']])
for f, d in (('layers.json', lay), ('texts.json', txt)): (LI/f).write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n')
