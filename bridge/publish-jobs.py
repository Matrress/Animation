"""Everything the finished pages ask for, against the media host: writes one media job per file that is not live yet. python3 bridge/publish-jobs.py <.ddtv/media-inbox> <prefix>   ("new jobs 0" = all live, right hash)"""
import base64, concurrent.futures as cf, hashlib, json, pathlib, re, sys, urllib.request, urllib.error
R = pathlib.Path(__file__).resolve().parents[1]; IN, PRE = pathlib.Path(sys.argv[1]), sys.argv[2]
have = {f.name: f for d in ('bridge/release', 'bridge/media', 'pillows/release/media', 'look-inside/dist/media') for f in (R / d).glob('*-*.*')}; want = set()
N = r'(?<![a-z0-9-])[a-z0-9][a-z0-9-]*-[0-9a-f]{20}\.(?:webp|png|jpe?g|mp4|js|css)'
for d in (R / 'bridge/release').glob('*.desc.html'):
    t = d.read_text(); want |= set(re.findall(N, t)); tv = re.search(r'data-ddtv-tv="([^" ]+)', t)
    if tv: want |= set(re.findall(N, (R / 'bridge/release' / tv[1].split('/')[-1]).read_text()))
def live(n):
    try:
        with urllib.request.urlopen(urllib.request.Request('https://media.divinedunlop.com/ddtv/' + n, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60) as r: return hashlib.sha256(r.read()).hexdigest()[:20] in n
    except urllib.error.HTTPError as e:
        if e.code == 404: return False
        raise
with cf.ThreadPoolExecutor(8) as ex: up = dict(zip(sorted(want), ex.map(live, sorted(want))))
new, lost = 0, []
for n in sorted(want):
    if up[n]: continue
    if n not in have: lost.append(n); continue
    b = have[n].read_bytes(); h = hashlib.sha256(b).hexdigest(); m = re.fullmatch(r'(.+)-([0-9a-f]{20})\.(\w+)', n); assert h[:20] == m[2], n
    j = f'{PRE}-{m[1]}-{h[:8]}'.lower(); d = IN / j; d.mkdir(parents=True, exist_ok=True); new += 1
    man = {'schema_version': 1, 'job_id': j, 'operation': 'publish', 'filename': f'{m[1]}.{m[3]}', 'sha256': h, 'bytes': len(b), 'confirmation': 'APPROVE_DDTV_MEDIA_PUBLISH'}
    if m[3] in ('js', 'css'): man['code_confirmation'] = 'APPROVE_DDTV_MEDIA_CODE'
    (d / 'payload.b64').write_text(base64.b64encode(b).decode()); (d / 'job.ready.json').write_text(json.dumps(man, indent=2) + '\n')   # no line break after the payload
print('asked for', len(want), 'live', sum(up.values()), 'new jobs', new, 'MISSING', lost)
