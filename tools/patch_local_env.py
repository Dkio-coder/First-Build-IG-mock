"""Make the mirrored dashboards treat 'localhost' like the production host (deal.ig.com / www.ig.com).
usage: patch_local_env.py site_dir"""
import re, sys, glob, os
site = sys.argv[1]
pat = re.compile(r'("deal\.ig\.com"\s*:\s*)("(?:[^"\\]|\\.)*")')
n = 0
for f in glob.glob(os.path.join(site, 'web-platform/assets/**/*.js'), recursive=True):
    t = open(f, encoding='utf-8', errors='surrogateescape').read()
    if '"deal.ig.com"' in t and '"localhost"' not in t:
        t2 = pat.sub(lambda m: m.group(1) + m.group(2) + ',"localhost":' + m.group(2), t)
        if t2 != t:
            open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t2); n += 1; print('patched', os.path.basename(f))
OLD = '.split(".")[0].replace("www","deal")'
NEW = OLD   # 'localhost' then matches the prod API host below (http://localhost:8080)
for f in glob.glob(os.path.join(site, 'web-platform/assets/**/*.js'), recursive=True):
    t = open(f, encoding='utf-8', errors='surrogateescape').read()
    if OLD in t and NEW not in t:
        open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t.replace(OLD, NEW)); n += 1; print('env-by-host patched', os.path.basename(f))
print('files patched:', n)

# point the platform's production API host at this server (config is URL-encoded JSON in a <meta>)
import json
from urllib.parse import unquote, quote
p = os.path.join(site, 'web-platform/index.html')
h = open(p, encoding='utf-8').read()
m = re.search(r'(name="platform/config/environment" content=")([^"]*)(")', h)
if m:
    c = json.loads(unquote(m.group(2)))
    c['availableIgEnvironments']['prod'] = 'http://localhost:8080'
    open(p, 'w', encoding='utf-8').write(h[:m.start(2)] + quote(json.dumps(c, separators=(',', ':')), safe='') + h[m.end(2):])
    print('platform config: prod API host -> http://localhost:8080')

# ---- mirror login: accept any input locally; credentials are never sent anywhere -------------
OLD_LOGIN = 'i.prototype.login=function(e){e.redirectUrl='
NEW_LOGIN = 'i.prototype.login=function(e){return Promise.resolve({redirectUrl:"/myig/goto/homepage"})};i.prototype._loginOriginal=function(e){e.redirectUrl='
for f in glob.glob(os.path.join(site, 'fe-login-sdk/*/ig-fe-login-min.js')):
    t = open(f, encoding='utf-8', errors='surrogateescape').read()
    if OLD_LOGIN in t:
        open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t.replace(OLD_LOGIN, NEW_LOGIN)); print('login stubbed in', f)
OLD_AUTH = '"https://"+u+".ig.com/"+c+"/validate/api"'
for f in glob.glob(os.path.join(site, 'etc.clientlibs/**/clientlibs_login.min.js'), recursive=True):
    t = open(f, encoding='utf-8', errors='surrogateescape').read()
    if OLD_AUTH in t:
        open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t.replace(OLD_AUTH, '"/"+c+"/validate/api"')); print('auth url local in', f)

# ---- any hostname the platform does not know must behave like production (never fall back to IG's test servers) ----
FALLBACKS = [
    ('web-platform/assets/vendor-*.js', 'i=this.config.IG_ENVS.TEST\nlet n\nfor(n in t)', 'i=this.config.IG_ENVS.PROD\nlet n\nfor(n in t)'),
    ('web-platform/assets/vendor-*.js', 't[window.location.hostname]||"test"', 't[window.location.hostname]||"prod"'),
    ('web-platform/assets/import-map-loader-*.js', 'e[window.location.hostname]||e.dev', 'e[window.location.hostname]||e["deal.ig.com"]'),
    ('web-platform/assets/import-map-loader-*.js', 'p[window.location.hostname]||p.dev', 'p[window.location.hostname]||p["deal.ig.com"]'),
]
for pat_, old_, new_ in FALLBACKS:
    for f in glob.glob(os.path.join(site, pat_)):
        t = open(f, encoding='utf-8', errors='surrogateescape').read()
        if old_ in t:
            open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t.replace(old_, new_)); print('fallback ->prod in', os.path.basename(f), '|', old_[:40])

