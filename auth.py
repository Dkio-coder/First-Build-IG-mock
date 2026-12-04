"""Real, login-capable accounts (table trading.users), separate from the anonymous `mirror_sid` cookie every visitor gets.

Why this exists: nothing before this module actually checked a password against anything -- any email and password got a
visitor past MyIG's "sign in" links (see serve.py's SIGNIN_PATHS), and personal details / verification status lived only
in a Python dict that a restart (every deploy) wiped clean. Now:
  * create_user() / authenticate()  check real, hashed passwords (stdlib PBKDF2 -- good enough for a training demo; nothing
                                     here should ever hold a real password).
  * sid_for_user()                  turns an account id into one fixed `mirror_sid` value.  Once a visitor logs in, their
                                     cookie is replaced with this value, so trading history, preferences and 2FA (all
                                     already keyed by sid, all already in Supabase -- see store.py) come back exactly the
                                     same from any browser, with no changes needed to tradesvc.py.
  * update_contact() / email_taken() back Personal details and the "change email" flow by the real account row, not a
                                     dict that a redeploy throws away.
  * start_email_change() / confirm_email_change()  the one-time code sent to the account's CURRENT address before a new
                                     one takes effect (plus the authenticator code too, if 2FA is active for that sid).
  * submit_verification() / verification_status()  which proof-of-identity / proof-of-address documents are outstanding.

Without a database (local testing with no DATABASE_URL) everything here still works, purely in memory, for the life of the
process -- the same fallback store.py already uses for trading state.
"""
import base64
import hashlib
import hmac
import os
import re
import secrets
import threading
import time

import store
import welcome

EMAIL_RE = re.compile(r'^[^@\s]+@[^@\s]+\.[^@\s]+$')
OTP_TTL = 600            # seconds a "change email" code stays valid
OTP_MAX_ATTEMPTS = 5

_lock = threading.Lock()
_by_email = {}           # normalised email -> user dict (a cache in front of the database; the only store without one)
_by_id = {}              # user id -> the same dict
_visitor_user = {}       # sid -> user id (same role)
_verified_mem = {}       # user id -> set of submitted verification kinds (memory fallback only)
_otp_mem = {}            # user id -> {'code_hash', 'new_email', 'expires_at', 'attempts'} (memory fallback only)


def _norm_email(e):
    return (e or '').strip().lower()


# ----------------------------------------------------------------------------------------------- passwords
def hash_password(password):
    salt = os.urandom(16)
    dk = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt, 200_000)
    return 'pbkdf2$%s$%s' % (base64.b16encode(salt).decode(), base64.b16encode(dk).decode())


def check_password(password, stored):
    try:
        algo, salt_hex, hash_hex = (stored or '').split('$')
        if algo != 'pbkdf2':
            return False
        salt, expected = base64.b16decode(salt_hex), base64.b16decode(hash_hex)
    except Exception:
        return False
    dk = hashlib.pbkdf2_hmac('sha256', (password or '').encode('utf-8'), salt, 200_000)
    return hmac.compare_digest(dk, expected)


def sid_for_user(user_id):
    """one fixed, cookie-safe mirror_sid for this account -- see the module docstring for why"""
    return 'u' + hashlib.sha256(('ig-training-demo-sid:' + user_id).encode()).hexdigest()[:32]


# ----------------------------------------------------------------------------------------------- accounts
def create_user(email, password, first='', last='', country=''):
    """-> (user_id, None) or (None, a message to show).  Checks format and uniqueness; hashes the password."""
    email = _norm_email(email)
    if not EMAIL_RE.match(email):
        return None, 'Enter a valid email address.'
    if not password or len(password) < 6:
        return None, 'Enter a password of at least 6 characters.'
    pw_hash = hash_password(password)
    if store.enabled():
        uid = store.user_create(email, pw_hash, first, last, country)
        if uid is None:
            return None, 'That email address is already registered.'
    else:
        with _lock:
            if email in _by_email:
                return None, 'That email address is already registered.'
            uid = secrets.token_hex(16)
    rec = {'id': uid, 'email': email, 'password_hash': pw_hash, 'first': first, 'last': last, 'country': country, 'phone': '', 'address': {},
           'has_demo': False}     # a new account has a Live account only; the practice one is created on request (create_demo_account)
    with _lock:
        _by_email[email] = rec
        _by_id[uid] = rec
    return uid, None


def find_by_email(email):
    email = _norm_email(email)
    with _lock:
        rec = _by_email.get(email)
    if rec or not store.enabled():
        return rec
    rec = store.user_by_email(email)
    if rec:
        with _lock:
            _by_email[email] = rec
            _by_id[rec['id']] = rec
    return rec


def get_user(user_id):
    if not user_id:
        return None
    with _lock:
        rec = _by_id.get(user_id)
    if rec or not store.enabled():
        return rec
    rec = store.user_by_id(user_id)
    if rec:
        with _lock:
            _by_email[rec['email']] = rec
            _by_id[user_id] = rec
    return rec


def authenticate(email, password):
    """-> (user_id, None) or (None, a message to show).  Deliberately the same message either way, so a login attempt
    cannot be used to find out whether an address is registered."""
    rec = find_by_email(email)
    if not rec or not check_password(password, rec['password_hash']):
        return None, 'Incorrect email or password.'
    return rec['id'], None


