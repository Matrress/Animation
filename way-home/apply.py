#!/usr/bin/env python3
"""Always a way back to the start (owner, 26 December 2026). Two gaps left after name-button:
  1. Interactive View: "Look Inside" and "Certificates" lie over the screen without drawing the top bar again, so from the Overview the name stayed plain.
     While one of them is open the name is now the same house button ("Back to Overview"); pressing it closes the panel. The same on the Bio Comfort choosing sheets.
  2. Phone, Partners mattress and Baby & Junior: their topics bar does not stick, so further down there was no way back. A small house pill now floats there.
Usage (after name-button and alt-texts): python3 -I way-home/apply.py <key> <tv.js> <description> <out dir>"""
import hashlib
import os
import re
import sys

FLOAT = ('partners', 'baby')

MOD = r"""/* Always a way back: over "Look Inside" and "Certificates" the model name is the house button too. It only closes the panel. */
window.__DDWAY = function (R) {
  'use strict';
  var HOUSE = %s, busy = 0;
  function q(s) { return R.querySelector(s); }
  function place() {
    if (busy) return; busy = 1;
    var panel = q(%s), mine = q('[data-way]'), real = q('.ovb:not([data-way])'), name = q('button.sig:not([data-way]), header .nm, header .obr');
    if (panel && !real && name && !mine) {
      var n1 = name.querySelector('.n1') || name.firstChild, b = document.createElement('button'), shown = n1 ? (n1.innerHTML || n1.textContent.replace(/&/g, '&amp;').replace(/</g, '&lt;')) : '';
      b.type = 'button'; b.setAttribute('data-way', ''); b.className = (name.classList.contains('sig') ? 'sig ' : '') + 'ovb';
      b.setAttribute('aria-label', (n1 ? n1.textContent : '') + ': back to the Overview');
      b.innerHTML = '<span class="hi">' + HOUSE + '</span><span class="ht"><span class="n1">' + shown.replace(/<\/?button[^>]*>/g, '') + '</span><span class="n2">Back to Overview</span></span>';
      b.addEventListener('click', function () { ['.ddi [data-ddi="x"]', '.ddq .ddq-x', '.shs [data-sheet="close"]'].forEach(function (s) { var x = q(s); if (x) x.click(); }); });
      name.style.display = 'none'; name.parentNode.insertBefore(b, name);
    } else if (mine && (!panel || real)) {
      var after = mine.nextElementSibling; mine.remove(); if (after) after.style.display = '';
    }
    busy = 0;
  }
  if (window.MutationObserver) new MutationObserver(place).observe(R, { childList: true, subtree: true });
};
"""


def swap(s, old, new):
    if s.count(old) != 1:
        sys.exit('way home: expected one %r, found %d' % (old[:80], s.count(old)))
    return s.replace(old, new)


def tv(s, key):
    if '__DDWAY' in s:
        sys.exit('way home: already there')
    house = re.search(r"\bhm: ('<svg(?:[^'\\]|\\.)*')", s)
    if not house:
        sys.exit('way home: the house drawing was not found')
    s = swap(s, 'app = global.__DDTVX_TV(R,', 'global.__DDWAY(R); app = global.__DDTVX_TV(R,')
    # the Bio Comfort models choose size, depth, firmness and cover in sheets that lie over the first screen in the same way
    panels = "'.ddi, .ddq, .shs'" if key.startswith('bio-comfort') else "'.ddi, .ddq'"
    return MOD % (house.group(1), panels) + s


def floating(d):
    """The pill for a phone whose topics bar stays in its place."""
    rule = '@media(max-width:700px){#bp-top.dd-std #bp-bar{position:static!important}'
    colour = re.search(r'#bp-top\.dd-std #bp-bar a\.bp-up\{margin-left:auto;background:var\(--lime\);border-color:var\(--lime\);color:(#[0-9A-F]{6})!important\}', d)
    up = re.search(r'<a class="bp-up" [^>]*>.*?</a>', d, re.S)
    if not colour or not up:
        sys.exit('way home: the Top button was not found')
    d = swap(d, rule, '#bp-top.dd-std #bp-way{display:none}' + rule +
             '#bp-top.dd-std #bp-way{display:block;position:sticky;top:8px;z-index:25;height:40px;margin:0 0 6px;text-align:right;pointer-events:none}'
             '#bp-top.dd-std #bp-way a{pointer-events:auto;display:inline-block;margin:0 6px;padding:9px 14px;border-radius:20px;background:var(--lime);'
             'color:%s!important;font-size:14px;font-weight:600;line-height:22px;text-decoration:none;box-shadow:0 2px 10px rgba(19,74,112,.28)}' % colour.group(1))
    pill = '<div id="bp-way">' + up.group(0).replace('class="bp-up" ', '') + '</div>'
    k = d.index('<nav id="bp-bar"')
    e = d.index('</nav>', k) + 6
    return d[:e] + pill + d[e:]


def desc(d, name, key):
    d, n = re.subn(r'data-ddtv-tv="' + re.escape(key) + r'-tv-[^" ]+\.js', 'data-ddtv-tv="' + name, d)
    if n != 1:
        sys.exit('way home: pointer')
    if key in FLOAT:
        d = floating(d)
    if len(d) > 250000:
        sys.exit('way home: the description is too long for the shop')
    return d


if __name__ == '__main__':
    key, tvf, df, out = sys.argv[1:5]
    os.makedirs(out, exist_ok=True)
    s = tv(open(tvf, encoding='utf8').read(), key).encode()
    name = '%s-tv-%s.js' % (key, hashlib.sha256(s).hexdigest()[:20])
    open(os.path.join(out, name), 'wb').write(s)
    d = desc(open(df, encoding='utf8').read(), name, key)
    open(os.path.join(out, key + '.desc.html'), 'w', encoding='utf8').write(d)
    print(key, name, len(s), 'bytes; description', len(d), 'characters')
