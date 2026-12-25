// Podcast episodes: finished audio is added to the live site while the rest is still being recorded,
// so the list of episodes is read at run time (audio/index.json) and not built in.

export interface EpisodeInfo {
  title: string;
  blurb: string;
  /** Length in seconds. */
  dur: number;
  /** Changes when an episode is re-recorded, so browsers fetch the new file. */
  v: string;
}
export interface EpisodeAsk {
  /** When the host has finished asking. */
  t: number;
  /** When the answer starts. */
  resume: number;
  q: string;
  options: string[];
  answer: number;
  why: string;
}
export interface Episode {
  lesson: string;
  title: string;
  blurb: string;
  dur: number;
  chapters: { t: number; title: string; part: number }[];
  lines: { t: number; e: number; s: 'N' | 'T'; x: string }[];
  asks: EpisodeAsk[];
}
export type Manifest = Record<string, EpisodeInfo>;

export const HOSTS = { N: 'Nora', T: 'Theo' } as const;
export const RATES = [0.8, 1, 1.15, 1.3, 1.5, 1.75, 2];

/** "m16:cardiac-anatomy" -> "m16__cardiac-anatomy" (file name). */
export const episodeFile = (key: string) => key.replace(':', '__');

export function clock(s: number) {
  const n = Math.max(0, Math.floor(Number.isFinite(s) ? s : 0));
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
}
export const listenMinutes = (dur: number) => Math.max(1, Math.round(dur / 60));

/** Index of the last item that has started by time t, or -1. */
export function indexAt(items: { t: number }[], t: number) {
  let i = -1;
  while (i + 1 < items.length && items[i + 1].t <= t + 0.05) i++;
  return i;
}

/** The question the audio has just reached during normal playback. A jump (seek) never triggers one. */
export function askReached(asks: EpisodeAsk[], from: number, to: number, rate = 1) {
  if (to <= from || to - from > 1.5 * Math.max(1, rate)) return -1;
  return asks.findIndex((a) => from < a.t && a.t <= to);
}
