import { create } from 'zustand';
import { MODULE_BY_ID } from '../data';
import type { Question } from '../data/types';
import { matchGuide, type GuideMatch } from './guideMatch';

const cache = new Map<string, GuideMatch | null>();

/** The study-guide part(s) that teach a question, computed once per question. */
export function guideFor(q: Question): GuideMatch | null {
  const hit = cache.get(q.id);
  if (hit !== undefined) return hit;
  const g = matchGuide(q, MODULE_BY_ID[q.moduleId]);
  cache.set(q.id, g);
  return g;
}

/** Questions on a lesson grouped by the part that teaches them. */
export function questionsByPart(moduleId: string, topicId: string): Map<number, Question[]> {
  const out = new Map<number, Question[]>();
  for (const q of MODULE_BY_ID[moduleId]?.questions ?? []) {
    if (q.topic !== topicId) continue;
    const g = guideFor(q);
    if (!g || g.main.topicId !== topicId) continue;
    out.set(g.main.sec, [...(out.get(g.main.sec) ?? []), q]);
  }
  return out;
}

/** The study-guide panel: which question it is explaining (null = closed). */
export const useGuidePanel = create<{ q: Question | null; open: (q: Question) => void; close: () => void }>((set) => ({
  q: null,
  open: (q) => set({ q }),
  close: () => set((s) => (s.q ? { q: null } : s)),
}));

/** Wide enough to show the question and the study guide side by side. */
export const GUIDE_WIDE = '(min-width: 1100px)';
export const guideFitsBeside = () => typeof window !== 'undefined' && window.matchMedia(GUIDE_WIDE).matches;
