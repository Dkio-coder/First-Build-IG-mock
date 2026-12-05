"""Persistence of the Demo accounts in PostgreSQL (Supabase).  See docs/database-design.md and db/schema.sql.

Optional: with no DATABASE_URL (or no psycopg) `enabled()` is False and tradesvc.py keeps everything in memory, exactly as before.

How it works
  * load(sid)     reads an account once, when a visitor first appears after a start (cash, open positions, working orders).
  * enqueue(...)  after every change tradesvc hands over a snapshot of the account plus a journal (closes, order endings, cash entries).
                  The snapshot is written by ONE background thread, in a single network trip and a single transaction, so a deal never waits
                  for the database (a round trip to Supabase can take 0.3 s) and an account is never half written.
  * sentiment()   reads Client Sentiment over every visitor with the trading.sentiment() SQL function (cached a few seconds).
Prices are never stored.  Events and deal confirmations stay in memory (they are only for the open browser tab).

If the database cannot be reached when a visitor first appears, that visitor's account stays memory-only for the life of the process:
writing a fresh $20,000 account over a stored one would be worse than not persisting.
"""
import copy
import os
import re
import sys
import threading
import time
from datetime import datetime, timezone
from urllib.parse import unquote

_here = os.path.dirname(os.path.abspath(__file__))
_libs = os.path.join(_here, '.pylibs')                # a local `pip install --target .pylibs` (no virtual environment needed)
if os.path.isdir(_libs) and _libs not in sys.path:
    sys.path.append(_libs)

import pricesvc  # noqa: E402,F401  (loads .env into the environment)

try:
    import psycopg
    from psycopg.types.json import Jsonb
except Exception:                                      # not installed: memory only
    psycopg = None
    Jsonb = None

MODE = 'demo'                                          # the default account type; every function takes a mode ('demo' or 'live')


def book_key(sid, mode):
    """the engine's key for a visitor's account of one type (the Demo account is keyed by the visitor id alone)"""
    return sid if mode == 'demo' else '%s|%s' % (sid, mode)
_lock = threading.Lock()                               # guards _pending and the wake-up event
_pending = {}                                          # (sid, mode) -> job (the newest snapshot, every journal entry since the last successful write)
_pending_prefs = {}                                    # (sid, mode, group) -> settings changed since the last successful write
_pending_signups = {}                                  # application id -> fields to write (merged until written)
_pending_twofa = {}                                    # visitor id -> {'secret', 'active'} to write (merged until written)
_miss = {}                                             # (sid, deal reference) -> when a confirmation was last looked up in vain
_wake = threading.Event()
_read = {'conn': None, 'lock': threading.Lock()}      # connection for loads and sentiment
_sent_cache = {}                                       # epic -> (time, result)
_state = {'ok': None, 'started': False, 'last_err': 0.0, 'ready': threading.Event()}


def _log(msg):
    sys.stderr.write('[store] %s\n' % msg)
    sys.stderr.flush()


def _warn(msg):                                        # at most one line every 30 s
    if time.time() - _state['last_err'] > 30:
        _state['last_err'] = time.time()
        _log(msg)


def _url():
    return (os.environ.get('DATABASE_URL') or '').strip().strip('"\'')


def enabled():
    return bool(psycopg and _url())


def valid_sid(sid):
    """visitors are stored by their cookie id; the shared fallback id 'anon' and odd ids stay in memory"""
    return bool(re.match(r'^[A-Za-z0-9_-]{1,64}$', sid or '')) and sid != 'anon'


def _kwargs():
    """connection settings from DATABASE_URL.  The URL is cut at its LAST '@' so a password with an unescaped '@' still works."""
    m = re.match(r'^postgres(?:ql)?://(.*)$', _url())
    rest = m.group(1).split('?', 1)[0]
    cred, hostpart = rest.rsplit('@', 1)
    user, pw = cred.split(':', 1)
    hp, _, db = hostpart.partition('/')
    host, _, port = hp.partition(':')
    return dict(user=unquote(user), password=unquote(pw), host=host, port=int(port or 5432), dbname=db or 'postgres',
                sslmode=os.environ.get('DATABASE_SSLMODE') or ('prefer' if host in ('localhost', '127.0.0.1', '::1') else 'require'),
                connect_timeout=30, prepare_threshold=None, autocommit=True)


def _connect():
    return psycopg.connect(**_kwargs())


def _ts(ms):
    return datetime.fromtimestamp((ms or time.time() * 1000) / 1000.0, tz=timezone.utc)


# ----------------------------------------------------------------------------------------------- reading
def _reader():
    """the connection used for loads (created on first use; the caller holds _read['lock'])"""
    c = _read['conn']
    if c is None or c.closed:
        c = _read['conn'] = _connect()
    return c


