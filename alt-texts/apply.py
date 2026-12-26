#!/usr/bin/env python3
"""Longer, natural alt texts for the pictures of a finished description. Every old text stays word for word; a short one is continued with what the picture
shows and what the product is, in the words people search with. A picture that already has 110 characters or more is left as it is.
Usage: python3 -I alt-texts/apply.py <key> <description in> <description out>"""
import re, sys
PRODUCT = {
    'ambient': 'Ambient 100% natural Dunlop latex mattress', 'baby': 'Baby & Junior 100% natural latex mattress for cots and children\'s beds',
    'botanic': 'Botanic Original 100% organic Dunlop latex mattress', 'botanic-dual-plush': 'Botanic Dual Plush organic latex mattress with a separate latex topper',
    'orthopaedic': 'Orthopaedic extra firm natural latex mattress with coconut coir', 'partners': 'Partners natural latex mattress for couples with two firmnesses',
    'partners-topper': 'Partners natural latex topper for couples with two firmnesses', 'bio-support': 'Bio Support 100% natural Dunlop latex mattress topper',
    'bio-support-dual': 'Bio Support Dual two-layer natural Dunlop latex mattress topper', 'bio-comfort': 'Bio Comfort natural latex mattress',
    'bio-comfort-dual-plush': 'Bio Comfort Dual Plush natural latex mattress and topper'}
