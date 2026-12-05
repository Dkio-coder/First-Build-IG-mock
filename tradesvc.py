"""Demo-account trading engine for the internal training copy.

Deals placed on a Demo or Live account are *virtual* (a Live account trades only once it has funds): they are filled at the current third-party price (pricesvc.py) and kept in a per-visitor book
in memory.  Nothing is sent to IG or to any broker.  Every visitor (cookie `mirror_sid`) has an independent $20,000 account, so colleagues
trying the demo at the same time never see each other's positions.  Restarting the server resets every book.

What is simulated: market deals, stop / limit levels, close (full or partial), edit, margin, profit and loss, account balance.
Stops: a Normal stop closes at the market price when the level is reached (so a gap or a fast move can fill it worse than its level), a Guaranteed stop closes
exactly at its level and costs a premium only if it is triggered, a Trailing stop follows the price in the deal's favour by a step and never moves back.
Orders: Good till cancelled stays until filled or cancelled, Good till date and Good for day cancel themselves when they run out.
What is NOT: spreads beyond the quoted bid/offer, overnight funding, commissions.
"""
import os
import re
import sys
import threading
import time
import uuid
from datetime import datetime, timezone

import pricesvc
import store
import tradinghours

BLOCK_ORDERS_WHEN_CLOSED = True      # a working order is a new deal too: not accepted while the market is closed (set False to let orders wait for the open)


def _closed(epic, tz=None):
    """'Market closed ...' when the market is outside its trading days/hours (time zones and holidays included), else None"""
    st = tradinghours.status(epic)
    return None if st['open'] else tradinghours.closed_message(st, tz)

START_BALANCE = 20000.0                                               # what a Demo account starts with
LIVE_START_BALANCE = float(os.environ.get('LIVE_START_BALANCE') or 0)   # what a Live account starts with: 0 until it is funded (set LIVE_START_BALANCE to try one)
FILL_WAIT = 8.0                       # seconds to wait for a price when the cache is cold (the first request after a restart can be slow)
CCY = 'USD'                           # the Demo account currency
_lock = threading.RLock()
BOOKS = {}                            # visitor id -> book

# rough margin factors (share of the notional value that is held as margin), by kind of market
MARGIN = {'fx': 1 / 30.0, 'crypto': 0.5, 'shares': 0.2, 'commodity': 0.05, 'other': 0.1}


def _sweeper():
    """stops, trailing stops, limits, order fills and order expiry are checked every few seconds, whether or not a browser is open"""
    while True:
        time.sleep(3)
        try:
            for sid in list(BOOKS):
                sweep(sid)
        except Exception:
            pass


threading.Thread(target=_sweeper, daemon=True).start()


def key(sid, mode='demo'):
    """the engine's key for a visitor's account of one type: the visitor id for Demo, '<id>|live' for Live"""
    return store.book_key(sid, mode)


def _split(k):
    return (k[:-5], 'live') if k.endswith('|live') else (k, 'demo')


def _fresh(k=None):
    sid, mode = _split(k) if k else (None, 'demo')
    start = LIVE_START_BALANCE if mode == 'live' else START_BALANCE
    return {'cash': start, 'positions': [], 'orders': [], 'reports': {}, 'seq': 0, 'events': [], 'evseq': 0, 'trades': [], 'journal': [], 'sid': sid, 'mode': mode, 'start': start}


_load_guard = threading.Lock()
_load_locks = {}


def _ensure(sid):
    """make sure the account (the key from key()) is in memory.  With a database it is loaded once, the first time the visitor appears after a start;
    this runs outside the engine lock (a load can take a second) and only blocks other requests of the same visitor."""
    if sid in BOOKS:
        return
    with _load_guard:
        lk = _load_locks.setdefault(sid, threading.Lock())
    with lk:
        if sid in BOOKS:
            return
        b = None
        real, mode = _split(sid)
        if store.enabled() and not store.valid_sid(real):                # the shared fallback id and odd ids are not stored
            b = _fresh(sid)
            b['nopersist'] = True
        elif store.enabled():
            try:
                store.wait_ready(20)
                b = store.load(real, mode)
            except Exception as e:                                       # the stored account cannot be read: work in memory and never write over it
                sys.stderr.write('[store] could not load %s (%s): this account stays memory-only until restart\n' % (sid[:8], type(e).__name__))
                b = _fresh(sid)
                b['nopersist'] = True
        b = b or _fresh(sid)
        b['sid'], b['mode'] = real, mode
        b.setdefault('start', LIVE_START_BALANCE if mode == 'live' else START_BALANCE)
        with _lock:
            BOOKS.setdefault(sid, b)


def book(sid):
    if sid not in BOOKS:
        _ensure(sid)
    with _lock:
        return BOOKS.setdefault(sid, _fresh(sid))


def _jr(b, kind, **kw):
    """a note for the database: something that happened (a close, an order ending, a cash entry)"""
    kw['kind'] = kind
    kw.setdefault('at', int(time.time() * 1000))
    b.setdefault('journal', []).append(kw)


