import type { Question, Topic, TopicSection } from '../data/types';

/**
 * Finds the part(s) of the study guide that teach what a question asks, and the exact lines to highlight.
 * Pure (no store, no content import): used by the study-guide panel, the lesson pages and the audit scripts.
 *
 * Scoring is BM25 over the lesson parts of the question's module. The query is weighted toward what decides
 * the question (the correct answer, takeaway and rationale). The question's own lesson is preferred.
 * A question can override the match with `guide: ["topicId|Heading"]` and the lines with `hl: ["exact text"]`.
 */

export interface GuideModule {
  id: string;
  topics: Topic[];
}
export interface GuideHit {
  topicId: string;
  /** Index into topic.sections. */
  sec: number;
  /** Line keys to highlight, see sectionLines(). */
  lines: string[];
}
export interface GuideMatch {
  main: GuideHit;
  /** Other parts that supply something the main part doesn't (at most two). */
  more: GuideHit[];
}

const STOP = new Set(
  ('a an and are as at be been but by can could did do does for from had has have he her hers him his how i if in into is it its may me more most my no not of on or our she should so some such than that the their them then there these they this those to too up us was we were what when which while who why will with would you your ' +
    'client clients patient patients nurse nurses nursing correct incorrect answer option choice question because about after before also only just other each any all both one two first best need needs give gives make makes take takes help helps').split(' '),
);

export const plain = (s: unknown) =>
  String(s ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&[a-z]+;|&#\d+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function stem(w: string) {
  if (w.length <= 4) return w.endsWith('s') && !w.endsWith('ss') && w.length > 3 ? w.slice(0, -1) : w;
  return w
    .replace(/(ations?|ings?|ments?|edly|ally|ies|ied|ed|es|s|ly|e|y)$/, '')
    .replace(/(.)\1$/, '$1');
}
const SUB: Record<string, string> = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '⁺': '', '⁻': '', '²': '2', '³': '3' };
export function terms(s: unknown): string[] {
  return plain(s)
    .toLowerCase()
    .replace(/[₀-₄⁺⁻²³]/g, (c) => SUB[c] ?? '')
    .replace(/[^a-z0-9.%/]+/g, ' ')
    .split(' ')
    .map((w) => w.replace(/^[./%]+|[./]+$/g, ''))
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map(stem)
    .filter((w) => w.length > 1);
}

