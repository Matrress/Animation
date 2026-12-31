#!/usr/bin/env python3
"""Pictures that hold English words, in every language. The shop's picture is the only source: the painted words are cleaned away and written again from the one dictionary.
  python3 -I i18n/tools/pictures.py <store> <lang> <work> [--only name,name] [--sheet]     makes <work>/<name>-<hash>.webp (and a small one for cards) and <store>/site/pictures.<lang>.json
  python3 -I i18n/tools/pictures.py <store> new [--record]                              pictures the shop did not have when they were last looked through: does one hold words?
i18n/site/pictures.json is the recipe, one per picture: which files of the shop show it (every size), and each text with its place. Places are thousandths of the picture's width:
  en text (** marks the second style), x and b left end and base line of the letters, w width, cap height of a capital, a l|c|r which end stays, r the room it may take, lines and lh for a wrapped text,
  font, wt, bw weight of the marked part, col, bc colours (without col: taken from the picture), ls spacing, up capitals, low small letters, sh soft shadow, eh [top, bottom] cleaned area, top 1 a wrapped text starts at its first line, pill [x, y, w, h, radius, colour] a label drawn anew under the text, dil how far around the letters.
A new picture: add its recipe; the texts reach the dictionary by themselves (lang.py pack, next). A new language: nothing to do but translate. Needs opencv-python-headless, numpy, pillow and Playwright."""
import base64, hashlib, io, json, pathlib, re, subprocess, sys, urllib.request
HERE = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(HERE)); import lang as L
RECIPES = HERE.parent / 'site/pictures.json'
FONTS = {'chillax': 'https://api.fontshare.com/v2/css?f[]=chillax@400,500,600&display=swap', 'arimo': 'Arimo:wght@400;700', 'figtree': 'Figtree:wght@400;500;600', 'montserrat': 'Montserrat:wght@500', 'nunito': 'Nunito+Sans:wght@500'}
STYLE = 1                                                                       # raise it when the drawing itself changes, so that every picture is made again
FAMILY = {'chillax': 'Chillax', 'arimo': 'Arimo', 'figtree': 'Figtree', 'montserrat': 'Montserrat', 'nunito': 'Nunito Sans'}

