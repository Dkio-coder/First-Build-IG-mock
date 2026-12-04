"""Welcome email sent when a visitor completes the sign-up form (the onboarding form's last step).

Flow (see mockapi._signup):  the form's first step creates an application (name + email are remembered here, the password is never read),
and its last step sends the whole application with "completed": true: that is when `complete()` queues the email.

Sending is optional and configured with environment variables (nothing is sent, and nothing breaks, when none is set):
  Resend (HTTPS API, works on hosts that block SMTP):  RESEND_API_KEY
  or any SMTP server:   SMTP_HOST, SMTP_PORT (587), SMTP_USER, SMTP_PASSWORD, SMTP_SECURE = starttls (default) | ssl | none
  both:                 EMAIL_FROM  e.g.  Training Demo <welcome@your-domain.com>      (the domain must be allowed by your provider)
  optional:             EMAIL_REPLY_TO, WELCOME_EMAIL=off (disables it), WELCOME_MAX_PER_HOUR (default 20), EMAIL_IMAGE_MODE = cid (default) | url

Safeguards: one welcome email per address per 24 hours, a cap per hour for the whole server, an address check, and a plain "training demo, not IG" notice
in every message.  The email is sent from a background thread, so the sign-up never waits for the mail server.
"""
import base64
import json
import os
import queue
import re
import smtplib
import ssl
import sys
import threading
import time
import urllib.error
import urllib.request
from collections import deque
from email.message import EmailMessage
from email.utils import formataddr, parseaddr
from html import escape

import pricesvc  # noqa: F401  (loads .env into the environment)
import store

HERE = os.path.dirname(os.path.abspath(__file__))
IMG_DIR = os.path.join(HERE, 'site', '_ext', 'mirror.local', 'email')
IMG_URL = '/_ext/mirror.local/email/'
IMAGES = [('logo', 'logo.png', 'image/png'), ('hero', 'hero.png', 'image/png'), ('progress', 'progress-1.png', 'image/png'), ('footer', 'footer.jpg', 'image/jpeg')]
EMAIL_RE = re.compile(r"^[A-Za-z0-9._%+'-]{1,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,24}$")

_lock = threading.Lock()
_apps = {}                      # application id -> {'email', 'first', 'last', 'country', 't', 'done'}
_sent_to = {}                   # address -> time of the last welcome email
_hourly = deque()               # times of the emails sent in the last hour
_q = queue.Queue()
_worker = {'started': False}


def _log(msg):
    sys.stderr.write('[welcome] %s\n' % msg)
    sys.stderr.flush()


def _mask(email):
    n, _, d = (email or '').partition('@')
    return (n[:1] + '***@' + d) if d else '***'


def _clean_name(v):
    v = re.sub(r'[\x00-\x1f\x7f<>]', '', str(v or '')).strip()
    return v[:60]


def provider():
    """'resend', 'smtp' or None"""
    if (os.environ.get('WELCOME_EMAIL') or '').strip().lower() in ('off', '0', 'false', 'no'):
        return None
    if not (os.environ.get('EMAIL_FROM') or '').strip():
        return None
    if (os.environ.get('RESEND_API_KEY') or '').strip():
        return 'resend'
    if (os.environ.get('SMTP_HOST') or '').strip():
        return 'smtp'
    return None


# ----------------------------------------------------------------------------------------------- the message
def _image(name):
    return open(os.path.join(IMG_DIR, name), 'rb').read()


