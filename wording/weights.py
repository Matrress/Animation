"""24 Dec 2026, owner's word: the old body weights in the Bio Comfort and Botanic Original texts follow the Botanic table
(up to 48 / 49-83 / 84-114 / 115+ kg). Counted replacements on the live descriptions; densities in kg per cubic metre are not touched.
Run on later builds of these two pages until their sources carry it. Usage: python3 -I wording/weights.py <dir>"""
import sys
E = {'644897086': [
 ('Soft up to ~47 kg', 'Soft up to 48 kg', 2), ('Medium 47–88 kg', 'Medium 49–83 kg', 2), ('Firm 85–120 kg', 'Firm 84–114 kg', 2),
 ('Soft — up to ~47 kg', 'Soft — up to 48 kg', 1), ('lighter bodies up to approximately 47 kg', 'lighter bodies up to approximately 48 kg', 1),
 ('Medium — 47–88 kg', 'Medium — 49–83 kg', 1), ('Firm — 85–120 kg', 'Firm — 84–114 kg', 1),
 ('weighing between 47 kg and 88 kg', 'weighing between 49 kg and 83 kg', 1), ('individuals between 88 kg and 110 kg', 'individuals between 84 kg and 114 kg', 1),
 ('designed for individuals weighing over 120 kg', 'designed for individuals weighing 115 kg and over', 1)],
 '831592302': [('<p class="k-kg">83 – 114 kg</p>', '<p class="k-kg">84 – 114 kg</p>', 1), ('<p class="k-st">up to 7.5 st</p>', '<p class="k-st">up to 7.6 st</p>', 1)]}
for i, L in E.items():
    f = f'{sys.argv[1]}/{i}.desc.html'; t = open(f, newline='').read()
    for a, b, n in L:
        assert t.count(a) == n, (i, a, t.count(a)); t = t.replace(a, b)
    open(f, 'w', newline='').write(t); print(i, sum(n for *_, n in L), 'replacements')
