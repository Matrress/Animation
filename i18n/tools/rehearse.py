#!/usr/bin/env python3
"""Does the whole route carry a language nobody has tried yet? Two stand-ins go through it from the empty work file to the finished shop, in a copy of the store:
  long    in place of Dutch: words a third longer, with umlauts         (does everything fit, are the choices still recognised)
  letters Greek-like: another alphabet                              (every Latin word left on a screen is a text no language would reach)
  python3 -I i18n/tools/rehearse.py <store> <reads> <work> <long|letters> [--quick] [--texts]
The words mean nothing. Run it after a larger change of the tools or of the models' design; nothing leaves the work folder."""
import csv, json, pathlib, re, shutil, subprocess, sys
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H)); import lang as L
NAMES = r'Divine DunlopDreams|Dunlop ?Dreams|DunlopDreams?|BioDunlop|Dunlop|Botanic(?: Original)?(?: Dual Plush)?|Bio Comfort(?: Dual Plush)?|Ambient|Bio Support(?: Dual)?|Bio Anatomic|OEKO-TEX\S*|ECO-Institut|Hohenstein|Intertek|Control Union|Eurogarant|ISO|Ecwid|YouTube|WhatsApp|GOTS|GOLS|CO2|ILD|BIO|King|Queen|Emperor|Super King'
KEEP = re.compile(r'(<[^>]*>|&#?\w+;|\$\d!?|\{\w\}|\*\*|https?://\S+|\S+@\S+|\d[\d.,/×x]*(?:[”″]? x (?=\d))?(?:[Cc]m|mm|kg|D)?|\b(?:' + NAMES + r'|YouTube)\b|\b(?:[Cc]m|CM|mm|kg|lb|st|ft|in|m|D)\b)')
GREEK = str.maketrans('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', 'αβψδεφγηιξκλμνοπχρστθωϋχυζΑΒΨΔΕΦΓΗΙΞΚΛΜΝΟΠΧΡΣΤΘΩΫΧΥΖ')
UML = str.maketrans('aouAOU', 'äöüÄÖÜ')
def fake(t, kind):
    def word(w):
        if kind == 'letters': return w.translate(GREEK)
        x = w.translate(UML); return x + ('UNGEN' if w.isupper() else 'ungen')[:max(1, len(w) // 3)] if len(w) > 3 else x
    return ''.join(p if i % 2 else re.sub(r"[A-Za-zÀ-ÿ]+", lambda m: word(m[0]), p) for i, p in enumerate(KEEP.split(t)))
def tight(store, lang, work):
    """Where a third more letters do not fit: the greatest length for every language, from the English and the live Italian."""
    st = L.Store(store); plain = lambda t: re.sub(r'\s+', ' ', re.sub(r'<[^>]*>|\*\*', ' ', t)).strip(); full = {}; out = {}
    for k, v in st.items(lang).items():
        if v['module'] in ('products', 'shop') and v['have'] and len(plain(v['en'])) < 90 and not v['kind'].startswith(('seo', 'option', 'choice', 'name')): full.setdefault(plain(v['have']), []).append((k.split(':', 1)[1], v))
    for f in (work / 'out/pictures').glob('*/tight.json'):
        for line in json.loads(f.read_text()):
            for t in map(plain, line.split(' | ', 1)[1].split(' / ')):
                for h, x in full.items():
                    if len(t) > 3 and (h == t or (len(t) > 17 and h.startswith(t)) or t.startswith(h + ' ')):
                        for k, v in x: out[k] = max(len(v['en']), len(v['base'] or ''))
    L.save(work / 'tight.json', out); print('tight places:', len(out), '->', work / 'tight.json', '(copy into the store: pack shows them as the greatest length)')
def main():
    a = [x for x in sys.argv[1:] if not x.startswith('--')]; src, reads, work, kind = pathlib.Path(a[0]), a[1], pathlib.Path(a[2]).resolve(), a[3]; lang = {'long': 'nl', 'letters': 'el'}[kind]                      # Dutch: a language the first section does not know itself
    shutil.rmtree(work, ignore_errors=True); store = work / 'store'; shutil.copytree(src, store); [f.unlink() for f in store.rglob(f'*{lang}.*') if f.is_file() and f.name.split('.')[-2] == lang]; (store / 'tight.json').unlink(missing_ok=True)
    (store / f'profiles/{lang}.json').write_text('{"name": "stand-in"}'); f = work / 'work.tsv'
    for turn in range(3):                                          # like a real translator: hand in, read the refusals, hand in again
        run = lambda *x: subprocess.run([sys.executable, '-I', str(H / 'lang.py'), str(store), *map(str, x)], capture_output=True, text=True)
        r = run('pack', lang, f); R = [l.split('\t') for l in f.read_text('utf-8').split('\n') if l][1:]
        if not R: break
        with open(work / 'done.tsv', 'w') as o:
            o.write(f'id\t{lang}\n')
            for k, place, cap, en, it, _ in R:
                rule = k.startswith(('rules:rules', 'rules:combinations')); base = it if rule or '|' in it else en
                t = en.translate(UML) if turn and cap and kind == 'long' else fake(base, 'letters' if kind == 'letters' else 'short' if turn else kind)
                if k.startswith('shop:category') and k.endswith('seoTitle'): t = t[:int(cap or 60) - 2] + ' ·'
                if cap and place.endswith('itle'): t = t[:int(cap)].rstrip()
                if turn == 2: t = it if cap else t + '.'
                o.write(f'{k}\t{t}\n')
        r = run('take', lang, work / 'done.tsv'); print('turn', turn + 1, r.stdout.strip()[:1500] or r.stderr[-800:])
    if '--texts' in sys.argv: return                               # only the stand-in dictionary, to look into one model with models.py
    r = subprocess.run([sys.executable, '-I', str(H / 'prepare.py'), str(store), lang, reads, str(work / 'out'), *(['--quick'] if '--quick' in sys.argv else [])], text=True, capture_output=True); print(r.stdout[-9000:], r.stderr[-1500:])
    if kind == 'long' and '--quick' not in sys.argv: tight(store, lang, work)
    if kind == 'letters':                                          # what no dictionary reached: Latin words among the Greek ones
        r = subprocess.run(['node', str(H.parent / 'test/leftover.cjs'), *[str(x) for x in sorted((work / 'out/gate').glob('*/pel'))]], capture_output=True, text=True); left = {}
        for i, v in json.loads(r.stdout or '{}').items():
            for s in v.values():
                for t in s['left']: left.setdefault(t, set()).add(i)
        OWN = re.compile(r'^(?:' + NAMES + r'|\W|\d|cm|mm|kg|lb|st|ft|in|m|D|EN|Nr|VAT|EU|UK|C|Q|YouTube|Instagram|Facebook|Pinterest|Google|TikTok|LinkedIn|Medium)+$')
        for w in (1440, 390):
            for n, p in json.loads((work / f'out/pages/texts.el.layer.{w}.json').read_text()).items():
                for sec, t, k, *_ in p['texts']:
                    if sec.startswith(('tile-custom',)) and re.search(r'\b[A-Za-z]{4,}\b', KEEP.sub(' ', t)) and not OWN.match(t): left.setdefault(t[:140], set()).add(n)
        print('texts no language reaches:', len(left)); [print('  ', sorted(v)[:3], k[:150]) for k, v in sorted(left.items(), key=lambda x: str(x[1]))[:60]]
if __name__ == '__main__': main()
