#!/usr/bin/env python3
"""PREVIEW ONLY: any finished product page (description + television) inside the shared simulated shop page. No server, no bag, no order.
   python3 -I bridge/preview.py <product json of the shop> <description.html> <tv.js> <out dir> [folder with media that are not published yet]
   Media are fetched once from the public host and served from the preview's own folder."""
import html, json, os, pathlib, re, shutil, sys, urllib.request, concurrent.futures as cf
H = pathlib.Path(__file__).resolve().parent.parent / 'bio-comfort/preview'; P = json.load(open(sys.argv[1])); d = open(sys.argv[2]).read(); tv = open(sys.argv[3]).read(); out = pathlib.Path(sys.argv[4]); extra = sys.argv[5:]
out.mkdir(parents=True, exist_ok=True); cache = out.parent / '.media'; cache.mkdir(exist_ok=True); e = lambda s: html.escape(str(s)); BASE = 'https://media.divinedunlop.com/ddtv/'
s = (H / 'sim.js').read_text()
def once(a, b):
    global s
    assert s.count(a) == 1, a[:60]; s = s.replace(a, b)
once("d.querySelectorAll('.details-product-option select')); }", "d.querySelectorAll('.details-product-option')).map(function (o) { var s = o.querySelector('select'); if (s) return s; var r = [].slice.call(o.querySelectorAll('input[type=radio]')), k = -1; r.forEach(function (x, i) { if (x.checked) k = i; }); return { radio: 1, selectedIndex: k + 1, value: k < 0 ? '' : r[k].value }; }); }")
once("sels().forEach(function (s) { var f = s.closest('.form-control');", "sels().forEach(function (s) { if (s.radio) return; var f = s.closest('.form-control');")
once("e.target.matches('.details-product-option select')", "e.target.matches('.details-product-option select,.details-product-option input[type=radio]')")
once("P.options[i].choices[s.selectedIndex - 1]", "P.options[i].choices[s.selectedIndex - (P.options[i].preset ? 0 : 1)]"); once("return s.selectedIndex > 0 ? null : P.options[i].name;", "return s.selectedIndex > 0 || P.options[i].preset ? null : P.options[i].name;")
(out / 'sim.js').write_text(s)
names = sorted(set(re.findall(r'[A-Za-z0-9_-]+-[0-9a-f]{8,64}\.(?:webp|jpg|jpeg|png|svg|mp4|woff2)', (d + tv).replace('__BASE__', ' '))))
def get(n):
    for x in extra:
        if os.path.exists(f'{x}/{n}'): shutil.copy(f'{x}/{n}', out / n); return
    c = cache / n
    if not c.exists():
        try: c.write_bytes(urllib.request.urlopen(urllib.request.Request(BASE + n, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60).read())
        except Exception as x: print('  not on the host:', n, x); return
    if not (out / n).exists(): os.link(c, out / n)
with cf.ThreadPoolExecutor(8) as ex: list(ex.map(get, names))
def opt(o):
    cls = 'product-details-module details-product-option'; t = e(o['name']); head = f'<div class="product-details-module__title ec-header-h6 details-product-option__title">{t}</div><div class="product-details-module__content">'
    if o['type'] == 'SIZE': return f'<div class="{cls} details-product-option--{t} details-product-option--size">{head}' + ''.join(f'<div class="form-control form-control--radio"><div class="form-control__radio-wrap"><input id="r{i}" class="form-control__radio" type="radio" name="{t}" value="{e(c["text"])}"></div><label for="r{i}"><span>{e(c["text"])}</span></label></div>' for i, c in enumerate(o['choices'])) + '</div></div>'
    return f'<div class="{cls} details-product-option--select">{head}<div class="form-control form-control--flexible form-control--empty form-control--select"><input class="form-control__text" readonly type="text" tabindex="-1" aria-label="{t}"><select aria-label="{t}" class="form-control__select">' + ('' if o.get('defaultChoice') is not None and pre else '<option selected>Please choose</option>') + ''.join(f'<option value="{e(c["text"])}">{e(c["text"])}' + (f' (+£{c["priceModifier"]:,.2f})' if c.get('priceModifier') else '') + '</option>' for c in o['choices']) + '</select></div></div></div>'
pre = 'data-ddtv-model="pillow"' in d
(out / 'tv.js').write_text('window.__ddtvAllow=[%s];' % P['id'] + tv.replace(BASE, '')); d = d.replace(BASE, ''); name = P['name']
sim = {'productId': P['id'], 'name': name, 'base': P.get('price') or 0, 'options': [{'name': o['name'], 'preset': bool(pre and o['type'] != 'SIZE' and o.get('defaultChoice') is not None), 'choices': [{'text': c['text'], 'priceModifier': 0 if c.get('priceModifierType') == 'PERCENT' else c.get('priceModifier') or 0} for c in o['choices']]} for o in P['options']], 'tv': 'tv.js'}
first = next((n for n in names if n.endswith('.webp')), '')
t = (H / 'shop.template.html').read_text()
for a, b in (('{{OPTIONS}}', '\n'.join(map(opt, P['options']))), ('{{MAIN}}', first), ('{{NAME}}', e(name)), ('{{PID}}', str(P['id'])), ('{{TITLE}}', e(name)), ('{{SIM}}', json.dumps(sim, ensure_ascii=False).replace('<', '\\u003c')), ('{{DESC}}', d)): t = t.replace(a, b)
(out / 'index.html').write_text(t); print('preview', P['id'], out / 'index.html', len(names), 'media')
