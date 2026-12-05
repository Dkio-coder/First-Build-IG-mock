"""Local stand-in for IG's account/trading APIs: answers with the recorded *shape* but empty values.

Routes come from mock/routes.json (written by tools/extract_dash.py, already blanked: no names, balances,
ids or other personal values).  Unknown calls under API prefixes get {} and are logged to mock/unmatched.log
so the layout can be tuned without ever copying real data.
"""
import json, os, re, time
from urllib.parse import urlparse

HERE = os.path.dirname(os.path.abspath(__file__))
_RFILE = os.path.join(HERE, 'mock', 'routes.json')
_LOG = os.path.join(HERE, 'mock', 'unmatched.log')
_state = {'mtime': 0, 'routes': {}}
ROOT_HOSTS = ['www.ig.com', 'deal.ig.com', 'demo.ig.com', 'demo-deal.ig.com', 'demo-cpm.ig.com']
# path prefixes that are API calls (never HTML pages)
API_PREFIXES = ('/translations/v4/', '/productapplicationsgateway/', '/ws-ma-proxy/', '/myig/api/', '/en/myig/api/', '/nwtpdeal/', '/findergateway/', '/wtp-gateway/', '/chart/',
                '/usermanagement/', '/_ext/api.ig.com/', '/_ext/demo-api.ig.com/', '/_ext/charts.ig.com/settings',
                '/_ext/dgs.ig.com/dgs-api/', '/deal/', '/validate/', '/en/validate/', '/clientsecurity/', '/platform-reporting-gateway/', '/wtp-gateway/', '/pnl-legacy/', '/myaccount/', '/statements/',
                '/payments-gateway/')

def _routes():
    try:
        m = os.path.getmtime(_RFILE)
    except OSError:
        return {}
    if m != _state['mtime']:
        _state['routes'] = json.load(open(_RFILE)); _state['mtime'] = m
    return _state['routes']

def norm_path(host, path):          # must stay identical to tools/extract_dash.py
    segs = []
    parts = path.split('/')
    for i, s in enumerate(parts):
        if s == '' and 0 < i < len(parts) - 1:      # blank client/account id in the path -> wildcard
            segs.append('*'); continue
        if re.fullmatch(r'\d{5,}', s) or re.fullmatch(r'(?=.*\d)[A-Za-z0-9]{5,8}', s) and not s.isalpha() or re.fullmatch(r'[0-9a-f]{16,}', s) or (re.fullmatch(r'[A-Za-z0-9=_-]{20,}', s) and re.search(r'\d', s)):
            segs.append('*')
        else:
            segs.append(s)
    return host + '/'.join(segs)

def is_api(path):
    return path.startswith(API_PREFIXES)

# Of the API prefixes above, these carry one visitor's own account/trading data (balances, session, settings,
# statements, deal history...) rather than public market data or pre-login calls, and reach mockapi.respond()'s
# generic recorded-shape fallback rather than one of its own dedicated, already-gated handlers (_trade, _prefs,
# _contact_details, ...). A visitor with no real, logged-in account (auth.py) gets a plain 401 instead.
AUTH_REQUIRED_PREFIXES = ('/ws-ma-proxy/', '/myig/api/', '/en/myig/api/', '/findergateway/', '/wtp-gateway/', '/chart/',
                          '/deal/', '/clientsecurity/', '/platform-reporting-gateway/', '/pnl-legacy/', '/myaccount/',
                          '/statements/', '/usermanagement/', '/dgs-api/', '/payments-gateway/', '/_ext/charts.ig.com/settings')
# ... except these specific ones, which must stay reachable by anyone, because they are needed BEFORE there is an
# account to be logged in to.  Checked by searching every page and script in site/ -- not just site/en, which is what
# the first version of this list was checked against, and why /clientsecurity/encryptionkey below was missed:
#   * customeragreements  - a public legal document, linked from every public page's footer.
#   * clientsecurity/encryptionkey - the key the sign-up form and the login form fetch before sending a password (see
#     _encryption_key).  Gating it broke sign-up outright: the onboarding wizard fetches it as the first step of
#     "create my account" and routes to its own "we're having technical issues" page when that call fails (the account
#     was still created, so the failure looked like it came from somewhere else entirely).
AUTH_PUBLIC_PREFIXES = ('/usermanagement/customeragreements', '/clientsecurity/encryptionkey')

def needs_auth(path, api_path):
    if api_path.startswith(AUTH_PUBLIC_PREFIXES):
        return False
    return path.startswith(AUTH_REQUIRED_PREFIXES) or api_path.startswith(AUTH_REQUIRED_PREFIXES)

def _qkey(path, query):          # must stay identical to qkey() in tools/extract_dash.py
    from urllib.parse import parse_qs
    q = parse_qs(query)
    if path.endswith('/findergateway/v2/instruments') and q.get('category'): return '?category=' + q['category'][0]
    if path.endswith(('/markets/details', '/derivatives/contract')) and q.get('epic'): return '?epic=' + q['epic'][0]
    return ''

def _catalog_name(epic):
    r = _routes()
    for k, v in r.items():
        if '/findergateway/v2/instruments' in k:
            try:
                for i in v['body']['results']['instruments']:
                    if i.get('epic') == epic: return i.get('name') or ''
            except Exception:
                pass
    return ''

def _fill(o, epic, name):
    if isinstance(o, dict):
        return {k: (epic if k == 'epic' and x in ('', epic) else _fill(x, epic, name)) for k, x in o.items()}
    if isinstance(o, list):
        return [_fill(x, epic, name) for x in o]
    return o

def _epic_fallback(path, query):
    """Instruments that were not opened in the HAR: reuse a recorded response of the same kind (same layout, no values)
    with this instrument's epic and its catalogue name substituted."""
    from urllib.parse import parse_qs
    r = _routes()
    epic = (parse_qs(query).get('epic') or [''])[0]
    kind = None
    if path.endswith('/nwtpdeal/v3/markets/details') and epic: kind = '/nwtpdeal/v3/markets/details?epic='
    elif path.endswith('/findergateway/v3/derivatives/contract') and epic: kind = '/findergateway/v3/derivatives/contract?epic='
    elif path.startswith('/nwtpdeal/markets/summary/'):
        epic = path.rsplit('/', 1)[-1]; kind = '/nwtpdeal/markets/summary/'
    elif path.startswith('/chart/snapshot/'):
        parts = path.split('/'); epic = parts[3] if len(parts) > 3 else ''
        kind = '/chart/snapshot/' + ('*/batch/' if '/batch/' in path else '*/combined/')
    if not kind or not epic: return None
    for k, v in r.items():
        if kind == '/nwtpdeal/markets/summary/':
            ok = kind in k
        elif kind.startswith('/chart/'):
            ok = '/chart/snapshot/' in k and (('/batch/' in k) if '/batch/' in kind else ('/combined/' in k))
        else:
            ok = kind in k
        if ok:
            name = _catalog_name(epic)
            tmpl = json.dumps(v['body'])
            for old in {k.split('epic=')[-1] if 'epic=' in k else (k.rsplit('/', 1)[-1] if '/summary/' in k else k.split('/chart/snapshot/')[-1].split('/')[0])}:
                tmpl = tmpl.replace(old, epic)
            body = _fill(json.loads(tmpl), epic, name)
            if name:
                def setn(o):                       # rename the instrument only; never currency names or other 'name' fields
                    if isinstance(o, dict):
                        is_instrument = o.get('epic') == epic
                        for a, b in list(o.items()):
                            if isinstance(b, str) and (a in ('marketName', 'instrumentName') or (a == 'name' and is_instrument)):
                                o[a] = name
                            else:
                                setn(b)
                    elif isinstance(o, list):
                        for b in o: setn(b)
                setn(body)
            return v['status'], body
    return None

def lookup(method, path, query=''):
    """return (status, body) or None"""
    r = _routes()
    if path.startswith('/_ext/'):
        host, _, rest = path[len('/_ext/'):].partition('/')
        rest = '/' + rest
        # The platform's own production config (site/web-platform's config:environment, igApiBaseUrls) routes every one
        # of its API calls through a gateway host like /_ext/api.ig.com/... or /_ext/demo-api.ig.com/... -- hosts that
        # most of the recording was never captured under (mostly deal.ig.com / www.ig.com: see mock/routes.json). Without
        # this fallback, a lookup under the exact gateway host alone would miss almost every one of those recordings, and
        # every call the platform makes this way would silently get the empty generic fallback instead of its real shape.
        cands = [(host, rest)] + [(h, rest) for h in ROOT_HOSTS if h != host]
    else:
        cands = [(h, path) for h in ROOT_HOSTS]
    for host, p in cands:
        for m in (method, 'GET'):
            k = m + ' ' + norm_path(host, p)
            for kk in ((k + _qkey(p, query),) if _qkey(p, query) else (k,)):
                if kk in r:
                    return r[kk]['status'], r[kk]['body']
    if method == 'GET' and re.match(r'^/nwtpdeal/wtp/markets/watchlists/[^/]+/?$', path):
        return 200, []          # a watchlist with no recorded contents (My Watchlist, Weekend Markets, Recently Traded...) is simply empty
    return _epic_fallback(path, query) if not path.startswith('/_ext/') else None

def log_unmatched(method, path):
    try:
        line = method + ' ' + re.sub(r'\d{5,}', '*', path) + '\n'
        seen = open(_LOG).read() if os.path.exists(_LOG) else ''
        if line not in seen:
            open(_LOG, 'a').write(line)
    except OSError:
        pass

# Neutral, hand-written defaults for *configuration-like* fields the app needs just to route and lay out
# (locale/region).  They are NOT taken from the recordings, so no real account value is ever served.
DEFAULTS = {'cqLocale': 'en_GB', 'locale': 'en_GB', 'language': 'en', 'countryCode': 'GB', 'country': 'GB',
            'urlPrefix': 'en', 'translationsUrl': '/translation-tool-myig-store/my-account-en-GB.txt',
            # placeholders only (NOT real sessions): the app refuses to draw if demo/live look 'down'
            'demoCst': 'd41d8cd98f00b204e9800998', 'demoEnvironment': 'DEMO', 'liveCst': 'a3f1c0b27e45d8690a1b4c73', 'liveEnvironment': 'PROD'}

def _apply_defaults(v):
    if isinstance(v, dict):
        return {k: (DEFAULTS[k] if k in DEFAULTS and x == '' else _apply_defaults(x)) for k, x in v.items()}
    if isinstance(v, list):
        return [_apply_defaults(x) for x in v]
    return v

# Placeholder login for the trading platform (hand-written, NOT a real session): lets the app past its auth guard.
# The account numbers shown all through MyIG and the platform.  Six upper-case characters, the shape IG's own account
# numbers have (one of the captured pages carries a real one, Z6G11D); the MIRR0R / MIRR0D they replace read as
# placeholder text wherever the page showed them.  The streaming stand-ins match on them too -- site/myigfe/ls-shim.js
# and site/web-platform/assets/lightstreamer-core.min-*.js -- so those have to be changed with these.
LIVE_ACCOUNT_ID = 'ZL4K29'
DEMO_ACCOUNT_ID = 'ZD8M57'
CLIENT_ID = 'ZQ31R8'

# ember-simple-auth cookie store used by the platform: name "wtp:session", value = URL-encoded JSON (placeholder tokens)
def session_cookies(mode='live'):
    """the placeholder login cookie; its accountId follows the account the visitor chose"""
    acc = DEMO_ACCOUNT_ID if mode == 'demo' else LIVE_ACCOUNT_ID
    v = __import__('urllib.parse', fromlist=['quote']).quote(json.dumps(
        {'authenticated': {'authenticator': 'authenticator:platform', 'cst': 'a3f1c0b27e45d8690a1b4c73', 'xst': '7b92e5dc1a84f20b6e3f', 'accountId': acc}}, separators=(',', ':')), safe='')
    return ['wtp:session=' + v + '; Path=/']
SESSION_COOKIES = session_cookies('live')
SESSION_FIELDS = {'authenticationStatus': 'AUTHENTICATED', 'clientLocale': 'en-GB', 'currentAccountId': LIVE_ACCOUNT_ID, 'currencyIsoCode': 'GBP',
                  'currencySymbol': '\u00a3', 'accountLabelType': 'CFD',
                  'webSiteId': 'inm', 'igCompany': 'ig', 'siteType': 'CFD', 'timezoneOffset': 0,
                  'swapBand': 1}      # placeholder: the price-column list is built from SWAP_<band>_LONG/SHORT; 0 leaves it empty

