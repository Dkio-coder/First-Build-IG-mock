"""Extract the *static* parts of the IG dashboards (MyIG + web trading platform) from HARs.

usage: extract_dash.py out_site_dir mock_dir har1 [har2 ...]

 * static files (html shells, js, css, svg/png/ico/fonts, import maps, i18n/config json) are written under
   out_site_dir.  www.ig.com and deal.ig.com live at the site root; every other host under /_ext/<host>/.
 * API/data JSON is NEVER copied.  Instead a *blanked* copy (same keys, empty values) is written to
   mock_dir/routes.json, keyed by METHOD + normalised path (ids replaced by '*').  No personal values survive.
"""
import json, sys, os, re, base64, hashlib
from urllib.parse import urlparse, unquote

out, mock = sys.argv[1], sys.argv[2]
hars = sys.argv[3:]

ROOT_HOSTS = {'www.ig.com', 'deal.ig.com', 'demo.ig.com', 'demo-deal.ig.com', 'demo-cpm.ig.com'}
# hosts whose assets we mirror (static only)
KEEP = ROOT_HOSTS | {
    'api.ig.com', 'demo-api.ig.com', 'charts.ig.com', 'dgs.ig.com', 'prod-wtp.iglzwtpprd.ig.com',
    'insights-mfe.igfunprd.ig.com', 'live.client-onboarding.ig.com', 'live-login.ext.igmwpprd.ig.com',
    'caaprd.ig.com', 'etpprod.ig.com', 'mfe.igstatementsprd.ig.com', 'web.live.ftp.ig.com',
    'web-prd.igexploreprd.ig.com', 'tastyfx-fe.igtastyfxrfedprod.ig.com', 'wtp.ig.com', 'demo-wtp.ig.com',
    'trading.gtm.ig.com'}
SKIP_PATH = re.compile(r'(telemetry|/collect$|/v1/traces|/v1/metrics|_sec/|/akam/|/lightstreamer/|sensor)', re.I)
STATIC_MIME = re.compile(r'(javascript|ecmascript|css|svg|image/|font|woff|octet-stream|html|wasm)', re.I)
CONFIG_PATH = re.compile(r'(/locales/|import-map\.json|/translations/|translation-tool-myig-store|public-content-service/website/|/en/myig/api/endpoints|journeyconfig|/form/[a-z_A-Z]+$|\.mjs$)', re.I)

def local_path(host, path, mime):
    path = unquote(path)
    if path.endswith('/') or path == '':
        path += 'index.html'
    elif 'html' in mime and not os.path.splitext(path)[1]:
        path += '/index.html'
    base = '' if host in ROOT_HOSTS else '/_ext/' + host
    return base + path

_HOST_RE = re.compile(r'(?:https?:)?//(' + '|'.join(re.escape(h) for h in sorted(KEEP, key=len, reverse=True)) + r')(?=[/"\'`\s?#)]|$)')

def rewrite(text):
    """point every mirrored IG host at the local server (root hosts -> '', others -> /_ext/host).
    One combined pass (fast on multi-MB bundles)."""
    if '//' not in text:
        return text
    return _HOST_RE.sub(lambda m: '' if m.group(1) in ROOT_HOSTS else '/_ext/' + m.group(1), text)

# ---- blanking of data JSON -------------------------------------------------------------
def blank(v):
    if isinstance(v, dict):  return {k: blank(x) for k, x in v.items()}
    if isinstance(v, list):                                  # one EMPTY placeholder row keeps a section's structure; no values
        return [blank(v[0])] if v and isinstance(v[0], dict) else []
    if isinstance(v, bool):  return v                        # feature flags decide which sections appear
    if v is None:            return None
    if isinstance(v, (int, float)): return 0
    if isinstance(v, str):   return ''
    return v

# Public catalogue responses (instrument names, groups, filters, menu labels) are kept as recorded; only live prices
# and ids are blanked.  Everything else about the account stays blank.
KEEP_CATALOG = re.compile(r'/(wtp-gateway/v2/categories|findergateway/v2/instruments|findergateway/v3/derivatives/contract|nwtpdeal/v3/markets/details)$')
PRICEY = re.compile(r'(bid|offer|price|change|high|low|spread|open|close|snapshot|yield|volume|time|date|stamp)', re.I)
def scrub(v, key=''):
    if isinstance(v, dict): return {k: scrub(x, k) for k, x in v.items()}
    if isinstance(v, list): return [scrub(x, key) for x in v]
    if PRICEY.search(key) and not isinstance(v, bool):
        if isinstance(v, (int, float)): return 0
        if isinstance(v, str): return ''
    return v
