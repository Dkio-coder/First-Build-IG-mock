"""Download each news source's own icon once, into site/assets/news-icons/<slug>.<ext>, so the pages never load icons from those sites.
usage: fetch_news_icons.py   (sources are read from newssvc.NEWS_FEEDS; extra sources can be added to HOMES below)"""
import os, re, sys, urllib.request, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import newssvc
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'site', 'assets', 'news-icons')
HOMES = {'CNBC Markets': 'https://www.cnbc.com/', 'MarketWatch': 'https://www.marketwatch.com/', 'BBC Business': 'https://www.bbc.co.uk/news/business',
         'ForexLive': 'https://www.forexlive.com/', 'Cointelegraph': 'https://cointelegraph.com/', 'EIA Today in Energy': 'https://www.eia.gov/todayinenergy/',
         'SCMP Business': 'https://www.scmp.com/business',
         'FXStreet': 'https://www.fxstreet.com/', 'FXStreet Analysis': 'https://www.fxstreet.com/', 'Investing.com Forex': 'https://www.investing.com/'}
UA = {'User-Agent': 'Mozilla/5.0 (training-demo-icon-fetch)'}
def get(url, timeout=12):
    r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout)
    return r.read(400000), (r.headers.get('Content-Type') or '').split(';')[0]
def candidates(home):
    try: html = get(home)[0].decode('utf-8', 'replace')
    except Exception: return [urllib.parse.urljoin(home, '/apple-touch-icon.png'), urllib.parse.urljoin(home, '/favicon.ico')]     # home page refused: try the usual icon paths
    out = []
    for m in re.finditer(r'<link\b[^>]*>', html, re.I):
        tag = m.group(0); rel = re.search(r'rel=["\']([^"\']+)', tag, re.I); href = re.search(r'href=["\']([^"\']+)', tag, re.I)
        if not rel or not href or 'icon' not in rel.group(1).lower(): continue
        sz = re.search(r'sizes=["\'](\d+)x\d+', tag, re.I); size = int(sz.group(1)) if sz else (180 if 'apple' in rel.group(1).lower() else 32)
        out.append((size, urllib.parse.urljoin(home, href.group(1))))
    out.sort(reverse=True); out.append((0, urllib.parse.urljoin(home, '/favicon.ico')))
    return [u for _, u in out]
for name, *_ in newssvc.NEWS_FEEDS:
    slug = newssvc.slug(name); done = False
    for url in candidates(HOMES.get(name, '')) if HOMES.get(name) else []:
        try:
            data, ctype = get(url)
            ext = {'image/png': 'png', 'image/x-icon': 'ico', 'image/vnd.microsoft.icon': 'ico', 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/svg+xml': 'svg'}.get(ctype)
            if not ext or len(data) < 100: continue
            for old in os.listdir(OUT):
                if old.rsplit('.', 1)[0] == slug: os.remove(os.path.join(OUT, old))
            open(os.path.join(OUT, slug + '.' + ext), 'wb').write(data); print('%-22s saved %s.%s (%d bytes) from %s' % (name, slug, ext, len(data), url[:70])); done = True; break
        except Exception as e:
            continue
    if not done: print('%-22s no icon downloaded (a lettered badge will be used)' % name)
