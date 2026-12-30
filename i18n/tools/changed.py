#!/usr/bin/env python3
"""The cheap first step of the bridge: did any English text change since the last synchronisation?
Product cards in "related products" are left out: the shop shuffles them, and every product has its own page here.
Reads only the public pages (no shop access, no sign-in). Prices, stock and reviews do not count.

  python3 -I i18n/tools/changed.py <state.json> [--record]

state.json lives in the private translation store. Without --record it prints what is new, changed or gone.
With --record it remembers the pages as they are now: run it only after the translations are published and checked."""
import hashlib, html, json, re, sys, time, urllib.request
from html.parser import HTMLParser

SITE = 'https://divinedunlop.com'
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}
MONEY = re.compile(r'\(?\s*[+\u2212-]?\s*(£|€|\$)\s?[\d\s.,]+\)?')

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
    words = [x for x in words if x]
    assert len(words) > 1, 'nothing to read on ' + url
    return hashlib.sha256('\n'.join(words).encode()).hexdigest()[:20], words

def addresses():
    u = re.findall(r'<loc>([^<]+)</loc>', get(SITE + '/sitemap.xml'))
    assert len(u) > 20, 'the sitemap looks broken'
    skip = ('terms-and-conditions', 'blog/', 'pages/')
    return [html.unescape(x) for x in u if not any(s in x for s in skip) and x.rstrip('/') != SITE] + [SITE + '/']

def main():
    record = '--record' in sys.argv; path = [a for a in sys.argv[1:] if a != '--record'][0]
    try: old = json.load(open(path))
    except FileNotFoundError: old = {}
    new, failed = {}, []
    for u in addresses():
        try: new[u] = fingerprint(u)[0]
        except Exception as e:  # a page that cannot be read is reported, never counted as unchanged
            failed.append((u, str(e)[:120]))
            if u in old: new[u] = old[u]
    changed = [u for u in new if u in old and new[u] != old[u]]; added = [u for u in new if u not in old]; gone = [u for u in old if u not in new]
    print('pages', len(new), '| changed', len(changed), '| new', len(added), '| gone', len(gone), '| unread', len(failed))
    for name, lst in (('CHANGED', changed), ('NEW', added), ('GONE', gone)):
        for u in lst: print(name, u)
    for u, e in failed: print('UNREAD', u, e)
    if record:
        assert not failed, 'not recorded: some pages could not be read'
        json.dump(new, open(path, 'w'), indent=1, sort_keys=True); print('recorded', len(new))
    sys.exit(2 if failed else 0)

if __name__ == '__main__': main()
