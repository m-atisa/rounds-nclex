// Reviewed corrections live in content/corrections/*.json and are applied on top of content/*.js at import time,
// so every change to a lesson or question keeps its reason. See docs/audit-2026-12.md for the format.
import fs from 'node:fs';
import path from 'node:path';
const root = new URL('../../', import.meta.url).pathname;
const plain = (s) => String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const Q_FIELDS = ['stem', 'options', 'answer', 'optionRationales', 'rationale', 'takeaway', 'hintContent', 'hintStrategy', 'difficulty', 'priority', 'bestAnswer', 'cjmm', 'focus', 'clientNeed', 'topic', 'alsoTests', 'guide', 'hl', 'note', 'accept', 'steps', 'exhibit', 'ref'];
const COURSE_FIELDS = ['note', 'guide', 'hl', 'difficulty', 'topic', 'moduleId', 'cjmm', 'focus', 'clientNeed'];

export function readJsonDir(dir) {
  const d = path.join(root, dir);
  if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d).filter((f) => f.endsWith('.json')).sort().map((f) => ({ f, data: JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')) }));
}

export function applyQuestion(q, c, courseTest = false) {
  const errs = [];
  for (const [k, v] of Object.entries(c.set)) {
    const m = k.match(/^(\w+)(?:\[(\d+)\])?$/);
    if (!m || !(courseTest ? COURSE_FIELDS : Q_FIELDS).includes(m[1])) { errs.push(`${c.id}: can't set "${k}"`); continue; }
    if (m[2] === undefined) q[m[1]] = v;
    else if (Array.isArray(q[m[1]]) && Number(m[2]) < q[m[1]].length) q[m[1]][Number(m[2])] = v;
    else errs.push(`${c.id}: no ${k}`);
  }
  return errs;
}

/** Runs fn on every visible string of a topic; fn returns the new string. */
function mapStrings(o, fn) {
  for (const k of Object.keys(o)) {
    if (k === 'id' || k === 'exemplar') continue;
    if (typeof o[k] === 'string') o[k] = fn(o[k]);
    else if (o[k] && typeof o[k] === 'object') mapStrings(o[k], fn);
  }
}

export function applyLesson(t, c) {
  const E = (m) => [`${c.lesson}: ${m}`];
  const sec = (h) => t.sections?.find((s) => plain(s.heading) === plain(h));
  if (c.find !== undefined) {
    let n = 0;
    mapStrings(t, (s) => { n += s.split(c.find).length - 1; return s; });
    if (n !== 1 && !(c.all && n > 0)) return E(`"find" matched ${n} times: ${c.find.slice(0, 70)}`);
    mapStrings(t, (s) => s.split(c.find).join(c.replace));
    return [];
  }
  if (c.append) {
    const { section, field, value } = c.append;
    const target = section ? sec(section) : t;
    if (!target) return E(`no section "${section}"`);
    const arr = field === 'rows' ? target.table?.rows : target[field];
    if (field === 'rows' && (!arr || value.length !== target.table.headers.length)) return E(`bad row for "${section}"`);
    if (arr) arr.push(value);
    else if (['bullets', 'steps', 'pearls', 'redFlags', 'recap', 'keyTerms', 'checks', 'mnemonics'].includes(field)) target[field] = [value];
    else return E(`can't append to "${field}"`);
    return [];
  }
  if (c.add) {
    const i = t.sections.findIndex((s) => plain(s.heading) === plain(c.add.after));
    if (i < 0) return E(`no section "${c.add.after}"`);
    if (!c.add.section?.heading || !c.add.section.keyIdea || !c.add.section.source) return E('added section needs heading, keyIdea, source');
    t.sections.splice(i + 1, 0, c.add.section);
    return [];
  }
  if (c.setSection) {
    const s = sec(c.setSection);
    if (!s) return E(`no section "${c.setSection}"`);
    Object.assign(s, c.set);
    return [];
  }
  return E('unknown correction');
}

const KINDS = ['concept', 'cause', 'sign', 'test', 'action', 'med', 'teach', 'danger'];
const wc = (s) => plain(s).split(' ').filter(Boolean).length;
export function checkMap(key, m) {
  const e = [];
  const E = (x) => e.push(`map ${key}: ${x}`);
  if (!m.center || wc(m.center) > 7) E('center must be 1–7 words');
  if (!m.note || wc(m.note) > 20) E('note must be 1–20 words');
  if (m.branches?.length !== 6) E('needs exactly 6 branches');
  m.branches?.forEach((b, i) => {
    if (!b.title || wc(b.title) > 6) E(`branch ${i} title must be 1–6 words`);
    if (!b.link || wc(b.link) > 5) E(`branch ${i} link must be 1–5 words`);
    if (!KINDS.includes(b.kind)) E(`branch ${i} kind "${b.kind}" not one of ${KINDS.join('|')}`);
    if (!(b.points?.length >= 3 && b.points.length <= 4)) E(`branch ${i} needs 3–4 points`);
    b.points?.forEach((p) => wc(p) > 14 && E(`branch ${i} point over 14 words: ${p}`));
  });
  if (!(m.links?.length >= 2 && m.links.length <= 4)) E('needs 2–4 links');
  m.links?.forEach((l) => { if (!(l.from >= 0 && l.from < 6 && l.to >= 0 && l.to < 6 && l.from !== l.to && l.label && wc(l.label) <= 12)) E('bad link ' + JSON.stringify(l)); });
  if (!m.nclex || wc(m.nclex) > 30) E('nclex must be 1–30 words');
  return e;
}
