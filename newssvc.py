"""Market news + public commentary for the internal training demo (NOT IG content).

  news  -> the platform's "Notifications" tab : headlines from public RSS feeds (headline + source + link only, never the article text)
  posts -> the platform's "Posts" tab         : recent public Bluesky posts from a short, checked list of accounts (attribution + link kept)

Everything is fetched server-side with a generic user-agent (no personal details), cached, and refreshed in the background.
Edit NEWS_FEEDS / BLUESKY_ACCOUNTS below to change what is shown.  Order = priority (most relevant to the platform's markets first).
"""
import hashlib, html, json, re, threading, time, urllib.parse, urllib.request
import xml.etree.ElementTree as ET

UA = 'training-demo-news/1.0'
# (display name, feed url, max items)  -- keyless feeds
NEWS_FEEDS = [
    ('CNBC Markets',       'https://www.cnbc.com/id/10000664/device/rss/rss.html', 8),
    ('MarketWatch',        'https://feeds.content.dowjones.io/public/rss/mw_topstories', 8),
    ('BBC Business',       'https://feeds.bbci.co.uk/news/business/rss.xml', 8),
    ('ForexLive',          'https://www.forexlive.com/feed', 8),            # FX / macro
    ('FXStreet',           'https://www.fxstreet.com/rss/news', 20),        # FX: pair-by-pair headlines and forecasts
    ('FXStreet Analysis',  'https://www.fxstreet.com/rss/analysis', 15),
    ('Investing.com Forex', 'https://www.investing.com/rss/news_1.rss', 10),
    ('Cointelegraph',      'https://cointelegraph.com/rss', 6),             # crypto
    ('EIA Today in Energy', 'https://www.eia.gov/rss/todayinenergy.xml', 4),  # oil & gas
    ('SCMP Business',      'https://www.scmp.com/rss/92/feed', 5),          # Asia markets
]
# (handle, expected display name) -- verified to be the real, active accounts; handles that resolved to someone else were left out
BLUESKY_ACCOUNTS = [('nicktimiraos.bsky.social', 'Nick Timiraos'), ('elerianm.bsky.social', 'Mohamed A. El-Erian'),
                    ('unusualwhales.bsky.social', 'Unusual Whales'), ('barchart.com', 'Barchart')]
POSTS_PER_ACCOUNT = 6
NEWS_TTL, POSTS_TTL = 600, 300

TAGS = [('CRYPTO', r'bitcoin|ether(eum)?\b|crypto|solana|ripple|\bxrp\b|stablecoin|blockchain'), ('FX', r'dollar|euro\b|sterling|\byen\b|forex|\bfx\b|currenc|\bfed\b|ecb\b|boj\b'),
        ('COMMODITIES', r'\boil\b|crude|brent|\bwti\b|gold\b|silver|natural gas|opec|copper|commodit'), ('INDICES', r'stocks?\b|nasdaq|dow\b|s&p|ftse|dax\b|nikkei|hang seng|wall street|index'),
        ('SHARES', r'earnings|nvidia|apple\b|tesla|microsoft|amazon|alphabet|meta platforms|netflix|micron|\bamd\b|intel\b|ipo\b|shares of|stock of|ceo\b|buyback|dividend')]

# general news feeds are filtered to market-relevant headlines; the specialist feeds below are kept as they are
SPECIALIST = {'ForexLive', 'FXStreet', 'FXStreet Analysis', 'Investing.com Forex', 'Cointelegraph', 'EIA Today in Energy'}
# sources that are about one kind of market: their headlines count as news of that market (used to fill a market's news tab, never to match another)
MARKET_SOURCES = {'forex': {'ForexLive', 'FXStreet', 'FXStreet Analysis', 'Investing.com Forex'}, 'crypto': {'Cointelegraph'}}
RELEVANT = re.compile(r'market|stock|share|equit|index|nasdaq|dow\b|s&p|ftse|dax\b|nikkei|wall street|invest|fund|earnings|profit|revenue|sales|ipo\b|'
                      r'rate|inflation|economy|econom|gdp|recession|jobs|unemployment|payroll|fed\b|ecb\b|boj\b|bank|central bank|treasury|bond|yield|debt|'
                      r'tariff|trade|sanction|dollar|euro\b|sterling|\byen\b|currenc|oil\b|crude|brent|gold\b|silver|copper|gas\b|opec|energy|'
                      r'bitcoin|crypto|ether|nvidia|apple|tesla|microsoft|amazon|alphabet|meta\b|oil|merger|takeover|bankrupt|layoff|price', re.I)