# what the picture shows, by the first six signs of its file (or by its name)
SHOW = {
    # covers
    '40cb4d': 'soft natural cotton for the quilted, removable and washable cover of the {P}', '82dcaa': 'natural cotton on one side and natural wool on the other for the quilted, washable cover of the {P}',
    '9034a5': 'light quilted fabric for the removable and washable cover of the {P}', '23d20c': 'soft quilted fabric for the removable and washable cover of the {P}',
    'e2d3c5': 'soft natural fabric for the quilted, removable and washable cover of the {P}', 'cb11cb': 'two-sided natural fabric for the quilted, washable cover of the {P}',
    '0562e1': 'light quilted fabric for the removable and washable cover of the {P}', 'cda95f': 'soft quilted fabric for the removable and washable cover of the {P}',
    'natural-cotton': 'soft fabric for the quilted, removable cover of the {P}', 'cotton-wool': 'natural two-sided fabric for the quilted, removable cover of the {P}',
    'aloe-vera': 'light quilted fabric for the removable cover of the {P}', 'cashmere-silver': 'soft quilted fabric for the removable cover of the {P}',
    '39c917': 'removable quilted cover of the {P}', '27c11c': 'two-sided removable cover of the {P}', '9ec929': 'soft quilted cover of the {P}', 'bacc98': 'light quilted cover of the {P}',
    # shared
    '3740f5': 'the raw material of the {P}', '9202ac': 'the raw material of every 100% natural Dunlop latex mattress and topper', '138d42': 'the raw material of the {P}',
    '48cf4e': 'natural latex foam pillow with ventilation holes, to match a natural latex mattress', '9b81ba': 'the seven-zone core follows the shoulder and the hip of a side sleeper', '1ece01': 'the seven-zone core supports the waist and follows the shoulder and the hip',
    'a61b13': 'with the open cell structure and the vertical ventilation channels of a 100% natural Dunlop latex mattress core', 'f4c12b': 'with the open cell structure and the vertical ventilation channels of a 100% natural Dunlop latex mattress core',
    '31b17a': 'open cell natural Dunlop latex foam for a breathable baby and children\'s mattress',
    # Ambient
    '2503b4': 'seven-zone {P}, custom made to order in UK and EU sizes', 'bb6e23': 'removable, washable quilted cover of the {P}', 'a0783e': 'finished {P} in a bright bedroom', '39bb42': 'holes of different sizes make the seven comfort zones of the {P}',
    'a903d0': 'depths of the {P} with its seven-zone latex core and quilted cover', 'dac338': 'removable, washable cover of the {P}', 'be7bb2': 'ventilation channels of a breathable seven-zone natural latex mattress core', '7c67a2': 'flexible natural latex mattress core suitable for an adjustable bed',
    '68d727': '{P}', '080d19': '{P}', '0a5f59': '{P}',
    # Orthopaedic
    '6ab054': 'open layers of the {P}: quilted cover, natural Dunlop latex and sheets of coconut coir', '69b896': 'perforated natural Dunlop latex over a dense layer of coconut coir in the {P}', '18adbc': 'sheets of natural coconut coir beside an open coconut, the firm layer inside the {P}',
    '443783': '17, 20 and 25 cm depths of the {P} in cross-section', '386979': 'cross-section of the {P} with natural latex and five coconut coir layers', 'ffcfa3': 'cross-section of the 20 cm {P} with natural latex and five coconut coir layers', '0e175f': 'cross-section of the 25 cm {P} with two coconut coir sections between natural latex',
    '885eae': 'woman lying on her side on the {P} above a diagram of seven support zones from head to ankle', '5e24da': 'seven-zone perforated natural Dunlop latex sheet on coconut coir, the breathable core of the {P}', 'acbcb8': 'cross-section of the 25 cm {P} in its quilted, washable cover',
    '771ab2': 'two usable firm sides of the {P} with coconut coir and natural Dunlop latex', 'fc8524': 'two usable firm sides of the {P} with coconut coir and natural Dunlop latex', '95bebb': 'two usable firm sides of the {P} with coconut coir and natural Dunlop latex', 'f6064c': 'cross-sections with 4 cm of extra firm natural latex above the coconut coir', '87b79b': 'cross-sections with more extra firm natural latex above the coconut coir',
    # toppers
    '52ae67': '{P} that refreshes an existing mattress', '4f5fc3': 'two separate layers of natural Dunlop latex with vertical ventilation channels in the {P}', 'db39de': 'two natural Dunlop latex layers of the {P}, chosen in the same or a different firmness', 'e29b10': 'elastic open cell Dunlop latex foam with vertical ventilation channels in the {P}', 'b1f984': 'flexible, breathable open cell Dunlop latex foam of the {P}', 'a7e507': 'flexible, breathable Dunlop latex foam of the {P}',
    'f51557': 'seven comfort zones of the {P} for shoulders, waist and hips', '132fc1': 'cross-section of the {P}: two latex layers in one quilted cover', 'eed9aa': '{P} with two latex layers in one quilted cover', '6ea0c8': '{P}, custom made in UK and EU sizes', '5ed91a': '{P}, custom made in UK and EU sizes', '76d500': '{P} with seven comfort zones and ventilation holes', '625920': 'breathable perforated core of the {P}',
    '9a7206': 'elastic, breathable open cell foam of the {P}', 'cfb82d': 'flexible, breathable layer of the {P}', 'd05059': '{P}', '6d6cf8': '{P}', '574efa': '{P}', '1c5622': '{P}', '3bdf53': 'cross-section of the {P} with its quilted cover', '46c6c5': '{P} to suit the mattress beneath',
    '96135d': '{P}, a Firm and a Medium side beneath one full-width layer', '914d50': '{P} for a double, king or super king bed', 'fbfedd': '{P} with two cores and one shared layer', '7ae80d': 'elastic, breathable open cell foam of the {P}', '94df93': '{P} with two cores and one shared layer',
    # Botanic Dual Plush
    'ea8185': 'finished {P} in its quilted cover', 'fe2006': '{P} in matching quilted covers', '036aa3': 'elastic, breathable Dunlop latex foam used in the {P}', 'cc8f46': 'flexible seven-zone Dunlop latex foam of the {P}', 'ee02f6': '{P} in matching quilted covers',
    # Partners mattress
    '85c562': 'two separate natural latex cores and one full-width topper in the {P}', '098f58': 'one shared natural latex topper over a Firm and a Medium side in the {P}', '13125f': '{P} with a separate core for each sleeper', '464b94': '{P} with one full-width topper', '8535ff': '{P}, individual support on each side of the bed',
    # Botanic Original
    'bc5379': '{P} with seven comfort zones', '746301': 'finished {P} in its quilted cover', 'a60d9f': 'side sleeper on the {P} with seven support zones', '5d6809': 'flexible {P} for an adjustable bed', 'ff0376': 'side, back and front sleeping positions on the {P}', '475131': '{P} with head, shoulder, back, pelvic, knee, leg and ankle zones', 'aceaf1': '{P} with its quilted cover folded back', 'fb84b2': '{P} with a removable quilted cover', '548042': '100% natural Dunlop latex mattress and natural latex pillow', '550959': 'seven-zone {P} for side sleepers',
    '470674': '{P}',
    # Baby
    '0c5e4c': 'removable, washable cover of the {P}', '1679c3': 'removable, washable cover of the {P}', '52c0a9': '{P} with a one-piece natural latex core', '70b6b6': '{P} with ventilation holes and a washable cover', '94b334': 'custom made for cots and children\'s beds', '9ff05d': '{P} in a quilted cotton cover', 'ebfa20': 'breathable open cell Dunlop latex foam of the {P}',
    # Bio Comfort Dual Plush (little room in the description, so short)
    '02e57e': 'sea star, octopus and honeycomb beside the natural latex capsules', '2dc3c3': 'close view of a latex capsule with its breathing channel', '499bc3': 'seven support zones of a natural latex mattress, head to ankle', '4eac49': 'seven support zones of a natural latex mattress, head to ankle', '706b05': 'seven support zones of a natural latex mattress, head to ankle',
    '4eeecd': 'field of natural latex capsules in the mattress core', '5bcb52': 'perforated latex topper beside the capsule latex core', '6b54d5': '{P}, custom made sizes', '715a67': 'one natural latex capsule beside the whole capsule core', '73ef7d': 'corner of the {P} in grey quilted covers', '77e1f3': '{P} by a lake',
    '9b77f5': 'natural honeycomb pattern', '9ce8ac': 'latex capsules respond where the body rests', 'c899a6': 'latex capsules respond where the body rests', 'a1ff49': 'natural latex capsules with breathing channels', 'b19350': 'natural latex capsules with breathing channels', 'dd2211': 'latex topper on the latex mattress in quilted covers', 'f3619d': 'side sleeper on a natural latex mattress', 'fb9308': 'flexible rim of a natural latex capsule', '0a53aa': 'natural latex capsule beside the capsule core',
    'IMG_2105': 'three natural latex capsules beside the capsule core of the mattress', 'IMG_2125': 'natural latex mattress support from head to ankle', 'IMG_9067': 'natural latex mattress and topper certificates: OEKO-TEX Standard 100, ISO 9001, ISO 14001',
}
# Look Inside: the parts of the drawing that comes apart
TOP, WALL, TRAY = 'Quilted top of the removable cover', 'Quilted side of the removable cover', 'Base and sides of the quilted cover'
INSIDE = {'fa674a': TOP, '335913': TOP, '2fe653': TOP, '467468': 'Seven-zone natural latex core with ventilation holes', '2de565': 'Seven-zone natural latex core with ventilation holes', 'c9d497': None,
          '6ca0a9': 'Perforated seven-zone natural latex core', '8b1a75': 'Extra Firm perforated natural Dunlop latex layer', '8ffd0a': 'Thin layer of perforated natural Dunlop latex', '7f13bf': 'Upper layer of Extra Firm perforated natural Dunlop latex', '6d9ae7': 'Layer of natural coconut coir', '815f01': 'Thick layer of natural coconut coir',
          '2e8419': 'Natural latex capsule core', 'c103ca': 'One of two separate layers of perforated natural Dunlop latex', '538652': 'Two natural latex cores side by side, one firmness for each sleeper', '38610e': 'Shared full-width layer of perforated natural latex', 'ed6e78': 'Perforated seven-zone natural latex topper',
          '9753e8': WALL, 'c1b901': WALL, '736e25': WALL, '50988e': WALL, '665ea5': WALL, '71c75a': WALL, 'e62ee5': WALL, '902dbb': WALL}