# ---- the encoded <meta> config still holds IG's absolute URLs: point APP.URLS at this server ----
LOCAL_HOSTS = {'www.ig.com': '', 'demo.ig.com': '', 'deal.ig.com': '', 'demo-deal.ig.com': '', 'cpm.ig.com': '', 'demo-cpm.ig.com': '',
               'api.ig.com': '/_ext/api.ig.com', 'demo-api.ig.com': '/_ext/demo-api.ig.com', 'dgs.ig.com': '/_ext/dgs.ig.com',
               'demo-dgs.ig.com': '/_ext/dgs.ig.com'}
def _localise(o):
    if isinstance(o, dict): return {k: _localise(v) for k, v in o.items()}
    if isinstance(o, str):
        m = re.match(r'^https?://([A-Za-z0-9.-]+)(.*)$', o)
        if m and m.group(1) in LOCAL_HOSTS: return LOCAL_HOSTS[m.group(1)] + m.group(2)
    return o
p = os.path.join(site, 'web-platform/index.html')
h = open(p, encoding='utf-8').read()
m = re.search(r'(name="platform/config/environment" content=")([^"]*)(")', h)
if m:
    c = json.loads(unquote(m.group(2)))
    for env in ('prod', 'demo'):
        c['APP']['URLS']['logout'][env] = '/en/'            # signing out ends on the mirrored landing page
    c['APP']['URLS'] = {k: (_localise(v) if k != 'logout' else v) for k, v in c['APP']['URLS'].items()}
    open(p, 'w', encoding='utf-8').write(h[:m.start(2)] + quote(json.dumps(c, separators=(',', ':')), safe='') + h[m.end(2):])
    print('platform config: APP.URLS localised, logout -> /en/')

# ---- logout target comes only from APP.URLS.logout (ignore any saved 'exitUrl' cookie) ----
for f in glob.glob(os.path.join(site, 'web-platform/assets/vendor-*.js')):
    t = open(f, encoding='utf-8', errors='surrogateescape').read()
    OLDX = 'logoutUrl:(0,r.or)("exitUrl","fallbackExitUrl")'
    if OLDX in t:
        open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t.replace(OLDX, 'logoutUrl:(0,r.reads)("fallbackExitUrl")')); print('logout ignores exitUrl cookie in', os.path.basename(f))

# ---- charts: give the chart module its background-worker location explicitly (its auto-detection fails once hosts are rewritten) ----
for f in glob.glob(os.path.join(site, '_ext/charts.ig.com/chartsIgDesktopPlatform/*/ig-charts.js')):
    t = open(f, encoding='utf-8', errors='surrogateescape').read()
    OLDW = 'fC.p="",fC.b=new URL('
    if OLDW in t:
        open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t.replace(OLDW, 'fC.p="/_ext/charts.ig.com/candelabrum/workers/",fC.b=new URL(', 1))
        print('chart worker path set in', f.split('chartsIgDesktopPlatform/')[1])

# ---- chart worker: its data endpoints are relative paths after host rewriting; give them the page origin as base ----
for f in glob.glob(os.path.join(site, '_ext/charts.ig.com/candelabrum/workers/*.mjs')):
    t = open(f, encoding='utf-8', errors='surrogateescape').read()
    OLDU = 'new URL("string"==typeof e?e:e.href)'
    if OLDU in t:
        open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t.replace(OLDU, 'new URL("string"==typeof e?e:e.href,self.location.origin)')); print('chart worker urls fixed:', t.count(OLDU), 'in', os.path.basename(f))

