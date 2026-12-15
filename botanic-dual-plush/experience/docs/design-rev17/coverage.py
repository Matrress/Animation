import re, json, sys
txt = open(sys.argv[1]).read()
o_part, d_part = txt.split('Dual_Plush_Explore.pdf')
def parse(block):
    groups = []; cur = None
    for line in block.splitlines():
        if not line.strip() or line.startswith('Botanic_Explore') or line.startswith('Gallery'): continue
        if not line.startswith('  '):
            cur = [line.strip(), []]; groups.append(cur); continue
        m = re.match(r'\s+(.+?)\s+\|\s+Quick (\d+)\s+\|\s+Full (.+)$', line)
        if m:
            parts = [re.sub(r'^\d+\s+', '', p.strip()) for p in m.group(3).split('/')]
            fp = re.findall(r'(\d+)\s', m.group(3) + ' ')
            cur[1].append({'q': m.group(1).strip(), 'qp': int(m.group(2)), 'fp': [int(x) for x in fp], 'parts': parts})
    return [g for g in groups if g[1]]
O = parse(o_part); D = parse(d_part)
print(sum(len(g[1]) for g in O), sum(len(g[1]) for g in D))
# assets: our real files (O = Original gallery number, D = Dual Plush gallery number, F = film, W = drawing)
OA = {'Discover': 'O01 Inside / O02 Bedroom · film: presentation loop', 'Comfort': 'O03 How the body settles', 'Benefits': 'O10 Natural Dunlop latex · film: milk to foam',
      'Support': 'O06 / O08 resting photos', 'Adaptation': 'O03 / O04 adjustable · film: elasticity, adjustable bed', '7-Zone': 'O07 Seven zones · film: 7-zone', 'Ventilation': 'O12 Ventilation channels · film: airflow',
      'Hypoallergenic': 'O09 Zip and core / O11 Washable cover', 'Certifications': 'film: durability test · certificate logos (to confirm)', 'Warranty': 'drawn measurement diagram', 'Delivery · 20 days': 'drawn stages · O01'}
OS = {('Comfort', 'Latex behaviour'): 'Q: O02 · F part 3: O03, O06', ('Hypoallergenic', 'Zip and washing'): 'Q: O07 · F: O08', ('Warranty', 'Conditions'): 'F: O09', ('Adaptation', 'Elasticity'): 'R1 before/after'}
OSEL = {'Custom made': 'Select & Buy: all four choices', 'Who it is for': 'Firmness', 'How density works': 'Firmness', 'Zip and washing': 'Cover · gallery O09', 'Covers and warranty': 'Cover', 'Conditions': 'Depth (row for your depth)', 'Latex behaviour': 'Gallery O03', 'Adjustable beds': 'Gallery O04', 'Zone map': 'Gallery O07', 'Airflow': 'Gallery O12', 'Origin': 'Gallery O10', 'Elasticity': 'Gallery O03'}
DA = {'Why Dual Plush?': 'D02 Under the covers / D03 Comfort and support · drawings', 'Discover': 'D01 Complete system / D06 Lake · film: main loop', 'Comfort': 'D03 Comfort and support', 'Benefits': 'D08 Perforated latex · film: milk to foam',
      'Support': 'D02 Under the covers · drawn stacks', 'Adaptation': 'D09 Elastic topper / D10 Adjustable · film: elasticity', '7-Zone': 'D11 Seven zones · film: 7-zone', 'Ventilation': 'D12 Channels · film: airflow', 'Hypoallergenic': 'D05 Lifting the topper · cover textures',
      'Quality': 'D13 Complete profile · drawn measurement · certificate logos', 'Delivery · 20 days': 'drawn stages · D01', 'Selection guide': 'owner drawings (two covers / one cover) · drawn stacks · D05'}
DS = {('Ventilation', 'Dual Plush airflow'): 'Q: D02 · F1: D03 · F2: D04', ('Selection guide', 'One cover or two?'): 'Q: D05 · F: D06 · R2', ('Selection guide', 'How the mix works'): 'D08 (from the choice)'}
DSEL = {'Why depth matters': 'Depth', 'How the mix works': 'Firmness mix', 'Two related firmnesses': 'Firmness mix', 'What firmness means': 'Firmness mix', 'One cover or two?': 'Covers · finish · gallery D05', 'Covers and depth': 'Depth + Covers', 'Zip and washing': 'Covers · fabric', 'Cover system': 'Covers · fabric', 'Your weight decides': 'Firmness mix', 'Confidence': 'Firmness mix', 'Adapt your comfort': 'Covers · finish', 'Custom made': 'all four steps', 'Dual Plush airflow': 'Covers · finish · gallery D12', 'Dual Plush care': 'Covers', 'Covers and warranty': 'Covers', 'Warranty conditions': 'Depth', 'Two close firmnesses': 'Firmness mix', 'Original or Dual Plush?': 'link to the other model'}
UNV = {'Certifications', 'Three plants in Europe', 'Where it is made', 'Warranty + gift', 'Certificates & standards', 'Origin & manufacturing', 'Warranty & durability', 'Delivery journey', 'Proven benefits', 'Hygiene and allergies', 'Realistic picture', 'What we claim'}
def rows(groups, A, S, SEL, model):
    out = []
    for g, subs in groups:
        for i, s in enumerate(subs):
            k = (g, s['q'])
            status = 'Illustrated' if k in S else ('Unverified' if s['q'] in UNV else 'Mapped')
            out.append({'g': g, 'n': chr(65 + i) if g != 'Selection guide' else str(i + 1), 'q': s['q'], 'qp': s['qp'], 'parts': s['parts'], 'fp': s['fp'], 'asset': A.get(g, ''), 'link': SEL.get(s['q'], ''), 'screen': S.get(k, ''), 'status': status})
    return out
json.dump({'o': rows(O, OA, OS, OSEL, 'o'), 'd': rows(D, DA, DS, DSEL, 'd')}, open(sys.argv[2], 'w'), indent=0)
