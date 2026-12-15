#!/usr/bin/env python3
"""Raw dump of a V3 book (1560 x 960 pages): every page's text lines (with **bold** where the book sets Chillax Semibold or Bold),
link annotations (target page or URL) and embedded pictures (position, size, content hash), plus the outline, and every picture
saved once by its content hash. Nothing is interpreted here; extract-v3.py builds the content from this dump.
usage: dump-v3.py <book.pdf> <out-dir>"""
import hashlib, json, os, sys
import pymupdf

PDF, OUT = sys.argv[1], sys.argv[2]
MEDIA = os.path.join(OUT, 'raw-media'); os.makedirs(MEDIA, exist_ok=True)
doc = pymupdf.open(PDF)
saved = {}

def boldf(span):
    """Chillax Semibold/Bold: by name where the font keeps it, else by the bold flag (the V3 books embed Chillax as Customb / Customr)"""
    f = span['font'].lower()
    return 'semibold' in f or 'bold' in f or 'medium' in f or bool(span['flags'] & 16)

pages = []
for pn, page in enumerate(doc, 1):
    lines = []
    d = page.get_text('dict')
    for b in d['blocks']:
        if b.get('type') != 0: continue
        for l in b['lines']:
            spans = [s for s in l['spans'] if s['text'].strip() or s['text'] == ' ']
            if not spans: continue
            # split a line into runs separated by large gaps (columns on the same baseline)
            runs, cur = [], None
            for s in spans:
                if cur and s['bbox'][0] - cur['x1'] > 18:
                    runs.append(cur); cur = None
                if not cur: cur = {'x': s['bbox'][0], 'y': s['bbox'][1], 'x1': s['bbox'][2], 'y1': s['bbox'][3], 'size': round(s['size'], 1), 'parts': []}
                cur['parts'].append((s['text'], boldf(s), s['font'], s['color']))
                cur['x1'] = s['bbox'][2]; cur['size'] = max(cur['size'], round(s['size'], 1))
            runs.append(cur)
            for r in runs:
                txt, plain, fonts = '', '', set()
                for t, bo, fo, co in r['parts']:
                    fonts.add(fo)
                    if bo and t.strip():
                        lead, trail = t[:len(t) - len(t.lstrip())], t[len(t.rstrip()):]
                        txt += lead + '**' + t.strip() + '**' + trail
                    else: txt += t
                    plain += t
                txt = txt.replace('****', '').replace('** **', ' ')
                if txt.strip().startswith('**') and txt.strip().endswith('**') and txt.count('**') == 2: pass
                lines.append({'x': round(r['x']), 'y': round(r['y']), 'x1': round(r['x1']), 'y1': round(r['y1']), 'size': r['size'],
                              'text': ' '.join(txt.split()), 'plain': ' '.join(plain.split()), 'fonts': sorted(fonts), 'color': r['parts'][0][3]})
    lines.sort(key=lambda l: (l['y'], l['x']))
    links = []
    for ln in page.get_links():
        r = ln['from']
        links.append({'x': round(r.x0), 'y': round(r.y0), 'w': round(r.width), 'h': round(r.height),
                      'to': (ln.get('page') + 1) if ln.get('kind') == pymupdf.LINK_GOTO else None, 'uri': ln.get('uri')})
    imgs = []
    for info in page.get_image_info(xrefs=True):
        xr = info.get('xref')
        if not xr: continue
        if xr not in saved:
            ex = doc.extract_image(xr)
            h = hashlib.sha256(ex['image']).hexdigest()[:16]
            name = h + '.' + ex['ext']
            p = os.path.join(MEDIA, name)
            if not os.path.exists(p): open(p, 'wb').write(ex['image'])
            # a cut-out: the book keeps its transparency in a separate soft mask; keep a copy with the mask applied (<hash>.a.png)
            if ex.get('smask') and not os.path.exists(os.path.join(MEDIA, h + '.a.png')):
                try:
                    pix = pymupdf.Pixmap(doc, xr)
                    if pix.alpha: pix = pymupdf.Pixmap(pix, 0)
                    if pix.colorspace and pix.colorspace.n != 3: pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
                    pymupdf.Pixmap(pix, pymupdf.Pixmap(doc, ex['smask'])).save(os.path.join(MEDIA, h + '.a.png'))
                except Exception as e: print('  soft mask of', name, 'not applied:', e)
            saved[xr] = {'name': name, 'w': ex['width'], 'h': ex['height'], 'smask': ex.get('smask', 0)}
        bb = info['bbox']
        imgs.append(dict(saved[xr], x=round(bb[0]), y=round(bb[1]), bw=round(bb[2] - bb[0]), bh=round(bb[3] - bb[1])))
    pages.append({'page': pn, 'lines': lines, 'links': links, 'images': imgs})

toc = [{'level': l, 'title': t, 'page': p} for l, t, p in doc.get_toc()]
json.dump({'pdf': os.path.basename(PDF), 'w': doc[0].rect.width, 'h': doc[0].rect.height, 'toc': toc, 'pages': pages}, open(os.path.join(OUT, 'dump.json'), 'w'), ensure_ascii=False, indent=0)
print(len(pages), 'pages,', len(saved), 'pictures')
