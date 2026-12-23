// Links every lesson part to the exact course-file pages it cites.
//   node scripts/course-pack/link.mjs <pack folder> [--report]
// Reads each part's source line ("Perfusion slides 12, 14; Module 16 study guide, p. 1240"), turns it into file + page,
// and orders the pages by how much of the part's wording they contain. Only page numbers are saved in this repository.
import fs from 'node:fs';
import path from 'node:path';
import { plain, queryOf, sectionLines, terms } from '../../src/lib/guideMatch.ts';

const root = path.resolve(import.meta.dirname, '../..');
const work = path.join(path.resolve(process.argv[2]), '.work/page');
const docs = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'docs.json'), 'utf8'));
const byId = Object.fromEntries(docs.map((d) => [d.id, d]));
const text = {};
for (const d of docs) {
  const f = path.join(work, d.id + '.json');
  if (!fs.existsSync(f)) { console.error('not built yet:', d.id); continue; }
  text[d.id] = JSON.parse(fs.readFileSync(f, 'utf8')).map((p) => ({ lines: p.lines.map((l) => l[0]), notes: p.notes ?? [] }));
}

/* ---- names used in citations ---- */
const slidesOf = { vs: 'vital-signs', m36: 'clinical-decision', m9: 'infection', m51: 'safety', m3: 'comfort', m13: 'mobility', m18: 'sensory', m20: 'thermo', m15: 'oxygenation', m16: 'perfusion', m10: 'inflammation', m21: 'tissue', m5: 'elimination', m6: 'fluids', m23: 'cognition', m29: 'self', m38: 'communication', m41: 'teaching', m7: 'wellness', m42: 'accountability', m44: 'ethics', m49: 'legal', m24: 'culture', m30: 'spirituality', m27: 'grief' };
const NAMES = [
  [/unfolding case|Oxygenation and Perfusion (?:unfolding )?case/i, 'oxy-perf-case'],
  [/Respiratory Medications? (?:Visual )?(?:Study )?Guide|respiratory (?:medication|drug) (?:visual|handout|guide)[a-z ]*/i, 'resp-meds'],
  [/Cardiovascular Medications? (?:Visual )?(?:Study )?Guide|cardiovascular (?:medication|drug) (?:visual|handout|guide)[a-z ]*/i, 'cv-meds'],
  [/cardiovascular medications? study sheet/i, 'cv-meds'], [/respiratory medications? study sheet/i, 'resp-meds'], [/final practice test/i, 'final-test'], [/(?:Hearing Impairment \()?Exemplar 18\.A\)?/i, 'sensory'], [/Worksheet Parts?/i, (m) => (m === 'm18' ? 'hearing-worksheet' : null)],
  [/Exemplar 51\.D/i, (m) => (m === 'm51' ? 'guide-51d' : null)],
  [/Exemplars? 51\.[A-C]|Module 51 Exemplars/i, 'ex-51'],
  [/Exemplar 9\.H/i, 'ex-9h'], [/Exemplar 9\.A/i, 'ex-9a'],
  [/Infection worksheet/i, 'infection-worksheet'], [/Antibiotics? study sheets?|Antibiotic sheets?/i, 'antibiotics'], [/PPE (?:handout|poster|image|chart|donning)[a-z ]*|Donning and Doffing/i, 'ppe'],
  [/Textbook reading, The Concept of Infection/i, 'ex-9a'], [/The Concept of Infection/i, 'infection'],
  [/Exemplar 36\.A[A-Za-z ]*/i, 'nursing-process'], [/Exemplar 36\.B[A-Za-z ]*/i, 'plan-of-care'], [/Exemplar 36\.C[A-Za-z ]*/i, 'prioritizing'], [/Module 36 Condensed|condensed slides/i, 'm36-condensed'],
  [/Elimination Lab/i, 'elimination-lab'], [/(?:Module 5 )?(?:Elimination )?Exemplars?(?= slides?| deck|,)/i, (m) => (m === 'm5' ? 'elimination-ex' : null)], [/Joint Lab/i, 'joint-lab'],
  [/Kaplan Basic Fluid[a-z ]*/i, 'kaplan-fluid'], [/Kaplan Fluid Balance/i, 'kaplan-fvd'], [/NMIE[^;]*?practice questions?|Fluid Balance Practice Questions/i, 'nmie-questions'], [/IV Fluids Made/i, 'iv-fluids'], [/NMIE|Nursing Made Insanely Easy/i, 'nmie-ch2'], [/NUR 111/i, 'fluids'],
  [/Cranial Nerve Worksheet/i, 'cranial-worksheet'], [/Hearing Loss Worksheet|Sensory (?:Perception )?worksheet/i, 'hearing-worksheet'], [/Temperature conversion/i, 'temp-practice'], [/Practice Dosage Calc IV/i, 'dosage-iv'],
  [/Exemplar 3\.B|End.of.Life(?: Care)?(?= slides?)/i, 'end-of-life'], [/Exemplar 38\.C|Ex C\b/i, 'comm-exc'], [/Exemplar 38\.D|Ex D\b/i, 'comm-exd'],
  [/(?:Exemplar 42\.A|Ex\.? A|Competence)(?= slides?| deck|,)/i, (m) => (m === 'm42' ? 'competence' : null)],
  [/verbatim account[a-z ]*|Ethical Dilemma (?:account|reading)/i, 'ethics-dilemma'], [/Ethics Letter/i, 'ethics-letter'], [/Further Illustrations[a-z ]*/i, 'ethics-principles'],
  [/Textbook reading, Exemplar 51/i, 'ex-51'], [/Textbook reading/i, (m) => ({ m9: 'ex-9a', m51: 'ex-51' })[m]],
  [/Module (\d+) study guide/i, (m, x) => 'guide-m' + x[1]], [/study guide/i, (m) => 'guide-' + m],
  ...Object.entries({ 'Vital signs': 'vital-signs', 'Clinical Decision Making': 'clinical-decision', Safety: 'safety', Comfort: 'comfort', Mobility: 'mobility', 'Sensory(?: and)? Perception': 'sensory', Thermoregulation: 'thermo', Oxygenation: 'oxygenation', Perfusion: 'perfusion', Inflammation: 'inflammation', 'Tissue Integrity': 'tissue', Elimination: 'elimination', 'Fluids? (?:&|&amp;|and) Electrolytes?': 'fluids', Cognition: 'cognition', Self: 'self', Communication: 'communication', 'Teaching(?: and|,)? Learning': 'teaching', Accountability: 'accountability', Ethics: 'ethics', 'Legal Issues': 'legal', 'Culture and Diversity': 'culture', Spirituality: 'spirituality', 'Grief and Loss': 'grief' }).map(([k, v]) => [new RegExp(k + '(?=[^;]{0,60}?\\bslides?\\b)', 'i'), v]),
  [/Module (\d+)(?=[^;]{0,60}?\bslides?\b)/i, (m, x) => slidesOf['m' + x[1]]],
];

