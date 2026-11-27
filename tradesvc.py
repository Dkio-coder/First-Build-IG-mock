"""Demo-account trading engine for the internal training copy.

Deals placed on the Demo account are *virtual*: they are filled at the current third-party price (pricesvc.py) and kept in a per-visitor book
in memory.  Nothing is sent to IG or to any broker.  Every visitor (cookie `mirror_sid`) has an independent $20,000 account, so colleagues
trying the demo at the same time never see each other's positions.  Restarting the server resets every book.

What is simulated: market deals, stop / limit levels, close (full or partial), edit, margin, profit and loss, account balance.
What is NOT: spreads beyond the quoted bid/offer, slippage, overnight funding, commissions, guaranteed stops, trailing stops.
"""
import re
import threading
import time
import uuid
from datetime import datetime, timezone

import pricesvc

START_BALANCE = 20000.0
FILL_WAIT = 8.0                       # seconds to wait for a price when the cache is cold (the first request after a restart can be slow)
CCY = 'USD'                           # the Demo account currency
_lock = threading.RLock()
BOOKS = {}                            # visitor id -> book

# rough margin factors (share of the notional value that is held as margin), by kind of market
MARGIN = {'fx': 1 / 30.0, 'crypto': 0.5, 'shares': 0.2, 'commodity': 0.05, 'other': 0.1}


def book(sid):
    with _lock:
        b = BOOKS.get(sid)
        if b is None:
            b = BOOKS[sid] = {'cash': START_BALANCE, 'positions': [], 'orders': [], 'reports': {}, 'seq': 0, 'events': [], 'evseq': 0, 'trades': []}
        return b


# ----------------------------------------------------------------------------------------------- prices
def _quote(epic, wait=True):
    """(bid, offer) as floats, or None.  Waits briefly for the first price of a market."""
    end = time.time() + (FILL_WAIT if wait else 0)
    while True:
        q = pricesvc.quotes([epic]).get(epic)
        if q:
            try:
                return float(q['bid']), float(q['offer'])
            except (TypeError, ValueError, KeyError):
                pass
        if time.time() >= end:
            return None
        time.sleep(0.4)


def _kind(epic):
    c = pricesvc.classify(epic)
    if c is None:
        return 'other'
    if c[0] in ('crypto', 'coingecko') or 'BITCOIN' in epic or 'CRYPTO' in epic:
        return 'crypto'
    if re.match(r'^CS\.D\.[A-Z]{6}\.', epic):
        return 'fx'
    if re.match(r'^U[A-D]\.D\.|^S[AG]\.D\.', epic):
        return 'shares'
    if 'GOLD' in epic:
        return 'commodity'
    return 'other'


def _usd_per(ccy):
    """USD value of one unit of `ccy` (FX majors from the same price feed; 1.0 when unknown)."""
    if ccy == 'USD':
        return 1.0
    for epic, inv in (('CS.D.%sUSD.MINI.IP' % ccy, False), ('CS.D.USD%s.MINI.IP' % ccy, True)):
        q = _quote(epic, wait=False)
        if q:
            mid = (q[0] + q[1]) / 2.0
            if mid:
                return (1.0 / mid) if inv else mid
    return 1.0


def _spec(epic, details):
    """contract size and quote currency of a market"""
    inst = (details or {}).get('instrumentData') or {}
    try:
        size = float(inst.get('contractSize') or 1)
    except (TypeError, ValueError):
        size = 1.0
    kind = _kind(epic)
    if kind == 'fx' and '.MINI.' in epic:
        size = 10000.0                    # an FX mini is 10,000 units of the base currency (1 contract = 1 unit of the quote currency per point)
    elif kind == 'shares':
        size = 1.0                        # a share CFD: 1 contract = 1 share
    m = re.match(r'^CS\.D\.([A-Z]{3})([A-Z]{3})\.', epic)
    return size or 1.0, (m.group(2) if m else 'USD'), (inst.get('marketName') or inst.get('instrumentName') or epic)


def _pnl_usd(p, close_price):
    d = 1 if p['direction'] == 'BUY' else -1
    return (close_price - p['level']) * d * p['size'] * p['contractSize'] * _usd_per(p['quoteCcy'])


