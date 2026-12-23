import data from '../data/course/links.json';
import { MODULE_BY_ID } from '../data';
import type { Question } from '../data/types';
import type { Pack, PackDoc, PackLine, PackPage } from '../store/coursePack';
import { guideFor } from './guide';
import { correctText, plain, queryOf, sectionLines, terms } from './guideMatch';

/**
 * Links lessons and questions to the original course files.
 * The repository only knows file titles and page numbers; the pages themselves come from the student's own pack.
 */
export interface DocInfo {
  id: string;
  title: string;
  unit: string;
  mods: string[];
  kind: 'slides' | 'guide' | 'reading' | 'handout';
  pages: number;
}
export interface PageRef {
  doc: string;
  /** 1-based page or slide number. */
  n: number;
}
type Links = Record<string, Record<string, string[]>>;
export const DOCS = data.docs as DocInfo[];
const LINKS = data.links as Links;
const OWN = data.questions as Record<string, string[]>;
export const DOC_BY_ID: Record<string, DocInfo> = Object.fromEntries(DOCS.map((d) => [d.id, d]));
export const DOC_UNITS = [...new Set(DOCS.map((d) => d.unit))];

const parse = (s: string): PageRef => {
  const [doc, n] = s.split(' ');
  return { doc, n: Number(n) };
};
export const same = (a: PageRef, b: PageRef) => a.doc === b.doc && a.n === b.n;
const uniq = (refs: PageRef[]) => refs.filter((r, i) => refs.findIndex((x) => same(x, r)) === i);

export const pageWord = (doc: string) => (DOC_BY_ID[doc]?.kind === 'slides' ? 'slide' : 'page');
export const refLabel = (r: PageRef) => `${DOC_BY_ID[r.doc].title}, ${pageWord(r.doc)} ${r.n}`;
export const refHref = (r: PageRef) => `/files/${r.doc}?p=${r.n}`;

/** Pages a lesson part cites, best match first. */
export function partPages(moduleId: string, topicId: string, sec: number): PageRef[] {
  const s = MODULE_BY_ID[moduleId]?.topics.find((t) => t.id === topicId)?.sections?.[sec];
  return s ? (LINKS[`${moduleId}:${topicId}`]?.[plain(s.heading)] ?? []).map(parse) : [];
}

/** Every page a lesson cites, grouped by file, with the lesson parts each page supports. */
export function lessonPages(moduleId: string, topicId: string) {
  const t = MODULE_BY_ID[moduleId]?.topics.find((x) => x.id === topicId);
  const by = new Map<string, Map<number, number[]>>();
  t?.sections?.forEach((_, sec) =>
    partPages(moduleId, topicId, sec).forEach(({ doc, n }) => {
      const pages = by.get(doc) ?? by.set(doc, new Map()).get(doc)!;
      pages.set(n, [...(pages.get(n) ?? []), sec]);
    }),
  );
  return [...by].map(([doc, pages]) => ({ doc, pages: [...pages].sort((a, b) => a[0] - b[0]).map(([n, parts]) => ({ n, parts })) })).sort((a, b) => b.pages.length - a.pages.length);
}

