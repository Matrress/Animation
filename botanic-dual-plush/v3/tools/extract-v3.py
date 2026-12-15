#!/usr/bin/env python3
"""Builds book.json for one Botanic model from its V3 book (the owner's approved design, 1560 x 960 pages) and the raw dump of it
(tools/dump-v3.py). The structured working files named in the V3 notes (START_HERE_BG.md, Routes.csv, Media.csv) were not in the package,
so, as the notes say, the book itself is the source: its last eight pages for the rules, every other page for the content.

  * topics and questions: the two Topic Index pages (78 entries for Dual Plush, 52 for Original) with the page of each Quick Answer;
  * each question: its Quick Answer page (title, answer, figure, the row of buttons) and the Deep Dive pages that follow it ("1 / 2" ...);
  * figures: the picture area of a page rendered from the book WITHOUT its words; the words stay real text, as live labels on the
    figure (so every word is page text, as in the book). A figure that is one photograph and nothing else uses the photograph itself;
  * Gallery, A Closer Look, Is It for Me?, Overview and the step pages: their texts, figures and links.
Nothing here invents content: every string comes from the book.
usage: extract-v3.py <book.pdf> <model-dir>      (model-dir holds dump.json; book.json and media/ are written there)"""
import hashlib, io, json, os, re, sys
import pymupdf
from PIL import Image

PDF, DIR = sys.argv[1], sys.argv[2]
D = json.load(open(os.path.join(DIR, 'dump.json')))
MEDIA = os.path.join(DIR, 'media'); os.makedirs(MEDIA, exist_ok=True)
for f in os.listdir(MEDIA): os.unlink(os.path.join(MEDIA, f))
RAW = os.path.join(DIR, 'raw-media')
P = {p['page']: p for p in D['pages']}
doc = pymupdf.open(PDF)
SCALE = 2.0


def clean(s): return re.sub(r'\s+', ' ', s.replace('**', '')).strip()


def join(lines):
    """lines of one paragraph -> one string with **bold** kept"""
    s = ' '.join(l['text'] for l in lines)
    s = re.sub(r'\*\*\s*\*\*', ' ', s)            # "**a** **b**" -> "**a b**"
    s = re.sub(r'\s+', ' ', s).strip()
    s = re.sub(r'\*\*(\s*)([,.;:!?])', r'\1**\2'.replace(r'\1**', '**'), s) if False else s
    return s


def lines_in(pn, x0, y0, x1, y1, minsize=0, maxsize=99):
    return [l for l in P[pn]['lines'] if x0 <= l['x'] < x1 and y0 <= l['y'] < y1 and minsize <= l['size'] <= maxsize]


def links_in(pn, x0, y0, x1, y1):
    return [k for k in P[pn]['links'] if x0 <= k['x'] + k['w'] / 2 < x1 and y0 <= k['y'] + k['h'] / 2 < y1]


def text_at(pn, k):
    """the words inside a link's rectangle"""
    t = [l for l in P[pn]['lines'] if k['x'] - 4 <= l['x'] <= k['x'] + k['w'] and k['y'] - 6 <= l['y'] <= k['y'] + k['h']]
    t.sort(key=lambda l: (l['y'], l['x']))
    return clean(' '.join(l['text'] for l in t)).replace(' >', '').replace('>', '').strip()


def buttons(pn, x0, y0, x1, y1):
    out = []
    for k in sorted(links_in(pn, x0, y0, x1, y1), key=lambda k: (k['y'], k['x'])):
        out.append({'text': text_at(pn, k), 'to': k['to'], 'uri': k['uri']})
    return out


# ---------------------------------------------------------------- pictures
_cache = {}


def save_webp(img, key, q=82):
    buf = io.BytesIO(); img.save(buf, 'WEBP', quality=q, method=6)
    b = buf.getvalue(); h = hashlib.sha256(b).hexdigest()[:16]
    name = key + '-' + h + '.webp'
    p = os.path.join(MEDIA, name)
    if not os.path.exists(p): open(p, 'wb').write(b)
    return name


