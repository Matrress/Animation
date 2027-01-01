#!/usr/bin/env python3
"""One command for a whole language. The full method is in i18n/LANGUAGE-PLAYBOOK.md.

  python3 -I i18n/tools/lang.py <store> status  <lang>                     what the language has and lacks, module by module
  python3 -I i18n/tools/lang.py <store> pack    <lang> <out.tsv> [--module m] [--limit n]   the work file: every text still to translate
                                                                           --product id,id = only what these models show; --split n = files of about n words
  python3 -I i18n/tools/lang.py <store> board                              every language on one page: state, how much is done, the next step
  python3 -I i18n/tools/lang.py <store> next    <lang> <folder> [--words n] the next portion to translate, with the words of the profile; hand it in with take
  python3 -I i18n/tools/lang.py <store> state   <lang> <planned|preparing|live>    a language counts as live only when it is complete, without faults and open in the shop
  python3 -I i18n/tools/lang.py <store> take    <lang> <file> [--dry]     checks a returned file (TSV, CSV or JSON) and files each text where it belongs
  python3 -I i18n/tools/lang.py <store> audit   <lang>                     checks everything already stored
  python3 -I i18n/tools/lang.py <store> editor  <lang> <out.html>          the sheet for the few places only the shop's editor can fill
  python3 -I i18n/tools/lang.py <store> release <lang> <layer.js> <bridge repo>   packs a finished layer for the media server and writes the pointer; the shop's code field is never touched
  python3 -I i18n/tools/lang.py <store> verify  <lang>                     reads the live shop in that language: addresses, search texts, links, leftovers

<store> is the private folder translations/. The base language is Italian: where a text differs by place, its Italian shows it, and its length is the measure.
Nothing here writes to the shop."""
import concurrent.futures, csv, hashlib, html, io, json, os, pathlib, re, subprocess, sys, urllib.request

BASE = 'it'; SITE = 'https://divinedunlop.com'; HERE = pathlib.Path(__file__).resolve().parent
norm = lambda t: re.sub(r'\s+', ' ', t.replace('\u00a0', ' ')).strip()
uid = lambda t: hashlib.sha256(norm(t).encode()).hexdigest()[:12]
TITLE, DESC = 60, 155
ORDER = ['shop', 'seo', 'site', 'blocks', 'pictures', 'rules', 'category', 'editor', 'products', 'legal']

def load(p, d=None): return json.loads(p.read_text('utf-8')) if p.exists() else ({} if d is None else d)
def save(p, o): p.parent.mkdir(parents=True, exist_ok=True); p.write_text(json.dumps(o, ensure_ascii=False, indent=1) + '\n', 'utf-8')
def tsv(p): return dict((norm(a), b) for a, b in (l.split('\t') for l in p.read_text('utf-8').split('\n') if '\t' in l)) if p.exists() else {}
def save_tsv(p, d): p.write_text(''.join(f'{a}\t{b}\n' for a, b in d.items()), 'utf-8')

