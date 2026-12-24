import { describe, expect, it } from 'vitest';
import { CJMM_STEPS, FOCUS_AREAS, formatOf } from './types';
import { COURSE_UNIT_TOPICS, FINAL_QUESTIONS, FINAL_TEST, MODULES, MODULE_BY_ID, QUESTIONS, QUESTION_BY_ID, TRACKED_QUESTIONS, UNITS, UNIT_6, UNIT_6_MODULES, UNIT_BY_SLUG, getTopic, unitModules } from './index';
import { newItem } from '../lib/session';
import { recordsFromAttempts } from '../lib/analytics';
import { calcCorrect, parseCalcInput } from '../lib/scoring';
import { VOCAB, vocabFor } from './vocab';

describe('content integrity', () => {
  it('loads all modules', () => {
    expect(MODULES.map((m) => m.number)).toEqual([0, 0, 3, 5, 6, 7, 9, 10, 13, 15, 16, 18, 20, 21, 23, 24, 27, 29, 30, 31, 36, 37, 38, 39, 41, 42, 43, 44, 45, 46, 47, 49, 50, 51]);
  });

  it('assigns every module to exactly one unit', () => {
    const ids = UNITS.flatMap((u) => u.moduleIds);
    expect(new Set(ids).size).toBe(ids.length);
    expect([...ids].sort()).toEqual(MODULES.map((m) => m.id).sort());
  });

  it('has complete, NCLEX-style Professional Nursing Concepts modules', () => {
    expect(unitModules(UNIT_BY_SLUG.professional).map((m) => m.number)).toEqual([37, 39, 43, 45, 46, 47, 50]);
    expect(unitModules(UNIT_BY_SLUG['unit-7']).map((m) => m.number)).toEqual([42, 44, 49]);
    expect(unitModules(UNIT_BY_SLUG['unit-8']).map((m) => m.number)).toEqual([24, 27, 30, 31]);
    expect(unitModules(UNIT_BY_SLUG['unit-1']).map((m) => m.id)).toEqual(['vs', 'm36']);
    expect(unitModules(UNIT_BY_SLUG['unit-2']).map((m) => m.number)).toEqual([9, 51]);
    expect(unitModules(UNIT_BY_SLUG['unit-3']).map((m) => m.number)).toEqual([20, 18, 13, 3]);
    expect(unitModules(UNIT_BY_SLUG['unit-4']).map((m) => m.number)).toEqual([15, 16, 10, 21]);
    expect(unitModules(UNIT_BY_SLUG['unit-5']).map((m) => m.number)).toEqual([6, 5]);
    const pro = [...unitModules(UNIT_BY_SLUG.professional), ...unitModules(UNIT_BY_SLUG['unit-7']), ...unitModules(UNIT_BY_SLUG['unit-8']), ...unitModules(UNIT_BY_SLUG['unit-2']), ...unitModules(UNIT_BY_SLUG['unit-3'])].concat(MODULES.filter((m) => m.id === 'm36'));
    for (const m of pro) {
      expect(new Set(m.questions.map(formatOf)), m.id).toEqual(new Set(['priority', 'single', 'sata']));
      expect(new Set(m.questions.map((q) => q.cjmm)), m.id).toEqual(new Set(CJMM_STEPS));
      for (const t of m.topics) {
        const words = JSON.stringify(t).replace(/<[^>]+>/g, ' ').split(/\s+/).length;
        expect(words, `${m.id}/${t.id} words`).toBeGreaterThan(1800);
        expect(m.questions.filter((q) => q.topic === t.id).length, `${m.id}/${t.id} questions`).toBeGreaterThanOrEqual(12);
        expect(m.flashcards.filter((c) => c.topic === t.id).length, `${m.id}/${t.id} cards`).toBeGreaterThanOrEqual(8);
        const heads = t.sections?.map((s) => s.heading ?? '') ?? [];
        expect(heads, `${m.id}/${t.id}`).toContain('Course source & clinical clarification');
        expect(heads.some((h) => h.startsWith('How the NCLEX tests this')), `${m.id}/${t.id} NCLEX walkthrough`).toBe(true);
        expect(heads.some((h) => h.startsWith('Worked case')), `${m.id}/${t.id} worked case`).toBe(true);
      }
      for (const q of m.questions) {
        if (q.type !== 'mcq' && q.type !== 'sata') throw new Error(`Unsupported format: ${q.id}`);
        expect(q.optionRationales?.length, q.id).toBe(q.options.length);
        expect(q.ref, q.id).toMatch(new RegExp(`^Module ${m.number} · `));
      }
    }
  });

  it('keeps Unit 6 distinct from Module 6 and complete across all study modes', () => {
    expect(UNIT_6_MODULES.map((m) => m.number)).toEqual([7, 23, 29, 38, 41]);
    expect(UNIT_6.moduleIds).not.toContain('m6');
    expect(MODULES.find((m) => m.id === 'm6')?.title).toBe('Fluids & Electrolytes');
    expect(new Set(UNIT_6_MODULES.flatMap((m) => m.questions.map((q) => q.cjmm)))).toEqual(new Set(CJMM_STEPS));
    for (const m of UNIT_6_MODULES) {
      expect(new Set(m.topics.map((t) => t.id)).size).toBe(m.topics.length);
      expect(new Set(m.questions.map(formatOf))).toEqual(new Set(['priority', 'single', 'sata']));
      for (const t of m.topics) {
        expect(m.questions.filter((q) => q.topic === t.id).length, `${m.id}/${t.id} questions`).toBeGreaterThanOrEqual(5);
        expect(m.flashcards.filter((c) => c.topic === t.id).length, `${m.id}/${t.id} cards`).toBeGreaterThanOrEqual(4);
        expect(t.sections?.some((s) => s.heading === 'Course source & clinical clarification')).toBe(true);
      }
      for (const q of m.questions) {
        if (q.type !== 'mcq' && q.type !== 'sata') throw new Error(`Unsupported Unit 6 format: ${q.id}`);
        const answers = q.type === 'sata' ? q.answer : [q.answer];
        expect(new Set(answers).size).toBe(answers.length);
        answers.forEach((answer) => {
          expect(Number.isInteger(answer)).toBe(true);
          expect(answer).toBeGreaterThanOrEqual(0);
        });
        expect(q.optionRationales?.length).toBe(q.options.length);
        expect(q.ref).toMatch(/slides \d+/);
        expect(q.stem).not.toMatch(/source slide|guide clarification|the slide/i);
      }
    }
  });

  it('keeps every bullet, step and table cell a separate line of text', () => {
    const bad = MODULES.flatMap((m) =>
      m.topics.flatMap((t) =>
        (t.sections ?? []).filter((s) => [...(s.bullets ?? []), ...(s.steps ?? []), ...(s.table?.rows.flat() ?? [])].some((x) => typeof x !== 'string')).map((s) => `${m.id}/${t.id}: ${s.heading}`),
      ),
    );
    expect(bad).toEqual([]);
  });

  it('has full lessons for every topic', () => {
    for (const m of MODULES)
      for (const t of m.topics) {
        const words = JSON.stringify(t).replace(/<[^>]+>/g, ' ').split(/\s+/).length;
        expect(words, `${m.id}/${t.id}`).toBeGreaterThan(1200);
        expect(t.checks?.length ?? 0, `${m.id}/${t.id} checks`).toBeGreaterThanOrEqual(3);
      }
  });

  it('has tripled question banks (Nov 2026 baseline × 3)', () => {
    const baseline: Record<string, number> = {"m5":115,"m6":90,"m10":109,"m15":110,"m16":109,"m21":207,"m23":36,"m29":38,"m37":42,"m38":52,"m39":43,"m41":36,"m42":45,"m43":43,"m44":42,"m45":46,"m46":44,"m47":52,"m49":47,"m50":45,"m7":60};
    for (const m of MODULES) expect(m.questions.length, m.id).toBeGreaterThanOrEqual(3 * (baseline[m.id] ?? 0));
  });

  it('has mostly best-answer single-choice items (all options plausible, key most right)', () => {
    for (const m of MODULES) {
      if (m.id === 'dc') continue; // dosage math: safety MCQs have one clearly right answer by design
      const mcq = m.questions.filter((q) => q.type === 'mcq');
      const best = mcq.filter((q) => q.bestAnswer);
      expect(best.length / mcq.length, m.id).toBeGreaterThanOrEqual(0.7);
      for (const q of best) if (q.type === 'mcq') q.optionRationales?.forEach((r, i) => i !== q.answer && expect(r, q.id).toMatch(/^Incorrect\./));
    }
  });

  it('has plain-language lessons with a key idea for every section', () => {
    for (const m of MODULES)
      for (const t of m.topics) {
        expect(t.recap?.length ?? 0, `${m.id}/${t.id} key points`).toBeGreaterThanOrEqual(5);
        for (const s of t.sections ?? []) {
          if (/^Course source/.test(s.heading ?? '')) continue;
          expect(s.keyIdea, `${m.id}/${t.id} · ${s.heading}`).toBeTruthy();
          expect(s.source?.length ?? 0, `${m.id}/${t.id} · ${s.heading} source`).toBeGreaterThan(7);
          expect(s.body ?? '', `${m.id}/${t.id} · ${s.heading} inline list`).not.toMatch(/\(1\)[\s\S]*\(2\)[\s\S]*\(3\)/);
        }
        const heads = (t.sections ?? []).map((s) => s.heading ?? '');
        expect(heads.some((h) => h.startsWith('How the NCLEX tests this')), `${m.id}/${t.id} NCLEX walkthrough`).toBe(true);
        expect(heads.some((h) => h.startsWith('Worked case')), `${m.id}/${t.id} worked case`).toBe(true);
      }
  });

  it('covers every Unit 7 exemplar from the course decks', () => {
    const ex = (id: string) => MODULES.find((m) => m.id === id)!.topics.map((t) => t.exemplar ?? '').join(' ');
    for (const e of ['44.A', '44.B', '44.C']) expect(ex('m44')).toContain(e);
    for (const e of ['49.A', '49.B', '49.C', '49.D']) expect(ex('m49')).toContain(e);
    expect(ex('m42')).toContain('42.A');
  });

  it('covers every Unit 8 deck with its own lessons', () => {
    const ids = (id: string) => MODULES.find((m) => m.id === id)!.topics.map((t) => t.id);
    expect(ids('m24')).toEqual(['culture-foundations', 'diversity-disparities', 'cultural-variations', 'cultural-competence']);
    expect(ids('m27')).toEqual(['loss-and-grief', 'grief-nursing-care', 'grief-lifespan', 'end-of-life-care']);
    expect(ids('m30')).toEqual(['spiritual-health', 'religious-practices', 'spiritual-care']);
    expect(ids('m31')).toEqual(['stress-response', 'stressors-coping', 'anxiety-defenses', 'stress-nursing-care']);
    for (const m of ['m24', 'm27', 'm30', 'm31']) expect(MODULES.find((x) => x.id === m)!.questions.length, m).toBeGreaterThanOrEqual(120);
  });

  it('gives every course-unit lesson the full lesson standard', () => {
    expect(COURSE_UNIT_TOPICS.size).toBeGreaterThanOrEqual(40);
    for (const key of COURSE_UNIT_TOPICS) {
      const [mid, tid] = key.split(':');
      const m = MODULES.find((x) => x.id === mid)!;
      const t = m.topics.find((x) => x.id === tid)!;
      const words = JSON.stringify(t).replace(/<[^>]+>/g, ' ').split(/\s+/).length;
      expect(words, `${key} words`).toBeGreaterThan(2200);
      expect(m.questions.filter((q) => q.topic === tid && q.type !== 'calc').length, `${key} questions`).toBeGreaterThanOrEqual(42);
      expect(m.flashcards.filter((c) => c.topic === tid).length, `${key} cards`).toBeGreaterThanOrEqual(16);
      const heads = t.sections?.map((s) => s.heading ?? '') ?? [];
      expect(heads, key).toContain('Course source & clinical clarification');
      expect(heads.some((h) => h.startsWith('Common traps')), `${key} traps`).toBe(true);
    }
  });

  it('never repeats a section body across lessons', () => {
    const seen = new Map<string, string>();
    for (const m of MODULES) for (const t of m.topics) for (const s of t.sections ?? []) {
      const body = (s.body ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      if (body.length < 150) continue;
      const key = body.slice(0, 220);
      const here = `${m.id}/${t.id} · ${s.heading}`;
      expect(seen.get(key), here).toBeUndefined();
      seen.set(key, here);
    }
  });

  it('covers the course Unit 1–5 materials', () => {
    const mod = (id: string) => MODULES.find((m) => m.id === id)!;
    const ids = (id: string) => mod(id).topics.map((t) => t.id);
    expect(ids('m15').indexOf('resp-drug-classes-biologics')).toBe(ids('m15').indexOf('respiratory-medications') + 1);
    expect(ids('m15').at(-1)).toBe('oxygenation-perfusion-judgment');
    expect(ids('m16').slice(ids('m16').indexOf('promotion-interventions') + 1, -1)).toEqual(['cv-bp-medications', 'cv-heart-rhythm-medications', 'cv-clot-lipid-medications']);
    expect(ids('m21').slice(-2)).toEqual(['sterile-technique-wound-culture', 'dressings-drains-npwt']);
    const ex = (id: string) => mod(id).topics.map((t) => t.exemplar ?? '').join(' ');
    expect(mod('vs').topics.map((t) => t.id)).toEqual(["vs-basics-temperature","vs-pulse-respirations-spo2","vs-blood-pressure-map"]);
    expect(mod('m18').topics.map((t) => t.id)).toEqual(["sensory-perception-foundations","sensory-assessment-screening","hearing-impairment","eye-disorders-injuries","balance-meniere-neuropathy"]);
    for (const e of ['9.A', '9.H']) expect(ex('m9')).toContain(e);
    for (const e of ['51.A', '51.C', '51.D']) expect(ex('m51')).toContain(e);
    expect(mod('vs').questions.filter((q) => q.type === 'calc').length).toBeGreaterThanOrEqual(20);
  });

  it('covers every Fundamentals study guide with its own lessons', () => {
    const mod = (id: string) => MODULES.find((m) => m.id === id)!;
    const ids = (id: string) => mod(id).topics.map((t) => t.id);
    expect(ids('m3')).toEqual(['comfort-foundations', 'comfort-alterations', 'comfort-care', 'pain-acute-chronic', 'pain-medications', 'sleep-rest-disorders']);
    expect(ids('m9')).toEqual(['infection-chain', 'infection-course', 'infection-control-hai', 'infection-assessment-lifespan', 'antibiotics-pharmacology', 'antimicrobials-nonbacterial', 'cellulitis', 'urinary-tract-infection', 'childhood-infections-rash', 'childhood-infections-vpd']);
    expect(ids('m13')).toEqual(['mobility-foundations', 'mobility-alterations', 'mobility-related', 'mobility-tests-meds']);
    expect(ids('m20')).toEqual(['thermo-physiology', 'thermo-alterations', 'thermo-lifespan']);
    expect(ids('m36')).toEqual(['critical-thinking', 'decision-making', 'clinical-judgment', 'np-assessment-diagnosis', 'np-planning-care-plans', 'np-implementation-evaluation', 'prioritizing-care']);
    expect(ids('m51')).toEqual(['safety-foundations', 'safety-systems', 'injury-prevention-children', 'injury-prevention-adults-home', 'nurse-safety', 'med-safety-basics', 'med-safety-admin']);
    const ex = (id: string) => mod(id).topics.map((t) => t.exemplar ?? '').join(' ');
    for (const e of ['36.A', '36.B', '36.C']) expect(ex('m36')).toContain(e);
    expect(ex('m51')).toContain('51.D');
    for (const m of ['m3', 'm9', 'm13', 'm20', 'm36', 'm51']) expect(mod(m).questions.length, m).toBeGreaterThanOrEqual(42 * mod(m).topics.length);
  });

  it('has a vocab deck for every module with unique keys', () => {
    expect(new Set(VOCAB.map((v) => v.key)).size).toBe(VOCAB.length);
    for (const m of MODULES) expect(vocabFor(m.id).length, m.id).toBeGreaterThanOrEqual(20);
    for (const v of VOCAB) expect(v.def.length, v.key).toBeGreaterThan(5);
  });

  it('has a complete Dosage Calculation skills module', () => {
    const dc = MODULES.find((m) => m.id === 'dc')!;
    expect(unitModules(UNIT_BY_SLUG.dosage).map((m) => m.id)).toEqual(['dc']);
    expect(dc.topics.map((t) => t.id)).toEqual(['dc-basics', 'dc-oral', 'dc-injectable', 'dc-weight', 'dc-iv-pump', 'dc-iv-gravity', 'dc-iv-time', 'dc-iv-dose', 'dc-iv-weight']);
    for (const t of dc.topics) expect(dc.questions.filter((q) => q.topic === t.id && q.type === 'calc').length, t.id).toBeGreaterThanOrEqual(18);
    const handout = dc.questions.filter((q) => /Practice Dosage Calc IV, problem \d+/.test(q.ref)).map((q) => q.ref.match(/problem (\d+)/)![1]);
    expect(new Set(handout).size, 'all 17 handout problems used').toBe(17);
  });

  it('reads typed calculation answers the way a student writes them', () => {
    expect(parseCalcInput('1,500')).toBe(1500);
    expect(parseCalcInput('7.5 mL')).toBe(7.5);
    expect(parseCalcInput('.25')).toBe(0.25);
    expect(parseCalcInput('abc')).toBeNull();
    expect(parseCalcInput('0730', 'time')).toBe(730);
    expect(parseCalcInput('22:40', 'time')).toBe(2240);
    expect(parseCalcInput('10:40 pm', 'time')).toBe(2240);
    expect(parseCalcInput('12:30 am', 'time')).toBe(30);
  });

  it('has unique question ids', () => {
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(QUESTIONS.length);
  });

  for (const q of QUESTIONS) {
    it(`${q.id} is well-formed`, () => {
      const m = MODULES.find((x) => x.id === q.moduleId)!;
      expect(q.moduleId === 'dc' ? ['mcq', 'calc'] : q.moduleId === 'vs' ? ['mcq', 'sata', 'calc'] : ['mcq', 'sata']).toContain(q.type);
      if (q.type === 'mcq') expect(typeof q.priority).toBe('boolean');
      expect(q.caseId).toBeUndefined();
      expect(Array.isArray(q.alsoTests)).toBe(true);
      for (const t of q.alsoTests ?? []) {
        expect(m.topics.map((x) => x.id)).toContain(t);
        expect(t).not.toBe(q.topic);
      }
      if (q.type === 'sata') {
        expect(q.options.length).toBeGreaterThanOrEqual(5);
        expect(q.options.length).toBeLessThanOrEqual(6);
      }
      expect(m.topics.map((t) => t.id)).toContain(q.topic);
      expect(CJMM_STEPS).toContain(q.cjmm);
      expect(FOCUS_AREAS).toContain(q.focus);
      expect(q.ref).toMatch(q.moduleId === 'dc' ? /^Dosage Calculation · / : q.moduleId === 'vs' ? /^Vital Signs · / : /^Module \d+/);
      if (q.type === 'calc') {
        expect(q.steps.length, q.id).toBeGreaterThan(0);
        expect(Number.isFinite(q.answer)).toBe(true);
        expect(q.answer, q.id).toBe(Number(q.answer.toFixed(q.decimals)));
        expect(q.stem, q.id).toMatch(q.format === 'time' ? /24-hour clock/ : /Round|Record/);
        expect(calcCorrect(q, q.format === 'time' ? String(q.answer).padStart(4, '0') : String(q.answer)), q.id).toBe(true);
      }
      expect(q.hintContent?.length).toBeGreaterThan(10);
      expect(q.hintStrategy?.length).toBeGreaterThan(10);
      expect(q.rationale.length).toBeGreaterThan(20);
      if (q.type === 'mcq') {
        expect(q.options.length).toBeGreaterThanOrEqual(4);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(q.options.length);
      }
      if (q.type === 'sata') {
        expect(q.answer.length).toBeGreaterThanOrEqual(1);
        expect(q.answer.length).toBeLessThan(q.options.length);
        q.answer.forEach((a) => expect(a).toBeLessThan(q.options.length));
      }
      if (q.type === 'order') expect(q.options.length).toBeGreaterThanOrEqual(3);
      if (q.type === 'matrix') {
        expect(q.answer.length).toBe(q.rows.length);
        q.answer.forEach((a) => expect(a).toBeLessThan(q.columns.length));
      }
      if (q.type === 'dropdown') {
        const slots = [...q.template.matchAll(/\{(\d+)\}/g)].map((x) => Number(x[1]));
        expect(slots.length).toBe(q.blanks.length);
        q.blanks.forEach((b) => expect(b.answer).toBeLessThan(b.options.length));
      }
      if (q.type === 'highlight') {
        const segs = (q.passage.match(/\{\{[\s\S]*?\}\}/g) ?? []).length;
        expect(segs).toBeGreaterThanOrEqual(3);
        expect(q.answer.length).toBeGreaterThanOrEqual(1);
        q.answer.forEach((a) => expect(a).toBeLessThan(segs));
      }
      if (q.type === 'bowtie') {
        expect(q.condition.answer).toBeLessThan(q.condition.options.length);
        expect(q.actions.answer.length).toBe(2);
        expect(q.parameters.answer.length).toBe(2);
        q.actions.answer.forEach((a) => expect(a).toBeLessThan(q.actions.options.length));
        q.parameters.answer.forEach((a) => expect(a).toBeLessThan(q.parameters.options.length));
      }
      if (q.exhibit) expect(q.exhibit.tabs.length).toBeGreaterThan(0);
    });
  }
});

describe('NUR 111 final practice test', () => {
  it('has all 300 questions in test order, kept out of the question bank', () => {
    expect(FINAL_TEST?.questions.length).toBe(300);
    FINAL_QUESTIONS.forEach((q, i) => expect(q.n).toBe(i + 1));
    expect(new Set(FINAL_QUESTIONS.map((q) => q.id)).size).toBe(300);
    const bank = new Set(QUESTIONS.map((q) => q.id));
    expect(FINAL_QUESTIONS.some((q) => bank.has(q.id))).toBe(false);
    expect(TRACKED_QUESTIONS.length).toBe(QUESTIONS.length + 300);
    FINAL_QUESTIONS.forEach((q) => expect(QUESTION_BY_ID[q.id]).toBe(q));
  });

  it('every question has a valid key and links to a real lesson', () => {
    for (const q of FINAL_QUESTIONS) {
      expect(q.type === 'mcq' || q.type === 'sata').toBe(true);
      if (q.type === 'mcq') expect(q.answer).toBeLessThan(q.options.length);
      if (q.type === 'sata') {
        expect(q.answer.length).toBeGreaterThan(1);
        q.answer.forEach((a) => expect(a).toBeLessThan(q.options.length));
      }
      expect(q.rationale.length).toBeGreaterThan(20);
      expect(MODULE_BY_ID[q.moduleId], q.id).toBeTruthy();
      expect(getTopic(q.moduleId, q.topic), q.id).toBeTruthy();
      expect(CJMM_STEPS).toContain(q.cjmm);
      expect(FOCUS_AREAS).toContain(q.focus);
    }
  });

  it('keeps the options in the order printed on the test', () => {
    for (const q of FINAL_QUESTIONS.slice(0, 20)) {
      const it = newItem(q);
      expect(it.perm).toEqual((q as { options: string[] }).options.map((_, i) => i));
    }
  });

  it('counts final-test attempts in progress', () => {
    const q = FINAL_QUESTIONS[0];
    const recs = recordsFromAttempts({ [q.id]: [{ t: 1, score: 1, correct: true, ms: 1000, hints: 0, mode: 'exam', mastery: 'mastered' }] });
    expect(recs.map((r) => r.q.id)).toEqual([q.id]);
  });
});