def photo(raw, maxw=1600):
    """an embedded photograph, as a webp of at most maxw pixels wide"""
    k = (raw, maxw)
    if k in _cache: return _cache[k]
    a = os.path.join(RAW, raw.rsplit('.', 1)[0] + '.a.png')
    im = Image.open(a if os.path.exists(a) else os.path.join(RAW, raw))
    # a cut-out keeps its transparency (the book shows it on the white scene); everything else is plain RGB
    im = im.convert('RGBA') if (im.mode in ('RGBA', 'LA') or 'transparency' in im.info) else im.convert('RGB')
    if im.width > maxw: im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    r = {'src': save_webp(im, 'p'), 'pw': im.width, 'ph': im.height, 'raw': raw}
    _cache[k] = r; return r


def figure(pn, x0, y0, x1, y1, words=True):
    """the picture area of a page: its photographs, drawings and words inside the rectangle.
    -> {src, w, h (frame units), img:{x,y,w,h}, labels:[...], links:[...], photos:[raw names]}"""
    pg = P[pn]
    ims = [i for i in pg['images'] if i['x'] >= x0 - 2 and i['y'] >= y0 - 2 and i['x'] + i['bw'] <= x1 + 2 and i['y'] + i['bh'] <= y1 + 2]
    page = doc[pn - 1]
    drs = [d['rect'] for d in page.get_drawings() if d['rect'].x0 >= x0 - 1 and d['rect'].y0 >= y0 - 1 and d['rect'].x1 <= x1 + 1 and d['rect'].y1 <= y1 + 1 and d['rect'].width * d['rect'].height > 4]
    lab = lines_in(pn, x0, y0, x1, y1) if words else []
    boxes = [(i['x'], i['y'], i['x'] + i['bw'], i['y'] + i['bh']) for i in ims] + [(r.x0, r.y0, r.x1, r.y1) for r in drs] + [(l['x'], l['y'], l['x1'], l['y1']) for l in lab]
    if not boxes: return None
    bx0 = max(x0, min(b[0] for b in boxes)); by0 = max(y0, min(b[1] for b in boxes)); bx1 = min(x1, max(b[2] for b in boxes)); by1 = min(y1, max(b[3] for b in boxes))
    if len(ims) == 1 and not lab and not [r for r in drs if not (r.x0 >= ims[0]['x'] - 2 and r.x1 <= ims[0]['x'] + ims[0]['bw'] + 2 and r.y0 >= ims[0]['y'] - 2 and r.y1 <= ims[0]['y'] + ims[0]['bh'] + 2)]:
        i = ims[0]; ph = photo(i['name'])
        return {'src': ph['src'], 'x': i['x'], 'y': i['y'], 'w': i['bw'], 'h': i['bh'], 'img': {'x': 0, 'y': 0, 'w': i['bw'], 'h': i['bh']},
                'labels': [], 'links': [], 'photos': [i['name']], 'kind': 'photo'}
    # rendered: the area without its words
    tmp = pymupdf.open(); tmp.insert_pdf(doc, from_page=pn - 1, to_page=pn - 1); tp = tmp[0]
    for l in lab: tp.add_redact_annot(pymupdf.Rect(l['x'] - 1, l['y'] - 1, l['x1'] + 1, l['y1'] + 1))
    if lab: tp.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE, text=pymupdf.PDF_REDACT_TEXT_REMOVE)
    clip = pymupdf.Rect(bx0, by0, bx1, by1)
    pix = tp.get_pixmap(clip=clip, matrix=pymupdf.Matrix(SCALE, SCALE), alpha=False)
    im = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')
    src = save_webp(im, 'f')
    w, h = round(bx1 - bx0), round(by1 - by0)
    labels = [{'x': round(l['x'] - bx0), 'y': round(l['y'] - by0), 'size': l['size'], 'bold': '**' in l['text'] and l['text'].strip().startswith('**') and l['text'].strip().endswith('**'),
               'text': l['text'], 'light': l['color'] > 0xC0C0C0} for l in lab]
    lk = [{'x': round(k['x'] - bx0), 'y': round(k['y'] - by0), 'w': k['w'], 'h': k['h'], 'to': k['to'], 'uri': k['uri']} for k in links_in(pn, bx0, by0, bx1, by1)]
    return {'src': src, 'x': round(bx0), 'y': round(by0), 'w': w, 'h': h, 'img': {'x': 0, 'y': 0, 'w': w, 'h': h}, 'labels': labels, 'links': lk,
            'photos': [i['name'] for i in ims], 'kind': 'render'}