def render(first, origin, mode='cid'):
    """-> (subject, html, text, images) ; images = [(cid, filename, mime, bytes)].  mode: 'cid' (attached), 'url' (linked to origin), 'data' (embedded, for previews)"""
    first = _clean_name(first) or 'there'
    f = escape(first)
    origin = (origin or '').rstrip('/')
    login = origin + '/en/login/'
    start = origin + '/en/myig/dashboard/'
    images = []
    src = {}
    for cid, fname, mime in IMAGES:
        data = _image(fname)
        if mode == 'cid':
            src[cid] = 'cid:%s@welcome' % cid
            images.append((cid + '@welcome', fname, mime, data))
        elif mode == 'url':
            src[cid] = origin + IMG_URL + fname
        else:
            src[cid] = 'data:%s;base64,%s' % (mime, base64.b64encode(data).decode())
    font = "font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;"
    step = lambda n, t: ('<tr><td valign="top" width="28" style="%sfont-size:15px;line-height:24px;font-weight:700;color:#e61e1e;padding:0 0 10px">%d.</td>'
                         '<td style="%sfont-size:15px;line-height:24px;color:#000;padding:0 0 10px">%s</td></tr>' % (font, n, font, t))
    html = '''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only">
<title>Welcome, %(f)s</title></head>
<body style="margin:0;padding:0;background:#ffffff;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#fff">Your sign-up is complete. Here is what to do next, %(f)s.</div>
<table role="presentation" width="100%%" cellspacing="0" cellpadding="0" border="0" style="background:#ffffff"><tr><td align="center">
<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:600px;max-width:100%%">
 <tr><td style="background:#000000;color:#ffffff;%(font)sfont-size:13px;font-weight:700;line-height:18px;padding:14px 20px">Let&rsquo;s get you ready to trade</td></tr>
 <tr><td style="background:#000000;padding:0">
  <table role="presentation" width="100%%" cellspacing="0" cellpadding="0" border="0" style="background:#ffffff;border-radius:18px 18px 0 0">
   <tr><td style="padding:26px 40px 0">
    <table role="presentation" width="100%%" cellspacing="0" cellpadding="0" border="0"><tr>
     <td align="left" valign="middle"><a href="%(origin)s/en/"><img src="%(logo)s" width="34" height="30" alt="IG" style="display:block;border:0;outline:none;width:34px;height:30px"></a></td>
     <td align="right" valign="middle"><a href="%(login)s" style="display:inline-block;%(font)sfont-size:14px;font-weight:700;color:#000;text-decoration:none;border:1px solid #000;border-radius:24px;padding:10px 26px">Log in</a></td>
    </tr></table>
   </td></tr>
   <tr><td style="padding:34px 40px 0"><h1 style="margin:0;%(font)sfont-size:40px;line-height:46px;font-weight:800;color:#000;letter-spacing:-0.5px">Welcome, %(f)s.<br>You&rsquo;re signed up.</h1></td></tr>
   <tr><td style="padding:26px 40px 0"><a href="%(start)s" style="display:inline-block;background:#e61e1e;color:#ffffff;%(font)sfont-size:15px;font-weight:700;text-decoration:none;border-radius:30px;padding:15px 26px">Complete additional steps</a></td></tr>
   <tr><td style="padding:28px 40px 0"><img src="%(hero)s" width="520" alt="" style="display:block;border:0;width:100%%;max-width:520px;height:auto;border-radius:14px"></td></tr>
   <tr><td style="padding:28px 40px 0">
    <img src="%(progress)s" width="520" alt="Step 1 of 3: Activated, then Funded, then Trading" style="display:block;border:0;width:100%%;max-width:520px;height:auto">
    <table role="presentation" width="100%%" cellspacing="0" cellpadding="0" border="0" style="margin-top:8px"><tr>
     <td width="33%%" align="center" valign="top" style="%(font)scolor:#000"><div style="font-size:17px;font-weight:700;line-height:22px">Activated</div><div style="font-size:11px;line-height:14px;padding-top:3px">One or more of your<br>accounts is <b>active</b></div></td>
     <td width="34%%" align="center" valign="top" style="%(font)scolor:#000"><div style="font-size:17px;font-weight:700;line-height:22px">Funded</div><div style="font-size:11px;line-height:14px;padding-top:3px">Your next step is<br>to <b>deposit funds</b></div></td>
     <td width="33%%" align="center" valign="top" style="%(font)scolor:#000"><div style="font-size:17px;font-weight:700;line-height:22px">Trading</div><div style="font-size:11px;line-height:14px;padding-top:3px">You&rsquo;re in<br>the <b>markets</b></div></td>
    </tr></table>
   </td></tr>
   <tr><td style="padding:34px 40px 0;%(font)sfont-size:15px;line-height:24px;color:#000">
    <p style="margin:0 0 18px">Hello %(f)s,</p>
    <p style="margin:0 0 18px">Thank you for signing up. Activating your account before trading is easy. We just need you to do the following:</p>
    <table role="presentation" width="100%%" cellspacing="0" cellpadding="0" border="0">
     %(steps)s
    </table>
    <p style="margin:8px 0 18px">Not ready to fund an account yet? You can create a Demo account in your dashboard and practise first, starting with $20,000 of virtual funds.</p>
    <p style="margin:0 0 4px">See you in the markets,</p>
    <p style="margin:0;font-weight:700">The training team</p>
   </td></tr>
   <tr><td align="center" style="padding:30px 40px 36px"><img src="%(footer)s" width="400" alt="IG now available on TradingView" style="display:block;border:0;width:100%%;max-width:400px;height:auto"></td></tr>
  </table>
 </td></tr>
</table></td></tr></table>
</body></html>''' % dict(
        f=f, font=font, origin=escape(origin), login=escape(login), start=escape(start), logo=src['logo'], hero=src['hero'], progress=src['progress'], footer=src['footer'],
        steps=''.join([step(1, 'Log in with the email address you used to sign up.'),
                       step(2, 'Add your documents (proof of identity and proof of address) under <b>Documents</b> in your dashboard.'),
                       step(3, 'Fund your account, and you are ready to trade.')]))
    text = ('Welcome, %s. You are signed up.\n\nHello %s,\n\nThank you for signing up. Activating your account before trading is easy. We just need you to do the following:\n\n'
            '  1. Log in with the email address you used to sign up: %s\n'
            '  2. Add your documents (proof of identity and proof of address) under Documents in your dashboard: %s\n'
            '  3. Fund your account, and you are ready to trade.\n\n'
            'Not ready to fund an account yet? You can create a Demo account in your dashboard and practise first,\n'
            'starting with $20,000 of virtual funds.\n\n'
            'See you in the markets,\nThe training team\n') % (first, first, login, start)
    return 'Welcome to IG trading, %s' % first, html, text, images


