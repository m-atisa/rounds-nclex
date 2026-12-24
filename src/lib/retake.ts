import type { Question } from '../data/types';
import type { Mastery } from './scoring';
import { shuffle } from './util';

/**
 * Mistake review helpers: which topics a student missed, and a fresh retake set drawn from those topics.
 * Pure functions (no store, no content import) so they are easy to test.
 */

/** Status of a question from the student's history ("new" = never shown, "seen" = shown but not answered). */
export type HistoryStatus = 'new' | 'seen' | Mastery;

export interface ResultRecord {
  q: Question;
  correct: boolean;
  mastery: Mastery;
}

export interface WeakTopic {
  /** "moduleId:topicId" */
  key: string;
  moduleId: string;
  topicId: string;
  /** Questions on this topic in the records. */
  n: number;
  /** Fully correct answers. */
  correct: number;
  /** Missed or left unanswered. */
  missed: number;
}

export const topicKeyOf = (q: Pick<Question, 'moduleId' | 'topic'>) => `${q.moduleId}:${q.topic}`;

export const isMiss = (m: Mastery) => m === 'missed' || m === 'skipped';

/** Topics with at least one missed question, worst first: most misses, then lowest accuracy, then most questions. */
export function weakTopics(records: readonly ResultRecord[]): WeakTopic[] {
  const by = new Map<string, WeakTopic>();
  for (const r of records) {
    const key = topicKeyOf(r.q);
    const t = by.get(key) ?? { key, moduleId: r.q.moduleId, topicId: r.q.topic, n: 0, correct: 0, missed: 0 };
    t.n++;
    if (r.correct) t.correct++;
    if (isMiss(r.mastery)) t.missed++;
    by.set(key, t);
  }
  return [...by.values()]
    .filter((t) => t.missed > 0)
    .sort((a, b) => b.missed - a.missed || a.correct / a.n - b.correct / b.n || b.n - a.n);
}

/** How many questions a topic retake should have: about 4 per missed topic, at least 10, at most `max`. */
export function retakeSize(topicCount: number, max = 20) {
  return Math.min(max, Math.max(10, topicCount * 4));
}

/** Lower tier is picked first: never seen, then missed before, then shaky, then already mastered. */
const TIER: Record<HistoryStatus, number> = { new: 0, seen: 1, missed: 1, skipped: 1, fragile: 2, mastered: 3 };

export interface RetakeOptions {
  /** Questions answered in the finished session. */
  records: readonly ResultRecord[];
  /** Every question the retake may draw from. */
  bank: readonly Question[];
  /** The student's history for a question (defaults to "new"). */
  status?: (qid: string) => HistoryStatus;
  /** Upper bound on the set size (default 20). */
  max?: number;
  /** Override the computed size. */
  size?: number;
}

/**
 * A fresh set from the topics the student missed.
 * - Topics come from the missed/unanswered questions, worst first.
 * - Each topic's candidates are its questions that were NOT in the finished session, ordered
 *   unseen → missed-before → shaky → mastered (random within a tier).
 * - A topic with no other questions falls back to the session questions the student missed.
 * - Questions are taken round-robin across topics so the set is spread evenly.
 */
export function pickRetake({ records, bank, status = () => 'new', max = 20, size }: RetakeOptions): Question[] {
  const topics = weakTopics(records);
  if (!topics.length) return [];
  const inSession = new Set(records.map((r) => r.q.id));
  const n = size ?? retakeSize(topics.length, max);

  const lists = topics.map((t) => {
    const fresh = bank.filter((q) => topicKeyOf(q) === t.key && !inSession.has(q.id));
    if (fresh.length) return shuffle(fresh).sort((a, b) => TIER[status(a.id)] - TIER[status(b.id)]);
    return shuffle(records.filter((r) => topicKeyOf(r.q) === t.key && isMiss(r.mastery)).map((r) => r.q));
  });

  const out: Question[] = [];
  const used = new Set<string>();
  while (out.length < n && lists.some((l) => l.length)) {
    for (const l of lists) {
      if (out.length >= n) break;
      while (l.length) {
        const q = l.shift()!;
        if (used.has(q.id)) continue;
        used.add(q.id);
        out.push(q);
        break;
      }
    }
  }
  return out;
}

/** Keep an exam's pace for a set of a different size: same seconds per question, rounded up to a whole minute. */
export function scaledTimeLimit(timeLimitSec: number | null, fromCount: number, toCount: number): number | null {
  if (!timeLimitSec || !fromCount || !toCount) return null;
  return Math.ceil(((timeLimitSec / fromCount) * toCount) / 60) * 60;
}