# ---------------------------------------------------------------- the index: topics and questions
toc = D['toc']
special = {t['title']: t['page'] for t in toc}
index_pages = [special['Topic Index 1'], special['Topic Index 2']]
topics = []
for ip in index_pages:
    heads = sorted([l for l in P[ip]['lines'] if l['size'] >= 21 and l['y'] > 150], key=lambda l: (l['y'], l['x']))
    for hd in heads:
        col_x = hd['x']
        below = [h for h in heads if abs(h['x'] - col_x) < 30 and h['y'] > hd['y']]
        y_end = min([h['y'] for h in below] + [960])
        items = []
        for k in sorted(links_in(ip, col_x - 30, hd['y'] + 20, col_x + 360, y_end), key=lambda k: k['y']):
            items.append({'label': text_at(ip, k), 'page': k['to']})
        topics.append({'title': clean(hd['text']), 'items': items, 'col': col_x, 'row': hd['y'], 'index': ip})
# the order of the index: page 1 then page 2, each by rows then columns
topics.sort(key=lambda t: (t['index'], t['row'], t['col']))
print(len(topics), 'topics,', sum(len(t['items']) for t in topics), 'entries')

# the band of topics shown on every reading page (two rows) and its order
band = [clean(l['text']) for l in sorted([l for l in P[topics[0]['items'][0]['page']]['lines'] if 95 < l['y'] < 175 and l['size'] < 19], key=lambda l: (l['y'], l['x']))]


def figure_area(pn):
    return figure(pn, 380, 330, 1130, 590)


def question(item):
    qp = item['page']
    title = clean(' '.join(l['text'] for l in lines_in(qp, 380, 270, 1130, 335, 28)))
    lead = join(lines_in(qp, 395, 645, 1130, 860, 22.5))
    row = buttons(qp, 380, 588, 1130, 650)
    bottom = buttons(qp, 380, 840, 1130, 930)
    fig = figure_area(qp)
    dd = []
    first = next((b['to'] for b in bottom if b['text'].startswith('Read the Full Answer')), None)
    pn = first
    while pn:
        pl = P[pn]['lines']
        part = next((l for l in pl if re.match(r'^\d+ / \d+$', l['plain']) and 380 < l['x'] < 1130), None)
        if not part: break
        n, m = map(int, part['plain'].split(' / '))
        head = [l for l in pl if abs(l['y'] - part['y']) < 8 and 380 < l['x'] < 1000 and l is not part]
        body = [l for l in pl if part['y'] + 20 < l['y'] < 860 and 395 < l['x'] < 1130 and l['size'] >= 20]
        bt = buttons(pn, 380, 840, 1130, 930)
        f2 = figure_area(pn)
        dd.append({'page': pn, 'n': n, 'm': m, 'h': clean(' '.join(l['text'] for l in head)), 'b': join(body), 'row': buttons(pn, 380, 588, 1130, 650), 'bottom': bt,
                   'fig': f2 if (f2 and fig and f2['src'] != fig['src']) else None})
        if n >= m: break
        pn = pn + 1
    return {'label': item['label'], 'page': qp, 'title': title, 'lead': lead, 'fig': fig, 'row': row, 'bottom': bottom, 'dd': dd}


book_topics = []
for t in topics:
    qs = [question(it) for it in t['items']]
    book_topics.append({'title': t['title'], 'band': t['title'] in band, 'questions': qs})
    print('  %-16s %2d questions, %d deep-dive parts' % (t['title'], len(qs), sum(len(q['dd']) for q in qs)))

# ---------------------------------------------------------------- the header and the Overview (pages 1-3)
p1 = P[1]
name = [l for l in p1['lines'] if l['y'] < 30 and l['x'] < 380][0]
sub = [l for l in p1['lines'] if 40 < l['y'] < 60 and l['x'] < 380][0]
spans = []
for b in doc[0].get_text('dict')['blocks']:
    for ln in b.get('lines', []):
        for s in ln['spans']:
            if s['bbox'][1] < 30 and s['bbox'][0] < 380 and s['text'].strip(): spans.append({'t': s['text'], 'color': '#%06X' % s['color']})


