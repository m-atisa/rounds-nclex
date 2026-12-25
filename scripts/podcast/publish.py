"""Puts finished episodes on the live site: uploads new audio to the "podcasts" release, then starts the site's deploy.
publish.py            publish once
publish.py --watch    publish whenever 3 or more new episodes are ready (or 1, after 45 minutes)"""
import glob, json, os, subprocess, sys, time
H = os.path.dirname(os.path.abspath(__file__)); os.chdir(H); REPO = 'm-atisa/rounds-nclex'; HOLD = 0.15
def gh(*a): return subprocess.run(['gh', *a, '-R', REPO], capture_output=True, text=True)
sent = json.load(open('published.json')) if os.path.exists('published.json') else {}
def held(k):
    """Clips that differ clearly from the script wait for a person to look; OK.txt lists episodes that were looked at."""
    ok = open('OK.txt').read().split() if os.path.exists('OK.txt') else []
    f = f'logs/{k}.json'
    return k not in ok and os.path.exists(f) and any(c['score'] > HOLD for c in json.load(open(f)))
def index():
    eps = {}
    for f in sorted(glob.glob('audio/*__*.json')):
        k = os.path.basename(f)[:-5]; d = json.load(open(f))
        if not held(k): eps[k] = {x: d[x] for x in ('title', 'blurb', 'dur', 'v')}
    json.dump({'episodes': eps}, open('audio/index.json', 'w'), ensure_ascii=False); return eps
def publish(least=1):
    eps = index(); new = [k for k in eps if sent.get(k) != eps[k]['v']]
    if len(new) < least: return False
    if gh('release', 'view', 'podcasts').returncode:
        r = gh('release', 'create', 'podcasts', '--title', 'Podcast audio', '--latest=false', '--notes', 'Audio files for the Listen section of the site. The deploy workflow copies them into the site.')
        if r.returncode: print('release failed', r.stderr); return False
    for k in new:
        r = gh('release', 'upload', 'podcasts', f'audio/{k}.m4a', f'audio/{k}.json', '--clobber')
        if r.returncode: print('upload failed', k, r.stderr); return False
    r = gh('release', 'upload', 'podcasts', 'audio/index.json', '--clobber')
    if r.returncode: print('upload failed: index', r.stderr); return False
    r = gh('workflow', 'run', 'deploy.yml', '--ref', 'main')
    if r.returncode: print('deploy did not start', r.stderr); return False
    sent.update({k: eps[k]['v'] for k in new}); json.dump(sent, open('published.json', 'w'))
    mb = sum(os.path.getsize(f) for f in glob.glob('audio/*.m4a')) / 1e6
    print(time.strftime('%H:%M'), 'published', len(new), 'new,', len(sent), 'in total,', round(mb), 'MB', flush=True); return True
if '--watch' not in sys.argv: print('nothing new' if not publish() else 'done')
else:
    last = time.time()
    while not os.path.exists('STOP'):
        try:
            if publish(1 if time.time() - last > 2700 else 3): last = time.time()
        except Exception as x: print('error', repr(x), flush=True)
        time.sleep(120)
