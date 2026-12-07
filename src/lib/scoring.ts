import type { CalcQuestion, Question, Response } from '../data/types';
import { shuffle } from './util';

export function emptyResponse(q: Question): Response {
  switch (q.type) {
    case 'mcq':
      return { type: 'mcq', value: null };
    case 'sata':
      return { type: 'sata', value: [] };
    case 'order': {
      const ids = q.options.map((_, i) => i);
      let order = shuffle(ids);
      // Never present an ordering question already solved.
      for (let tries = 0; tries < 5 && order.every((v, i) => v === i) && ids.length > 1; tries++) order = shuffle(ids);
      if (order.every((v, i) => v === i) && ids.length > 1) order = [...ids].reverse();
      return { type: 'order', value: order, touched: false };
    }
    case 'matrix':
      return { type: 'matrix', value: q.rows.map(() => null) };
    case 'dropdown':
      return { type: 'dropdown', value: q.blanks.map(() => null) };
    case 'highlight':
      return { type: 'highlight', value: [] };
    case 'bowtie':
      return { type: 'bowtie', value: { condition: null, actions: [], parameters: [] } };
    case 'calc':
      return { type: 'calc', value: '' };
  }
}

/** Reads a typed answer. Numbers: commas and trailing units are ignored. Times: 0730, 730, 07:30, 7:30 pm. */
export function parseCalcInput(raw: string, format?: 'number' | 'time'): number | null {
  const s = raw.trim().toLowerCase().replace(/,/g, '');
  if (!s) return null;
  if (format === 'time') {
    const m = s.match(/^(\d{1,2}):?(\d{2})\s*(a\.?m\.?|p\.?m\.?)?$/);
    if (!m) return null;
    let h = Number(m[1]);
    const min = Number(m[2]);
    if (m[3]) {
      if (h < 1 || h > 12) return null;
      const pm = m[3].startsWith('p');
      h = h === 12 ? (pm ? 12 : 0) : pm ? h + 12 : h;
    }
    if (h > 24 || min > 59) return null;
    return (h % 24) * 100 + min;
  }
  const m = s.match(/^[+-]?(\d+\.?\d*|\.\d+)(\s*[a-z/%²µ]+[a-z/%²µ ]*)?$/);
  return m ? Number(m[0].match(/^[+-]?(\d+\.?\d*|\.\d+)/)![0]) : null;
}

export function calcCorrect(q: CalcQuestion, raw: string) {
  const v = parseCalcInput(raw, q.format);
  if (v === null) return false;
  return [q.answer, ...(q.accept ?? [])].some((a) => Math.abs(a - v) < 1e-9);
}

export const fmtCalc = (q: CalcQuestion, v = q.answer) =>
  q.format === 'time' ? String(v).padStart(4, '0') : `${v.toLocaleString('en-US', { maximumFractionDigits: 4 })}${q.unit ? ' ' + q.unit : ''}`;

/** Diagnostic notes on a typed answer: notation habits and the classic error patterns. */
export function calcNotes(q: CalcQuestion, raw: string): string[] {
  const out: string[] = [];
  const s = raw.trim();
  const v = parseCalcInput(s, q.format);
  if (v === null || q.format === 'time') return out;
  if (/^\.\d/.test(s)) out.push('Always write a leading zero (0.5, not .5) — a missed decimal point turns .5 into 5.');
  if (/\.\d*0(\s|$|[a-z])/i.test(s) && !/^0\.0*$/.test(s)) out.push('Avoid trailing zeros (5, not 5.0) — they can be misread as a dose 10 times larger.');
  if (calcCorrect(q, s)) return out;
  const near = (x: number) => Math.abs(x - q.answer) <= Math.max(1e-9, Math.abs(q.answer) * 0.005);
  const step = 10 ** -q.decimals;
  if (Math.abs(v - q.answer) <= step * 1.5) out.push(`Close — check your rounding. The question asks for ${q.decimals === 0 ? 'a whole number' : q.decimals === 1 ? 'the nearest tenth' : 'the nearest hundredth'}, rounding only the final answer.`);
  else if (near(v / 1000) || near(v * 1000)) out.push('Your answer is off by a factor of 1,000 — check the g/mg/mcg conversion.');
  else if (near(v / 60) || near(v * 60)) out.push('Your answer is off by a factor of 60 — check minutes versus hours.');
  else if (near(v / 2.2) || near(v * 2.2)) out.push('Your answer is off by a factor of 2.2 — check the pounds-to-kilograms step.');
  else if (near(v / 10) || near(v * 10)) out.push('Your answer is off by a factor of 10 — check the decimal point.');
  return out;
}

/** Segments of a highlight passage: even indices are plain text, odd indices are selectable. */
export function highlightSegments(passage: string) {
  return passage.split(/\{\{([\s\S]*?)\}\}/);
}

export function isAnswered(r: Response): boolean {
  switch (r.type) {
    case 'mcq':
      return r.value !== null;
    case 'sata':
      return r.value.length > 0;
    case 'order':
      return r.touched;
    case 'matrix':
    case 'dropdown':
      return r.value.every((v) => v !== null);
    case 'highlight':
      return r.value.length > 0;
    case 'bowtie':
      return r.value.condition !== null && r.value.actions.length === 2 && r.value.parameters.length === 2;
    case 'calc':
      return r.value.trim() !== '';
  }
}