def overview(pn):
    pg = P[pn]
    tabs_y = 640
    return {
        'kicker': clean(' '.join(l['text'] for l in lines_in(pn, 40, 120, 600, 150))),
        'title': [{'t': clean(l['text']), 'size': l['size'], 'fonts': l['fonts']} for l in lines_in(pn, 40, 160, 600, 260, 30)],
        'text': join(lines_in(pn, 40, 280, 600, 400, 20)),
        'actions': buttons(pn, 40, 400, 600, 520),
        'video': next(({'x': i['x'], 'y': i['y'], 'w': i['bw'], 'h': i['bh'], 'poster': photo(i['name']), 'raw': i['name']} for i in pg['images'] if i['bw'] > 400 and i['y'] < 200), None),
        'vlabels': [clean(l['text']) for l in lines_in(pn, 480, 475, 1140, 500)],
        'band': [dict(b, sub=clean(' '.join(l['text'] for l in lines_in(pn, 120, 560, 330, 590)))) if i == 0 else b for i, b in enumerate(buttons(pn, 20, 515, 1145, 605))],
        'bandPhoto': next((photo(i['name'], 400) for i in pg['images'] if 500 < i['y'] < 600 and i['x'] < 130), None),
        'tabs': buttons(pn, 40, 610, 1110, 670),
        'q': {'title': clean(' '.join(l['text'] for l in lines_in(pn, 450, 680, 1130, 730, 26))),
              'body': join(lines_in(pn, 450, 735, 1130, 870, 20)),
              'more': buttons(pn, 450, 870, 1130, 930), 'img': figure(pn, 40, 680, 450, 880), 'imgLink': buttons(pn, 30, 680, 450, 930)},
    }


ov = [overview(1), overview(2), overview(3)]
sel = {
    'head': [clean(l['text']) for l in lines_in(1, 1170, 110, 1540, 190)],
    'photo': next((photo(i['name'], 800) for i in p1['images'] if i['x'] > 1150 and i['y'] < 260), None),
    'gal': clean(' '.join(l['text'] for l in lines_in(1, 1170, 345, 1540, 380))),
    'steps': [], 'price': [clean(l['text']) for l in lines_in(1, 1170, 725, 1540, 790)],
    'buttons': [clean(l['text']) for l in lines_in(1, 1170, 800, 1540, 930)],
}
for k in sorted(links_in(1, 1160, 385, 1540, 720), key=lambda k: k['y']):
    ls = lines_in(1, 1170, k['y'], 1540, k['y'] + k['h'])
    big = [l for l in ls if l['x'] > 1220 and l['size'] >= 19]; small = [l for l in ls if l['x'] > 1220 and l['size'] < 19]
    sel['steps'].append({'title': clean(big[0]['text']) if big else '', 'hint': clean(small[0]['text']) if small else '', 'to': k['to']})

# ---------------------------------------------------------------- Gallery
gp = special['Gallery']
grid = []
for k in sorted(links_in(gp, 20, 200, 1140, 930), key=lambda k: (k['y'], k['x'])):
    cap = clean(' '.join(l['text'] for l in lines_in(gp, k['x'], k['y'] + k['h'] - 40, k['x'] + k['w'], k['y'] + k['h'] + 10)))
    vp = k['to']
    vim = max([i for i in P[vp]['images'] if i['x'] < 1150], key=lambda i: i['bw'] * i['bh'])
    vt = clean(' '.join(l['text'] for l in lines_in(vp, 40, 110, 680, 160, 20)))
    back = next((b for b in buttons(vp, 600, 110, 1140, 170) if b['text'].startswith('Back')), None)
    grid.append({'caption': cap, 'title': vt or cap, 'page': vp, 'img': photo(vim['name']), 'thumb': photo(vim['name'], 640), 'about': back['to'] if back else None})