class Store:
    """Every module as {key: (english, base wording)} and {key: wording}. A key is 'module:...' and never depends on the language."""
    def __init__(s, root): s.r = pathlib.Path(root); assert (s.r / 'en.json').exists(), 'this is not the translation store'
    def f(s, kind, lang):
        return s.r / {'products': f'{lang}.json', 'site': f'site/site.{lang}.tsv', 'blocks': f'site/site.{lang}.blocks.tsv', 'rules': f'site/site.{lang}.rules.json', 'seo': f'site/seo.{lang}.json',
                      'category': f'category.{lang}.json', 'legal': f'legal/legal.{lang}.json', 'editor': f'site/editor.{lang}.tsv', 'pictures': f'site/pictures.{lang}.tsv', 'profile': f'profiles/{lang}.json'}[kind]
    def profile(s, lang): return load(s.f('profile', lang))
    def items(s, lang):
        """{key: {'en','base','have','module','kind','max'}}"""
        out = {}; same = lang == BASE
        def add(m, k, en, base, have, kind='', cap=None): out[f'{m}:{k}'] = {'module': m, 'en': en, 'base': base, 'have': have, 'kind': kind, 'max': cap}
        E, Tb, Tl = load(s.r / 'en.json'), load(s.f('products', BASE)), load(s.f('products', lang)); shop = load(s.r / 'shop.json')
        for k, en in E.items():
            kind = shop.get(k, ''); add('shop' if kind else 'products', k, en, Tb.get(k), Tl.get(k), kind or 'text', TITLE if kind == 'seo title' else DESC if kind == 'seo description' else None)
        uses = load(s.r / 'uses.json')                                        # a text no model, page or guide shows any more is not translated again
        if uses:
            on = {k for v in uses.values() for k in v}
            for k in [k for k, v in out.items() if v['module'] == 'products' and k.split(':', 1)[1] not in on]: del out[k]
        tight = load(s.r / 'tight.json')                                      # places of the design where a longer word does not fit (found by rehearse.py)
        for k, n in tight.items():
            for m in ('products', 'shop'):
                if f'{m}:{k}' in out and not out[f'{m}:{k}']['max']: out[f'{m}:{k}'].update(max=n, tight=True)
        cats = load(s.r / 'categories.json')
        for i, c in cats.items():
            for fld, en in c['en'].items(): add('shop', f'category.{i}.{fld}', en, c.get(BASE, {}).get(fld), c.get(lang, {}).get(fld), 'collection ' + fld, {'seoTitle': TITLE, 'seoDescription': DESC}.get(fld))
        Sb, Sl = load(s.f('seo', BASE)), load(s.f('seo', lang))
        for p, v in Sb.items():
            for fld, cap in (('title', TITLE), ('description', DESC)): add('seo', f'{p}.{fld}', v['en'][fld], v[BASE][fld], Sl.get(p, {}).get(lang, {}).get(fld), 'search ' + fld, cap)
        for m in ('site', 'blocks', 'editor'):
            b, l = tsv(s.f(m, BASE)), tsv(s.f(m, lang))
            for en, v in b.items(): add(m, uid(en), en, v, l.get(en), 'pieces divided by |, keep their number' if m == 'blocks' else 'typed into the shop editor' if m == 'editor' else 'page')
        b, l = tsv(s.f('pictures', BASE)), tsv(s.f('pictures', lang))         # words painted in the owner's pictures: the recipes say which, pictures.py writes them
        for en in dict.fromkeys(norm(t['en']) for p in load(HERE.parent / 'site/pictures.json').values() for t in p['texts']): add('pictures', uid(en), en, b.get(en), l.get(en), 'painted in a picture: as short as the English, ** marks the strong words')
        Rb, Rl = load(s.f('rules', BASE)), load(s.f('rules', lang))
        fb, fl = dict(map(tuple, Rb.get('firmness', []))), dict(map(tuple, Rl.get('firmness', [])))
        for en, v in fb.items(): add('rules', f'firmness.{en}', en, v, fl.get(en), 'firmness word inside a sentence, small letters')
        for m, note in (('combinations', 'keep {a} {F}…: {f} {g} are the firmness words in small letters, {F} {G} with a capital'), ('rules', 'a pattern: keep $1, $1! and the signs; the English shows what it catches')):
            l = dict(map(tuple, Rl.get(m, [])))
            for en, v in Rb.get(m, []): add('rules', f'{m}.{uid(en)}', en, v, l.get(en), note)
        for en, v in Rb.get('names', {}).items(): add('rules', f'names.{en}', en, v, Rl.get('names', {}).get(en), 'model name')
        for i, v in enumerate(re.findall(r'content:\\?"([^"\\]*[a-zà-ÿ]{3}[^"\\]*)', Rb.get('css', ''))): add('rules', f'css.{i}', Rb['css_en'][i], v, (Rl.get('css_words') or {}).get(str(i)), 'words written by a style')
        for m in ('category', 'legal'):
            b, l = load(s.f(m, BASE)), load(s.f(m, lang))
            for en, v in b.items(): add(m, uid(en), en, v, l.get(en), 'button or label of the buying guides' if m == 'category' else 'legal text: exact meaning, formal address')
        if same:
            for v in out.values(): v['have'] = v['base']
        return out
    def put(s, lang, new):
        """new: {key: wording}. Writes each text into the file the builders read."""
        it = s.items(lang); by = {}
        for k, v in new.items(): by.setdefault(it[k]['module'], {})[k.split(':', 1)[1]] = (it[k]['en'], v)
        for m, d in by.items():
            if m in ('products', 'shop'):
                T, C = load(s.f('products', lang)), load(s.r / 'categories.json')
                for k, (en, v) in d.items():
                    if k.startswith('category.'): _, i, fld = k.split('.'); C[i].setdefault(lang, {})[fld] = v
                    else: T[k] = v
                save(s.f('products', lang), T); save(s.r / 'categories.json', C)
            elif m == 'seo':
                S, b = load(s.f('seo', lang)), load(s.f('seo', BASE))
                for k, (en, v) in d.items(): p, fld = k.rsplit('.', 1); e = S.setdefault(p, {'layer': b[p].get('layer', False), 'en': b[p]['en'], lang: {}}); e[lang][fld] = v
                save(s.f('seo', lang), S)
            elif m in ('site', 'blocks', 'editor', 'pictures'):
                T = tsv(s.f(m, lang)); T.update({en: v for en, v in d.values()}); save_tsv(s.f(m, lang), T)
            elif m in ('category', 'legal'):
                T = load(s.f(m, lang)); T.update({en: v for en, v in d.values()}); save(s.f(m, lang), T)
            else:
                b, R = load(s.f('rules', BASE)), load(s.f('rules', lang), {'firmness': [], 'combinations': [], 'names': {}, 'replace': [], 'rules': [], 'hero': {}, 'css': '', 'css_words': {}})
                for k, (en, v) in d.items():
                    g = k.split('.', 1)[0]
                    if g == 'names': R['names'][en] = v
                    elif g == 'css': R['css_words'][k.split('.')[1]] = v
                    else: x = dict(map(tuple, R[g])); x[en] = v; R[g] = [[e, x[e]] for e, _ in b[g] if e in x]
                if lang != BASE:
                    css = b.get('css', '')
                    for i, w in R['css_words'].items(): css = css.replace(re.findall(r'content:\\?"([^"\\]*[a-zà-ÿ]{3}[^"\\]*)', b['css'])[int(i)], w.rstrip() + ' ' if b['css'].count('\\2193') and i == '0' else w)
                    R['css'] = css
                save(s.f('rules', lang), R)