def _pos_from_row(r):
    (deal_id, epic, name, direction, size, level, stop, limit, stype, tdist, tstep, point, contract, qccy, kind, opened) = r
    f = lambda v: float(v) if v is not None else None
    return {'dealId': deal_id, 'epic': epic, 'name': name, 'direction': direction, 'size': float(size), 'level': float(level), 'stopLevel': f(stop),
            'limitLevel': f(limit), 'created': int(opened.timestamp() * 1000), 'contractSize': float(contract), 'quoteCcy': qccy.strip(), 'kind': kind,
            'point': float(point), 'stopType': stype, 'trailDist': f(tdist), 'trailStep': f(tstep)}


def _order_from_row(r):
    (deal_id, ref, epic, name, direction, otype, size, level, stop, limit, sdist, ldist, stype, tdist, tstep, point, contract, qccy, kind, tif, expires, created) = r
    f = lambda v: float(v) if v is not None else None
    return {'dealId': deal_id, 'ref': ref, 'epic': epic, 'name': name, 'direction': direction, 'type': otype, 'size': float(size), 'level': float(level),
            'stopLevel': f(stop), 'limitLevel': f(limit), 'stopDistance': f(sdist), 'limitDistance': f(ldist), 'stopType': stype, 'trailDist': f(tdist),
            'trailStep': f(tstep), 'point': float(point), 'contractSize': float(contract), 'quoteCcy': qccy.strip(), 'kind': kind, 'tif': tif,
            'expires': int(expires.timestamp() * 1000) if expires else None, 'created': int(created.timestamp() * 1000)}


_POS_COLS = ('deal_id, epic, name, direction, size, open_level, stop_level, limit_level, stop_type, trail_distance, trail_step, point_size, contract_size, '
             'quote_ccy, kind, opened_at')
_ORD_COLS = ('deal_id, deal_reference, epic, name, direction, order_type, size, level, stop_level, limit_level, stop_distance, limit_distance, stop_type, '
             'trail_distance, trail_step, point_size, contract_size, quote_ccy, kind, time_in_force, expires_at, created_at')


def load(sid, mode=MODE):
    """the stored account of a visitor as an engine 'book', or None if there is none.  Raises if the database cannot be read."""
    with _read['lock']:
        try:
            c = _reader()
            a = c.execute('select id, cash, deal_seq, event_seq, start_balance from trading.accounts where sid = %s and mode = %s', (sid, mode)).fetchone()
            if not a:
                return None
            aid = a[0]
            pos = [_pos_from_row(r) for r in c.execute('select %s from trading.positions where account_id = %%s and closed_at is null order by opened_at' % _POS_COLS, (aid,)).fetchall()]
            ords = [_order_from_row(r) for r in c.execute("select %s from trading.orders where account_id = %%s and status = 'WORKING' order by created_at" % _ORD_COLS, (aid,)).fetchall()]
            evs = [{'seq': int(r[0]), 'ch': r[1], 'kind': r[2], 'body': r[3]} for r in c.execute(
                "select seq, channel, kind, body from trading.events where account_id = %s and created_at > now() - interval '10 minutes' order by seq desc limit 200", (aid,)).fetchall()][::-1]
        except Exception:
            _read['conn'] = None
            raise
    return {'cash': float(a[1]), 'positions': pos, 'orders': ords, 'reports': {}, 'seq': int(a[2]), 'events': evs, 'evseq': max([int(a[3])] + [e['seq'] for e in evs]),
            'trades': [], 'journal': [], 'start': float(a[4]), 'mode': mode}


def load_report(sid, ref, mode=MODE, ttl=3.0):
    """a deal confirmation from the database (after a restart, or when another server copy took the deal); None if there is none.
    A miss is remembered for a few seconds so a ticket polling for a not-yet-written confirmation does not hammer the database."""
    if not enabled() or _state['ok'] is False or not valid_sid(sid):
        return None
    k = (sid, mode, ref)
    t = _miss.get(k)
    if t and time.time() - t < ttl:
        return None
    if not _read['lock'].acquire(timeout=1.0):
        return None
    try:
        r = _reader().execute('select r.report from trading.deal_reports r join trading.accounts a on a.id = r.account_id '
                              'where a.sid = %s and a.mode = %s and r.deal_reference = %s', (sid, mode, ref)).fetchone()
    except Exception:
        _read['conn'] = None
        return None
    finally:
        _read['lock'].release()
    if r:
        return r[0]
    if len(_miss) > 2000:
        _miss.clear()
    _miss[k] = time.time()
    return None