# ---------------------------------------------------------------- A Closer Look
closer = []
for t in toc:
    if not t['title'].startswith('A Closer Look / '): continue
    pn = t['page']; pg = P[pn]
    items, nums = [], sorted([l for l in pg['lines'] if l['x'] > 960 and l['x'] < 1010 and re.match(r'^0\d$', l['plain']) and l['y'] < 780], key=lambda l: l['y'])
    for i, nl in enumerate(nums):
        y_end = nums[i + 1]['y'] if i + 1 < len(nums) else 790
        hd = lines_in(pn, 1020, nl['y'] - 6, 1540, nl['y'] + 14, 22)
        bd = [l for l in lines_in(pn, 1020, nl['y'] + 20, 1540, y_end) if l['size'] < 22]
        items.append({'num': nl['plain'], 'h': clean(' '.join(l['text'] for l in hd)), 'b': join(bd)})
    fig = figure(pn, 40, 240, 950, 790)
    closer.append({'page': pn, 'name': t['title'].split(' / ', 1)[1],
                   'kicker': clean(' '.join(l['text'] for l in lines_in(pn, 40, 105, 700, 135))),
                   'title': clean(' '.join(l['text'] for l in lines_in(pn, 40, 140, 1150, 200, 30))),
                   'fig': fig, 'items': items,
                   'cta': next((b for b in buttons(pn, 960, 780, 1540, 860)), None),
                   'back': next((b for b in buttons(pn, 1150, 110, 1540, 190)), None)})

# ---------------------------------------------------------------- Is It for Me?
ip = special['Is It for Me?']
pg = P[ip]
heads = [l for l in pg['lines'] if 23 <= l['size'] <= 26 and l['x'] < 1150]
fit = {'page': ip, 'kicker': clean(' '.join(l['text'] for l in lines_in(ip, 40, 130, 700, 160))),
       'title': clean(' '.join(l['text'] for l in lines_in(ip, 40, 165, 1150, 230, 30))),
       'img': figure(ip, 40, 240, 590, 620), 'items': [], 'buttons': buttons(ip, 40, 820, 1150, 900)}
for i, h in enumerate(heads):
    nxt = heads[i + 1]['y'] if i + 1 < len(heads) else 820
    x0 = h['x'] - 30; body = [l for l in pg['lines'] if l['x'] >= x0 and l['x'] < 1150 and h['y'] + 20 < l['y'] < nxt and l['size'] < 23 and l['y'] < 800]
    fit['items'].append({'h': clean(h['text']), 'b': join(body)})

# ---------------------------------------------------------------- the film pages and the rest: kept as raw text for the build
film = {'youtube': next((k['uri'] for p in D['pages'] for k in p['links'] if k['uri'] and 'youtube' in k['uri']), None),
        'pages': [p['page'] for p in D['pages'] if any(l['plain'] == 'Close Film' for l in p['lines'])]}
pages_raw = {}
for key in ['Choose Size', 'Choose Depth', 'Choose Mix', 'Choose Firmness', 'Choose Covers', 'Choose Cover', 'Review', 'Classic View', 'Completed Choices', 'Research', 'Landscape Tablet', 'Model Film']:
    if key in special:
        pn = special[key]
        pages_raw[key] = {'page': pn, 'lines': [{'x': l['x'], 'y': l['y'], 'size': l['size'], 'text': l['text']} for l in P[pn]['lines']],
                          'links': P[pn]['links'], 'images': [{'raw': i['name'], 'x': i['x'], 'y': i['y'], 'w': i['bw'], 'h': i['bh']} for i in P[pn]['images']]}
step_figs = {}
for key in ['Choose Depth', 'Choose Mix', 'Choose Firmness']:
    if key in special: step_figs[key] = figure(special[key], 40, 230, 1140, 650)
research = special.get('Research')

book = {'pdf': D['pdf'], 'name': {'text': clean(name['text']), 'spans': spans}, 'sub': clean(sub['text']), 'band': band, 'special': special,
        'topics': book_topics, 'overview': ov, 'selection': sel, 'gallery': grid, 'closer': closer, 'fit': fit, 'film': film, 'pages': pages_raw,
        'stepFigs': step_figs, 'research': {'page': research, 'lines': [l['text'] for l in P[research]['lines']], 'links': P[research]['links']} if research else None}
json.dump(book, open(os.path.join(DIR, 'book.json'), 'w'), ensure_ascii=False, indent=1)
print('media:', len(os.listdir(MEDIA)), 'files,', round(sum(os.path.getsize(os.path.join(MEDIA, f)) for f in os.listdir(MEDIA)) / 1024), 'KB')
