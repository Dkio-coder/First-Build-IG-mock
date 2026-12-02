"""Client sentiment for the chart's "Client Sentiment" tab (internal training copy).

IG's own client-positioning data is not available here, so the tab is filled from what can be fetched and is labelled with its source:
  * crypto           - CoinGecko community votes (bullish / bearish);
  * US shares, ETFs  - analyst ratings from Finnhub (buy vs sell);
  * every market     - the long / short positions and the deals opened on the Demo accounts of this server (tradesvc.py): the live buy/sell of this platform's own clients.
"""
import json
import os
import threading
import time
import urllib.parse
import urllib.request

import pricesvc
import tradesvc

UA = 'training-demo-sentiment/1.0'
TTL = 900
_cache, _lock = {}, threading.Lock()


def _get(url, timeout=8):
    return json.loads(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=timeout).read())


def _cached(key, fn):
    with _lock:
        hit = _cache.get(key)
    if hit and time.time() - hit[0] < TTL:
        return hit[1]
    try:
        val = fn()
    except Exception:
        val = hit[1] if hit else None
    with _lock:
        _cache[key] = (time.time(), val)
    return val


def _crypto_votes(coin):
    d = _cached('cg:' + coin, lambda: _get('https://api.coingecko.com/api/v3/coins/%s?localization=false&tickers=false&market_data=false&community_data=false&developer_data=false&sparkline=false' % coin))
    if not d or d.get('sentiment_votes_up_percentage') is None:
        return None
    up = float(d['sentiment_votes_up_percentage'])
    return {'long': up, 'short': 100.0 - up, 'total': 0, 'source': 'CoinGecko community votes (bullish / bearish)'}


def _analysts(ticker):
    key = os.environ.get('FINNHUB_KEY')
    if not key:
        return None
    d = _cached('fh:' + ticker, lambda: _get('https://finnhub.io/api/v1/stock/recommendation?' + urllib.parse.urlencode({'symbol': ticker, 'token': key})))
    if not d:
        return None
    r = d[0]
    buy, sell = (r.get('strongBuy') or 0) + (r.get('buy') or 0), (r.get('sell') or 0) + (r.get('strongSell') or 0)
    if buy + sell == 0:
        return None
    return {'long': 100.0 * buy / (buy + sell), 'short': 100.0 * sell / (buy + sell), 'total': buy + sell + (r.get('hold') or 0), 'source': 'analyst ratings from Finnhub (buy vs sell)'}


def _pct(a, b):
    n = a + b
    if not n:
        return 0, 0
    lo = int(round(100.0 * a / n))
    return lo, 100 - lo


def sentiment_for(epic):
    """the reply the tab expects: {clientsPositions: {longPercent, shortPercent, total}, tradingActivity: [{timePeriod, hasTrades, longPercent, shortPercent, total}]}"""
    c = pricesvc.classify(epic or '')
    ext = None
    if c and c[0] == 'crypto':
        ext = _crypto_votes(c[1])
    elif c and c[0] == 'finnhub':
        ext = _analysts(c[1])
    mine = tradesvc.sentiment(epic)
    if ext:
        lo, sh = int(round(ext['long'])), 100 - int(round(ext['long']))
        pos = {'longPercent': lo, 'shortPercent': sh, 'total': int(ext['total']) or 1}      # the tab shows nothing when total is 0; community votes have no count, so the lowest bucket (1)
    else:
        lo, sh = _pct(*mine['positions'])
        pos = {'longPercent': lo, 'shortPercent': sh, 'total': sum(mine['positions'])}
    act = []
    for k in ('L1H', 'L24H', 'L7D', 'L1M'):
        b, s = mine['activity'][k]
        lo, sh = _pct(b, s)
        act.append({'timePeriod': k, 'hasTrades': (b + s) > 0, 'longPercent': lo, 'shortPercent': sh, 'total': b + s})
    return {'clientsPositions': pos, 'tradingActivity': act}


def note_for(epic):
    """one line saying where the figures come from (shown under the tab)"""
    c = pricesvc.classify(epic or '')
    if c and c[0] == 'crypto':
        return 'Positions: CoinGecko community votes (bullish / bearish), not IG clients. Trading activity: deals on this training platform\'s Demo accounts.'
    if c and c[0] == 'finnhub':
        return 'Positions: analyst ratings (buy vs sell) from Finnhub, not IG clients. Trading activity: deals on this training platform\'s Demo accounts.'
    return 'Figures: positions and deals on this training platform\'s Demo accounts (not IG clients). Empty until someone trades this market.'
