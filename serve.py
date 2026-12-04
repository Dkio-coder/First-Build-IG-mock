import http.server,socketserver,os,sys
HERE=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,HERE)
import mockapi
ROOT=os.path.join(HERE,'site')
os.chdir(ROOT)
REDIRECTS={'/myig/documentsupload':'/_ext/mirror.local/documents/index.html','/myig/datafeeds':'/_ext/mirror.local/datafeeds/index.html','/':'/en/','/en/refer-a-friend-terms-and-conditions':'/en/site-terms-and-conditions/','/en/refer-a-friend-terms-and-conditions/':'/en/site-terms-and-conditions/','/en/welcome-rebate-terms-and-conditions':'/en/site-terms-and-conditions/','/en/welcome-rebate-terms-and-conditions/':'/en/site-terms-and-conditions/','/myig/goto/demo_to_live':'/en/application-form/','/forms/application-form-new':'/en/application-form/','/forms/application-form-new/':'/en/application-form/','/uk/welcome-page':'/en/','/uk/welcome-page/':'/en/','/en/welcome-page':'/en/','/en/welcome-page/':'/en/','/welcome-page':'/en/','/myig/goto/homepage':'/en/myig/dashboard/','/en/myig/goto/homepage':'/en/myig/dashboard/','/myig/goto/puredeal':'/en/myig/dashboard/','/myig/goto/dealing':'/en/myig/dashboard/'}
# single-page apps: any deep link serves the app shell
SIGNIN_PATHS={'/myig/goto/homepage','/en/myig/goto/homepage','/myig/goto/puredeal','/myig/goto/dealing'}
SPA=[('/en/myig/','/en/myig/dashboard/index.html'),('/web-platform/','/web-platform/index.html')]
import json
_RED={'m':0,'d':{}}
def _redirect_for(path):
    # redirects.json (built by tools/build_redirects.py): links to pages that are not mirrored -> the mirrored page that covers them
    f=os.path.join(HERE,'redirects.json')
    try:
        m=os.path.getmtime(f)
        if m!=_RED['m']: _RED['d']=json.load(open(f)); _RED['m']=m
    except OSError: return None
    return _RED['d'].get(path.rstrip('/') or '/')
import io, re
import time
# ---- pages that are not mirrored: send the visitor to the closest related page we do have, else to the landing page
_PAGES={'t':0,'list':[]}
_LOCALE=re.compile(r'^/(uk|us|au|de|fr|es|it|nl|se|no|pl|ae|za|sg|jp|cn|zh|ch|ie|en-[a-z]{2}|[a-z]{2}-[a-z]{2})(?=/|$)')
_STOP={'en','the','ig','and','of','to','for','a','in','on','uk','com','html','index','page','pages','www'}
def _page_list():
    if time.time()-_PAGES['t']<60 and _PAGES['list']: return _PAGES['list']
    out=[]
    base=os.path.join(HERE,'site') if os.path.isdir(os.path.join(HERE,'site','en')) else HERE
    for root,dirs,files in os.walk(os.path.join(base,'en')):
        if 'index.html' in files:
            rel='/'+os.path.relpath(root,base).replace(os.sep,'/')
            if rel.startswith('/en/myig') or rel.startswith('/en/validate'): continue
            out.append(rel.rstrip('/')+'/')
    _PAGES['t']=time.time(); _PAGES['list']=out
    return out
def _tok(s):
    return {(t[:-1] if len(t)>3 and t.endswith('s') and not t.endswith('ss') else t) for t in re.split(r'[^a-z0-9]+',s.lower()) if t and t not in _STOP and not t.isdigit() and len(t)>1}
def _related_page(path):
    """the mirrored page that best covers a URL we do not have: same page under /en/, nearest parent page, best match by the words in the address, else the landing page"""
    p=path.split('?')[0].rstrip('/') or '/'
    if p=='/myig' or p.startswith('/myig/'): return '/en/myig/dashboard/'
    m=_LOCALE.match(p); r=p[m.end():] if m else p
    r=r if r.startswith('/') else '/'+r
    r=re.sub(r'^/en(?=/|$)','',r) or ''
    pages=set(_page_list())
    if r and '/en'+r+'/' in pages: return '/en'+r+'/'
    parts=[x for x in r.split('/') if x]
    best,bs=None,0.0
    want=_tok(' '.join(parts[-3:]))
    if want:
        for pg in pages:
            have=_tok(pg)
            sh=len(want&have)
            if not sh: continue
            sc=sh*10+(5 if _tok(parts[-1] if parts else '')&_tok(pg.rstrip('/').rsplit('/',1)[-1]) else 0)-len(have)*0.5
            if sc>bs: best,bs=pg,sc
    anc=None
    for i in range(len(parts)-1,0,-1):                       # nearest parent page that exists (never just '/en/')
        c='/en/'+'/'.join(parts[:i])+'/'
        if c in pages: anc=c; break
    leaf=_tok(parts[-1]) if parts else set()
    if best and leaf and leaf<=_tok(best): return best       # a page that covers the whole last part of the address
    return anc or best or '/en/'                             # else the nearest section, else the closest word match, else the landing page
