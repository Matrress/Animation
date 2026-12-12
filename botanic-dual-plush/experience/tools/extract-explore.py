#!/usr/bin/env python3
"""Revision 17: the approved copy of every subtopic, read from the owner's Explore PDFs (the reference screens of the brief).
For each subtopic of the Topic map: the Quick answer page (title, lead, picture, facts) and every named part of the Full explanation
(title, picture, sections). Only the centre column of each page is read; the text is the owner's approved copy, unchanged.
Usage: python3 tools/extract-explore.py <refpack dir> <out dir>"""
import sys, re, json, hashlib, pymupdf

REF, OUT = sys.argv[1], sys.argv[2]
CX0, CX1, CY0, CY1 = 300, 1090, 250, 1032   # the centre column of the 1440 x 1120 page

def topic_map():
    txt = open(REF + '/Topic_map.txt', encoding='utf8').read()
    books, cur = {}, None
    for line in txt.splitlines():
        if line.endswith('.pdf'): cur = books.setdefault(line.strip(), []); grp = None; continue
        if cur is None or not line.strip() or line.startswith('Gallery'): continue
        if not line.startswith(' '): grp = {'label': line.strip(), 'subs': []}; cur.append(grp); continue
        m = re.match(r'\s+(.*?)\s+\|\s+Quick (\d+)\s+\|\s+Full (.*)$', line)
        if not m: raise SystemExit('topic map line not understood: ' + line)
        parts = [re.match(r'(\d+)\s+(.*)', p.strip()).groups() for p in m.group(3).split(' / ')]
        grp['subs'].append({'label': m.group(1), 'quick': int(m.group(2)), 'parts': [{'page': int(a), 'name': b} for a, b in parts]})
    return books

SPACED = re.compile(r'^(?:\S ){2,}\S$')
def lines_of(pg):
    out = []
    for b in pg.get_text('dict')['blocks']:
        if b['type'] != 0: continue
        for l in b['lines']:
            x0, y0, x1, y1 = l['bbox']
            if not (CX0 < x0 < CX1 and CY0 < y0 < CY1): continue
            t = ''.join(s['text'] for s in l['spans']).strip()
            if not t: continue
            s0 = max(l['spans'], key=lambda s: len(s['text'].strip()))
            out.append({'x': round(x0), 'y': round(y0), 'x1': round(x1), 'y1': round(y1), 'sz': round(s0['size'], 1), 'f': s0['font'], 'c': s0['color'], 't': t,
                        'b': 'Bold' in s0['font'] or 'Semi' in s0['font']})
    out.sort(key=lambda l: (l['y'], l['x']))
    return out

def images_of(pg, keep):
    res = []
    for img in pg.get_images(full=True):
        xref = img[0]
        for r in pg.get_image_rects(xref):
            if CX0 < r.x0 < CX1 and CY0 < r.y0 < CY1 and r.width > 120:
                res.append({'xref': xref, 'x': round(r.x0), 'y': round(r.y0), 'w': round(r.width), 'h': round(r.height)})
                keep.add(xref)
    return res

def unspace(t): return re.sub(r'(?<=\S) (?=\S)', '', t) if SPACED.match(t) else t
def kind(l):
    if l['y'] < 300: return 'chrome'
    t = l['t']
    if 'Jost' in l['f']:
        if re.match(r'^\d{1,2}$', t): return 'num'
        if l['sz'] >= 24: return 'title'
    if SPACED.match(t): return 'cap'
    if l['b'] and l['sz'] < 15 and t == t.upper() and re.search('[A-Z]', t) and len(t) <= 48: return 'tag'
    if l['sz'] >= 24 and 'Jost' not in l['f']: return 'big'
    if l['b'] and l['sz'] >= 17.5: return 'h'
    return 'p'

def paras(ls):
    """lines -> items: consecutive lines of the same kind, column and size join into one paragraph"""
    items = []
    for l in ls:
        k = kind(l)
        if k == 'chrome': continue
        t = unspace(l['t']) if k == 'cap' else l['t']
        last = items[-1] if items else None
        if last and last['k'] == k and k in ('p',) and abs(last['x'] - l['x']) < 6 and abs(last['sz'] - l['sz']) < .6 and l['y'] - last['y1'] < l['sz'] * 1.05:
            last['t'] += ' ' + t; last['y1'] = l['y1']; continue
        items.append({'k': k, 't': t, 'x': l['x'], 'y': l['y'], 'y1': l['y1'], 'sz': l['sz']})
    return items

def page(doc, n, keep, chips=None):
    pg = doc[n - 1]
    ls = lines_of(pg)
    info = {'page': n}
    for l in ls:
        if l['y'] < 300 and re.match(r'^\d+ / \d+$', l['t']): info['pos'] = l['t']
        if l['y'] < 300 and SPACED.match(l['t']) and unspace(l['t']).startswith('PART'): info['letter'] = unspace(l['t'])[4:]
    body = [l for l in ls if l['y'] >= 300]
    if chips:   # full explanation: the row of named part buttons under the title is navigation, not copy
        names = set(chips)
        body = [l for l in body if not (l['t'] in names and l['sz'] < 18)]
    items = paras(body)
    for it in items: it.pop('y1', None)
    info['items'] = items
    info['imgs'] = images_of(pg, keep)
    t = [i for i in items if i['k'] == 'title']
    for extra in t[1:]: extra['k'] = 'h'
    info['title'] = t[0]['t'] if t else ''
    return info

def build(book, pdf, tag):
    doc = pymupdf.open(REF + '/01_Full/' + pdf)
    keep, groups = set(), []
    for g in book:
        G = {'label': g['label'], 'subs': []}
        for s in g['subs']:
            chips = [p['name'] for p in s['parts']]
            q = page(doc, s['quick'], keep)
            parts = []
            for p in s['parts']:
                x = page(doc, p['page'], keep, chips); x['name'] = p['name']; parts.append(x)
            G['subs'].append({'label': s['label'], 'letter': q.get('letter', ''), 'quick': q, 'parts': parts})
        groups.append(G)
    imgs = {}
    for xref in sorted(keep):
        pix = doc.extract_image(xref)
        data = pix['image']
        name = 'x%d.%s' % (xref, pix['ext'])
        open(OUT + '/img-' + tag + '/' + name, 'wb').write(data)
        imgs[str(xref)] = {'file': name, 'w': pix['width'], 'h': pix['height'], 'sha': hashlib.sha256(data).hexdigest()[:16]}
    return {'pdf': pdf, 'groups': groups, 'images': imgs}

import os
os.makedirs(OUT + '/img-bo', exist_ok=True); os.makedirs(OUT + '/img-dp', exist_ok=True)
books = topic_map()
bo = build(books['Botanic_Explore_Gallery.pdf'], 'Botanic_Explore_Gallery.pdf', 'bo')
json.dump(bo, open(OUT + '/explore-bo.json', 'w'), ensure_ascii=False, indent=1)
dp = build(books['Dual_Plush_Explore.pdf'], 'Dual_Plush_Explore.pdf', 'dp')
json.dump(dp, open(OUT + '/explore-dp.json', 'w'), ensure_ascii=False, indent=1)
for k, b in (('bo', bo), ('dp', dp)):
    n = sum(len(g['subs']) for g in b['groups'])
    print(k, len(b['groups']), 'groups', n, 'subtopics', sum(len(s['parts']) for g in b['groups'] for s in g['subs']), 'parts', len(b['images']), 'images')