def load_prefs(sid):
    """every setting a visitor changed: {(mode, group): {...}}.  Raises if the database cannot be read."""
    with _read['lock']:
        try:
            rows = _reader().execute('select mode, grp, data from trading.preferences where sid = %s', (sid,)).fetchall()
        except Exception:
            _read['conn'] = None
            raise
    return {(m, g): d for m, g, d in rows}


def enqueue_pref(sid, mode, grp, data):
    """queue a settings change; returns at once.  Changes are merged into what is stored (a key is replaced, others are kept)."""
    if not enabled() or not valid_sid(sid) or mode not in ('demo', 'live') or not isinstance(data, dict):
        return
    with _lock:
        key = (sid, mode, grp)
        _pending_prefs[key] = dict(_pending_prefs.get(key, {}), **data)
    _wake.set()


def signup_put(app_id, email=None, first=None, last=None, country=None, completed=None, welcomed=None, status=None):
    """queue a write of what is known about a sign-up (only the given fields are changed)"""
    if not enabled() or not re.match(r'^[A-Za-z0-9_-]{1,64}$', app_id or ''):
        return
    with _lock:
        cur = _pending_signups.setdefault(app_id, {})
        for k, v in (('email', email), ('first', first), ('last', last), ('country', country), ('completed', completed), ('welcomed', welcomed), ('status', status)):
            if v is not None:
                cur[k] = v
    _wake.set()


def signup_get(app_id, timeout=3.0):
    """a stored sign-up as {'email', 'first', 'last', 'country', 'welcomed'}, or None"""
    if not enabled() or _state['ok'] is False or not re.match(r'^[A-Za-z0-9_-]{1,64}$', app_id or ''):
        return None
    if not _read['lock'].acquire(timeout=timeout):
        return None
    try:
        r = _reader().execute('select email, first_name, last_name, country, welcomed_at is not null from trading.signups where application_id = %s', (app_id,)).fetchone()
    except Exception:
        _read['conn'] = None
        return None
    finally:
        _read['lock'].release()
    return {'email': r[0], 'first': r[1] or '', 'last': r[2] or '', 'country': r[3] or '', 'welcomed': bool(r[4])} if r else None


def signup_recent(email, hours=24, timeout=3.0):
    """was this address welcomed in the last `hours`?  (False when the database cannot be read or is not ready yet: a slow database must not hold up an email)"""
    if not enabled() or _state['ok'] is False or not _state['ready'].is_set():
        return False
    if not _read['lock'].acquire(timeout=timeout):
        return False
    try:
        r = _reader().execute("select exists (select 1 from trading.signups where lower(email) = lower(%s) and welcomed_at > now() - make_interval(hours => %s))", (email, hours)).fetchone()
    except Exception:
        _read['conn'] = None
        return False
    finally:
        _read['lock'].release()
    return bool(r[0])


def twofa_put(sid, secret=None, active=None):
    """queue a write of this visitor's two-factor secret / active flag (only the given fields change); returns at once"""
    if not enabled() or not valid_sid(sid):
        return
    with _lock:
        cur = _pending_twofa.setdefault(sid, {})
        if secret is not None:
            cur['secret'] = secret
        if active is not None:
            cur['active'] = bool(active)
    _wake.set()


def twofa_get(sid, timeout=3.0):
    """a visitor's two-factor state as {'secret', 'active'}, or None if it was never set up (also returned, harmlessly, if the database cannot be read)"""
    if not enabled() or _state['ok'] is False or not valid_sid(sid):
        return None
    if not _read['lock'].acquire(timeout=timeout):
        return None
    try:
        r = _reader().execute('select secret, active from trading.live_2fa where sid = %s', (sid,)).fetchone()
    except Exception:
        _read['conn'] = None
        return None
    finally:
        _read['lock'].release()
    return {'secret': r[0], 'active': bool(r[1])} if r else None


def _fetchone(sql, params, timeout=5.0):
    """one read, on the same connection and lock as load()/twofa_get() etc.; None on any failure (including a busy lock)"""
    if not _read['lock'].acquire(timeout=timeout):
        return None
    try:
        return _reader().execute(sql, params).fetchone()
    except Exception as e:
        _read['conn'] = None
        _warn('query failed: %s' % type(e).__name__)
        return None
    finally:
        _read['lock'].release()


def _run(sql, params, timeout=5.0):
    """one write that needs to happen right away (unlike enqueue()/enqueue_pref(), which batch); True on success"""
    if not _read['lock'].acquire(timeout=timeout):
        return False
    try:
        _reader().execute(sql, params)
        return True
    except Exception as e:
        _read['conn'] = None
        _warn('statement failed: %s' % type(e).__name__)
        return False
    finally:
        _read['lock'].release()


