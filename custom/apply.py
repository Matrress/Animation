#!/usr/bin/env python3
"""Custom Made on one finished mattress or topper page, after the bridge: the Interactive View, the Classic View and the shop's own column on every screen.
   python3 custom/apply.py <release folder> <product id>     Exact, counted replacements; nothing else on the page changes."""
import hashlib, json, pathlib, re, sys
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H)); from words import M
out, pid = pathlib.Path(sys.argv[1]), sys.argv[2]; w = M[pid]; f = out / (pid + '.desc.html'); d = f.read_text(); Card = 'Partners Mattress' if pid == '830495507' else {'mattress': 'Mattress', 'topper': 'Topper'}.get(w['what'], 'Mattress and Topper')
SKIN = json.loads((H.parent / 'certificates/models.json').read_text())   # each model's own ink and soft ground
def once(s, a, b, n=1): assert s.count(a) == n, (pid, s.count(a), a[:90]); return s.replace(a, b)
def tv(s):
    s = once(s, '<b>Your order is ready</b><p>All \' + (DDO_WORDS[n] || n) + \' choices are made. Press', '<b>Your Custom Made %s</b><p>All \' + (DDO_WORDS[n] || n) + \' choices are made, and we make it to them. Press' % Card)
    if w['model'].startswith('bio-comfort'):
        s = once(s, r'\"hsub\":\"Advanced Dunlop Technology\"', r'\"hsub\":\"Custom Made / Advanced Dunlop Technology\"')
        s = once(s, r'\"selLine\":\"Custom made to order\"', r'\"selLine\":\"Custom Made to Order\"')
        s = once(s, "'<p class=\"rl\">Custom made to order. 20 Days Delivery", "'<p class=\"rl\"><b>Custom Made to Order</b>, to exactly these choices. 20 Days Delivery") if "'<p class=\"rl\">Custom made to order." in s else once(s, '<p class="rl">Custom made to order. 20 Days Delivery', '<p class="rl"><b>Custom Made to Order</b>, to exactly these choices. 20 Days Delivery')
        return once(s, "return '<h1 class=\"hx1\">' + esc(x.title) + '</h1>", "return '<p class=\"cmk\">Custom Made</p><h1 class=\"hx1\">' + esc(x.title) + '</h1>").replace("'<style>' + CSS + '</style>", "'<style>' + CSS + '" + PILL + "</style>")
    a = re.search(r'(\\"name\\":\[[^\]]*\],\\"sub\\":\\")([^"\\]+)', s); assert a, pid
    s = once(s, a[0], a[1] + {'775209252': 'Custom Made Organic Latex Mattress & Topper', '830495507': 'Custom Made / Two Mattresses, One Topper'}.get(pid, 'Custom Made ' + re.sub('^Custom ', '', a[2])))   # short enough to stay clear of the menu
    if pid in ('831592302', '775209252'): s, n = re.subn(r'(\\"kicker\\":\\"100% NATURAL DUNLOP LATEX) MATTRESS(?: AND LATEX TOPPER)?(\\")', r'\1\2', s); assert n == 1, (pid, n)   # the words "mattress" and "topper" stand just above and below it
    s = once(s, "' + esc(O.kicker) + '</p>", "<b class=\"cmk\">Custom Made</b><span>' + esc(O.kicker) + '</span></p>")
    s = once(s, "'<p>' + (n ? n + ' of ' + STEPS.length + ' Chosen' : 'Start with Any Step') + '</p>'", "'<p>' + (n ? 'Custom Made <i>/</i> ' + n + ' of ' + STEPS.length : 'Custom Made for You') + '</p>'")
    s = once(s, '<h2>Your Selection Is Complete</h2><p>', '<h2>Your Custom Made %s</h2><p>Your selection is complete%s. ' % (Card, ', and we make it for you' if pid in ('876311857', '830495507') else ''))
    if pid == '876311857':
        s = once(s, "'</h1><p>Step '", "'</h1><p>Custom Made to Order <i>/</i> Step '"); s = once(s, "' <i>/</i> Medium</p>", "' <i>/</i> Custom Made to Order</p>")
    return once(s, "'<style>' + CSS + '</style>", "'<style>' + CSS + '" + PILL + "</style>")
PILL = '.cmk{display:inline-block;background:var(--dark,#0A3D62);color:#fff;border-radius:calc(var(--u)*6);padding:calc(var(--u)*3) calc(var(--u)*10);margin-right:calc(var(--u)*8);font-size:calc(var(--u)*15);line-height:1.2;font-weight:600;letter-spacing:.02em;text-transform:none;flex:none}.ovt .kk:has(.cmk){display:flex;align-items:center;line-height:1.15}p.cmk{font-size:calc(var(--u)*13);padding:calc(var(--u)*2) calc(var(--u)*9);display:block;width:fit-content;margin:calc(var(--u)*-3) 0 calc(var(--u)*3)}.ysh p i{margin:0 calc(var(--u)*4)}'
def main():
    global d
    m = re.search(r'data-ddtv-tv="([^" ]+)([^"]*)"(?: data-ddtv-phone="([^"]*)")?', d)
    js = (H / 'src/assist.js').read_text().replace('__WORDS__', json.dumps({k: [v['what'], v['made'], SKIN.get(k, SKIN['644710849'])['skin'][3], SKIN.get(k, SKIN['644710849'])['skin'][2]] for k, v in M.items()})); an = w['model'] + '-assist-custom-%s.js' % hashlib.sha256(js.encode()).hexdigest()[:20]; (out / an).write_text(js)
    if m:
        old = m[1]; s = tv((out / old).read_text()); new = re.sub(r'[0-9a-f]{20}\.js$', '', old) + hashlib.sha256(s.encode()).hexdigest()[:20] + '.js'; (out / old).unlink(); (out / new).write_text(s)
        phone = re.search(r'data-ddtv-phone="([^"]*)"', d); d = once(d, 'data-ddtv-tv="%s%s"' % (m[1], m[2]), 'data-ddtv-tv="%s%s %s"' % (new, m[2], an)); assert old not in d
        if phone: d = once(d, phone[0], 'data-ddtv-phone="%s"' % (phone[1] + ' ' + an).strip())
        else: d = once(d, 'data-ddtv-tv="%s%s %s"' % (new, m[2], an), 'data-ddtv-tv="%s%s %s" data-ddtv-phone="%s"' % (new, m[2], an, an))
    else:   # the Ambient topper has the Classic View only: the statement opens its page, the small layer runs on phones, and on a computer for the label "Made to order" only
        d = '<div id="ddtv-pointer" hidden aria-label="ddtv-pointer-live" data-ddtv-v="1" data-ddtv-model="%s" data-ddtv-channel="live" data-ddtv-product="%s" data-ddtv-tv="%s" data-ddtv-phone="%s"></div>' % (w['model'], pid, an, an) + \
            '<h2 style="margin:0 0 6px">Custom Made for You</h2><p style="margin:0 0 18px">One topper, for one home: yours. We make it after you order, to the %s you choose.</p>' % w['made'] + d
    if 'custom made</span>' not in d.lower() and '<h2 class="dd-title"><span class="dd-title__b"><span class="dd-bo">' in d:   # Baby & Junior: the title had no such words yet
        d = re.sub(r'(<h2 class="dd-title"><span class="dd-title__b"><span class="dd-bo">[^<]*</span>)', r'\1 <span class="dd-title__cm" style="font-weight:300;font-size:.62em;letter-spacing:.06em">custom made</span>', d, count=1)
    assert len(d) <= 250000, (pid, len(d)); f.write_text(d); print(pid, len(d), an)
main()