import threading
import tradinghours
_CTX = threading.local()                  # per-request: which account the visitor opened ('live' or 'demo', from the mirror_mode cookie)
def _mode():
    return getattr(_CTX, 'mode', 'live')
ACCOUNTS = {'live': {'id': LIVE_ACCOUNT_ID, 'name': 'Account', 'ccy': 'USD', 'sym': '$'},
            'demo': {'id': DEMO_ACCOUNT_ID, 'name': 'Demo account', 'ccy': 'USD', 'sym': '$'}}
DEMO_BALANCE = 20000                      # virtual funds of the Demo account (the streaming stand-in reads the same figure)
# Demo shows only markets that have a live price feed (pricesvc.classify) in these categories; everything else is dropped.
DEMO_CATEGORIES = {'FX', 'CRYPTOCURRENCY', 'EQUITIES', 'COMMODITIES'}
DEMO_DROP_TAGS = {'ETF', 'ETFS', 'KNOCKOUTS', 'OPTIONS', 'BONDS_RATES'}      # an instrument carrying one of these never appears on Demo

def _has_feed(epic):
    import pricesvc
    return bool(epic) and pricesvc.classify(epic) is not None

def _epic_of(o):
    return (o.get('epic') or (o.get('instrumentData') or {}).get('epic') or (o.get('marketSnapshotData') or {}).get('epic') or '') if isinstance(o, dict) else ''

def _acct_mode(path):
    """Which account a client-account request is about: the MyIG dashboard asks the Live host (plain path) and the Demo host (/_ext/demo.ig.com/...)
    separately; the trading platform asks the plain path and gets whichever account was opened (mirror_mode cookie)."""
    q = getattr(_CTX, 'query', '')
    ref = getattr(_CTX, 'referer', '')
    if path.startswith('/_ext/demo.ig.com/') or ('accountId=' + DEMO_ACCOUNT_ID) in q or '/myig/demo/' in ref: return 'demo'
    if 'accountId=' in q or '/en/myig/' in ref: return 'live'
    return _mode()

def _session_overrides(path, body):
    if path.endswith('/clientsecurity/v2/session') and isinstance(body, dict):
        a = ACCOUNTS[_mode()]
        who = (auth.get_user(_logged_in_uid()) or {}).get('first') or ''      # the platform greets the client by name, as MyIG does
        body = dict(body, **{k: v for k, v in dict(SESSION_FIELDS, currentAccountId=a['id'], currencyIsoCode=a['ccy'], trackingId=a['id'],
                                                   currencySymbol=a['sym'], clientFirstName=who).items() if k in body})
        accs = body.get('accounts')
        if isinstance(accs, list) and accs and isinstance(accs[0], dict):
            # productCode is what the platform's account menu filters on (its account model reads `type` from it, and the
            # menu only lists IG's own product codes -- IGCFD, IGFSB, ...).  'CFD' is not one of them, so every account
            # was filtered out and the menu opened empty.
            accs = [dict(accs[0], accountId=a['id'], accountName=a['name'], status='ENABLED', accountType='CFD', siteType='CFD', productCode='IGCFD', websiteId='inm', websiteid='inm')]
            body['accounts'] = accs
    return body

# Placeholder MyIG account so the account sections draw (structure from the HAR, hand-written values, no real data)
PENDING = False  # True = the Live account shows as 'pending' and MyIG refuses to open the platform for it (as in the first recorded dashboard); False lets Live open

# the MyIG top navigation (Dashboard / Live accounts / Demo accounts / Settings) is built from these client functionalities, as in the recording
MAIN_NAV = [{'key': k, 'active': True, 'config': {'translationLabel': 'TopNav.' + n, 'url': '/' + n if n != 'live' else '/live'}}
            for k, n in (('main-nav-dashboard', 'dashboard'), ('main-nav-live', 'live'), ('main-nav-demo', 'demo'), ('main-nav-settings', 'settings'))]
# the rest of what the recorded client had switched on: it decides which Settings pages exist (the first one is where 'Settings' leads) ...
MAIN_NAV += [{'key': k, 'active': True, 'config': c} for k, c in (
    ('add-accounts', {}), ('api-keys', {}), ('client-credentials', {}), ('data-feeds', {}), ('login-activity', {}), ('marketing-communication', {}),
    ('notifications', {}), ('personal-details', {}), ('pro-real-time', {}), ('two-factor', {'phaseTwoMfa': True, 'mfaEnabled': True}))]
# ... and what each account had: the left-hand menu of the Live / Demo account pages (Overview, Payments, History, Statements ...)
_RB = {'destination': {'viewId': 'roadblocks'}}
ACCOUNT_FUNCS = [{'key': k, 'active': True, 'config': c} for k, c in (
    ('account-overview', {}), ('corporate-actions', {'tabActive': True, 'tabUpcoming': True, 'tabExpired': True}), ('verify-documents', {}), ('history', {}),
    ('statements', {'JTM': False}), ('payments-card-list', _RB), ('payments-cash-in-transit', _RB), ('payments-currency-conversion', _RB),
    ('payments-deposit', _RB), ('payments-verification', _RB), ('payments-withdraw', _RB))]
# the Demo account page has no withdrawals, cards, currency conversion, proof of payment, verification or corporate
# actions (nothing to withdraw, convert, hold or verify on a practice account).  Deposits it does keep: that is its
# "Add virtual funds" button, and without the functionality behind it the button renders but does nothing at all.
DEMO_HIDDEN = {'payments-withdraw', 'payments-card-list', 'payments-currency-conversion', 'payments-cash-in-transit', 'corporate-actions',
               'payments-verification'}
ACCOUNT_FUNCS_DEMO = [f for f in ACCOUNT_FUNCS if f['key'] not in DEMO_HIDDEN]

_OWN_PAGES = {'payments-withdraw': '/_ext/mirror.local/withdraw/index.html', 'verify-documents': '/_ext/mirror.local/documents/index.html',
              'payments-deposit': '/_ext/mirror.local/deposit/index.html', 'payments-card-list': '/_ext/mirror.local/cards/index.html',
              'payments-currency-conversion': '/_ext/mirror.local/currency/index.html', 'payments-verification': '/_ext/mirror.local/verification/index.html'}

def _account_funcs(mode):
    """some of the real payments screen's destinations (viewId 'roadblocks') have nothing behind them here; the ones we have built our own
    page for are pointed at it instead, loaded in the iframe the real screen uses -- everything else is the recorded functionality list as-is"""
    funcs = ACCOUNT_FUNCS_DEMO if mode == 'demo' else ACCOUNT_FUNCS
    origin = getattr(_CTX, 'origin', '') or ''
    tail = '?mode=demo' if mode == 'demo' else ''        # the pages we built serve both accounts; this is which one is being funded
    return [dict(f, config={'destination': {'iframeUrl': origin + _OWN_PAGES[f['key']] + tail}}) if f['key'] in _OWN_PAGES else f for f in funcs]

def _funds(mode):
    """the funds of the visitor's account of this type, from the trading engine"""
    try:
        import tradesvc
        return tradesvc.account(tradesvc.key(getattr(_CTX, 'sid', 'anon'), mode))['funds']
    except Exception:
        return DEMO_BALANCE if mode == 'demo' else 0

def _neutralize_country_redirects(path, body):
    """the captured productsConfiguration recording is for the 'igintl' journey, which (by real IG's own design) is not
    meant for residents of the many countries that have their own dedicated onboarding flow -- entering one of those
    (including the UK itself) makes the real wizard navigate to that country's flow instead, e.g. 'redirect':
    {'type': 'hard', 'url': 'https://www.ig.com/uk/application-form', ...}. This mirror never captured any of those other
    flows, so for every country here leave it selectable and let the one journey this mirror has handle it, instead of
    trying (and failing) to leave the mirror entirely the moment a visitor picks one of those countries."""
    if not path.endswith('/productapplicationsgateway/productsConfiguration') or not isinstance(body, dict):
        return body
    countries = body.get('countries')
    if not isinstance(countries, list):
        return body
    return dict(body, countries=[dict(c, redirect=None) if isinstance(c, dict) else c for c in countries])

def _platform_accounts(path, body):
    """The platform asks for its own copy of the account list here and matches each one against the session's accounts
    by accountId (its enrichAccounts step).  The recording is a scrubbed stub -- every field blank and pending true --
    so nothing ever matched the account the visitor actually opened, and it was left looking pending.  Fill it in with
    that account, the same values the session and MyIG already report."""
    if not path.endswith('/wtp-gateway/client-accounts/accounts') or not isinstance(body, list) or not body:
        return body
    a = ACCOUNTS[_mode()]
    acc = body[0] if isinstance(body[0], dict) else {}
    return [dict(acc, accountId=a['id'], accountName=a['name'], currencyIsoCode=a['ccy'], productCode='IGCFD',
                 pending=PENDING if _mode() == 'live' else False)]

def _add_spot_gold(path, body):
    """The platform's Commodities list has Spot Silver, Platinum and Palladium but no ordinary Spot Gold -- the only gold
    in it is "Weekend Spot Gold", the market IG runs when the rest are shut.  So looking up gold on a weekday found the
    one market that is genuinely closed, which reads as gold being closed.  Add the everyday one (the epic the
    dashboard's own price panel already uses, priced by pricesvc and on the COMEX schedule), built from the Silver
    entry beside it so its shape is exactly what the rest of the list has."""
    if not path.endswith('/findergateway/v2/instruments') or 'category=COMMODITIES' not in getattr(_CTX, 'query', ''):
        return body
    ins = ((body.get('results') or {}).get('instruments')) if isinstance(body, dict) else None
    if not isinstance(ins, list) or any(i.get('epic') == GOLD_EPIC for i in ins if isinstance(i, dict)):
        return body
    tpl = next((i for i in ins if isinstance(i, dict) and i.get('epic') == 'CS.D.CFDSILVER.BMU.IP'), None)
    if tpl is None:
        return body
    gold = json.loads(json.dumps(tpl))
    gold.update(epic=GOLD_EPIC, id='C1425146176', name=GOLD_NAME, underlyingId='M9598M9780', underlyingName='Gold')
    gold['instrumentData'].update(epic=GOLD_EPIC, marketName=GOLD_NAME, newsCode='GOLD')
    gold['marketSnapshotData'] = dict(gold['marketSnapshotData'], midFormatted='', decimalPlacesFactor=2)
    # and drop the weekend-only gold beside it: it is shut every weekday, which just reads as gold being closed
    kept = [i for i in ins if not (isinstance(i, dict) and i.get('epic') == WEEKEND_GOLD_EPIC)]
    return dict(body, results=dict(body['results'], instruments=kept + [gold]))

# How many decimal places each commodity needs now that they are priced in plain dollars rather than the US cents
# IG quotes some of them in.  The recorded places were written for the cents form -- natural gas at none, copper and
# silver at one -- which in dollars would round $3.58 to "4" and $5.6555 to "5.7".  These match what the price feed
# itself formats to (pricesvc._decimals: two places at ten and above, four below).
COMMODITY_DP = {'CS.D.CFDSILVER.BMU.IP': 2, 'MT.D.PL.FBMU2.IP': 2, 'MT.D.PA.FBMU1.IP': 2,
                'CC.D.HG.BMU.IP': 4, 'CS.D.COPPER.BMU.IP': 4, 'CC.D.CL.BMU.IP': 2,
                'CC.D.LCO.BMU.IP': 2, 'CC.D.NG.BMU.IP': 4}


def _commodity_decimals(body):
    """give those markets the decimal places their dollar prices need, wherever their instrument data is served"""
    def fix(d):
        if not isinstance(d, dict):
            return d
        dp = COMMODITY_DP.get(d.get('epic') or (d.get('instrumentData') or {}).get('epic') or '')
        if dp is None:
            return d
        out = dict(d)
        for key in ('marketSnapshotData', 'snapshot'):
            if isinstance(out.get(key), dict):
                out[key] = dict(out[key], decimalPlacesFactor=dp)
        if 'decimalPlacesFactor' in out:
            out['decimalPlacesFactor'] = dp
        if isinstance(out.get('instrument'), dict):
            out['instrument'] = dict(out['instrument'], decimalPlacesFactor=dp)
        return out
    if isinstance(body, dict):
        ins = ((body.get('results') or {}).get('instruments'))
        if isinstance(ins, list):
            return dict(body, results=dict(body['results'], instruments=[fix(i) for i in ins]))
        return fix(body)
    if isinstance(body, list):
        return [fix(i) for i in body]
    return body