MIN, short = 110, {'bio-comfort'}


def ident(src):
    f = src.rsplit('/', 1)[-1]
    m = re.search(r'-([0-9a-f]{6})[0-9a-f]{6,}\.', f) or re.match(r'(IMG_\d+)', f)
    return m[1] if m else re.sub(r'-cover-texture.*', '', f).replace('-viscose', '').replace('-ions', '').replace('aloe-vera-cotton', 'aloe-vera')[:20] if not f[0].isdigit() else f[:6]


def run(key, d):
    P, miss = PRODUCT[key], set()
    if key in short:   # this description is close to the shop's limit: one decimal less in the places of the labels makes room (under half a pixel)
        d = re.sub(r'style="[^"]*"', lambda m: re.sub(r'(\d\.\d)\d(?=%|cqw)', r'\1', m[0]), d)

    def one(m):
        t = m[0]; src = re.search(r'src="([^"]*)"', t)[1]; a = re.search(r'alt="([^"]*)"', t); old = a[1] if a else ''; i = ident(src)
        if 'inside-' in src:
            if old: return t
            new = (INSIDE.get(i) or TRAY) + ' of the ' + P
        else:
            if len(old) >= MIN or key in short: return t
            k = i if i in SHOW else next((x for x in SHOW if i.startswith(x)), None)
            if not k and key == 'bio-comfort-dual-plush': miss.add(src.rsplit('/', 1)[-1] + ' | ' + old); return t   # little room, and these texts already name the product
            new = old.rstrip(' .') + ', ' + SHOW.get(k, '{P}').replace('{P}', P)
        new = new.replace('with coconut coir with coconut coir and natural', 'with coconut coir and natural').replace('with coconut coir with', 'with coconut coir, showing').replace('two firmnesses with', 'two firmnesses, with').replace('two firmnesses for', 'two firmnesses, for')
        new = new.replace('&amp;', '&').replace("'", '’')
        return t.replace('alt="' + old + '"', 'alt="' + new + '"') if a else t.replace('<img ', '<img alt="' + new + '" ', 1)
    out = re.sub(r'<img[^>]*>', one, d)
    strip = lambda s: re.sub(r' alt="[^"]*"', '', s)
    if key not in short and strip(out) != strip(d): sys.exit('something else changed')
    olds, news = [re.findall(r'<img[^>]*? alt="([^"]*)"', x) for x in (d, out)]
    if len(olds) != len(news) or any(not n.startswith(o.rstrip(' .').replace("'", '’')) and not n.startswith(o.rstrip(' .')) for o, n in zip(olds, news)): sys.exit('an old text was lost')
    return out, miss, sum(o != n for o, n in zip(olds, news)), len(news)


if __name__ == '__main__':
    key, i, o = sys.argv[1:4]
    out, miss, n, all_ = run(key, open(i, encoding='utf8').read())
    if len(out) > 250000: sys.exit('%s: %d characters, over the limit' % (key, len(out)))
    open(o, 'w', encoding='utf8').write(out)
    print(key, 'alt texts longer:', n, 'of', all_, '| characters', len(out), *(['| not described: ' + m for m in sorted(miss)]))