# ----------------------------------------------------------------------------------------------- real accounts (sign-up / log in)
def _user_row(r):
    return {'id': str(r[0]), 'email': r[1], 'password_hash': r[2], 'first': r[3] or '', 'last': r[4] or '', 'country': r[5] or '',
            'phone': r[6] or '', 'address': r[7] or {}, 'has_demo': r[8] is not None}


_USER_COLS = 'id, email, password_hash, first_name, last_name, country, phone, address, demo_created_at'


def user_create(email, password_hash, first=None, last=None, country=None):
    """create an account (email must already be lowercased) -> its id, or None if that email is taken or the database is down"""
    if not enabled():
        return None
    row = _fetchone('insert into trading.users (email, password_hash, first_name, last_name, country) values (%s, %s, %s, %s, %s) '
                     'on conflict (email) do nothing returning id', (email, password_hash, first, last, country))
    return str(row[0]) if row else None


def user_by_email(email):
    """a stored account as a dict (see _user_row), or None.  `email` must already be lowercased."""
    if not enabled():
        return None
    row = _fetchone('select %s from trading.users where email = %%s' % _USER_COLS, (email,))
    return _user_row(row) if row else None


def user_by_id(user_id):
    if not enabled():
        return None
    row = _fetchone('select %s from trading.users where id = %%s' % _USER_COLS, (user_id,))
    return _user_row(row) if row else None


def user_email_taken(email, exclude_id=None):
    """is this (already-lowercased) email registered to a different account than exclude_id?"""
    if not enabled():
        return False
    row = (_fetchone('select 1 from trading.users where email = %s and id != %s', (email, exclude_id)) if exclude_id else
           _fetchone('select 1 from trading.users where email = %s', (email,)))
    return bool(row)


def user_update(user_id, email=None, first=None, last=None, country=None, phone=None, address=None):
    """change only the given fields (email must already be lowercased and checked for uniqueness by the caller)"""
    if not enabled():
        return False
    sets, params = [], []
    for col, val in (('email', email), ('first_name', first), ('last_name', last), ('country', country), ('phone', phone)):
        if val is not None:
            sets.append(col + ' = %s')
            params.append(val)
    if address is not None:
        sets.append('address = %s')
        params.append(Jsonb(address))
    if not sets:
        return True
    params.append(user_id)
    return _run('update trading.users set %s where id = %%s' % ', '.join(sets), params)


def user_create_demo(user_id):
    """record that this account now has a practice (Demo) account; keeps the first time it was asked for"""
    if not enabled():
        return False
    return _run('update trading.users set demo_created_at = now() where id = %s and demo_created_at is null', (user_id,))


def visitor_set_user(sid, user_id):
    """mark this visitor's cookie as logged in, as this account (also used right after sign-up, to log straight in)"""
    if not enabled() or not valid_sid(sid):
        return False
    return _run('insert into trading.visitors (sid, user_id) values (%s, %s) '
                'on conflict (sid) do update set user_id = excluded.user_id, last_seen_at = now()', (sid, user_id))


def visitor_user_id(sid):
    """the account this visitor is logged in as, or None (also None, harmlessly, if the database cannot be read)"""
    if not enabled() or _state['ok'] is False or not valid_sid(sid):
        return None
    row = _fetchone('select user_id from trading.visitors where sid = %s', (sid,))
    return str(row[0]) if row and row[0] else None


def verify_submit(user_id, kind):
    if not enabled():
        return False
    return _run('insert into trading.verifications (user_id, kind) values (%s, %s) on conflict (user_id, kind) do nothing', (user_id, kind))


def verify_status(user_id):
    """verification kinds already submitted, as a set; empty, harmlessly, if the database cannot be read"""
    if not enabled() or _state['ok'] is False:
        return set()
    if not _read['lock'].acquire(timeout=5.0):
        return set()
    try:
        rows = _reader().execute('select kind from trading.verifications where user_id = %s', (user_id,)).fetchall()
    except Exception:
        _read['conn'] = None
        return set()
    finally:
        _read['lock'].release()
    return {r[0] for r in rows}


def support_add(user_id, author, body):
    """keep one message of a client's conversation with support"""
    if not enabled():
        return False
    return _run('insert into trading.support_messages (user_id, author, body) values (%s, %s, %s)', (user_id, author, body))


def support_thread(user_id, limit=50):
    """the conversation so far, oldest first: [(author, body, sent_at)]; empty, harmlessly, if it cannot be read"""
    if not enabled() or _state['ok'] is False:
        return []
    if not _read['lock'].acquire(timeout=5.0):
        return []
    try:
        rows = _reader().execute('select author, body, sent_at from trading.support_messages where user_id = %s '
                                 'order by id desc limit %s', (user_id, limit)).fetchall()
    except Exception:
        _read['conn'] = None
        return []
    finally:
        _read['lock'].release()
    return [(r[0], r[1], r[2]) for r in reversed(rows)]


