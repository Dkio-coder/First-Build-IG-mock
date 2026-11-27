"""Recover complete entries from a truncated/corrupt HAR. usage: salvage.py in.har out.har"""
import json,sys,re
s=open(sys.argv[1],encoding='utf-8').read()
i=s.index('"entries"'); i=s.index('[',i)+1
d=json.JSONDecoder(); es=[]; ws=re.compile(r'\s*,?\s*')
while True:
    i=ws.match(s,i).end()
    if i>=len(s) or s[i]!='{': break
    try: o,i=d.raw_decode(s,i)
    except Exception: break
    es.append(o)
json.dump({'log':{'entries':es}},open(sys.argv[2],'w'))
print(len(es),'entries recovered')
