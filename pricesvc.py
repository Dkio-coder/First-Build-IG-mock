"""Third-party market prices for the internal training demo (NOT IG prices).

Keyless providers:  CoinGecko (crypto, ~live) and Frankfurter / ECB (FX, one reference rate per day).
Optional keyed provider:  set TWELVEDATA_KEY to add indices, commodities and shares (see TWELVE_MAP below).
Keys are read from the environment only and are never written into the site.

Public entry point:  quotes(epics) -> {epic: {bid, offer, change, change_pct, high, low, update_time, market_state}}
Epics with no mapped source are simply omitted (the platform then shows its blank placeholders).
"""
import json, os, re, threading, time, urllib.request, urllib.parse

# Optional keys can live in /home/believe/ig-new/.env.local or .env (one KEY=value per line; outside site/, never served).
# Lines that are not KEY=value are ignored.  For the Twelve Data key the names TWELVEDATA_KEY, TWELVE_DATA_API_KEY or API all work.
_here = os.path.dirname(os.path.abspath(__file__))
for _name in ('.env.local', '.env'):
    _envfile = os.path.join(_here, _name)
    if os.path.isfile(_envfile):
        for _line in open(_envfile, encoding='utf-8'):
            _line = _line.strip()
            if _line and not _line.startswith('#') and re.match(r'^[A-Za-z_][A-Za-z0-9_]*=', _line):
                _k, _v = _line.split('=', 1); os.environ.setdefault(_k.strip(), _v.strip().strip('"\''))
for _alias in ('TWELVE_DATA_API_KEY', 'API'):
    if not os.environ.get('TWELVEDATA_KEY') and os.environ.get(_alias):
        os.environ['TWELVEDATA_KEY'] = os.environ[_alias]

UA = 'training-demo-price-service/1.0'
_lock = threading.Lock()
_cache = {}          # key -> (fetched_at, data)

def _get(url, timeout=8):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': 'application/json'})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode('utf-8'))

def _cached(key, ttl, fn):
    now = time.time()
    with _lock:
        hit = _cache.get(key)
        if hit and now - hit[0] < ttl:
            return hit[1]
    try:
        data = fn()
    except Exception:
        with _lock:
            hit = _cache.get(key)
        return hit[1] if hit else None          # keep serving the last good answer
    with _lock:
        _cache[key] = (now, data)
    return data

# ---------- epic -> source mapping -------------------------------------------------------------------------
CRYPTO = {'BITCOIN': 'bitcoin', 'ETHUSD': 'ethereum', 'SOLUSD': 'solana', 'XRPUSD': 'ripple', 'BCHUSD': 'bitcoin-cash',
          'DOGUSD': 'dogecoin', 'DOTUSD': 'polkadot', 'LTCUSD': 'litecoin', 'AVXUSD': 'avalanche-2', 'ADAUSD': 'cardano',
          'LNKUSD': 'chainlink', 'XLMUSD': 'stellar', 'UNIUSD': 'uniswap'}
CCY = set('USD EUR GBP JPY AUD CAD CHF NZD SEK NOK DKK SGD HKD MXN ZAR TRY PLN CNY CZK HUF ILS KRW INR BRL THB IDR MYR PHP RON ISK'.split())
SHARE_RE = re.compile(r'^(UA|UB|UC|UD|SA|SG)\.D\.([A-Z]{1,5})\.CASH\.IP$')
FX_RE = re.compile(r'^CS\.D\.([A-Z]{3})([A-Z]{3})\.')
# Twelve Data (optional, needs a key).  Verified on the FREE "Basic" plan: gold spot, major FX pairs, US stocks, crypto.
# NOT on the free plan (need Grow/Pro): indices (NDX, SPX, DJI, FTSE ...), silver, WTI/Brent oil.  Do not map them here until the plan allows it.
TWELVE_MAP = {'CFDGOLD': 'XAU/USD', 'SUNGOLD': 'XAU/USD'}

