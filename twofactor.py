"""Two-factor authentication for Live-account withdrawals: TOTP (RFC 6238), the real algorithm behind Google Authenticator, Authy,
Microsoft Authenticator and similar apps -- the same kind of app the real Settings > Two-factor authentication page tells you to use.

2FA is opt-in, per visitor, for the Live account only:
  * start_activation()  issues a secret and an otpauth:// URI (shown as a QR code, plus the key itself to type in by hand) but does not
                         turn anything on yet;
  * confirm_activation() turns it on, once -- and only once -- the visitor enters a code their app actually produced from that secret;
  * is_active()          true only after that confirmation; a visitor who scanned the code but never confirmed it is NOT active, and
                         withdrawing is not gated for them -- there is nothing yet to check a code against;
  * verify_withdrawal() the gate itself: not active -> nothing to check, withdrawal proceeds; active -> the code must match.

No code is ever generated or shown by this server for a withdrawal: the one proof of possession is the code the visitor's own app computes.
Activation is remembered in the database when one is configured (table trading.live_2fa); without a database, or before it is reachable,
it lives in memory for the life of the process -- see docs/database-design.md "Known limit" (one server copy only).
"""
import base64
import hashlib
import hmac
import os
import re
import struct
import threading
import time
from urllib.parse import quote

import store

ISSUER = 'IG Training Demo'          # shown in the authenticator app; never bare 'IG' -- this is not a real IG account and must not look like one
ACTIVATION_TTL = 600                 # seconds a freshly issued secret waits to be confirmed before it is thrown away
STEP = 30                            # seconds per TOTP step (the standard period every authenticator app assumes)

_lock = threading.Lock()
_active = {}             # visitor id -> secret (present only once activated; a cache in front of the database)
_loaded = set()           # visitor ids whose database row (if any) has been read into _active already
_pending = {}             # visitor id -> {'secret', 'expires'} (issued, not yet confirmed)


# ----------------------------------------------------------------------------------------------- TOTP (RFC 6238 / HOTP RFC 4226)
def _new_secret():
    return base64.b32encode(os.urandom(10)).decode('ascii').rstrip('=')   # 16 base32 characters: a typical authenticator-app secret


def _totp(secret_b32, at=None):
    """the 6-digit code an authenticator app would show for this secret at this moment"""
    pad = secret_b32.strip().upper().replace(' ', '')
    key = base64.b32decode(pad + '=' * (-len(pad) % 8))
    counter = int((at if at is not None else time.time()) // STEP)
    digest = hmac.new(key, struct.pack('>Q', counter), hashlib.sha1).digest()
    offset = digest[-1] & 0x0F
    code = (struct.unpack('>I', digest[offset:offset + 4])[0] & 0x7FFFFFFF) % 1_000_000
    return '%06d' % code


def _matches(secret_b32, code, window=1):
    """true if `code` is what the app showed at the current step, or one step either side (clock drift, or the step just turned over)"""
    code = re.sub(r'\s+', '', str(code or ''))
    if not re.match(r'^\d{6}$', code):
        return False
    now = time.time()
    return any(_totp(secret_b32, now + offset * STEP) == code for offset in range(-window, window + 1))


# ----------------------------------------------------------------------------------------------- activation state
def _load(vid):
    """the first time this visitor is seen, bring their activation state in from the database (memory-only until then otherwise)"""
    with _lock:
        if vid in _loaded:
            return
        _loaded.add(vid)
    secret = None
    if store.enabled():
        try:
            row = store.twofa_get(vid)
        except Exception:
            row = None
        if row and row.get('active'):
            secret = row['secret']
    with _lock:
        _active.setdefault(vid, secret)


def is_active(vid):
    """does withdrawing from this visitor's Live account currently require a code?"""
    _load(vid)
    with _lock:
        return bool(_active.get(vid))


def start_activation(vid):
    """issue a fresh secret (replacing any not-yet-confirmed one) -> (secret, otpauth:// URI for a QR code).  Not active until confirmed."""
    secret = _new_secret()
    with _lock:
        _pending[vid] = {'secret': secret, 'expires': time.time() + ACTIVATION_TTL}
    label = quote('%s:visitor-%s' % (ISSUER, vid[:8]))
    uri = 'otpauth://totp/%s?secret=%s&issuer=%s&digits=6&period=%d' % (label, secret, quote(ISSUER), STEP)
    return secret, uri


def confirm_activation(vid, code):
    """-> (True, None) once the code matches the secret just issued, turning 2FA on; else (False, a message to show)"""
    with _lock:
        p = _pending.get(vid)
    if not p or time.time() > p['expires']:
        return False, 'Start setup again and scan a fresh code.'
    if not _matches(p['secret'], code):
        return False, 'That code is not correct. Check your phone’s clock and try again.'
    with _lock:
        _pending.pop(vid, None)
        _active[vid] = p['secret']
    store.twofa_put(vid, secret=p['secret'], active=True)
    return True, None


def deactivate(vid):
    """turn 2FA back off for this visitor's Live account (withdrawals stop asking for a code)"""
    with _lock:
        _active[vid] = None
        _pending.pop(vid, None)
    store.twofa_put(vid, active=False)


def verify(vid, code):
    """the gate itself: no 2FA active -> nothing to check, (True, None); active -> the code must match the app right now.
    Used both to confirm a Live withdrawal and, once active, to confirm a login."""
    _load(vid)
    with _lock:
        secret = _active.get(vid)
    if not secret:
        return True, None
    if _matches(secret, code):
        return True, None
    return False, 'Enter the current 6-digit code from your authenticator app.'


verify_withdrawal = verify
verify_login = verify