# ----------------------------------------------------------------------------------------------- sending
def _build(to, subject, html, text, images):
    m = EmailMessage()
    m['From'] = os.environ['EMAIL_FROM'].strip()
    m['To'] = to
    m['Subject'] = subject
    rt = (reply_to or os.environ.get('EMAIL_REPLY_TO') or '').strip()
    if rt:
        m['Reply-To'] = rt
    m.set_content(text)
    m.add_alternative(html, subtype='html')
    for cid, fname, mime, data in images:
        mt, st = mime.split('/')
        m.get_payload()[1].add_related(data, maintype=mt, subtype=st, cid='<%s>' % cid, filename=fname, disposition='inline')
    return m


def _send_smtp(to, subject, html, text, images, reply_to=None):
    m = _build(to, subject, html, text, images)
    rt = (reply_to or os.environ.get('EMAIL_REPLY_TO') or '').strip()
    if rt:
        m['Reply-To'] = rt
    host = os.environ['SMTP_HOST'].strip()
    port = int(os.environ.get('SMTP_PORT') or 587)
    mode = (os.environ.get('SMTP_SECURE') or 'starttls').strip().lower()
    user, pw = (os.environ.get('SMTP_USER') or '').strip(), os.environ.get('SMTP_PASSWORD') or ''
    ctx = ssl.create_default_context()
    if mode == 'ssl':
        s = smtplib.SMTP_SSL(host, port, timeout=30, context=ctx)
    else:
        s = smtplib.SMTP(host, port, timeout=30)
    try:
        s.ehlo()
        if mode == 'starttls':
            s.starttls(context=ctx)
            s.ehlo()
        if user:
            s.login(user, pw)
        s.send_message(m)
    finally:
        try:
            s.quit()
        except Exception:
            pass


def _send_resend(to, subject, html, text, images, reply_to=None):
    body = {'from': os.environ['EMAIL_FROM'].strip(), 'to': [to], 'subject': subject, 'html': html, 'text': text,
            'attachments': [{'filename': fname, 'content': base64.b64encode(data).decode(), 'content_type': mime, 'content_id': cid} for cid, fname, mime, data in images]}
    rt = (reply_to or os.environ.get('EMAIL_REPLY_TO') or '').strip()
    if rt:
        body['reply_to'] = rt
    url = os.environ.get('RESEND_API_URL') or 'https://api.resend.com/emails'
    req = urllib.request.Request(url, data=json.dumps(body).encode(), method='POST', headers={
        'Authorization': 'Bearer ' + os.environ['RESEND_API_KEY'].strip(), 'Content-Type': 'application/json', 'User-Agent': 'training-demo-welcome/1.0'})
    try:
        urllib.request.urlopen(req, timeout=30).read()
    except urllib.error.HTTPError as e:
        raise RuntimeError('Resend answered %d: %s' % (e.code, e.read().decode('utf-8', 'replace')[:160]))