# Commodities, from the public futures quotes.  Nothing else here could price them: the keyed plan in use answers only
# XAU/USD and refuses silver, platinum, palladium and oil ("available starting with the Grow plan"), which is why the
# platform's Commodities list had one market in it -- everything without a price is hidden from the lists.
# The multiplier puts each one in the unit IG quotes it in; the recorded decimalPlacesFactor for each market agrees
# with these (silver 1, platinum 1, palladium 2, copper 1, oil 1, gas 0).
# Every one in plain dollars -- silver an ounce, copper a pound, oil a barrel, gas per MMBtu -- rather than the US
# cents IG quotes some of them in.  That is a deliberate departure from IG's convention, chosen for legibility: a
# price of 46.12 is read at a glance where 4612.3 is not.  It also means a point is a dollar on every one of these.
YAHOO_MAP = {
    'CFDSILVER': ('SI=F', 1.0),        # silver, an ounce
    'MT.D.PL':   ('PL=F', 1.0),        # platinum
    'MT.D.PA':   ('PA=F', 1.0),        # palladium
    'CC.D.HG':   ('HG=F', 1.0),        # high grade copper, a pound
    'CS.D.COPPER': ('HG=F', 1.0),
    'CC.D.CL':   ('CL=F', 1.0),        # US crude, a barrel
    'CC.D.LCO':  ('BZ=F', 1.0),        # Brent crude
    'CC.D.NG':   ('NG=F', 1.0),        # US natural gas
}
TWELVE_FX = {'EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD', 'USDCAD', 'USDCHF', 'NZDUSD'}     # real-time majors; other pairs stay on the daily ECB rate

def classify(epic):
    """-> ('crypto', coingecko_id) | ('fx', (base, quote)) | ('twelve', symbol) | None"""
    for frag, cid in CRYPTO.items():
        if re.search(r'\.D\.' + frag + r'\b|\.D\.' + frag + r'\.', epic):
            return ('crypto', cid)
    m = FX_RE.match(epic)
    if m and m.group(1) in CCY and m.group(2) in CCY and m.group(1) != m.group(2):
        if os.environ.get('TWELVEDATA_KEY') and (m.group(1) + m.group(2)) in TWELVE_FX:
            return ('twelve', m.group(1) + '/' + m.group(2))
        return ('fx', (m.group(1), m.group(2)))
    if os.environ.get('TWELVEDATA_KEY'):
        for frag, sym in TWELVE_MAP.items():
            if frag in epic:
                return ('twelve', sym)
    for frag, (sym, mult) in YAHOO_MAP.items():
        if frag in epic:
            return ('yahoo', (sym, mult))
    if os.environ.get('FINNHUB_KEY'):
        m = SHARE_RE.match(epic)           # US-listed share CFDs, e.g. UA.D.AAPL.CASH.IP -> AAPL (names with a US suffix are unlisted: skipped)
        if m:
            return ('finnhub', m.group(2))
    return None

# ---------- providers --------------------------------------------------------------------------------------
def _coingecko(ids):
    ids = sorted(set(ids))
    def fetch():
        q = urllib.parse.urlencode({'ids': ','.join(ids), 'vs_currencies': 'usd', 'include_24hr_change': 'true'})
        return _get('https://api.coingecko.com/api/v3/simple/price?' + q)
    return _cached('cg:' + ','.join(ids), 45, fetch) or {}

def _frankfurter():
    return _cached('fx', 1800, lambda: _get('https://api.frankfurter.dev/v1/latest?base=USD')) or {}

_td_cache = {}      # symbol -> (fetched_at, quote)
_td_spent = []      # timestamps of credits used in the last minute
_td_day = {'date': '', 'n': 0}
TD_PER_MIN = 6      # free plan allows 8 credits/min: keep headroom
TD_PER_DAY = 700    # free plan allows 800/day
TD_FRESH = 90       # seconds before a symbol is worth refreshing

def _twelve(symbols):
    """Refresh the most out-of-date requested symbols within the credit budget; always answer from cache."""
    key = os.environ.get('TWELVEDATA_KEY'); now = time.time(); today = time.strftime('%Y-%m-%d', time.gmtime())
    with _lock:
        if _td_day['date'] != today: _td_day['date'], _td_day['n'] = today, 0
        _td_spent[:] = [t for t in _td_spent if now - t < 60]
        room = min(TD_PER_MIN - len(_td_spent), TD_PER_DAY - _td_day['n'])
        stale = sorted([s_ for s_ in set(symbols) if now - _td_cache.get(s_, (0,))[0] > TD_FRESH], key=lambda s_: _td_cache.get(s_, (0,))[0])
        batch = stale[:max(0, room)]
        _td_spent.extend([now] * len(batch)); _td_day['n'] += len(batch)
    if batch:
        try:
            data = _get('https://api.twelvedata.com/quote?' + urllib.parse.urlencode({'symbol': ','.join(batch), 'apikey': key}))
            if len(batch) == 1: data = {batch[0]: data}
            for sym, q in data.items():
                if isinstance(q, dict) and 'close' in q:
                    with _lock: _td_cache[sym] = (now, q)
        except Exception:
            pass
    return {s_: _td_cache[s_][1] for s_ in symbols if s_ in _td_cache}

