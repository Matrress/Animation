#!/usr/bin/env python3
"""The shop galleries: what is added after a short alt text (the old words stay in front). A text that broke off in the middle of a word is finished first (it starts with '~').
Usage: python3 -I alt-texts/gallery.py <product.json from ecwid_get_product>  -> {"imageAlts": {...}} for ecwid_catalog_manage"""
import json, re, sys
CORE = ', open cell natural latex foam with high elasticity and breathability for a natural latex '
G = {
 644710849: {18: ', Ambient 100% natural latex mattress with a quilted cover in a bright bedroom, seven comfort zones, custom made in UK and EU sizes',
  15: ' Seven body support zones from head to ankle on an Ambient Dunlop latex mattress', 19: ', Ambient 100% natural Dunlop latex mattress on an upholstered bed beside a window',
  17: '~ed comfort, shown with four washable quilted covers: natural cotton, cotton and wool, aloe vera cotton, and cashmere with silver ions', 20: ', woman sleeping on her side on the Ambient natural latex mattress core with seven zones, seen from behind',
  21: ', side sleeper on the Ambient 100% natural Dunlop latex mattress core with a natural latex pillow', 16: ', flexible Dunlop latex mattress core on an electric adjustable bed base',
  22: CORE + 'mattress core', 23: ', 100% natural Dunlop latex mattress with a removable, washable quilted cover'},
 644846882: {0: ', extra firm natural Dunlop latex mattress with coconut coir, custom made in UK and EU sizes', 13: ', a reversible extra firm mattress of natural latex and coconut coir', 15: ', the breathable core of an extra firm natural latex mattress',
  19: ', extra firm natural Dunlop latex mattress with coconut coir', 20: ', firm natural mattress with a level sleeping surface and a washable quilted cover', 17: ', the natural materials of an extra firm orthopaedic mattress',
  10: '~leep, shown with four washable quilted covers: natural cotton, cotton and wool, aloe vera cotton, and cashmere with silver ions', 18: ', inside an extra firm 100% natural Dunlop latex mattress'},
 644897086: {0: ', a woman resting on a floating Bio Comfort mattress above its latex capsules', 36: ' Bio Comfort latex mattress with Soft, Medium and Firm options'},
 644988233: {0: ', a two-layer natural Dunlop latex mattress topper with seven comfort zones', 20: '~and 14 cm, Bio Support Dual mattress topper with Soft over Medium or Medium over Firm', 4: ', a dual firmness natural latex mattress topper with two separate layers',
  17: ', flexible perforated Dunlop latex foam sheet folded over to show its open ventilation holes', 18: '~ wool, aloe vera cotton, and cashmere with silver ions', 5: ' Two flexible Dunlop latex layers with seven body support zones', 19: CORE + 'mattress topper'},
 647618428: {0: ', a 100% natural Dunlop latex mattress topper to refresh an existing mattress', 30: ', Bio Support natural Dunlop latex mattress topper with seven zones in Soft, Medium and Firm', 26: ', quilted latex topper lying on an upholstered bed beside a list of its features',
  25: ', Bio Support topper in 8, 10, 12 and 14 cm depths with Soft, Medium and Firm options', 24: ', four washable quilted covers for a natural latex topper: natural cotton, cotton and wool, aloe vera cotton, and cashmere with silver ions',
  27: ', corner of a quilted natural latex mattress topper on a bed', 14: ', sheets of perforated Dunlop latex foam folded over', 15: ', perforated natural Dunlop latex foam bending to show its elasticity and ventilation holes', 28: CORE + 'mattress topper',
  3: ' from shoulders to hips, a 100% natural Dunlop latex mattress topper', 4: ', 100% natural Dunlop latex mattress topper, custom made in UK and EU sizes', 16: ', perforated Dunlop latex sheet rolled back at one end',
  17: ', folded sheets of perforated Dunlop latex foam on a quilted mattress', 22: ', perforated Dunlop latex sheet folded over to show its thickness and ventilation holes', 20: ', close view of the ventilation holes that change in size from zone to zone', 21: ', thick perforated Dunlop latex foam folded over',
  13: ', certificates for the materials and production: OEKO-TEX Standard 100, ISO 14001, ISO 9001, Global Recycled Standard'},
 775209252: {0: '~nomic support, Botanic Dual Plush organic latex mattress and latex topper with two combined firmnesses, cover cut back to show the core'},
 775209253: {0: ', a woman resting on a floating Bio Comfort Dual Plush mattress and topper above its latex capsules', 36: ', Bio Comfort Dual Plush natural latex mattress and topper on a wooden terrace by a lake at sunset',
  34: '~mfort, shown with four washable quilted covers: natural cotton, cotton and wool, aloe vera cotton, and cashmere with silver ions'},
 830495507: {0: ', a natural latex mattress for couples with different firmness on each side', 11: ', a split firmness natural latex mattress for couples', 9: ', a natural latex mattress for couples who need two different firmnesses', 10: ', a dual firmness mattress for couples in double, king and super king sizes',
  1: ', two natural latex mattresses and one full-width topper', 2: ', a natural latex mattress for couples with a separate firmness for each sleeper', 4: ', a dual firmness natural latex mattress for couples', 5: ', all quilted, removable and washable', 12: CORE + 'mattress for couples', 13: ', a natural latex mattress for couples with two firmnesses'},
 830537767: {0: ', a natural latex mattress topper for couples with two firmnesses', 9: ', a split firmness natural latex mattress topper for couples', 3: ', a dual firmness natural latex mattress topper for couples', 5: ', a natural latex mattress topper for couples with a different firmness on each side, custom made in UK and EU sizes',
  6: ', a natural latex mattress topper for couples', 7: ', a dual firmness natural latex mattress topper for couples', 1: ', a natural latex mattress topper for couples', 8: CORE + 'mattress topper for couples'},
 831592302: {0: ', Botanic Original 100% organic Dunlop latex mattress with its quilted cover cut back to show the perforated seven-zone core'},
 876311857: {0: ', resting on the Baby and Junior 100% natural Dunlop latex mattress', 1: ', 100% natural Dunlop latex mattress for cots and children’s beds with a washable cover', 2: ' of a breathable children’s mattress', 3: ', 100% natural Dunlop latex mattresses for cots and children’s beds'},
}


def alts(p):
    out, have = {}, {int(x['id']): (x.get('alt') or {}).get('main') or '' for x in p['media']['images']}
    for i, add in G[p['id']].items():
        old = have[i]
        if len(old) >= 140: sys.exit('%s #%s has a new text already' % (p['id'], i))
        old = old.replace('Improve yiyr bed', 'Improve your bed')   # the one spelling slip in the old texts
        o = old if add[0] == '~' else old.strip()
        if add.startswith('~and 14'): o = o.rstrip() + ' '
        new = o.lstrip() + add[1:] if add[0] == '~' else (o.rstrip(' .,') if add[0] == ',' else o.rstrip(' .') + ('.' if add.lstrip()[0].isupper() else '')) + add
        new = re.sub(r'\s+', ' ', new).strip()
        if len(new) > 480 or re.sub(r'\s+', ' ', old).strip(' .') not in new: sys.exit('text %s' % i)
        out[str(i)] = new
    return out


if __name__ == '__main__':
    print(json.dumps({'imageAlts': alts(json.load(open(sys.argv[1]))['product'])}, ensure_ascii=False))