# IG's own tag manager container, which the captured pages still load.  It is what puts the cookie-consent banner on
# the page, configured for ig.com, so the choice it saves never applies here and the banner returns on every page.
# Nothing in this mirror wants the real container anyway: point it at a file that does nothing.
_NO_TAGS=((b'https://www.googletagmanager.com/gtm.js?id=', b'/_ext/mirror.local/no-tags.js?id='),
          (b'https://www.googletagmanager.com/ns.html?id=', b'about:blank#'))
def _no_tags(data):
    for a,b in _NO_TAGS: data=data.replace(a,b)
    return data
DEMO_BADGE=(b'<div id="mirror-demo-badge" style="position:fixed;left:50%;bottom:6px;transform:translateX(-50%);z-index:2147483000;'
            b'background:rgba(17,17,17,.82);color:#fff;font:600 11px/1 system-ui,sans-serif;padding:5px 10px;border-radius:12px;'
            b'pointer-events:none;letter-spacing:.2px;white-space:nowrap">Internal training demo \xe2\x80\x94 unofficial copy, not IG</div>')
import re
def _mode_of(handler):
    m=re.search(r'(?:^|;\s*)mirror_mode=(demo|live)\b',handler.headers.get('Cookie') or '')
    return m.group(1) if m else None
def _sid_of(handler):
    m=re.search(r'(?:^|;\s*)mirror_sid=([A-Za-z0-9_-]+)',handler.headers.get('Cookie') or '')
    return m.group(1) if m else None
def _logged_in(handler):
    """is this visitor's mirror_sid cookie linked to a real, logged-in account (table trading.users via auth.py)?
    Everything that opens MyIG or the trading platform checks this first -- see do_GET's SIGNIN_PATHS / choose-account / goto-wtp handling."""
    import auth
    sid=_sid_of(handler)
    return bool(sid and auth.visitor_user_id(sid))
def _has_demo(handler):
    """has the logged-in account created its practice (Demo) account yet?  Until it has, there is nothing to open: the
    Demo platform links go back to MyIG, where its own "create a demo account" panel is."""
    import auth
    sid=_sid_of(handler)
    return bool(sid and auth.has_demo_account(auth.visitor_user_id(sid)))
from urllib.parse import quote
def _origin(handler):
    po=(re.split(r'[,\s]+',os.environ.get('PUBLIC_ORIGIN','').strip()) or [''])[0].rstrip('/')        # ONE address (a proxy such as Vercel is what visitors use); if a list is given, the first
    if po.startswith(('http://','https://')):
        return po.split('://',1)[0],po.split('://',1)[1]
    host=(handler.headers.get('X-Forwarded-Host') or handler.headers.get('Host') or '').split(',')[0].strip()
    scheme=(handler.headers.get('X-Forwarded-Proto') or 'http').split(',')[0].strip()
    return scheme,host
def _is_local(host):
    h=host.split(':')[0].lower()
    return h in ('','localhost','127.0.0.1','[::1]')