def _margin_usd(p, price=None):
    price = price or p['level']
    return abs(price * p['size'] * p['contractSize'] * _usd_per(p['quoteCcy']) * MARGIN[p['kind']])


def _close_price(p):
    q = _quote(p['epic'], wait=False)
    if not q:
        return p['level']
    return q[0] if p['direction'] == 'BUY' else q[1]          # a BUY closes at the bid, a SELL at the offer


# ----------------------------------------------------------------------------------------------- client sentiment (all visitors' Demo accounts together)
def _log_trade(b, p):
    b['trades'].append({'t': time.time(), 'epic': p['epic'], 'dir': p['direction']})
    del b['trades'][:-2000]


def sentiment(epic):
    """long / short counts over every Demo account on this server: open positions now, and deals opened in the last hour / day / week / month"""
    now = time.time()
    longs = shorts = 0
    windows = {'L1H': 3600, 'L24H': 86400, 'L7D': 7 * 86400, 'L1M': 30 * 86400}
    act = {k: [0, 0] for k in windows}
    with _lock:
        for b in BOOKS.values():
            for p in b['positions']:
                if p['epic'] == epic:
                    longs += p['direction'] == 'BUY'
                    shorts += p['direction'] == 'SELL'
            for t in b['trades']:
                if t['epic'] != epic:
                    continue
                for k, secs in windows.items():
                    if now - t['t'] <= secs:
                        act[k][0 if t['dir'] == 'BUY' else 1] += 1
    return {'positions': (longs, shorts), 'activity': act}


# ----------------------------------------------------------------------------------------------- stream events
def _opu(p):
    """body of the platform's open-position stream message (what the platform builds a Position from)"""
    return {'epic': {'lotSize': 1, 'scalingFactor': p['contractSize'], 'displayName': p['name']},
            'openPosition': {'epic': p['epic'], 'dealId': p['dealId'], 'dealSize': p['size'], 'direction': p['direction'], 'openLevel': p['level'],
                             'epicOpenLevel': p['level'], 'createdUTCDate': _iso(p['created']), 'formattedLimitLevel': p['limitLevel'],
                             'formattedStopLevel': p['stopLevel'], 'limitLevel': p['limitLevel'], 'stopLevel': p['stopLevel'],
                             'currencyCodeISO': CCY, 'currencySymbol': '$', 'channel': 'WTP', 'period': '-', 'displayPeriod': '-',
                             'priceType': 'ABSOLUTE', 'stopType': 'NON_GUARANTEED', 'isDMA': False, 'displayName': p['name']}}


def _wou(o):
    """body of the platform's working-order stream message"""
    return {'epic': {'displayName': o['name']},
            'workingOrder': {'epic': o['epic'], 'dealId': o['dealId'], 'size': o['size'], 'direction': o['direction'], 'level': o['level'],
                             'requestType': {'LIMIT': '2', 'STOP': '3'}.get(o['type'], '2'),        # the platform's label key is order-type-<code>: 2 = Limit, 3 = Stop 'createdUTCDate': _iso(o['created']), 'contingentLimit': o.get('limitDistance'),
                             'contingentStop': o.get('stopDistance'), 'stopType': 'NON_GUARANTEED', 'workingIndicator': 'WORKING', 'currencyCodeISO': CCY,
                             'currency': '$', 'goodTill': 'GTC', 'relationships': [], 'isDMA': False, 'displayName': o['name']}}


def _event(b, kind, p, ch='OP'):
    b['evseq'] += 1
    if ch == 'WO':
        body = _wou(p) if kind == 'Add' else {'workingOrder': {'dealId': p['dealId'], 'epic': p['epic']}}
    else:
        body = _opu(p) if kind == 'Add' else {'openPosition': {'dealId': p['dealId'], 'epic': p['epic']}}
    b['events'].append({'seq': b['evseq'], 'ch': ch, 'kind': kind, 'body': body})
    del b['events'][:-200]