# ---------- the checks: every one of them is a mistake that happened once ----------
def judge(st, lang, texts, items):
    """{key: wording} -> (faults, warnings). A fault is refused, a warning is shown."""
    P = st.profile(lang); keys = list(texts); bad, warn = {}, {}
    pairs = [[items[k]['en'], texts[k]] for k in keys]
    r = subprocess.run(['node', str(HERE / 'faults.mjs')], input=json.dumps(pairs), capture_output=True, text=True); assert r.returncode == 0, r.stderr
    base = subprocess.run(['node', str(HERE / 'faults.mjs')], input=json.dumps([[items[k]['en'], items[k]['base'] or ''] for k in keys]), capture_output=True, text=True); ok_in_base = [not x for x in json.loads(base.stdout)]
    for k, f, strict in zip(keys, json.loads(r.stdout), ok_in_base):
        i, t = items[k], texts[k]; m = i['module']; en = i['en']
        if not t.strip(): bad[k] = 'empty'; continue
        if m == 'rules' and k.startswith(('rules:rules', 'rules:combinations')):
            a, b = (sorted(set(re.findall(r'\$\d|\{[fgFG]\}', x))) for x in (i['base'], t))
            if a != b: bad[k] = f'the marks {a} became {b}'
            continue
        if m == 'blocks':
            if t.count('|') != i['base'].count('|'): bad[k] = f"needs {i['base'].count('|') + 1} pieces divided by |"
            continue
        if f and m != 'seo' and not k.startswith('shop:category.'):
            (bad if strict else warn)[k] = f
        if '\t' in t or '\n' in t: bad[k] = 'a tab or a line break inside'
        if i.get('tight') and len(t) > i['max']: warn[k] = f"{len(t)} characters in a tight place, {i['max']} fit for certain: look at the pictures"
        elif i['max'] and len(t) > i['max']: (bad if 'itle' in i['kind'] else warn)[k] = f"{len(t)} characters, at most {i['max']}"
        elif i['base'] and len(en) <= 28 and m in ('site', 'products', 'category') and len(t) > max(len(en), len(i['base'])) * 1.25 + 3: warn[k] = f"long for its place: {len(t)}, Italian {len(i['base'])}"
        for x, y in {**P.get('terms', {}), **P.get('firmness', {})}.items():
            if norm(en).lower() == x.lower() and y and norm(t).lower() != y.lower() and lang != BASE: warn[k] = f'the profile says "{y}"'
        for w, why in P.get('avoid', {}).items():
            if re.search(w, t, re.I): warn[k] = f'"{w}": {why}'
        o = P.get('organic')
        if o and m != 'legal':
            if re.search(o, t, re.I) and not re.search(r'organic|bio\b|certif', en, re.I): bad[k] = 'says "organic" where the English does not'
        if m != 'legal' and norm(t) == norm(en) and i['base'] and norm(i['base']) != norm(en) and not re.search(r'\d ?[x×] ?\d', en): (bad if len(en.split()) >= 6 else warn)[k] = 'still the English'
        # the translator works with the Italian beside the English: a line left in Italian is the likeliest mistake
        if lang != BASE and i['base'] and norm(i['base']) != norm(en) and norm(t).lower() == norm(i['base']).lower() and len(t.split()) >= 2:
            (bad if len(t.split()) >= 4 else warn)[k] = 'still the Italian'
    # the shop shows the English search title again when the translated one equals the name
    for i in load(st.r / 'categories.json'):
        n, t = (texts.get(f'shop:category.{i}.{x}') or (items[f'shop:category.{i}.{x}']['have'] if f'shop:category.{i}.{x}' in items else None) for x in ('name', 'seoTitle'))
        if n and t and norm(n) == norm(t): bad[f'shop:category.{i}.seoTitle'] = 'equals the collection name: the shop would show the English title'
    # two choices of one option may never read the same
    opt = load(st.r / 'options.json')
    for o, ks in opt.items():
        seen = {}
        for k in ks:
            v = texts.get('shop:' + k) or (items.get('shop:' + k) or {}).get('have')
            if not v: continue
            v = norm(v).upper()
            if v in seen and norm(items['shop:' + k]['en']).upper() != norm(items['shop:' + seen[v]]['en']).upper(): bad['shop:' + k] = 'reads the same as another choice: ' + items['shop:' + seen[v]]['en']
            seen[v] = k
    return bad, warn

