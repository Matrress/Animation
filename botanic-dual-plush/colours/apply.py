#!/usr/bin/env python3
"""Botanic Dual Plush in the owner's colour system of 26 December 2026 (his drawing of the opening screen): soft mint ground, dark coffee, copper brown, sand and linen.
Colours only. No word, picture, size, place, button, logo or behaviour is touched; drawings (SVG) and the green "ready to order" helper keep their own colours.
python3 botanic-dual-plush/colours/apply.py <description.html> <tv.js> <out folder>   (before bridge/apply.py)   check: test/same-but-colour.cjs"""
import hashlib, pathlib, re, sys
GROUND, PANEL, COFFEE, SLATE, COPPER, SAND, LINEN, LINE, OFF, SOFT_TEXT = '#EFFFEC', '#FBFFFA', '#382F2A', '#37403E', '#79503E', '#D2B7A3', '#F1E7DC', '#E8E1DA', '#EAE5E1', '#6E5E56'   # the last: a little darker than the drawing's #81756D, so that small letters read well on the mint
NEW = {   # what was there -> the new system
 'F8F5F1': GROUND, '392F2B': COFFEE, '784E3D': COPPER, 'D6BCA7': SAND, 'F3E9DF': LINEN, 'EAD9CB': LINEN, 'ECE6E1': OFF, 'E9DFD6': LINE, '8F8580': '#857A74',
 '2C2A1E': COFFEE, '383626': COFFEE, '2F2D21': COFFEE, '3A3932': COFFEE, '34342D': COFFEE, '3B3727': COFFEE, '1C1B14': COFFEE, '2B4306': COFFEE, '2F4A12': COFFEE, '3E3B29': COFFEE,
 '4B4732': COPPER, '7E8027': COPPER, '6E8601': COPPER, '908C62': COPPER, '8A6A2E': COPPER, '5E5A44': SOFT_TEXT, '6A6650': SOFT_TEXT, '6A6530': SOFT_TEXT, '5C5943': SOFT_TEXT, '57523A': '#5C4A40', '47432F': '#4A3D36',
 'CACA4A': SAND, 'A7A93B': SAND, '9DBA2A': SAND, 'B8B499': SAND, '8E8A66': SAND, 'DDEB8A': LINEN, 'E6F29C': LINEN, 'EEF7B4': LINEN, 'E4F28F': LINEN,
 'F7F5E8': GROUND, 'F3F1E0': GROUND, 'FCFAF2': PANEL, 'FCFAF8': PANEL, 'FBF8EC': PANEL, 'FFFEF7': PANEL, 'FBFBED': PANEL, 'FEFEF6': PANEL, 'FBFBEF': PANEL, 'FBFAF7': PANEL,
 'D6D3BF': LINE, 'D9D2B4': LINE, 'D9D5B8': LINE, 'D6CFBC': LINE, 'CFCAA6': SAND, 'DCD8C2': LINE, 'E7E4CF': LINE, 'E4E1CF': OFF, 'DDD6C4': OFF, 'D9D6CF': LINE, 'EEEDE0': GROUND, 'EDE9CF': LINEN}
SEE = {'120,78,61': '121,80,62', '202,202,74': '210,183,163', '223,242,138': '241,231,220', '251,251,237': '251,255,250', '251,251,239': '251,255,250', '254,254,246': '251,255,250', '246,245,236': '251,255,250', '252,250,248': '251,255,250', '247,245,232': '241,231,220',
 '56,54,38': '56,47,42', '44,42,30': '56,47,42', '59,55,39': '56,47,42', '58,57,50': '56,47,42', '28,27,18': '56,47,42', '30,30,25': '56,47,42'}
def colours(s):
    s = re.sub(r'#([0-9a-fA-F]{6})\b', lambda m: NEW.get(m[1].upper(), m[0]), s)
    return re.sub(r'rgba\((\d+,\d+,\d+),', lambda m: 'rgba(%s,' % SEE.get(m[1], m[1]), s)
def once(s, a, b): assert s.count(a) >= 1, a; return s.replace(a, b)
def tv(js):
    keep = []   # the drawings wait outside
    js = re.sub(r'(?:stroke|fill)=\\?"#[0-9a-fA-F]{3,6}\\?"', lambda m: keep.append(m[0]) or '\0%d\0' % (len(keep) - 1), js)
    js = js.replace("solid #A7A93B!important;background:#A7A93B!important;color:#FFFFFF", "solid #784E3D!important;background:#784E3D!important;color:#FFFFFF").replace('border-color:#4B4732!important', 'border-color:#392F2B!important').replace('{background:#4B4732!important', '{background:#392F2B!important')
    js = colours(js)
    js = once(js, '.v3{--w:#fff;', '.v3{--w:%s;' % PANEL)
    for sel, to in (('.hd', 'var(--bg)'), ('.ovm', 'var(--bg)'), ('.rt', '#fff')):   # header and opening on the ground, the selection card white
        js, n = re.subn(r'(?<=[}"])(%s\{[^{}]*?background:)var\(--w\)' % re.escape(sel), lambda m: m[1] + to, js); assert n == 1, (sel, n)
    js, n = re.subn(r'(\.oband\{[^{}]*?background:)var\(--text\)', r'\1linear-gradient(90deg,var(--text) 72%,' + SLATE + ')', js); assert n == 1, n
    return re.sub('\0(\\d+)\0', lambda m: keep[int(m[1])], js)
def page(d):
    d = d.replace('linear-gradient(160deg,#383626,#2C2A1E)', 'linear-gradient(160deg,%s,%s)' % (COFFEE, SLATE)).replace('linear-gradient(165deg,#4B4732,#3E3B29)', 'linear-gradient(165deg,#4A3D36,%s)' % COFFEE)
    d = re.sub(r'(form-control__button:hover\{[^}]*?)#4B4732([^}]*?)#4B4732', r'\1%s\2%s' % (COFFEE, COFFEE), d)
    d = re.sub(r'(<style[^>]*>)([\s\S]*?)(</style>)', lambda m: m[1] + colours(m[2]) + m[3], d)
    d = re.sub(r'(?<= style=")[^"]*', lambda m: colours(m[0]), d)
    # lines that stood dark on dark (weights and stones on the mixes, the covers' second line, the band, the steps to the bag): only their colour
    fix = '#bdp-top#bdp-top.dd-std .bdp-cosmos .dd-c :is(.k-kg,.k-st){color:%s!important}#bdp-top#bdp-top.dd-std :is(.bdp-band,.bdp-flow li){color:%s!important}#bdp-top#bdp-top.dd-std .bdp-yt__p{color:%s!important}' % (SAND, PANEL, COFFEE)
    i = d.index('</style>'); return d[:i] + fix + d[i:]
if __name__ == '__main__':
    desc, js, out = sys.argv[1:4]; out = pathlib.Path(out); out.mkdir(parents=True, exist_ok=True); d, j = pathlib.Path(desc).read_text(), tv(pathlib.Path(js).read_text())
    old = pathlib.Path(js).name; name = re.sub(r'-[0-9a-f]{20}\.js$', '-%s.js' % hashlib.sha256(j.encode()).hexdigest()[:20], old); assert old in d
    (out / name).write_text(j); (out / '775209252.html').write_text(page(d).replace(old, name)); print('colours', name, len(page(d)))