def names_only(v):
    # watchlists / workspaces: keep the *name*, drop ids and everything else
    if isinstance(v, dict):
        out = {}
        for k, x in v.items():
            if k == 'name' and isinstance(x, str): out[k] = x
            else: out[k] = names_only(x) if isinstance(x, (dict, list)) else blank(x)
        return out
    if isinstance(v, list): return [names_only(x) for x in v]
    return blank(v)

def qkey(path, query):
    # catalogue calls differ only by query: category / epic
    from urllib.parse import parse_qs
    q = parse_qs(query)
    if path.endswith('/findergateway/v2/instruments') and q.get('category'): return '?category=' + q['category'][0]
    if path.endswith(('/markets/details', '/derivatives/contract')) and q.get('epic'): return '?epic=' + q['epic'][0]
    return ''

def norm_path(u):
    p = urlparse(u)
    segs = []
    for s in p.path.split('/'):
        if re.fullmatch(r'\d{5,}', s) or re.fullmatch(r'(?=.*\d)[A-Za-z0-9]{5,8}', s) and not s.isalpha() or re.fullmatch(r'[0-9a-f]{16,}', s) or (re.fullmatch(r'[A-Za-z0-9=_-]{20,}', s) and re.search(r'\d', s)):
            segs.append('*')
        else:
            segs.append(s)
    host = p.netloc
    return host + '/'.join(segs)

routes, written, skipped = {}, 0, 0
os.makedirs(mock, exist_ok=True)
for hp in hars:
    es = json.load(open(hp))['log']['entries']
    for e in es:
        u = e['request']['url']; p = urlparse(u); m = e['request']['method']
        c = e['response']['content']; mime = (c.get('mimeType') or '').split(';')[0]
        t = c.get('text'); st = e['response']['status']
        if p.netloc not in KEEP or SKIP_PATH.search(p.path) or m not in ('GET', 'POST', 'PUT'):
            continue
        if not t or st not in (200, 201, 204, 206):
            continue
        is_json = 'json' in mime
        if is_json and not CONFIG_PATH.search(p.path):
            # data call -> blanked mock only
            try:
                data = json.loads(base64.b64decode(t).decode() if c.get('encoding') == 'base64' else t)
            except Exception:
                continue
            if KEEP_CATALOG.search(p.path): body = scrub(data)
            elif re.search(r'/(nwtpdeal/markets/watchlists|usermanagement/workspace/all)/?$', p.path): body = names_only(data)
            else: body = blank(data)
            routes[m + ' ' + norm_path(u) + qkey(p.path, p.query)] = {'status': st, 'body': body}
            continue
        if m != 'GET':
            continue
        if not (STATIC_MIME.search(mime) or CONFIG_PATH.search(p.path) or is_json):
            continue
        lp = local_path(p.netloc, p.path, mime)
        raw = base64.b64decode(t) if c.get('encoding') == 'base64' else t.encode()
        if re.search(r'(javascript|css|html|json|svg)', mime, re.I) or lp.endswith(('.mjs', '.js', '.css')):
            try: raw = rewrite(raw.decode('utf-8')).encode('utf-8')
            except UnicodeDecodeError: pass
        if lp.endswith('.html'):                                 # hosts were rewritten, so SRI hashes no longer match
            raw = re.sub(rb'\s+integrity="[^"]*"', b'', raw)
        if lp.endswith('index.html') and '/en/myig/' in lp:      # local hostname must use the local import map
            raw = raw.replace(b"importMapSrc[window.location.hostname] || importMapSrc.dev", b"importMapSrc[window.location.hostname] || importMapSrc['www.ig.com']")
        f = out + lp
        os.makedirs(os.path.dirname(f), exist_ok=True)
        open(f, 'wb').write(raw); written += 1
# import maps: keep only entries whose file was captured (others would hang the shell on a spinner)
for root, _, fs in os.walk(out):
    for fn in fs:
        if fn == 'import-map.json':
            p = os.path.join(root, fn); j = json.load(open(p))
            def ok(v):
                q = v.split('?')[0]
                cand = out + q if q.startswith('/') else os.path.normpath(os.path.join(root, q))
                return os.path.isfile(cand)
            j['imports'] = {k: v for k, v in j.get('imports', {}).items() if ok(v)}
            json.dump(j, open(p, 'w'))
json.dump(routes, open(os.path.join(mock, 'routes.json'), 'w'), indent=1, sort_keys=True)
print('static files written:', written, '| blanked data routes:', len(routes))
