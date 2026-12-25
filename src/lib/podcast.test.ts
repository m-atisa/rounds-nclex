import { describe, expect, it } from 'vitest';
import { askReached, clock, episodeFile, indexAt } from './podcast';

const ask = (t: number) => ({ t, resume: t + 3, q: '', options: [], answer: 0, why: '' });

describe('podcast helpers', () => {
  it('stops at a question only when playback runs past it', () => {
    const asks = [ask(10), ask(50)];
    expect(askReached(asks, 9.8, 10.05)).toBe(0);
    expect(askReached(asks, 10.05, 10.3)).toBe(-1);
    expect(askReached(asks, 49.9, 50.1)).toBe(1);
  });
  it('does not stop when the listener jumps over a question', () => {
    expect(askReached([ask(10)], 2, 30)).toBe(-1);
    expect(askReached([ask(10)], 30, 2)).toBe(-1);
  });
  it('still catches questions at double speed', () => {
    expect(askReached([ask(10)], 8.4, 10.2, 2)).toBe(0);
  });
  it('finds the current line or chapter', () => {
    const items = [{ t: 0 }, { t: 5 }, { t: 9 }];
    expect([indexAt(items, 0), indexAt(items, 5), indexAt(items, 8.9), indexAt(items, 99)]).toEqual([0, 1, 1, 2]);
    expect(indexAt([{ t: 1 }], 0)).toBe(-1);
  });
  it('formats time and file names', () => {
    expect(clock(605.9)).toBe('10:05');
    expect(clock(NaN)).toBe('0:00');
    expect(episodeFile('m16:cardiac-anatomy')).toBe('m16__cardiac-anatomy');
  });
});