_REHOST=re.compile(r'^/web-platform/(index\.html|assets/(import-map-loader|vendor)-[0-9a-f]+\.js)$')
# The platform picks which environment it is in by taking the first label of its own hostname, turning 'www' into
# 'deal', and returning the first availableIgEnvironments entry whose address contains that word -- so on any address
# starting with www. the word is 'deal', and 'https://demo-deal.ig.com' matches before anything else.  It would then
# call the real IG host for everything, get HTML back instead of JSON, and fail to start at all.  These three are
# pointed at the address in use as well, leaving nothing for it to match and its own default (prod) to stand.
_ENV_HOSTS=(b'https%3A%2F%2Fdemo-deal.ig.com',b'https%3A%2F%2Fweb-deal.ig.com',b'https%3A%2F%2Fnet-deal.ig.com')
def _rehost(data,p,handler):
    """the platform was patched to know 'localhost' (hostname tables) and to call its API at http://localhost:8080; on any other address those names are swapped for the one in use"""
    if not _REHOST.match(p): return data
    scheme,host=_origin(handler)
    if _is_local(host): return data
    name=host.split(':')[0]
    here=quote('%s://%s'%(scheme,host),safe='').encode()
    data=data.replace(b'"localhost":',('"%s":'%name).encode()).replace(b'http%3A%2F%2Flocalhost%3A8080',here)
    for h in _ENV_HOSTS: data=data.replace(h,here)
    return data