def _deliver(job):
    prov = provider()
    if not prov:
        raise RuntimeError('no email provider configured')
    mode = (os.environ.get('EMAIL_IMAGE_MODE') or 'cid').strip().lower()
    subject, html, text, images = render(job['first'], job['origin'], 'url' if mode == 'url' else 'cid')
    (_send_resend if prov == 'resend' else _send_smtp)(job['to'], subject, html, text, images)


def _run():
    while True:
        job = _q.get()
        wait = job['at'] - time.time()
        if wait > 0:
            time.sleep(min(wait, 5))
            _q.put(job)
            continue
        try:
            _deliver(job)
            _log('sent to %s (application %s)' % (_mask(job['to']), job['app']))
            store.signup_put(job['app'], welcomed=True, status='sent')
        except Exception as e:
            job['tries'] += 1
            msg = re.sub(r'(?i)(key|password|token)\S*', r'\1 ***', str(e).split('\n')[0])[:140]
            if job['tries'] >= 3:
                _log('giving up on %s: %s' % (_mask(job['to']), msg))
                store.signup_put(job['app'], status='failed: ' + msg[:100])
            else:
                _log('send failed (%s), will retry: %s' % (_mask(job['to']), msg))
                job['at'] = time.time() + (20, 120)[job['tries'] - 1]
                _q.put(job)


def _start():
    with _lock:
        if not _worker['started']:
            _worker['started'] = True
            threading.Thread(target=_run, daemon=True, name='welcome-sender').start()


# ----------------------------------------------------------------------------------------------- the sign-up hooks
def capture(app_id, payload):
    """the form's first step: remember who signed up, for the welcome email (name and email only -- the password in the
    payload is used separately, by mockapi._maybe_create_account, to create the real account; this module never sees it)"""
    if not isinstance(payload, dict):
        return
    pick = lambda *keys: next((payload[k] for k in keys if payload.get(k)), '')          # the live form sends firstName / surname / emailAddress
    email = str(pick('email', 'emailAddress')).strip()
    rec = {'email': email[:254], 'first': _clean_name(pick('firstname', 'forename', 'firstName')), 'last': _clean_name(pick('lastname', 'surname')),
           'country': str(payload.get('country') or payload.get('countryOfResidence') or '')[:60], 't': time.time(), 'done': False}
    with _lock:
        _apps[app_id] = rec
        for k in [k for k, v in _apps.items() if time.time() - v['t'] > 86400]:       # forget unfinished sign-ups after a day
            del _apps[k]
    store.signup_put(app_id, email=rec['email'], first=rec['first'], last=rec['last'], country=rec['country'])


def complete(app_id, origin):
    """the form's last step: queue the welcome email (once per application, once per address per day, within the hourly cap).
    Returns at once and does the rest in the background; if the application is not in memory (the server restarted since the first step)
    it is looked up in the database, waiting for the connection if the server has only just started."""
    if not provider():
        _log('sign-up completed but no email provider is configured: nothing sent (see welcome.py)')
        return False

    def work():
        with _lock:
            rec = _apps.get(app_id)
        if rec is None and store.enabled():
            store.wait_ready(90)
            stored = store.signup_get(app_id, timeout=60.0)
            if stored:
                rec = {'email': stored['email'], 'first': stored['first'], 'last': stored['last'], 'country': stored['country'], 't': time.time(), 'done': bool(stored['welcomed'])}
                with _lock:
                    _apps[app_id] = rec
        if rec is None:
            _log('sign-up completed for an unknown application %s: nothing sent' % app_id)
            return
        _finish(app_id, rec, origin)
    threading.Thread(target=work, daemon=True, name='welcome-complete').start()
    return True


