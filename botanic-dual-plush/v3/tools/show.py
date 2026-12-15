import json,sys
d=json.load(open(sys.argv[1]))
for pn in sys.argv[2:]:
    a,b=(pn.split('-')+[pn])[:2]
    for p in d['pages'][int(a)-1:int(b)]:
        print('=== page',p['page'])
        for l in p['lines']: print('%4d %4d %4.1f %s'%(l['y'],l['x'],l['size'],l['text']))
        for k in p['links']: print('   LINK',k['x'],k['y'],k['w'],k['h'],'->',k['to'] or k['uri'])
        for i in p['images']: print('   IMG',i['name'][:8],i['x'],i['y'],i['bw'],i['bh'])
