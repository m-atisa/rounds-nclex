"""Measures a finished episode the way a listener would notice it: pace, dead air, odd gaps, voice drift, monotone delivery, level jumps, misreadings.
listen.py <key>  -> report + look/<key>.png"""
import sys,json,os,subprocess,numpy as np,soundfile as sf,librosa
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
H=os.path.dirname(os.path.abspath(__file__)); os.chdir(H); os.makedirs('look',exist_ok=True)
for k in sys.argv[1:]:
    d=json.load(open(f'audio/{k}.json')); w='_l.wav'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'audio/{k}.m4a','-ac','1','-ar','22050',w],check=True); a,sr=sf.read(w,dtype='float32')
    hop=256; rms=librosa.feature.rms(y=a,frame_length=1024,hop_length=hop)[0]; tm=np.arange(len(rms))*hop/sr; q=rms<0.008
    f0=librosa.yin(a,fmin=60,fmax=400,sr=sr,frame_length=2048,hop_length=hop)[:len(rms)]
    gaps=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if tm[min(j,len(tm)-1)]-tm[i]>0.9: gaps.append((round(float(tm[i]),1),round(float(tm[min(j,len(tm)-1)]-tm[i]),2)))
            i=j
        else: i+=1
    asks=[(x['t'],x['resume']) for x in d['asks']]; odd=[g for g in gaps if not any(t-1<=g[0]<=r+.5 for t,r in asks)]
    rows=[]
    for l in d['lines']:
        m=(tm>=l['t'])&(tm<l['e']); v=m&~q; n=len(l['x'].split()); dur=l['e']-l['t']
        if v.sum()<10: rows.append((l,0,0,0,n/max(dur,.1)*60)); continue
        p=f0[v]; p=p[(p>65)&(p<380)]; rows.append((l,float(np.median(p)),float(12*np.std(np.log2(p/np.median(p)))),float(20*np.log10(rms[v].mean()+1e-6)),n/max(dur,.1)*60))
    print(f"== {k} {d['dur']/60:.1f} min, {sum(len(l['x'].split()) for l in d['lines'])} words, overall {sum(len(l['x'].split()) for l in d['lines'])/(d['dur']/60):.0f} wpm")
    for h in 'NT':
        R=[r for r in rows if r[0]['s']==h and r[1]]; P=np.array([r[1] for r in R]); print(f"  {h}: pitch {np.median(P):.0f} Hz (line spread {P.std():.0f}), expressiveness {np.mean([r[2] for r in R]):.1f} st, level {np.mean([r[3] for r in R]):.1f} dB (spread {np.std([r[3] for r in R]):.1f}), pace {np.median([r[4] for r in R]):.0f} wpm")
        for r in R:
            z=(r[1]-np.median(P))/max(1,P.std())
            if abs(z)>3 or r[4]>250 or (r[4]<95 and len(r[0]['x'].split())>6): print(f"     odd line {r[0]['t']}s pitch {r[1]:.0f} pace {r[4]:.0f}: {r[0]['x'][:70]}")
    turn=[round(d['lines'][i+1]['t']-d['lines'][i]['e'],2) for i in range(len(d['lines'])-1)]
    print('  dead air >0.9s outside questions:',odd); print('  clips to check:',json.load(open(f'logs/{k}.json')))
    fig,ax=plt.subplots(2,1,figsize=(18,6),sharex=True); ax[0].plot(tm,rms,lw=.4); ax[1].scatter([l['t'] for l,*_ in rows],[r[1] for r in rows],c=['tab:green' if l['s']=='N' else 'tab:orange' for l,*_ in rows],s=14); ax[1].set_ylabel('pitch Hz')
    for t,r in asks: ax[0].axvspan(t,r,color='gold',alpha=.5)
    plt.tight_layout(); plt.savefig(f'look/{k}.png',dpi=70); plt.close()