def _basic_info(path, body):
    """MyIG asks this once at start-up and decides from hasActiveDemoAccounts whether this client has a practice account
    at all: false and its own "create a demo account" panel is what the Demo tab and the dashboard show instead (the real
    app already has that screen -- see its noDemoAccounts state). The recording came from a client that had one, so
    without this every account would appear to come with a Demo account already made."""
    if not path.endswith('/myig/api/client/basic-info') or not isinstance(body, dict):
        return body
    return dict(body, hasActiveDemoAccounts=auth.has_demo_account(_logged_in_uid()))

def _account_details(path, body):
    if not path.endswith('/myig/api/client-account/details') or not isinstance(body, dict):
        return body
    c = body.get('client')
    if not isinstance(c, dict):
        return body
    acc = (c.get('accounts') or [{}])[0]
    m = _acct_mode(path); a = ACCOUNTS[m]
    if m == 'demo' and not auth.has_demo_account(_logged_in_uid()):      # no practice account until one is asked for
        return dict(body, client=None)
    dash = path.startswith('/_ext/') or '/en/myig/' in getattr(_CTX, 'referer', '')       # MyIG wants the recorded account typing (IGCFD / 'P')
    live = dict(acc, accountId=a['id'], accountName=a['name'], applicationType='P' if dash else 'ig', currencyIsoCode=a['ccy'], currencySymbol=a['sym'],
                pending=PENDING if m == 'live' else False, disabled=False, preferred=True, siteType='CFD', productCode='IGCFD', websiteId='inm', managingOffice='UK',
                dealingPlatforms=['WTP'] if dash else ['nwtp'], functionalities=_account_funcs(m))
    rec = auth.get_user(_logged_in_uid())
    c = dict(c, accounts=[live], functionalities=MAIN_NAV, liveClient=(m == 'live'), totalBalance=_funds(m), totalPnL=0, defaultAccountCurrencySymbol=a['sym'], locale='en_GB',
             clientLocale='en-GB',   # the platform itself (unlike the MyIG dashboard) reads THIS field, hyphenated, to pick its translation bundle -- see SESSION_FIELDS
             preferredOrFirstAccountId=a['id'], tradingStatusType='REGULAR', firstName=(rec or {}).get('first') or '')
    return dict(body, client=c, selectedAccountId=a['id'], lightStreamerConfig={'balances': ['acEquityNow', 'acProfitLoss', 'acProfitLossCR', 'acProfitLossNCR', 'acAvailableCash', 'acDeposit', 'acDepositCR', 'acDepositNCR', 'acDepositUsedPct', 'acEquityStatusBar']})

def _price_items(handler, method):
    """/_mirror/prices : third-party quotes (pricesvc) for streaming item names like MARKET_V4:<account>:<epic>."""
    import pricesvc
    q = urlparse(handler.path).query
    items = []
    if method == 'POST':
        n = int(handler.headers.get('Content-Length') or 0)
        try: items = json.loads(handler.rfile.read(n) or b'{}').get('items', [])
        except Exception: items = []
    else:
        from urllib.parse import parse_qs
        items = [i for v in parse_qs(q).get('items', []) for i in v.split(',') if i]
    by_epic = {}
    for it in items:
        parts = str(it).split(':')
        if parts[0] in ('MARKET_V4', 'PRICE') and len(parts) >= 3 and parts[2]:
            by_epic.setdefault(parts[2].split('|')[0], []).append(it)
        elif str(it).startswith('V2-F-') and '|' in str(it) and str(it).split('|', 1)[1]:       # MyIG's own price item: V2-F-BID,OFR,CPT,CPC|<epic>
            by_epic.setdefault(str(it).split('|', 1)[1], []).append(it)
    quotes = pricesvc.quotes(list(by_epic)) if by_epic else {}
    out = {it: quotes[e] for e, its in by_epic.items() if e in quotes for it in its}
    data = json.dumps({'items': out, 'source': 'third-party (CoinGecko / Frankfurter-ECB); not IG prices'}).encode()
    handler.send_response(200); handler.send_header('Content-Type', 'application/json; charset=utf-8'); handler.send_header('Cache-Control', 'no-store')
    handler.send_header('Content-Length', str(len(data))); handler.end_headers(); handler.wfile.write(data)
    return True

# Options chain (layout only): the platform asks for strikes + call/put types of one expiry.  No real option data exists in the recordings,
# so a placeholder ladder is built around a ROUGH level per underlying.  These levels are NOT live or accurate -- edit as needed.
OPTION_LEVELS = {'US Tech 100': 25000, 'Wall Street': 47000, 'US 500': 6800, 'Germany 40': 24000, 'FTSE 100': 9700, 'Japan 225': 50000,
                 'France 40': 8000, 'Hong Kong HS50': 25000, 'US Russell 2000': 2400, 'Australia 200': 8800, 'Volatility Index': 18,
                 'Spain 35': 14000, 'Netherlands 25': 950, 'Sweden 30': 2600, 'EU Stocks 50': 5800,
                 'Gold': 3650, 'Oil - US Crude': 70, 'Silver': 45, 'Natural Gas': 3, 'Bitcoin': 61000, 'Ether': 1700}

def _option_chain(handler):
    from urllib.parse import parse_qs
    q = parse_qs(urlparse(handler.path).query)
    if (q.get('category') or [''])[0] != 'OPTIONS' or not q.get('referenceEpic') or not q.get('expiry'):
        return None
    if 'strikeLevel' not in (q.get('fields') or [''])[0]:
        return None
    ref, expiry = q['referenceEpic'][0], int(q['expiry'][0])
    name = ''
    for k, v in _routes().items():
        if 'findergateway/v2/instruments?category=OPTIONS' in k:
            try:
                for i in v['body']['results']['instruments']:
                    if i.get('referenceEpic') == ref and i.get('underlyingName'): name = i['underlyingName']; break
            except Exception: pass
        if name: break
    base = OPTION_LEVELS.get(name, 1000)
    step = max(1, int(round(base / 200.0 / 5.0)) * 5) if base >= 100 else max(0.5, round(base / 40.0, 1))
    centre = round(base / step) * step
    out = []
    for n in range(-10, 11):
        strike = centre + n * step
        s = ('%d' % strike) if float(strike).is_integer() else ('%.1f' % strike)
        for typ in ('CALL', 'PUT'):
            out.append({'epic': 'OP.D.%s.%s%s.IP' % (re.sub(r'[^A-Z0-9]', '', (name or ref).upper())[:12], s.replace('.', '_'), typ[0]),
                        'strikeLevel': s, 'optionType': typ, 'expiry': expiry})
    body = {'filters': [], 'meta': {'totalResults': len(out), 'totalPages': 1, 'pageSize': 1000, 'pageNumber': 0}, 'results': {'instruments': out}}
    data = json.dumps(body).encode()
    handler.send_response(200); handler.send_header('Content-Type', 'application/json; charset=utf-8'); handler.send_header('Cache-Control', 'no-store')
    handler.send_header('Content-Length', str(len(data))); handler.end_headers(); handler.wfile.write(data)
    return True

# Things the internal demo hides on purpose.  Add a category code here to drop it from the platform's left menu.
HIDDEN_CATEGORIES = {'IPOS'}
HIDDEN_WATCHLISTS = {'IPOs'}          # names of watchlists dropped from the left menu

# MyIG dashboard 'Live prices': one major market from each category that has a live price feed (pricesvc.py)
GOLD_EPIC, GOLD_NAME = 'CS.D.CFDGOLD.BMU.IP', 'Spot Gold ($1)'
WEEKEND_GOLD_EPIC = 'IX.D.SUNGOLD.BMU.IP'      # IG's weekend-only gold: real, but shut Mon-Fri, so it only confuses here
DASH_MARKETS = [('CS.D.EURUSD.MINI.IP', 'EUR/USD Mini', 'CURRENCIES', 5), ('CS.D.BITCOIN.CFBMU.IP', 'Bitcoin ($0.1)', 'CRYPTOCURRENCY', 1),
                (GOLD_EPIC, GOLD_NAME, 'COMMODITIES', 2), ('UA.D.AAPL.CASH.IP', 'Apple Inc (24 Hours)', 'SHARES', 2),
                ('UC.D.QQQ.CASH.IP', 'Invesco QQQ Trust Series 1 (24 Hours)', 'SHARES', 2)]

def _dash_markets(body):
    """prices are streamed as plain numbers, so the scaling factor is 1; the last number is how many decimals the panel shows"""
    tpl = body[0] if body and isinstance(body[0], dict) else {}
    return [dict(tpl, epic=e, instrumentName=n, instrumentType=t, otcTradeable=True, editable=False, scalingFactor=1, decimalPlacesFactor=d) for e, n, t, d in DASH_MARKETS]

def _hours_status(epic):
    """(raw status for details, numeric status for lists) from the market's trading days and hours; None when the market has no schedule"""
    if not epic:
        return None
    st = tradinghours.status(epic)
    if st['schedule'] is None:
        return None
    return ('DEAL', '2') if st['open'] else ('CLOSED', '0')

def _with_status(item, numeric):
    snap = item.get('marketSnapshotData')
    e = _epic_of(item)
    hs = _hours_status(e)
    if hs is None or not isinstance(snap, dict):
        return item
    v = hs[1] if numeric else hs[0]
    return dict(item, marketSnapshotData=dict(snap, marketStatus=v, controlledMarketStatus=v))

def _demo_hide(path, body):
    _cs = re.search(r'/clientsecurity/accounts/([^/?]+)$', path)
    if _cs and isinstance(body, dict):                                      # which account the MyIG pages are about (as recorded: company, currency, form list)
        _m = 'demo' if _cs.group(1) == ACCOUNTS['demo']['id'] else 'live'
        body = dict(body, accountId=_cs.group(1), clientId=CLIENT_ID, companyId='igintl', currency=ACCOUNTS[_m]['ccy'], locale='en_GB', timezoneOffset=0, formDetails=[])
    if path.endswith('/markets/details') and isinstance(body, dict):
        body = _with_status(body, False)
    elif path.endswith('/findergateway/v2/instruments') and isinstance(body, dict) and isinstance((body.get('results') or {}).get('instruments'), list):
        body = dict(body, results=dict(body['results'], instruments=[_with_status(i, True) for i in body['results']['instruments']]))
    elif isinstance(body, list) and re.search(r'/markets/watchlists/[^/]+/?$', path):
        body = [_with_status(m, True) if isinstance(m, dict) else m for m in body]
    if path.endswith('/markets/details') and isinstance(body, dict) and isinstance(body.get('instrumentData'), dict) and body['instrumentData'].get('epic'):
        # the News tab asks for news by this code; markets without their own recorded details inherited Bitcoin's, so every market gets a code that names it
        _e = body['instrumentData']['epic']
        body = dict(body, instrumentData=dict(body['instrumentData'], newsCode='MIRR:' + _e, marketId=(_e.split('.')[2] if _e.count('.') >= 3 else body['instrumentData'].get('marketId', ''))))
    if re.search(r'/deal/markets/watchlists/Popular(%20| )Markets/?$', path) and 'nwtpdeal' not in path and isinstance(body, list):
        body = _dash_markets(body)
    if path.endswith('/wtp-gateway/v2/categories') and isinstance(body, dict):
        cats = (body.get('results') or {}).get('categories')
        if isinstance(cats, list):
            body = dict(body, results=dict(body['results'], categories=[c for c in cats if c.get('code') not in HIDDEN_CATEGORIES]))
    if _mode() in ('demo', 'live'):
        if path.endswith('/wtp-gateway/v2/categories') and isinstance(body, dict):
            cats = (body.get('results') or {}).get('categories')
            if isinstance(cats, list):
                body = dict(body, results=dict(body['results'], categories=[c for c in cats if c.get('code') in DEMO_CATEGORIES]))
        elif path.endswith('/findergateway/v2/instruments') and isinstance(body, dict) and isinstance((body.get('results') or {}).get('instruments'), list):
            from urllib.parse import parse_qs
            cat = (parse_qs(getattr(_CTX, 'query', '')).get('category') or [''])[0]
            keep = [i for i in body['results']['instruments']
                    if _has_feed(i.get('epic', '')) and not (set(i.get('categories') or []) & DEMO_DROP_TAGS)
                    and (cat in DEMO_CATEGORIES or set(i.get('categories') or []) & DEMO_CATEGORIES)]
            body = dict(body, results=dict(body['results'], instruments=keep))
        elif isinstance(body, list) and re.search(r'/markets/watchlists/[^/]+/?$', path):          # the contents of one watchlist
            body = [m for m in body if _has_feed(_epic_of(m))]
    if _mode() in ('demo', 'live') and path.endswith('/markets/details') and isinstance(body, dict):      # the ticket opens with a usable size instead of an empty box
        ds = body.get('dealSettings')
        mn = ((body.get('dealingRulesData') or {}).get('minDealSize') or {}).get('value') or 1
        if isinstance(ds, dict) and not ds.get('lastTradedDealSize'):      # the ticket opens with 'last traded size' (preference rememberLastTradedSize)
            sz = max(float(mn), 1.0)
            body = dict(body, dealSettings=dict(ds, defaultDealSize=sz, lastTradedDealSize=sz, lastTradedDealCurrency=ds.get('lastTradedDealCurrency') or ACCOUNTS[_mode()]['ccy']))
    if re.search(r'/nwtpdeal/markets/watchlists/?$', path) and isinstance(body, list):
        body = [w for w in body if not (isinstance(w, dict) and w.get('name') in HIDDEN_WATCHLISTS)]
        for w in body:           # the recorded ids were blanked; the platform asks for a list's contents by id, so use the list's name (as IG's own system lists do)
            if isinstance(w, dict) and not w.get('id'): w['id'] = w.get('name', '')
    return body