def _cash(b, amount, kind, deal_id=None):
    """change the funds and keep the ledger entry that explains it"""
    b['cash'] += amount
    _jr(b, 'ledger', ledger_kind=kind, amount=round(amount, 6), balance_after=round(b['cash'], 6), deal_id=deal_id)


def _flush(sid, b):
    store.enqueue(b.get('sid') or sid, b)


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
    """long / short counts over every Demo account: open positions now, and deals opened in the last hour / day / week / month"""
    stored = store.sentiment(epic)                                    # with a database: every visitor, not only those loaded on this server
    if stored is not None:
        return stored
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
def _pts(p, key):
    return round(p[key] / p['point'], 4) if p.get(key) and p.get('point') else None


def _contract_size_usd(p):
    """The contract size to report to the platform.  Its own row arithmetic is (latest - open) * dealSize *
    contractSize with no currency step in it -- it expects the account's currency to be handled through an exchange
    rate this mirror has no honest value to put in -- so for a market quoted in anything but dollars its rows came
    out in the quote currency while the account figures beside them were in dollars.  Folding the rate into the
    contract size makes the platform's own sum come to the same dollars the account reports."""
    return p['contractSize'] * _usd_per(p['quoteCcy'])


def _dir_sign(direction):
    """'BUY'/'SELL' as the platform's Position model wants it.  It decides a position is short with a strict
    isShort(){return "-"===this.direction} and passes the field through from here untouched, so the word 'SELL'
    read as not-short: every short position was valued as if it were long, which flips the sign of its profit and
    loss.  Working orders are not affected -- that model normalises '+' / 'BUY' / '-' / 'SELL' alike."""
    return '-' if direction == 'SELL' else '+'


def _opu(p):
    """body of the platform's open-position stream message (what the platform builds a Position from)"""
    return {'epic': {'lotSize': 1, 'scalingFactor': _contract_size_usd(p), 'displayName': p['name']},
            'openPosition': {'epic': p['epic'], 'dealId': p['dealId'], 'dealSize': p['size'], 'direction': _dir_sign(p['direction']), 'openLevel': p['level'],
                             'epicOpenLevel': p['level'], 'createdUTCDate': _iso(p['created']), 'formattedLimitLevel': p['limitLevel'],
                             'formattedStopLevel': p['stopLevel'], 'limitLevel': p['limitLevel'], 'stopLevel': p['stopLevel'],
                             'trailingStopDistance': _pts(p, 'trailDist'), 'trailingStep': _pts(p, 'trailStep'),
                             'currencyCodeISO': CCY, 'currencySymbol': '$', 'channel': 'WTP', 'period': '-', 'displayPeriod': '-',
                             'priceType': 'ABSOLUTE', 'stopType': p.get('stopType') or 'NON_GUARANTEED', 'isDMA': False, 'displayName': p['name']}}


def _wou(o):
    """body of the platform's working-order stream message"""
    return {'epic': {'displayName': o['name']},
            'workingOrder': {'epic': o['epic'], 'dealId': o['dealId'], 'size': o['size'], 'direction': o['direction'], 'level': o['level'],
                             # the platform's label key is order-type-<code>: 2 = Limit, 3 = Stop
                             'requestType': {'LIMIT': '2', 'STOP': '3'}.get(o['type'], '2'), 'createdUTCDate': _iso(o['created']), 'contingentLimit': o.get('limitDistance'),
                             'contingentStop': o.get('stopDistance'), 'stopType': o.get('stopType') or 'NON_GUARANTEED', 'workingIndicator': 'WORKING', 'currencyCodeISO': CCY,
                             'trailingStopDistance': _pts(o, 'trailDist'), 'trailingStopIncrement': _pts(o, 'trailStep'),
                             'currency': '$', 'goodTill': _good_till(o), 'goodTillUTCMillis': o.get('expires'), 'relationships': [], 'isDMA': False, 'displayName': o['name']}}


def _event(b, kind, p, ch='OP'):
    b['evseq'] += 1
    if ch == 'WO':
        body = _wou(p) if kind == 'Add' else {'workingOrder': {'dealId': p['dealId'], 'epic': p['epic']}}
    else:
        body = _opu(p) if kind == 'Add' else {'openPosition': {'dealId': p['dealId'], 'epic': p['epic']}}
    b['events'].append({'seq': b['evseq'], 'ch': ch, 'kind': kind, 'body': body})
    del b['events'][:-200]
    _jr(b, 'event', seq=b['evseq'], ch=ch, ev_kind=kind, body=body)


def events(sid, since):
    """stream messages after `since` (since < 0: nothing, just the current position of the counter)"""
    _ensure(sid)
    with _lock:
        b = book(sid)
        if since < 0:
            return {'events': [], 'last': b['evseq']}
        return {'events': [e for e in b['events'] if e['seq'] > since], 'last': b['evseq']}