def texts(): return [t['en'] for p in json.loads(RECIPES.read_text('utf-8')).values() for t in p['texts']]
def load(u, cache):
    f = cache / hashlib.md5(u.encode()).hexdigest()
    if not f.exists(): cache.mkdir(parents=True, exist_ok=True); f.write_bytes(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36'}), timeout=90).read())
    return f.read_bytes()
def fonts(names, cache):
    out = ''
    for n in names:
        u = FONTS[n]; css = load(u if u.startswith('http') else 'https://fonts.googleapis.com/css2?family=' + u, cache).decode()
        out += re.sub(r'url\([\'"]?((?:https?:)?//[^)\'"]+)[\'"]?\)', lambda m: 'url(data:font/woff2;base64,' + base64.b64encode(load(('https:' if m[1].startswith('//') else '') + m[1], cache)).decode() + ')', re.sub(r",\s*url\([^)]*\.(?:woff|ttf)'?\)\s*format\([^)]*\)", '', css))
    return out + json.loads((HERE.parent / 'site/fonts.json').read_text())['companion']['el']['css']

def clean(im, P):
    """Takes the painted letters away and gives each text the colour it had."""
    import cv2, numpy as np
    W = im.shape[1]; k = W / 1000; rgb = im[..., :3].copy(); src = rgb.copy(); M = np.zeros(im.shape[:2], np.uint8)
    for t in P['texts']:
        if 'pill' in t: continue
        c = t['cap']; n = t.get('lines', 1); y0, y1 = t.get('eh') or (t['b'] - c * 1.32, t['b'] + (n - 1) * t.get('lh', 0) + c * .42); x0, x1 = t['x'] - max(3, c * .25), t['x'] + t['w'] + max(3, c * .25)
        if 'box' in t: x0, y0, x1, y1 = t['box'][0], t['box'][1], t['box'][0] + t['box'][2], t['box'][1] + t['box'][3]
        X0, X1, Y0, Y1 = [max(0, int(round(v * k))) for v in (x0, x1, y0, y1)]; R = src[Y0:Y1, X0:X1].astype(np.float32)
        ring = np.concatenate([R[:max(1, R.shape[0] // 14)].reshape(-1, 3), R[-max(1, R.shape[0] // 14):].reshape(-1, 3)]); bg = np.median(ring, 0)
        big = cv2.medianBlur(src[Y0:Y1, X0:X1], min(255, max(3, int(c * k * 1.6) | 1))).astype(np.float32); D = np.abs(R - big).max(2); D2 = np.abs(R - bg).max(2); d = np.minimum(np.maximum(D, 0), np.maximum(D2, 0)) if D2.mean() < 90 else D
        th = t.get('thr') or max(12, np.percentile(d, 99) * .22); m = (d > th).astype(np.uint8)
        core = R[d >= np.percentile(d, 96)]; t.setdefault('col', '#%02x%02x%02x' % tuple(int(v) for v in np.median(core, 0)))
        r = max(1, int(round(t.get('dil', max(1.6, c * .13)) * k))); m = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1)))
        if 'keep' in t: a, q, b, e = [int(round(v * k)) for v in t['keep']]; m[max(0, b - Y0):max(0, e - Y0), max(0, a - X0):max(0, q - X0)] = 0
        M[Y0:Y1, X0:X1] |= m
    s = min(1, 1500 / W); small = cv2.resize(rgb, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); ms = (cv2.resize(M, (small.shape[1], small.shape[0]), interpolation=cv2.INTER_NEAREST) > 0).astype(np.uint8)
    f = cv2.resize(cv2.inpaint(small, ms, 5, cv2.INPAINT_TELEA), (W, rgb.shape[0]), interpolation=cv2.INTER_CUBIC).astype(np.float32); a = cv2.GaussianBlur(M.astype(np.float32), (0, 0), max(.6, k * .6))[..., None]; a = np.maximum(a, M[..., None])
    im[..., :3] = (f * a + rgb * (1 - a)).clip(0, 255).astype(np.uint8); return im

PAGE = r'''<!doctype html><meta charset=utf-8><style>%s html,body{margin:0;background:transparent}svg{position:absolute;left:0;top:0}</style><svg id=s xmlns="http://www.w3.org/2000/svg"></svg><script>
window.go = async function (P, W, H, FAM, lang) { await Promise.all([...document.fonts].map((f) => f.load().catch(() => 0))); const s = document.getElementById('s'), k = W / 1000, N = 'http://www.w3.org/2000/svg', bad = []; s.setAttribute('width', W); s.setAttribute('height', H); document.documentElement.lang = lang;
  const cx = document.createElement('canvas').getContext('2d');
  for (const t of P) { const fam = [...new Set([FAM[t.font], ...(t.font === "chillax" ? ["Chillax", "Arimo"] : ["Arimo", "Chillax"])])].map((x) => `"${x}"`).join(",") + ",sans-serif"; cx.font = (t.wt || 400) + ' 1000px ' + fam; const cap = cx.measureText('H').actualBoundingBoxAscent / 1000; let z = t.cap / cap * k; const room = t.r * k, max = t.lines || 1;
    let runs = t.tr.split('**').map((x, i) => [x, i %% 2]); const up = (x) => t.up ? x.toLocaleUpperCase(lang) : t.low ? x.toLocaleLowerCase(lang) : x; let words = []; runs.forEach(([x, m]) => x.split(/( )/).filter((q) => q).forEach((q) => { if (q === ' ') words.push([' ', m]); else { const l = words[words.length - 1]; if (l && l[0] !== ' ') words[words.length - 1] = ['', 0, ...(l[0] === '' ? l.slice(2) : [l]), [up(q), m]]; else words.push([up(q), m]); } }));
    const flat = (w) => w[0] === '' ? w.slice(2) : [w];
    const build = (ws, size, y) => { const e = document.createElementNS(N, 'text'); e.setAttribute('font-family', fam); e.setAttribute('font-size', size); e.setAttribute('y', y); e.style.whiteSpace = 'pre'; e.style.letterSpacing = (t.ls || 0) + 'em'; if (t.sh) e.style.filter = `drop-shadow(0 ${t.sh * .35 * k}px ${t.sh * .55 * k}px rgba(20,35,45,.45))`;
      ws.flatMap(flat).forEach(([x, m]) => { const q = document.createElementNS(N, 'tspan'); q.textContent = x; q.setAttribute('font-weight', m ? t.bw || 600 : t.wt || 400); q.setAttribute('fill', m && t.bc || t.col); if (t.bold) { q.setAttribute('stroke', m && t.bc || t.col); q.setAttribute('stroke-width', t.bold * size); } e.appendChild(q); }); s.appendChild(e); return e; };
    const wide = (ws, size) => { const e = build(ws, size, 0), w = e.getComputedTextLength() - (t.ls || 0) * size; e.remove(); return w; };
    const wrap = (size) => { const out = [[]]; for (const w of words) { const l = out[out.length - 1]; if (w[0] === ' ') { if (l.length) l.push(w); continue; } if (l.length && wide([...l, w], size) > room) { while (l.length && l[l.length - 1][0] === ' ') l.pop(); out.push([w]); } else l.push(w); } return out; };
    let ls, q = 1; for (; q > .35; q -= .02) { ls = wrap(z * q); if (ls.length <= max && ls.every((l) => wide(l, z * q) <= room)) break; } if (q < .55) bad.push([t.en, t.tr, Math.round(q * 100)]); z *= q;
    const lh = (t.lh || 0) * k * (max > 1 ? Math.max(q, .8) : 1), y = t.b * k + (t.top ? 0 : (max - ls.length) * lh / 2) - (q < 1 && max === 1 ? t.cap * k * (1 - q) / 2 : 0);
    if (t.pill) { const e = document.createElementNS(N, 'rect'), p = t.pill; ['x', 'y', 'width', 'height', 'rx'].forEach((n, i) => e.setAttribute(n, p[i] * k)); e.setAttribute('fill', p[5]); s.appendChild(e); }
    ls.forEach((l, i) => { const w = wide(l, z), e = build(l, z, y + i * lh), mid = t.cx || t.x + t.w / 2; e.setAttribute('x', t.a === 'c' ? mid * k - w / 2 : t.a === 'r' ? (t.x + t.w) * k - w : t.x * k); }); }
  return bad; };</script>'''
JS = r'''const { chromium } = require('playwright'), fs = require('fs'); (async () => { const [, , html, jobs] = process.argv, J = JSON.parse(fs.readFileSync(jobs)), b = await chromium.launch(), out = {}; for (const j of J.list) { const p = await b.newPage({ viewport: { width: j.w, height: j.h } }); await p.goto('file://' + html); out[j.name] = await p.evaluate(([a, w, h, f, l]) => go(a, w, h, f, l), [j.texts, j.w, j.h, J.fam, J.lang]); await p.screenshot({ path: j.png, omitBackground: true }); await p.close(); } console.log(JSON.stringify(out)); await b.close(); })();'''

def new(st, record):
    """Pictures on the English pages that nobody has looked at yet. Seen ones are remembered by file name, all sizes as one."""
    import changed, concurrent.futures as cf
    URL = re.compile(r'100333285[\\/]+((?:[\w-]+[\\/]+)+[\w-]+?)(?:-\d+x\d+|-origin)?\.(webp|jpe?g|png)', re.I); now = {}
    def one(u): return u, {re.sub(r'\\+/', '/', m[1]): m[0] for m in URL.finditer(changed.get(u))}
    with cf.ThreadPoolExecutor(3) as ex:
        for u, f in ex.map(one, changed.addresses()):
            for k in f: now.setdefault(k.split('/')[-1], (k, u))
    seen = set(L.load(st.r / 'site/pictures-seen.json') or []); known = {f for p in json.loads(RECIPES.read_text('utf-8')).values() for f in p['files']}; fresh = {k: v for k, v in now.items() if k not in seen and k not in known}
    print('pictures', len(now), '| not looked at yet', len(fresh)); [print('  LOOK', v[0], v[1]) for v in list(fresh.values())[:60]]
    gone = [n for n, p in json.loads(RECIPES.read_text('utf-8')).items() if '/100333285/' in p['source'] and not any(f in now for f in p['files'])]; [print('  not shown any more:', n) for n in gone]
    if record: L.save(st.r / 'site/pictures-seen.json', sorted(seen | set(now))); print('recorded')
    return 0
def main():
    import numpy as np; from PIL import Image
    a = [x for x in sys.argv[1:] if not x.startswith('--')]; st, lang = L.Store(a[0]), a[1]
    if lang == 'new': return new(st, '--record' in sys.argv)
    work = pathlib.Path(a[2]).resolve(); only = a[3].split(',') if '--only' in sys.argv else None; work.mkdir(parents=True, exist_ok=True)
    R = json.loads(RECIPES.read_text('utf-8')); D = {v['en']: v['have'] for v in st.items(lang).values() if v['module'] == 'pictures' and v['have']}
    miss = sorted({t['en'] for p in R.values() for t in p['texts'] if lang != 'en' and L.norm(t['en']) not in D})
    if miss: print(f'{len(miss)} texts of pictures are not translated yet:', miss[:8]); return 2
    old = L.load(st.r / f'site/pictures.{lang}.json') if lang != 'en' else {}; done = {}; jobs = []; base = {}
    def of(p): return hashlib.sha256(json.dumps([STYLE, p, [D.get(L.norm(t['en'])) for t in p['texts']]], ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:16]
    def here(v):                                                                # a picture whose words and recipe are the same is not drawn again
        for x in ('file', 'small'):
            if x in v and not (work / v[x]).exists():
                try: (work / v[x]).write_bytes(urllib.request.urlopen(urllib.request.Request('https://media.divinedunlop.com/ddtv/' + v[x], headers={'User-Agent': 'Mozilla/5.0'}), timeout=90).read())
                except Exception: return False
        return True
    for n, p in R.items():
        if only and n not in only: continue
        if '--sheet' not in sys.argv and n in old and old[n].get('of') == of(p) and here(old[n]): done[n] = {**old[n], 'files': p['files']}; continue
        im = Image.open(io.BytesIO(load(p['source'], work / 'cache'))); alpha = im.mode in ('RGBA', 'LA', 'P'); im = im.convert('RGBA')
        P = json.loads(json.dumps(p)); c = clean(np.array(im), P); c = Image.fromarray(c, 'RGBA'); w = min(1600, c.width); c = c.resize((w, round(c.height * w / c.width)), 1); base[n] = (c, alpha)
        for t in P['texts']: t['tr'] = D.get(L.norm(t['en']), t['en'])
        jobs.append({'name': n, 'texts': P['texts'], 'w': c.width, 'h': c.height, 'png': str(work / f'{n}.png')})
    (work / 'p.html').write_text(PAGE % fonts(FONTS, work / 'cache')); (work / 'p.json').write_text(json.dumps({'list': jobs, 'fam': FAMILY, 'lang': lang})); (work / 'p.cjs').write_text(JS)
    if not jobs: r = subprocess.CompletedProcess([], 0, '{}', '')
    else: r = subprocess.run(['node', str(work / 'p.cjs'), str(work / 'p.html'), str(work / 'p.json')], capture_output=True, text=True); assert r.returncode == 0, r.stderr[-1500:]
    for n, b in json.loads(r.stdout).items():
        for x in b: print('  small', n, x)
    out = done; S = []
    for j in jobs:
        c, alpha = base[j['name']]; o = c.copy(); o.alpha_composite(Image.open(j['png']).convert('RGBA')); o = o if alpha else o.convert('RGB'); S.append(o); q = {'files': R[j['name']]['files'], 'of': of(R[j['name']])}
        for tag, w in (('', o.width), ('s', 800)):
            if tag and o.width <= 900: continue
            b = io.BytesIO(); (o if w == o.width else o.resize((w, round(o.height * w / o.width)), 1)).save(b, 'WEBP', quality=84, method=6); f = f"pic-{lang}-{j['name']}{'-s' if tag else ''}-{hashlib.sha256(b.getvalue()).hexdigest()[:20]}.webp"; (work / f).write_bytes(b.getvalue()); q['small' if tag else 'file'] = f
        out[j['name']] = q
    if '--sheet' in sys.argv:
        for i in range(0, len(S), 6):
            s = Image.new('RGB', (1860, 1100), '#777')
            for k, o in enumerate(S[i:i + 6]): m = o.convert('RGBA'); m.thumbnail((610, 540)); s.paste(m, (k % 3 * 620, k // 3 * 550), m)
            s.save(work / f'sheet{i // 6}.png')
    if lang != 'en' and not only: L.save(st.r / f'site/pictures.{lang}.json', {n: out[n] for n in R})
    (work / 'publish.json').write_text(json.dumps({'pictures': {lang: {'dir': str(work), 'files': [v[x] for v in out.values() for x in ('file', 'small') if x in v]}}})); print(lang, 'pictures', len(out), 'drawn', len(jobs)); return 0
if __name__ == '__main__': sys.exit(main())