import os
SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'site')
MARKET_LABEL = {'crypto': 'Crypto', 'fx': 'Currencies', 'commodities': 'Commodities', 'indices': 'Indices', 'shares': 'Shares', 'general': 'Markets'}

def slug(name):
    return re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')

def icon_for(name):
    """Local icon for a source / author: the downloaded site icon if there is one, otherwise a lettered badge (generated once)."""
    d = os.path.join(SITE, 'assets', 'news-icons'); sl = slug(name)
    try:
        for f in sorted(os.listdir(d)):
            if f.rsplit('.', 1)[0] == sl: return '/assets/news-icons/' + f
        letters = ''.join(w[0] for w in re.findall(r'[A-Za-z]+', name)[:2]).upper() or '?'
        hue = int(hashlib.sha1(name.encode()).hexdigest()[:4], 16) % 360
        svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="hsl(%d,45%%,38%%)"/>'
               '<text x="32" y="41" text-anchor="middle" font-family="system-ui,Arial,sans-serif" font-weight="700" font-size="26" fill="#fff">%s</text></svg>' % (hue, letters))
        open(os.path.join(d, 'mono-' + sl + '.svg'), 'w').write(svg)
        return '/assets/news-icons/mono-' + sl + '.svg'
    except OSError:
        return ''

def market_of(tags, text):
    for t in ('CRYPTO', 'COMMODITIES', 'FX', 'SHARES', 'INDICES'):
        if t in tags: return t.lower()
    return 'general'

_lock = threading.Lock()
_state = {'news': ([], 0.0), 'posts': ([], 0.0), 'thread': None}

