"""Build redirects.json: every internal link whose target page is not mirrored -> the mirrored page that covers it.
Rules (first match wins): 1) explicit topic aliases  2) language prefixes (/zh /cn /latam ...) -> English equivalent
3) nearest mirrored ancestor section (/en/<section>/...)  4) slug similarity to a mirrored page.
usage: build_redirects.py   (reads site/, writes redirects.json, prints what is still unresolved)"""
import re,glob,os,json,sys,collections
from urllib.parse import unquote
SITE='/home/believe/ig-new/site'; OUT='/home/believe/ig-new/redirects.json'
def exists(path):
    fs=SITE+unquote(path)
    return os.path.isfile(fs) or os.path.isfile(os.path.join(fs,'index.html'))
def is_page(p): return exists(p)
# ---- 1) explicit topic aliases: a missing page whose topic is covered by a mirrored page ----
ALIAS={
 '/en/lost-details':'/en/login','/en/bitcoin-btc':'/en/cryptocurrency-trading','/en/bitcoin-btc/how-to-trade-bitcoin':'/en/cryptocurrency-trading','/en/litecoin-trading':'/en/cryptocurrency-trading','/en/esg-trading':'/en/thematic-basket','/en/complaints':'/en/terms-and-agreements',
 '/en/contact-us':'/en/help-and-support','/en/fund-your-account':'/en/help-and-support',
 '/en/privacy':'/en/terms-and-agreements','/en/cookies':'/en/terms-and-agreements','/en/client-vulnerability':'/en/terms-and-agreements',
 '/en/cryptocurrency-data':'/en/cryptocurrency-trading','/en/bonds':'/en/other-markets','/en/etfs':'/en/other-markets',
 '/en/ig-financial-markets/market-data':'/en/market-data','/ig-financial-markets/market-data':'/en/market-data',
 '/en/refer-a-friend-terms-and-conditions':'/en/site-terms-and-conditions','/en/welcome-rebate-terms-and-conditions':'/en/site-terms-and-conditions',
 '/en/listed-options-futures':'/en/futures-trading','/en/pricing-execution':'/en/best-execution','/myig/goto/demo_to_live':'/en/application-form','/forms/application-form-new':'/en/application-form',
}
# section prefixes that map onto a mirrored section when the exact page is missing (instrument pages, articles, profiles, tags)
SECTION_ALIAS=[('/en/ig-academy','/en/learn-to-trade/ig-academy'),('/services/about-ig','/en/about-us'),('/ig-financial-markets/market-data','/en/market-data'),('/other-markets/cryptocurrency','/en/cryptocurrency-trading'),
 ('/en/trading-opportunities','/en/trading-strategies'),('/en/markets/','/en/cryptocurrency-trading'),('/en/trading-sectors','/en/markets-to-trade'),
 ('/en/rates-data','/en/trading-interest-rates'),('/en/proof-of-identity','/en/help-and-support'),('/en/profile/','/en/news-and-trade-ideas'),('/content/igcom/','/en/news-and-trade-ideas'),('/en/tag/','/en/news-and-trade-ideas'),
 ('/en/oil','/en/commodities'),('/en/gold','/en/commodities'),('/en/stocks','/en/shares'),('/en/etf','/en/other-markets'),
 ('/en/bonds/','/en/other-markets'),('/en/market-data','/en/market-data')]
# ---- 2) languages ----
LANG={'zh':'en','cn':'en','latam':'en','jp':'en','de':'en','fr':'en','es':'en','it':'en','sg':'en','au':'en','uk':'en'}
LATAM={'opciones':'/en/options-trading','trading-de-criptomonedas':'/en/cryptocurrency-trading','glosario-trading':'/en/glossary-trading-terms',
       'otros-mercados':'/en/other-markets','nuestros-costos':'/en/charges','servicios-premium-trading':'/en/premium-services',
       'proteccion-dinero-cliente':'/en/client-money-protection','programa-recomendar-amigo':'/en/refer-a-friend','promocion-bienvenida':'/en/welcome-rebate',
       'trading-con-volatilidad':'/en/volatility-trading','trading-en-horario-ampliado':'/en/out-of-hours-trading','mercados-para-invertir':'/en/markets-to-trade',
       'ideas-de-trading-y-noticias':'/en/news-and-trade-ideas','herramienta-analisis-trading':'/en/trade-analytics-tool','webinarios-de-trading':'/en/seminars-and-webinars',
       'terminos-y-condiciones':'/en/terms-and-agreements','terminos-y-condiciones-web':'/en/site-terms-and-conditions','tamanos-minimos-operativa-reducidos':'/en/reduced-minimums',
       'trading-platform-metatrader':'/en/trading-platforms/metatrader-4','trading-platform-devices':'/en/trading-platforms/trading-apps','market-news-and-analysis':'/en/news-and-trade-ideas',
       'introduction-programme':'/en/marketing-partnership/introducing-partners','plataformas-trading':'/en/trading-platforms','sobre-ig':'/en/about-us','colaboracion-marketing':'/en/marketing-partnership',
       'trading-platforms':'/en/trading-platforms','about-ig':'/en/about-us','market-data':'/en/market-data'}