const range = (s) => [...s.matchAll(/(\d+)(?:\s*[–-]\s*(\d+))?/g)].flatMap((m) => { const a = +m[1], b = +(m[2] ?? m[1]); return b >= a && b - a < 80 ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a]; });

/** [docId, 'slide'|'page', numbers[]] for each citation in a source line. */
export function cites(source, mod) {
  const out = [];
  let doc = null;
  let s = plain(source).replace(/slides? ([\d–, and-]+?) \(Exemplar (36\.[ABC])\)/g, 'Exemplar $2 slides $1');
  const NUM = /^(?:,|\s|and|&|\()*\b(slides?|pp?\.|pages?)\s*((?:\d+(?:\s*[–-]\s*\d+)?(?:\s*(?:,|and|&)\s*(?:and\s*)?(?=\d+(?![.\d]*[A-Za-z%])))?)+)/i;
  while (s) {
    let hit = null;
    for (const [re, id] of NAMES) {
      const m = s.match(new RegExp('^(?:' + re.source + ')', 'i'));
      if (!m) continue;
      const d = typeof id === 'function' ? id(mod, m) : id;
      if (d && byId[d]) { hit = [m[0].length, d]; break; }
    }
    if (hit) { doc = hit[1]; s = s.slice(hit[0]); out.push([doc, 'named', []]); continue; }
    const n = s.match(NUM);
    if (n) {
      const slide = /^s/i.test(n[1]);
      const d = slide ? (doc && byId[doc].kind === 'slides' ? doc : slidesOf[mod]) : doc && byId[doc].kind !== 'slides' ? doc : 'guide-' + mod;
      if (d && byId[d]) out.push([d, slide ? 'slide' : 'page', range(n[2])]);
      s = s.slice(n[0].length);
      continue;
    }
    s = s.replace(/^(?:[A-Za-z0-9.]+|\s+|.)/, '');
  }
  return out;
}

/* ---- text match ---- */
const ix = {};
function index(id) {
  if (ix[id]) return ix[id];
  const pages = text[id].map((p) => { const tf = new Map(); for (const t of terms([...p.lines, ...p.notes].join(' '))) tf.set(t, (tf.get(t) ?? 0) + 1); return tf; });
  const df = new Map();
  pages.forEach((p) => p.forEach((_, t) => df.set(t, (df.get(t) ?? 0) + 1)));
  return (ix[id] = { pages, idf: (t) => Math.log(1 + (pages.length - (df.get(t) ?? 0) + 0.5) / ((df.get(t) ?? 0) + 0.5)) });
}
const score = (id, n, q) => { const { pages, idf } = index(id); let v = 0; q.forEach((w, t) => { const tf = pages[n - 1].get(t); if (tf) v += w * idf(t) * ((tf * 2.2) / (tf + 1.2)); }); return v; };
/** Share of a part's distinct words that appear on the page. */
const overlap = (id, n, q) => { const p = index(id).pages[n - 1]; let a = 0; q.forEach((_, t) => p.has(t) && a++); return a / Math.max(1, q.size); };

function resolve(source, mod, q) {
  const found = new Map();
  const list = cites(source, mod);
  for (const [id, kind, nums] of list) {
    if (!text[id]) continue;
    const N = text[id].length;
    if (kind === 'slide') nums.filter((n) => n >= 1 && n <= N).forEach((n) => found.set(id + ' ' + n, score(id, n, q)));
    else if (kind === 'page' || !list.some(([d, k]) => d === id && k !== 'named')) {
      // Study guides and readings are cited by the textbook's own page numbers: find where that number is printed, then let the wording decide.
      const all = Array.from({ length: N }, (_, i) => i + 1).map((n) => {
        const L = text[id][n - 1].lines;
        const printed = byId[id].kind === 'reading' ? [...L.slice(0, 4), ...L.slice(-4)].join(' ') : L.join(' ');
        const has = nums.some((x) => new RegExp('(?<!\\d)' + x + '(?!\\d)').test(printed));
        return { n, v: score(id, n, q) * (has && nums.length ? (byId[id].kind === 'reading' ? 3 : 1.25) : 1) };
      }).sort((a, b) => b.v - a.v);
      const keep = nums.length > 1 ? 3 : 2;
      all.slice(0, keep).filter((x, i) => i === 0 || x.v > all[0].v * 0.72).forEach((x) => found.set(id + ' ' + x.n, x.v));
    }
  }
  return [...found].map(([k, v]) => { const [id, n] = k.split(' '); return { id, n: +n, v }; }).sort((a, b) => b.v - a.v);
}

const d = path.join(root, 'src/data/raw/');
const links = {};
const stats = { parts: 0, linked: 0, added: 0, unread: [], weak: [] };
const topics = [];
for (const f of fs.readdirSync(d)) {
  const j = JSON.parse(fs.readFileSync(d + f, 'utf8'));
  (function walk(o, mod) {
    if (Array.isArray(o)) return o.forEach((x) => walk(x, mod));
    if (!o || typeof o !== 'object') return;
    const m = o.moduleId ?? o.module ?? mod;
    if (o.sections && o.id) topics.push([m ?? f.match(/guides-([a-z]+\d*)/)?.[1], o, f]);
    else Object.values(o).forEach((x) => walk(x, m));
  })(j, undefined);
}
for (const [m0, t, f] of topics) {
  const mod = /^(m\d+|vs|dc)$/.test(m0 ?? '') ? m0 : f.match(/guides-(m\d+|vs|dc)/)?.[1];
  for (const s of t.sections) {
    if (!s.heading || !s.source) continue;
    stats.parts++;
    const q = new Map();
    for (const x of new Set(terms(s.heading))) q.set(x, 3);
    for (const l of sectionLines(s)) if (!/^[ec]/.test(l.key)) for (const x of new Set(terms(l.html))) q.set(x, Math.min(3, (q.get(x) ?? 0) + 1));
    const r = resolve(s.source, mod, q);
    if (!r.length) { /^(Added|Standard|ISMP|Rounds|NCLEX|Worked|Learning outcome)/i.test(s.source) ? stats.added++ : stats.unread.push(mod + ' ' + t.id + ' | ' + s.source); continue; }
    stats.linked++;
    const best = r.slice(0, 8);
    if (!/^Added/.test(s.source) && overlap(best[0].id, best[0].n, q) < 0.12) stats.weak.push(`${mod} ${t.id} | ${s.heading.slice(0, 50)} | ${s.source.slice(0, 90)} -> ${best[0].id} ${best[0].n}`);
    (links[mod + ':' + t.id] ??= {})[plain(s.heading)] = best.map((x) => x.id + ' ' + x.n);
  }
}
/* Many questions name their own page, which beats the page of the lesson part. */
const questions = {};
let asked = 0;
for (const f of fs.readdirSync(d)) {
  (function walk(o) {
    if (Array.isArray(o)) return o.forEach(walk);
    if (!o || typeof o !== 'object') return;
    if (typeof o.ref !== 'string' || !o.stem) return Object.values(o).forEach(walk);
    const seg = o.ref.split(' · ');
    const tail = /^(slides?|pp?\.) /.test(seg.at(-1)) ? seg.slice(-2).join(' · ') : seg.at(-1);
    if (!/\d/.test(tail) || !/slides?|pp?\.|page/.test(tail)) return;
    asked++;
    const mod = o.id.match(/^(m\d+|vs|dc)/)?.[1];
    const r = resolve(tail, mod, queryOf(o)).filter((x, i, a) => i === 0 || x.v > a[0].v * 0.6).slice(0, 4);
    if (r.length && r[0].v > 0) questions[o.id] = r.map((x) => x.id + ' ' + x.n);
  })(JSON.parse(fs.readFileSync(d + f, 'utf8')));
}
console.log(`${asked} questions name a page, ${Object.keys(questions).length} linked`);
console.log(`${stats.parts} parts: ${stats.linked} linked, ${stats.added} have no course page (added or standard method), ${stats.unread.length} not understood, ${stats.weak.length} weak`);
if (process.argv.includes('--report')) console.log('NOT UNDERSTOOD\n' + stats.unread.join('\n') + '\nWEAK\n' + stats.weak.join('\n'));
const out = { docs: docs.filter((x) => text[x.id]).map(({ sha, ...x }) => ({ ...x, pages: text[x.id].length })), links, questions };
fs.mkdirSync(path.join(root, 'src/data/course'), { recursive: true });
fs.writeFileSync(path.join(root, 'src/data/course/links.json'), JSON.stringify(out) + '\n');
console.log('wrote src/data/course/links.json', (JSON.stringify(out).length / 1024).toFixed(0) + ' KB');
