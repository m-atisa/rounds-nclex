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

export interface PartRef {
  moduleId: string;
  topicId: string;
  sec: number;
}
interface GuidePanelState {
  /** The question being explained, or the lesson part whose course pages are open (both null = closed). */
  q: Question | null;
  part: PartRef | null;
  view: 'guide' | 'course';
  open: (q: Question, view?: 'guide' | 'course') => void;
  openPart: (part: PartRef) => void;
  close: () => void;
}
/** The side panel: study guide or course files for a question, or course files for a lesson part. */
export const useGuidePanel = create<GuidePanelState>((set) => ({
  q: null,
  part: null,
  view: 'guide',
  open: (q, view = 'guide') => set({ q, view, part: null }),
  openPart: (part) => set({ part, view: 'course', q: null }),
  close: () => set((s) => (s.q || s.part ? { q: null, part: null } : s)),
}));

/** Wide enough to show the question and the study guide side by side. */
export const GUIDE_WIDE = '(min-width: 1100px)';
export const guideFitsBeside = () => typeof window !== 'undefined' && window.matchMedia(GUIDE_WIDE).matches;
