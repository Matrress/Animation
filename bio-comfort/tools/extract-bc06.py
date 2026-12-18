#!/usr/bin/env python3
"""Extract the BC06 book of one Bio model into structured content plus media.

The BC06 PDF (1440 x 1120 pages) is the owner's approved design. The structured
working files named in START_HERE (Content.csv, Links.csv, Visuals.json ...) were
not in the package, so this tool rebuilds the same information from the book:

  * the outline gives topics, questions and every special page;
  * the link annotations give every interaction (Links.csv);
  * the text runs give titles, answers and section texts, with **bold** kept
    where the book sets a word in Chillax Semibold;
  * each figure (photo, diagram or card set between the answer and the link row)
    is rendered from the book WITHOUT its text, and the text is kept as live
    labels positioned on the figure, so every word stays real page text.

Nothing here invents content: every string comes from the book. The output is
checked by tools/check-content.mjs (64 / 66 questions, 12 topics, 16 views ...).

usage: extract-bc06.py <book.pdf> <out-dir> <model-key>
"""
import hashlib, json, os, re, sys
import pdfplumber, pypdf, pypdfium2 as pdfium

PDF, OUT, MODEL = sys.argv[1], sys.argv[2], sys.argv[3]
MEDIA = os.path.join(OUT, 'media')
os.makedirs(MEDIA, exist_ok=True)
SCALE = 2.0                         # figures are rendered at twice the 1440 frame

reader = pypdf.PdfReader(PDF)
plumb = pdfplumber.open(PDF)
pdoc = pdfium.PdfDocument(PDF)
PAGE_OF = {p.indirect_reference.idnum: i + 1 for i, p in enumerate(reader.pages)}
H = 1120.0


# ---------------------------------------------------------------- outline
def outline():
    rows = []
    def walk(items, depth, parents):
        last = None
        for it in items:
            if isinstance(it, list):
                walk(it, depth + 1, parents + [last])
            else:
                last = it.title
                rows.append({'title': it.title, 'page': reader.get_destination_page_number(it) + 1,
                             'depth': depth, 'parents': [p for p in parents if p]})
    walk(reader.outline, 0, [])
    return rows


# ---------------------------------------------------------------- links
def links(pn):
    pg = reader.pages[pn - 1]
    out = []
    for a in pg.get('/Annots', []) or []:
        a = a.get_object()
        if a.get('/Subtype') != '/Link':
            continue
        x0, y0, x1, y1 = [float(v) for v in a['/Rect']]
        d = a.get('/Dest')
        act = a.get('/A')
        tgt = None
        if d is None and act is not None:
            act = act.get_object()
            if '/URI' in act:
                tgt = str(act['/URI'])
            d = act.get('/D')
        if d is not None and tgt is None:
            if isinstance(d, (str, pypdf.generic.TextStringObject, pypdf.generic.NameObject)):
                tgt = reader.get_destination_page_number(reader.named_destinations[str(d)]) + 1
            else:
                tgt = PAGE_OF.get(d[0].idnum)
        out.append({'x': round(x0), 'y': round(H - y1), 'w': round(x1 - x0), 'h': round(y1 - y0), 'to': tgt})
    return out


# ---------------------------------------------------------------- text
def words(pn):
    p = plumb.pages[pn - 1]
    ws = p.extract_words(extra_attrs=['fontname', 'size'], use_text_flow=True, keep_blank_chars=False)
    for w in ws:
        w['bold'] = 'Semibold' in w['fontname'] or 'Bold' in w['fontname']
        w['size'] = round(w['size'], 1)
    return ws