# ----------------------------------------------------------------------------------------------- reports
def _report(b, ref, status, direction=None, size=None, level=None, order_type='MARKET', rejection=None, deal_id=None, persist=True):
    content = {'dealReference': ref, 'reportType': 'EXECUTION' if not rejection else 'REJECTION', 'status': status, 'quantity': size,
               'reportData': {'status': {'value': status}, 'direction': {'value': direction}, 'quantity': {'value': size},
                              'orderLevel': {'value': level}, 'orderType': {'value': order_type}, 'dealId': deal_id}}
    if rejection:
        content['reportData']['rejectionMessage'] = {'rejectionReason': 'REJECTED', 'body': {'string': rejection}}
    b['reports'][ref] = {'content': content}
    while len(b['reports']) > 300:                                       # the ticket reads a confirmation within seconds: old ones are not kept in memory
        del b['reports'][next(iter(b['reports']))]
    if persist:
        _jr(b, 'report', ref=ref, report=b['reports'][ref])
        if b.get('sid'):
            store.enqueue(b['sid'], b)


def reject(sid, ref, message, persist=True):
    """persist=False: the refusal is only for the ticket (the Live account's 'not available' answer is not Demo data)"""
    _ensure(sid)
    with _lock:
        _report(book(sid), ref, 'REJECTED', rejection=message, persist=persist)


def report(sid, ref):
    """the confirmation of a deal: from memory, else from the database (after a restart, or a deal taken by another server copy)"""
    _ensure(sid)
    with _lock:
        r = book(sid)['reports'].get(ref)
    if r is None:
        stored = store.load_report(*(_split(sid)[0], ref, _split(sid)[1]))
        if stored:
            r = {'content': stored.get('content', stored)} if isinstance(stored, dict) else None
            if r:
                with _lock:
                    book(sid)['reports'][ref] = r
    return r or {'content': {'dealReference': ref, 'reportType': 'PENDING', 'status': 'PENDING', 'reportData': {}}}


# ----------------------------------------------------------------------------------------------- deals
def _level(value):
    try:
        return float(value) if value not in (None, '', 0, '0') else None
    except (TypeError, ValueError):
        return None


GSL_PREMIUM = 0.001                   # premium of a Guaranteed stop, as a share of the position's value at the stop level; charged only when the stop is triggered


def _point(epic, quote_ccy, details):
    """price units in one 'point' (what the ticket's 'pts away' fields are counted in): 1/scalingFactor as the ticket reads it, else 0.0001 for FX (0.01 for JPY), else 1"""
    snap = (details or {}).get('marketSnapshotData') or {}
    try:
        sf = float(snap.get('scalingFactor') or 1)
    except (TypeError, ValueError):
        sf = 1.0
    if sf > 1:
        return 1.0 / sf
    if _kind(epic) == 'fx':
        return 0.01 if quote_ccy == 'JPY' else 0.0001
    return 1.0


def _rule(details, key):
    try:
        return float(((details or {}).get('dealingRulesData') or {}).get(key, {}).get('value'))
    except (TypeError, ValueError, AttributeError):
        return None


def _stop_terms(req, level, sign, point, details, close=None):
    """the stop of a deal / order / edit: -> (stop level, stop type, trailing distance, trailing step, error message).
    Normal: a level.  Guaranteed: a level at least the market's minimum guaranteed distance away.  Trailing: a distance and a step."""
    guaranteed, trailing = bool(req.get('guaranteedStop')), bool(req.get('trailingStop'))
    if guaranteed and trailing:
        return None, None, None, None, 'A stop cannot be both guaranteed and trailing.'
    stop, sd = _level(req.get('stopLevel')), _level(req.get('stopDistance'))
    if stop is None and sd:
        stop = level - sign * sd * point
    if stop is None:
        if guaranteed:
            return None, None, None, None, 'A guaranteed stop needs a stop level or distance.'
        if trailing:
            return None, None, None, None, 'A trailing stop needs a stop distance.'
        return None, 'NON_GUARANTEED', None, None, None
    if guaranteed:
        if ((details or {}).get('dealingRulesData') or {}).get('guaranteedStopsAllowed') is False:
            return None, None, None, None, 'Guaranteed stops are not available on this market.'
        mn = _rule(details, 'minControlledRiskStopDistance')
        if mn and abs(level - stop) / point < mn - 1e-9:
            return None, None, None, None, 'A guaranteed stop must be at least %g points from the current market price.' % mn
        return stop, 'GUARANTEED', None, None, None
    if trailing:
        step = _level(req.get('trailingStopIncrement'))
        if not step or step <= 0:
            return None, None, None, None, 'Enter a trailing step.'
        mn = _rule(details, 'minStepDistance')
        if mn and step < mn - 1e-9:
            return None, None, None, None, 'Enter a trailing step of at least %g points.' % mn
        dist = _level(req.get('trailingStopDistance'))
        dist = dist * point if dist else abs((close if close is not None else level) - stop)
        return stop, 'TRAILING', dist, step * point, None
    return stop, 'NON_GUARANTEED', None, None, None