def user_ids():
    """every account id, for the wallet process to watch for deposits"""
    if not enabled() or _state['ok'] is False:
        return []
    if not _read['lock'].acquire(timeout=5.0):
        return []
    try:
        rows = _reader().execute('select id from trading.users').fetchall()
    except Exception:
        _read['conn'] = None
        return []
    finally:
        _read['lock'].release()
    return [str(r[0]) for r in rows]


def crypto_credit_add(credit_id, user_id, asset_id, amount, decimals, usd):
    """Record a crypto deposit against an account, exactly once.  -> True if this is the first time this credit_id has
    been seen (so the caller should add the money), False if it was already recorded or the database is unavailable.
    The insert is the lock: two deliveries of the same event cannot both come back True."""
    if not enabled():
        return False
    row = _fetchone('insert into trading.crypto_credits (credit_id, user_id, asset_id, amount, decimals, usd) '
                    'values (%s, %s, %s, %s, %s, %s) on conflict (credit_id) do nothing returning credit_id',
                    (credit_id, user_id, asset_id, str(amount), decimals, usd))
    return bool(row)


def crypto_credits(user_id, limit=20):
    """this account's crypto deposits, newest first: [(asset_id, amount, decimals, usd, at)]"""
    if not enabled() or _state['ok'] is False:
        return []
    if not _read['lock'].acquire(timeout=5.0):
        return []
    try:
        rows = _reader().execute('select asset_id, amount, decimals, usd, created_at from trading.crypto_credits '
                                 'where user_id = %s order by created_at desc limit %s', (user_id, limit)).fetchall()
    except Exception:
        _read['conn'] = None
        return []
    finally:
        _read['lock'].release()
    return [(r[0], int(r[1]), r[2], float(r[3]), r[4]) for r in rows]


def support_all(limit=200):
    """every help request, newest first, with who sent it:
    [(user_id, email, first, author, body, sent_at)].  For the helpdesk view."""
    if not enabled() or _state['ok'] is False:
        return []
    if not _read['lock'].acquire(timeout=5.0):
        return []
    try:
        rows = _reader().execute(
            'select m.user_id, u.email, u.first_name, m.author, m.body, m.sent_at '
            'from trading.support_messages m join trading.users u on u.id = m.user_id '
            'order by m.id desc limit %s', (limit,)).fetchall()
    except Exception:
        _read['conn'] = None
        return []
    finally:
        _read['lock'].release()
    return [tuple(r) for r in rows]


def email_otp_put(user_id, code_hash, new_email, ttl=600):
    """queue the one-time code just emailed to the account's current address, replacing any earlier pending one"""
    if not enabled():
        return False
    return _run('insert into trading.email_otps (user_id, code_hash, new_email, expires_at, attempts) '
                'values (%s, %s, %s, now() + make_interval(secs => %s), 0) on conflict (user_id) do update set '
                'code_hash = excluded.code_hash, new_email = excluded.new_email, expires_at = excluded.expires_at, attempts = 0',
                (user_id, code_hash, new_email, ttl))


def email_otp_get(user_id):
    if not enabled() or _state['ok'] is False:
        return None
    row = _fetchone('select code_hash, new_email, expires_at, attempts from trading.email_otps where user_id = %s', (user_id,))
    return {'code_hash': row[0], 'new_email': row[1], 'expires_at': row[2], 'attempts': row[3]} if row else None


def email_otp_bump(user_id):
    """count a wrong attempt -> the new attempt count, or None if there is no pending code"""
    if not enabled():
        return None
    row = _fetchone('update trading.email_otps set attempts = attempts + 1 where user_id = %s returning attempts', (user_id,))
    return row[0] if row else None


def email_otp_clear(user_id):
    if not enabled():
        return
    _run('delete from trading.email_otps where user_id = %s', (user_id,))


def active_sids():
    """accounts (Demo and Live) that have open positions or working orders: their stops and expiries must keep running after a restart"""
    with _read['lock']:
        try:
            c = _reader()
            return [book_key(r[0], r[1]) for r in c.execute(
                "select a.sid, a.mode from trading.accounts a where (exists (select 1 from trading.positions p where p.account_id = a.id and p.closed_at is null) "
                "or exists (select 1 from trading.orders o where o.account_id = a.id and o.status = 'WORKING'))").fetchall()]
        except Exception:
            _read['conn'] = None
            raise


