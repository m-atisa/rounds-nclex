import { useEffect } from 'react';
import { create } from 'zustand';

const ZOOMS = [0.85, 0.925, 1, 1.1, 1.2, 1.35, 1.5];

function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, v: string | null) {
  try {
    if (v === null) localStorage.removeItem(key);
    else localStorage.setItem(key, v);
  } catch {
    /* storage unavailable */
  }
}

export type LiveMode = 'practice' | 'exam';
export interface LiveOpts {
  /** Show right/wrong and the rationale as each question is answered. */
  answers: boolean;
  /** Show the running percent correct for questions done so far. */
  score: boolean;
  /** Open the study guide beside each question once its answer is shown. */
  guide: boolean;
}
const LIVE_DEFAULTS: Record<LiveMode, LiveOpts> = {
  practice: { answers: true, score: true, guide: true },
  exam: { answers: false, score: false, guide: false },
};
function readLive(): Record<LiveMode, LiveOpts> {
  try {
    const v = JSON.parse(read('rounds.live') ?? '{}');
    return {
      practice: { ...LIVE_DEFAULTS.practice, ...v.practice },
      exam: { ...LIVE_DEFAULTS.exam, ...v.exam },
    };
  } catch {
    return LIVE_DEFAULTS;
  }
}

interface Prefs {
  live: Record<LiveMode, LiveOpts>;
  setLive: (mode: LiveMode, patch: Partial<LiveOpts>) => void;
  zoom: number;
  theme: 'light' | 'dark' | null;
  setZoom: (z: number) => void;
  setTheme: (t: 'light' | 'dark' | null) => void;
}

const usePrefStore = create<Prefs>((set, get) => ({
  live: readLive(),
  setLive: (mode, patch) => {
    const live = { ...get().live, [mode]: { ...get().live[mode], ...patch } };
    write('rounds.live', JSON.stringify(live));
    set({ live });
  },
  zoom: Number(read('rounds.zoom')) || 1,
  theme: read('rounds.theme') === 'dark' ? 'dark' : 'light',
  setZoom: (zoom) => {
    write('rounds.zoom', String(zoom));
    set({ zoom });
  },
  setTheme: (theme) => {
    write('rounds.theme', theme);
    set({ theme });
  },
}));

/** Applies zoom (root font size — the whole UI is rem-based) and theme to <html>. */
export function useApplyPrefs() {
  const { zoom, theme } = usePrefStore();
  useEffect(() => {
    document.documentElement.style.fontSize = `${zoom * 100}%`;
  }, [zoom]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme ?? 'light';
  }, [theme]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const { zoom: z, setZoom } = usePrefStore.getState();
      const i = ZOOMS.indexOf(z);
      if (e.key === '=' || e.key === '+') {
        e.preventDefault();
        setZoom(ZOOMS[Math.min(ZOOMS.length - 1, (i < 0 ? 2 : i) + 1)]);
      } else if (e.key === '-') {
        e.preventDefault();
        setZoom(ZOOMS[Math.max(0, (i < 0 ? 2 : i) - 1)]);
      } else if (e.key === '0') {
        e.preventDefault();
        setZoom(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}

/** Per-mode "as you go" settings: instant answers and running score. Saved between visits. */
export function useLive(mode: LiveMode) {
  const opts = usePrefStore((s) => s.live[mode]);
  const setLive = usePrefStore((s) => s.setLive);
  return { ...opts, set: (patch: Partial<LiveOpts>) => setLive(mode, patch) };
}

export function usePrefs() {
  const { zoom, theme, setZoom, setTheme } = usePrefStore();
  const isDark = theme === 'dark';
  const i = ZOOMS.indexOf(zoom);
  return {
    zoom,
    isDark,
    zoomIn: () => setZoom(ZOOMS[Math.min(ZOOMS.length - 1, (i < 0 ? 2 : i) + 1)]),
    zoomOut: () => setZoom(ZOOMS[Math.max(0, (i < 0 ? 2 : i) - 1)]),
    resetZoom: () => setZoom(1),
    toggleTheme: () => setTheme(isDark ? 'light' : 'dark'),
  };
}
