"""Reads medical words aloud in a sentence and shows what a listener hears. words.py "word" "word=respelling" ..."""
import sys,render as R,soundfile as sf
s=R.Studio()
for w in sys.argv[1:]:
    w,_,r=w.partition('='); o=[]
    for h,seed in (('N',11),('T',12)):
        a=s.gen(R.say(f"The next word is {r or w}. We say {r or w} a lot on this unit."),h,seed); sf.write('_w.wav',a,R.SR); o.append(s.stt.generate('_w.wav',language='en').text.strip())
    print(w,'|',r,'|',' || '.join(o),flush=True)