def events(sid, since):
    """stream messages after `since` (since < 0: nothing, just the current position of the counter)"""
    with _lock:
        b = book(sid)
        if since < 0:
            return {'events': [], 'last': b['evseq']}
        return {'events': [e for e in b['events'] if e['seq'] > since], 'last': b['evseq']}


# ----------------------------------------------------------------------------------------------- reports
def _report(b, ref, status, direction=None, size=None, level=None, order_type='MARKET', rejection=None, deal_id=None):
    content = {'dealReference': ref, 'reportType': 'EXECUTION' if not rejection else 'REJECTION', 'status': status, 'quantity': size,
               'reportData': {'status': {'value': status}, 'direction': {'value': direction}, 'quantity': {'value': size},
                              'orderLevel': {'value': level}, 'orderType': {'value': order_type}, 'dealId': deal_id}}
    if rejection:
        content['reportData']['rejectionMessage'] = {'rejectionReason': 'REJECTED', 'body': {'string': rejection}}
    b['reports'][ref] = {'content': content}


def reject(sid, ref, message):
    with _lock:
        _report(book(sid), ref, 'REJECTED', rejection=message)


def report(sid, ref):
    with _lock:
        return book(sid)['reports'].get(ref) or {'content': {'dealReference': ref, 'reportType': 'PENDING', 'status': 'PENDING', 'reportData': {}}}


# ----------------------------------------------------------------------------------------------- deals
def _level(value):
    try:
        return float(value) if value not in (None, '', 0, '0') else None
    except (TypeError, ValueError):
        return None


def open_position(sid, req, details):
    """req = the ticket's POST body.  Returns the deal reference; the confirmation is read back through report()."""
    ref = req.get('dealReference') or ('V%s' % uuid.uuid4().hex[:15].upper())
    epic = req.get('epic') or ''
    direction = 'SELL' if str(req.get('direction')).upper() == 'SELL' else 'BUY'
    try:
        size = float(req.get('size'))
    except (TypeError, ValueError):
        size = 0.0
    if size <= 0:
        reject(sid, ref, 'The deal size must be greater than zero.')
        return ref
    if str(req.get('orderType', 'MARKET')).upper() not in ('MARKET', ''):
        return place_order(sid, req, details)
    q = _quote(epic)
    if not q:
        reject(sid, ref, 'No price is available for this market on the Demo account right now.')
        return ref
    level = q[1] if direction == 'BUY' else q[0]                  # a BUY opens at the offer, a SELL at the bid
    contract, quote_ccy, name = _spec(epic, details)
    stop, limit = _level(req.get('stopLevel')), _level(req.get('limitLevel'))
    point = 10 ** -(4 if quote_ccy not in ('JPY',) and _kind(epic) == 'fx' else 2)
    sd, ld = _level(req.get('stopDistance')), _level(req.get('limitDistance'))
    sign = 1 if direction == 'BUY' else -1
    if stop is None and sd:
        stop = level - sign * sd * point
    if limit is None and ld:
        limit = level + sign * ld * point
    with _lock:
        b = book(sid)
        p = {'dealId': 'DIMIRR%05d' % (b['seq'] + 1), 'epic': epic, 'name': name, 'direction': direction, 'size': size, 'level': level,
             'stopLevel': stop, 'limitLevel': limit, 'created': int(time.time() * 1000), 'contractSize': contract, 'quoteCcy': quote_ccy,
             'kind': _kind(epic)}
        need = _margin_usd(p)
        used = sum(_margin_usd(x) for x in b['positions'])
        equity = b['cash'] + sum(_pnl_usd(x, _close_price(x)) for x in b['positions'])
        if equity - used < need:
            _report(b, ref, 'REJECTED', rejection='Insufficient funds: this deal needs $%.2f of margin and only $%.2f is available.' % (need, max(equity - used, 0)))
            return ref
        b['seq'] += 1
        b['positions'].append(p)
        _log_trade(b, p)
        _event(b, 'Add', p)
        _report(b, ref, 'OPEN', direction, size, level, deal_id=p['dealId'])
    return ref