def _feed(handler):
    """/usermanagement/feed/<account> : market news (Notifications tab) and public posts (Posts tab) from newssvc.py, in the feed's item format."""
    import newssvc
    from urllib.parse import parse_qs
    q = parse_qs(urlparse(handler.path).query)
    filters = set(q.get('filter', []))
    try: size = max(1, min(100, int((q.get('size') or ['50'])[0])))
    except ValueError: size = 50
    rows = []
    if 'MARKET_NEWS' in filters: rows += [(i, 'MARKET_NEWS') for i in newssvc.items('news')]
    if 'MARKET_POST' in filters: rows += [(i, 'MARKET_POST') for i in newssvc.items('posts')]
    rows.sort(key=lambda r: -r[0]['ts']); rows = rows[:size]
    body = [{'content': {'title': i['title'], 'source': i['source'], 'author': i['author'], 'url': i['url'], 'tags': i['tags'],
                         'icon': newssvc.icon_for(i['source']), 'market': i.get('market', 'general'),
                         'marketLabel': newssvc.MARKET_LABEL.get(i.get('market', 'general'), 'Markets')},
             'metadata': {'tags': None, 'eventTimestamp': i['ts'], 'messageReceivedAt': i['ts'], 'internalLatency': None,
                          'source': src, 'destination': [src], 'id': i['id']}} for i, src in rows]
    data = json.dumps(body).encode()
    handler.send_response(200); handler.send_header('Content-Type', 'application/json; charset=utf-8'); handler.send_header('Cache-Control', 'no-store')
    handler.send_header('Content-Length', str(len(data))); handler.end_headers(); handler.wfile.write(data)
    return True

# Settings (theme, deal settings, balance bar, ...): kept per visitor AND per account, so a choice made on the Live account never touches the Demo account.
PREFS = {}                                  # (visitor, 'live' | 'demo', group) -> the preferences the visitor changed
_WITHDRAW_LOCK = threading.Lock()
_PENDING_WITHDRAW = {}                      # visitor id -> {'amount', 'expires'}: an amount approved by /withdraw/request, awaiting /withdraw/confirm

# Personal details, "change email" and verification status are all backed by the real account (table trading.users /
# trading.verifications via auth.py), keyed by whichever account the visitor is logged in as -- not by the anonymous
# mirror_sid cookie -- so they survive a restart/redeploy and come back the same from any browser once logged in again.
import auth

def _logged_in_uid():
    return auth.visitor_user_id(getattr(_CTX, 'sid', 'anon'))

def _read_json_body(handler):
    n = int(handler.headers.get('Content-Length') or 0)
    raw = handler.rfile.read(n) if n else b''
    try:
        j = json.loads(raw or b'{}')
        return j if isinstance(j, dict) else {}
    except ValueError:
        return {}

SUPPORT_REPLY = ("Thanks for getting in touch. Your message has been passed to the helpdesk and the reply will come to "
                 "%s. This is an internal training demo, so please don't send real account details.")


# ---------------------------------------------------------------------------------------- crypto deposits
# The deposit addresses come from a separate Node process running the @dex-wallet SDK (the SDK is Node only, and the
# master secret belongs in a process of its own -- it is never here).  This mirror only ever talks to it over the
# private network, and only server-side: WALLET_URL is where it listens, WALLET_TOKEN is the shared word they both
# know.  With neither set nothing below answers, so a deployment that has not been given a wallet simply has no
# crypto deposits rather than a broken page.
WALLET_URL = (os.environ.get('WALLET_URL') or '').rstrip('/')
WALLET_TOKEN = os.environ.get('WALLET_TOKEN') or ''
# What a deposit of one whole token is worth: these are dollar stablecoins, so one for one.
CRYPTO_ASSETS = {'bsc:USDT': ('USDT', 'BNB Chain', 'evm'), 'base:USDC': ('USDC', 'Base', 'evm'),
                 'aptos:USDT': ('USDT', 'Aptos', 'aptos'), 'polygon:USDC': ('USDC', 'Polygon', 'evm'),
                 'arbitrum:USDT': ('USDT', 'Arbitrum', 'evm'), 'aptos:USDC': ('USDC', 'Aptos', 'aptos')}
MIN_DEPOSIT_USD = 50


def _wallet_get(path):
    """ask the wallet process something, server-side.  -> parsed JSON, or None if it is not configured or not well"""
    if not WALLET_URL or not WALLET_TOKEN:
        return None
    import urllib.request, urllib.error
    req = urllib.request.Request(WALLET_URL + path, headers={'X-Wallet-Token': WALLET_TOKEN,
                                                             'User-Agent': 'ig-mirror/1.0'})
    try:
        with urllib.request.urlopen(req, timeout=12) as r:
            return json.loads(r.read() or b'{}')
    except Exception:
        return None


def _deposit_address(handler):
    """the address this account should send a given asset to.  Derived by the wallet process from the account's own
    id, so it is the same address every time and needs nothing stored here."""
    uid = _logged_in_uid()
    if uid is None:
        return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
    asset = (urlparse(handler.path).query and __import__('urllib.parse', fromlist=['parse_qs']).parse_qs(urlparse(handler.path).query).get('asset', [''])[0]) or ''
    if asset not in CRYPTO_ASSETS:
        return _send_json(handler, {'ok': False, 'message': 'Unknown asset.'})
    if not WALLET_URL:
        return _send_json(handler, {'ok': False, 'message': 'Crypto deposits are not switched on for this site yet.'})
    out = _wallet_get('/addresses?user=' + __import__('urllib.parse', fromlist=['quote']).quote(uid, safe=''))
    addrs = (out or {}).get('addresses') or {}
    family = CRYPTO_ASSETS[asset][2]
    if asset not in ((out or {}).get('assets') or []):
        # the wallet cannot see deposits on that chain with what it has (Aptos needs an indexer), so money sent
        # there would arrive and never be credited: better to say so than to hand out the address
        return _send_json(handler, {'ok': False, 'message': 'This network is not available for deposits at the moment. Please use another one.'})
    if not addrs.get(family):
        return _send_json(handler, {'ok': False, 'message': 'That address could not be prepared just now. Try again shortly.'})
    sym, net, _ = CRYPTO_ASSETS[asset]
    return _send_json(handler, {'ok': True, 'asset': asset, 'symbol': sym, 'network': net,
                                'address': addrs[family], 'minimumUsd': MIN_DEPOSIT_USD})


def _deposit_assets(handler):
    """which of the crypto assets this site can actually take a deposit in right now"""
    if _logged_in_uid() is None:
        return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
    if not WALLET_URL:
        return _send_json(handler, {'enabled': False, 'assets': [], 'minimumUsd': MIN_DEPOSIT_USD})
    out = _wallet_get('/addresses?user=' + __import__('urllib.parse', fromlist=['quote']).quote(_logged_in_uid(), safe='')) or {}
    usable = [a for a in (out.get('assets') or []) if a in CRYPTO_ASSETS]
    return _send_json(handler, {'enabled': bool(usable), 'minimumUsd': MIN_DEPOSIT_USD,
                                'assets': [{'id': a, 'symbol': CRYPTO_ASSETS[a][0], 'network': CRYPTO_ASSETS[a][1]} for a in usable]})


def _deposit_credit(handler):
    """called by the wallet process when a deposit is final.  The ledger insert is what makes this exactly once:
    the same event delivered twice only adds the money the first time (store.crypto_credit_add)."""
    if not WALLET_TOKEN or handler.headers.get('X-Wallet-Token') != WALLET_TOKEN:
        return _send_json(handler, {'message': 'no'}, status=403)
    j = _read_json_body(handler)
    credit_id, uid, asset = str(j.get('creditId') or ''), str(j.get('userId') or ''), str(j.get('assetId') or '')
    try:
        amount, decimals = int(str(j.get('amount'))), int(j.get('decimals'))
    except (TypeError, ValueError):
        return _send_json(handler, {'ok': False, 'message': 'bad amount'}, status=400)
    if not credit_id or asset not in CRYPTO_ASSETS or not auth.get_user(uid):
        return _send_json(handler, {'ok': False, 'message': 'bad credit'}, status=400)
    usd = round(amount / (10 ** decimals), 2)        # dollar stablecoins, one for one
    import store, tradesvc
    if not store.crypto_credit_add(credit_id, uid, asset, amount, decimals, usd):
        return _send_json(handler, {'ok': True, 'already': True})      # seen before: the money is already on
    tradesvc.deposit(tradesvc.key(auth.sid_for_user(uid), 'live'), usd)
    return _send_json(handler, {'ok': True, 'credited': usd})


def _deposit_users(handler):
    """the accounts the wallet process should watch for deposits"""
    if not WALLET_TOKEN or handler.headers.get('X-Wallet-Token') != WALLET_TOKEN:
        return _send_json(handler, {'message': 'no'}, status=403)
    import store
    return _send_json(handler, {'users': store.user_ids()})


# ---------------------------------------------------------------------------------------- feature flags
# The platform asks Optimizely which of its features are switched on.  That request used to leave the mirror, so it
# failed, and the SDK then reports every flag as off -- which is why the platform's Help panel drew nothing at all:
# panel-tab-help-support renders its iframe only when enable_intercom_wtp is on.  The SDK now asks for this instead
# (see site/web-platform/assets/optimizely-sdk-*.js).  Only the flags named in FLAGS_ON are on; the rest are reported
# off, which is what the platform has been assuming anyway, so nothing is switched on here by accident.
FLAGS_ON = ('enable_intercom_wtp',)
FLAG_KEYS = ('apac_discoverai_switcher', 'caa_show_client_sentiment', 'caa_show_expert_analysis',
             'caa_show_market_data', 'caa_show_screener', 'crypto_transfer_receive_enabled',
             'crypto_transfer_send_below_minimum', 'crypto_transfer_send_enabled', 'enable_intercom_wtp',
             'pro_client_ex_ante_costs_and_charges', 'uk_crypto_asset_delisting', 'wtp_notifications_enabled',
             'wtp_tweets_enabled')