def lines_of(ws):
    """Group words into visual lines (same baseline, close together)."""
    ws = sorted(ws, key=lambda w: (round(w['top']), w['x0']))
    lines = []
    for w in ws:
        for ln in lines:
            if abs(ln['top'] - w['top']) < 3 and w['x0'] - ln['x1'] < 22 and w['x0'] >= ln['x0'] - 2 and abs(ln['size'] - w['size']) < 1.5:
                ln['w'].append(w); ln['x1'] = w['x1']; break
        else:
            lines.append({'top': w['top'], 'bottom': w['bottom'], 'x0': w['x0'], 'x1': w['x1'], 'size': w['size'], 'w': [w]})
    for ln in lines:
        ln['bottom'] = max(w['bottom'] for w in ln['w'])
        t = ''
        gaps = sorted(w['x0'] - ln['w'][i - 1]['x1'] for i, w in enumerate(ln['w']) if i)
        letters = all(len(w['text']) == 1 for w in ln['w']) and len(gaps) > 2
        med = gaps[len(gaps) // 2] if gaps else 0
        for i, w in enumerate(ln['w']):
            if i:
                gap = w['x0'] - ln['w'][i - 1]['x1']
                t += '  ' if (letters and gap > 1.6 * med + 1) else ' '
            t += w['text']
        ln['text'] = t   # two spaces mark a word gap inside letter-spaced capitals
        ln['bold'] = all(w['bold'] for w in ln['w'])
    for ln in lines:
        if not re.fullmatch(r'(\S {1,2})+\S', ln['text']):
            ln['text'] = re.sub(r'  +', ' ', ln['text'])
    return sorted(lines, key=lambda l: (round(l['top']), l['x0']))


def marked(wordlist):
    """Words to text with **bold** runs (Chillax 600 emphasis)."""
    out, run = [], []
    def flush():
        if run:
            out.append('**' + ' '.join(run) + '**'); run.clear()
    for w in wordlist:
        if w['bold']:
            run.append(w['text'])
        else:
            flush(); out.append(w['text'])
    flush()
    s = ' '.join(out)
    s = re.sub(r'\*\*([^*]*?)([,.;:!?)]+)\*\*', r'**\1**\2', s)  # keep trailing punctuation outside the emphasis
    return s


def paragraphs(lines, gap=14):
    paras, cur, last = [], [], None
    for ln in lines:
        if last is not None and (ln['top'] - last['bottom'] > gap or abs(ln['size'] - last['size']) > 1.2):
            paras.append(cur); cur = []
        cur.append(ln); last = ln
    if cur:
        paras.append(cur)
    return [{'size': p[0]['size'], 'top': p[0]['top'], 'bottom': p[-1]['bottom'],
             'text': marked([w for ln in p for w in ln['w']]), 'plain': ' '.join(ln['text'] for ln in p),
             'allBold': all(ln['bold'] for ln in p)} for p in paras]


# ---------------------------------------------------------------- figures
_media = {}


def render_region(pn, box, scale=SCALE, keep_text=False):
    """Render box (x, y, w, h in frame px) of page pn without its text and without the page background.
    The figure is trimmed to its drawn content; returns (media name, trimmed box in frame px)."""
    page = pdoc[pn - 1]
    for o in list(page.get_objects(max_depth=1)):
        l, b, r, t = o.get_bounds()
        if o.type == pdfium.raw.FPDF_PAGEOBJ_IMAGE:
            # an image is judged by what its clipping path lets show: a large photo cropped to a frame is content
            cx, cy, cw, ch = clip_box(o)
            full = cw * ch > 0.6 * 1440 * H
        else:
            full = (r - l) * (t - b) > 0.6 * 1440 * H
        if (o.type == pdfium.raw.FPDF_PAGEOBJ_TEXT and not keep_text) or full:
            page.remove_obj(o)
    x, y, w, h = box
    img = page.render(scale=scale, crop=(x, H - (y + h), 1440 - (x + w), y), fill_color=(255, 255, 255, 0)).to_pil().convert('RGBA')
    pdoc_reload(pn)
    bb = img.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox() or (0, 0, img.width, img.height)
    img = img.crop(bb)
    tbox = (x + bb[0] / scale, y + bb[1] / scale, (bb[2] - bb[0]) / scale, (bb[3] - bb[1]) / scale)
    tmp = os.path.join(MEDIA, '_tmp.webp')
    img.save(tmp, 'WEBP', quality=84, method=6)
    data = open(tmp, 'rb').read()
    digest = hashlib.sha256(data).hexdigest()[:16]
    name = f'{MODEL}-{digest}.webp'
    os.replace(tmp, os.path.join(MEDIA, name))
    _media[name] = {'w': img.width, 'h': img.height}
    return name, tbox


def pdoc_reload(pn):
    """Removing objects changes the loaded page; drop it so the next render starts clean."""
    global pdoc
    pdoc = pdfium.PdfDocument(PDF)


def figure(pn, box, pagewords, pagelinks):
    """A figure = drawn media (rendered, text-free) + its words as live labels + its link hotspots.
    Coordinates are frame px relative to the figure box (the full 730 px column width is kept)."""
    x, y, w, h = box
    src, (tx, ty, tw, th) = render_region(pn, box)
    labels = []
    inside = [wd for wd in pagewords if wd['x0'] >= x - 2 and wd['x1'] <= x + w + 2 and wd['top'] >= y - 2 and wd['bottom'] <= y + h + 2]
    for ln in lines_of(inside):
        labels.append({'x': round(ln['x0'] - x, 1), 'y': round(ln['top'] - y, 1), 'w': round(ln['x1'] - ln['x0'], 1),
                       'size': ln['size'], 'bold': ln['bold'], 'text': marked(ln['w'])})
    hot = [{'x': l['x'] - x, 'y': l['y'] - y, 'w': l['w'], 'h': l['h'], 'to': l['to']} for l in pagelinks
           if l['x'] >= x - 4 and l['y'] >= y - 4 and l['x'] + l['w'] <= x + w + 4 and l['y'] + l['h'] <= y + h + 4]
    return {'src': src, 'w': w, 'h': h, 'img': {'x': round(tx - x, 1), 'y': round(ty - y, 1), 'w': round(tw, 1), 'h': round(th, 1)},
            'labels': labels, 'links': hot}


# ---------------------------------------------------------------- page readers
def link_text(ws, l):
    return ' '.join(w['text'] for w in ws if l['x'] - 3 <= w['x0'] and w['x1'] <= l['x'] + l['w'] + 3 and l['y'] - 3 <= w['top'] <= l['y'] + l['h'])



CENTRE = (318, 1080)


def centre_words(ws, top=215, bottom=1005):
    return [w for w in ws if CENTRE[0] <= w['x0'] and w['x1'] <= CENTRE[1] and top <= w['top'] <= bottom]


def link_row(ws, lk):
    """The row under a figure: '<question>' · 'Take A Closer Look' · 'View Gallery'."""
    cand = [w for w in ws if w['text'] == 'Gallery' and CENTRE[0] < w['x0'] < CENTRE[1] and 300 < w['top'] < 1000]
    if not cand:
        return None
    top = min(c['top'] for c in cand)
    row = [l for l in lk if abs((l['y'] + l['h'] / 2) - (top + 9)) < 26 and CENTRE[0] - 10 <= l['x'] < CENTRE[1]]
    edge = min([l['y'] for l in row] + [top - 6])
    return {'top': top, 'edge': edge, 'links': row}


def read_question_page(pn, kind):
    ws, lk = words(pn), links(pn)
    cw = centre_words(ws)
    ls = lines_of(cw)
    title_ln = max((l for l in ls if l['top'] < 400), key=lambda l: l['size'])
    title = ' '.join(l['text'] for l in ls if abs(l['size'] - title_ln['size']) < .6 and abs(l['top'] - title_ln['top']) < 60)
    row = link_row(cw, lk)
    rec = {'page': pn, 'title': title, 'links': lk}
    left = [w for w in ws if w['x1'] < 300 and 340 < w['top'] < 1000]
    rec['left'] = [{'text': link_text(left, l), 'y': l['y'], 'to': l['to']} for l in lk if l['x'] < 300 and 340 < l['y'] < 1000]
    rec['left'] = [l for l in rec['left'] if l['text']]
    after_title = [l for l in ls if l['top'] > title_ln['bottom'] + 2]
    if kind == 'qa':
        lead_lines = []
        for l in after_title:
            if row and l['top'] >= row['top'] - 4:
                break
            if l['size'] >= 21 and (not lead_lines or l['top'] - lead_lines[-1]['bottom'] < 14):
                lead_lines.append(l)
            elif lead_lines:
                break
        rec['lead'] = paragraphs(lead_lines)[0]['text'] if lead_lines else ''
        fig_top = (lead_lines[-1]['bottom'] if lead_lines else title_ln['bottom']) + 18
        rec['figure'] = figure(pn, (CENTRE[0] + 16, round(fig_top), 730, round(row['edge'] - 8 - fig_top)), cw, lk) if row else None
        below = [l for l in ls if row and row['top'] + 30 < l['top'] < 1000]
        rec['parts'] = [l['text'] for l in below]
    else:
        fig_top = title_ln['bottom'] + 18
        rec['figure'] = figure(pn, (CENTRE[0] + 16, round(fig_top), 730, round(row['edge'] - 8 - fig_top)), cw, lk) if row else None
        body = [l for l in ls if row and l['top'] > row['top'] + 26 and l['top'] < 1000]
        secs = []
        for p in paragraphs(body, gap=12):
            if p['allBold'] and p['size'] >= 21:
                secs.append({'heading': p['plain'], 'body': []})
            elif secs:
                secs[-1]['body'].append(p['text'])
            else:
                secs.append({'heading': '', 'body': [p['text']]})
        rec['sections'] = [{'heading': s['heading'], 'body': ' '.join(s['body'])} for s in secs]
    if row:
        rec['row'] = [{'text': ' '.join(w['text'] for w in cw if l['x'] - 2 <= w['x0'] and w['x1'] <= l['x'] + l['w'] + 2 and l['y'] - 2 <= w['top'] <= l['y'] + l['h']), 'to': l['to']} for l in row['links']]
    return rec


def text_dump(pn):
    """Plain readable lines of a page outside header, band and selection column (for special pages)."""
    ws = [w for w in words(pn) if w['top'] > 200 and w['x0'] < 1090]
    return [{'x': round(l['x0']), 'y': round(l['top']), 'size': l['size'], 'bold': l['bold'], 'text': marked(l['w'])} for l in lines_of(ws)]



# ---------------------------------------------------------------- gallery and studies
def image_clips(pn):
    """Visible boxes (frame px) of the photos on a page: each image's own box cut by its clipping path."""
    import ctypes
    R = pdfium.raw
    page = pdoc[pn - 1]
    out = []
    for o in page.get_objects(max_depth=5):
        if o.type != R.FPDF_PAGEOBJ_IMAGE:
            continue
        x, y, w, h = clip_box(o)
        if w > 4 and h > 4:
            out.append({'x': x, 'y': y, 'w': w, 'h': h})
    return out


def clip_box(o):
    """(x, y, w, h) in frame px of a page object's own box cut by its clipping path."""
    import ctypes
    R = pdfium.raw
    l, b, r, t = o.get_bounds()
    box = [l, H - t, r, H - b]
    cp = R.FPDFPageObj_GetClipPath(o.raw)
    if cp:
        xs, ys = [], []
        for i in range(R.FPDFClipPath_CountPaths(cp)):
            for j in range(R.FPDFClipPath_CountPathSegments(cp, i)):
                seg = R.FPDFClipPath_GetPathSegment(cp, i, j); x = ctypes.c_float(); y = ctypes.c_float()
                R.FPDFPathSegment_GetPoint(seg, x, y); xs.append(x.value); ys.append(y.value)
        if xs:
            box = [max(box[0], min(xs)), max(box[1], H - max(ys)), min(box[2], max(xs)), min(box[3], H - min(ys))]
    return box[0], box[1], box[2] - box[0], box[3] - box[1]


def photo(pn, area, scale=2.5):
    """The largest photo inside area (x0, y0, x1, y1) of page pn, rendered as it is shown in the book."""
    cands = [c for c in image_clips(pn) if c['x'] >= area[0] - 2 and c['y'] >= area[1] - 2 and c['x'] + c['w'] <= area[2] + 2 and c['y'] + c['h'] <= area[3] + 2]
    if not cands:
        return None
    c = max(cands, key=lambda c: c['w'] * c['h'])
    src, tb = render_region(pn, (c['x'], c['y'], c['w'], c['h']), scale=scale)
    return {'src': src, 'w': round(tb[2], 1), 'h': round(tb[3], 1)}


def read_gallery(views):
    """views: [(title, page, enlarged page)]"""
    out = []
    for i, (title, pn, en) in enumerate(views):
        ws, lk = words(pn), links(pn)
        cw = [w for w in ws if w['x1'] < 1090 and w['top'] > 200]
        acts = [{'text': link_text(cw, l), 'to': l['to']} for l in lk if l['x'] < 1090 and l['y'] > 200 and l['y'] < 1080]
        bottom = [ln['text'] for ln in lines_of([w for w in cw if w['top'] > 990]) if ln['size'] >= 19]
        v = {'title': title, 'page': pn, 'enlargedPage': en,
             'image': photo(pn, (100, 280, 1000, 880)),
             'enlarged': photo(en, (0, 90, 1440, 1120), scale=2.2) if en else None,
             'about': bottom[0] if bottom else '',
             'actions': [a for a in acts if a['text'] and a['text'] not in ('Prev', 'Next')]}
        out.append(v)
        print('gallery', i + 1, title, v['about'], file=sys.stderr)
    return out


def spaced(t):
    """'B I O  C O M F O R T' (letter-spaced capitals) -> 'Bio Comfort'."""
    words_ = re.split(r'\s{2,}', t) if re.search(r'\s{2,}', t) else [t]
    out = []
    for w in words_:
        out.append(w.replace(' ', '') if re.fullmatch(r'(\S )+\S', w) else w)
    s2 = ' '.join(out)
    return s2.title() if s2.isupper() else s2


def read_study(pn):
    ws, lk = words(pn), links(pn)
    ls = lines_of([w for w in ws if w['top'] > 95])
    title_ln = max(ls, key=lambda l: l['size'])
    sub = [l for l in ls if 0 < l['top'] - title_ln['bottom'] < 40 and l['size'] < title_ln['size']]
    nums = [l for l in ls if re.match(r'^0 ?\d$', l['text']) and l['size'] <= 15]
    kick = []
    for n in nums:
        lab, edge = [], n['x1']
        for l in sorted((l for l in ls if abs(l['top'] - n['top']) < 3 and l['x0'] > n['x1'] and l['size'] <= 15), key=lambda l: l['x0']):
            if l['x0'] - edge > 80 or re.match(r'^0 ?\d$', l['text']):
                break
            lab.append(l); edge = l['x1']
        kick.append({'x0': n['x0'], 'top': n['top'], 'bottom': n['bottom'], 'num': n['text'].replace(' ', ''),
                     'label': ' '.join(spaced(l['text']) for l in lab)})
    k_top = min(l['top'] for l in kick)
    foot_top = min([l['y'] for l in lk if l['y'] > k_top] + [1000])
    items = []
    for k in sorted(kick, key=lambda l: l['x0']):
        col = [l for l in ls if l['top'] > k['bottom'] and l['top'] < foot_top - 6 and abs(l['x0'] - k['x0']) < 8]
        head = [l for l in col if l['bold'] and l['size'] >= 19][:1]
        body = [l for l in col if l not in head]
        items.append({'num': k['num'], 'kicker': k['label'],
                      'heading': head[0]['text'] if head else '', 'body': paragraphs(body, gap=40)[0]['text'] if body else ''})
    foot = [l['text'] for l in ls if l['top'] > foot_top - 4 and l['size'] < 18 and l['x0'] < 600]
    fig_top = (sub[-1]['bottom'] if sub else title_ln['bottom']) + 12
    fig = figure(pn, (30, round(fig_top), 1380, round(k_top - 14 - fig_top)), ws, lk)
    acts = [{'text': link_text(ws, l), 'to': l['to']} for l in lk if l['y'] > foot_top - 4]
    return {'page': pn, 'title': title_ln['text'], 'subtitle': marked([w for l in sub for w in l['w']]),
            'figure': fig, 'items': items, 'foot': ' '.join(foot), 'actions': acts}


# ---------------------------------------------------------------- main
rows = outline()
topics, special = [], []
qmap = {}
for r in rows:
    t = r['title']
    if r['depth'] == 0:
        current = {'title': t, 'page': r['page'], 'children': []}
        special.append(current)
        continue
    current['children'].append(r)

QUESTION_TOPIC_END = None
out = {'model': MODEL, 'source': os.path.basename(PDF), 'pages': len(reader.pages), 'topics': [], 'special': {}}
for sec in special:
    kids = sec['children']
    if kids and kids[0]['title'].endswith('/ Quick Answer'):
        topic = {'title': sec['title'], 'page': sec['page'], 'questions': []}
        for k in kids:
            m = re.match(r'(.*) / (Quick Answer|Full Explanation|Standard View)$', k['title'])
            if not m:
                continue
            label, kind = m.group(1), m.group(2)
            if kind == 'Quick Answer':
                q = {'label': label, 'qa': read_question_page(k['page'], 'qa')}
                topic['questions'].append(q)
            elif kind == 'Full Explanation':
                topic['questions'][-1]['fe'] = read_question_page(k['page'], 'fe')
            else:
                topic['questions'][-1]['standardPage'] = k['page']
        out['topics'].append(topic)
        print(f"topic {topic['title']}: {len(topic['questions'])} questions", file=sys.stderr)
    else:
        out['special'][sec['title']] = {'page': sec['page'], 'children': [{'title': k['title'], 'page': k['page']} for k in kids]}

# special pages: keep their text, links and a text-free render for the figure parts the engine shows
for name, sp in out['special'].items():
    pages = [sp['page']] + [c['page'] for c in sp['children']]
    sp['dump'] = {}
    for pn in sorted(set(pages)):
        sp['dump'][pn] = {'lines': text_dump(pn), 'links': links(pn)}

gal = out['special'].get('Gallery')
if gal:
    kids = gal['children']
    views = []
    for k in kids:
        if k['title'].endswith('/ Enlarged'):
            views[-1] = (views[-1][0], views[-1][1], k['page'])
        else:
            views.append((k['title'], k['page'], None))
    out['gallery'] = read_gallery(views)
cl = out['special'].get('A Closer Look')
if cl:
    out['studies'] = []
    for k in cl['children']:
        st = read_study(k['page'])
        st['name'] = k['title'].split(' / ', 1)[1]
        out['studies'].append(st)
        print('study', st['name'], len(st['items']), 'items', file=sys.stderr)

ig = out['special'].get('Individual Guidance')
if ig:
    pn = ig['children'][0]['page'] if ig['children'] else ig['page']
    ws_, lk_ = words(pn), links(pn)
    out['guide'] = {'page': pn, 'figure': figure(pn, (328, 520, 736, 300), ws_, lk_)}

out['media'] = _media
with open(os.path.join(OUT, 'book.json'), 'w') as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
nq = sum(len(t['questions']) for t in out['topics'])
print(f"{len(out['topics'])} topics, {nq} questions, {len(_media)} media files", file=sys.stderr)