def close_position(sid, req):
    ref = req.get('dealReference') or ('V%s' % uuid.uuid4().hex[:15].upper())
    deal_id = req.get('dealId') or ((req.get('position') or {}).get('dealId'))
    with _lock:
        b = book(sid)
        p = next((x for x in b['positions'] if x['dealId'] == deal_id), None)
        if not p:
            _report(b, ref, 'REJECTED', rejection='This position is no longer open.')
            return ref
        try:
            size = float(req.get('size')) if req.get('size') else p['size']
        except (TypeError, ValueError):
            size = p['size']
        size = min(size, p['size'])
        price = _close_price(p)
        part = dict(p, size=size)
        b['cash'] += _pnl_usd(part, price)
        if size >= p['size'] - 1e-9:
            b['positions'].remove(p)
            _event(b, 'Delete', p)
        else:
            p['size'] = round(p['size'] - size, 8)
            _event(b, 'Delete', p); _event(b, 'Add', p)               # partial close: the platform replaces the position
        _report(b, ref, 'CLOSED', 'SELL' if p['direction'] == 'BUY' else 'BUY', size, price, deal_id=deal_id)
    return ref


def edit_position(sid, deal_id, req):
    ref = req.get('dealReference') or ('V%s' % uuid.uuid4().hex[:15].upper())
    with _lock:
        b = book(sid)
        p = next((x for x in b['positions'] if x['dealId'] == deal_id), None)
        if not p:
            _report(b, ref, 'REJECTED', rejection='This position is no longer open.')
            return ref
        for k in ('stopLevel', 'limitLevel'):
            if k in req:
                p[k] = _level(req.get(k))
        _event(b, 'Delete', p); _event(b, 'Add', p)                   # the platform replaces the position with the edited one
        _report(b, ref, 'OPEN', p['direction'], p['size'], p['level'], deal_id=deal_id)
    return ref


def place_order(sid, req, details):
    """working orders are accepted and listed; they are filled when the price reaches the level (see sweep)"""
    ref = req.get('dealReference') or ('V%s' % uuid.uuid4().hex[:15].upper())
    epic = req.get('epic') or ''
    contract, quote_ccy, name = _spec(epic, details)
    with _lock:
        b = book(sid)
        b['seq'] += 1
        o = {'dealId': 'DOMIRR%05d' % b['seq'], 'epic': epic, 'name': name, 'direction': 'SELL' if str(req.get('direction')).upper() == 'SELL' else 'BUY',
             'size': _level(req.get('size')) or 0, 'level': _level(req.get('level')), 'stopLevel': _level(req.get('stopLevel')),
             'limitLevel': _level(req.get('limitLevel')), 'type': str(req.get('type') or req.get('orderType') or 'LIMIT').upper(), 'created': int(time.time() * 1000),
             'contractSize': contract, 'quoteCcy': quote_ccy, 'kind': _kind(epic), 'ref': ref}
        if not o['size'] or o['level'] is None:
            _report(b, ref, 'REJECTED', rejection='An order needs a size and a level.')
            return ref
        o['stopDistance'], o['limitDistance'] = _level(req.get('stopDistance')), _level(req.get('limitDistance'))
        b['orders'].append(o)
        _event(b, 'Add', o, 'WO')
        _report(b, ref, 'ACKNOWLEDGED', o['direction'], o['size'], o['level'], order_type=o['type'], deal_id=o['dealId'])
    return ref


def cancel_order(sid, deal_id):
    with _lock:
        b = book(sid)
        gone = [o for o in b['orders'] if o['dealId'] == deal_id]
        b['orders'] = [o for o in b['orders'] if o['dealId'] != deal_id]
        for o in gone:
            _event(b, 'Delete', o, 'WO')