def _flag_datafile(handler, path):
    """an Optimizely datafile of our own: every flag the platform reads, rolled out to everyone, on or off per
    FLAGS_ON.  Checked against the real SDK, which validates the shape and refuses a malformed one."""
    key = re.sub(r'\.json$', '', path.rsplit('/', 1)[-1])[:64] or 'mirror'
    flags, rollouts = [], []
    for n, k in enumerate(FLAG_KEYS, start=1):
        rid, eid, vid = 'ro%d' % n, 'rx%d' % n, 'rv%d' % n
        rollouts.append({'id': rid, 'experiments': [{
            'id': eid, 'key': 'rollout-' + k, 'status': 'Running', 'layerId': rid,
            'audienceIds': [], 'audienceConditions': [],
            'variations': [{'id': vid, 'key': 'on', 'featureEnabled': k in FLAGS_ON, 'variables': []}],
            'trafficAllocation': [{'entityId': vid, 'endOfRange': 10000}], 'forcedVariations': {}}]})
        flags.append({'id': 'f%d' % n, 'key': k, 'rolloutId': rid, 'experimentIds': [], 'variables': []})
    return _send_json(handler, {
        'version': '4', 'accountId': '0', 'projectId': '0', 'revision': '1',
        'sdkKey': key, 'environmentKey': 'production',
        'anonymizeIP': True, 'botFiltering': False, 'sendFlagDecisions': True,
        'attributes': [], 'audiences': [], 'typedAudiences': [], 'events': [], 'groups': [],
        'experiments': [], 'variables': [], 'featureFlags': flags, 'rollouts': rollouts})


def _support(handler, method):
    """MyIG's help panel: what a client writes is kept with their account and passed to the helpdesk by email
    (welcome.send_support).  The panel is the page IG's own chat loader falls back to when its provider cannot be
    reached -- which here it never can -- see site/_ext/dgs.ig.com/ig-assist/app/error-fallback.html."""
    uid = _logged_in_uid()
    if uid is None:
        return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
    import store, welcome
    rec = auth.get_user(uid) or {}
    if method == 'POST':
        j = _read_json_body(handler)
        text = str(j.get('message') or '').strip()[:4000]
        # the address the client wants the answer sent to: their own by default, but they can give another
        where = str(j.get('email') or '').strip()[:254] or (rec.get('email') or '')
        if not text:
            return _send_json(handler, {'ok': False, 'message': 'Write a message first.'})
        if not auth.EMAIL_RE.match(where):
            return _send_json(handler, {'ok': False, 'message': 'Enter the email address to reply to.'})
        store.support_add(uid, 'client', text)
        sent = welcome.send_support(where, (rec.get('first') or '') + ' ' + (rec.get('last') or ''), text)
        reply = SUPPORT_REPLY % where
        store.support_add(uid, 'support', reply)
        return _send_json(handler, {'ok': True, 'emailed': bool(sent), 'reply': reply})
    return _send_json(handler, {'email': rec.get('email') or '',
                                'messages': [{'author': a, 'body': b, 'at': t.strftime('%H:%M')}
                                             for a, b, t in store.support_thread(uid)]})


def _helpdesk(handler):
    """Every help request in one page, for whoever runs this demo.  The email route cannot be relied on -- igcom.site
    has no MX records, so nothing can be delivered to helpdesk.en@igcom.site at all -- and a request that is written
    but never read is the same as no help desk.  This reads straight from the database, so it works regardless.
    Who may see it: the account whose email matches ADMIN_EMAIL.  With that unset, nobody can (403), because these
    are other people's messages."""
    admin = (os.environ.get('ADMIN_EMAIL') or '').strip().lower()
    uid = _logged_in_uid()
    me = ((auth.get_user(uid) or {}).get('email') or '').strip().lower() if uid else ''
    if not admin or not me or me != admin:
        return _send_json(handler, {'message': 'Not available.'}, status=403)
    import store
    rows = store.support_all()
    out = [{'account': str(r[0]), 'email': r[1], 'name': r[2] or '', 'author': r[3], 'body': r[4],
            'at': r[5].strftime('%Y-%m-%d %H:%M') if r[5] else ''} for r in rows]
    return _send_json(handler, {'count': len(out), 'messages': out})


def _encryption_key(handler):
    """The sign-up wizard and the login form both ask for a public key here and, when they get one, send the password
    RSA-encrypted instead of as typed.  Only the real IG holds the matching private key, so an encrypted password is
    one this mirror can never read: auth.create_user would store a hash of the ciphertext -- and since the padding is
    random, not even the same password would hash to it again, leaving a new account impossible to log in to.  Both
    forms already handle "no key available" by sending the password as typed (the wizard says so with
    passwordEncrypted:false), which is what auth.py needs, so answer with no key rather than the recorded one.
    It must still be a plain 200: a failure here is what sends the wizard to its "technical issues" page.
    If a real key is ever served from here again, the password has to be decrypted server-side to match."""
    return _send_json(handler, None)

def _email_check(handler):
    email = (_read_json_body(handler).get('emailAddress') or '').strip()
    available = bool(auth.EMAIL_RE.match(email)) and not auth.email_taken(email, exclude_id=_logged_in_uid())
    return _send_json(handler, available)

# Changing the email on file now goes through a one-time code sent to the CURRENT address (plus the authenticator code,
# if 2FA is active) -- see /myigfe/mirror-email-otp.js, which intercepts the real app's save call and drives these two
# endpoints instead, and auth.start_email_change() / confirm_email_change(). The original PUT endpoint the app would have
# called directly is deliberately left unhandled: if the script ever failed to load, an email change should fail closed,
# not apply unverified.
def _email_otp_request(handler):
    uid = _logged_in_uid()
    if not uid:
        return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
    new_email = (_read_json_body(handler).get('newEmail') or '').strip()
    ok, err = auth.start_email_change(uid, new_email)
    if not ok:
        return _send_json(handler, {'message': err}, status=422)
    import twofactor
    return _send_json(handler, {'ok': True, 'needsAuthenticator': twofactor.is_active(getattr(_CTX, 'sid', 'anon'))})

def _email_otp_confirm(handler):
    uid = _logged_in_uid()
    if not uid:
        return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
    body = _read_json_body(handler)
    import twofactor
    totp_ok, _msg = twofactor.verify(getattr(_CTX, 'sid', 'anon'), str(body.get('totp') or ''))
    ok, err = auth.confirm_email_change(uid, str(body.get('code') or ''), totp_ok)
    if not ok:
        return _send_json(handler, {'message': err}, status=422)
    return _send_json(handler, _current_contact(uid))

def _current_contact(uid):
    """this visitor's contact details: the recorded example, with their real account's details layered on top"""
    hit = lookup('GET', '/_ext/api.ig.com/usermanagement/contactDetails', '')
    base = dict(hit[1]) if hit and isinstance(hit[1], dict) else {}
    base_addr = (base.get('addresses') or [{}])[0]
    base_email = (base.get('emails') or [{}])[0].get('email', '')
    base_phone = (base.get('telephones') or [{}])[0].get('number', '')
    rec = auth.get_user(uid) if uid else None
    addr = (rec or {}).get('address') or {}
    out = dict(base)
    out['addresses'] = [{
        'type': 'PRIMARY',
        'line1': addr.get('line1') or base_addr.get('line1', ''),
        'line2': addr.get('line2', base_addr.get('line2', '')),
        'town': addr.get('town') or base_addr.get('town', ''),
        'postCode': addr.get('postCode') or base_addr.get('postCode', ''),
        'country': base_addr.get('country', 'GB'),
    }]
    out['emails'] = [{'type': 'PRIMARY', 'email': (rec or {}).get('email') or base_email}]
    phone = (rec or {}).get('phone') or base_phone
    if phone:
        out['telephones'] = [{'type': 'DAY', 'number': phone}]
    return out

def _contact_details(handler):
    uid = _logged_in_uid()
    if not uid:
        return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
    return _send_json(handler, _current_contact(uid))

# Verification (Documents): which proofs this visitor has submitted, so the Verification tab can list only what is still
# outstanding, and Documents stops claiming a proof is "Verified" before anything has actually been uploaded for it.
VERIFICATION_KINDS = ({'kind': 'identity', 'label': 'Proof of identity'}, {'kind': 'address', 'label': 'Proof of address'})

def _verification_status(handler):
    uid = _logged_in_uid()
    if not uid:
        return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
    done = auth.verification_status(uid)
    return _send_json(handler, {'outstanding': [k for k in VERIFICATION_KINDS if k['kind'] not in done],
                                 'submitted': sorted(done)})

def _verification_submit(handler):
    uid = _logged_in_uid()
    if not uid:
        return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
    kind = (_read_json_body(handler).get('kind') or '').strip()
    if kind not in {k['kind'] for k in VERIFICATION_KINDS}:
        return _send_json(handler, {'message': 'Unknown document type.'}, status=400)
    auth.submit_verification(uid, kind)
    return _verification_status(handler)

_PREFS_LOADED = set()
_PREFS_LOCK = threading.Lock()

def _load_prefs_once(sid):
    """with a database: a visitor's saved settings are read back the first time they are needed after a start"""
    if sid in _PREFS_LOADED:
        return
    with _PREFS_LOCK:
        if sid in _PREFS_LOADED:
            return
        import store
        if store.enabled() and store.valid_sid(sid):
            try:
                store.wait_ready(20)
                for (mode, grp), data in store.load_prefs(sid).items():
                    PREFS.setdefault((sid, mode, grp), data)
            except Exception:
                pass                                                      # unreadable: memory only; later changes are merged into what is stored
        _PREFS_LOADED.add(sid)

def _prefs(handler, method, path):
    m = re.match(r'^/usermanagement/preferences/([A-Za-z_]+)/?$', path)
    if not m or method not in ('GET', 'PUT', 'POST'):
        return False
    if _logged_in_uid() is None:
        return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
    key = (getattr(_CTX, 'sid', 'anon'), _mode(), m.group(1))
    _load_prefs_once(key[0])
    if method in ('PUT', 'POST'):
        n = int(handler.headers.get('Content-Length') or 0)
        try:
            j = json.loads(handler.rfile.read(n) or b'{}') if n else {}
        except ValueError:
            j = {}
        if isinstance(j, dict):
            PREFS[key] = dict(PREFS.get(key, {}), **j)
            import store
            store.enqueue_pref(key[0], key[1], key[2], j)                  # kept in the database too (merged into what is stored)
    hit = lookup('GET', path, '')
    base = hit[1] if hit and isinstance(hit[1], dict) else {}
    return _send_json(handler, dict(base, **PREFS.get(key, {})))

_NAME_INDEX = {}

def _norm_name(n):
    n = re.sub(r'\([^)]*\)', '', str(n or ''))
    n = re.sub(r'\b(Mini|Cash)\b', '', n, flags=re.I)
    return re.sub(r'\s+', ' ', n).strip().lower()

def _name_index():
    """market name (as the lists show it, normalised) -> epic, from the recorded catalogue; markets with a live feed win a clash"""
    if _NAME_INDEX:
        return _NAME_INDEX
    import pricesvc
    for k, v in _routes().items():
        if 'findergateway/v2/instruments' not in k:
            continue
        ins = ((v.get('body') or {}).get('results') or {}).get('instruments') if isinstance(v.get('body'), dict) else None
        for i in ins or []:
            key = _norm_name(i.get('name'))
            if key and (key not in _NAME_INDEX or (pricesvc.classify(i.get('epic', '')) and not pricesvc.classify(_NAME_INDEX[key]))):
                _NAME_INDEX[key] = i.get('epic', '')
    return _NAME_INDEX

def _changes(handler):
    """/_mirror/changes : Change and % Change for the market names visible in a list.  Real feed where there is one, else an ETF stand-in (percent only)."""
    import pricesvc
    n = int(handler.headers.get('Content-Length') or 0)
    try: names = [str(x) for x in (json.loads(handler.rfile.read(n) or b'{}').get('names') or [])][:80]
    except Exception: names = []
    idx, by_epic, out = _name_index(), {}, {}
    for nm in names:
        e = idx.get(_norm_name(nm))
        if e and pricesvc.classify(e):
            by_epic[nm] = e
    q = pricesvc.quotes(sorted(set(by_epic.values()))) if by_epic else {}
    for nm, e in by_epic.items():
        row = q.get(e)
        if row and row.get('change_pct') is not None:
            try: flat = float(row.get('change') or 0) == 0 and float(row.get('change_pct') or 0) == 0
            except (TypeError, ValueError): flat = False
            if flat and (pricesvc.classify(e) or ('',))[0] == 'fx':          # once-a-day ECB rates: an exact 0.00 means 'no previous day to compare', not a real change
                continue
            out[nm] = {'change': row.get('change'), 'pct': row.get('change_pct'), 'proxy': None}
    want = {nm: pricesvc.proxy_for(nm) for nm in names if nm not in out}
    etf = pricesvc.etf_quotes({t for t in want.values() if t})
    for nm, t in want.items():
        if t and t in etf:
            out[nm] = {'change': None, 'pct': etf[t]['change_pct'], 'proxy': t}
    return _send_json(handler, out)