mirrored=sorted(p[len(SITE):].rsplit('/index.html',1)[0] for p in glob.glob(SITE+'/en/**/index.html',recursive=True)
                if '/_ext/' not in p and '/onboarding-form/' not in p and '/_next/' not in p and '/_dbg' not in p and '/myig/' not in p)
mirrored=[m for m in mirrored if m.count('/')>=2 and not m.startswith('/en/help-and-support/articles')]+['/en/help-and-support']
def toks(s): return set(t for t in re.split(r'[^a-z0-9]+',s.lower()) if t and t not in ('en','and','the','of','to','how','what','is','a','trading','your','for'))
def resolve(path):
    if path in ALIAS: return ALIAS[path]
    for pre,dst in SECTION_ALIAS:
        if path.startswith(pre): return dst
    segs=path.strip('/').split('/')
    if segs[0] in LANG and segs[0]!='en':
        rest=segs[1:]
        cand='/en/'+'/'.join(rest) if rest else '/en'
        if is_page(cand): return cand                       # same page exists in English
        if len(rest)==1 and rest[0] in LATAM: return LATAM[rest[0]]
        return resolve(cand) or '/en/'
    # 3) nearest mirrored ancestor, at least /en/<section>
    for i in range(len(segs)-1,1,-1):
        anc='/'+'/'.join(segs[:i])
        if is_page(anc) and anc.count('/')>=2: return anc
    if segs[0] in LANG: return '/en/'
    # 4) slug similarity
    t=toks(segs[-1]); best=(0,None)
    for m in mirrored:
        mt=toks(m.rsplit('/',1)[-1]); 
        if not mt or not t: continue
        s=len(t&mt)/len(t|mt)
        if s>best[0]: best=(s,m)
    if best[0]>=0.34: return best[1]
    return None
def missing_targets():
    out=collections.defaultdict(lambda:collections.Counter())
    pages=[p for p in glob.glob(SITE+'/**/index.html',recursive=True) if '/_ext/' not in p and '/onboarding-form/' not in p and '/_next/' not in p]
    for p in pages:
        h=open(p,encoding='utf-8',errors='replace').read()
        for m in re.finditer(r'<a\b[^>]*?href="([^"]*)"[^>]*>(.*?)</a>',h,re.S):
            href=m.group(1).replace('&amp;','&')
            if not href.startswith('/') or href.startswith('//') or re.search(r'\.(png|jpe?g|svg|webp|gif|pdf|css|js|ico|woff2?|json|xml|txt)(\?|$)',href): continue
            key=href.split('#')[0].split('?')[0].rstrip('/') or '/'
            if not exists(key) and key!='/': out[key][re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',m.group(2))).strip()[:40]]+=1
    return out
if __name__=='__main__':
    miss=missing_targets(); red={}; left=[]
    for k in miss:
        r=resolve(k)
        if r and r!=k and (is_page(r) or r in('/en/',)): red[k]=r
        else: left.append((sum(miss[k].values()),k,miss[k].most_common(1)[0][0]))
    # long-lived entries from earlier hand-written redirects are kept in serve.py; this file is additive
    json.dump(red,open(OUT,'w'),indent=0,sort_keys=True)
    print('missing targets:',len(miss),'| redirected:',len(red),'| unresolved:',len(left))
    tgt=collections.Counter(red.values()); print('top destinations:',tgt.most_common(8))
    for n,k,t in sorted(left,reverse=True)[:25]: print('  unresolved',n,k,'|',t)
