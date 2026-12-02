"""Builds site/_not-mirrored.html from a captured page: real header + footer, placeholder content."""
import re
s=open('site/en/about-us/index.html',encoding='utf-8').read()
hdr_end=s.index('wrapper-header')
start=s.index('<div class="container responsivegrid">',hdr_end)
end=s.index('<div class="footer__wrapper')
end=s.rfind('<div',0,end) if False else end
msg='''<div style="max-width:720px;margin:80px auto;padding:0 20px;font-family:inherit;text-align:center">
<h1 style="font-size:32px;margin-bottom:16px">This page isn't part of the mirror yet</h1>
<p style="font-size:18px;margin-bottom:8px">You asked for <code id="nm-path"></code></p>
<p style="margin-bottom:28px">It wasn't captured in the HAR files, so there is nothing to show here.</p>
<p><a href="/en/" style="margin:0 12px">Home</a><a href="/en/demo-account/" style="margin:0 12px">Demo account</a><a href="/en/trading-platforms/" style="margin:0 12px">Platforms</a><a href="/en/help-and-support/" style="margin:0 12px">Help</a></p>
</div><script>document.getElementById('nm-path').textContent=location.pathname</script>'''
t=s[:start]+msg+s[end:]
t=re.sub(r'<title>.*?</title>',"<title>Page not mirrored | IG</title>",t,count=1,flags=re.S)
open('site/_not-mirrored.html','w',encoding='utf-8').write(t)
print('built',len(t))