_fh_cache = {}       # ticker -> (fetched_at, quote)
_fh_spent = []       # timestamps of calls in the last minute
_fh_running = {'on': False}
FH_PER_MIN = 45      # free plan allows 60/min: keep headroom
FH_FRESH = 45        # seconds before a ticker is worth refreshing

def _fh_worker(batch):
    key = os.environ.get('FINNHUB_KEY')
    try:
        for sym in batch:
            try:
                q = _get('https://finnhub.io/api/v1/quote?' + urllib.parse.urlencode({'symbol': sym, 'token': key}), timeout=6)
                if isinstance(q, dict) and q.get('c'):
                    with _lock: _fh_cache[sym] = (time.time(), q)
                else:
                    with _lock: _fh_cache[sym] = (time.time(), None)      # unknown / no data: do not ask again for a while
            except Exception:
                pass
            time.sleep(0.05)
    finally:
        _fh_running['on'] = False

def _finnhub(symbols):
    """Answer from the cache immediately; refresh the stalest requested tickers in a background thread."""
    now = time.time()
    with _lock:
        _fh_spent[:] = [t for t in _fh_spent if now - t < 60]
        room = FH_PER_MIN - len(_fh_spent)
        stale = sorted([x for x in set(symbols) if now - _fh_cache.get(x, (0,))[0] > FH_FRESH], key=lambda x: _fh_cache.get(x, (0,))[0])
        batch = stale[:max(0, room)]
        if batch and not _fh_running['on']:
            _fh_running['on'] = True; _fh_spent.extend([now] * len(batch))
            threading.Thread(target=_fh_worker, args=(batch,), daemon=True).start()
        return {x: _fh_cache[x][1] for x in symbols if x in _fh_cache and _fh_cache[x][1]}

# ---------- ETF stand-ins ----------
# Markets with no price source (indices, silver, oil, ...) can still show a "% change": that of a US-listed ETF that tracks them.  It is a stand-in,
# not the market's own change, and the platform marks it as such (asterisk + tooltip).  Percent only: an ETF's price is not the index level.
PROXY_RULES = [(r'US Tech 100', 'QQQ'), (r'US 500', 'SPY'), (r'Wall Street', 'DIA'), (r'Russell 2000', 'IWM'), (r'Germany 40', 'EWG'), (r'FTSE 100', 'EWU'),
               (r'France 40', 'EWQ'), (r'Japan 225', 'EWJ'), (r'Hong Kong HS50', 'EWH'), (r'Australia 200', 'EWA'), (r'Volatility Index', 'VIXY'),
               (r'Spot Silver', 'SLV'), (r'Oil - US Crude|US Crude', 'USO'), (r'Oil - Brent|Brent', 'BNO'), (r'^Natural Gas$', 'UNG'),            # US natural gas only: the EU (TTF) and UK contracts are different markets
               (r'Copper', 'CPER'), (r'Platinum', 'PPLT'), (r'Palladium', 'PALL')]


def _yahoo_one(sym):
    """last price and the day's move for one futures symbol, or None.  No key; cached, so a market being looked at
    repeatedly is one request a minute."""
    def fetch():
        try:
            d = _get('https://query1.finance.yahoo.com/v8/finance/chart/' + urllib.parse.quote(sym) + '?interval=1d&range=1d', timeout=10)
            m = (((d or {}).get('chart') or {}).get('result') or [{}])[0].get('meta') or {}
            p = m.get('regularMarketPrice')
            prev = m.get('chartPreviousClose') or m.get('previousClose') or m.get('regularMarketPreviousClose')
            if p is None:
                return None
            p = float(p)
            prev = float(prev) if prev else p
            return {'price': p, 'change': p - prev, 'pct': (100.0 * (p - prev) / prev) if prev else 0.0}
        except Exception:
            return None
    return _cached('yh:' + sym, 60, fetch)


def _yahoo(symbols):
    """{symbol: {price, change, pct}} -- fetched in parallel so one slow market does not hold up a whole list"""
    out, threads = {}, []
    def work(sym):
        got = _yahoo_one(sym)
        if got:
            out[sym] = got
    for sym in sorted(set(symbols)):
        t = threading.Thread(target=work, args=(sym,), daemon=True)
        t.start(); threads.append(t)
    for t in threads:
        t.join(timeout=11)
    return out