# ---- price streaming (Lightstreamer): never contact IG's streaming hosts; point at this server so it fails fast and stays local ----
for f in glob.glob(os.path.join(site, 'web-platform/assets/vendor-*.js')) + glob.glob(os.path.join(site, 'web-platform/assets/iggroup*/app-*.js')):
    t = open(f, encoding='utf-8', errors='surrogateescape').read()
    t2 = re.sub(r'return`https://\$\{this\._resolveDomain\(\)\}\$\{(\w+)\.domain\}ig\.com`', 'return location.origin', t)
    t2 = re.sub(r'return`https://\$\{(\w+)\}\$\{(\w+)\.domain\}ig\.com`', 'return location.origin', t2)
    if t2 != t:
        open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t2); print('streaming host -> local in', os.path.relpath(f, site))

# ---- charts: unknown hostnames (localhost) must use the 'live' settings server (mirrored under /_ext/charts.ig.com/), not IG's dev cloud ----
for f in glob.glob(os.path.join(site, '_ext/charts.ig.com/chartsIgDesktopPlatform/*/ig-charts.js')):
    t = open(f, encoding='utf-8', errors='surrogateescape').read(); o = t
    t = t.replace('ug().ig[t||"dev"].chartsMiddleware', 'ug().ig[t||"live"].chartsMiddleware')
    t = t.replace('_endpointToURL(e){return new URL(e.replace(/^\\//,""),`${hg.getInstance().getMiddlewareOrigin().replace(/\\/$/,"")}/`)}',
                  '_endpointToURL(e){return new URL(e.replace(/^\\//,""),new URL(`${hg.getInstance().getMiddlewareOrigin().replace(/\\/$/,"")}/`,location.origin).href)}')
    if t != o:
        open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t); print('chart settings host -> local live in', f.split('chartsIgDesktopPlatform/')[1])

# ---- internal training demo: TradingView chart widget in the platform's Chart tab (site/web-platform/mirror-tv.js) ----
p = os.path.join(site, 'web-platform/index.html')
h = open(p, encoding='utf-8').read()
if 'mirror-tv.js' not in h:
    open(p, 'w', encoding='utf-8').write(h.replace('</body>', '<script src="mirror-tv.js"></script></body>', 1)); print('mirror-tv.js added to platform page')

# ---- internal training demo: replace IG's streaming client with a stand-in that polls /_mirror/prices (third-party quotes) ----
import shutil
_shim = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'mirror', 'ls-shim.js')
for f in glob.glob(os.path.join(site, 'web-platform/assets/lightstreamer-core.min-*.js')):
    if os.path.isfile(_shim):
        shutil.copyfile(_shim, f); print('streaming client stand-in installed:', os.path.basename(f))

# ---- telemetry & analytics OFF in the internal demo: nothing about the visitors is sent to IG, Google or Optimizely ----
TELE = '/_mirror/telemetry'     # served by mockapi.py: answers 204 and discards the body
_tele_expr = '(location.origin+"%s")' % TELE
p = os.path.join(site, 'web-platform/index.html')
h = open(p, encoding='utf-8').read(); o = h
h = h.replace('url:"https://"+e.subdomain+".ig.com/telemetrygateway/collect"', 'url:location.origin+"%s"' % TELE)      # Grafana Faro telemetry
h = h.replace("f.parentNode.insertBefore(j,f);", "/* tag manager (analytics) disabled in the demo */")                     # Google/IG tag manager loader
if h != o: open(p, 'w', encoding='utf-8').write(h); print('platform page: telemetry + tag manager switched off')
for f in glob.glob(os.path.join(site, '_ext/charts.ig.com/chartsIgDesktopPlatform/*/ig-charts.js')):
    t = open(f, encoding='utf-8', errors='surrogateescape').read(); o = t
    t = re.sub(r'"(?:https?://[a-z-]*api\.ig\.com|/_ext/[a-z-]*api\.ig\.com)/telemetrygateway/collect"', _tele_expr, t)
    t = re.sub(r'"(?:https?://[a-z-]*telemetrygatewayhttp\.ig\.com|/_ext/[a-z-]*telemetrygatewayhttp\.ig\.com)"', _tele_expr, t)
    if t != o: open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t); print('chart telemetry switched off in', f.split('chartsIgDesktopPlatform/')[1])