_MARKETID_INDEX = {}

def _epic_for_marketid(tok):
    if not _MARKETID_INDEX:
        import pricesvc
        for k, v in _routes().items():
            if 'findergateway/v2/instruments' not in k or not isinstance(v.get('body'), dict):
                continue
            for i in ((v['body'].get('results') or {}).get('instruments')) or []:
                e = i.get('epic', '')
                key = e.split('.')[2] if e.count('.') >= 3 else ''
                if key and (key not in _MARKETID_INDEX or (pricesvc.classify(e) and not pricesvc.classify(_MARKETID_INDEX[key]))):
                    _MARKETID_INDEX[key] = e
    return _MARKETID_INDEX.get(tok, '')

def _sentiment(handler, method, path):
    """/fundamentals-gateway/sentiment/client-sentiment/<marketId> (the Client Sentiment tab) and /_mirror/sentiment-note (where the figures come from)"""
    import sentimentsvc
    if method != 'GET':
        return False
    m = re.match(r'^(?:/_ext/[^/]+)?/fundamentals-gateway/sentiment/client-sentiment/([^/]+)/?$', path)
    if m:
        from urllib.parse import unquote
        return _send_json(handler, sentimentsvc.sentiment_for(_epic_for_marketid(unquote(m.group(1)))))
    if path == '/_mirror/sentiment-note':
        from urllib.parse import parse_qs
        name = (parse_qs(getattr(_CTX, 'query', '')).get('name') or [''])[0]
        return _send_json(handler, {'note': sentimentsvc.note_for(_name_index().get(_norm_name(name), ''))})
    return False

def _news_json(it):
    return {'id': it['id'], 'headline': it['title'], 'timeUpdated': int(it['ts'] * 1000), 'source': it['source'], 'url': it['url']}

def _myig_news(handler, path):
    """the MyIG dashboard's 'News & analysis' panel: current market headlines from newssvc.py (public RSS feeds), spread over sources.
    Only headline, source, time and link are held, so the article popup shows a short note and a link to the publisher."""
    import newssvc, html, datetime
    try: limit = int(re.search(r'limit_(\d+)', path).group(1))
    except (AttributeError, ValueError): limit = 25
    rows = sorted(newssvc.items('news'), key=lambda x: -x['ts'])[:80]
    per, picked = {}, []
    for it in rows:                                                       # newest first, at most 3 per source, so the top of the panel mixes publishers
        if per.get(it['source'], 0) < 3:
            per[it['source']] = per.get(it['source'], 0) + 1; picked.append(it)
    picked = picked[:limit]
    arts = []
    for it in picked:
        d = datetime.datetime.fromtimestamp(it['ts'], datetime.timezone.utc)
        label = newssvc.MARKET_LABEL.get(it.get('market'), 'Markets')
        note = '%s \u00b7 %s \u00b7 %s' % (it['source'], label, d.strftime('%d %b %Y %H:%M UTC'))
        link = html.escape(it['url'], quote=True)
        arts.append({'publicationDate': d.strftime('%Y-%m-%dT%H:%M:%S.000Z'), 'lastModified': d.strftime('%Y-%m-%dT%H:%M:%S.000+00:00'), 'url': it['url'],
                     'title': html.escape(it['title']), 'intro': '%s \u00b7 %s' % (it['source'], d.strftime('%d %b')), 'image': {'url': newssvc.icon_for(it['source']), 'alt': it['source']}, 'video': None,
                     'author': {'name': it['source'], 'image': ''}, 'tags': [t.lower() for t in (it.get('tags') or [])],
                     'texts': [{'text': '<p>%s</p><p><a href="%s" target="_blank" rel="noopener">Read the full article at %s</a></p>' % (html.escape(note), link, html.escape(it['source'])),
                                'image': None, 'largeImage': None}]})
    return _send_json(handler, {'articles': arts, 'total': len(arts)})


def _public_origin(handler):
    """the address visitors use (for links in emails): PUBLIC_ORIGIN, else what a proxy forwarded, else the request's own host"""
    po = (re.split(r'[,\s]+', os.environ.get('PUBLIC_ORIGIN', '').strip()) or [''])[0].rstrip('/')       # one address; if a list is given, the first
    if po.startswith(('http://', 'https://')):
        return po
    host = (handler.headers.get('X-Forwarded-Host') or handler.headers.get('Host') or 'localhost').split(',')[0].strip()
    scheme = (handler.headers.get('X-Forwarded-Proto') or 'http').split(',')[0].strip()
    return '%s://%s' % (scheme, host)

def _login(handler):
    """the login page's own script (site/en/login/mirror-login.js) posts JSON here directly, not through the real
    captured form's own submission pipeline: that one needs backend services this mirror does not have (an encryption-
    key endpoint, a pubsub-driven SDK). As a backstop, a plain form-encoded post (the real page's own native fallback,
    were it ever to fire) is also accepted, using the same account_id / nonEncryptedPassword field names it uses.
    A wrong email or password comes back as an error; a correct one replaces the visitor's mirror_sid with the
    account's own fixed one (auth.sid_for_user) and opens MyIG, exactly as a successful sign-up already does."""
    as_json = 'application/json' in (handler.headers.get('Content-Type') or '')
    if as_json:
        body = _read_json_body(handler)
        email, password = str(body.get('email') or ''), str(body.get('password') or '')
    else:
        from urllib.parse import parse_qs
        n = int(handler.headers.get('Content-Length') or 0)
        fields = parse_qs((handler.rfile.read(n) if n else b'').decode('utf-8', 'replace'))
        email, password = (fields.get('account_id') or [''])[0].strip(), (fields.get('nonEncryptedPassword') or [''])[0]
    uid, _err = auth.authenticate(email, password)
    if uid is None:
        if as_json:
            return _send_json(handler, {'ok': False, 'message': 'Incorrect email or password.'})
        handler.send_response(302); handler.send_header('Location', '/en/login/?error=1'); handler.end_headers()
        return True
    handler._force_sid = auth.sid_for_user(uid)
    auth.link_visitor(handler._force_sid, uid)
    if as_json:
        return _send_json(handler, {'ok': True, 'redirect': '/en/myig/dashboard/'})
    handler.send_response(302); handler.send_header('Location', '/en/myig/dashboard/'); handler.end_headers()
    return True

def _maybe_create_account(payload):
    """the form's first step carries name, email, and password together: enough to create a real, login-capable account
    (table trading.users via auth.py) right away, rather than only remembering it for the welcome email as before.
    Deliberately does NOT sign the visitor in (no link_visitor / mirror_sid change): completing sign-up should still
    require an actual log in afterwards, the same as a returning visitor, not a silent free pass into the account.
    -> the new account's id, or None (invalid input, or that email is already registered)."""
    if not isinstance(payload, dict):
        return None
    email = str(payload.get('emailAddress') or payload.get('email') or '').strip()
    password = str(payload.get('password') or '')
    if not email or not password:
        return None
    first = _first(payload, 'firstName', 'firstname', 'forename').strip()
    last = _first(payload, 'lastName', 'surname').strip()
    if not first:                       # the real wizard asks for one "name" field and sends it whole, as fullName
        first, _, rest = _first(payload, 'fullName', 'name').strip().partition(' ')
        last = last or rest.strip()
    uid, _err = auth.create_user(email, password, first=first, last=last,
                                  country=_first(payload, 'countryOfResidence', 'country').strip())
    return uid

def _log_signup_keys(payload, tag=''):
    """diagnostic only: the onboarding form's actual field is served by an uncaptured remote component (igcomponents.esm.js),
    so its real field names were guessed at: record just the KEYS seen (never values) the first time each distinct set
    shows up, so a mismatched guess can be found and fixed instead of silently dropping what a visitor entered."""
    try:
        if not isinstance(payload, dict):
            return
        line = (tag + ' ' if tag else '') + ','.join(sorted(payload.keys())) + '\n'
        path = os.path.join(HERE, 'mock', 'signup_payload_keys.log')
        seen = open(path).read() if os.path.exists(path) else ''
        if line not in seen:
            open(path, 'a').write(line)
    except OSError:
        pass

def _debug_log(line):
    """diagnostic only: a short rolling trace of what the trading platform asked this mirror for and what it got, so the
    one call its own error page is hiding can be read back instead of guessed at.  Paths and statuses only."""
    try:
        path = os.path.join(HERE, 'mock', '_debug_platform.log')
        lines = open(path).read().splitlines() if os.path.exists(path) else []
        lines.append('%s %s' % (time.strftime('%H:%M:%S'), line))
        open(path, 'w').write('\n'.join(lines[-400:]) + '\n')
    except OSError:
        pass

def _telemetry_note(raw):
    """temporary: pull just the error text out of what the platform reports about itself (exceptions, and logs it
    marked as errors), for the trace.  Messages only -- no payloads, no stack frames beyond the first file."""
    try:
        d = json.loads(raw or b'{}')
        if not isinstance(d, dict):
            return
        for e in (d.get('exceptions') or [])[:4]:
            where = ''
            frames = ((e.get('stacktrace') or {}).get('frames') or [])
            if frames:
                f = frames[0]
                where = ' @ %s:%s' % (str(f.get('filename', ''))[-60:], f.get('lineno', ''))
            _debug_log('ERROR %s: %s%s' % (str(e.get('type', ''))[:40], str(e.get('value', ''))[:200], where))
        for l in (d.get('logs') or [])[:4]:
            if str(l.get('level', '')).lower() in ('error', 'warn'):
                _debug_log('LOG %s: %s' % (l.get('level'), str(l.get('message', ''))[:200]))
    except Exception:
        pass

def _first(payload, *keys):
    for k in keys:
        v = payload.get(k)
        if v not in (None, ''):
            return str(v)
    return ''

def _save_contact_from_signup(uid, payload):
    """later steps add phone / country / address to the same application; merge them into the account, not replace it.
    Accepts both a nested 'address' object and the flat addressLine1/2/3 + postCode style (seen in the form's own
    labels, forms.addressLine1 etc.) since the real field names come from an uncaptured remote form component."""
    if not isinstance(payload, dict):
        return
    _log_signup_keys(payload)
    def one(v):      # Settings sends these as lists, the way the page reads them back: {"addresses": [...]} / {"telephones": [...]}
        if isinstance(v, list):
            return next((x for x in v if isinstance(x, dict) and str(x.get('type', '')).upper() in ('PRIMARY', 'DAY')),
                        next((x for x in v if isinstance(x, dict)), {}))
        return v if isinstance(v, dict) else {}
    phone = (_first(payload, 'phoneNumber', 'phone', 'telephone', 'telephoneNumber', 'mobileNumber', 'mobile', 'number', 'value')
             or _first(one(payload.get('telephones')), 'number', 'telephoneNumber', 'value')).strip()
    country = _first(payload, 'countryOfResidence', 'country').strip()
    addr_in = one(payload.get('address') or payload.get('addresses')) or payload
    addr = dict((auth.get_user(uid) or {}).get('address') or {})
    line1 = _first(addr_in, 'line1', 'addressLine1', 'address1')
    line2 = _first(addr_in, 'line2', 'addressLine2', 'address2')
    town = _first(addr_in, 'line3', 'addressLine3', 'town', 'city')
    post = _first(addr_in, 'postCode', 'postcode', 'postalCode', 'zipCode')
    if line1: addr['line1'] = line1[:120]
    if line2: addr['line2'] = line2[:120]
    if town: addr['town'] = town[:80]
    if post: addr['postCode'] = post[:20]
    if not (phone or country or addr):
        return
    auth.update_contact(uid, phone=phone or None, country=country or None, address=addr or None)

def _contact_update(handler, method, path):
    """Saving a new phone number or address from Settings -> Personal details.  The real app PUTs each on its own, and
    neither was handled here: the call fell through to the generic reply, so the page looked like it had saved while
    nothing was kept and the next visit showed the old details again.  Changing the email address is deliberately not
    handled here -- that one needs a code first, and /myigfe/mirror-email-otp.js drives it (see _email_otp_request)."""
    if method not in ('PUT', 'POST'):
        return False
    # Changing the email needs a one-time code (_email_otp_request).  Leaving this call unhandled was meant to fail
    # closed, but unhandled means the recorded reply answers it -- a plain 200 -- so the screen showed the change as
    # saved and asked for no code at all.  Refusing it here is what actually fails closed: the only way the address
    # moves is through the confirmed flow, whatever the page does or does not run.
    if re.search(r'(?:^|/)usermanagement/(?:v2/)?contactDetails/email(?:/|$)', path.split('?')[0]):
        if _logged_in_uid() is None:
            return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
        return _send_json(handler, {'message': 'Changing your email address needs a verification code. '
                                               'Reload this page and try again.'}, status=403)
    if not re.search(r'(?:^|/)usermanagement/(?:v2/)?contactDetails/(?:telephone|address)/?$', path.split('?')[0]):
        return False
    uid = _logged_in_uid()
    if uid is None:
        return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
    _save_contact_from_signup(uid, _read_json_body(handler))     # same tolerant field names as the sign-up form's own pages
    return _send_json(handler, _current_contact(uid))

