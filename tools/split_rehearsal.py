"""Rehearse the Vercel + Railway split on this machine (a stand-in for Vercel, not part of the deployment).

  python3 tools/split_rehearsal.py [dist_dir] [backend_url] [port]      defaults: dist  http://localhost:8080  8081

It behaves like Vercel with the rewrite in vercel.json: a file that exists in dist/ is served from there, everything else is forwarded to the
backend with X-Forwarded-Host / X-Forwarded-Proto set.  Start the backend with PUBLIC_ORIGIN set to the address you will open, for example
PUBLIC_ORIGIN=http://splittest.localhost:8081 ./serve.sh, build with the same PUBLIC_ORIGIN, then open http://splittest.localhost:8081/en/ (browsers
resolve *.localhost to this machine).  Prints a line per request: STATIC (from dist) or PROXY (to the backend).
"""
import http.client
import http.server
import mimetypes
import os
import socketserver
import sys
from urllib.parse import urlparse

DIST = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else 'dist')
BACK = urlparse(sys.argv[2] if len(sys.argv) > 2 else 'http://localhost:8080')
PORT = int(sys.argv[3]) if len(sys.argv) > 3 else 8081
HOP = {'connection', 'keep-alive', 'proxy-authenticate', 'proxy-authorization', 'te', 'trailers', 'transfer-encoding', 'upgrade', 'content-length'}
mimetypes.add_type('image/webp', '.webp'); mimetypes.add_type('text/javascript', '.mjs')


class H(http.server.BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def log_message(self, *a):
        pass

    def _static(self):
        p = self.path.split('?')[0].split('#')[0]
        fs = os.path.normpath(os.path.join(DIST, p.lstrip('/')))
        if not fs.startswith(DIST):
            return None
        if os.path.isdir(fs):
            if not p.endswith('/'):
                return None                                   # the backend decides (it redirects directories to their trailing slash)
            fs = os.path.join(fs, 'index.html')
        return fs if os.path.isfile(fs) else None

    def _go(self):
        fs = self._static() if self.command in ('GET', 'HEAD') else None
        if fs:
            data = open(fs, 'rb').read()
            self.send_response(200)
            self.send_header('Content-Type', mimetypes.guess_type(fs)[0] or 'application/octet-stream')
            self.send_header('Content-Length', str(len(data)))
            self.end_headers()
            if self.command != 'HEAD':
                self.wfile.write(data)
            sys.stderr.write('STATIC %s\n' % self.path[:110])
            return
        body = self.rfile.read(int(self.headers.get('Content-Length') or 0)) if self.headers.get('Content-Length') else None
        hdr = {k: v for k, v in self.headers.items() if k.lower() not in HOP and k.lower() != 'host'}
        hdr['Host'] = BACK.netloc
        hdr['X-Forwarded-Host'] = self.headers.get('Host', '')
        hdr['X-Forwarded-Proto'] = 'http'
        c = http.client.HTTPConnection(BACK.hostname, BACK.port, timeout=60)
        c.request(self.command, self.path, body=body, headers=hdr)
        r = c.getresponse()
        data = r.read()
        self.send_response(r.status)
        for k, v in r.getheaders():
            if k.lower() not in HOP:
                self.send_header(k, v)
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(data)
        sys.stderr.write('PROXY  %s %s -> %d\n' % (self.command, self.path[:100], r.status))

    do_GET = do_POST = do_PUT = do_DELETE = do_HEAD = do_OPTIONS = _go


class S(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


if __name__ == '__main__':
    sys.stderr.write('rehearsal on http://localhost:%d  (static: %s | backend: %s)\n' % (PORT, DIST, BACK.geturl()))
    S(('', PORT), H).serve_forever()