def sentiment(epic, ttl=5.0):
    """Client Sentiment for a market over every visitor, from the database; None if it cannot be read (the caller then uses memory)"""
    if not enabled() or _state['ok'] is False:
        return None
    hit = _sent_cache.get(epic)
    if hit and time.time() - hit[0] < ttl:
        return hit[1]
    if not _read['lock'].acquire(timeout=1.0):         # a load is running: serve the last answer rather than wait
        return hit[1] if hit else None
    try:
        c = _reader()
        rows = c.execute('select window_name, longs, shorts from trading.sentiment(%s)', (epic,)).fetchall()
    except Exception as e:
        _read['conn'] = None
        _warn('sentiment query failed: %s' % type(e).__name__)
        return hit[1] if hit else None
    finally:
        _read['lock'].release()
    out = {'positions': (0, 0), 'activity': {k: [0, 0] for k in ('L1H', 'L24H', 'L7D', 'L1M')}}
    for name, longs, shorts in rows:
        if name == 'NOW':
            out['positions'] = (int(longs), int(shorts))
        elif name in out['activity']:
            out['activity'][name] = [int(longs), int(shorts)]
    _sent_cache[epic] = (time.time(), out)
    return out


# ----------------------------------------------------------------------------------------------- writing
def enqueue(sid, b):
    """hand over the account's current state and its journal; returns at once.  Called with the engine's lock held."""
    if not enabled() or b.get('nopersist') or not valid_sid(sid):
        b['journal'] = []
        return
    mode = b.get('mode') or MODE
    job = {'mode': mode, 'start': b.get('start', 20000.0), 'cash': b['cash'], 'seq': b['seq'], 'evseq': b['evseq'], 'positions': copy.deepcopy(b['positions']),
           'orders': copy.deepcopy(b['orders']), 'journal': b.get('journal') or []}
    b['journal'] = []
    with _lock:
        old = _pending.get((sid, mode))
        if old:
            job['journal'] = old['journal'] + job['journal']     # older entries first
        _pending[(sid, mode)] = job
    _wake.set()


_SQL_ACCOUNT = """
with v as (insert into trading.visitors (sid) values (%(sid)s) on conflict (sid) do update set last_seen_at = now() returning sid)
insert into trading.accounts (sid, mode, start_balance, cash, deal_seq, event_seq) select sid, %(mode)s, %(start)s, %(cash)s, %(seq)s, %(evseq)s from v
on conflict (sid, mode) do update set cash = excluded.cash, deal_seq = excluded.deal_seq, event_seq = excluded.event_seq returning id
"""

_POS_VALUES = """(%(aid)s, %(dealId)s, %(epic)s, %(name)s, %(direction)s, %(size)s, %(level)s, %(stopLevel)s, %(limitLevel)s, coalesce(%(stopType)s, 'NON_GUARANTEED'),
  %(trailDist)s, %(trailStep)s, %(point)s, %(contractSize)s, %(quoteCcy)s, %(kind)s, %(opened)s)"""
_POS_INSERT = ('insert into trading.positions (account_id, deal_id, epic, name, direction, size, open_level, stop_level, limit_level, stop_type, trail_distance, '
               'trail_step, point_size, contract_size, quote_ccy, kind, opened_at) values ' + _POS_VALUES)
_SQL_POS_UPSERT = _POS_INSERT + """ on conflict (account_id, deal_id) do update set size = excluded.size, stop_level = excluded.stop_level,
  limit_level = excluded.limit_level, stop_type = excluded.stop_type, trail_distance = excluded.trail_distance, trail_step = excluded.trail_step
  where trading.positions.closed_at is null"""
_SQL_POS_ENSURE = _POS_INSERT + ' on conflict (account_id, deal_id) do nothing'

_ORD_VALUES = """(%(aid)s, %(dealId)s, %(ref)s, %(epic)s, %(name)s, %(direction)s, %(type)s, %(size)s, %(level)s, %(stopLevel)s, %(limitLevel)s, %(stopDistance)s,
  %(limitDistance)s, coalesce(%(stopType)s, 'NON_GUARANTEED'), %(trailDist)s, %(trailStep)s, %(point)s, %(contractSize)s, %(quoteCcy)s, %(kind)s,
  coalesce(%(tif)s, 'GOOD_TILL_CANCELLED'), %(expires)s, %(created)s)"""
_ORD_INSERT = ('insert into trading.orders (account_id, deal_id, deal_reference, epic, name, direction, order_type, size, level, stop_level, limit_level, '
               'stop_distance, limit_distance, stop_type, trail_distance, trail_step, point_size, contract_size, quote_ccy, kind, time_in_force, expires_at, '
               'created_at) values ' + _ORD_VALUES)
_SQL_ORD_UPSERT = _ORD_INSERT + """ on conflict (account_id, deal_id) do update set level = excluded.level, stop_level = excluded.stop_level,
  limit_level = excluded.limit_level, stop_distance = excluded.stop_distance, limit_distance = excluded.limit_distance, stop_type = excluded.stop_type,
  trail_distance = excluded.trail_distance, trail_step = excluded.trail_step, order_type = excluded.order_type, time_in_force = excluded.time_in_force,
  expires_at = excluded.expires_at, size = excluded.size where trading.orders.status = 'WORKING'"""
