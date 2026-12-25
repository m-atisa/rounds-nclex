"""Lists numbers said in a script that never appear in its lesson."""
import json,re,sys
from whisper_normalizer.english import EnglishTextNormalizer as E
n=E(); get=lambda t:set(re.findall(r'\d+(?:\.\d+)?',re.sub(r'(?<=\d),(?=\d{3})','',n(re.sub(r'(\d)[-/\u{2013}](\d)'.replace('\\u{2013}',chr(8211)),r'\1 \2',t.replace('-',' '))))))
for k in sys.argv[1:]:
    d=json.load(open(f'scripts/{k}.json')); raw=open(f'lessons/{k}.json').read(); L=get(raw)|set(re.findall(r'\d+(?:\.\d+)?',raw.replace(',','')))
    for i,s in enumerate(d['segments']):
        for l in s['lines']+([json.dumps(s['ask'],ensure_ascii=False)] if s.get('ask') else []):
            x=[v for v in get(l[3:]) if v not in L and v not in {'0','1','2','3','4','5','6'}]
            if x: print(k,i,x,'|',l[:230])
