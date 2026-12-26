#!/usr/bin/env python3
"""The logo on every "Your Selection" card (owner, 26 December 2026). Seven models already had it; this adds it to the four that did not.
Botanic: green. Botanic Dual Plush (brown, like Orthopaedic): the same green as on Orthopaedic. Bio Comfort and Bio Comfort Dual Plush, on their white panel: outline only, dark navy graphite.
Usage (after way-home): python3 -I card-logo/apply.py <key> <tv.js> <description> <out dir>"""
import base64
import hashlib
import json
import os
import re
import sys
from urllib.parse import quote

HERE = os.path.dirname(os.path.abspath(__file__))
FILLED = {'botanic': ('#AFC153', '#AFC153'), 'botanic-dual-plush': ('#94B349', '#94B349')}   # on the dark band, on the light card
OUTLINE = ('bio-comfort', 'bio-comfort-dual-plush')

PLACE = ('.ysh{position:relative}.ysh::after{content:"";position:absolute;right:calc(var(--u)*%d);top:50%%;transform:translateY(-50%%);'
         'width:calc(var(--u)*56);height:calc(var(--u)*52);pointer-events:none;%s}')

MOD = r"""/* The logo on the "Your Selection" card. */
window.__DDMARK = function (R) {
  'use strict';
  var CSS = %s;
  function put() {
    if (R.querySelector('style[data-mark]')) return;
    var s = document.createElement('style'); s.setAttribute('data-mark', ''); s.textContent = CSS; R.appendChild(s);
  }
  put();
  if (window.MutationObserver) new MutationObserver(put).observe(R, { childList: true });
};
"""


def css(key):
    if key in OUTLINE:
        svg = open(os.path.join(HERE, 'mark-outline.svg'), encoding='utf8').read()
        return PLACE % (4, 'background:url("data:image/svg+xml,%s") center/contain no-repeat' % quote(svg))
    png = base64.b64encode(open(os.path.join(HERE, 'mark.png'), 'rb').read()).decode()
    band, light = FILLED[key]
    mask = 'url(data:image/png;base64,%s) center/contain no-repeat' % png
    return (PLACE % (30, 'background:%s;-webkit-mask:%s;mask:%s' % (band, mask, mask)) +
            '.ysh.lt::after{background:%s;top:calc(50%% + var(--u)*12)}.pt .ysh.lt::after{top:50%%}' % light +
            '.pt .ysh::after{width:calc(var(--u)*45);height:calc(var(--u)*42);right:calc(var(--u)*17)}')


def tv(s, key):
    if '__DDMARK' in s:
        sys.exit('card logo: already there')
    old = 'app = global.__DDTVX_TV(R,'
    if s.count(old) != 1:
        sys.exit('card logo: expected one start of the television, found %d' % s.count(old))
    return MOD % json.dumps(css(key)) + s.replace(old, 'global.__DDMARK(R); ' + old)


if __name__ == '__main__':
    key, tvf, df, out = sys.argv[1:5]
    if key not in FILLED and key not in OUTLINE:
        sys.exit('card logo: %s already carries the logo' % key)
    os.makedirs(out, exist_ok=True)
    s = tv(open(tvf, encoding='utf8').read(), key).encode()
    name = '%s-tv-%s.js' % (key, hashlib.sha256(s).hexdigest()[:20])
    open(os.path.join(out, name), 'wb').write(s)
    d, n = re.subn(r'data-ddtv-tv="' + re.escape(key) + r'-tv-[^" ]+\.js', 'data-ddtv-tv="' + name, open(df, encoding='utf8').read())
    if n != 1 or len(d) > 250000:
        sys.exit('card logo: pointer or length')
    open(os.path.join(out, key + '.desc.html'), 'w', encoding='utf8').write(d)
    print(key, name, len(s), 'bytes; description', len(d), 'characters')