_SQL_ORD_ENSURE = _ORD_INSERT + ' on conflict (account_id, deal_id) do nothing'


def _pos_params(aid, p):
    d = dict(p); d.update(aid=aid, opened=_ts(p.get('created')))
    d.setdefault('stopType', None); d.setdefault('trailDist', None); d.setdefault('trailStep', None)
    return d


def _ord_params(aid, o):
    d = dict(o); d.update(aid=aid, created=_ts(o.get('created')), expires=_ts(o['expires']) if o.get('expires') else None)
    for k in ('ref', 'stopLevel', 'limitLevel', 'stopDistance', 'limitDistance', 'stopType', 'trailDist', 'trailStep', 'tif'):
        d.setdefault(k, None)
    return d


def _write(conn, sid, job):
    with conn.transaction():
        aid = conn.execute(_SQL_ACCOUNT, dict(sid=sid, mode=job['mode'], start=job['start'], cash=job['cash'], seq=job['seq'], evseq=job['evseq'])).fetchone()[0]
        with conn.pipeline():                                           # every statement below goes out in one network trip
            for p in job['positions']:
                conn.execute(_SQL_POS_UPSERT, _pos_params(aid, p))
            for o in job['orders']:
                conn.execute(_SQL_ORD_UPSERT, _ord_params(aid, o))
            for j in job['journal']:
                k = j['kind']
                if k == 'closure':
                    p = j['pos']
                    conn.execute(_SQL_POS_ENSURE, _pos_params(aid, p))
                    conn.execute('insert into trading.closures (account_id, deal_id, epic, direction, size, open_level, close_level, reason, pnl_usd, premium_usd, closed_at) '
                                 'values (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)',
                                 (aid, p['dealId'], p['epic'], p['direction'], j['size'], p['level'], j['close_level'], j['reason'], j['pnl'], j.get('premium', 0), _ts(j['at'])))
                    if j['full']:
                        conn.execute('update trading.positions set closed_at = %s where account_id = %s and deal_id = %s and closed_at is null', (_ts(j['at']), aid, p['dealId']))
                elif k == 'order_end':
                    o = j['order']
                    conn.execute(_SQL_ORD_ENSURE, _ord_params(aid, o))
                    conn.execute("update trading.orders set status = %s, ended_at = %s, filled_deal_id = %s where account_id = %s and deal_id = %s and status = 'WORKING'",
                                 (j['status'], _ts(j['at']), j.get('filled_deal_id'), aid, o['dealId']))
                elif k == 'report':
                    conn.execute('insert into trading.deal_reports (account_id, deal_reference, report) values (%s, %s, %s) '
                                 'on conflict (account_id, deal_reference) do update set report = excluded.report, created_at = now()', (aid, j['ref'], Jsonb(j['report'])))
                elif k == 'event':
                    conn.execute('insert into trading.events (account_id, seq, channel, kind, body) values (%s, %s, %s, %s, %s) '
                                 'on conflict (account_id, seq) do update set body = excluded.body', (aid, j['seq'], j['ch'], j['ev_kind'], Jsonb(j['body'])))
                elif k == 'ledger':
                    conn.execute('insert into trading.ledger (account_id, kind, amount, balance_after, deal_id, at) values (%s, %s, %s, %s, %s, %s)',
                                 (aid, j['ledger_kind'], j['amount'], j['balance_after'], j.get('deal_id'), _ts(j['at'])))


_SQL_SIGNUP = """
insert into trading.signups (application_id, email, first_name, last_name, country, completed_at, welcomed_at, welcome_status)
values (%(app)s, coalesce(%(email)s, ''), %(first)s, %(last)s, %(country)s, case when %(completed)s then now() end, case when %(welcomed)s then now() end, %(status)s)
on conflict (application_id) do update set
  email = coalesce(nullif(%(email)s, ''), trading.signups.email), first_name = coalesce(%(first)s, trading.signups.first_name),
  last_name = coalesce(%(last)s, trading.signups.last_name), country = coalesce(%(country)s, trading.signups.country),
  completed_at = coalesce(case when %(completed)s then now() end, trading.signups.completed_at),
  welcomed_at = coalesce(case when %(welcomed)s then now() end, trading.signups.welcomed_at),
  welcome_status = coalesce(%(status)s, trading.signups.welcome_status)
"""

_SQL_PREF = """
with v as (insert into trading.visitors (sid) values (%s) on conflict (sid) do update set last_seen_at = now() returning sid)
insert into trading.preferences (sid, mode, grp, data) select sid, %s, %s, %s from v
on conflict (sid, mode, grp) do update set data = trading.preferences.data || excluded.data
"""

