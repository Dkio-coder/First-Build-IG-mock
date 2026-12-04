"""Build the front end for Vercel: copies site/ into dist/ (the folder Vercel serves) after preparing the files that serve.py would adjust at serve time.

Vercel serves a file from dist/ if it exists; every other request is forwarded to the Railway backend by the rewrite in vercel.json
(the data calls, the pages that need the server's logic, and anything left out of dist/).

  Set in Vercel:  PUBLIC_ORIGIN = https://your-app.vercel.app   (falls back to Vercel's own address variables)
  Optional:       VERCEL_BUDGET_MB (default 85)  upload budget; Hobby projects allow about 100 MB, so the smallest files go first and the rest
                  is simply served by Railway.

What is prepared (mirrors serve.py, keep the two in step):
  * the platform's hostname tables and API address are pointed at PUBLIC_ORIGIN instead of 'localhost' (serve.py `_rehost`)
  * the 'Internal training demo' label is added to every HTML page (serve.py DEMO_BADGE), except pages that load inside frames
What is never put in dist/ (the server must answer these):
  * /web-platform/ (it checks which account was opened), the MyIG app (/en/myig/...), and files without an extension (their type is set by serve.py)
"""
import os
import re
import shutil
import sys
from urllib.parse import quote

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, 'site')
DST = os.path.join(ROOT, 'dist')

BADGE = (b'<div id="mirror-demo-badge" style="position:fixed;left:50%;bottom:6px;transform:translateX(-50%);z-index:2147483000;'
         b'background:rgba(17,17,17,.82);color:#fff;font:600 11px/1 system-ui,sans-serif;padding:5px 10px;border-radius:12px;'
         b'pointer-events:none;letter-spacing:.2px;white-space:nowrap">Internal training demo \xe2\x80\x94 unofficial copy, not IG</div>')
NO_BADGE = ('/onboarding-form', '/_ext/', '/fe-cob', '/roadblocks')               # pages that load inside frames
# kept in step with serve.py's _no_tags, including why the real tag-manager container has to go
NO_TAGS = ((b'https://www.googletagmanager.com/gtm.js?id=', b'/_ext/mirror.local/no-tags.js?id='),
           (b'https://www.googletagmanager.com/ns.html?id=', b'about:blank#'))
REHOST = re.compile(r'^/web-platform/(index\.html|assets/(import-map-loader|vendor)-[0-9a-f]+\.js)$')
SERVER_ONLY = re.compile(r'^/(web-platform/index\.html|en/myig/.*\.html|_not-mirrored\.html|404\.html|vercel\.json)$')


def origin():
    o = (re.split(r'[,\s]+', (os.environ.get('PUBLIC_ORIGIN') or '').strip()) or [''])[0].rstrip('/')       # one address; if a list is given, the first
    if not o:
        host = os.environ.get('VERCEL_PROJECT_PRODUCTION_URL') or os.environ.get('VERCEL_URL') or ''
        o = ('https://' + host) if host else ''
    if not o.startswith(('http://', 'https://')):
        sys.exit('PUBLIC_ORIGIN is not set (for example https://your-app.vercel.app): the platform needs to know the address visitors use.')
    return o


# kept in step with serve.py's _rehost, including _ENV_HOSTS and why they have to go
ENV_HOSTS = (b'https%3A%2F%2Fdemo-deal.ig.com', b'https%3A%2F%2Fweb-deal.ig.com', b'https%3A%2F%2Fnet-deal.ig.com')


def rehost(data, o):
    scheme, host = o.split('://', 1)
    name = host.split(':')[0]
    here = quote(o, safe='').encode()
    data = data.replace(b'"localhost":', ('"%s":' % name).encode()).replace(b'http%3A%2F%2Flocalhost%3A8080', here)
    for h in ENV_HOSTS:
        data = data.replace(h, here)
    return data


def main():
    o = origin()
    budget = int(float(os.environ.get('VERCEL_BUDGET_MB', '85')) * 1024 * 1024)
    if not os.path.isdir(SRC):
        sys.exit('site/ not found')
    files = []
    for d, _, fs in os.walk(SRC):
        for f in fs:
            full = os.path.join(d, f)
            rel = '/' + os.path.relpath(full, SRC).replace(os.sep, '/')
            if '.' not in f or f.startswith('.') or SERVER_ONLY.match(rel):
                continue
            files.append((os.path.getsize(full), rel, full))
    files.sort()                                                                      # smallest first: the most requests served per megabyte
    if os.path.isdir(DST):
        shutil.rmtree(DST)
    used = n = skipped = badged = rehosted = 0
    for size, rel, full in files:
        if used + size > budget:
            skipped += 1
            continue
        out = os.path.join(DST, rel.lstrip('/'))
        os.makedirs(os.path.dirname(out), exist_ok=True)
        if rel.endswith('.html') or REHOST.match(rel):
            data = open(full, 'rb').read()
            if REHOST.match(rel):
                data = rehost(data, o); rehosted += 1
            if rel.endswith('.html') and not rel.startswith(NO_BADGE):
                for a, b in NO_TAGS:
                    data = data.replace(a, b)
                i = data.rfind(b'</body>')
                data = data[:i] + BADGE + data[i:] if i >= 0 else data + BADGE
                badged += 1
            open(out, 'wb').write(data)
            used += len(data)
        else:
            shutil.copyfile(full, out)
            used += size
        n += 1
    print('dist/: %d files, %.1f MB (budget %.0f MB) | %d left to the backend because of the budget | %d pages labelled | %d platform files pointed at %s'
          % (n, used / 1048576, budget / 1048576, skipped, badged, rehosted, o))
    if rehosted < 2:
        print('warning: expected 2 platform bundles to re-point, found %d (over the budget? raise VERCEL_BUDGET_MB; the server re-points them itself when it serves them)' % rehosted)


if __name__ == '__main__':
    main()
