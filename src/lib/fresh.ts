import type { Question } from '../data/types';
import type { Attempt } from '../store/progress';
import { shuffle } from './util';

/**
 * Question order for new sets: questions the student has never been shown come first.
 * Only when those run out do seen ones return: missed (or shown but never answered), then shaky, then mastered,
 * with the one seen longest ago first.
 */
export interface History {
  attempts: Record<string, Attempt[]>;
  /** When each question was last on screen, answered or not. */
  seen: Record<string, number>;
}

export const isUnseen = (h: History, qid: string) => !h.seen[qid] && !h.attempts[qid]?.length;

const lastSeen = (h: History, qid: string) => Math.max(h.seen[qid] ?? 0, h.attempts[qid]?.at(-1)?.t ?? 0);

function tier(h: History, qid: string) {
  if (isUnseen(h, qid)) return 0;
  const m = h.attempts[qid]?.at(-1)?.mastery;
  return m === 'mastered' ? 3 : m === 'fragile' ? 2 : 1;
}

/** Unseen first in random order, then the rest as described above. */
export function freshFirst<T extends Pick<Question, 'id'>>(qs: readonly T[], h: History): T[] {
  return shuffle(qs)
    .map((q) => ({ q, t: tier(h, q.id), last: lastSeen(h, q.id) }))
    .sort((a, b) => a.t - b.t || a.last - b.last)
    .map((x) => x.q);
}

/**
 * Takes `n` questions evenly across groups (modules, skill sets), using every unseen question in the pool
 * before any repeat. Unseen questions also come first in the result.
 */
export function pickEvenly<T extends Pick<Question, 'id'>>(pool: readonly T[], groupOf: (q: T) => string, n: number, h: History): T[] {
  const take = (qs: T[], max: number) => {
    const by = new Map<string, T[]>();
    qs.forEach((q) => by.set(groupOf(q), [...(by.get(groupOf(q)) ?? []), q]));
    const lists = shuffle([...by.values()]);
    const out: T[] = [];
    while (out.length < max && lists.some((l) => l.length)) for (const l of lists) if (l.length && out.length < max) out.push(l.shift()!);
    return out;
  };
  const ranked = freshFirst(pool, h);
  const unseen = take(ranked.filter((q) => isUnseen(h, q.id)), n);
  const again = take(ranked.filter((q) => !isUnseen(h, q.id)), n - unseen.length);
  return [...shuffle(unseen), ...shuffle(again)];
}