_SQL_TWOFA = """
with v as (insert into trading.visitors (sid) values (%(sid)s) on conflict (sid) do update set last_seen_at = now() returning sid),
     old as (select secret, active, activated_at from trading.live_2fa where sid = %(sid)s)
insert into trading.live_2fa (sid, secret, active, activated_at)
-- the candidate row must already be valid (secret not null) even on an update, because Postgres checks it before falling back to ON CONFLICT
select v.sid, coalesce(%(secret)s, old.secret), coalesce(%(active)s, old.active, false),
       case when %(active)s then now() when %(active)s is false then null else old.activated_at end
from v left join old on true
on conflict (sid) do update set
  secret = coalesce(%(secret)s, trading.live_2fa.secret),
  active = coalesce(%(active)s, trading.live_2fa.active),
  activated_at = case when %(active)s then now() when %(active)s is false then null else trading.live_2fa.activated_at end
"""


def _writer():
    conn = None
    fails = 0
    last_purge = 0.0
    while True:
        _wake.wait(timeout=60)
        _wake.clear()
        with _lock:
            jobs, prefs, signups, twofa = dict(_pending), dict(_pending_prefs), dict(_pending_signups), dict(_pending_twofa)
            _pending.clear()
            _pending_prefs.clear()
            _pending_signups.clear()
            _pending_twofa.clear()
        if not jobs and not prefs and not signups and not twofa and time.time() - last_purge < 86400:
            continue
        try:
            if conn is None or conn.closed:
                conn = _connect()
            for k, job in list(jobs.items()):
                _write(conn, k[0], job)
                del jobs[k]
            for key, data in list(prefs.items()):
                conn.execute(_SQL_PREF, (key[0], key[1], key[2], Jsonb(data)))
                del prefs[key]
            for app_id, f in list(signups.items()):
                conn.execute(_SQL_SIGNUP, dict(app=app_id, email=f.get('email'), first=f.get('first'), last=f.get('last'), country=f.get('country'),
                                               completed=bool(f.get('completed')), welcomed=bool(f.get('welcomed')), status=f.get('status')))
                del signups[app_id]
            for sid, f in list(twofa.items()):
                conn.execute(_SQL_TWOFA, dict(sid=sid, secret=f.get('secret'), active=f.get('active')))
                del twofa[sid]
            if time.time() - last_purge >= 86400:                       # housekeeping once a day: old confirmations, events, visitors not seen for 30 days
                conn.execute('select trading.purge(30)')
                last_purge = time.time()
            _state['ok'] = True
            fails = 0
        except Exception as e:
            fails += 1
            _state['ok'] = False if fails > 3 else _state['ok']
            _warn('write failed (%s), will retry: %s' % (type(e).__name__, re.sub(r'password\S*', 'password ***', str(e).split('\n')[0])[:140]))
            try:
                conn and conn.close()
            except Exception:
                pass
            conn = None
            with _lock:                                                  # put the unwritten work back, ahead of anything newer
                for k, job in jobs.items():
                    newer = _pending.get(k)
                    if newer:
                        newer['journal'] = job['journal'] + newer['journal']
                    else:
                        _pending[k] = job
                for key, data in prefs.items():
                    _pending_prefs[key] = dict(data, **_pending_prefs.get(key, {}))
                for app_id, f in signups.items():
                    _pending_signups[app_id] = dict(f, **_pending_signups.get(app_id, {}))
                for sid, f in twofa.items():
                    _pending_twofa[sid] = dict(f, **_pending_twofa.get(sid, {}))
            time.sleep(min(60, 2 ** min(fails, 6)))
            _wake.set()


def start(on_active=None):
    """connect in the background (the first connection takes a few seconds) and start the writer; on_active(sid) is called for every visitor
    that still has open positions or working orders, so their stops keep running after a restart"""
    if not enabled() or _state['started']:
        return False
    _state['started'] = True
    threading.Thread(target=_writer, daemon=True, name='store-writer').start()

    def warm():
        for attempt in range(6):
            try:
                with _read['lock']:
                    _reader().execute('select 1')
                _state['ready'].set()
                if on_active:
                    for sid in active_sids():
                        on_active(sid)
                _log('database ready')
                return
            except Exception as e:
                _read['conn'] = None
                _warn('cannot reach the database yet (%s)' % type(e).__name__)
                time.sleep(min(30, 2 ** attempt))
        _state['ready'].set()                                          # give up waiting; visitors fall back to memory
    threading.Thread(target=warm, daemon=True, name='store-warm').start()
    return True


def wait_ready(timeout=20.0):
    return _state['ready'].wait(timeout)