/** Splits HTML text into sentences, never inside a tag pair (so each piece can be wrapped in <mark>). */
export function splitSentences(html: string): string[] {
  const raw = html.split(/(?<=[.!?](?:["”’)]|<\/(?:b|strong|em|i)>)*)\s+(?=(?:<(?:b|strong|em|i)>)?["“(]?[A-Z0-9])/);
  const out: string[] = [];
  let buf = '';
  for (const p of raw) {
    buf = buf ? `${buf} ${p}` : p;
    const open = (buf.match(/<(?!\/|br)[a-z]/gi) ?? []).length;
    const close = (buf.match(/<\//g) ?? []).length;
    if (open === close && !/\b(?:vs|e\.g|i\.e|Dr|Mr|Ms|Mrs|approx)\.$/.test(buf)) {
      out.push(buf);
      buf = '';
    }
  }
  if (buf) out.push(buf);
  return out;
}

/** Paragraphs of a body field. Anything that isn't a <p> stays whole. */
export function paragraphs(html: string): { html: string; p: boolean }[] {
  if (!/<p[\s>]/.test(html)) return [{ html, p: true }];
  const out: { html: string; p: boolean }[] = [];
  let last = 0;
  for (const m of html.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g)) {
    const between = html.slice(last, m.index).trim();
    if (between) out.push({ html: between, p: false });
    out.push({ html: m[1], p: true });
    last = m.index + m[0].length;
  }
  const tail = html.slice(last).trim();
  if (tail) out.push({ html: tail, p: false });
  return out;
}

/** Every highlightable line of a part: k = key idea, p:para:sentence, b = bullet, s = step, r = table row, e = example sentence. */
export function sectionLines(s: TopicSection): { key: string; html: string }[] {
  const out: { key: string; html: string }[] = [];
  if (s.keyIdea) out.push({ key: 'k', html: s.keyIdea });
  if (s.body)
    paragraphs(s.body).forEach((p, i) => (p.p ? splitSentences(p.html).forEach((x, j) => out.push({ key: `p:${i}:${j}`, html: x })) : out.push({ key: `p:${i}`, html: p.html })));
  s.bullets?.forEach((x, i) => out.push({ key: `b:${i}`, html: x }));
  s.steps?.forEach((x, i) => out.push({ key: `s:${i}`, html: x }));
  s.table?.rows.forEach((r, i) => out.push({ key: `r:${i}`, html: r.join(' · ') }));
  // The self-check is only used when a question's hand-picked line points at it.
  if (s.check) out.push({ key: 'c', html: s.check.a });
  if (s.example) paragraphs(s.example).forEach((p, i) => (p.p ? splitSentences(p.html).forEach((x, j) => out.push({ key: `e:${i}:${j}`, html: x })) : out.push({ key: `e:${i}`, html: p.html })));
  return out;
}

const SKIP = /^(Course source|Lesson roadmap)/i;
/** Parts that restate rather than teach rank a little lower. */
const softness = (h = '') => (/^How the NCLEX tests/i.test(h) ? 0.55 : /^Worked case/i.test(h) ? 0.6 : /^Common traps/i.test(h) ? 0.8 : 1);

interface Doc {
  topicId: string;
  sec: number;
  heading: string;
  tf: Map<string, number>;
  len: number;
}
interface Index {
  docs: Doc[];
  idf: Map<string, number>;
  avg: number;
}
const cache = new WeakMap<GuideModule, Index>();

function indexOf(m: GuideModule): Index {
  const hit = cache.get(m);
  if (hit) return hit;
  const docs: Doc[] = [];
  const df = new Map<string, number>();
  for (const t of m.topics)
    t.sections?.forEach((s, sec) => {
      if (!s.heading || SKIP.test(s.heading)) return;
      const tf = new Map<string, number>();
      const add = (txt: unknown, w: number) => terms(txt).forEach((x) => tf.set(x, (tf.get(x) ?? 0) + w));
      add(s.heading, 3);
      add(s.keyIdea, 2);
      sectionLines(s).forEach((l) => l.key !== 'k' && l.key !== 'c' && add(l.html, 1));
      add([s.analogy, s.check?.q, s.check?.a, s.table?.caption, s.table?.headers.join(' ')].join(' '), 0.6);
      let len = 0;
      tf.forEach((v) => (len += v));
      for (const k of tf.keys()) df.set(k, (df.get(k) ?? 0) + 1);
      docs.push({ topicId: t.id, sec, heading: s.heading, tf, len });
    });
  const idf = new Map<string, number>();
  df.forEach((n, k) => idf.set(k, Math.log(1 + (docs.length - n + 0.5) / (n + 0.5))));
  const ix = { docs, idf, avg: docs.reduce((a, d) => a + d.len, 0) / Math.max(1, docs.length) };
  cache.set(m, ix);
  return ix;
}

export function correctText(q: Question): string {
  if (q.type === 'mcq') return q.options[q.answer] ?? '';
  if (q.type === 'sata') return q.answer.map((i) => q.options[i]).join(' ');
  if (q.type === 'calc') return q.steps.join(' ');
  return '';
}

/** What decides a question, as weighted search terms. */
export function queryOf(q: Question): Map<string, number> {
  const w = new Map<string, number>();
  // Repeats inside one field count once, so a long rationale can't drown out the answer.
  const add = (txt: unknown, k: number) => new Set(terms(txt)).forEach((x) => w.set(x, (w.get(x) ?? 0) + k));
  add(correctText(q), 2);
  add(q.takeaway, 2);
  add(q.rationale, 1.5);
  add(q.stem, 1);
  add(q.ref.split('·').slice(1).join(' '), 0.6);
  return w;
}

const bm = (tf: number, len: number, avg: number) => (tf * 2.2) / (tf + 1.2 * (0.35 + (0.65 * len) / avg));

/** Lines holding any hand-picked snippet; a snippet may run over several sentences. */
function pickedLines(s: TopicSection, hl: string[]): string[] {
  const low = (x: string) => plain(x).toLowerCase();
  const letters = (x: string) => low(x).replace(/[^a-z0-9]/g, '');
  const want = hl.flatMap((h) => [h, ...splitSentences(h)]).map(letters).filter((h) => h.length > 7);
  return sectionLines(s)
    .filter((l) => hl.some((h) => low(l.html).includes(low(h))) || want.some((h) => letters(l.html).includes(h)))
    .map((l) => l.key);
}

function linesFor(s: TopicSection, q: Question, query: Map<string, number>, idf: Map<string, number>, max: number): string[] {
  const lines = sectionLines(s).filter((l) => l.key !== 'c');
  if (q.hl?.length) {
    const hit = pickedLines(s, q.hl);
    if (hit.length) return hit;
  }
  const scored = lines
    .map((l) => {
      const ts = new Set(terms(l.html));
      let v = 0;
      ts.forEach((t) => (v += (query.get(t) ?? 0) * (idf.get(t) ?? 0)));
      // Lines about a named case client share words with the stem but teach nothing by themselves.
      const story = l.key.startsWith('e:') || /\bM\.L\.|\d-year-old/.test(plain(l.html)) ? 0.5 : 1;
      return { key: l.key, v: (story * v) / Math.pow(Math.max(6, ts.size), 0.55) };
    })
    .sort((a, b) => b.v - a.v);
  const top = scored[0]?.v ?? 0;
  if (top <= 0) return [];
  return scored.filter((x) => x.v >= top * 0.62).slice(0, max).map((x) => x.key);
}

export function rankSections(q: Question, m: GuideModule) {
  const { docs, idf, avg } = indexOf(m);
  const query = queryOf(q);
  const also = new Set(q.alsoTests ?? []);
  return docs
    .map((d) => {
      let v = 0;
      query.forEach((w, t) => {
        const tf = d.tf.get(t);
        if (tf) v += w * (idf.get(t) ?? 0) * bm(tf, d.len, avg);
      });
      const prior = d.topicId === q.topic ? 1 : also.has(d.topicId) ? 0.75 : 0.5;
      return { d, v: v * prior * softness(d.heading) };
    })
    .sort((a, b) => b.v - a.v);
}

/** Resolves "topicId|Heading" (or just "Heading", for the question's own lesson). */
export function resolveGuideRef(ref: string, q: Pick<Question, 'topic'>, m: GuideModule): { topicId: string; sec: number } | null {
  const [a, b] = ref.includes('|') ? ref.split('|') : [q.topic, ref];
  const t = m.topics.find((x) => x.id === a.trim());
  const sec = t?.sections?.findIndex((s) => plain(s.heading) === plain(b)) ?? -1;
  return t && sec >= 0 ? { topicId: t.id, sec } : null;
}

export function matchGuide(q: Question, m: GuideModule | undefined): GuideMatch | null {
  if (!m) return null;
  const { idf } = indexOf(m);
  const query = queryOf(q);
  const section = (topicId: string, sec: number) => m.topics.find((t) => t.id === topicId)!.sections![sec];
  const hit = (topicId: string, sec: number, max: number): GuideHit => ({ topicId, sec, lines: linesFor(section(topicId, sec), q, query, idf, max) });

  const fixed = (q.guide ?? []).map((g) => resolveGuideRef(g, q, m)).filter((x): x is { topicId: string; sec: number } => !!x);
  if (fixed.length) return { main: hit(fixed[0].topicId, fixed[0].sec, 3), more: fixed.slice(1, 3).map((f) => hit(f.topicId, f.sec, 2)) };

  const ranked = rankSections(q, m);
  // A hand-picked line decides the part when it sits outside the best-ranked one.
  const picked = q.hl?.length ? ranked.slice(0, 40).find((r) => pickedLines(section(r.d.topicId, r.d.sec), q.hl!).length) : undefined;
  const best = picked ?? ranked[0];
  if (!best || best.v <= 0) return null;
  // Another part is worth showing only if it covers deciding terms the main part lacks.
  const covered = new Set(best.d.tf.keys());
  const more: GuideHit[] = [];
  for (const r of ranked.filter((x) => x !== best).slice(0, 7)) {
    if (more.length >= 2 || r.v < best.v * 0.65) break;
    if (/^(How the NCLEX|Worked case)/i.test(r.d.heading)) continue;
    let gain = 0;
    let total = 0;
    query.forEach((w, t) => {
      const x = w * (idf.get(t) ?? 0);
      total += x;
      if (r.d.tf.has(t) && !covered.has(t)) gain += x;
    });
    if (gain / total < 0.15) continue;
    more.push(hit(r.d.topicId, r.d.sec, 2));
    r.d.tf.forEach((_, k) => covered.add(k));
  }
  return { main: hit(best.d.topicId, best.d.sec, 3), more };
}
