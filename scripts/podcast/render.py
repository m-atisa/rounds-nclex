"""Records episodes: scripts/<key>.json -> audio/<key>.m4a + audio/<key>.json (timed transcript, chapters, questions).
Every clip is transcribed with Whisper and compared with the script; clips that differ are recorded again.
Usage: render.py [--once] [--limit N] [key ...]   Without keys: keeps going through queue.txt as scripts appear."""
import sys, os, re, json, time, glob, hashlib, subprocess, difflib, gc
import numpy as np, soundfile as sf, librosa, mlx.core as mx
from mlx_audio.tts import load
from mlx_audio.stt import load as sload
from whisper_normalizer.english import EnglishTextNormalizer
H = os.path.dirname(os.path.abspath(__file__)); os.chdir(H)
SR = 44100
VOICE = {'N': 'US_Emma', 'T': 'US_James'}            # Nora, Theo
TEMPO = {'N': 0.95, 'T': 0.88}                      # both talk a little fast for studying
SAY = [(r'\b' + k + r'\b', v) for k, v in json.load(open('say.json')).items()]
norm_ = EnglishTextNormalizer()
UNITS = {'sack': 'sac', 'cue': 'q', 'veena': 'vena', 'venae': 'vena', 'cavae': 'cava', 'mg': 'milligrams', 'ml': 'milliliters', 'mls': 'milliliters', 'mcg': 'micrograms', 'kg': 'kilograms', 'g': 'grams', 'l': 'liters', 'cm': 'centimeters', 'mm': 'millimeters', 'hr': 'hour', 'min': 'minute', 'lb': 'pounds', 'lbs': 'pounds', 'oz': 'ounces', 'milligram': 'milligrams', 'milliliter': 'milliliters', 'microgram': 'micrograms', 'kilogram': 'kilograms', 'liter': 'liters', 'gram': 'grams', 'pound': 'pounds', 'c': 'celsius', 'f': 'fahrenheit', 'dl': 'deciliter', 'okay': 'ok', 'meq': 'milliequivalents'}
def norm(t):
    t = re.sub(r'(\d)\s*/\s*(\d)', r'\1 over \2', t).replace('N-CLEX', 'NCLEX').replace('-', ' ')
    t = norm_(t).replace('%', ' percent')
    t = re.sub(r'\b([a-z]) (?=[a-z]\b)', r'\1', t)            # "i v" -> "iv"
    return [UNITS.get(w, w) for w in re.sub(r'\ben ?clex\b', 'nclex', t).split()]
def wer(a, b):
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False); miss = 0
    for op, i, j, k, l in sm.get_opcodes():
        x, y = ''.join(a[i:j]), ''.join(b[k:l])
        if op == 'equal' or x == y: continue
        # Whisper often spells a drug name it heard correctly in its own way; numbers never get this benefit.
        near = len(x) > 5 and not re.search(r'\d', x + y) and difflib.SequenceMatcher(None, x, y).ratio() > .72
        miss += .3 if near else max(j - i, l - k)
    return miss / max(1, len(a))
nums = lambda w: sorted(x for x in w if any(c.isdigit() for c in x))

class Studio:
    def __init__(s):
        s.tts = load('mlx-community/Ming-3.0-tts-tiny-8bit', strict=True)
        s.stt = sload('mlx-community/whisper-large-v3-turbo')
    def gen(s, text, host, seed):
        r = list(s.tts.generate(text, voice=VOICE[host], seed=seed, max_tokens=int(len(text.split()) * 9) + 80))
        a = np.concatenate([np.array(x.audio, dtype=np.float32).reshape(-1) for x in r]); mx.clear_cache(); return trim(a)
    def pitch(s, a):
        p = librosa.yin(librosa.resample(a, orig_sr=SR, target_sr=16000), fmin=60, fmax=400, sr=16000); p = p[(p > 65) & (p < 380)]
        return float(np.median(p)) if len(p) else 0
    def line(s, host, text, log):
        """One spoken line in the host's own voice, recorded again until it matches the script."""
        want = norm(text); best = None
        for seed in range(11, 16):
            # Later tries record sentence by sentence: that settles lines the voice rushes or trips on.
            bits = re.findall(r'[^.?!]+[.?!]*', text) if seed > 12 else [text]
            a = np.concatenate([z for b in bits if b.strip() for z in (s.gen(say(b.strip()), host, seed), quiet(.12))]); sf.write('_clip.wav', a, SR); got = norm(s.stt.generate('_clip.wav', language='en').text)
            wpm = len(text.split()) / (len(a) / SR) * 60; hz = s.pitch(a); e = wer(want, got)
            if nums(want) != nums(got): e += .05
            if want[-1:] != got[-1:]: e += .02                       # cut off at the end?
            if len(want) > 5 and not 105 < wpm < 250: e += .03
            if len(want) > 5 and not (hz > 155 if host == 'N' else hz < 155): e += .3   # wrong voice
            if best is None or e < best[0]: best = (e, a, got, round(wpm), round(hz))
            if e <= .02 or (seed > 12 and best[0] <= .06): break
        if best[0] > .02: log.append({'score': round(best[0], 3), 'host': host, 'want': ' '.join(want), 'got': ' '.join(best[2]), 'wpm': best[3], 'hz': best[4]})
        return best[1], best[3]

def say(t):
    for a, b in SAY: t = re.sub(a, b, t)
    return t