def proxy_for(name):
    """the ETF ticker that stands in for a market of this name, or None"""
    for rx, ticker in PROXY_RULES:
        if re.search(rx, name or '', re.I):
            return ticker
    return None


def etf_quotes(tickers):
    """{ticker: {'change': .., 'change_pct': ..}} from Finnhub (answered from the cache; stale ones refresh in the background)"""
    if not os.environ.get('FINNHUB_KEY') or not tickers:
        return {}
    got = _finnhub(sorted(tickers))
    return {t: {'change': q.get('d'), 'change_pct': q.get('dp')} for t, q in got.items() if q and q.get('dp') is not None}


# ---------- formatting -------------------------------------------------------------------------------------
def _fmt(v, dp):
    return ('%.' + str(dp) + 'f') % v

def _decimals(price, pair=None):
    if pair and pair[1] == 'JPY':
        return 3
    if price >= 1000: return 2
    if price >= 10: return 3 if pair else 2
    return 5 if pair else 4

def _row(price, change=0.0, change_pct=0.0, spread=0.0002, pair=None):
    dp = _decimals(price, pair)
    half = price * spread / 2
    return {'bid': _fmt(price - half, dp), 'offer': _fmt(price + half, dp), 'change': _fmt(change, dp), 'change_pct': _fmt(change_pct, 2),
            'market_state': 'TRADEABLE',
            'update_time': time.strftime('%H:%M:%S', time.gmtime())}

def quotes(epics):
    plan = {e: classify(e) for e in epics}
    out = {}
    cg_ids = [c[1] for c in plan.values() if c and c[0] == 'crypto']
    if cg_ids:
        data = _coingecko(cg_ids)
        for e, c in plan.items():
            if c and c[0] == 'crypto' and c[1] in data and 'usd' in data[c[1]]:
                p = float(data[c[1]]['usd']); pct = float(data[c[1]].get('usd_24h_change') or 0.0)
                out[e] = _row(p, change=p * pct / 100.0 / (1 + pct / 100.0), change_pct=pct, spread=0.0006)
    if any(c and c[0] == 'fx' for c in plan.values()):
        rates = (_frankfurter() or {}).get('rates')
        if rates:
            rates = dict(rates, USD=1.0)
            for e, c in plan.items():
                if c and c[0] == 'fx':
                    a, b = c[1]
                    if a in rates and b in rates:
                        out[e] = _row(rates[b] / rates[a], pair=(a, b))
    syms = [c[1] for c in plan.values() if c and c[0] == 'twelve']
    if syms:
        data = _twelve(syms)
        for e, c in plan.items():
            if c and c[0] == 'twelve' and c[1] in data:
                q = data[c[1]]
                try:
                    a, _, b = c[1].partition('/'); pair = (a, b) if a in CCY and b in CCY else None
                    out[e] = _row(float(q['close']), change=float(q.get('change') or 0), change_pct=float(q.get('percent_change') or 0),
                                  spread=0.0002 if pair else 0.0004, pair=pair)
                except Exception:
                    pass
    yh = [c[1][0] for c in plan.values() if c and c[0] == 'yahoo']
    if yh:
        data = _yahoo(yh)
        for e, c in plan.items():
            if c and c[0] == 'yahoo' and c[1][0] in data:
                q = data[c[1][0]]; mult = c[1][1]
                try:
                    out[e] = _row(q['price'] * mult, change=q['change'] * mult, change_pct=q['pct'], spread=0.0008)
                except Exception:
                    pass
    fh = [c[1] for c in plan.values() if c and c[0] == 'finnhub']
    if fh:
        data = _finnhub(fh)
        for e, c in plan.items():
            if c and c[0] == 'finnhub' and c[1] in data:
                q = data[c[1]]
                try:
                    out[e] = _row(float(q['c']), change=float(q.get('d') or 0), change_pct=float(q.get('dp') or 0), spread=0.0006)
                except Exception:
                    pass
    # Say whether each market is actually open.  _row cannot know -- it has no epic -- so every quote claimed
    # TRADEABLE, which is what the platform shows: markets looked dealable at the weekend and only the deal itself
    # came back refused.  The platform reads this value straight through (its V4 stream does no mapping), and
    # 'CLOSED' is one of the states it knows.
    import tradinghours
    for e, row in out.items():
        try:
            if tradinghours.status(e)['open'] is False:
                row['market_state'] = 'CLOSED'
        except Exception:
            pass
    return out