export interface Score {
  /** 0..1 credit using NGN-style partial scoring. */
  score: number;
  /** Full credit only. */
  correct: boolean;
  earned: number;
  possible: number;
}

/**
 * NGN-inspired scoring:
 * - mcq / order: 0/1
 * - sata: +/- (each correct pick +1, each wrong pick −1, floor 0)
 * - matrix / dropdown: 0/1 per row or blank
 */
export function scoreResponse(q: Question, r: Response): Score {
  if (q.type !== r.type) return { score: 0, correct: false, earned: 0, possible: 1 };
  switch (q.type) {
    case 'mcq': {
      const ok = (r as Extract<Response, { type: 'mcq' }>).value === q.answer;
      return { score: ok ? 1 : 0, correct: ok, earned: ok ? 1 : 0, possible: 1 };
    }
    case 'sata': {
      const picked = new Set((r as Extract<Response, { type: 'sata' }>).value);
      const key = new Set(q.answer);
      let pts = 0;
      picked.forEach((i) => (pts += key.has(i) ? 1 : -1));
      const earned = Math.max(0, pts);
      const exact = picked.size === key.size && [...key].every((i) => picked.has(i));
      return { score: earned / key.size, correct: exact, earned, possible: key.size };
    }
    case 'order': {
      const v = (r as Extract<Response, { type: 'order' }>).value;
      const ok = v.length === q.options.length && v.every((x, i) => x === i);
      return { score: ok ? 1 : 0, correct: ok, earned: ok ? 1 : 0, possible: 1 };
    }
    case 'matrix': {
      const v = (r as Extract<Response, { type: 'matrix' }>).value;
      const earned = q.answer.filter((a, i) => v[i] === a).length;
      return { score: earned / q.answer.length, correct: earned === q.answer.length, earned, possible: q.answer.length };
    }
    case 'dropdown': {
      const v = (r as Extract<Response, { type: 'dropdown' }>).value;
      const earned = q.blanks.filter((b, i) => v[i] === b.answer).length;
      return { score: earned / q.blanks.length, correct: earned === q.blanks.length, earned, possible: q.blanks.length };
    }
    case 'highlight': {
      const picked = new Set((r as Extract<Response, { type: 'highlight' }>).value);
      const key = new Set(q.answer);
      let pts = 0;
      picked.forEach((i) => (pts += key.has(i) ? 1 : -1));
      const earned = Math.max(0, pts);
      const exact = picked.size === key.size && [...key].every((i) => picked.has(i));
      return { score: earned / key.size, correct: exact, earned, possible: key.size };
    }
    case 'bowtie': {
      const v = (r as Extract<Response, { type: 'bowtie' }>).value;
      const earned =
        (v.condition === q.condition.answer ? 1 : 0) +
        v.actions.filter((a) => q.actions.answer.includes(a)).length +
        v.parameters.filter((a) => q.parameters.answer.includes(a)).length;
      return { score: earned / 5, correct: earned === 5, earned, possible: 5 };
    }
    case 'calc': {
      const ok = calcCorrect(q, (r as Extract<Response, { type: 'calc' }>).value);
      return { score: ok ? 1 : 0, correct: ok, earned: ok ? 1 : 0, possible: 1 };
    }
  }
}

/** Expected seconds for a prepared student; used to flag "slow" answers. */
export const PACE_SECONDS: Record<Question['type'], number> = {
  mcq: 70,
  sata: 100,
  order: 100,
  matrix: 120,
  dropdown: 90,
  highlight: 100,
  bowtie: 150,
  calc: 150,
};

export function isSlow(q: Question, ms: number) {
  return ms / 1000 > PACE_SECONDS[q.type] * (q.difficulty === 3 ? 1.25 : 1);
}

export type Confidence = 'sure' | 'unsure' | 'guess';

export type Mastery = 'mastered' | 'fragile' | 'missed' | 'skipped';

/**
 * Correct answers can still be shaky. A correct answer is "fragile" if the student needed a hint,
 * wasn't confident, or took much longer than a prepared student would.
 */
export function classify(opts: {
  q: Question;
  answered: boolean;
  correct: boolean;
  ms: number;
  hints: number;
  confidence?: Confidence | null;
}): Mastery {
  if (!opts.answered) return 'skipped';
  if (!opts.correct) return 'missed';
  if (opts.hints > 0 || (opts.confidence && opts.confidence !== 'sure') || isSlow(opts.q, opts.ms)) return 'fragile';
  return 'mastered';
}

export function fragileReasons(opts: { q: Question; ms: number; hints: number; confidence?: Confidence | null }) {
  const out: string[] = [];
  if (opts.hints > 0) out.push(opts.hints > 1 ? 'Used 2 hints' : 'Used a hint');
  if (opts.confidence === 'guess') out.push('Guessed');
  else if (opts.confidence === 'unsure') out.push('Unsure');
  if (isSlow(opts.q, opts.ms)) out.push('Slow');
  return out;
}