def trim(a):
    w = 441; n = len(a) // w; e = np.sqrt((a[:n * w].reshape(n, w) ** 2).mean(1)); on = np.where(e > 0.006)[0]
    return a[max(0, on[0] * w - 2205):(on[-1] + 1) * w + 4410] if len(on) else a
def slower(a, f):
    sf.write('_t1.wav', a, SR); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '_t1.wav', '-af', STRETCH % f, '_t2.wav'], check=True)
    return sf.read('_t2.wav', dtype='float32')[0]
STRETCH = 'rubberband=tempo=%.3f:formant=preserved:pitchq=quality' if ' rubberband ' in subprocess.run(['ffmpeg', '-hide_banner', '-filters'], capture_output=True, text=True).stdout else 'atempo=%.3f'
def chime():
    t = np.arange(int(.9 * SR)) / SR; f = lambda hz, d: np.where(t >= d, np.sin(2 * np.pi * hz * (t - d)) * np.exp(-5 * np.maximum(0, t - d)), 0)
    return (0.05 * (f(659.3, 0) + f(880, .16)) * np.minimum(1, t / .01)).astype(np.float32)
quiet = lambda s: np.zeros(int(s * SR), np.float32)

def episode(st, key):
    raw = open(f'scripts/{key}.json').read(); d = json.loads(raw); t0 = time.time()
    au = [quiet(.3)]; pos = .3; L = []; C = []; A = []; log = []
    def add(a):
        nonlocal pos
        au.append(a); pos += len(a) / SR
    for s in d['segments']:
        C.append({'t': round(pos, 2), 'title': s['chapter'], 'part': s['part']})
        for n, l in enumerate(s['lines']):
            h, x = l[0], l[3:].strip(); a, wpm = st.line(h, x, log)
            top = 165 if s.get('ask') and n == len(s['lines']) - 1 else 200       # answer choices are read slowest
            a = slower(a, max(.74, min(TEMPO[h], top / max(1, wpm))) if len(x.split()) > 5 else TEMPO[h]); a = a * (0.08 / max(1e-4, float(np.sqrt((a ** 2).mean()))))
            L.append({'t': round(pos, 2), 'e': round(pos + len(a) / SR, 2), 's': h, 'x': x}); add(a)
            nxt = s['lines'][n + 1] if n + 1 < len(s['lines']) else None
            add(quiet(.22 if nxt is None or len(nxt.split()) < 7 else .42 if x.endswith('?') else .32))    # quick replies come in sooner
        if s.get('ask'):
            q = {'t': round(pos + .1, 2)}; add(quiet(.3)); add(chime()); add(quiet(3.6)); q['resume'] = round(pos - .15, 2)
            A.append({**q, **{k: s['ask'][k] for k in ('q', 'options', 'answer', 'why')}})
        else: add(quiet(.55))
    full = np.concatenate(au); sf.write('_ep.wav', np.clip(full, -1, 1), SR)
    subprocess.run('ffmpeg -y -loglevel error -i _ep.wav -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 44100 -ac 1 _n.wav && afconvert _n.wav -o _e.m4a -f m4af -d aach -b 40000 && ffmpeg -y -loglevel error -i _e.m4a -c copy -movflags +faststart _f.m4a', shell=True, check=True)
    dur = len(full) / SR
    ep = {'lesson': key, 'title': d['title'], 'blurb': d['blurb'], 'dur': round(dur, 1), 'chapters': C, 'lines': L, 'asks': A}
    ep['v'] = hashlib.sha1(raw.encode() + open('_f.m4a', 'rb').read()).hexdigest()[:8]; ep['src'] = hashlib.sha1(raw.encode()).hexdigest()[:8]
    os.replace('_f.m4a', f'audio/{key}.m4a'); json.dump(ep, open(f'audio/{key}.json.tmp', 'w'), ensure_ascii=False); os.replace(f'audio/{key}.json.tmp', f'audio/{key}.json')
    json.dump(log, open(f'logs/{key}.json', 'w'), indent=1)
    print(time.strftime('%H:%M'), key, f'{dur/60:.1f} min in {(time.time()-t0)/60:.1f} min, {len(log)} clips to check, {os.path.getsize(f"audio/{key}.m4a")/1e6:.1f} MB', flush=True)

def stale(k):
    if not os.path.exists(f'scripts/{k}.json'): return False
    if not os.path.exists(f'audio/{k}.json'): return True
    return json.load(open(f'audio/{k}.json')).get('src') != hashlib.sha1(open(f'scripts/{k}.json', 'rb').read()).hexdigest()[:8]
if __name__ == '__main__':
    os.makedirs('logs', exist_ok=True); keys = [a for a in sys.argv[1:] if not a.startswith('-')]; once = '--once' in sys.argv or bool(keys)
    st = Studio(); failed = {}
    while True:
        # queue.txt lists approved scripts, in recording order. It is read again each time, so it can grow while this runs.
        q = keys or [x.strip() for x in open('queue.txt') if x.strip()]
        k = next((k for k in q if failed.get(k, 0) < 2 and stale(k)), None)
        if k is None:
            if once or os.path.exists('STOP'): break
            time.sleep(30); continue
        if os.path.exists('STOP'): break
        try: episode(st, k)
        except Exception as x: failed[k] = failed.get(k, 0) + 1; print('FAILED', k, repr(x), flush=True)
        gc.collect(); mx.clear_cache()
