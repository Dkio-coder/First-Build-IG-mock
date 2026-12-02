"""Audit internal links: which targets are mirrored, which are not.  usage: linkaudit.py [--json out.json]"""
import re,glob,os,sys,json,collections
from urllib.parse import urlparse,unquote
SITE='/home/believe/ig-new/site'
def exists(path):
    path=unquote(path.split('?')[0].split('#')[0])
    if not path.startswith('/'): return True
    fs=SITE+path
    return os.path.isfile(fs) or os.path.isfile(os.path.join(fs,'index.html')) or os.path.isdir(fs)
pages=[p for p in glob.glob(SITE+'/**/index.html',recursive=True) if '/_ext/' not in p and '/onboarding-form/' not in p and '/_next/' not in p]
missing=collections.defaultdict(lambda:{'n':0,'texts':collections.Counter(),'from':set()})
total=0
for p in pages:
    h=open(p,encoding='utf-8',errors='replace').read()
    src=p[len(SITE):].rsplit('/index.html',1)[0] or '/'
    for m in re.finditer(r'<a\b[^>]*?href="([^"]*)"[^>]*>(.*?)</a>',h,re.S):
        href=m.group(1).replace('&amp;','&')
        if not href.startswith('/') or href.startswith('//'): continue
        if re.search(r'\.(png|jpe?g|svg|webp|gif|pdf|css|js|ico|woff2?)(\?|$)',href): continue
        total+=1
        key=href.split('#')[0].split('?')[0].rstrip('/') or '/'
        if not exists(key):
            t=re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',m.group(2))).strip()[:60]
            d=missing[key]; d['n']+=1; d['texts'][t]+=1; d['from'].add(src)
print('pages scanned:',len(pages),'| internal links:',total,'| distinct missing targets:',len(missing),'| broken link occurrences:',sum(v['n'] for v in missing.values()))
if '--json' in sys.argv:
    json.dump({k:{'n':v['n'],'texts':v['texts'].most_common(3),'from':sorted(v['from'])[:5]} for k,v in missing.items()},open(sys.argv[sys.argv.index('--json')+1],'w'),indent=1)
else:
    for k,v in sorted(missing.items(),key=lambda x:-x[1]['n'])[:60]: print(v['n'],k,'|',v['texts'].most_common(1)[0][0])