def _trail(b, p, px):
    """move a trailing stop after the price: it follows by whole steps once the price is a distance plus a step ahead of it, and never moves back"""
    if p.get('stopType') != 'TRAILING' or p.get('stopLevel') is None or not p.get('trailStep'):
        return False
    sign = 1 if p['direction'] == 'BUY' else -1
    gain = sign * (px - p['stopLevel']) - p['trailDist']
    n = int(gain / p['trailStep'] + 1e-9) if gain > 0 else 0
    if n < 1:
        return False
    p['stopLevel'] = round(p['stopLevel'] + sign * n * p['trailStep'], 6)
    _event(b, 'Delete', p); _event(b, 'Add', p)                       # the platform replaces the position with the updated one
    return True


def _premium_usd(p):
    return abs(p['stopLevel'] * p['size'] * p['contractSize'] * _usd_per(p['quoteCcy'])) * GSL_PREMIUM


def _parse_ts(v):
    """an order's 'good till date' -> epoch milliseconds (the ticket sends milliseconds; ISO and DD/MM/YY HH:mm are accepted too)"""
    if v in (None, '', 0):
        return None
    try:
        n = float(v)
        return int(n * 1000) if n < 1e11 else int(n)
    except (TypeError, ValueError):
        pass
    t = str(v).strip()
    for fmt in ('%d/%m/%y %H:%M', '%Y-%m-%dT%H:%M:%S.%fZ', '%Y-%m-%dT%H:%M:%SZ', '%Y-%m-%dT%H:%M:%S%z', '%Y-%m-%d %H:%M'):
        try:
            d = datetime.strptime(t, fmt)
            return int((d if d.tzinfo else d.replace(tzinfo=timezone.utc)).timestamp() * 1000)
        except ValueError:
            continue
    return None


