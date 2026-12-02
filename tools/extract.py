"""Extract first-party assets from a HAR into the mirror. usage: extract.py in.har outdir"""
import json,sys,os,re,base64
from urllib.parse import urlparse,unquote
har,out=sys.argv[1],sys.argv[2]
EXT=['d13r6hj5vtjfjb.cloudfront.net','static.intercomassets.eu','downloads.intercomcdn.eu','intercom-help.eu','live.client-onboarding.ig.com']
KEEP={'www.ig.com',*EXT}
h=json.load(open(har))
def local(u,mime):
    p=urlparse(u); path=unquote(p.path)
    base='' if p.netloc=='www.ig.com' else '/_ext/'+p.netloc
    if path.endswith('/') or path=='': path+='index.html'
    elif 'html' in mime and not os.path.splitext(path)[1]: path+='/index.html'
    return base+path.replace(':','_')
saved={}
for e in h['log']['entries']:
    u=e['request']['url']; p=urlparse(u)
    if p.netloc not in KEEP or e['response']['status']!=200: continue
    c=e['response']['content']; t=c.get('text')
    if not t: continue
    mime=c.get('mimeType','').split(';')[0]
    if mime=='application/json': continue
    if mime=='text/html' and ('/jcr:content/' in u or 'geolocate' in u or '/akam/' in u): continue
    lp=local(u,mime); f=out+lp
    os.makedirs(os.path.dirname(f),exist_ok=True)
    open(f,'wb').write(base64.b64decode(t) if c.get('encoding')=='base64' else t.encode())
    saved[u]=(lp,mime)
print(len(saved),'files saved')
TRACK=re.compile(r'googletagmanager|onetrust|heap|contentsquare|dataLayer|_gtm|intercom|fbq|ttq|snap|clarity|hotjar|adsrvr|reddit',re.I)
def rewrite(s):
    s=re.sub(r'(https?:)?//www\.ig\.com/','/',s)
    for hh in EXT: s=re.sub(r'(https?:)?//'+re.escape(hh)+'/','/_ext/'+hh+'/',s)
    return s
def drop(m):
    tag,body=m.group(1),m.group(2)
    src=re.search(r'src=["\']([^"\']+)',tag)
    if src: return m.group(0) if src.group(1).startswith('/') and not src.group(1).startswith('//') else ''
    return '' if TRACK.search(body) else m.group(0)
for lp,mime in saved.values():
    if mime in('text/html','text/css'):
        f=out+lp; s=rewrite(open(f,encoding='utf-8',errors='replace').read())
        if mime=='text/html': s=re.sub(r'(<script\b[^>]*>)(.*?)</script>',drop,s,flags=re.S)
        open(f,'w',encoding='utf-8').write(s)