for f in glob.glob(os.path.join(site, '_ext/charts.ig.com/candelabrum/workers/*.mjs')):
    t = open(f, encoding='utf-8', errors='surrogateescape').read(); o = t
    t = re.sub(r'https?://[a-z-]*telemetrygatewayhttp\.ig\.com', 'http://telemetry.invalid', t)          # never resolves, never leaves the machine
    if t != o: open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t); print('chart worker telemetry address made inert')
for f in glob.glob(os.path.join(site, 'web-platform/assets/optimizely-sdk-*.js')):
    t = open(f, encoding='utf-8', errors='surrogateescape').read(); o = t
    t = t.replace('url:"https://logx.optimizely.com/v1/events"', 'url:location.origin+"%s"' % TELE)           # experiment events (the flag-file download stays)
    if t != o: open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t); print('optimizely event reporting switched off')

# ---- internal training demo: market news (Notifications) + public posts (Posts) in the platform's right-hand feed panel ----
_NEWS_ITEM = ('case"MARKET_NEWS":case"MARKET_POST":return n.a.createElement("div",{className:"feed-item feed-item--twitter",style:{cursor:"pointer"},'
              '"data-testid":"feed-item-"+e.metadata.source,onClick:()=>window.open(e.content.url,"_blank","noopener,noreferrer")},'
              'n.a.createElement("div",{className:"feed-item_header"},n.a.createElement("div",{className:"feed-item_header-titles"},'
              'n.a.createElement("div",{className:"feed-item_header-title"},e.content.source),'
              'e.content.author?n.a.createElement("div",{className:"feed-item_header-subtitle"},e.content.author):null),'
              'n.a.createElement(Gt,{timestamp:e.metadata.eventTimestamp})),'
              'n.a.createElement("div",{className:"feed-item_section feed-item_tweet"},e.content.title));')
for f in glob.glob(os.path.join(site, 'web-platform/assets/iggroupfeed/app-*.js')):
    t = open(f, encoding='utf-8', errors='surrogateescape').read(); o = t
    if 'MARKET_NEWS' not in t:
        t = t.replace('const Tt=["TWITTER"],Xt=["PRICE_ALERT","PRICE_CHANGE_ALERT","INDICATOR_ALERT","ORDER_NOTIFICATION","CRYPTO_TRANSFER_NOTIFICATION","IG_TV"]',
                      'const Tt=["TWITTER","MARKET_POST"],Xt=["PRICE_ALERT","PRICE_CHANGE_ALERT","INDICATOR_ALERT","ORDER_NOTIFICATION","CRYPTO_TRANSFER_NOTIFICATION","IG_TV","MARKET_NEWS"]', 1)
        t = re.sub(r'(case"IG_TV":return n\.a\.createElement\(oi,\{data:e,measure:F,selectIgTv:r,t:u\}\)\s*)default:', lambda m_: m_.group(1) + _NEWS_ITEM + 'default:', t, count=1)
    if t != o:
        open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t); print('feed panel: market news + posts layout added')

# ---- news/posts layout v2: source icon (left) + market icon (right of the title block), both served from site/assets/ ----
_NEWS_ITEM_V2 = ('case"MARKET_NEWS":case"MARKET_POST":return n.a.createElement("div",{className:"feed-item feed-item--twitter",style:{cursor:"pointer"},'
    '"data-testid":"feed-item-"+e.metadata.source,onClick:()=>window.open(e.content.url,"_blank","noopener,noreferrer")},'
    'n.a.createElement("div",{className:"feed-item_header",style:{alignItems:"center"}},'
    'e.content.icon?n.a.createElement("img",{src:e.content.icon,alt:"",width:30,height:30,style:{borderRadius:"50%",marginRight:10,objectFit:"contain",background:"#fff",border:"1px solid #e3e6ea",flex:"0 0 30px"},onError:ev=>{ev.target.style.display="none"}}):null,'
    'n.a.createElement("div",{className:"feed-item_header-titles"},n.a.createElement("div",{className:"feed-item_header-title"},e.content.source),'
    'n.a.createElement("div",{className:"feed-item_header-subtitle"},e.content.author?e.content.author:e.content.marketLabel)),'
    'e.content.market?n.a.createElement("img",{src:"/assets/market-icons/"+e.content.market+".svg",alt:e.content.marketLabel||"",title:e.content.marketLabel||"",width:22,height:22,style:{marginRight:8,flex:"0 0 22px"}}):null,'
    'n.a.createElement(Gt,{timestamp:e.metadata.eventTimestamp})),'
    'n.a.createElement("div",{className:"feed-item_section feed-item_tweet"},e.content.title));')
