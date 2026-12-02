"""Install the IG onboarding (create live account) form from a HAR.  usage: extract_onboarding.py in.har
 * static files + per-step page data (_next/data/*.json: public form config/labels) -> site/_ext/live.client-onboarding.ig.com/
 * the form's own API calls are answered by mock/routes.json with hand-written placeholders (nothing the person typed,
   no application/client ids): see ROUTES below."""
import json,sys,os,re,base64
from urllib.parse import urlparse,unquote
HAR=sys.argv[1]; SITE='/home/believe/ig-new/site'; DST=SITE+'/_ext/live.client-onboarding.ig.com'
RT='/home/believe/ig-new/mock/routes.json'
es=json.load(open(HAR))['log']['entries']
def body(e):
    c=e['response']['content']; t=c.get('text')
    if t is None: return None
    return base64.b64decode(t) if c.get('encoding')=='base64' else t.encode('utf-8')
n=0; keep={}
for e in es:
    u=urlparse(e['request']['url']); st=e['response']['status']
    if e['request']['method']!='GET' or st!=200: continue
    if u.netloc=='live.client-onboarding.ig.com' and u.path.startswith('/onboarding-form/'):
        b=body(e)
        if b is None: continue
        f=DST+unquote(u.path); os.makedirs(os.path.dirname(f),exist_ok=True); open(f,'wb').write(b); n+=1
    elif u.netloc=='www.ig.com' and re.search(r'/productapplicationsgateway/(productsConfiguration|nationalidentifier|appropriateness/wealth)|/clientsecurity/encryptionkey',u.path):
        b=body(e)
        if b: keep[u.path]=json.loads(b)          # public configuration / rules: kept as recorded
print('form files installed:',n)
routes=json.load(open(RT))
APP={"applicationId":"00001","registrationProgress":"IN_PROGRESS","applicationOutcome":"INCOMPLETE","clientId":None,"reasons":["NOT_ENOUGH_INFORMATION"],
     "accounts":None,"preferredAccountId":None,"marketingOptIn":None,"isRepaperingClient":False}
pg='www.ig.com/productapplicationsgateway/'
for p,v in keep.items():
    routes['GET www.ig.com'+p]={'status':200,'body':v}
if '/productapplicationsgateway/productsConfiguration' in keep:           # older builds call it 'configuration'
    routes['GET '+pg+'configuration']={'status':200,'body':keep['/productapplicationsgateway/productsConfiguration']}
routes['POST '+pg+'email/check']={'status':200,'body':True}                # recorded: 'true' = the email was accepted (false = rejected)
routes['POST '+pg+'personal/application']={'status':200,'body':dict(APP,reasons=None)}
routes['PUT '+pg+'personal/application/*']={'status':200,'body':APP}
routes['POST www.ig.com/ws-ma-proxy/client/attribute/lookup/*']={'status':200,'body':{'id':''}}
json.dump(routes,open(RT,'w'),indent=1,sort_keys=True); print('mock routes now:',len(routes))
