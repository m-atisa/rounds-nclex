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
    // "value" may hold several bullets or steps; only a table row is an array itself.
    const items = field === 'rows' ? [value] : [value].flat();
    if (arr) arr.push(...items);
    else if (['bullets', 'steps', 'pearls', 'redFlags', 'recap', 'keyTerms', 'checks', 'mnemonics'].includes(field)) target[field] = items;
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
/** Word and item limits keep every map on one printed page with room to write. */
export function checkMap(key, m) {
  const e = [];
  const E = (x) => e.push(`map ${key} (${m.layout}): ${x}`);
  const text = (v, max, name) => { if (typeof v !== 'string' || !v.trim() || wc(v) > max) E(`${name} must be 1–${max} words: ${JSON.stringify(v)?.slice(0, 90)}`); else if (/[<>]|—/.test(v)) E(`${name}: no HTML, "<", ">" or em dash: ${v.slice(0, 60)}`); };
  const list = (v, lo, hi, max, name) => { if (!Array.isArray(v) || v.length < lo || v.length > hi) return E(`${name} needs ${lo}–${hi} items`); v.forEach((x, i) => text(x, max, `${name}[${i}]`)); };
  const arr = (v, lo, hi, name, fn) => { if (!Array.isArray(v) || v.length < lo || v.length > hi) return E(`${name} needs ${lo}–${hi} items`); v.forEach((x, i) => fn(x, `${name}[${i}]`)); };
  const kind = (b, n) => { if (!KINDS.includes(b.kind)) E(`${n}.kind "${b.kind}" not one of ${KINDS.join('|')}`); };
  text(m.center, 7, 'center'); text(m.note, 20, 'note'); text(m.nclex, 26, 'nclex'); text(m.hook, 24, 'hook');
  arr(m.cues, 3, 4, 'cues', (c, n) => { text(c.see, 11, n + '.see'); text(c.do, 11, n + '.do'); });
  const box = (b, n, lo, hi, w = 13) => { text(b.title, 6, n + '.title'); kind(b, n); list(b.points, lo, hi, w, n + '.points'); };
  switch (m.layout) {
    case 'hub':
      arr(m.branches, 6, 6, 'branches', (b, n) => { box(b, n, 3, 4); text(b.link, 5, n + '.link'); });
      arr(m.links, 2, 3, 'links', (l, n) => { text(l.label, 11, n + '.label'); if (!(l.from >= 0 && l.from < 6 && l.to >= 0 && l.to < 6 && l.from !== l.to)) E(n + ' from/to must be two different boxes 0–5'); });
      break;
    case 'flow':
      arr(m.steps, 4, 6, 'steps', (s, n) => { box(s, n, 2, 4, 12); if (s.next !== undefined) text(s.next, 4, n + '.next'); });
      break;
    case 'cycle':
      arr(m.steps, 4, 6, 'steps', (s, n) => { box(s, n, 2, 3, 12); text(s.next, 6, n + '.next'); });
      break;
    case 'compare':
      arr(m.columns, 2, 4, 'columns', (c, n) => { text(c.title, 5, n + '.title'); kind(c, n); });
      arr(m.rows, 4, 6, 'rows', (r, n) => { text(r.label, 4, n + '.label'); list(r.cells, m.columns?.length, m.columns?.length, m.columns?.length > 2 ? 12 : 16, n + '.cells'); });
      list(m.shared, 2, 3, 13, 'shared'); text(m.tell, 30, 'tell');
      break;
    case 'tree':
      arr(m.groups, 2, 5, 'groups', (g, n) => { text(g.title, 5, n + '.title'); kind(g, n); text(g.link, 3, n + '.link'); arr(g.children, 1, 3, n + '.children', (c, k) => { text(c.title, 6, k + '.title'); list(c.points, 1, 3, 11, k + '.points'); }); });
      break;
    case 'pathway':
      list(m.causes, 3, 5, 10, 'causes'); list(m.chain, 3, 5, 12, 'chain'); list(m.early, 2, 4, 9, 'early'); list(m.late, 2, 4, 9, 'late');
      arr(m.actions, 3, 5, 'actions', (a, n) => { text(a.do, 9, n + '.do'); text(a.why, 10, n + '.why'); });
      break;
    case 'ladder':
      text(m.axis, 7, 'axis');
      arr(m.levels, 3, 5, 'levels', (l, n) => { text(l.title, 6, n + '.title'); list(l.signs, 2, 3, 11, n + '.signs'); text(l.do, 14, n + '.do'); });
      break;
    case 'decide':
      text(m.start, 14, 'start'); text(m.otherwise, 22, 'otherwise');
      arr(m.checks, 3, 5, 'checks', (c, n) => { text(c.ask, 14, n + '.ask'); text(c.yes, 11, n + '.yes'); text(c.why, 13, n + '.why'); });
      break;
    default:
      E('layout must be hub|flow|cycle|compare|tree|pathway|ladder|decide');
  }
  return e;
}