/** Lesson parts that teach a given page. */
export function lessonsOn(ref: PageRef): { moduleId: string; topicId: string; sec: number; title: string; heading: string }[] {
  const key = `${ref.doc} ${ref.n}`;
  const out = [];
  for (const [k, parts] of Object.entries(LINKS)) {
    const [moduleId, topicId] = k.split(':');
    const t = MODULE_BY_ID[moduleId]?.topics.find((x) => x.id === topicId);
    for (const [h, pages] of Object.entries(parts)) {
      if (!t || !pages.includes(key) || /^Course source/i.test(h)) continue;
      const sec = t.sections?.findIndex((s) => plain(s.heading) === h) ?? -1;
      if (sec >= 0) out.push({ moduleId, topicId, sec, title: t.title, heading: h });
    }
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Matching against the pack's text                                     */
/* ------------------------------------------------------------------ */

type Query = Map<string, number>;
interface DocIndex {
  pages: Map<string, number>[];
  idf: (t: string) => number;
}
const cache = new WeakMap<PackDoc, DocIndex>();
/** Drops bullet marks; slide bullets often come through as private-use symbols. */
export const cleanLine = (s: string) => s.replace(/\p{Co}/gu, '').replace(/https?:\/\/\S+/g, '').replace(/^\s*[•▪◦●○*–-]\s+/, '').trim();
export const pageText = (p: PackPage) => [...p.lines.map((l) => l[0]), ...(p.notes ?? [])].join(' ');

function indexOf(d: PackDoc): DocIndex {
  const hit = cache.get(d);
  if (hit) return hit;
  const df = new Map<string, number>();
  const pages = d.pages.map((p) => {
    const tf = new Map<string, number>();
    terms(pageText(p)).forEach((t) => tf.set(t, (tf.get(t) ?? 0) + 1));
    tf.forEach((_, t) => df.set(t, (df.get(t) ?? 0) + 1));
    return tf;
  });
  const N = pages.length + 1;
  const ix = { pages, idf: (t: string) => Math.log(1 + (N - (df.get(t) ?? 0) + 0.5) / ((df.get(t) ?? 0) + 0.5)) };
  cache.set(d, ix);
  return ix;
}

export function partQuery(moduleId: string, topicId: string, sec: number): Query {
  const s = MODULE_BY_ID[moduleId]?.topics.find((t) => t.id === topicId)?.sections?.[sec];
  const q: Query = new Map();
  if (!s) return q;
  new Set(terms(s.heading)).forEach((t) => q.set(t, 3));
  sectionLines(s).forEach((l) => /^[ec]/.test(l.key) || new Set(terms(l.html)).forEach((t) => q.set(t, Math.min(3, (q.get(t) ?? 0) + 1))));
  return q;
}

export interface PageHit extends PageRef {
  /** The question or its lesson cites this page (otherwise it was found by its wording). */
  cited: boolean;
}

/**
 * Pages of the course files that support a question's answer, best first (at most four).
 * Without a pack only the lesson's citations are known. With one, the wording decides the order,
 * and other pages of the same module can be used when the lesson part cites none.
 */
export function questionPages(q: Question, pack: Pack | null): PageHit[] {
  const g = guideFor(q);
  const hits = g ? [g.main, ...g.more] : [];
  const own = (OWN[q.id] ?? []).map(parse);
  const cited = uniq([...own, ...hits.flatMap((h) => partPages(q.moduleId, h.topicId, h.sec))]);
  if (!pack) return cited.slice(0, 4).map((r) => ({ ...r, cited: true }));
  const query = queryOf(q);
  const lesson = lessonPages(q.moduleId, q.topic).flatMap((d) => d.pages.map((p) => ({ doc: d.doc, n: p.n })));
  const module = pack.docs.filter((d) => d.mods.includes(q.moduleId)).flatMap((d) => d.pages.map((_, i) => ({ doc: d.id, n: i + 1 })));
  let total = 0;
  query.forEach((w) => (total += w));
  const scored = uniq([...cited, ...lesson, ...module]).flatMap((r) => {
    const d = pack.byId[r.doc];
    if (!d?.pages[r.n - 1]) return [];
    const { pages, idf } = indexOf(d);
    let v = 0;
    let seen = 0;
    query.forEach((w, t) => {
      const tf = pages[r.n - 1].get(t);
      if (!tf) return;
      seen += w;
      v += w * idf(t) * ((tf * 2.2) / (tf + 1.2));
    });
    const isCited = cited.some((c) => same(c, r));
    const prior = own.some((c) => same(c, r)) ? 1.25 : isCited ? 1 : lesson.some((c) => same(c, r)) ? 0.7 : 0.55;
    return [{ ...r, cited: isCited, v: v * prior, seen: seen / total }];
  });
  scored.sort((a, b) => b.v - a.v);
  const best = scored[0];
  // Too little of the answer on any page: better no link than a misleading one.
  if (!best || (!best.cited && best.seen < 0.3)) return cited.slice(0, 1).map((r) => ({ ...r, cited: true }));
  return scored.filter((x) => x === best || (x.v >= best.v * 0.6 && (x.cited || x.seen >= 0.3))).slice(0, 4).map(({ doc, n, cited: c }) => ({ doc, n, cited: c }));
}

/* ------------------------------------------------------------------ */
/* Highlights                                                           */
/* ------------------------------------------------------------------ */

export interface Unit {
  text: string;
  lines: PackLine[];
}
/** Joins the wrapped lines of one bullet or sentence, so a highlight never stops mid-thought. */
export function unitsOf(p: PackPage, prose = false): Unit[] {
  const out: Unit[] = [];
  const edge = new Map<number, number>();
  p.lines.forEach((l) => edge.set(l[5], Math.max(edge.get(l[5]) ?? 0, l[1] + l[3])));
  let last: PackLine | null = null;
  for (const l of p.lines) {
    const cur = out[out.length - 1];
    const near = last && l[5] === last[5] && Math.abs(l[2] - last[2]) < last[4] * 2.2;
    const flows = last && (/^[a-z(,&]/.test(l[0]) || /[,;:(–-]$|\b(and|or|of|the|to|a|in|with|for|by|is|are)$/i.test(last[0])) && !/^[•▪◦●○*–-]\s/.test(l[0]);
    // In running text a line that fills its column and doesn't end a sentence carries on below.
    const wraps = prose && last && cur && cur.lines.length < 5 && last[1] + last[3] > (edge.get(last[5]) ?? 0) - 45 && !/[.?!:]$/.test(last[0]) && !/^([•▪◦●○*■–-]|\d+[.)])\s/.test(l[0]);
    if (cur && near && (flows || wraps)) {
      cur.lines.push(l);
      cur.text += ' ' + l[0];
    } else out.push({ text: l[0], lines: [l] });
    last = l;
  }
  return out;
}

export interface Marks {
  units: Unit[];
  notes: Set<number>;
  /** How much of what decides the question these lines contain (0–1). */
  strength: number;
}
/** The lines of a page (and its speaker notes) that carry the answer. */
export function pageMarks(d: PackDoc, n: number, query: Query, max = 4): Marks {
  const p = d.pages[n - 1];
  const { idf } = indexOf(d);
  const units = unitsOf(p, d.kind !== 'slides');
  const rate = (text: string) => {
    const ts = new Set(terms(text));
    let v = 0;
    let c = 0;
    ts.forEach((t) => {
      const w = query.get(t);
      if (!w) return;
      c++;
      v += w * idf(t);
    });
    return c >= 2 || (c === 1 && ts.size <= 2 && v > 3) ? v / Math.pow(Math.max(5, ts.size), 0.5) : 0;
  };
  const a = units.map((u, i) => ({ i, note: false, v: rate(u.text) * (i === 0 && u.lines[0][2] < 250 ? 0.3 : 1) }));
  const b = (p.notes ?? []).map((t, i) => ({ i, note: true, v: rate(t) * 0.9 }));
  const all = [...a, ...b].filter((x) => x.v > 0).sort((x, y) => y.v - x.v);
  const keep = all.filter((x) => x.v >= all[0].v * 0.6).slice(0, max);
  const seen = new Set(keep.flatMap((x) => terms(x.note ? p.notes![x.i] : units[x.i].text)));
  let hit = 0;
  let total = 0;
  query.forEach((w, t) => {
    const v = w * idf(t);
    total += v;
    if (seen.has(t)) hit += v;
  });
  return { strength: total ? hit / total : 0, units: keep.filter((x) => !x.note).sort((x, y) => x.i - y.i).map((x) => units[x.i]), notes: new Set(keep.filter((x) => x.note).map((x) => x.i)) };
}

/**
 * How closely highlighted lines match a question. Shared words can't prove a line supports the answer,
 * so the panel only ever says "what your course says about this", and says less when the match is thin.
 */
export function matchLevel(q: Question, m: Marks, notes: string[] = []): 'close' | 'loose' | 'none' {
  if ((!m.units.length && !m.notes.size) || m.strength < 0.03) return 'none';
  const seen = new Set([...m.units.map((u) => u.text), ...[...m.notes].map((i) => notes[i])].flatMap((t) => terms(t)));
  const deciding = new Set([...terms(correctText(q)), ...terms(q.takeaway || q.rationale)]);
  return m.strength >= 0.08 && [...deciding].filter((t) => seen.has(t)).length >= 2 ? 'close' : 'loose';
}

/** Pages whose text contains every search word. */
export function searchPack(pack: Pack, text: string, docId?: string, limit = 60): { ref: PageRef; line: string }[] {
  const words = text.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return [];
  const out: { ref: PageRef; line: string; v: number }[] = [];
  for (const d of pack.docs) {
    if (docId && d.id !== docId) continue;
    d.pages.forEach((p, i) => {
      const lines = [...p.lines.map((l) => l[0]), ...(p.notes ?? [])];
      const low = lines.join(' ').toLowerCase();
      if (!words.every((w) => low.includes(w))) return;
      const best = lines.map((l) => ({ l, c: words.filter((w) => l.toLowerCase().includes(w)).length })).sort((a, b) => b.c - a.c)[0];
      out.push({ ref: { doc: d.id, n: i + 1 }, line: cleanLine(best.l), v: best.c + (i ? 0 : -0.5) + (words.every((w) => p.lines[0]?.[0].toLowerCase().includes(w)) ? 2 : 0) });
    });
  }
  return out.sort((a, b) => b.v - a.v).slice(0, limit);
}
/** Lines containing any of the words typed in a search box. */
export function searchMarks(p: PackPage, text: string): Marks {
  const words = text.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
  const has = (s: string) => words.some((w) => s.toLowerCase().includes(w));
  return { strength: 1, units: words.length ? p.lines.filter((l) => has(l[0])).map((l) => ({ text: l[0], lines: [l] })) : [], notes: new Set((p.notes ?? []).flatMap((t, i) => (words.length && has(t) ? [i] : []))) };
}
