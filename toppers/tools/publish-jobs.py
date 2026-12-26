"""Writes one media job per file that is not on the media host yet, in the format of the shop's bridge (divine-siteground-bridge, .ddtv/media-inbox).
Usage: python3 toppers/tools/publish-jobs.py <.ddtv/media-inbox folder> <prefix>"""
import sys, json, hashlib, base64, pathlib, re, urllib.request, concurrent.futures as cf
R = pathlib.Path(__file__).resolve().parents[2]; IN, PRE = pathlib.Path(sys.argv[1]), sys.argv[2]; files = {}
li = {v[0] for k in ('bio-support-topper', 'bio-support-dual-topper', 'partners-topper') for v in json.loads((R/'look-inside/pictures.json').read_text())[k].values()}
for f in [*R.glob('toppers/dist/*/media/*'), *[R/'look-inside/dist/media'/n for n in sorted(li)], *R.glob('toppers/release/*-tv-*.js'), *R.glob('name-button/release/*-tv-*.js'), *R.glob('way-home/release/*-tv-*.js'), *R.glob('card-logo/release/*-tv-*.js'), *R.glob('toppers/shop/*.jpg'), *R.glob('firmness-cards/release/*.jpg')]: files[f.name] = f
def live(n):
    try:
        with urllib.request.urlopen(urllib.request.Request('https://media.divinedunlop.com/ddtv/' + n, headers={'User-Agent': 'Mozilla/5.0'}), timeout=40) as r: return hashlib.sha256(r.read()).hexdigest()[:20] in n
    except urllib.error.HTTPError as e:
        if e.code == 404: return False
        raise
with cf.ThreadPoolExecutor(8) as ex: up = dict(zip(files, ex.map(live, files)))
new = 0
for n, f in sorted(files.items()):
    if up[n]: continue
    b = f.read_bytes(); h = hashlib.sha256(b).hexdigest(); m = re.fullmatch(r'(.+)-([0-9a-f]{20})\.(\w+)', n); assert h[:20] == m[2], n
    j = f'{PRE}-{m[1]}-{h[:8]}'.lower(); d = IN/j; d.mkdir(parents=True, exist_ok=True); new += 1
    man = {'schema_version': 1, 'job_id': j, 'operation': 'publish', 'filename': f'{m[1]}.{m[3]}', 'sha256': h, 'bytes': len(b), 'confirmation': 'APPROVE_DDTV_MEDIA_PUBLISH'}
    if m[3] in ('js', 'css'): man['code_confirmation'] = 'APPROVE_DDTV_MEDIA_CODE'
    # the payload has no line break at its end: the bridge decodes strictly
    (d/'payload.b64').write_text(base64.b64encode(b).decode()); (d/'job.ready.json').write_text(json.dumps(man, indent=2) + '\n')
print('files', len(files), 'already live', sum(up.values()), 'new jobs', new)