NO_BADGE=('/onboarding-form','/_ext/','/fe-cob','/roadblocks')      # pages that load inside frames
class H(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        # every normal page carries a small 'internal training demo' label so the copy cannot be mistaken for the real site
        p=self.path.split('?')[0].split('#')[0]
        fs=self.translate_path(p)
        if os.path.isdir(fs):
            if not p.endswith('/') and not p.startswith('/en/myig/'): return super().send_head()      # MyIG pages are app routes: no redirect to '.../' (its router does not match that)
            fs=os.path.join(fs,'index.html')
        if fs.endswith('.html') and os.path.isfile(fs) and not p.startswith(NO_BADGE):
            data=_no_tags(_rehost(open(fs,'rb').read(),p+'index.html' if p.endswith('/') else p,self))      # '/web-platform/' is served from its index.html
            i=data.rfind(b'</body>')
            extra=DEMO_BADGE
            data=data[:i]+extra+data[i:] if i>=0 else data+extra
            self.send_response(200); self.send_header('Content-Type','text/html; charset=utf-8'); self.send_header('Content-Length',str(len(data)))
            self.end_headers(); return io.BytesIO(data)
        if _REHOST.match(p) and os.path.isfile(fs) and not _is_local(_origin(self)[1]):         # JS tables that name the host: sent with the address in use
            data=_rehost(open(fs,'rb').read(),p,self)
            self.send_response(200); self.send_header('Content-Type','text/javascript; charset=utf-8'); self.send_header('Content-Length',str(len(data)))
            self.end_headers(); return io.BytesIO(data)
        return super().send_head()
    def guess_type(self,path):
        if '/assets/svg/' in path: return 'image/svg+xml'
        if path.endswith('/customeragreements'): return 'application/pdf'
        if path.endswith('.webp'): return 'image/webp'
        if path.endswith('.mjs'): return 'text/javascript'
        return super().guess_type(path)
    def _static_exists(self,path):
        fs=self.translate_path(path)
        return os.path.isfile(fs) or os.path.isfile(os.path.join(fs,'index.html'))
    def send_response(self,code,*a,**k):
        # temporary: the platform's own error card says nothing about what failed.  Trace what it asked for and what it
        # got (paths and statuses only), so a live failure can be read back instead of guessed at.
        try:
            _p=self.path.split('?')[0]
            _asset=_p.endswith(('.js','.css','.png','.jpg','.svg','.woff','.woff2','.ico','.gif','.map'))
            _asset=_asset or _p in ('/_mirror/events','/_mirror/prices','/_mirror/account','/_mirror/telemetry')   # polled every second or two: drowns out everything else
            _ref=self.headers.get('Referer') or ''
            if ('/web-platform/' in _ref or '/onboarding-form' in _ref+_p or '/en/myig/' in _ref) and '/debug/' not in _p and (code>=300 or not _asset):
                mockapi._debug_log('%s %s -> %s'%(self.command,_p,code))
        except Exception: pass
        return super().send_response(code,*a,**k)
    def do_OPTIONS(self):
        if not mockapi.respond(self,'OPTIONS'): self.send_error(404)
    def do_POST(self):
        if not mockapi.respond(self,'POST'): self.send_error(404)
    def do_PUT(self):
        if not mockapi.respond(self,'PUT'): self.send_error(404)
    def do_DELETE(self):
        if not mockapi.respond(self,'DELETE'): self.send_error(404)
    def end_headers(self):
        self.send_header('Cache-Control','no-cache, must-revalidate')   # always pick up mirror fixes
        if getattr(self,'_wtp_cookie',False): [self.send_header('Set-Cookie',c) for c in mockapi.session_cookies(getattr(self,'_cookie_mode','live'))]
        if getattr(self,'_clear_mode',False): self.send_header('Set-Cookie','mirror_mode=; Path=/; Max-Age=0')
        if getattr(self,'_wtp_cookie',False) and 'mirror_sid=' not in (self.headers.get('Cookie') or ''): self.send_header('Set-Cookie','mirror_sid=%s; Path=/; SameSite=Lax'%__import__('uuid').uuid4().hex)
        if getattr(self,'_signup_sid',None) and not getattr(self,'_force_sid',None) and 'mirror_sid=' not in (self.headers.get('Cookie') or ''): self.send_header('Set-Cookie','mirror_sid=%s; Path=/; SameSite=Lax'%self._signup_sid)
        # logging in (or finishing sign-up) replaces whatever mirror_sid a visitor had -- even an existing one -- with the account's own fixed
        # sid (auth.sid_for_user), so trading history / preferences / 2FA (all keyed by sid, all in the database) come back the same from any browser
        if getattr(self,'_force_sid',None): self.send_header('Set-Cookie','mirror_sid=%s; Path=/; SameSite=Lax'%self._force_sid)
        if getattr(self,'_2fa_ok',False): self.send_header('Set-Cookie','mirror_2fa_ok=1; Path=/; SameSite=Lax')
        super().end_headers()
    def do_GET(self):
        # the onboarding form hands the whole page to /registration/<action> when it finishes: login-type actions -> login page
        _q=self.path.split('?')[0].rstrip('/')
        if _q=='/registration' or _q.startswith('/registration/'):
            _act=_q[len('/registration/'):]
            _to='/en/' if _act in ('homepage','logout','international-clients','tastyfxhomepage') else ('/en/help-and-support/' if _act=='contactIg' else '/en/login/')
            self.send_response(302); self.send_header('Location',_to); self.end_headers(); return
        # onboarding form: serve the captured page at the standard Next.js address (basePath + page route)
        _p = self.path.split('?')[0]
        if _p.rstrip('/') == '/onboarding-form/igintl/en_GB/ig/desktop/profile':
            self.path = '/onboarding-form/app/igintl/en_GB/ig/desktop/profile.html' + (('?' + self.path.split('?', 1)[1]) if '?' in self.path else '')
        self._wtp_cookie=self.path.split('?')[0].rstrip('/') in SIGNIN_PATHS
        if self._wtp_cookie and not _logged_in(self):      # no real, logged-in account behind this cookie -> sign in first
            self._wtp_cookie=False
            self.send_response(302); self.send_header('Location','/en/login/?next='+quote(self.path,safe='')); self.end_headers(); return
        self._clear_mode=self._wtp_cookie          # every sign-in forgets the earlier Live/Demo choice
        if self._wtp_cookie:                       # a fresh sign-in: once 2FA is active, it is asked for here, once, before MyIG opens
            import twofactor
            _vid=_sid_of(self)
            if _vid and twofactor.is_active(_vid) and not re.search(r'(?:^|;\s*)mirror_2fa_ok=1\b',self.headers.get('Cookie') or ''):
                self._wtp_cookie=False; self._clear_mode=False     # not signed in yet -- the code must be confirmed first
                self.send_response(302); self.send_header('Location','/_ext/mirror.local/twofactor/login-check/index.html?next='+quote(self.path,safe='')); self.end_headers(); return
        path=self.path.split('?')[0].split('#')[0]
        # account chooser: /en/choose-account/select?mode=live|demo remembers the choice and opens the platform
        if path.rstrip('/')=='/en/choose-account/select':
            if not _logged_in(self):
                self.send_response(302); self.send_header('Location','/en/login/?next='+quote(self.path,safe='')); self.end_headers(); return
            _m='demo' if 'mode=demo' in self.path else 'live'
            if _m=='demo' and not _has_demo(self):
                self.send_response(302); self.send_header('Location','/en/myig/dashboard/'); self.end_headers(); return
            self._wtp_cookie=True; self._clear_mode=False; self._cookie_mode=_m
            self.send_response(302); self.send_header('Location','/web-platform/'); self.send_header('Set-Cookie','mirror_mode=%s; Path=/; SameSite=Lax'%_m); self.end_headers(); return
        # MyIG's "open the trading platform" link: /validate/api/goto/wtp?accountId=<id>  (the Demo account opens the Demo view, any other id the Live view)
        if re.search(r'/goto/(demo-)?wtp(v2)?$',path.rstrip('/')):          # /validate/api/goto/wtp, /myig/goto/demo-wtpv2, ...
            if not _logged_in(self):
                self.send_response(302); self.send_header('Location','/en/login/?next='+quote(self.path,safe='')); self.end_headers(); return
            _m='demo' if (('accountId='+mockapi.DEMO_ACCOUNT_ID) in self.path or '/_ext/demo.ig.com/' in path or '/goto/demo-' in path) else 'live'
            if _m=='demo' and not _has_demo(self):      # no practice account yet -- MyIG is where one is created
                self.send_response(302); self.send_header('Location','/en/myig/dashboard/'); self.end_headers(); return
            self._wtp_cookie=True; self._clear_mode=False; self._cookie_mode=_m
            self.send_response(302); self.send_header('Location','/web-platform/'); self.send_header('Set-Cookie','mirror_mode=%s; Path=/; SameSite=Lax'%_m); self.end_headers(); return
        # MyIG and the platform are only reached, normally, through the gated redirects above -- but a visitor can still type
        # one of their URLs directly, so check again here too (API calls under /en/myig/api/ get their own 401 from mockapi.py)
        if ((path.startswith('/en/myig/') and not path.startswith('/en/myig/api/')) or path.rstrip('/')=='/web-platform' or path.startswith('/web-platform/')) and not _logged_in(self):
            self.send_response(302); self.send_header('Location','/en/login/?next='+quote(self.path,safe='')); self.end_headers(); return
        # the platform itself needs an opened account: none yet -> MyIG dashboard, where the account is picked
        if path.rstrip('/')=='/web-platform' and not _mode_of(self):
            self.send_response(302); self.send_header('Location','/en/myig/dashboard/'); self.end_headers(); return
        if path in REDIRECTS and REDIRECTS[path]!=path:
            self.send_response(302); self.send_header('Location',REDIRECTS[path]); self.end_headers(); return
        fs=self.translate_path(path)
        if not self._static_exists(path) and '.' not in os.path.basename(path.rstrip('/')):
            _t=_redirect_for(path)
            if _t:
                self.send_response(302); self.send_header('Location',_t if _t.endswith('/') else _t+'/'); self.end_headers(); return
        # AEM serves 'image.adaptive.X.jpg' and 'image.adaptive.X.jpg/<name>.jpg' as the same image:
        # if a folder named like an image holds exactly one file, serve that file.
        if os.path.isdir(fs) and os.path.splitext(fs.rstrip('/'))[1].lower() in ('.jpg','.jpeg','.png','.webp','.gif') and not os.path.exists(os.path.join(fs,'index.html')):
            files=[x for x in os.listdir(fs) if os.path.isfile(os.path.join(fs,x))]
            if len(files)==1:
                self.path=path.rstrip('/')+'/'+files[0]
                return super().do_GET()
        if not self._static_exists(path):
            # 1) local stand-in for IG's data APIs (recorded shape, empty values)
            if mockapi.respond(self,'GET'): return
            # 2) dashboard single-page apps: deep links serve the app shell
            for prefix,shell in SPA:
                if path.startswith(prefix) and '.' not in os.path.basename(path.rstrip('/')) and os.path.isfile(os.path.join(ROOT,shell.lstrip('/'))):   # real files that are missing stay 404
                    self.path=shell; return super().do_GET()
        # unknown page-like URL (no file extension): a browser navigation goes to the closest related mirrored page (else the landing page); other requests keep a plain 404
        if not os.path.exists(fs) and '.' not in os.path.basename(path.rstrip('/')) and '/_ext/' not in path:
            if 'text/html' in (self.headers.get('Accept') or '') and not path.startswith(('/en/myig/','/web-platform/')):
                _t=_related_page(path)
                if _t and _t!=path and _t!=path+'/':
                    self.send_response(302); self.send_header('Location',_t); self.end_headers(); return
            data=open(os.path.join(ROOT,'_not-mirrored.html'),'rb').read()
            self.send_response(404); self.send_header('Content-Type','text/html; charset=utf-8')
            self.send_header('Content-Length',str(len(data))); self.end_headers(); self.wfile.write(data); return
        return super().do_GET()
socketserver.TCPServer.allow_reuse_address=True
PORT=int(os.environ.get('PORT') or 8080)              # hosting platforms hand the port over in $PORT
socketserver.ThreadingTCPServer(('',PORT),H).serve_forever()