def status(st, lang):
    it = st.items(lang); print(f'{lang}: profile', 'ready' if st.profile(lang) else 'MISSING (copy i18n/languages/profile.template.json)')
    total = todo = 0
    for m in ORDER:
        x = [v for v in it.values() if v['module'] == m]; have = sum(v['have'] is not None for v in x); w = sum(len(v['en'].split()) for v in x if v['have'] is None); total += len(x); todo += len(x) - have
        print(f'  {m:9} {have:6} of {len(x):6}' + (f'   missing {len(x) - have} texts, {w} words' if have < len(x) else '   complete'))
    print(f'  together {total - todo} of {total}'); return todo

def languages(st): return load(st.r / 'languages.json')
def state(st, lang, new):
    A = languages(st); assert new in ('planned', 'preparing', 'live'), 'planned, preparing or live'
    assert A.get(lang, {}).get('state') != 'excluded', 'the owner left this language out'
    if new == 'live':
        if status(st, lang) or not audit(st, lang): print('not live: texts are missing or faulty'); return False
        u = urllib.request.urlopen(urllib.request.Request(f'{SITE}/{lang}/quality', headers={'User-Agent': 'Mozilla/5.0'}), timeout=60).geturl()
        if f'/{lang}/' not in u: print('not live: the shop does not open', lang, 'yet'); return False
    A[lang] = {**A.get(lang, {}), 'state': new}; save(st.r / 'languages.json', A); print(lang, new); return True