def _signup(handler, method, path):
    """the onboarding form's application calls: the first step creates an application and, now that it carries a password
    too, a real account (_maybe_create_account) -- that account's own id doubles as the application id, so later steps
    (phone, address) can find their way back to it without the visitor needing to be signed in partway through filling
    out a form. The last step ('completed': true) triggers the welcome email (welcome.py). Everything else about the
    replies stays as recorded.
    The later pages (phone, address) do not all come back to personal/application: the wizard has a second call for
    them, personal/update/<id>, and anything it sent there used to be dropped on the floor -- which is why what a
    visitor typed never reached Personal details, which then fell back to the recorded example."""
    m = re.search(r'(?:^|/)productapplicationsgateway/personal/(?:application|update)(?:/([^/?]+))?/?$', path)
    if not m or method not in ('POST', 'PUT'):
        return False
    import uuid, welcome
    n = int(handler.headers.get('Content-Length') or 0)
    try:
        j = json.loads(handler.rfile.read(n) or b'{}') if n else {}
    except ValueError:
        j = {}
    _log_signup_keys(j, method)     # always, even if nothing below ends up using the payload -- this is the only way to see what the real wizard actually sends
    if getattr(_CTX, 'sid', 'anon') == 'anon':      # no visitor cookie yet: give this browser one now, for whatever else keys off it
        handler._signup_sid = _CTX.sid = uuid.uuid4().hex
    hit = lookup(method, '/productapplicationsgateway/personal/application' + ('/00000000' if method == 'PUT' else ''), '')       # the recorded reply (its id is a placeholder)
    base = dict(hit[1]) if hit and isinstance(hit[1], dict) else {}
    if method == 'POST' and '/personal/application' in path:        # only the first step creates the account
        uid = _maybe_create_account(j)
        app_id = uid or uuid.uuid4().hex[:16].upper()      # the account's own id once one exists; a throwaway one if not (bad input, or already registered)
        welcome.capture(app_id, j)
    else:
        app_id = m.group(1) or base.get('applicationId') or ''
        uid = app_id if auth.get_user(app_id) else None
        if uid is None:         # personal/update is keyed by the client, not the application: fall back to the address it carries
            by_email = auth.find_by_email(str(j.get('emailAddress') or j.get('email') or '')) if isinstance(j, dict) else None
            uid = (by_email or {}).get('id')
        if isinstance(j, dict) and j.get('completed') is True:
            welcome.complete(app_id, _public_origin(handler))
    if uid:
        _save_contact_from_signup(uid, j)
    resp = dict(base, applicationId=app_id)
    return _send_json(handler, resp)

def _research(handler, method, path):
    """the platform's news endpoints (/research/news/...), served by newssvc.py: headlines for one market (q=MIRR:<epic>) or market-wide"""
    import newssvc
    from urllib.parse import parse_qs, unquote
    if method == 'POST' and path == '/_mirror/news-links':                     # headline -> link, so a click can open the original article
        n = int(handler.headers.get('Content-Length') or 0)
        try: titles = json.loads(handler.rfile.read(n) or b'{}').get('titles') or []
        except Exception: titles = []
        known = {it['title']: it['url'] for it in list(newssvc._by_id.values())}
        return _send_json(handler, {t: known[t] for t in titles if t in known})
    if method != 'GET' or not path.startswith('/research/news/'):
        return False
    q = parse_qs(getattr(_CTX, 'query', ''))
    if path.startswith('/research/news/expert/'):
        try: limit = max(1, min(40, int((q.get('numOfArticles') or ['20'])[0])))
        except ValueError: limit = 20
        code = (q.get('q') or [''])[0]
        if code.startswith('MIRR:'):
            epic = code[5:]
            rows = newssvc.asset_news(epic, _catalog_name(epic) or epic, limit=limit)
        else:
            rows = sorted(newssvc.items('news'), key=lambda x: -x['ts'])[:limit]
            with newssvc._lock:
                for it in rows: newssvc._by_id[it['id']] = it
        return _send_json(handler, {'headlines': [_news_json(i) for i in rows], 'fromId': None})
    if path == '/research/news/recommended':
        return _send_json(handler, {'headlines': []})
    m = re.match(r'^/research/news/stories/([^/]+)/?$', path)
    if m:
        it = newssvc.story(unquote(m.group(1)))
        if not it:
            return _send_json(handler, {'id': m.group(1), 'headline': 'Story not available', 'timeUpdated': 0, 'content': '<p>This story is no longer available.</p>'})
        body = '<p>%s</p>' % (it.get('summary') or '') if it.get('summary') else ''
        body += '<p><a href="%s" target="_blank" rel="noopener noreferrer">Read the full story at %s</a></p>' % (it['url'], it['source'])
        return _send_json(handler, {'id': it['id'], 'headline': it['title'], 'timeUpdated': int(it['ts'] * 1000), 'author': '', 'source': it['source'], 'content': body})
    return False

def _details_for(epic):
    hit = lookup('GET', '/nwtpdeal/v3/markets/details', 'epic=' + epic)
    return hit[1] if hit and isinstance(hit[1], dict) else {}

def _send_json(handler, obj, status=200):
    data = json.dumps(obj).encode()
    handler.send_response(status); handler.send_header('Content-Type', 'application/json; charset=utf-8'); handler.send_header('Cache-Control', 'no-store')
    handler.send_header('Access-Control-Allow-Origin', '*'); handler.send_header('Content-Length', str(len(data))); handler.end_headers(); handler.wfile.write(data)
    return True

def _create_demo(handler, method, path):
    """MyIG's own "create a demo account" panel (its T&C checkbox and button) posts here -- the same call the real app
    makes -- and then reloads itself, at which point _basic_info reports the practice account and it appears."""
    if method != 'POST' or not re.search(r'(?:^|/)productapplicationsgateway/demo/existing/submit/?$', path):
        return False
    uid = _logged_in_uid()
    if uid is None:
        return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
    n = int(handler.headers.get('Content-Length') or 0)
    if n: handler.rfile.read(n)                      # the body only names the client this already knows
    auth.create_demo_account(uid)
    return _send_json(handler, {})

def _epic_of_position(sid, deal_id):
    import tradesvc
    return next((p['epic'] for p in tradesvc.book(tradesvc.key(sid, _mode()))['positions'] if p['dealId'] == deal_id), '')

def _epic_of_order(sid, deal_id):
    import tradesvc
    return next((o['epic'] for o in tradesvc.book(tradesvc.key(sid, _mode()))['orders'] if o['dealId'] == deal_id), '')

def _trade(handler, method, path):
    """Dealing on the Demo and the Live account (tradesvc.py): margin preview, deals, confirmations, positions, orders and the account figures.
    Each account type has its own book per visitor; a Live account trades only once it has funds."""
    import tradesvc
    vid = getattr(_CTX, 'sid', 'anon'); sid = tradesvc.key(vid, _mode())
    def body():
        n = int(handler.headers.get('Content-Length') or 0)
        raw = handler.rfile.read(n) if n else b''
        try:
            j = json.loads(raw or b'{}')
            return j if isinstance(j, dict) else {}
        except ValueError:
            return {}
    if _signup(handler, method, path):
        return True
    if _create_demo(handler, method, path):
        return True
    if _contact_update(handler, method, path):
        return True
    if _research(handler, method, path):
        return True
    if method == 'GET' and re.search(r'/myig-news\.newsarticleswithlinks\.limit_\d+\.json$', path):
        return _myig_news(handler, path)
    if _sentiment(handler, method, path):
        return True
    if path == '/_mirror/changes' and method == 'POST':
        return _changes(handler)
    # everything below is this visitor's own account: balances, 2FA, deposits/withdrawals, deals, positions and orders.
    # Above this line is public market data (sentiment, news, changes) and sign-up, which stay open to anyone.
    if _logged_in_uid() is None and (path.startswith('/_mirror/') or path.startswith('/nwtpdeal/')):
        return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
    if path == '/_mirror/account' and method == 'GET':                  # the figures of both accounts: the Demo ones at the top, the Live ones under 'live'
        return _send_json(handler, dict(tradesvc.account(tradesvc.key(vid, 'demo')), live=tradesvc.account(tradesvc.key(vid, 'live'))))
    if path == '/_mirror/2fa/status' and method == 'GET':               # does withdrawing from this visitor's Live account need a code?
        import twofactor
        return _send_json(handler, {'active': twofactor.is_active(vid)})
    if path == '/_mirror/2fa/activate/start' and method == 'POST':      # step 1 of turning 2FA on: a secret to scan, not yet in effect
        import twofactor
        secret, uri = twofactor.start_activation(vid)
        return _send_json(handler, {'secret': secret, 'otpauthUri': uri})
    if path == '/_mirror/2fa/activate/confirm' and method == 'POST':    # step 2: a code the app actually produced turns it on
        import twofactor
        ok, message = twofactor.confirm_activation(vid, body().get('code'))
        return _send_json(handler, {'ok': ok, 'message': message})
    if path == '/_mirror/2fa/deactivate' and method == 'POST':
        import twofactor
        twofactor.deactivate(vid)
        return _send_json(handler, {'ok': True})
    if path == '/_mirror/2fa/login/verify' and method == 'POST':            # once active, asked for once per sign-in before MyIG opens
        import twofactor
        ok, message = twofactor.verify_login(vid, body().get('code'))
        if ok:
            handler._2fa_ok = True
        return _send_json(handler, {'ok': ok, 'message': message})
    if path == '/_mirror/deposit' and method == 'POST':                 # adding virtual funds is never gated by 2FA (only withdrawing is)
        _b = body()                 # reads the request once: body() takes it off the socket, so a second call would hang
        if str(_b.get('mode') or '') == 'demo':
            # the practice account is topped back up to what one starts with, rather than funded with an amount of the
            # visitor's choosing: its money is not real, and the point of the button is to carry on practising
            _k = tradesvc.key(vid, 'demo')
            short = round(DEMO_BALANCE - tradesvc.account(_k)['funds'], 2)
            if short <= 0:
                return _send_json(handler, {'ok': True, 'funds': tradesvc.account(_k)['funds'], 'message': None})
            done, info = tradesvc.deposit(_k, short)
            return _send_json(handler, {'ok': done, 'message': None if done else info, 'funds': info if done else None})
        try:
            amount = round(float(_b.get('amount')), 2)
        except (TypeError, ValueError):
            return _send_json(handler, {'ok': False, 'message': 'Enter an amount to deposit.'})
        done, info = tradesvc.deposit(tradesvc.key(vid, 'live'), amount)
        return _send_json(handler, {'ok': done, 'message': None if done else info, 'funds': info if done else None})
    if path == '/_mirror/withdraw/request' and method == 'POST':        # an amount to withdraw: moved at once if 2FA is off, else held for the code
        import twofactor
        try:
            amount = round(float(body().get('amount')), 2)
        except (TypeError, ValueError):
            return _send_json(handler, {'ok': False, 'message': 'Enter an amount to withdraw.'})
        live_key = tradesvc.key(vid, 'live')
        available = tradesvc.account(live_key)['available']
        if amount <= 0 or amount > available + 1e-6:
            return _send_json(handler, {'ok': False, 'message': 'Enter an amount up to $%.2f.' % max(available, 0)})
        if not twofactor.is_active(vid):                                 # 2FA was never turned on for this Live account: nothing to check
            done, info = tradesvc.withdraw(live_key, amount)
            return _send_json(handler, {'ok': done, 'requiresCode': False, 'message': None if done else info, 'funds': info if done else None})
        with _WITHDRAW_LOCK:
            _PENDING_WITHDRAW[vid] = {'amount': amount, 'expires': time.time() + 300}
        return _send_json(handler, {'ok': True, 'requiresCode': True, 'amount': amount})
    if path == '/_mirror/withdraw/confirm' and method == 'POST':        # the code from the app must match the amount just approved
        import twofactor
        with _WITHDRAW_LOCK:
            p = _PENDING_WITHDRAW.get(vid)
        if not p or time.time() > p['expires']:
            return _send_json(handler, {'ok': False, 'message': 'Request the withdrawal again.'})
        ok, message = twofactor.verify_withdrawal(vid, body().get('code'))
        if not ok:
            return _send_json(handler, {'ok': False, 'message': message})
        with _WITHDRAW_LOCK:
            _PENDING_WITHDRAW.pop(vid, None)
        done, info = tradesvc.withdraw(tradesvc.key(vid, 'live'), p['amount'])
        return _send_json(handler, {'ok': done, 'message': None if done else info, 'funds': info if done else None})
    if path == '/_mirror/events' and method == 'GET':
        from urllib.parse import parse_qs
        q = parse_qs(getattr(_CTX, 'query', ''))
        try: since = int((q.get('since') or ['-1'])[0])
        except ValueError: since = -1
        return _send_json(handler, tradesvc.events(tradesvc.key(vid, 'live' if (q.get('mode') or [''])[0] == 'live' else 'demo'), since))
    if method == 'PUT' and '_method=DELETE' in getattr(_CTX, 'query', ''):          # the platform sends 'DELETE with a body' as PUT ...?_method=DELETE
        method = 'DELETE'
    m = re.match(r'^/nwtpdeal/(v3/(margin|orders)/(positions|workingorders)/(otc|dma)(?:/([^/]+))?|executionreport/([^/]+)|wtp/orders/(positions|workingorders))/?$', path)
    if not m:
        return False
    if m.group(6) and method == 'GET':                                   # confirmation of a deal
        return _send_json(handler, tradesvc.report(sid, m.group(6)))
    if m.group(7) and method == 'GET':                                   # lists
        return _send_json(handler, (tradesvc.positions_view if m.group(7) == 'positions' else tradesvc.orders_view)(sid, _details_for))
    kind, what, ident = m.group(2), m.group(3), m.group(5)
    if kind is None:
        return False
    req = body()
    if os.environ.get('TRADE_LOG'):
        try: open('/tmp/trade_requests.log', 'a').write('%s %s %s\n' % (method, handler.path, json.dumps(req)[:1500]))
        except OSError: pass
    if kind == 'margin':                                                 # 'Margin' shown in the ticket before the deal
        return _send_json(handler, tradesvc.margin_preview(req, _details_for(req.get('epic') or '')) if method != 'DELETE' else
                          {'depositDeltaAccountCcy': {'amount': 0, 'currencyCode': 'USD'}, 'depositDeltaTradeCcy': {'amount': 0, 'currencyCode': 'USD'}})
    ref = req.get('dealReference') or ''
    if what == 'positions':
        if method == 'POST':
            ref = tradesvc.open_position(sid, req, _details_for(req.get('epic') or ''), getattr(_CTX, 'tz', None))
        elif method == 'DELETE':
            ref = tradesvc.close_position(sid, req, getattr(_CTX, 'tz', None))
        elif method == 'PUT' and ident and ident != 'aggr':
            ref = tradesvc.edit_position(sid, ident, req, _details_for(_epic_of_position(sid, ident)))
        else:
            return False
    else:
        if method == 'POST':
            ref = tradesvc.place_order(sid, req, _details_for(req.get('epic') or ''), getattr(_CTX, 'tz', None))
        elif method in ('DELETE', 'PUT') and ident:
            if method == 'DELETE':
                tradesvc.cancel_order(sid, ident)
            else:                                                        # the ticket's edit sends no market: the order is changed in place
                ref = tradesvc.edit_order(sid, ident, req, _details_for(_epic_of_order(sid, ident)))
        else:
            return False
    return _send_json(handler, {'dealReference': ref})

