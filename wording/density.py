"""Owner's standard, 24 Dec 2026, for the single mattresses and toppers (latex density and ILD per firmness):
Soft 65 kg/m3, ILD 20 | Medium 75, 28 | Firm 85, 36 | Extra Firm 91, 43.
Counted edits on the live descriptions. Usage: python3 -I wording/density.py <dir>
Ambient (644710849) is NOT here: its page is built on a lighter core (55/65/72) compared with Botanic Original."""
import re, sys
D = {'Soft': (65, 20), 'Medium': (75, 28), 'Firm': (85, 36), 'Extra Firm': (91, 43)}
s = lambda k: '%d kg/m³ · ILD %d' % D[k]
def one(t, a, b, n=1):
    assert t.count(a) == n, (a[:90], t.count(a)); return t.replace(a, b)
def cards(t, names):
    for k in names:                      # firmness cards: name, body weight, stones -> the latex line closes the figures
        t, n = re.subn(r'(<p class="k-name">%s</p><p class="k-kg">[^<]*</p>(?:<p class="k-st">[^<]*</p>)?)' % k, lambda m: m[1] + '<p class="k-st">%s</p>' % s(k).replace('ILD ', 'ILD\u00a0'), t); assert n == 1, (k, n)
    return t
def botanic(t): return cards(t, D)
def bio(t):
    t = cards(t, ('Soft', 'Medium', 'Firm'))
    for k, tag, old in (('Soft', 'S', '63 kg per cubic meter'), ('Medium', 'M', '75 kg per cubic meter'), ('Firm', 'F', '83 kg per cubic meter'), ('Extra Firm', 'EF', '83 kg per cubic meter')):
        h = '<strong>%s (%s):</strong> Density of ' % (k, tag); t = one(t, h + old, h + '%d kg/m³ (ILD %d)' % D[k])
    return t
def support(t):
    for k in ('Soft', 'Medium', 'Firm'):
        t, n = re.subn(r'(<h5>%s</h5>\s*<p>[^<]*?)(\s*</p>)' % k, lambda m: m[1] + '<br><strong>%s</strong>' % s(k) + m[2], t); assert n == 1, (k, n)
        t, n = re.subn(r'(<div class="bst-cube soft">\s*<h3>%s</h3>\s*<p>[^<]*?)(\s*</p>)' % k, lambda m: m[1] + '<br><strong>%s</strong>' % s(k) + m[2], t); assert n == 1, (k, n)
        t, n = re.subn(r'(<li><strong>%s</strong> – [^<]*)(</li>)' % k, lambda m: m[1] + ' – ' + s(k) + m[2], t); assert n == 1, (k, n)
    return t
def partner(t):
    for a, b in (('Medium', 'Firm'), ('Medium', 'Extra Firm'), ('Firm', 'Extra Firm')):
        t, n = re.subn(r'(<h4>%s \+ %s</h4>.*?<div class="pmx-combo-copy">[^<]*?)(\s*</div>)' % (a, b), lambda m: m[1] + '<br><strong>%s: %s<br>%s: %s</strong>' % (a, s(a), b, s(b)) + m[2], t, count=1, flags=re.S); assert n == 1, (a, b)
    return t
def topper(t):
    t = one(t, '<p class="ptv5-stext">Recommended for persons up to 84 kg</p>', '<p class="ptv5-stext">Recommended for persons up to 84 kg</p><p class="ptv5-stext">%s</p>' % s('Medium'))
    t, n = re.subn(r'(<p class="ptv5-stext"[^>]*>Recommended for persons from 84 to 115 kg</p>)', lambda m: m[1] + '<p class="ptv5-stext">%s</p>' % s('Firm'), t); assert n == 1
    return t
if __name__ == '__main__':
    for i, f in {'831592302': botanic, '644897086': bio, '647618428': support, '830495507': partner, '830537767': topper}.items():
        p = f'{sys.argv[1]}/{i}.desc.html'; o = open(p, newline='', encoding='utf8').read(); t = f(o)
        open(p, 'w', newline='', encoding='utf8').write(t); print(i, 'ILD added', t.count('ILD') - o.count('ILD'))
