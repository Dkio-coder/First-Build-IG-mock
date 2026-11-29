import http.server,socketserver,os,sys
HERE=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,HERE)
import mockapi
ROOT=os.path.join(HERE,'site')
os.chdir(ROOT)
REDIRECTS={'/':'/en/','/en/refer-a-friend-terms-and-conditions':'/en/site-terms-and-conditions/','/en/refer-a-friend-terms-and-conditions/':'/en/site-terms-and-conditions/','/en/welcome-rebate-terms-and-conditions':'/en/site-terms-and-conditions/','/en/welcome-rebate-terms-and-conditions/':'/en/site-terms-and-conditions/','/myig/goto/demo_to_live':'/en/application-form/','/forms/application-form-new':'/en/application-form/','/forms/application-form-new/':'/en/application-form/','/uk/welcome-page':'/en/','/uk/welcome-page/':'/en/','/en/welcome-page':'/en/','/en/welcome-page/':'/en/','/welcome-page':'/en/','/myig/goto/homepage':'/en/myig/dashboard/','/en/myig/goto/homepage':'/en/myig/dashboard/','/myig/goto/puredeal':'/en/myig/dashboard/','/myig/goto/dealing':'/en/myig/dashboard/'}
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
import io
DEMO_BADGE=(b'<div id="mirror-demo-badge" style="position:fixed;left:50%;bottom:6px;transform:translateX(-50%);z-index:2147483000;'
            b'background:rgba(17,17,17,.82);color:#fff;font:600 11px/1 system-ui,sans-serif;padding:5px 10px;border-radius:12px;'
            b'pointer-events:none;letter-spacing:.2px;white-space:nowrap">Internal training demo \xe2\x80\x94 unofficial copy, not IG</div>')
import re
def _mode_of(handler):
    m=re.search(r'(?:^|;\s*)mirror_mode=(demo|live)\b',handler.headers.get('Cookie') or '')
    return m.group(1) if m else None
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
            data=open(fs,'rb').read()
            i=data.rfind(b'</body>')
            extra=DEMO_BADGE
            data=data[:i]+extra+data[i:] if i>=0 else data+extra
            self.send_response(200); self.send_header('Content-Type','text/html; charset=utf-8'); self.send_header('Content-Length',str(len(data)))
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
        self._clear_mode=self._wtp_cookie          # every sign-in forgets the earlier Live/Demo choice
        path=self.path.split('?')[0].split('#')[0]
        # account chooser: /en/choose-account/select?mode=live|demo remembers the choice and opens the platform
        if path.rstrip('/')=='/en/choose-account/select':
            _m='demo' if 'mode=demo' in self.path else 'live'
            self._wtp_cookie=True; self._clear_mode=False; self._cookie_mode=_m
            self.send_response(302); self.send_header('Location','/web-platform/'); self.send_header('Set-Cookie','mirror_mode=%s; Path=/; SameSite=Lax'%_m); self.end_headers(); return
        # MyIG's "open the trading platform" link: /validate/api/goto/wtp?accountId=<id>  (the Demo account opens the Demo view, any other id the Live view)
        if re.search(r'/goto/(demo-)?wtp(v2)?$',path.rstrip('/')):          # /validate/api/goto/wtp, /myig/goto/demo-wtpv2, ...
            _m='demo' if ('accountId=MIRR0D' in self.path or '/_ext/demo.ig.com/' in path or '/goto/demo-' in path) else 'live'
            self._wtp_cookie=True; self._clear_mode=False; self._cookie_mode=_m
            self.send_response(302); self.send_header('Location','/web-platform/'); self.send_header('Set-Cookie','mirror_mode=%s; Path=/; SameSite=Lax'%_m); self.end_headers(); return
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
        # unknown page-like URL (no file extension) -> branded placeholder instead of bare 404
        if not os.path.exists(fs) and '.' not in os.path.basename(path.rstrip('/')) and '/_ext/' not in path:
            data=open(os.path.join(ROOT,'_not-mirrored.html'),'rb').read()
            self.send_response(404); self.send_header('Content-Type','text/html; charset=utf-8')
            self.send_header('Content-Length',str(len(data))); self.end_headers(); self.wfile.write(data); return
        return super().do_GET()
socketserver.TCPServer.allow_reuse_address=True
socketserver.ThreadingTCPServer(('',8080),H).serve_forever()