def _expiry(req, epic):
    """-> (time in force, expiry in ms or None, error): Good till cancelled / Good till date / Good for day (until the market's next close, or midnight UTC)"""
    tif = str(req.get('timeInForce') or '').upper()
    ts = _parse_ts(req.get('goodTillDate'))
    now = int(time.time() * 1000)
    if tif == 'GOOD_TILL_DATE' or (ts and tif not in ('GOOD_TILL_CANCELLED', 'GOOD_FOR_DAY')):
        if not ts:
            return None, None, 'Choose an expiry date and time for a good-till-date order.'
        if ts <= now:
            return None, None, 'The expiry date must be in the future.'
        return 'GOOD_TILL_DATE', ts, None
    if tif == 'GOOD_FOR_DAY':
        nc = tradinghours.status(epic).get('next_close')
        end = int(nc.timestamp() * 1000) if nc else None
        midnight = (int(now // 86400000) + 1) * 86400000
        return 'GOOD_FOR_DAY', min(end, midnight) if end else midnight, None
    return 'GOOD_TILL_CANCELLED', None, None


def _good_till(o):
    """the order's 'goodTill' as the platform reads it: GTC, or DD/MM/YY HH:mm (UTC)"""
    if not o.get('expires'):
        return 'GTC'
    return datetime.fromtimestamp(o['expires'] / 1000.0, tz=timezone.utc).strftime('%d/%m/%y %H:%M')


def _net_off(b, epic, direction, size):
    """IG's default on the deal ticket: dealing the other way on a market already held closes that holding first, and
    only what is left over opens as a new position.  Ticking "Force open" is what turns this off and keeps both sides.
    Called with the book already locked.  -> the size still to open."""
    opposite = 'SELL' if direction == 'BUY' else 'BUY'
    for p in [x for x in b['positions'] if x['epic'] == epic and x['direction'] == opposite]:
        if size <= 1e-9:
            break
        take = min(size, p['size'])
        price = _close_price(p)
        pnl = _pnl_usd(dict(p, size=take), price)
        full = take >= p['size'] - 1e-9
        _jr(b, 'closure', pos=dict(p), size=take, close_level=price, reason='MANUAL', pnl=pnl, premium=0, full=full)
        _cash(b, pnl, 'POSITION_CLOSED', p['dealId'])
        if full:
            b['positions'].remove(p)
            _event(b, 'Delete', p)
        else:
            p['size'] = round(p['size'] - take, 8)
            _event(b, 'Delete', p); _event(b, 'Add', p)               # partial: the platform replaces the position
        size = round(size - take, 8)
    return size


def open_position(sid, req, details, tz=None):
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
        return place_order(sid, req, details, tz)
    closed = _closed(epic, tz)
    if closed:
        reject(sid, ref, closed)
        return ref
    q = _quote(epic)
    if not q:
        reject(sid, ref, 'No price is available for this market right now.')
        return ref
    level = q[1] if direction == 'BUY' else q[0]                  # a BUY opens at the offer, a SELL at the bid
    contract, quote_ccy, name = _spec(epic, details)
    point = _point(epic, quote_ccy, details)
    ld = _level(req.get('limitDistance'))
    sign = 1 if direction == 'BUY' else -1
    stop, stop_type, trail_dist, trail_step, err = _stop_terms(req, level, sign, point, details)
    if err:
        reject(sid, ref, err)
        return ref
    limit = _level(req.get('limitLevel'))
    if limit is None and ld:
        limit = level + sign * ld * point
    _ensure(sid)
    with _lock:
        b = book(sid)
        if not req.get('forceOpen'):                 # the ticket's "Force open" is off: net off against what is held first
            left = _net_off(b, epic, direction, size)
            if left <= 1e-9:                         # the deal did nothing but close: report it as the close it was
                _report(b, ref, 'CLOSED', direction, size, level)
                _flush(sid, b)
                return ref
            size = left
        p = {'dealId': 'DIAAAAB%08d' % (b['seq'] + 1), 'epic': epic, 'name': name, 'direction': direction, 'size': size, 'level': level,
             'stopLevel': stop, 'limitLevel': limit, 'created': int(time.time() * 1000), 'contractSize': contract, 'quoteCcy': quote_ccy,
             'kind': _kind(epic), 'point': point, 'stopType': stop_type, 'trailDist': trail_dist, 'trailStep': trail_step}
        need = _margin_usd(p)
        used = sum(_margin_usd(x) for x in b['positions'])
        equity = b['cash'] + sum(_pnl_usd(x, _close_price(x)) for x in b['positions'])
        if equity - used < need:
            if b.get('mode') == 'live' and equity <= 0:
                _report(b, ref, 'REJECTED', rejection='Your Live account has no funds. Add funds to start trading.')
            else:
                _report(b, ref, 'REJECTED', rejection='Insufficient funds: this deal needs $%.2f of margin and only $%.2f is available.' % (need, max(equity - used, 0)))
            return ref
        b['seq'] += 1
        b['positions'].append(p)
        _log_trade(b, p)
        _event(b, 'Add', p)
        _report(b, ref, 'OPEN', direction, size, level, deal_id=p['dealId'])
        _flush(sid, b)
    return ref


def close_position(sid, req, tz=None):
    ref = req.get('dealReference') or ('V%s' % uuid.uuid4().hex[:15].upper())
    deal_id = req.get('dealId') or ((req.get('position') or {}).get('dealId'))
    _ensure(sid)
    with _lock:
        b = book(sid)
        p = next((x for x in b['positions'] if x['dealId'] == deal_id), None)
        if not p:
            _report(b, ref, 'REJECTED', rejection='This position is no longer open.')
            return ref
        closed = _closed(p['epic'], tz)
        if closed:                                                       # a position cannot be closed while its market is closed
            _report(b, ref, 'REJECTED', rejection=closed)
            return ref
        try:
            size = float(req.get('size')) if req.get('size') else p['size']
        except (TypeError, ValueError):
            size = p['size']
        size = min(size, p['size'])
        price = _close_price(p)
        part = dict(p, size=size)
        pnl = _pnl_usd(part, price)
        full = size >= p['size'] - 1e-9
        _jr(b, 'closure', pos=dict(p), size=size, close_level=price, reason='MANUAL', pnl=pnl, premium=0, full=full)
        _cash(b, pnl, 'POSITION_CLOSED', deal_id)
        if full:
            b['positions'].remove(p)
            _event(b, 'Delete', p)
        else:
            p['size'] = round(p['size'] - size, 8)
            _event(b, 'Delete', p); _event(b, 'Add', p)               # partial close: the platform replaces the position
        _report(b, ref, 'CLOSED', 'SELL' if p['direction'] == 'BUY' else 'BUY', size, price, deal_id=deal_id)
        _flush(sid, b)
    return ref


def edit_position(sid, deal_id, req, details=None):
    ref = req.get('dealReference') or ('V%s' % uuid.uuid4().hex[:15].upper())
    _ensure(sid)
    with _lock:
        b = book(sid)
        p = next((x for x in b['positions'] if x['dealId'] == deal_id), None)
        if not p:
            _report(b, ref, 'REJECTED', rejection='This position is no longer open.')
            return ref
        if 'limitLevel' in req:
            p['limitLevel'] = _level(req.get('limitLevel'))
        if 'stopLevel' in req or 'guaranteedStop' in req or 'trailingStop' in req:
            new_stop = _level(req.get('stopLevel')) if 'stopLevel' in req else p['stopLevel']
            if p.get('stopType') == 'GUARANTEED' and (new_stop is None or req.get('trailingStop')):
                _report(b, ref, 'REJECTED', rejection='Guaranteed stops cannot be removed.')
                return ref
            guaranteed = bool(req.get('guaranteedStop')) or (p.get('stopType') == 'GUARANTEED' and 'guaranteedStop' not in req)
            trailing = bool(req.get('trailingStop')) or (p.get('stopType') == 'TRAILING' and 'trailingStop' not in req)
            unchanged = new_stop == p['stopLevel'] and (p.get('stopType') or 'NON_GUARANTEED') == ('GUARANTEED' if guaranteed else 'TRAILING' if trailing else 'NON_GUARANTEED')
            if unchanged:
                pass                                                         # only the limit (or nothing) was edited: the stop keeps its level, type, distance and step
            elif new_stop is None:
                p['stopLevel'], p['stopType'], p['trailDist'], p['trailStep'] = None, 'NON_GUARANTEED', None, None
            else:
                sign = 1 if p['direction'] == 'BUY' else -1
                # a trailing stop keeps its distance and step unless the edit sends new ones; the distance is measured from the current price
                r2 = dict(req, stopLevel=new_stop, guaranteedStop=guaranteed, trailingStop=trailing, stopDistance=None)
                if trailing and not r2.get('trailingStopIncrement') and p.get('trailStep'):
                    r2['trailingStopIncrement'] = p['trailStep'] / p['point']
                if trailing and not r2.get('trailingStopDistance') and p.get('trailDist'):
                    r2['trailingStopDistance'] = p['trailDist'] / p['point']
                st, ty, td, ts_, err = _stop_terms(r2, _close_price(p), sign, p['point'], details, close=_close_price(p))
                if err:
                    _report(b, ref, 'REJECTED', rejection=err)
                    return ref
                p['stopLevel'], p['stopType'], p['trailDist'], p['trailStep'] = st, ty, td, ts_
        _event(b, 'Delete', p); _event(b, 'Add', p)                   # the platform replaces the position with the edited one
        _report(b, ref, 'OPEN', p['direction'], p['size'], p['level'], deal_id=deal_id)
        _flush(sid, b)
    return ref


def place_order(sid, req, details, tz=None):
    """working orders are accepted and listed; they are filled when the price reaches the level (see sweep)"""
    ref = req.get('dealReference') or ('V%s' % uuid.uuid4().hex[:15].upper())
    epic = req.get('epic') or ''
    closed = _closed(epic, tz) if BLOCK_ORDERS_WHEN_CLOSED else None
    if closed:
        reject(sid, ref, closed)
        return ref
    contract, quote_ccy, name = _spec(epic, details)
    tif, expires, err = _expiry(req, epic)
    if err:
        reject(sid, ref, err)
        return ref
    _ensure(sid)
    with _lock:
        b = book(sid)
        equity = b['cash'] + sum(_pnl_usd(x, _close_price(x)) for x in b['positions'])
        if equity - sum(_margin_usd(x) for x in b['positions']) <= 0:       # nothing available to trade with (a Live account that is not funded)
            _report(b, ref, 'REJECTED', rejection='Your Live account has no funds. Add funds to start trading.' if b.get('mode') == 'live'
                    else 'Insufficient funds: no margin is available for a new order.')
            return ref
        b['seq'] += 1
        o = {'dealId': 'DOAAAAB%08d' % b['seq'], 'epic': epic, 'name': name, 'direction': 'SELL' if str(req.get('direction')).upper() == 'SELL' else 'BUY',
             'size': _level(req.get('size')) or 0, 'level': _level(req.get('level')), 'stopLevel': None,
             'limitLevel': _level(req.get('limitLevel')), 'type': str(req.get('type') or req.get('orderType') or 'LIMIT').upper(), 'created': int(time.time() * 1000),
             'contractSize': contract, 'quoteCcy': quote_ccy, 'kind': _kind(epic), 'ref': ref, 'tif': tif, 'expires': expires}
        if not o['size'] or o['level'] is None:
            _report(b, ref, 'REJECTED', rejection='An order needs a size and a level.')
            return ref
        o['point'] = _point(epic, quote_ccy, details)
        o['stopDistance'], o['limitDistance'] = _level(req.get('stopDistance')), _level(req.get('limitDistance'))
        sign = 1 if o['direction'] == 'BUY' else -1
        o['stopLevel'], o['stopType'], o['trailDist'], o['trailStep'], err = _stop_terms(req, o['level'], sign, o['point'], details)
        if err:
            _report(b, ref, 'REJECTED', rejection=err)
            return ref
        if o['limitLevel'] is None and o['limitDistance']:
            o['limitLevel'] = o['level'] + sign * o['limitDistance'] * o['point']
        b['orders'].append(o)
        _event(b, 'Add', o, 'WO')
        _report(b, ref, 'ACKNOWLEDGED', o['direction'], o['size'], o['level'], order_type=o['type'], deal_id=o['dealId'])
        _flush(sid, b)
    return ref


def validate(req, details, working_order):
    """the stop and expiry rules of a deal / order, without opening anything (the Live account only validates): -> an error message or None"""
    epic = req.get('epic') or ''
    buy = str(req.get('direction')).upper() != 'SELL'
    q = _quote(epic, wait=False)
    level = _level(req.get('level')) if working_order else ((q[1] if buy else q[0]) if q else None)
    if level is None:
        return None
    _, quote_ccy, _ = _spec(epic, details)
    err = _stop_terms(req, level, 1 if buy else -1, _point(epic, quote_ccy, details), details)[4]
    if err or not working_order:
        return err
    return _expiry(req, epic)[2]


def cancel_order(sid, deal_id):
    _ensure(sid)
    with _lock:
        b = book(sid)
        gone = [o for o in b['orders'] if o['dealId'] == deal_id]
        b['orders'] = [o for o in b['orders'] if o['dealId'] != deal_id]
        for o in gone:
            _event(b, 'Delete', o, 'WO')
            _jr(b, 'order_end', order=dict(o), status='CANCELLED')
        if gone:
            _flush(sid, b)


def edit_order(sid, deal_id, req, details=None):
    """change a working order in place: level, stop / limit, stop type, expiry"""
    ref = req.get('dealReference') or ('V%s' % uuid.uuid4().hex[:15].upper())
    _ensure(sid)
    with _lock:
        b = book(sid)
        o = next((x for x in b['orders'] if x['dealId'] == deal_id), None)
        if not o:
            _report(b, ref, 'REJECTED', rejection='This order is no longer working.')
            return ref
        n = dict(o)
        if _level(req.get('level')) is not None:
            n['level'] = _level(req.get('level'))
        tif, expires, err = _expiry(req, o['epic'])
        if err:
            _report(b, ref, 'REJECTED', rejection=err)
            return ref
        n['tif'], n['expires'] = tif, expires
        sign = 1 if n['direction'] == 'BUY' else -1
        r2 = dict(req)
        if 'stopLevel' not in r2 and not r2.get('stopDistance') and o.get('stopLevel') is not None:
            r2['stopLevel'] = o['stopLevel'] + (n['level'] - o['level'])
        n['stopLevel'], n['stopType'], n['trailDist'], n['trailStep'], err = _stop_terms(r2, n['level'], sign, n['point'], details)
        if err:
            _report(b, ref, 'REJECTED', rejection=err)
            return ref
        n['stopDistance'], n['limitDistance'] = _level(req.get('stopDistance')), _level(req.get('limitDistance'))
        n['limitLevel'] = (n['level'] + sign * n['limitDistance'] * n['point']) if n['limitDistance'] else (o['limitLevel'] + (n['level'] - o['level']) if o['limitLevel'] is not None and 'limitDistance' not in req else None)
        n['type'] = str(req.get('type') or o['type']).upper()
        o.update(n)
        _event(b, 'Delete', o, 'WO'); _event(b, 'Add', o, 'WO')
        _report(b, ref, 'ACKNOWLEDGED', o['direction'], o['size'], o['level'], order_type=o['type'], deal_id=o['dealId'])
        _flush(sid, b)
    return ref


def sweep(sid):
    """close positions whose stop / limit was reached, move trailing stops, cancel expired orders and fill working orders whose level was reached"""
    _ensure(sid)
    with _lock:
        b = book(sid)
        changed = False
        for p in list(b['positions']):
            if not tradinghours.status(p['epic'])['open']:               # stops and limits wait for the market to open
                continue
            q = _quote(p['epic'], wait=False)
            if not q:
                continue
            px = q[0] if p['direction'] == 'BUY' else q[1]
            if _trail(b, p, px):
                changed = True
            buy = p['direction'] == 'BUY'
            hit_stop = p['stopLevel'] is not None and ((buy and px <= p['stopLevel']) or (not buy and px >= p['stopLevel']))
            hit_lim = p['limitLevel'] is not None and ((buy and px >= p['limitLevel']) or (not buy and px <= p['limitLevel']))
            if not (hit_stop or hit_lim):
                continue
            premium = 0.0
            if hit_stop:
                reason = 'STOP'
                if p.get('stopType') == 'GUARANTEED':                           # a guaranteed stop closes exactly at its level, for a premium
                    fill, premium = p['stopLevel'], _premium_usd(p)
                else:                                                           # a normal or trailing stop closes at the market: a gap or a fast move fills it past the level
                    fill = px
            else:                                                               # a limit closes at its level, or better if the price has jumped past it
                reason = 'LIMIT'
                fill = max(px, p['limitLevel']) if buy else min(px, p['limitLevel'])
            pnl = _pnl_usd(p, fill)
            _jr(b, 'closure', pos=dict(p), size=p['size'], close_level=fill, reason=reason, pnl=pnl, premium=premium, full=True)
            _cash(b, pnl, 'POSITION_CLOSED', p['dealId'])
            if premium:
                _cash(b, -premium, 'STOP_PREMIUM', p['dealId'])
            b['positions'].remove(p)
            _event(b, 'Delete', p)
            changed = True
        now_ms = int(time.time() * 1000)
        for o in list(b['orders']):
            if o.get('expires') and now_ms >= o['expires']:                 # Good till date / Good for day ran out: the order cancels itself
                b['orders'].remove(o)
                _event(b, 'Delete', o, 'WO')
                _jr(b, 'order_end', order=dict(o), status='EXPIRED')
                changed = True
        for o in list(b['orders']):
            if not tradinghours.status(o['epic'])['open']:
                continue
            q = _quote(o['epic'], wait=False)
            if not q:
                continue
            px = q[1] if o['direction'] == 'BUY' else q[0]
            reached = (px <= o['level']) if (o['direction'] == 'BUY') == (o['type'] != 'STOP') else (px >= o['level'])
            if reached:
                equity = b['cash'] + sum(_pnl_usd(x, _close_price(x)) for x in b['positions'])
                if equity - sum(_margin_usd(x) for x in b['positions']) < _margin_usd(o):    # not enough funds when the level is reached: the order is cancelled
                    b['orders'].remove(o)
                    _event(b, 'Delete', o, 'WO')
                    _jr(b, 'order_end', order=dict(o), status='CANCELLED')
                    changed = True
                    continue
                b['orders'].remove(o)
                _event(b, 'Delete', o, 'WO')
                b['seq'] += 1
                np_ = dict(o, dealId='DIAAAAB%08d' % b['seq'], level=o['level'], created=int(time.time() * 1000))
                _jr(b, 'order_end', order=dict(o), status='FILLED', filled_deal_id=np_['dealId'])
                b['positions'].append(np_)
                _log_trade(b, np_)
                _event(b, 'Add', np_)
                changed = True
        if changed:
            _flush(sid, b)


# ----------------------------------------------------------------------------------------------- views
def account(sid):
    """figures for the platform's / MyIG's account stream"""
    sweep(sid)
    _ensure(sid)
    with _lock:
        b = book(sid)
        pnl = sum(_pnl_usd(p, _close_price(p)) for p in b['positions'])
        margin = sum(_margin_usd(p) for p in b['positions'])
        equity = b['cash'] + pnl
        return {'funds': round(b['cash'], 2), 'equity': round(equity, 2), 'pnl': round(pnl, 2), 'margin': round(margin, 2),
                'available': round(equity - margin, 2), 'positions': len(b['positions']), 'orders': len(b['orders'])}


def withdraw(sid, amount):
    """take funds out of the account (so far, only ever called for a Live account's key): up to what the dashboard shows as 'Available'
    (funds plus any floating profit, less margin held).  -> (True, the funds left) or (False, a message to show)."""
    _ensure(sid)
    with _lock:
        b = book(sid)
        try:
            amount = round(float(amount), 2)
        except (TypeError, ValueError):
            return False, 'Enter an amount to withdraw.'
        if amount <= 0:
            return False, 'Enter an amount to withdraw.'
        pnl = sum(_pnl_usd(p, _close_price(p)) for p in b['positions'])
        margin = sum(_margin_usd(p) for p in b['positions'])
        available = b['cash'] + pnl - margin
        if amount > available + 1e-6:
            return False, 'You can withdraw up to $%.2f.' % max(available, 0)
        _cash(b, -amount, 'WITHDRAWAL')
        _flush(sid, b)
        return True, round(b['cash'], 2)


def deposit(sid, amount):
    """add virtual funds to the account (so far, only ever called for a Live account's key) -> (True, the funds now) or (False, a message)."""
    _ensure(sid)
    with _lock:
        b = book(sid)
        try:
            amount = round(float(amount), 2)
        except (TypeError, ValueError):
            return False, 'Enter an amount to deposit.'
        if amount <= 0:
            return False, 'Enter an amount to deposit.'
        _cash(b, amount, 'DEPOSIT')
        _flush(sid, b)
        return True, round(b['cash'], 2)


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
            od = {'epic': p['epic'], 'exchangeRateFid': None, 'bookCost': None, 'indicativeCollateralValue': None, 'contractSize': _contract_size_usd(p),
                  'currencyCodeISO': CCY, 'currencySymbol': '$', 'createdDate': _iso(p['created']), 'channel': 'WTP', 'dealId': p['dealId'],
                  'dealSize': p['size'], 'direction': _dir_sign(p['direction']), 'displayPeriod': '-', 'period': '-', 'epicOpenLevel': p['level'],
                  'isDMA': False, 'limitLevel': p['limitLevel'], 'openLevel': p['level'], 'priceType': 'ABSOLUTE', 'stopLevel': p['stopLevel'],
                  'stopType': p.get('stopType') or 'NON_GUARANTEED', 'trailingStopDistance': _pts(p, 'trailDist'), 'trailingStep': _pts(p, 'trailStep'),
                  'knockoutLevel': None, 'displayName': p['name']}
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


# with a database (DATABASE_URL): connect in the background and bring back every visitor who still has open positions or working orders
store.start(on_active=_ensure)