for f in glob.glob(os.path.join(site, 'web-platform/assets/iggroupfeed/app-*.js')):
    t = open(f, encoding='utf-8', errors='surrogateescape').read(); o = t
    t = re.sub(r'case"MARKET_NEWS":case"MARKET_POST":return .*?\)\);(?=default:)', lambda m_: _NEWS_ITEM_V2, t, count=1, flags=re.S)
    if t != o:
        open(f, 'w', encoding='utf-8', errors='surrogateescape').write(t); print('feed panel layout upgraded: source icon + market icon')

# ---- MyIG lists the Live account (this server) and the Demo account (same server, /_ext/demo.ig.com), as in the recorded dashboard ----
_ep = os.path.join(site, 'en/myig/api/endpoints')
if os.path.isfile(_ep):
    _d = json.load(open(_ep))
    if _d.get('URLS', {}).get('DEMO') != '/_ext/demo.ig.com':
        _d['URLS']['DEMO'] = '/_ext/demo.ig.com'; json.dump(_d, open(_ep, 'w'), separators=(',', ':')); print('MyIG endpoints: demo base set')

# ---- MyIG (dashboard etc.): its bundled streaming client is swapped for the same stand-in as the platform ----
#      (no connection to IG's streaming hosts; balances come from ls-shim.js: Demo account $20,000, Live zero)
_shim_src = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'mirror', 'ls-shim.js')
if os.path.isfile(_shim_src) and os.path.isdir(os.path.join(site, 'myigfe')):
    shutil.copyfile(_shim_src, os.path.join(site, 'myigfe', 'ls-shim.js'))
    for _v in glob.glob(os.path.join(site, 'myigfe/*/js/vendors.js')):
        _bk = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'backup', 'myig-vendors.orig.js')
        if not os.path.exists(_bk): shutil.copyfile(_v, _bk)
        _t = open(_v, encoding='utf-8', errors='surrogateescape').read()
        _a = 'var k=S.LSLightstreamerClient,w=S.LSSubscription,'
        if _a in _t and '__mirrorLS' not in _t:
            open(_v, 'w', encoding='utf-8', errors='surrogateescape').write(_t.replace(_a, 'var __m=window.__mirrorLS||{},k=__m.LightstreamerClient||S.LSLightstreamerClient,w=__m.Subscription||S.LSSubscription,', 1))
            print('MyIG vendors.js: streaming client swapped for the stand-in')
    _tag = '<script defer="defer" src="/myigfe/ls-shim.js"></script>'
    for _pg in glob.glob(os.path.join(site, 'en/myig/**/index.html'), recursive=True):
        _h = open(_pg, encoding='utf-8', errors='surrogateescape').read(); _o = _h
        _h = _h.replace(_tag, '')                                   # (re)insert in front of vendors.js so the stand-in exists before the bundle runs
        _m = re.search(r'<script[^>]*myigfe/[^"]*/js/vendors\.js"[^>]*></script>', _h)
        if _m: _h = _h[:_m.start()] + _tag + _h[_m.start():]
        if _h != _o: open(_pg, 'w', encoding='utf-8', errors='surrogateescape').write(_h); print('stand-in placed before vendors.js:', os.path.relpath(_pg, site))

