#!/usr/bin/env python3
"""The cheap first step of the bridge: did any English text change since the last synchronisation?
Product cards in "related products" are left out: the shop shuffles them, and every product has its own page here.
Reads only the public pages (no shop access, no sign-in). Prices, stock and reviews do not count.

  python3 -I i18n/tools/changed.py <state.json> [--record] [--signal <file>]

It also keeps the list of the programs on each page (model screens, code sections, loaders), so a new section or a new release is named as such.
--signal <file> writes a short report for the watcher when something changed.

state.json lives in the private translation store. Without --record it prints what is new, changed or gone.
With --record it remembers the pages as they are now: run it only after the translations are published and checked."""
import concurrent.futures, hashlib, html, json, re, sys, time, urllib.request
from html.parser import HTMLParser

SITE = 'https://divinedunlop.com'
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}
MONEY = re.compile(r'\(?\s*[+\u2212-]?\s*(£|€|\$)\s?[\d\s.,]+\)?')

DELIVERY = re.compile(r'Shipping: \d+(\s?[\u2013-]\s?\d+)? days?$')   # the shop reckons this line anew each day and writes it in every language itself

PARTS = re.compile(r'(^| )(product-details__description|product-details-module__title|product-details__product-title|details-product-option__title|'
                   r'form-control__inline-label|form-control__select|product-details__subtitle|ec-page-title|grid__description)( |$)')

class Page(HTMLParser):
    """Collects the words, pictures and program files of the parts that are translated."""
    def __init__(self):
        super().__init__(convert_charrefs=True); self.out = []; self.stack = []; self.on = 0; self.title = 0
    def wanted(self, a):
        """A code section of a page, the announcement bar, a product's own texts, or a collection's heading and description."""
        return (a.get('id') or '').startswith(('tile-custom', 'tile-announcement')) or bool(PARTS.search(a.get('class') or ''))
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'title': self.title = 1
        if tag == 'meta' and a.get('name') == 'description': self.out.append(a.get('content') or '')
        if tag == 'script' and 'jsdelivr' in (a.get('src') or ''): self.out.append(a['src'])
        hit = self.wanted(a)
        if self.on:
            for k in ('alt', 'src', 'title', 'aria-label', 'placeholder', 'data-ddtv-tv', 'data-ddtv-phone', 'href', 'data-label', 'data-title'):
                if a.get(k) and not a[k].startswith('data:') and 'cloudfront' not in a[k]: self.out.append(k + '=' + a[k])
        if tag not in VOID:
            self.stack.append((tag, hit))
            if hit: self.on += 1
    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID: self.handle_endtag(tag)
    def handle_endtag(self, tag):
        if tag == 'title': self.title = 0
        if not any(t == tag for t, _ in self.stack): return
        while self.stack:
            t, hit = self.stack.pop()
            if hit: self.on -= 1
            if t == tag: return
    def handle_data(self, data):
        if self.on or self.title: self.out.append(data)

def get(url):
    for i in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60).read().decode('utf-8', 'replace')
        except OSError:
            if i == 2: raise
            time.sleep(4 * (i + 1))

def fingerprint(url):
    p = Page(); p.feed(get(url))
    words = [re.sub(r'\s+', ' ', MONEY.sub('', x)).strip() for x in p.out]
    words = [x for x in words if x and not DELIVERY.match(x)]
    assert len(words) > 1, 'nothing to read on ' + url
    return hashlib.sha256('\n'.join(words).encode()).hexdigest()[:20], words

PROGRAM = re.compile(r'(?:media\.divinedunlop\.com/ddtv/|gh/Matrress/Animation@)([a-z0-9./-]+?\.(?:js|css))\b|data-ddtv-(?:tv|phone)="([^"]*)"|gh/Matrress/Animation@[0-9a-z]+/([a-z0-9-]+(?:/[a-z0-9-]+)*/[0-9]+\.[0-9.]+[a-z0-9.-]*)/')
def programs(h):
    r = set()
    for a, b, c in PROGRAM.findall(h):
        for x in (a + ' ' + b + ' ' + c).split():
            if not re.match(r'site-(langs|[a-z]{2}-[0-9a-f])', x): r.add(re.sub(r'^[0-9a-f]{40}/', '', x))
    return sorted(r)