def letters(st, lang):
    """Letters of this language that the shop's font does not hold: they would appear in a foreign font."""
    F = load(HERE.parent / 'site/fonts.json'); R = F['has'] + ([F['companion'][lang]['range']] if lang in F['companion'] else [])
    seen = {c for v in st.items(lang).values() if v['have'] for c in v['have'] if ord(c) > 126 and c.isalpha() and c not in v['en']} | {c for c in json.dumps(st.profile(lang), ensure_ascii=False) if ord(c) > 126 and c.isalpha()}
    return sorted(c for c in seen if not any(a <= ord(c) <= b for a, b in R))

def board(st):
    """The one list of tasks. It is counted from the store each time, so it cannot fall behind."""
    print(f"{'':3} {'language':11}{'state':11}{'done':>7}{'words left':>12}   next step")
    for l, x in sorted(languages(st).items(), key=lambda x: x[1].get('order', 99)):
        if x['state'] == 'excluded': continue
        it = st.items(l); P = st.profile(l); seen = set(); left = 0; have = sum(v['have'] is not None for v in it.values())
        for v in it.values():
            t = (norm(v['en']), v['base'])
            if v['have'] is None and t not in seen: seen.add(t); left += len(v['en'].split())
        no = letters(st, l) if P else []
        step = 'profile' if not P else 'font lacks ' + ''.join(no[:12]) if no else f'next {l}: translate' if left else 'nothing: kept up to date by the daily check' if x['state'] == 'live' else f'prepare.py until READY, then the owner opens it in Ecwid'
        print(f"{l:3} {P.get('name', ''):11}{x['state']:11}{have * 100 // len(it):6}%{left:12}   {step}")
    return True

def nxt(st, lang, folder, words):
    if not st.profile(lang): print('first the profile'); return False
    A = languages(st)
    if A.get(lang, {}).get('state', 'planned') == 'planned': state(st, lang, 'preparing')
    pathlib.Path(folder).mkdir(parents=True, exist_ok=True); f = str(pathlib.Path(folder) / f'{lang}.tsv'); pack(st, lang, f, words=words); P = st.profile(lang)
    print(f"address: {P['address']} | decimals: {P['decimals']} | firmness: " + ', '.join(f'{a} = {b}' for a, b in P['firmness'].items())); print('words: ' + ', '.join(f'{a} = {b}' for a, b in P['terms'].items()))
    for a, b in P.get('avoid', {}).items(): print(f'avoid {a}: {b}')
    print(f'fill the last column of {f}, keep tags, numbers, x and cm, names and the greatest length; then: take {lang} {f}'); return True

def pack(st, lang, out, module=None, limit=None, product=None, split=None, words=None):
    it = st.items(lang); seen, rows = {}, []; uses = load(st.r / 'uses.json'); often = {}
    for v in uses.values():
        for k in v: often[k] = often.get(k, 0) + 1
    only = {k for i in product.split(',') for k in uses[i]} if product else None
    it = dict(sorted(it.items(), key=lambda x: -often.get(x[0].split(':', 1)[1], 0)))      # what most models share comes first
    for m in ORDER:
        if module and m != module: continue
        for k, v in it.items():
            if v['module'] != m or v['have'] is not None or (only is not None and k.split(':', 1)[1] not in only): continue
            t = (norm(v['en']), v['base'])
            if t in seen: continue                                            # the same words with the same Italian are asked for once
            seen[t] = k; rows.append([k, v['kind'], v['max'] or '', v['en'].replace('\t', ' ').replace('\n', ' '), (v['base'] or '').replace('\t', ' ').replace('\n', ' '), ''])
    rows = rows[:limit]
    if words:
        n = 0
        for i, r in enumerate(rows):
            n += len(r[3].split())
            if n > words and i: rows = rows[:i]; break
    parts, n = [[]], 0
    for r in rows:
        w = len(r[3].split())
        if split and n and n + w > split: parts.append([]); n = 0
        parts[-1].append(r); n += w
    for i, x in enumerate(parts, 1):
        p = out if len(parts) == 1 else re.sub(r'(\.\w+)?$', lambda m: f'.{i:02d}' + (m[1] or ''), out, count=1)
        with open(p, 'w', encoding='utf-8', newline='') as f: f.write('\t'.join(['id', 'place', 'max', 'english', 'italian', lang]) + '\n' + ''.join('\t'.join(map(str, r)) + '\n' for r in x))
        print(f'{len(x)} texts, {sum(len(r[3].split()) for r in x)} words -> {p}')