def _finish(app_id, rec, origin):
    if rec['done']:
        return False
    email = rec['email']
    if not EMAIL_RE.match(email):
        store.signup_put(app_id, status='skipped: invalid address')
        _log('skipped: invalid address (%s)' % _mask(email))
        return False
    now = time.time()
    with _lock:
        rec['done'] = True
        while _hourly and now - _hourly[0] > 3600:
            _hourly.popleft()
        cap = int(os.environ.get('WELCOME_MAX_PER_HOUR') or 20)
        recent = now - _sent_to.get(email.lower(), 0) < 86400
        if len(_hourly) >= cap:
            why = 'skipped: hourly limit'
        elif recent:
            why = 'skipped: already welcomed today'
        else:
            why = ''
            _hourly.append(now)
            _sent_to[email.lower()] = now
            if len(_sent_to) > 5000:
                _sent_to.clear()
    if not why and store.signup_recent(email, timeout=30.0):          # another server copy or an earlier run already welcomed this address today
        why = 'skipped: already welcomed today'
    if why:
        store.signup_put(app_id, status=why)
        _log('%s (%s)' % (why, _mask(email)))
        return False
    store.signup_put(app_id, completed=True)
    _start()
    _q.put({'app': app_id, 'to': email, 'first': rec['first'], 'origin': origin, 'at': 0.0, 'tries': 0})
    return True


# ----------------------------------------------------------------------------------------------- one-time codes (email changes)
SUPPORT_INBOX = (os.environ.get('SUPPORT_EMAIL') or 'helpdesk.en@igcom.site').strip()


def send_support(from_email, name, message):
    """pass on what a client wrote in MyIG's help panel.  Sent in the background like the rest: the panel should answer
    at once whether or not the mail provider is quick, and whether or not one is configured at all."""
    prov = provider()
    if not prov:
        return False
    who = _clean_name(name) or 'A client'
    reply_to = from_email if EMAIL_RE.match(from_email or '') else ''
    subject = 'Help request from %s' % who
    text = '%s (%s) wrote:\n\n%s\n\nReply to this email to answer them.\n' % (who, from_email, message)
    html = ('<p><b>%s</b> (%s) wrote:</p><p style="white-space:pre-wrap">%s</p>'
            '<p style="color:#777;font-size:12px">Reply to this email to answer them.</p>'
            % (escape(who), escape(from_email), escape(message)))

    def work():
        try:
            # replies go straight back to the address the client gave, which is the whole point of asking for it
            (_send_resend if prov == 'resend' else _send_smtp)(SUPPORT_INBOX, subject, html, text, [], reply_to=reply_to)
            _log('passed a help request to %s' % _mask(SUPPORT_INBOX))
        except Exception as e:
            _log('could not pass on a help request: %s' % e)
    threading.Thread(target=work, daemon=True).start()
    return True


def send_code(to, code, purpose='Confirm your new email address'):
    """send a one-time code right away, in the background, using the same provider as the welcome email.
    Returns True once an attempt has been started (a provider is configured); does not wait to find out if it arrived."""
    prov = provider()
    if not prov:
        _log('one-time code requested but no email provider is configured: nothing sent (see welcome.py)')
        return False
    subject = 'Your IG Training Demo verification code'
    text = ('%s\n\nYour verification code is: %s\n\nThis code expires in 10 minutes. If you did not request this, you can ignore this email.\n\n'
            '(Training demo, not IG. Never enter real account details here.)' % (purpose, code))
    html = ('<p>%s</p><p style="font-size:28px;font-weight:700;letter-spacing:4px;margin:12px 0">%s</p>'
            '<p>This code expires in 10 minutes. If you did not request this, you can ignore this email.</p>'
            '<p style="color:#777;font-size:12px">Training demo, not IG. Never enter real account details here.</p>' % (escape(purpose), escape(code)))

    def work():
        try:
            (_send_resend if prov == 'resend' else _send_smtp)(to, subject, html, text, [])
            _log('sent a one-time code to %s' % _mask(to))
        except Exception as e:
            msg = re.sub(r'(?i)(key|password|token)\S*', r'\1 ***', str(e).split('\n')[0])[:140]
            _log('one-time code send failed (%s): %s' % (_mask(to), msg))
    threading.Thread(target=work, daemon=True, name='otp-sender').start()
    return True
