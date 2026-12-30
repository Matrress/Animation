"""24 Dec 2026, owner's word: Bio Support and the two Partners models follow the Botanic body-weight table (48 / 49-83 / 84-114 / 115+ kg),
and Bio Comfort sends customers of 115 kg and over to Botanic Original Extra Firm. Counted edits; run after density.py.
Usage: python3 -I wording/weights-2.py <dir>"""
import re, sys
BO = 'https://divinedunlop.com/products/botanic-original-100-organic-latex-mattress-dunlop'
A = '<a href="%s" target="_blank" rel="noopener">Botanic Original in Extra Firm</a>' % BO
E = {
 '647618428': [('49–87 kg', '49–83 kg', 3), ('<li><strong>Firm</strong> – 88 kg and above – 85 kg/m³ · ILD 36</li>', '<li><strong>Firm</strong> – 84–114 kg – 85 kg/m³ · ILD 36</li>\n\t\t\t\t<li><strong>Extra Firm</strong> – 115 kg and over – 91 kg/m³ · ILD 43</li>', 1),
   ('88 kg and above.', '84–114 kg.', 2), ('<strong>85 kg/m³ · ILD 36</strong>', '<strong>85 kg/m³ · ILD 36</strong><br>For 115 kg and over, choose Extra Firm.', 2),
   ('Three Firmness Options', 'Four Firmness Options', 1), ('Soft, Medium and Firm are selected by', 'Soft, Medium, Firm and Extra Firm are selected by', 1)],
 '830495507': [('88–120 kg', '84–114 kg', 4), ('48–88 kg', '49–83 kg', 4), ('for the partner above 120 kg', 'for the partner of 115 kg and over', 2), ('+ above 120 kg', '+ 115 kg and over', 2)],
 '830537767': [('Recommended for persons up to 84 kg', 'Recommended for persons from 49 to 83 kg', 2), ('Recommended for persons from 84 to 115 kg', 'Recommended for persons from 84 to 114 kg', 2),
   ('is recommended for persons up to <strong>84 kg</strong>', 'is recommended for persons from <strong>49 to 83 kg</strong>', 1), ('<strong>84 to 120 kg</strong>', '<strong>84 to 114 kg</strong>', 1)],
 '644897086': [('<li><strong>Extra Firm (EF):</strong> Density of 91 kg/m³ (ILD 43) with two additional Coconut Coir layers, designed for individuals weighing 115 kg and over. Extra support for larger individuals, ensuring maximum support and durability for those who need a firmer, sturdier mattress.</li>',
   '<li><strong>115 kg and over:</strong> Bio Comfort is made in Soft, Medium and Firm. For this body weight we recommend ' + A + ' (91 kg/m³, ILD 43).</li>', 1),
   ('rel="noopener">Contact us</a>.</p></div></div>', 'rel="noopener">Contact us</a>. For 115 kg and over, we recommend ' + A + '.</p></div></div>', 1)],
}
for i, L in E.items():
    p = f'{sys.argv[1]}/{i}.desc.html'; t = open(p, newline='', encoding='utf8').read()
    if i == '647618428': t = re.sub(r'88 kg\s+and\s+above', '88 kg and above', t)
    for a, b, n in L:
        k = re.compile(r'\s+'.join(re.escape(w) for w in a.split(' '))); c = len(k.findall(t)); assert c == n, (i, a[:60], c); t = k.sub(lambda m: b, t)
    open(p, 'w', newline='', encoding='utf8').write(t); print(i, 'ok')