# ---- MyIG dashboard: partner banner (the original comes from an Optimizely experiment, which is off in this copy) ----
_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_png = os.path.join(_root, 'c4d4f0da6d8b42d197c29c2ba32f0191.png')
if os.path.isfile(_png):
    os.makedirs(os.path.join(site, 'assets', 'dashboard'), exist_ok=True)
    shutil.copyfile(_png, os.path.join(site, 'assets', 'dashboard', 'partner-banner.png'))
_dash = os.path.join(site, 'en/myig/dashboard/index.html')
if os.path.isfile(_dash) and os.path.isfile(os.path.join(site, 'myigfe', 'mirror-dashboard.js')):
    _h = open(_dash, encoding='utf-8', errors='surrogateescape').read()
    if 'mirror-dashboard.js' not in _h:
        open(_dash, 'w', encoding='utf-8', errors='surrogateescape').write(_h.replace('</body>', '<script defer src="/myigfe/mirror-dashboard.js"></script></body>', 1)); print('dashboard: banner script added')

# ---- Dark theme: only the light stylesheet was recorded, so an approximate dark one is generated from it (see tools/make_dark_theme.py) ----
_dark = os.path.join(site, 'web-platform/assets/themes/dark-a548a7f420efa19f414eb40e8f93c2a7.css')
if not os.path.exists(_dark):
    import subprocess
    subprocess.run([sys.executable, '-I', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'make_dark_theme.py'), site], check=False)

# ---- market lists: live Change / % Change columns (and ETF stand-ins) -- see site/web-platform/mirror-lists.js ----
_pi = os.path.join(site, 'web-platform/index.html')
_h = open(_pi, encoding='utf-8').read()
if 'mirror-lists.js' not in _h and os.path.isfile(os.path.join(site, 'web-platform/mirror-lists.js')):
    open(_pi, 'w', encoding='utf-8').write(_h.replace('</body>', '<script src="mirror-lists.js"></script></body>', 1)); print('mirror-lists.js added to platform page')

# ---- asset News tab: headlines open the original article (see site/web-platform/mirror-news.js; the data comes from newssvc.py) ----
_h = open(_pi, encoding='utf-8').read()
if 'mirror-news.js' not in _h and os.path.isfile(os.path.join(site, 'web-platform/mirror-news.js')):
    open(_pi, 'w', encoding='utf-8').write(_h.replace('</body>', '<script src="mirror-news.js"></script></body>', 1)); print('mirror-news.js added to platform page')

# ---- Client Sentiment tab: source note (see site/web-platform/mirror-sentiment.js; the figures come from sentimentsvc.py) ----
_h = open(_pi, encoding='utf-8').read()
if 'mirror-sentiment.js' not in _h and os.path.isfile(os.path.join(site, 'web-platform/mirror-sentiment.js')):
    open(_pi, 'w', encoding='utf-8').write(_h.replace('</body>', '<script src="mirror-sentiment.js"></script></body>', 1)); print('mirror-sentiment.js added to platform page')

# ---- trading hours: the visitor's time zone for "market closed ... opens at" messages (see site/web-platform/mirror-hours.js; the rules are in tradinghours.py) ----
_h = open(_pi, encoding='utf-8').read()
if 'mirror-hours.js' not in _h and os.path.isfile(os.path.join(site, 'web-platform/mirror-hours.js')):
    open(_pi, 'w', encoding='utf-8').write(_h.replace('<head>', '<head><script src="mirror-hours.js"></script>', 1)); print('mirror-hours.js added to platform page')

# ---- trading hours: the platform's closed-market notices read simply "Market closed" ----
for _lf in glob.glob(os.path.join(site, 'web-platform/locales/en-GB-inm-*.txt')):
    _t = open(_lf, encoding='utf-8').read()
    if '"Market is not currently open to trade"' in _t:
        open(_lf, 'w', encoding='utf-8').write(_t.replace('"Market is not currently open to trade"', '"Market closed"')); print('closed-market labels: "Market closed"')
