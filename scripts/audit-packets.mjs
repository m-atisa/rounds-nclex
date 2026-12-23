// node scripts/audit-packets.mjs <outDir>  — one review packet per lesson: the lesson text, then every question on it with its study-guide match.
import fs from 'node:fs';
import path from 'node:path';
import { matchGuide, plain, rankSections, sectionLines } from '../src/lib/guideMatch.ts';
import { loadModules, loadFinal } from './lib/modules.mjs';

const out = path.resolve(process.argv[2]);
fs.mkdirSync(out, { recursive: true });
const MAX = 26000;
const mods = loadModules();
const finals = loadFinal();
const index = [];
const md = (s) => String(s ?? '').replace(/<\/p>\s*<p>/g, '\n').replace(/<\/?p>/g, '');
for (const m of mods)
  for (const t of m.topics) {
    const L = [`# LESSON ${m.id}/${t.id} — ${t.title}`, 'SUMMARY: ' + md(t.summary), 'BIG PICTURE: ' + md(t.bigPicture)];
    L.push('KEY POINTS:', ...(t.recap ?? []).map((x) => '- ' + md(x)));
    L.push('KEY TERMS: ' + (t.keyTerms ?? []).map((k) => `${k.term} = ${k.def}`).join(' | '));
    (t.sections ?? []).forEach((s, i) => {
      L.push('', `## [${i}] ${s.heading}`);
      if (s.source) L.push('(source: ' + s.source + ')');
      if (s.keyIdea) L.push('KEY IDEA: ' + md(s.keyIdea));
      if (s.body) L.push(md(s.body));
      s.bullets?.forEach((x) => L.push('• ' + md(x)));
      s.steps?.forEach((x, j) => L.push(`${j + 1}. ${md(x)}`));
      if (s.table) L.push('TABLE ' + (s.table.caption ?? ''), '| ' + s.table.headers.join(' | '), ...s.table.rows.map((r) => '| ' + r.join(' | ')));
      if (s.analogy) L.push('ANALOGY: ' + md(s.analogy));
      if (s.example) L.push('BEDSIDE: ' + md(s.example));
      if (s.check) L.push('CHECK: ' + s.check.q + ' → ' + s.check.a);
    });
    if (t.mnemonics?.length) L.push('', 'MNEMONICS: ' + t.mnemonics.map((x) => x.name + ': ' + md(x.text)).join(' | '));
    if (t.pearls?.length) L.push('NCLEX TIPS:', ...t.pearls.map((x) => '- ' + md(x)));
    if (t.redFlags?.length) L.push('RED FLAGS:', ...t.redFlags.map((x) => '- ' + md(x)));
    if (t.checks?.length) L.push('SELF-CHECKS:', ...t.checks.map((c) => '- ' + md(c.q) + ' → ' + md(c.a)));

    const secName = (h) => (h.topicId === t.id ? '' : h.topicId + ' ') + `[${h.sec}]`;
    const qs = [...m.questions.filter((q) => q.topic === t.id), ...finals.filter((q) => q.moduleId === m.id && q.topic === t.id)];
    const Q = qs.map((q) => {
      const g = matchGuide(q, m);
      const alt = rankSections(q, m).slice(0, 5).map((r) => secName({ topicId: r.d.topicId, sec: r.d.sec })).join(' ');
      const key = new Set(q.type === 'sata' ? q.answer : [q.answer]);
      const a = [`@${q.id} ${q.type}${q.priority ? '/priority' : ''} D${q.difficulty}${q.fixedOrder ? ' COURSE-TEST(verbatim)' : ''}: ${plain(q.stem)}`];
      if (q.exhibit) a.push('  EXHIBIT: ' + q.exhibit.tabs.map((x) => x.title + ': ' + (x.html ? plain(x.html) : x.table.rows.map((r) => r.join(' ')).join('; '))).join(' || '));
      if (q.type === 'calc') a.push(`  KEY: ${q.answer} ${q.unit} | STEPS: ${q.steps.map(plain).join(' > ')}`);
      else q.options.forEach((o, i) => a.push(`  ${key.has(i) ? '*' : ' '}${i}. ${plain(o)}`));
      a.push('  WHY: ' + plain(q.rationale));
      if (g) {
        const s = m.topics.find((x) => x.id === g.main.topicId).sections[g.main.sec];
        const lines = sectionLines(s).filter((l) => g.main.lines.includes(l.key)).map((l) => plain(l.html).slice(0, 110));
        a.push(`  GUIDE: ${secName(g.main)}${g.more.length ? ' +' + g.more.map(secName).join(' +') : ''} (alts ${alt}) HL: «${lines.join('» «')}»`);
      }
      return a.join('\n');
    });
    const parts = [];
    let buf = '';
    const push = (chunk) => {
      if (buf && buf.length + chunk.length > MAX) { parts.push(buf); buf = ''; }
      buf += chunk + '\n';
    };
    L.join('\n').split(/\n(?=## )/).forEach(push);
    push('\n# QUESTIONS');
    Q.forEach(push);
    parts.push(buf);
    const base = `${m.id}__${t.id}`;
    parts.forEach((p, i) => fs.writeFileSync(path.join(out, `${base}.${i + 1}.txt`), p));
    index.push({ lesson: `${m.id}/${t.id}`, title: t.title, parts: parts.length, chars: parts.reduce((x, p) => x + p.length, 0), questions: qs.length });
  }
fs.writeFileSync(path.join(out, 'index.json'), JSON.stringify(index, null, 1));
console.log(index.length, 'lessons', index.reduce((a, x) => a + x.questions, 0), 'questions', index.reduce((a, x) => a + x.chars, 0), 'chars', index.reduce((a, x) => a + x.parts, 0), 'files');
