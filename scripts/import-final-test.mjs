#!/usr/bin/env node
/**
 * Builds src/data/final/nur111-final.json from the NUR 111 Fundamentals Final Practice Test PDF.
 * Questions, options, answers and rationales are copied exactly as printed (option order kept).
 * Usage: node scripts/import-final-test.mjs <test.pdf> <lesson-map.json>
 *   lesson-map.json: [{ n, module, topic, cjmm, focus, clientNeed, difficulty }] — the lesson each question links to.
 * Needs pdftotext (poppler). The PDF itself is never copied into the repo.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const [pdf, mapPath] = process.argv.slice(2);
if (!pdf || !mapPath) throw new Error('usage: import-final-test.mjs <test.pdf> <lesson-map.json>');

const text = execFileSync('pdftotext', ['-layout', pdf, '-'], { encoding: 'utf8', maxBuffer: 1 << 26 });
const lines = text
  .replace(/\f/g, '\n')
  .split('\n')
  .map((l) => l.replace(/\s+$/, '').replace(/\s*Part 2: Answer Key and Rationales$/, ''))
  .filter((l) => !/Final Practice Test \| Page \d+/.test(l));
const p1 = lines.findIndex((l) => /^Part 1/.test(l));
const a1 = lines.findIndex((l) => /^\s*1\. Answer:/.test(l));

const qs = [];
let cur = null;
let inOpt = false;
for (const l of lines.slice(p1 + 1, a1)) {
  if (!l.trim()) continue;
  const m = l.match(/^(\d+)\. (.*)$/);
  if (m && +m[1] === qs.length + 1) {
    cur = { n: +m[1], stem: m[2], options: [] };
    qs.push(cur);
    inOpt = false;
    continue;
  }
  const o = l.match(/^ ([A-H])\. (.*)$/);
  if (o && cur && o[1].charCodeAt(0) - 65 === cur.options.length) {
    cur.options.push(o[2]);
    inOpt = true;
    continue;
  }
  if (!cur) throw new Error('text before question 1: ' + l);
  if (inOpt) cur.options[cur.options.length - 1] += ' ' + l.trim();
  else cur.stem += ' ' + l.trim();
}

const keys = {};
let ca = null;
let field = null;
for (const l of lines.slice(a1)) {
  if (!l.trim()) continue;
  const m = l.match(/^(\d+)\. Answer: (.*)$/);
  if (m) {
    ca = keys[+m[1]] = { head: m[2] };
    field = 'head';
    continue;
  }
  const c = l.match(/^\s+(Correct|Rationale): (.*)$/);
  if (c) {
    field = c[1].toLowerCase();
    ca[field] = c[2];
    continue;
  }
  if (ca) ca[field] += ' ' + l.trim();
}

const map = Object.fromEntries(JSON.parse(readFileSync(mapPath, 'utf8')).map((x) => [x.n, x]));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const out = qs.map((q) => {
  const k = keys[q.n];
  const head = k?.head.match(/^([A-H](?:, [A-H])*) \[(.*)\]$/);
  if (!head) throw new Error('no answer key for question ' + q.n);
  const answer = head[1].split(', ').map((x) => x.charCodeAt(0) - 65);
  const expect = answer.map((i) => String.fromCharCode(65 + i) + '. ' + q.options[i]).join('; ');
  if (expect !== k.correct) throw new Error('answer text mismatch on question ' + q.n);
  const sata = /select all that apply/i.test(q.stem);
  if (sata !== answer.length > 1) throw new Error('question ' + q.n + ': select-all wording does not match the key');
  const L = map[q.n];
  if (!L) throw new Error('no lesson mapping for question ' + q.n);
  return {
    id: 'nur111-final-' + String(q.n).padStart(3, '0'),
    n: q.n,
    type: sata ? 'sata' : 'mcq',
    ...(sata ? {} : { priority: /\bfirst\b|priority|most important|most urgent|immediately/i.test(q.stem) }),
    stem: esc(q.stem),
    options: q.options.map(esc),
    answer: sata ? answer : answer[0],
    rationale: esc(k.rationale),
    tag: head[2],
    ref: 'Final practice test · Q' + q.n + ' · ' + esc(head[2]),
    moduleId: L.module,
    topic: L.topic,
    cjmm: L.cjmm,
    focus: L.focus,
    clientNeed: L.clientNeed,
    difficulty: L.difficulty,
    fixedOrder: true,
  };
});
if (out.length !== 300) throw new Error('expected 300 questions, got ' + out.length);
mkdirSync('src/data/final', { recursive: true });
writeFileSync(
  'src/data/final/nur111-final.json',
  JSON.stringify({ id: 'nur111-final', title: 'NUR 111 Fundamentals Final Practice Test', questions: out }, null, 1) + '\n',
);
console.log('wrote', out.length, 'questions');