def sweep(sid):
    """close positions whose stop / limit was reached, and fill working orders whose level was reached (checked whenever the book is read)"""
    with _lock:
        b = book(sid)
        for p in list(b['positions']):
            q = _quote(p['epic'], wait=False)
            if not q:
                continue
            px = q[0] if p['direction'] == 'BUY' else q[1]
            hit_stop = p['stopLevel'] is not None and ((p['direction'] == 'BUY' and px <= p['stopLevel']) or (p['direction'] == 'SELL' and px >= p['stopLevel']))
            hit_lim = p['limitLevel'] is not None and ((p['direction'] == 'BUY' and px >= p['limitLevel']) or (p['direction'] == 'SELL' and px <= p['limitLevel']))
            if hit_stop or hit_lim:
                b['cash'] += _pnl_usd(p, p['stopLevel'] if hit_stop else p['limitLevel'])
                b['positions'].remove(p)
                _event(b, 'Delete', p)
        for o in list(b['orders']):
            q = _quote(o['epic'], wait=False)
            if not q:
                continue
            px = q[1] if o['direction'] == 'BUY' else q[0]
            reached = (px <= o['level']) if (o['direction'] == 'BUY') == (o['type'] != 'STOP') else (px >= o['level'])
            if reached:
                b['orders'].remove(o)
                _event(b, 'Delete', o, 'WO')
                b['seq'] += 1
                np_ = dict(o, dealId='DIMIRR%05d' % b['seq'], level=o['level'])
                b['positions'].append(np_)
                _log_trade(b, np_)
                _event(b, 'Add', np_)


# ----------------------------------------------------------------------------------------------- views
def account(sid):
    """figures for the platform's / MyIG's account stream"""
    sweep(sid)
    with _lock:
        b = book(sid)
        pnl = sum(_pnl_usd(p, _close_price(p)) for p in b['positions'])
        margin = sum(_margin_usd(p) for p in b['positions'])
        equity = b['cash'] + pnl
        return {'funds': round(b['cash'], 2), 'equity': round(equity, 2), 'pnl': round(pnl, 2), 'margin': round(margin, 2),
                'available': round(equity - margin, 2), 'positions': len(b['positions']), 'orders': len(b['orders'])}


def margin_preview(req, details):
    """what the ticket shows as 'Margin' before a deal is placed"""
    epic = req.get('epic') or ''
    contract, quote_ccy, _ = _spec(epic, details)
    try:
        size = float(req.get('size') or 0)
    except (TypeError, ValueError):
        size = 0.0
    q = _quote(epic, wait=False)
    price = float(req.get('level') or (q[1] if q else 0) or 0)
    p = {'size': size, 'level': price, 'contractSize': contract, 'quoteCcy': quote_ccy, 'kind': _kind(epic), 'direction': 'BUY'}
    amount = round(_margin_usd(p), 2)
    return {'depositDeltaAccountCcy': {'amount': amount, 'currencyCode': CCY}, 'depositDeltaTradeCcy': {'amount': amount, 'currencyCode': CCY}}


def _iso(ms):
    return datetime.fromtimestamp(ms / 1000.0, tz=timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000Z')


def positions_view(sid, details_for):
    sweep(sid)
    out = []
    with _lock:
        for p in book(sid)['positions']:
            d = details_for(p['epic']) or {}
            od = {'epic': p['epic'], 'exchangeRateFid': None, 'bookCost': None, 'indicativeCollateralValue': None, 'contractSize': p['contractSize'],
                  'currencyCodeISO': CCY, 'currencySymbol': '$', 'createdDate': _iso(p['created']), 'channel': 'WTP', 'dealId': p['dealId'],
                  'dealSize': p['size'], 'direction': p['direction'], 'displayPeriod': '-', 'period': '-', 'epicOpenLevel': p['level'],
                  'isDMA': False, 'limitLevel': p['limitLevel'], 'openLevel': p['level'], 'priceType': 'ABSOLUTE', 'stopLevel': p['stopLevel'],
                  'stopType': 'NON_GUARANTEED', 'knockoutLevel': None, 'displayName': p['name']}
            out.append({'openPosition': {'openPositionData': od}, 'marketDetails': d})
    return out


def orders_view(sid, details_for):
    sweep(sid)
    out = []
    with _lock:
        for o in book(sid)['orders']:
            d = details_for(o['epic']) or {}
            wd = _wou(o)['workingOrder']
            wd['createdDate'] = wd.pop('createdUTCDate')
            out.append({'workingOrderData': wd, 'marketData': d})
    return out
