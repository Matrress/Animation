#!/usr/bin/env bash
# A finished language folder (or the English input folder) in the simulated shop: bash i18n/tools/preview.sh <folder> <out folder>
# Makes <out>/tv (computer) and <out>/phone. The shop's own words are changed on purpose, so nothing can lean on "Add to Bag" or "Please choose". No server, no bag, no order.
set -euo pipefail; H=$(cd "$(dirname "$0")/../.." && pwd); D=$(cd "$1" && pwd); O=$2; mkdir -p "$O"; O=$(cd "$O" && pwd)
python3 -I - "$D" "$O" "$H" <<'P'
import json, re, subprocess, sys, pathlib
D, O, H = map(pathlib.Path, sys.argv[1:]); p = json.load(open(D / 'product.json')); d = p['description']; (O / 'desc.html').write_text(d)
for kind in ('tv', 'phone'):
    m = re.search(r'data-ddtv-%s="([^"]*)"' % kind, d); (O / (kind + '.js')).write_text('\n;'.join((D / f).read_text() for f in m[1].split()))
    subprocess.run([sys.executable, '-I', H / 'bridge/preview.py', D / 'product.json', O / 'desc.html', O / (kind + '.js'), O / kind], check=True)
    f = O / kind / 'index.html'; t = f.read_text()
    a = '<button class="form-control__button sim-bag" type="button"><span class="form-control__button-text"> Add to Bag</span></button>'; assert t.count(a) == 1
    foreign = not re.search(r'-tv-[0-9a-f]{20}\.js', d)
    t = t.replace(a, '<div class="details-product-purchase__add-to-bag">' + (a.replace('Add to Bag', 'Köp nu ÄÖ') if foreign else a) + '</div>')
    if foreign: t = t.replace('<option selected>Please choose</option>', '<option selected>Vänligen ange</option>')
    t = t.replace('"tv": "tv.js"', '"tv": "tv.js", "phone": "tv.js"'); f.write_text(t)
P
