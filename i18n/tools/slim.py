"""Same page, fewer characters. Only the way it is written changes: unused style rules go, style rules lose
spare characters, optional quotes and closing tags are left out, drawings are written with relative points."""
import re
from decimal import Decimal

def path_rel(d):
    T = re.findall(r'[A-Za-z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?', d)
    if re.sub(r'[A-Za-z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?|[\s,]', '', d): return d
    n = {'M':2,'L':2,'H':1,'V':1,'C':6,'S':4,'Q':4,'T':2,'A':7,'Z':0}
    out, i, x, y, sx, sy, cmd, first = [], 0, Decimal(0), Decimal(0), Decimal(0), Decimal(0), None, True
    while i < len(T):
        if T[i].isalpha(): cmd = T[i]; i += 1
        elif cmd in ('M','m'): cmd = 'L' if cmd == 'M' else 'l'
        C = cmd.upper(); rel = cmd.islower()
        if C not in n: return d
        a = [Decimal(v) for v in T[i:i+n[C]]]; i += n[C]
        if C == 'A' and any(v not in (0, 1) for v in a[3:5]): return d
        if C == 'Z': out.append(('z', [])); x, y = sx, sy; continue
        if rel:
            if C == 'H': a[0] += x
            elif C == 'V': a[0] += y
            elif C == 'A': a[5] += x; a[6] += y
            else: a = [v + (x if k % 2 == 0 else y) for k, v in enumerate(a)]
        if C == 'H': r = [a[0] - x]; x = a[0]
        elif C == 'V': r = [a[0] - y]; y = a[0]
        elif C == 'A': r = a[:5] + [a[5] - x, a[6] - y]; x, y = a[5], a[6]
        else: r = [v - (x if k % 2 == 0 else y) for k, v in enumerate(a)]; x, y = a[-2], a[-1]
        if C == 'M': sx, sy = x, y
        out.append((C.lower(), r))
    def num(v):
        s = format(v, 'f')
        if '.' in s: s = s.rstrip('0').rstrip('.')
        s = re.sub(r'^(-?)0\.', r'\1.', s)
        return '0' if s in ('-0', '') else s
    res, last = '', None
    for c, r in out:
        same = c == last and c not in ('m', 'z') or (last == 'm' and c == 'l')
        if not same: res += c
        for k, v in enumerate(r):
            s = num(v)
            if res and res[-1] in '0123456789.' and not s.startswith('-'): res += ' '
            res += s
        last = c
    return res if len(res) < len(d) else d

def rules(css):   # [(head, body)] with nested at-rules kept whole
    out, i, n = [], 0, len(css)
    while i < n:
        j = css.find('{', i)
        if j < 0: out.append((css[i:], None)); break
        k, depth, q = j + 1, 1, None
        while depth:
            ch = css[k]
            if q:
                if ch == '\\': k += 1
                elif ch == q: q = None
            elif ch in '"\'': q = ch
            elif ch == '{': depth += 1
            elif ch == '}': depth -= 1
            k += 1
        out.append((css[i:j], css[j+1:k-1])); i = k
    return out

def split_sel(h):
    out, cur, depth = [], '', 0
    for ch in h:
        if ch in '([': depth += 1
        elif ch in ')]': depth -= 1
        if ch == ',' and not depth: out.append(cur); cur = ''
        else: cur += ch
    return out + [cur]

def slim(html, js):
    words = set(re.findall(r'[\w-]+', re.sub(r'<style[^>]*>[\s\S]*?</style>', '', html))) | set(re.findall(r'[\w-]+', js))
    stems = {w for w in re.findall(r'[\'"\s.#]([A-Za-z][\w-]*[-_])[\'"]', js)}
    def alive(sel):
        if ':not(' in sel or ':is(' in sel or ':where(' in sel or ':has(' in sel or '\\' in sel: return True
        for t in re.findall(r'[.#](-?[A-Za-z_][\w-]*)', re.sub(r'\[[^\]]*\]|"[^"]*"|\'[^\']*\'', '', sel)):
            if t not in words and not re.match(r'ec-|product-|details-|form-', t) and not any(t.startswith(s) for s in stems): DEAD.add(t); return False
        return True
    def body(b):
        parts = re.split(r'("(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'|url\([^)]*\))', b)
        for i in range(0, len(parts), 2):
            s = parts[i]
            s = re.sub(r'\s*([;:,])\s*', r'\1', s); s = re.sub(r'\s*!\s*important', '!important', s)
            s = re.sub(r'(?<![\w.#-])0+\.(\d)', r'.\1', s)
            s = re.sub(r':#([0-9a-fA-F])\1([0-9a-fA-F])\2([0-9a-fA-F])\3(?![0-9a-fA-F])', r':#\1\2\3', s)
            parts[i] = s
        return re.sub(r';+}', '}', ''.join(parts).strip()).strip(';')
    def css(c):
        c = re.sub(r'/\*[\s\S]*?\*/', '', c); out = ''
        for h, b in rules(c):
            h = h.strip()
            if b is None: out += h; continue
            if h.startswith(('@media', '@supports', '@container')):
                inner = css(b)
                if inner: out += h + '{' + inner + '}'
            elif h.startswith('@'): out += h + '{' + b.strip() + '}'
            else:
                S = [s.strip() for s in split_sel(h) if alive(s)]
                if S and body(b): out += ','.join(S) + '{' + body(b) + '}'
        return out
    DEAD.clear(); G = {}
    def step(name, new):
        nonlocal html
        G[name] = len(html) - len(new); html = new
    step('styles', re.sub(r'(<style[^>]*>)([\s\S]*?)(</style>)', lambda m: m[1] + css(m[2]) + m[3], html))
    step('drawings', re.sub(r'(<path\b[^>]*? d=")([^"]+)(")', lambda m: m[1] + path_rel(m[2]) + m[3], html))
    parts = re.split(r'(<style[^>]*>[\s\S]*?</style>|<script[\s\S]*?</script>)', html)
    BLOCK = 'address|article|aside|blockquote|details|div|dl|fieldset|figcaption|figure|footer|h[1-6]|header|hr|menu|nav|ol|p|pre|section|table|ul'
    def ends(s):
        s = re.sub(r'</p>(?=<(?:%s)[\s>/]|</(?:div|section|li|td|details|figure|figcaption|article|aside|blockquote)>)' % BLOCK, '', s)
        return re.sub(r'</li>(?=<li[\s>]|</[uo]l>)', '', s)
    for i in range(0, len(parts), 2): parts[i] = ends(parts[i])
    step('closing tags', ''.join(parts))
    parts = re.split(r'(<style[^>]*>[\s\S]*?</style>|<script[\s\S]*?</script>)', html)
    def quotes(m):
        return re.sub(r' (class|loading|decoding|width|height|role|type|id|tabindex|target|for)="([A-Za-z0-9_-]+)"(?=[ >])', r' \1=\2', m[0])
    for i in range(0, len(parts), 2): parts[i] = re.sub(r'<[a-zA-Z](?:[^<>"\']|"[^"]*"|\'[^\']*\')*>', quotes, parts[i])
    step('quotes', ''.join(parts))
    return html, G
DEAD = set()
