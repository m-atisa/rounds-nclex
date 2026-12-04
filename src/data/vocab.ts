import { MODULES } from './index';

export interface VocabTerm {
  /** Stable id: moduleId:topicId:term */
  key: string;
  moduleId: string;
  topicId: string;
  topicTitle: string;
  term: string;
  def: string;
}

const norm = (s: string) => s.replace(/<[^>]+>/g, '').trim().toLowerCase();

/** Every key term from every lesson, de-duplicated within a module (first lesson wins). */
export const VOCAB: VocabTerm[] = MODULES.flatMap((m) => {
  const seen = new Set<string>();
  return m.topics.flatMap((t) =>
    (t.keyTerms ?? [])
      .filter((k) => k.term && k.def && !seen.has(norm(k.term)) && seen.add(norm(k.term)))
      .map((k) => ({ key: `${m.id}:${t.id}:${norm(k.term)}`, moduleId: m.id, topicId: t.id, topicTitle: t.title, term: k.term, def: k.def })),
  );
});

export const vocabFor = (moduleId?: string, topicId?: string) =>
  VOCAB.filter((v) => (!moduleId || v.moduleId === moduleId) && (!topicId || v.topicId === topicId));

export type VocabStat = { right: number; wrong: number; streak: number; last: number };
/** Mastered after two correct answers in a row. */
export const vocabStatus = (s?: VocabStat) => (!s ? 'new' : s.streak >= 2 ? 'mastered' : 'learning');
