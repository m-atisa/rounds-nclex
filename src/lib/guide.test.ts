import { describe, expect, it } from 'vitest';
import { CONCEPT_MAPS, FINAL_QUESTIONS, MODULES, MODULE_BY_ID, QUESTIONS, getTopic } from '../data';
import { guideFor } from './guide';
import { plain, resolveGuideRef, sectionLines } from './guideMatch';

const ALL = [...QUESTIONS, ...FINAL_QUESTIONS];

describe('study guide beside a question', () => {
  it('finds a lesson part with highlighted lines for every question', () => {
    const bad = ALL.filter((q) => {
      const g = guideFor(q);
      if (!g) return true;
      const topic = getTopic(q.moduleId, g.main.topicId);
      return !topic?.sections?.[g.main.sec] || g.main.lines.length === 0;
    });
    expect(bad.map((q) => q.id)).toEqual([]);
  }, 120_000);

  it('never shows more than two extra parts, and never repeats one', () => {
    for (const q of ALL) {
      const g = guideFor(q)!;
      const keys = [g.main, ...g.more].map((h) => `${h.topicId}#${h.sec}`);
      expect(g.more.length, q.id).toBeLessThanOrEqual(2);
      expect(new Set(keys).size, q.id).toBe(keys.length);
    }
  }, 120_000);

  it('resolves every hand-picked part and highlight', () => {
    const bad: string[] = [];
    for (const q of ALL) {
      for (const ref of q.guide ?? []) if (!resolveGuideRef(ref, q, MODULE_BY_ID[q.moduleId])) bad.push(`${q.id}: ${ref}`);
      if (!q.hl?.length) continue;
      const g = guideFor(q)!;
      const lines = [g.main, ...g.more].flatMap((h) => {
        const s = getTopic(q.moduleId, h.topicId)!.sections![h.sec];
        return sectionLines(s).filter((l) => h.lines.includes(l.key)).map((l) => plain(l.html));
      });
      if (!lines.length) bad.push(`${q.id}: no highlight`);
    }
    expect(bad).toEqual([]);
  }, 120_000);
});

describe('concept maps', () => {
  it('has one map with six branches for every lesson', () => {
    const lessons = MODULES.flatMap((m) => m.topics.map((t) => `${m.id}:${t.id}`));
    expect(lessons.filter((k) => CONCEPT_MAPS[k]?.branches.length !== 6)).toEqual([]);
    expect(Object.keys(CONCEPT_MAPS).length).toBe(lessons.length);
  });
});
