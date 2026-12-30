#!/usr/bin/env python3
"""The model name as the way back: on every inner screen the name is one button with a house and "Back to Overview"; the menu word is "Overview".
In the Classic View the bar's own "Top" button becomes the same house and words (on a computer the house at the front of the bar opens the Interactive View).
Exact, counted replacements on a FINISHED television and description, so whatever is live is kept: nothing is recompiled. Running it twice stops with an error.
Usage: python3 -I name-button/apply.py <key> <tv.js in> <description in> <out dir>   -> <key>-tv-<hash>.js and <key>.desc.html"""
import hashlib, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
# key: (pill, tile, house on the tile, text): the model's own Classic View and Interactive View buttons
SKIN = {
    'baby': ('#E3F0F9', '#1F5A8A', '#fff', '#1F5A8A'), 'ambient': ('#DDEBED', '#234C68', '#fff', '#234C68'),
    'botanic-dual-plush': ('#ECE6E1', '#392F2B', '#fff', '#392F2B'), 'botanic': ('#E5E3D4', '#42423A', '#fff', '#42423A'),
    'partners': ('#DCECF7', '#134A70', '#fff', '#134A70'), 'partners-topper': ('#DCECF7', '#134A70', '#fff', '#134A70'),
    'orthopaedic': ('#F3E8C9', '#403027', '#EBE7D9', '#3C2313'),
    'bio-support': ('#D8E9F4', '#154963', '#fff', '#154963'), 'bio-support-dual': ('#D8E9F4', '#154963', '#fff', '#154963'),
    'bio-comfort': ('#D8E9F4', '#154963', '#fff', '#154963'), 'bio-comfort-dual-plush': ('#D8E9F4', '#154963', '#fff', '#154963'),
}
HOUSE = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" style="vertical-align:-3px"><path d="M4 11.5 12 4.5l8 7M6.5 10v9.5h11V10" fill="none" stroke="currentColor" stroke-width="2.3"/></svg>'


def css(key):
    bg, tile, ic, tx = SKIN[key]
    u = lambda n: 'calc(var(--u)*%s)' % n
    s = ('.HOST .ovb{position:absolute;left:%s;top:%s;display:flex;flex-direction:row;align-items:center;gap:%s;padding:%s %s %s %s;border:0;border-radius:%s;background:%s;color:%s;text-align:left;cursor:pointer;z-index:4;white-space:nowrap}'
         % (u(18), u(8), u(12), u(7), u(18), u(7), u(8), u(14), bg, tx))
    s += '.HOST .ovb::before{content:none}'
    s += '.HOST .ovb .hi{flex:none;width:%s;height:%s;border-radius:%s;background:%s;color:%s;display:grid;place-items:center}' % (u(44), u(44), u(11), tile, ic)
    s += '.HOST .ovb .hi svg{width:%s;height:%s}' % (u(27), u(27))
    s += '.HOST .ovb .ht{display:flex;flex-direction:column;gap:%s}' % u(2)
    s += '.HOST .ovb .n1{font-size:%s;font-weight:600;line-height:1.1;color:%s;position:static;margin:0}.HOST .ovb .n1 em{font-style:normal;color:%s}' % (u(23), tx, tx)
    s += '.HOST .ovb .n2{font-size:%s;font-weight:600;line-height:1.2;color:%s;position:static;margin:0}' % (u(14.5), tx)
    s += '.HOST .ovb:hover .n2,.HOST .ovb:focus-visible .n2{text-decoration:underline;text-underline-offset:%s}.HOST .ovb:focus-visible{outline:%s solid %s;outline-offset:%s}' % (u(3), u(2.5), tile, u(2))
    if key.startswith('bio-comfort'):
        s += '.HOST .sh .ovb{position:relative;left:auto;top:auto;flex:none;margin:0 %s 0 %s}' % (u(12), u(18))
        s += '.HOST .ex{top:%s;letter-spacing:.3em}' % u(19)   # on a tablet the old label sat half under the All Topics button
        return s.replace('.HOST', '.bc')
    return s.replace('.HOST', '.v3')


def swap(s, old, new, n=1):
    if s.count(old) != n:
        sys.exit('name button: expected %d of %r, found %d' % (n, old[:90], s.count(old)))
    return s.replace(old, new)