def email_taken(email, exclude_id=None):
    email = _norm_email(email)
    if store.enabled():
        return store.user_email_taken(email, exclude_id)
    with _lock:
        rec = _by_email.get(email)
    return bool(rec and rec['id'] != exclude_id)


def update_contact(user_id, email=None, first=None, last=None, country=None, phone=None, address=None):
    rec = get_user(user_id)
    if not rec:
        return False
    new_email = _norm_email(email) if email else None
    if store.enabled() and not store.user_update(user_id, email=new_email, first=first, last=last, country=country, phone=phone, address=address):
        return False
    with _lock:
        if new_email and new_email != rec['email']:
            _by_email.pop(rec['email'], None)
            rec['email'] = new_email
            _by_email[new_email] = rec
        for k, v in (('first', first), ('last', last), ('country', country), ('phone', phone), ('address', address)):
            if v is not None:
                rec[k] = v
    return True


def has_demo_account(user_id):
    """has this account asked for its practice (Demo) account yet?  Until it has, it simply does not have one -- MyIG shows
    its own "create a demo account" panel instead, and the Demo platform cannot be opened."""
    rec = get_user(user_id)
    return bool(rec and rec.get('has_demo'))


def create_demo_account(user_id):
    """give this account its practice (Demo) account.  Idempotent: asking twice changes nothing."""
    rec = get_user(user_id)
    if not rec:
        return False
    if store.enabled() and not store.user_create_demo(user_id):
        return False
    with _lock:
        rec['has_demo'] = True
    return True


# ----------------------------------------------------------------------------------------------- the visitor <-> account link
def link_visitor(sid, user_id):
    """mark this visitor's cookie as logged in as this account (sign-up auto-logs in the same way)"""
    with _lock:
        _visitor_user[sid] = user_id
    store.visitor_set_user(sid, user_id)


def visitor_user_id(sid):
    """the account this visitor is logged in as, or None"""
    with _lock:
        cached = _visitor_user.get(sid)
    if cached or not store.enabled():
        return cached
    uid = store.visitor_user_id(sid)
    if uid:
        with _lock:
            _visitor_user[sid] = uid
    return uid


# ----------------------------------------------------------------------------------------------- verification (Documents)
def submit_verification(user_id, kind):
    if store.enabled():
        store.verify_submit(user_id, kind)
    with _lock:
        _verified_mem.setdefault(user_id, set()).add(kind)


def verification_status(user_id):
    if store.enabled():
        done = store.verify_status(user_id)
        if done:
            return done
    with _lock:
        return set(_verified_mem.get(user_id, set()))


# ----------------------------------------------------------------------------------------------- email change (one-time code)
def _otp_get(user_id):
    if store.enabled():
        row = store.email_otp_get(user_id)
        return {'code_hash': row['code_hash'], 'new_email': row['new_email'], 'expires': row['expires_at'].timestamp(),
                'attempts': row['attempts']} if row else None
    with _lock:
        rec = _otp_mem.get(user_id)
        return dict(rec) if rec else None


def _otp_bump(user_id):
    if store.enabled():
        store.email_otp_bump(user_id)
    with _lock:
        if user_id in _otp_mem:
            _otp_mem[user_id]['attempts'] += 1


def _otp_clear(user_id):
    if store.enabled():
        store.email_otp_clear(user_id)
    with _lock:
        _otp_mem.pop(user_id, None)


def start_email_change(user_id, new_email):
    """send a one-time code to the account's CURRENT email, to be entered before `new_email` takes effect.
    -> (True, None) or (False, a message to show)."""
    new_email = _norm_email(new_email)
    if not EMAIL_RE.match(new_email):
        return False, 'Enter a valid email address.'
    if email_taken(new_email, exclude_id=user_id):
        return False, 'That email address is already in use.'
    rec = get_user(user_id)
    if not rec:
        return False, 'You need to be logged in to do that.'
    code = '%06d' % secrets.randbelow(1_000_000)
    code_hash = hashlib.sha256(code.encode()).hexdigest()
    if store.enabled():
        store.email_otp_put(user_id, code_hash, new_email, ttl=OTP_TTL)
    else:
        with _lock:
            _otp_mem[user_id] = {'code_hash': code_hash, 'new_email': new_email, 'expires_at': time.time() + OTP_TTL, 'attempts': 0}
    welcome.send_code(rec['email'], code, purpose='Confirm your new IG Training Demo email address')
    return True, None


def confirm_email_change(user_id, code, totp_ok):
    """totp_ok: True if 2FA is not active for this visitor, or its code has already been checked by the caller.
    -> (True, None), applying the change, or (False, a message to show)."""
    pending = _otp_get(user_id)
    if not pending or time.time() > pending['expires']:
        _otp_clear(user_id)
        return False, 'That code has expired. Request a new one.'
    if pending['attempts'] >= OTP_MAX_ATTEMPTS:
        _otp_clear(user_id)
        return False, 'Too many attempts. Request a new code.'
    if hashlib.sha256((code or '').strip().encode()).hexdigest() != pending['code_hash']:
        _otp_bump(user_id)
        return False, 'That code is not correct.'
    if not totp_ok:
        return False, 'Enter the current 6-digit code from your authenticator app.'
    update_contact(user_id, email=pending['new_email'])
    _otp_clear(user_id)
    return True, None
