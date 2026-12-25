import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MODULE_BY_ID } from '../data';
import { askReached, episodeFile, type Episode, type Manifest } from '../lib/podcast';

interface PlayerState {
  /** null until the list has loaded. */
  manifest: Manifest | null;
  /** Episode in the player, as "moduleId:topicId". */
  key: string | null;
  playing: boolean;
  waiting: boolean;
  time: number;
  /** Question the player is stopped at. */
  ask: number | null;
  error: string | null;
  // Saved in this browser:
  rate: number;
  pauseForQuestions: boolean;
  positions: Record<string, number>;
  done: Record<string, number>;
  answers: Record<string, Record<number, number>>;
  /** Most recent episode, for "Continue listening". */
  last: string | null;
}

export const usePlayer = create<PlayerState>()(
  persist(
    (): PlayerState => ({
      manifest: null,
      key: null,
      playing: false,
      waiting: false,
      time: 0,
      ask: null,
      error: null,
      rate: 1,
      pauseForQuestions: true,
      positions: {},
      done: {},
      answers: {},
      last: null,
    }),
    {
      name: 'rounds.podcast.v1',
      partialize: ({ rate, pauseForQuestions, positions, done, answers, last }) => ({ rate, pauseForQuestions, positions, done, answers, last }),
    },
  ),
);
const set = usePlayer.setState;
const get = usePlayer.getState;

const url = (file: string, v?: string) => `audio/${file}${v ? `?v=${v}` : ''}`;

let loading: Promise<void> | null = null;
/** New episodes appear while the site is open, so the list is read again each time a listening page opens. */
export function loadManifest(again = false) {
  if (!loading || again)
    loading = fetch(url('index.json'), { cache: 'no-cache' })
      .then((r): Promise<{ episodes?: Manifest } | undefined> => (r.ok ? r.json() : Promise.resolve(undefined)))
      .then((d: { episodes?: Manifest } | undefined) => {
        set({ manifest: d?.episodes ?? {} });
      })
      .catch(() => {
        set((s) => ({ manifest: s.manifest ?? {} }));
      });
  return loading;
}

const episodes = new Map<string, Promise<Episode>>();
export function loadEpisode(key: string): Promise<Episode> {
  const file = episodeFile(key);
  const v = get().manifest?.[file]?.v ?? '';
  const id = `${file}@${v}`;
  let p = episodes.get(id);
  if (!p) {
    p = fetch(url(`${file}.json`, v)).then((r) => {
      if (!r.ok) throw new Error('Episode not found');
      return r.json() as Promise<Episode>;
    });
    p.catch(() => episodes.delete(id));
    episodes.set(id, p);
  }
  return p;
}

let audio: HTMLAudioElement | null = null;
let current: Episode | null = null;
let before = 0;
let saved = 0;

function remember(force = false) {
  const { key, time } = get();
  if (!key || (!force && Math.abs(time - saved) < 5)) return;
  saved = time;
  set((s) => ({ positions: { ...s.positions, [key]: time } }));
}

function onTime() {
  if (!audio) return;
  const t = audio.currentTime;
  const s = get();
  // With the screen locked nobody can tap an answer: the recording leaves a few seconds to think and carries on.
  if (current && s.pauseForQuestions && !audio.paused && document.visibilityState === 'visible') {
    const i = askReached(current.asks, before, t, audio.playbackRate);
    if (i >= 0) {
      audio.pause();
      set({ ask: i });
    }
  }
  before = t;
  set({ time: t });
  remember();
}

function element() {
  if (audio) return audio;
  const a = new Audio();
  a.preload = 'metadata';
  a.addEventListener('timeupdate', onTime);
  a.addEventListener('play', () => set({ playing: true, error: null }));
  a.addEventListener('pause', () => {
    set({ playing: false });
    remember(true);
  });
  a.addEventListener('waiting', () => set({ waiting: true }));
  a.addEventListener('playing', () => set({ waiting: false }));
  a.addEventListener('canplay', () => set({ waiting: false }));
  a.addEventListener('error', () => {
    if (a.getAttribute('src')) set({ playing: false, waiting: false, error: 'This episode did not load. Check your connection and press play again.' });
  });
  a.addEventListener('ended', () => {
    const { key } = get();
    if (key) set((s) => ({ done: { ...s.done, [key]: Date.now() }, positions: { ...s.positions, [key]: 0 }, playing: false }));
  });
  window.addEventListener('pagehide', () => remember(true));
  audio = a;
  return a;
}

function lockScreen(ep: Episode, key: string) {
  if (!('mediaSession' in navigator)) return;
  const ms = navigator.mediaSession;
  ms.metadata = new MediaMetadata({ title: ep.title, artist: 'Rounds', album: MODULE_BY_ID[key.split(':')[0]]?.title ?? 'NCLEX-RN prep' });
  const on = (a: MediaSessionAction, fn: () => void) => {
    try {
      ms.setActionHandler(a, fn);
    } catch {
      /* not supported here */
    }
  };
  on('play', () => void resume());
  on('pause', pause);
  on('seekbackward', () => skip(-15));
  on('seekforward', () => skip(15));
}

async function start() {
  const a = element();
  a.playbackRate = get().rate;
  try {
    await a.play();
  } catch (e) {
    // AbortError only means a newer click replaced this one.
    if ((e as Error).name !== 'AbortError') set({ playing: false, waiting: false, error: 'Press play again to start the audio.' });
  }
}

/** Play an episode from where the listener left off, or from a given time. */
export async function play(key: string, at?: number) {
  const a = element();
  const s = get();
  if (s.key === key && a.getAttribute('src') && !a.error) {
    if (at !== undefined) seek(at);
    return resume();
  }
  remember(true);
  a.pause();
  const file = episodeFile(key);
  const from = at ?? s.positions[key] ?? 0;
  current = null;
  before = from;
  saved = from;
  a.src = url(`${file}.m4a`, s.manifest?.[file]?.v);
  if (from > 0) a.addEventListener('loadedmetadata', () => (a.currentTime = from), { once: true });
  set({ key, last: key, time: from, ask: null, error: null, waiting: true });
  // Start inside the click itself: phones block audio that starts after a wait.
  const started = start();
  try {
    const ep = await loadEpisode(key);
    if (get().key !== key) return;
    current = ep;
    lockScreen(ep, key);
  } catch {
    /* the audio still plays without its transcript */
  }
  await started;
}

export async function resume() {
  const { ask } = get();
  if (ask !== null && current) {
    const a = element();
    a.currentTime = current.asks[ask].resume;
    before = a.currentTime;
    set({ ask: null, time: a.currentTime });
  }
  await start();
}
export function pause() {
  audio?.pause();
}
export function toggle(key: string) {
  const s = get();
  if (s.key === key && s.playing) pause();
  else void play(key);
}
export function seek(t: number) {
  const a = element();
  const to = Math.max(0, Math.min(t, Number.isFinite(a.duration) ? a.duration - 0.2 : t));
  a.currentTime = to;
  before = to;
  set({ time: to, ask: null });
  remember(true);
}
export const skip = (d: number) => seek(element().currentTime + d);
export function setRate(rate: number) {
  if (audio) audio.playbackRate = rate;
  set({ rate });
}
export function answerAsk(key: string, i: number, pick: number) {
  set((s) => ({ answers: { ...s.answers, [key]: { ...s.answers[key], [i]: pick } } }));
}
export function closePlayer() {
  remember(true);
  audio?.pause();
  audio?.removeAttribute('src');
  audio?.load();
  current = null;
  set({ key: null, ask: null, playing: false, waiting: false, error: null });
}