def read(path, lang):
    """A returned file: our own TSV/CSV, {id or English: wording}, or two columns English and wording."""
    t = pathlib.Path(path).read_text('utf-8-sig')
    if path.endswith('.json'): d = json.loads(t); return list(d.items()) if isinstance(d, dict) else [(x.get('id') or x.get('english'), x.get(lang) or x.get('text')) for x in d]
    first = t.split('\n', 1)[0]; dl = '\t' if '\t' in first else ';' if first.count(';') > first.count(',') else ','
    R = [l.split('\t') for l in t.split('\n') if l.strip()] if dl == '\t' else [r for r in csv.reader(io.StringIO(t), delimiter=dl) if r]
    h = [c.strip().lower() for c in R[0]]
    if lang in h: a = h.index('id') if 'id' in h else h.index('english'); b = h.index(lang); return [(r[a], r[b]) for r in R[1:] if len(r) > max(a, b)]
    return [(r[0], r[1]) for r in R if len(r) > 1]

def take(st, lang, path, dry=False):
    it = st.items(lang); by_en = {}; new, lost = {}, []
    for k, v in it.items(): by_en.setdefault(norm(v['en']), []).append(k)
    for a, t in read(path, lang):
        if not a or t is None or not t.strip(): continue
        t = norm(t) if '|' not in t else t.strip(); a = a.strip()
        ks = [a] if a in it else [m + a for m in ('products:', 'shop:') if m + a in it] or by_en.get(norm(a), [])
        if not ks: lost.append(a); continue
        for k in ks:                                                          # one answer fills every place where English and Italian are the same
            for z in by_en[norm(it[k]['en'])]:
                if z not in new and (z == k or (it[z]['base'] == it[k]['base'] and it[z]['module'] not in ('rules', 'blocks'))): new[z] = t
    bad, warn = judge(st, lang, new, it)
    good = {k: v for k, v in new.items() if k not in bad}
    if not dry and good: st.put(lang, good)
    rep = pathlib.Path(path + '.report.json'); save(rep, {'refused': {k: {'why': w, 'english': it[k]['en'], 'given': new.get(k)} for k, w in bad.items()}, 'look at': {k: {'why': w, 'english': it[k]['en'], 'given': new.get(k)} for k, w in warn.items()}, 'unknown': lost})
    print(f"{'would file' if dry else 'filed'} {len(good)} | refused {len(bad)} | to look at {len(warn)} | unknown {len(lost)} -> {rep}")
    for k, w in list(bad.items())[:15]: print('  refused', k, '|', w)
    return not bad

def audit(st, lang):
    it = st.items(lang); T = {k: v['have'] for k, v in it.items() if v['have'] is not None}; bad, warn = judge(st, lang, T, it)
    print(f'{lang}: {len(T)} texts, faults {len(bad)}, to look at {len(warn)}')
    for n, d in (('FAULT', bad), ('look', warn)):
        for k, w in list(d.items())[:40]: print(' ', n, k, '|', w, '|', (it[k]['have'] or '')[:90])
    return not bad

def editor(st, lang, out):
    """What no tool may write: the owner copies it, line by line, with one button."""
    it = st.items(lang); P = st.profile(lang); e = html.escape; rows = [(v['en'], v['have']) for v in it.values() if v['module'] == 'editor']
    seo = [(v['en'], v['have'], k.split(':', 1)[1]) for k, v in it.items() if v['module'] == 'seo']
    cell = lambda t: f'<td><button onclick="navigator.clipboard.writeText(this.nextElementSibling.textContent)">copy</button><span>{e(t)}</span></td>' if t else '<td class=no>missing</td>'
    body = ''.join(f'<tr><td>{e(a)}</td>{cell(b)}</tr>' for a, b in rows); s2 = ''.join(f'<tr><td>{e(p)}<br><small>{e(a)}</small></td>{cell(b)}</tr>' for a, b, p in seo)
    open(out, 'w', encoding='utf-8').write(f'<!doctype html><meta charset=utf-8><title>{lang}</title><style>body{{font:16px/1.5 system-ui;max-width:1100px;margin:32px auto;padding:0 16px;color:#17303a}}td{{border-top:1px solid #d5dfe2;padding:8px;vertical-align:top;width:50%}}table{{width:100%;border-collapse:collapse}}button{{float:right;margin-left:12px}}.no{{color:#a33}}</style><h1>{e(P.get("name", lang))}: Instant Site editor</h1><table>{body}</table><h2>Search title and description</h2><table>{s2}</table>')
    print(f'{len(rows)} editor texts, {len(seo)} search texts -> {out}; missing {sum(not b for _, b in rows) + sum(not b for _, b, _ in seo)}')