def respond(handler, method):
    """write the mock response; returns True if this request was handled."""
    path = handler.path.split('?')[0].split('#')[0]
    _m = re.search(r'(?:^|;\s*)mirror_mode=(demo|live)\b', handler.headers.get('Cookie') or '')
    _CTX.mode = _m.group(1) if _m else 'live'
    _CTX.query = handler.path.partition('?')[2].split('#')[0]
    _sm = re.search(r'(?:^|;\s*)mirror_sid=([A-Za-z0-9]+)', handler.headers.get('Cookie') or '')
    _CTX.sid = _sm.group(1) if _sm else 'anon'
    _tm = re.search(r'(?:^|;\s*)mirror_tz=([A-Za-z0-9_%+\-./]+)', handler.headers.get('Cookie') or '')
    _CTX.tz = __import__('urllib.parse', fromlist=['unquote']).unquote(_tm.group(1)) if _tm else None
    _CTX.referer = handler.headers.get('Referer') or ''
    _CTX.origin = _public_origin(handler)
    # the wallet process speaks to these, not a browser: they carry a shared token instead of a session, so they are
    # answered here, before the check further down that turns away anything under /_mirror/ without a login
    if path == '/_mirror/deposit/credit' and method == 'POST':
        return _deposit_credit(handler)
    if path == '/_mirror/deposit/users' and method == 'GET':
        return _deposit_users(handler)
    if path == '/_mirror/debug/platform-log' and method == 'GET':        # temporary: what the platform asked for, and what it got
        if _logged_in_uid() is None:
            return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
        text = ''
        for name in ('_debug_platform.log', 'signup_payload_keys.log'):
            try:
                text += '===== %s =====\n%s\n' % (name, open(os.path.join(HERE, 'mock', name)).read())
            except OSError:
                text += '===== %s =====\n(empty)\n' % name
        handler.send_response(200); handler.send_header('Content-Type', 'text/plain; charset=utf-8'); handler.end_headers()
        handler.wfile.write(text.encode())
        return True
    if method == 'OPTIONS':
        handler.send_response(204)
        handler.send_header('Access-Control-Allow-Origin', '*'); handler.send_header('Access-Control-Allow-Headers', '*')
        handler.send_header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS'); handler.end_headers()
        return True
    if path.endswith('/validate/api/logout'):           # sign-out: drop the placeholder session
        data = b'{}'
        handler.send_response(200); handler.send_header('Content-Type', 'application/json')
        handler.send_header('Set-Cookie', 'wtp:session=; Path=/; Max-Age=0'); handler.send_header('Set-Cookie', 'mirror_mode=; Path=/; Max-Age=0')
        handler.send_header('Set-Cookie', 'mirror_2fa_ok=; Path=/; Max-Age=0')          # a fresh sign-in next time asks for the code again
        handler.send_header('Content-Length', '2'); handler.end_headers(); handler.wfile.write(data)
        return True
    if path.endswith('/dealing/pd/login.htm') and method == 'POST':  # the real login form (site/en/login): a real, checked account, not a placeholder
        return _login(handler)
    if path.startswith('/translations/v4/fe-onboarding-form/'):      # the form's own labels (public), taken from the recorded page data
        data = open(os.path.join(HERE, 'mock', 'onboarding_translations.json'), 'rb').read()
        handler.send_response(200); handler.send_header('Content-Type', 'application/json; charset=utf-8')
        handler.send_header('Cache-Control', 'no-store'); handler.send_header('Content-Length', str(len(data))); handler.end_headers(); handler.wfile.write(data)
        return True
    if _trade(handler, method, path):
        return True
    if _prefs(handler, method, path):
        return True
    if method == 'GET' and re.match(r'^/usermanagement/feed/[^/]+/?$', path):
        return _feed(handler)
    if path.startswith('/_mirror/telemetry'):                # telemetry sink (Grafana Faro, see site/web-platform/index.html)
        n = int(handler.headers.get('Content-Length') or 0)
        raw = handler.rfile.read(n) if n else b''
        _telemetry_note(raw)            # temporary: the platform reports its own errors here, and they are the only account of what it failed on
        handler.send_response(204); handler.send_header('Cache-Control', 'no-store'); handler.end_headers()
        return True
    if path == '/findergateway/v2/instruments' and method == 'GET':
        if _logged_in_uid() is None:
            return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
        if _option_chain(handler):
            return True
    api_path = re.sub(r'^/_ext/[^/]+(/.*)$', r'\1', path)   # MyIG calls these through /_ext/api.ig.com/... (see site/en/myig/api/endpoints)
    if api_path == '/clientsecurity/encryptionkey' and method == 'GET':
        return _encryption_key(handler)
    if api_path == '/productapplicationsgateway/email/check' and method == 'POST':
        return _email_check(handler)
    if api_path == '/usermanagement/contactDetails' and method == 'GET':
        return _contact_details(handler)
    if path == '/_mirror/verification' and method == 'GET':
        return _verification_status(handler)
    if path == '/_mirror/verification/submit' and method == 'POST':
        return _verification_submit(handler)
    if path == '/_mirror/email-otp/request' and method == 'POST':
        return _email_otp_request(handler)
    if path == '/_mirror/email-otp/confirm' and method == 'POST':
        return _email_otp_confirm(handler)
    if path == '/_mirror/debug/subs' and method == 'POST':      # temporary: what the platform actually subscribes to
        try:
            for line in (_read_json_body(handler).get('items') or [])[:60]:
                _debug_log('SUB %s' % str(line)[:220])
        except Exception:
            pass
        handler.send_response(204); handler.send_header('Cache-Control', 'no-store'); handler.end_headers()
        return True
    if path == '/_mirror/deposit/address' and method == 'GET':
        return _deposit_address(handler)
    if path == '/_mirror/deposit/assets' and method == 'GET':
        return _deposit_assets(handler)
    if path.startswith('/_ext/cdn.optimizely.com/datafiles/') and method == 'GET':
        return _flag_datafile(handler, path)
    if path == '/_mirror/noop':
        return _send_json(handler, {'ok': True})
    if path == '/_mirror/helpdesk' and method == 'GET':
        return _helpdesk(handler)
    if path == '/_mirror/support' and method in ('GET', 'POST'):
        return _support(handler, method)
    if path == '/_mirror/prices' and method in ('GET', 'POST'):
        return _price_items(handler, method)
    if needs_auth(path, api_path) and _logged_in_uid() is None:
        return _send_json(handler, {'message': 'You need to be logged in to do that.'}, status=401)
    hit = lookup(method, path, handler.path.partition('?')[2].split('#')[0])
    if hit is None and not is_api(path):
        return False
    if hit is None:
        log_unmatched(method, path)
        hit = (200, {})
    status, body = hit
    if '/web-platform/' in getattr(_CTX, 'referer', '') and body in ({}, [], None):
        _debug_log('empty %s %s -> %s {}' % (method, path, status))
    n = int(handler.headers.get('Content-Length') or 0)
    raw = handler.rfile.read(n) if n else b''        # swallow request body
    if raw and '/productapplicationsgateway/' in path:
        # The sign-up form spreads what it collects over several of its own calls, and only two of them are answered
        # here by name (_signup).  Rather than keep guessing which one carries the phone and the address, take them
        # from any of its calls that turns out to have them, for whichever account that call is about.
        try:
            j = json.loads(raw)
        except ValueError:
            j = None
        if isinstance(j, dict):
            _log_signup_keys(j, '%s %s' % (method, path.rsplit('/', 1)[0].rsplit('/', 2)[-1]))
            uid = _logged_in_uid()
            if uid is None:                        # mid-sign-up there is no one logged in: the account is named by the path or the payload
                for seg in path.split('/'):
                    if len(seg) > 8 and auth.get_user(seg):
                        uid = seg
                        break
                else:
                    uid = (auth.find_by_email(str(j.get('emailAddress') or j.get('email') or '')) or {}).get('id')
            if uid:
                _save_contact_from_signup(uid, j)
    data = json.dumps(_commodity_decimals(_demo_hide(path, _add_spot_gold(path, _platform_accounts(path, _basic_info(path, _account_details(path, _neutralize_country_redirects(path, _session_overrides(path, _apply_defaults(body)))))))))).encode()
    handler.send_response(status if status != 204 else 200)
    handler.send_header('Content-Type', 'application/json; charset=utf-8')
    handler.send_header('Cache-Control', 'no-store'); handler.send_header('Access-Control-Allow-Origin', '*')
    handler.send_header('Content-Length', str(len(data))); handler.end_headers()
    handler.wfile.write(data)
    return True
