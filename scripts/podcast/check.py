import json,re,sys,os
here=os.path.dirname(os.path.abspath(__file__)); bad=0; EM=chr(8212)
for k in sys.argv[1:]:
    e=[]; w=0; pos=[]
    try: d=json.load(open(f'{here}/scripts/{k}.json')); L=json.load(open(f'{here}/lessons/{k}.json'))
    except Exception as x: print(k,'UNREADABLE',x); bad+=1; continue
    if d.get('lesson')!=k: e.append('lesson key wrong')
    parts={s['part'] for s in L['sections']}; S=d['segments']
    if not 5<=len(S)<=9: e.append(f'{len(S)} segments')
    if not d.get('title') or not d.get('blurb'): e.append('title or blurb missing')
    if EM in json.dumps(d,ensure_ascii=False): e.append('em dash somewhere')
    for i,s in enumerate(S):
        if parts and s.get('part') not in parts: e.append(f'seg {i}: part {s.get("part")} not in lesson')
        if not s.get('chapter'): e.append(f'seg {i}: no chapter')
        for j,l in enumerate(s['lines']):
            m=re.match(r'^([NT]): (.+)$',l,re.S)
            if not m: e.append(f'seg {i} line {j}: must start "N: " or "T: "'); continue
            t=m[2]; n=len(t.split()); w+=n
            if n>55: e.append(f'seg {i} line {j}: {n} words, split it')
            x=re.findall(r"[^A-Za-zéüï ,.?!'’-]",t)
            if x: e.append(f'seg {i} line {j}: not allowed {sorted(set(x))} in: {t[:60]}')
        a=s.get('ask')
        if a:
            if i==len(S)-1: e.append('ask in last segment')
            if not (a.get('q') and a.get('why') and 3<=len(a.get('options',[]))<=4 and 0<=a.get('answer',-1)<len(a['options'])): e.append(f'seg {i}: ask malformed')
            else: pos.append(a['answer'])
    lo=900 if k.startswith('dc__') else 1200
    if not lo<=w<=2250: e.append(f'{w} words')
    if not 3<=len(pos)<=5: e.append(f'{len(pos)} asks')
    if len(pos)>=3 and len(set(pos))==1: e.append('every right answer is in the same position')
    bad+=bool(e); print(k,'FIX' if e else 'OK',w,'words',len(pos),'asks')
    for x in e: print('   ',x)
sys.exit(bool(bad))