def tv(s, key):
    if '.ovb{' in s:
        sys.exit('name button: already there')
    i = s.index('var CSS = "') + 11
    e = re.compile(r'(?:[^"\\]|\\.)*').match(s, i).end()   # the end of the program's own style sheet: the last rule wins
    s = s[:e] + css(key).replace('\\', '\\\\').replace('"', '\\"') + s[e:]
    if key.startswith('bio-comfort'):
        s = swap(s, "    function header() {\n      var tv = S.view === 'tv';",
                 "    /* the name is the way back: a house, the name and \"Back to Overview\" */\n"
                 "    function wayBack() { return btn('ovb', a({ k: 'home' }) + ' aria-label=\"' + esc(NAME) + ': back to the Overview\"', '<span class=\"hi\">' + IC.hm + '</span><span class=\"ht\"><span class=\"n1\">' + esc(NAME) + '</span><span class=\"n2\">Back to Overview</span></span>'); }\n"
                 "    function header() {\n      var tv = S.view === 'tv';")
        s = swap(s, "return homeBtn(S.at.k === 'home') + '<div class=\"nm' + (hi ? ' hh' : '') + '\"><p class=\"n1\">' + (hi ? nameEl('nmb') : esc(NAME)) + '</p><p class=\"n2\">' + rich(M.sub) + '</p></div>' +",
                 "return (hi ? wayBack() : '<div class=\"nm\"><p class=\"n1\">' + esc(NAME) + '</p><p class=\"n2\">' + rich(M.sub) + '</p></div>') +")
        s = swap(s, "homeBtn(false) + '<p class=\"n1\">' + (HOMEI ? nameEl('nmb') : esc(NAME)) + '</p>", "wayBack() + '")
        s = swap(s, "aria-label=\"Explore: the overview\">Explore</a>", "aria-label=\"Overview: the first screen\">Overview</a>")
        s = swap(s, "a({ k: 'home' }), 'Explore')", "a({ k: 'home' }), 'Overview')")
    else:
        s = swap(s, "nav = [['Explore', { k: 'home' }", "nav = [['Overview', { k: 'home' }")
        s = swap(s, "var hi = DP && k !== 'home';", "var hi = k !== 'home';   /* the name is the way back: a house, the name and \"Back to Overview\" */")
        old = ("return (hi ? btn('hmb', a({ k: 'home' }) + ' aria-label=\"Home: back to the start of the Interactive View\" title=\"Home\"', IC.hm) : '') + btn('sig' + (hi ? ' hh' : ''), a({ k: 'home' }) + ' aria-label=\"' + esc(M.name.join(' ')) + ': back to the Overview\"', "
               "'<span class=\"n1\">' + esc(M.name[0]) + ' <em>' + esc(M.name[1]) + '</em></span><span class=\"n2\">' + esc(M.sub) + '</span>') +")
        s = swap(s, old, "return btn('sig' + (hi ? ' ovb' : ''), a({ k: 'home' }) + ' aria-label=\"' + esc(M.name.join(' ')) + ': back to the Overview\"', "
                         "(hi ? '<span class=\"hi\">' + IC.hm + '</span><span class=\"ht\">' : '') + '<span class=\"n1\">' + esc(M.name[0]) + ' <em>' + esc(M.name[1]) + '</em></span><span class=\"n2\">' + (hi ? 'Back to Overview' : esc(M.sub)) + '</span>' + (hi ? '</span>' : '')) +")
    # the Classic View on a computer: the house at the front of the bar carries the words, the last button stays "Top" (one house in the bar)
    if "h.className = 'bdp-home'" in s:
        s = swap(s, 'justify-content:center;width:32px;height:27px;padding:0;border-radius:8px;', 'justify-content:center;gap:6px;height:27px;padding:0 10px;border-radius:8px;font-weight:600;')
        s = swap(s, "bar.insertBefore(h, bar.firstChild);", "h.innerHTML += '<span>Back to Overview</span>'; bar.insertBefore(h, bar.firstChild);\n      var up = bar.querySelector('.bdp-up,.bp-up'); if (up) { up.textContent = '\\u2191 Top'; h.style.setProperty('color', getComputedStyle(up).color, 'important'); }")
        s = swap(s, "'Home: the start of the Interactive View'); h.title = 'Home';", "'Back to Overview: the start of the Interactive View');")
    return s


def desc(d, name, key):
    up = re.findall(r'(<a class="b(?:d)?p-up"[^>]*>)↑ Top</a>', d)
    if len(up) != 1:
        sys.exit('name button: the Top button of the Classic View was not found once')
    d = d.replace(up[0] + '↑ Top</a>', up[0] + HOUSE + ' Back to Overview</a>')
    d, n = re.subn(r'data-ddtv-tv="' + re.escape(key) + r'-tv-[^" ]+\.js', 'data-ddtv-tv="' + name, d)
    if n != 1:
        sys.exit('name button: pointer')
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