def job(repo, op, name, data, note):
    """One folder of the bridge's media inbox: the workflow there checks it again and uploads it."""
    import base64
    sha = hashlib.sha256(data).hexdigest(); j = f"{name.rsplit('.', 1)[0]}-{sha[:10]}"; d = pathlib.Path(repo) / '.ddtv/media-inbox' / j; d.mkdir(parents=True, exist_ok=True)
    save(d / 'job.ready.json', {'schema_version': 1, 'job_id': j, 'operation': op, 'filename': name, 'sha256': sha, 'bytes': len(data), 'confirmation': {'publish': 'APPROVE_DDTV_MEDIA_PUBLISH', 'pointer': 'APPROVE_DDTV_LANGUAGE_POINTER'}[op], 'code_confirmation': 'APPROVE_DDTV_MEDIA_CODE', 'note': note})
    (d / 'payload.b64').write_bytes(base64.b64encode(data)); return j, sha
def release(st, lang, layer, repo):
    """First the layer; the pointer only once the layer answers on the media server."""
    data = pathlib.Path(layer).read_bytes(); assert re.search(rb"\bL ?= ?['\"]" + lang.encode() + rb"['\"]", data), 'this layer is of another language'
    live = load(st.r / 'site/live.json'); name = f'site-{lang}-{hashlib.sha256(data).hexdigest()[:20]}.js'
    try: up = get('https://media.divinedunlop.com/ddtv/' + name).encode() == data
    except Exception: up = False
    if not up: print('step 1: publish', job(repo, 'publish', f'site-{lang}.js', data, f'{lang} site layer')[0], '->', name, '| then run this command again'); return True
    live[lang] = name; save(st.r / 'site/live.json', live); m = json.dumps(live, sort_keys=True, separators=(',', ':'))
    print('step 2: pointer', job(repo, 'pointer', 'site-langs.js', f'window.__ddLangs={m};\n'.encode(), 'which layer each language uses')[0], live)
    print('nothing to paste: the code field stays as it is'); return True

# ---------- the live shop ----------
def get(u):
    for i in range(3):
        try: r = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=90); return r.read().decode('utf-8', 'replace')
        except OSError:
            if i == 2: raise