def _get(url, timeout=9):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': '*/*'})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()

def _clean(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s or ''))).strip()

def _ts(s):
    from email.utils import parsedate_to_datetime
    from datetime import datetime
    if not s: return time.time()
    try: return parsedate_to_datetime(s).timestamp()
    except Exception: pass
    try: return datetime.fromisoformat(s.replace('Z', '+00:00')).timestamp()
    except Exception: return time.time()

def _tags(text):
    return [t for t, rx in TAGS if re.search(rx, text, re.I)]

def _item(kind, source, title, url, ts, author=''):
    tg = _tags(title)
    return {'id': hashlib.sha1((source + title).encode()).hexdigest()[:24], 'kind': kind, 'source': source, 'author': author,
            'title': title, 'url': url, 'ts': ts, 'tags': tg, 'market': market_of(tg, title)}

def _parse_feed(name, xml_bytes, limit):
    root = ET.fromstring(xml_bytes); out = []
    for node in list(root.iter('item')) + list(root.iter('{http://www.w3.org/2005/Atom}entry')):
        def tx(*names):
            for n in names:
                e = node.find(n)
                if e is not None and (e.text or '').strip(): return e.text.strip()
            return ''
        title = _clean(tx('title', '{http://www.w3.org/2005/Atom}title'))
        link = tx('link')
        if not link:
            a = node.find('{http://www.w3.org/2005/Atom}link')
            link = a.get('href') if a is not None else ''
        when = tx('pubDate', '{http://www.w3.org/2005/Atom}updated', '{http://purl.org/dc/elements/1.1/}date')
        if title and link.startswith('http') and (name in SPECIALIST or RELEVANT.search(title)):
            out.append(_item('news', name, title[:220], link, _ts(when)))
        if len(out) >= limit: break
    return out

def _fetch_news():
    items = []
    def one(f):
        try: return _parse_feed(f[0], _get(f[1]), f[2])
        except Exception: return []
    results = [None] * len(NEWS_FEEDS)
    def run(i): results[i] = one(NEWS_FEEDS[i])
    ths = [threading.Thread(target=run, args=(i,), daemon=True) for i in range(len(NEWS_FEEDS))]
    [t.start() for t in ths]; [t.join(12) for t in ths]
    for r in results: items += r or []
    seen, out = set(), []
    for it in sorted(items, key=lambda x: -x['ts']):
        k = re.sub(r'\W+', '', it['title'].lower())[:60]
        if k not in seen: seen.add(k); out.append(it)
    return out

def _fetch_posts():
    out = []
    for handle, name in BLUESKY_ACCOUNTS:
        try:
            d = json.loads(_get('https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?' +
                                urllib.parse.urlencode({'actor': handle, 'limit': 20, 'filter': 'posts_no_replies'})))
        except Exception:
            continue
        n = 0
        for f in d.get('feed', []):
            if f.get('reason'): continue                      # reposts are not this person's own words
            p = f.get('post', {}); rec = p.get('record', {}); text = _clean(rec.get('text'))
            if len(text) < 20: continue
            rkey = (p.get('uri') or '').rsplit('/', 1)[-1]
            out.append(_item('post', name, text[:300], 'https://bsky.app/profile/%s/post/%s' % (handle, rkey), _ts(rec.get('createdAt')), author='@' + handle))
            n += 1
            if n >= POSTS_PER_ACCOUNT: break
    return sorted(out, key=lambda x: -x['ts'])

def _loop():
    while True:
        for kind, fn, ttl in (('news', _fetch_news, NEWS_TTL), ('posts', _fetch_posts, POSTS_TTL)):
            with _lock: age = time.time() - _state[kind][1]
            if age >= ttl:
                try:
                    items = fn()
                    if items:
                        with _lock: _state[kind] = (items, time.time())
                except Exception:
                    pass
        time.sleep(30)

def _start():
    with _lock:
        if _state['thread'] is None:
            t = threading.Thread(target=_loop, daemon=True); _state['thread'] = t; t.start()

def items(kind, wait=8.0):
    """kind: 'news' | 'posts'.  Returns cached items; on the very first call waits briefly for the first fetch."""
    _start(); t0 = time.time()
    while time.time() - t0 < wait:
        with _lock:
            if _state[kind][0]: return list(_state[kind][0])
        time.sleep(0.25)
    with _lock: return list(_state[kind][0])


# ================================================================================================ news for one market (the chart's News tab)
# Headlines that mention the market, from the general feeds above plus Finnhub (company news for shares, forex / crypto / general news for the rest).
# Only headline, source, time, short summary and a link are kept: the story itself is opened at the publisher.
import urllib.parse as _up

_CCY = {'EUR': r'\beuro\b|eurozone|\bECB\b|Lagarde', 'USD': r'\bdollar\b|greenback|dollar index|\bDXY\b', 'GBP': r'\bpound\b|sterling|Bank of England|\bBoE\b|\bgilts?\b',
        'JPY': r'\byen\b|\bBoJ\b|Bank of Japan', 'CHF': r'\bfranc\b|\bSNB\b|Swiss National', 'AUD': r'\baussie\b|\bRBA\b|Australian dollar', 'CAD': r'\bloonie\b|\bBoC\b|Canadian dollar',
        'NZD': r'\bkiwi\b|\bRBNZ\b|New Zealand dollar', 'ZAR': r'\brand\b|South Africa', 'SGD': r'Singapore dollar|\bMAS\b', 'CNH': r'\byuan\b|renminbi|\bPBoC\b', 'MXN': r'\bpeso\b|Mexic',
        'SEK': r'krona|Riksbank', 'NOK': r'\bkrone\b|Norges', 'TRY': r'\blira\b|Turk', 'INR': r'\brupee\b|\bRBI\b'}
_FOREX_MARKET = r'\bforex\b|\bFX\b|currenc(y|ies)|exchange rate|central bank'
_OTHER_ASSETS = re.compile(r'\bgold\b|bullion|\boil\b|crude|bitcoin|crypto|\bstocks?\b|nasdaq|S&P 500|\bDow\b|\bshares\b|earnings', re.I)
_CRYPTO = {'bitcoin cash': r'bitcoin cash|\bBCH\b', 'bitcoin': r'bitcoin|\bBTC\b', 'ether': r'ether(eum)?\b|\bETH\b', 'solana': r'solana|\bSOL\b', 'ripple': r'ripple|\bXRP\b',
           'dogecoin': r'dogecoin|\bDOGE\b', 'litecoin': r'litecoin|\bLTC\b', 'cardano': r'cardano|\bADA\b', 'chainlink': r'chainlink|\bLINK\b', 'polkadot': r'polkadot|\bDOT\b',
           'avalanche': r'avalanche|\bAVAX\b', 'stellar': r'stellar|\bXLM\b', 'tron': r'\btron\b|\bTRX\b'}
_OTHER = [(r'US Tech 100', r'nasdaq|tech stocks|big tech|nvidia|magnificent', 'general'), (r'US 500', r'S&P 500|\bS&P\b|wall street|stocks', 'general'),
          (r'Wall Street|Dow', r'\bDow\b|wall street|blue.chip', 'general'), (r'Russell 2000', r'russell|small.cap', 'general'),
          (r'Germany 40|DAX', r'\bDAX\b|german (stocks|shares)|frankfurt|\bbund', 'general'), (r'FTSE 100', r'\bFTSE\b|London (stocks|shares)|UK (stocks|shares)', 'general'),
          (r'France 40|CAC', r'\bCAC\b|french (stocks|shares)|paris', 'general'), (r'Japan 225|Nikkei', r'nikkei|tokyo|japan(ese)? (stocks|shares)', 'general'),
          (r'Hong Kong|HS50|Hang Seng', r'hang seng|hong kong', 'general'), (r'Australia 200|ASX', r'\bASX\b|australian (stocks|shares)', 'general'),
          (r'Volatility|VIX', r'\bVIX\b|volatility|fear gauge', 'general'),
          (r'Gold', r'\bgold\b|bullion|\bXAU\b|safe.haven', 'general'), (r'Silver', r'\bsilver\b|\bXAG\b', 'general'),
          (r'Oil|Crude|Brent|WTI', r'(?<!new )\boil\b|crude|brent|\bWTI\b|OPEC|barrel', 'general'), (r'Natural Gas', r'natural gas|\bLNG\b|henry hub', 'general'),
          (r'Copper', r'copper', 'general'), (r'Platinum|Palladium', r'platinum|palladium', 'general')]
_STRIP = re.compile(r'\s*\([^)]*\)|\b(Inc|Corp|Corporation|Ltd|Co|Company|Group|Holdings|plc|ADR|N\.?V\.?|S\.?A\.?|Class [A-C]|- [A-C])\b\.?', re.I)


def profile_for(epic, name):
    """what a headline must mention to belong to this market: {'rx': regex, 'cat': finnhub category, 'ticker': for company news, 'label': text}"""
    name = name or ''
    m = re.match(r'^([A-Z]{3})/([A-Z]{3})', name) or re.match(r'^CS\.D\.([A-Z]{3})([A-Z]{3})\.', epic or '')
    if m:
        a, b = m.group(1), m.group(2)
        parts = [r'\b%s[/ ]?%s\b' % (a, b)] + [_CCY[c] for c in (a, b) if c in _CCY] + [_FOREX_MARKET]
        keep = [r'\b%s[/ ]?%s\b' % (a, b)] + [_CCY[c] for c in (a, b) if c in _CCY and c != 'USD']
        return {'rx': re.compile('|'.join(parts), re.I), 'parts': [re.compile(x, re.I) for x in parts], 'cat': 'forex', 'ticker': None, 'label': '%s/%s' % (a, b),
                'ex': _OTHER_ASSETS, 'keep': re.compile('|'.join(keep), re.I)}
    low = name.lower()
    for key in sorted(_CRYPTO, key=len, reverse=True):
        if low.startswith(key):
            return {'rx': re.compile(_CRYPTO[key], re.I), 'cat': 'crypto', 'ticker': None, 'label': name}
    for nrx, krx, cat in _OTHER:
        if re.search(nrx, name, re.I):
            return {'rx': re.compile(krx, re.I), 'cat': cat, 'ticker': None, 'label': name}
    try:
        import pricesvc
        c = pricesvc.classify(epic or '')
    except Exception:
        c = None
    if c and c[0] == 'finnhub':                                       # a US share: company news for its ticker
        words = [w for w in re.split(r'\s+', _STRIP.sub('', name).strip()) if w][:2]
        rx = r'\b%s\b' % re.escape(c[1]) + ('|' + r'\b%s\b' % re.escape(' '.join(words)) if words else '')
        return {'rx': re.compile(rx, re.I), 'cat': 'general', 'ticker': c[1], 'label': name}
    words = [w for w in re.split(r'\s+', _STRIP.sub('', name).strip()) if len(w) > 2][:2]
    return {'rx': re.compile(r'\b%s\b' % re.escape(' '.join(words)), re.I) if words else None, 'cat': 'general', 'ticker': None, 'label': name}


_fh_news_cache = {}              # key -> (fetched_at, [items])
_by_id = {}                      # id -> item (for the story view)
FH_NEWS_TTL = 600


def _finnhub_news(key, path, params):
    import os, json as _j
    k = os.environ.get('FINNHUB_KEY')
    if not k:
        return []
    with _lock:
        hit = _fh_news_cache.get(key)
    if hit and time.time() - hit[0] < FH_NEWS_TTL:
        return hit[1]
    out = []
    try:
        raw = _get('https://finnhub.io/api/v1/%s?%s' % (path, _up.urlencode(dict(params, token=k))), timeout=8)
        for r in _j.loads(raw) or []:
            if r.get('headline') and r.get('url'):
                it = _item('news', r.get('source') or 'Finnhub', r['headline'], r['url'], float(r.get('datetime') or 0))
                it['summary'] = _clean(r.get('summary') or '')[:600]
                out.append(it)
    except Exception:
        out = hit[1] if hit else []
    with _lock:
        _fh_news_cache[key] = (time.time(), out)
    return out


def asset_news(epic, name, limit=20, min_items=8):
    """headlines for one market, newest first; padded with its category's general headlines when fewer than min_items mention it"""
    prof = profile_for(epic, name)
    pool = list(items('news'))
    general = _finnhub_news('cat:general', 'news', {'category': 'general'})
    cat_items = _finnhub_news('cat:' + prof['cat'], 'news', {'category': prof['cat']}) if prof['cat'] != 'general' else []
    comp = []
    if prof['ticker']:
        import datetime as _d
        today = _d.date.today()
        comp = _finnhub_news('co:' + prof['ticker'], 'company-news', {'symbol': prof['ticker'], 'from': (today - _d.timedelta(days=7)).isoformat(), 'to': today.isoformat()})
    rx = prof['rx']

    parts = prof.get('parts') or ([rx] if rx else [])

    ex, keep = prof.get('ex'), prof.get('keep')

    def score(it):
        text = it['title'] + ' ' + it.get('summary', '')
        if ex and ex.search(text) and not (keep and keep.search(text)):          # about another asset (gold, oil, shares ...) and not about this market
            return 0
        return sum((3 if (i == 0 and prof['cat'] == 'forex') else 1) for i, p in enumerate(parts) if p.search(text))        # naming the pair itself outranks mentioning one currency
    seen, hits, rest = set(), [], []
    for it in comp + cat_items + general + pool:
        key = it['title'].lower()[:80]
        if key in seen:
            continue
        seen.add(key)
        if score(it):
            hits.append(it)
        elif it in comp:                                             # tagged to the company by the news provider, but the headline is about something else
            rest.append(it)
    hits.sort(key=lambda x: (-score(x), -x['ts']))                   # the more of the market's terms a headline mentions, the higher it ranks
    rest.sort(key=lambda x: -x['ts'])
    hits += rest[:max(0, min_items - len(hits))]
    if len(hits) < min_items:                                        # pad with headlines of the same kind of market, never with unrelated general news
        srcs = MARKET_SOURCES.get(prof['cat'])
        have = {h['title'].lower()[:80] for h in hits}
        for it in sorted(cat_items + [x for x in pool if (not srcs or x['source'] in srcs)], key=lambda x: -x['ts']):
            if it['title'].lower()[:80] not in have:
                have.add(it['title'].lower()[:80]); hits.append(it)
            if len(hits) >= min_items:
                break
    hits = hits[:limit]
    with _lock:
        for it in hits:
            _by_id[it['id']] = it
        if len(_by_id) > 2000:
            for k in list(_by_id)[:500]:
                _by_id.pop(k, None)
    return hits


def story(item_id):
    with _lock:
        return _by_id.get(item_id)
