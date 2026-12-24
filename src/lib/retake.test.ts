import { describe, expect, it } from 'vitest';
import type { Question } from '../data/types';
import type { Mastery } from './scoring';
import { pickRetake, retakeSize, scaledTimeLimit, weakTopics, type HistoryStatus, type ResultRecord } from './retake';

const mk = (id: string, topic: string, moduleId = 'm1'): Question => ({
  id,
  topic,
  moduleId,
  ref: '',
  difficulty: 2,
  clientNeed: '',
  cjmm: 'Take Action',
  focus: 'Prioritization',
  stem: '',
  rationale: '',
  type: 'mcq',
  options: ['a', 'b', 'c', 'd'],
  answer: 0,
});
const rec = (q: Question, mastery: Mastery): ResultRecord => ({ q, mastery, correct: mastery === 'mastered' || mastery === 'fragile' });

// Bank: topic A has 6 questions, B has 4, C has 2, D (other module) has 3.
const bank = [
  ...['a1', 'a2', 'a3', 'a4', 'a5', 'a6'].map((id) => mk(id, 'A')),
  ...['b1', 'b2', 'b3', 'b4'].map((id) => mk(id, 'B')),
  ...['c1', 'c2'].map((id) => mk(id, 'C')),
  ...['d1', 'd2', 'd3'].map((id) => mk(id, 'D', 'm2')),
];
const Q = Object.fromEntries(bank.map((q) => [q.id, q]));

describe('weakTopics', () => {
  it('lists only topics with misses, worst first', () => {
    const t = weakTopics([
      rec(Q.a1, 'missed'),
      rec(Q.a2, 'mastered'),
      rec(Q.b1, 'missed'),
      rec(Q.b2, 'skipped'),
      rec(Q.c1, 'fragile'),
      rec(Q.d1, 'missed'),
      rec(Q.d2, 'missed'),
      rec(Q.d3, 'missed'),
    ]);
    expect(t.map((x) => x.key)).toEqual(['m2:D', 'm1:B', 'm1:A']);
    expect(t[0]).toMatchObject({ moduleId: 'm2', topicId: 'D', n: 3, correct: 0, missed: 3 });
    expect(t[2]).toMatchObject({ n: 2, correct: 1, missed: 1 });
  });

  it('breaks ties on misses by lower accuracy', () => {
    const t = weakTopics([rec(Q.a1, 'missed'), rec(Q.a2, 'mastered'), rec(Q.b1, 'missed')]);
    expect(t.map((x) => x.key)).toEqual(['m1:B', 'm1:A']);
  });

  it('is empty when nothing was missed', () => {
    expect(weakTopics([rec(Q.a1, 'mastered'), rec(Q.b1, 'fragile')])).toEqual([]);
  });
});

describe('pickRetake', () => {
  it('returns nothing when nothing was missed', () => {
    expect(pickRetake({ records: [rec(Q.a1, 'mastered')], bank })).toEqual([]);
  });

  it('only draws from missed topics and skips questions from the session', () => {
    const records = [rec(Q.a1, 'missed'), rec(Q.a2, 'mastered'), rec(Q.b1, 'mastered')];
    const out = pickRetake({ records, bank });
    expect(out.length).toBe(4); // a3..a6
    expect(out.every((q) => q.topic === 'A')).toBe(true);
    expect(out.map((q) => q.id)).not.toContain('a1');
    expect(out.map((q) => q.id)).not.toContain('a2');
  });

  it('spreads evenly across topics and respects the size', () => {
    const records = [rec(Q.a1, 'missed'), rec(Q.b1, 'missed'), rec(Q.d1, 'missed')];
    const out = pickRetake({ records, bank, size: 6 });
    const count = (t: string) => out.filter((q) => q.topic === t).length;
    expect(out.length).toBe(6);
    expect([count('A'), count('B'), count('D')]).toEqual([2, 2, 2]);
    expect(new Set(out.map((q) => q.id)).size).toBe(6);
  });

  it('prefers unseen questions, then ones missed before, over mastered ones', () => {
    const history: Record<string, HistoryStatus> = { a2: 'mastered', a3: 'mastered', a4: 'fragile', a5: 'missed' };
    const records = [rec(Q.a1, 'missed')];
    for (let i = 0; i < 20; i++) {
      const out = pickRetake({ records, bank, size: 3, status: (id) => history[id] ?? 'new' });
      expect(out.map((q) => q.id).sort()).toEqual(['a4', 'a5', 'a6']);
      expect(out[0].id).toBe('a6');
      expect(out[1].id).toBe('a5');
    }
  });

  it('falls back to the missed questions when a topic has no others', () => {
    const records = [rec(Q.c1, 'missed'), rec(Q.c2, 'missed')];
    const out = pickRetake({ records, bank });
    expect(out.map((q) => q.id).sort()).toEqual(['c1', 'c2']);
  });

  it('mixes fallback and fresh topics', () => {
    const records = [rec(Q.c1, 'missed'), rec(Q.c2, 'mastered'), rec(Q.b1, 'missed')];
    const out = pickRetake({ records, bank });
    expect(out.map((q) => q.id).sort()).toEqual(['b2', 'b3', 'b4', 'c1']);
  });

  it('caps the default size at 20', () => {
    const big = Array.from({ length: 60 }, (_, i) => mk(`x${i}`, `T${i % 6}`));
    const records = big.slice(0, 6).map((q) => rec(q, 'missed'));
    const out = pickRetake({ records, bank: big });
    expect(out.length).toBe(20);
    const per = new Map<string, number>();
    out.forEach((q) => per.set(q.topic, (per.get(q.topic) ?? 0) + 1));
    expect(Math.max(...per.values()) - Math.min(...per.values())).toBeLessThanOrEqual(1);
  });
});

describe('sizes and timing', () => {
  it('sizes the set by missed topic count', () => {
    expect(retakeSize(1)).toBe(10);
    expect(retakeSize(3)).toBe(12);
    expect(retakeSize(9)).toBe(20);
  });
  it('keeps the exam pace', () => {
    expect(scaledTimeLimit(15 * 60, 10, 12)).toBe(18 * 60);
    expect(scaledTimeLimit(null, 10, 12)).toBeNull();
    expect(scaledTimeLimit(600, 10, 7)).toBe(420);
  });
});