def settled(url, old):
    """The shop sometimes sends a product page without its options, for one request. A page counts as changed only when three reads agree,
    and the fullest read is the one remembered."""
    e, w = entry(url)
    if old and old.get('w') is not None and set(e['w']) == set(old['w']) and e['p'] == old['p']: return old, w
    best = (e, w); same = 0
    for i in range(3):
        time.sleep(3); e, w = entry(url)
        if old and old.get('w') is not None and set(e['w']) == set(old['w']) and e['p'] == old['p']: return old, w
        if len(w) > len(best[1]): best = (e, w)
    return best
def entry(url):
    f, words = fingerprint(url)
    return {'f': f, 'w': sorted({hashlib.sha256(w.encode()).hexdigest()[:8] for w in words}), 'p': programs(get(url))}, words

def addresses():
    u = re.findall(r'<loc>([^<]+)</loc>', get(SITE + '/sitemap.xml'))
    assert len(u) > 20, 'the sitemap looks broken'
    skip = ('terms-and-conditions', 'blog/', 'pages/')
    return [html.unescape(x) for x in u if not any(s in x for s in skip) and x.rstrip('/') != SITE] + [SITE + '/']

def main():
    a = sys.argv[1:]; record = '--record' in a; signal = a[a.index('--signal') + 1] if '--signal' in a else None
    path = [x for x in a if not x.startswith('--') and x != signal][0]
    try: old = {u: v if isinstance(v, dict) else {'f': v, 'w': None, 'p': None} for u, v in json.load(open(path)).items()}
    except FileNotFoundError: old = {}
    new, failed, words = {}, [], {}
    def one(u):
        try: return u, settled(u, old.get(u)), None
        except Exception as e: return u, None, str(e)[:120]
    with concurrent.futures.ThreadPoolExecutor(4) as ex:
        for u, r, e in ex.map(one, addresses()):
            if e is None: new[u], words[u] = r
            else:  # a page that cannot be read is reported, never counted as unchanged
                failed.append((u, e))
                if u in old: new[u] = old[u]
    out = []; say = lambda *x: out.append(' '.join(map(str, x)))
    changed = [u for u in new if u in old and new[u]['f'] != old[u]['f']]; added = [u for u in new if u not in old]; gone = [u for u in old if u not in new]
    swapped = [u for u in new if u in old and old[u]['p'] is not None and new[u]['p'] != old[u]['p']]
    say('pages', len(new), '| changed', len(changed), '| new', len(added), '| gone', len(gone), '| programs changed', len(swapped), '| unread', len(failed))
    for u in changed:
        say('CHANGED', u); w = old[u]['w']
        for x in [x for x in words.get(u, []) if w is not None and hashlib.sha256(x.encode()).hexdigest()[:8] not in w][:12]: say('    now:', x[:160])
    for u in added: say('NEW', u)
    for u in gone: say('GONE', u)
    for u in swapped: say('PROGRAMS', u, '| new:', *[x for x in new[u]['p'] if x not in old[u]['p']][:8], '| gone:', *[x for x in old[u]['p'] if x not in new[u]['p']][:8])
    for u, e in failed: say('UNREAD', u, e)
    print('\n'.join(out)); moved = changed + added + gone + swapped
    if signal and moved: open(signal, 'w').write('\n'.join(out)[:6000] + '\nmark ' + hashlib.sha256(json.dumps([[u, (new.get(u) or {}).get('f'), (new.get(u) or {}).get('p')] for u in sorted(set(moved))]).encode()).hexdigest()[:16] + '\n')
    if record:
        assert not failed, 'not recorded: some pages could not be read'
        json.dump(new, open(path, 'w'), separators=(',', ':'), sort_keys=True); print('recorded', len(new))
    sys.exit(2 if failed else 0)

if __name__ == '__main__': main()