def verify(st, lang):
    one = lambda p, h: html.unescape((re.findall(p, h) or [''])[0]).strip(); M = get(SITE + '/sitemap.xml'); U = [html.unescape(x) for x in re.findall(r'<loc>([^<]+)</loc>', M)]
    U = [u for u in U if '/blog/' not in u]; it = st.items(lang); known = {norm(v['en']): v['have'] for v in it.values() if v['module'] in ('products', 'shop') and v['have'] and norm(v['have']) != norm(v['en']) and len(v['en']) > 14}
    seo = load(st.f('seo', lang)); out = []; L = set()
    def page(u):
        p = u[len(SITE):] or '/'; F = []; path = p.rstrip('/') or '/'
        try: h, e = get(f'{SITE}/{lang}{"" if p == "/" else p}'), get(u)
        except Exception as x: return p, ['does not open: ' + str(x)[:80]]
        if one(r'<html[^>]*lang="([^"]*)', h)[:2] != lang: F.append('html lang is not ' + lang)
        t, d = one(r'<title>([^<]*)', h), one(r'<meta name="description" content="([^"]*)', h); te = one(r'<title>([^<]*)', e)
        if t == te and not re.search('terms|privacy|shipping|return', path): F.append('title still English' + (', replaced by the layer' if path in seo and norm(seo[path]['en']['title']) == norm(t) else ''))
        elif len(t) > TITLE + 5: F.append(f'title {len(t)} characters')
        if not d: F.append('no description')
        elif d == one(r'<meta name="description" content="([^"]*)', e) and path not in seo: F.append('description still English')
        if f'/{lang}' not in one(r'<link rel="canonical" href="([^"]*)', h): F.append('canonical leaves the language')
        L.update(re.findall(r'<a [^>]*href="((?:https://divinedunlop\.com)?/' + lang + r'/[^"#?]*)', h))
        if not {'en', lang, 'x-default'} <= set(re.findall(r'hreflang="([^"]*)"', h)): F.append('hreflang incomplete')
        if '/products/' in p and p != '/products/':
            b = h[h.find('product-details__description'):] if 'product-details__description' in h else ''; b = b[:b.find('id="tile-footer')] if 'id="tile-footer' in b else b; b = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', b)
            left = {norm(html.unescape(x)) for x in re.findall(r'>([^<>]{15,})<', b)} & set(known)
            if left: F.append(f'{len(left)} English texts, e.g. ' + sorted(left, key=len)[-1][:70])
            A = re.findall(r'<a [^>]*href="((?:https://divinedunlop\.com)?/(?:products/(?!account|cart|checkout|search)[a-z0-9-]+|quality|firmnesses|customsizes|contacts|explore)[^"]*)"[^>]*>(?:<!--.{0,6}-->)*<div class="(grid-product)?', b); n = len(re.findall(r'<a [^>]*href="(?:https://divinedunlop\.com)?/(?:products/(?!account|cart|checkout|search)[a-z0-9-]+|quality|firmnesses|customsizes|contacts|explore)\b', b)); g = sum(bool(x) for _, x in A)
            if n > g: F.append(f'{n - g} links to English pages')
            if g: F.append(f'{g} card links without the language, replaced by the layer')
        elif lang + '-' not in ''.join(re.findall(r'site-[a-z]{2}-[0-9a-f]{20}\.js', h)) and 'data-dd-lang-loader' not in h: F.append('the language layer is not loaded')
        return p, F
    with concurrent.futures.ThreadPoolExecutor(5) as ex: out = list(ex.map(page, U))
    hard = 0
    def dead(u):                                                             # every address inside the language that any page links to must open
        try: get(u if u.startswith('http') else SITE + u); return ''
        except Exception as x: return f'{u}: {str(x)[:60]}'
    with concurrent.futures.ThreadPoolExecutor(5) as ex:
        for x in ex.map(dead, sorted({u.replace(SITE, '').rstrip('/') or '/' for u in L if not re.search('account|cart|checkout|search', u)})):
            if x: print('  DEAD LINK', x); hard += 1
    for p, F in out:
        real = [f for f in F if 'replaced by the layer' not in f]; hard += bool(real)
        if F: print(('  ' if real else '  (ok) ') + p, '|', '; '.join(F))
    print(f'{lang}: {len(out)} pages, without remarks {sum(not F for _, F in out)}, to repair {hard}'); return not hard

def main():
    a = sys.argv[1:]
    if a[1:2] == ['board']: sys.exit(0 if board(Store(a[0])) else 2)
    if len(a) < 3: raise SystemExit(__doc__)
    st, cmd, lang, rest = Store(a[0]), a[1], a[2], a[3:]
    opt = lambda n: rest[rest.index(n) + 1] if n in rest else None
    if not re.fullmatch('[a-z]{2}', lang) or lang == 'en': raise SystemExit('language?')
    ok = {'next': lambda: nxt(st, lang, rest[0], int(opt('--words') or 2500)), 'status': lambda: status(st, lang) == 0, 'pack': lambda: pack(st, lang, rest[0], opt('--module'), int(opt('--limit') or 0) or None, opt('--product'), int(opt('--split') or 0) or None) or True, 'state': lambda: state(st, lang, rest[0]), 'take': lambda: take(st, lang, rest[0], '--dry' in rest),
          'audit': lambda: audit(st, lang), 'editor': lambda: editor(st, lang, rest[0]) or True, 'verify': lambda: verify(st, lang), 'release': lambda: release(st, lang, rest[0], rest[1])}[cmd]()
    sys.exit(0 if ok else 2)
if __name__ == '__main__': main()
