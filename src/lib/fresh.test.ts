import { describe, expect, it } from 'vitest';
import type { Attempt } from '../store/progress';
import type { Mastery } from './scoring';
import { freshFirst, isUnseen, pickEvenly, type History } from './fresh';

const q = (id: string) => ({ id });
const at = (t: number, mastery: Mastery): Attempt[] => [{ t, mastery, score: 0, correct: false, ms: 1, hints: 0, mode: 'practice' }];
const ids = (xs: { id: string }[]) => xs.map((x) => x.id);

describe('questions never seen come first', () => {
  const h: History = {
    attempts: { missed: at(50, 'missed'), old: at(10, 'mastered'), recent: at(90, 'mastered'), shaky: at(20, 'fragile') },
    seen: { revealed: 40 },
  };
  it('puts repeats last: missed or only revealed, then shaky, then mastered, oldest first', () => {
    for (let i = 0; i < 20; i++) {
      const out = ids(freshFirst(['recent', 'missed', 'n1', 'old', 'revealed', 'n2', 'shaky'].map(q), h));
      expect(out.slice(0, 2).sort()).toEqual(['n1', 'n2']);
      expect(out.slice(2)).toEqual(['revealed', 'missed', 'shaky', 'old', 'recent']);
    }
  });
  it('counts a revealed or skipped question as seen', () => {
    expect(isUnseen(h, 'revealed')).toBe(false);
    expect(isUnseen(h, 'n1')).toBe(true);
  });
  it('does not always open with the same question', () => {
    const pool = Array.from({ length: 30 }, (_, i) => q(`q${i}`));
    const firsts = new Set(Array.from({ length: 40 }, () => freshFirst(pool, { attempts: {}, seen: {} })[0].id));
    expect(firsts.size).toBeGreaterThan(5);
  });
  it('walks through the whole pool, set after set, before anything repeats', () => {
    const pool = Array.from({ length: 47 }, (_, i) => q(`${'abc'[i % 3]}${i}`));
    const hist: History = { attempts: {}, seen: {} };
    const shown: string[] = [];
    for (let set = 0; set < 5; set++) {
      const s = pickEvenly(pool, (x) => x.id[0], 10, hist);
      expect(s.length).toBe(10);
      s.forEach((x, i) => {
        shown.push(x.id);
        hist.seen[x.id] = set * 100 + i + 1;
      });
    }
    expect(new Set(shown.slice(0, 47)).size).toBe(47);
  });
  it('uses unseen questions from any group before repeating one', () => {
    const pool = ['a1', 'a2', 'b1', 'b2', 'b3'].map(q);
    const out = pickEvenly(pool, (x) => x.id[0], 4, { attempts: {}, seen: { a1: 1, a2: 2 } });
    expect(ids(out).slice(0, 3).sort()).toEqual(['b1', 'b2', 'b3']);
    expect(out[3].id).toBe('a1');
  });
});
