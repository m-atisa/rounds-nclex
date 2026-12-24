// Converts content/*.js (window.NURSE_DATA format) into src/data/raw/*.json, applying content/corrections/*.json,
// and collects content/maps/*.json into src/data/maps/maps.json. Stops if a correction no longer matches.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { applyLesson, applyQuestion, checkMap, readJsonDir } from './lib/corrections.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(root, '../content');
const out = path.resolve(root, '../src/data/raw');
const check = process.argv.includes('--check');
fs.mkdirSync(out, { recursive: true });

const packs = [];
for (const f of fs.readdirSync(src).filter((f) => f.endsWith('.js')).sort()) {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(src, f), 'utf8'), ctx);
  packs.push({ f, pack: JSON.parse(JSON.stringify(ctx.window.NURSE_DATA[0])) });
}
const finalPath = path.resolve(root, '../src/data/final/nur111-final.json');
const final = JSON.parse(fs.readFileSync(finalPath, 'utf8'));

const qById = new Map();
const topicByKey = new Map();
for (const { pack } of packs) {
  for (const q of pack.questions ?? []) qById.set(q.id, q);
  for (const t of pack.topics ?? []) if (pack.kind === 'guide' || !topicByKey.has(`${pack.moduleId}/${t.id}`)) topicByKey.set(`${pack.moduleId}/${t.id}`, t);
}
const finalById = new Map((final.questions ?? final).map((q) => [q.id, q]));

const errs = [];
let nq = 0;
let nl = 0;
for (const { f, data } of readJsonDir('content/corrections'))
  for (const c of data) {
    const e = [];
    if (!c.why) e.push(`${c.id ?? c.lesson}: missing "why"`);
    if (c.id) {
      const q = qById.get(c.id);
      const fq = finalById.get(c.id);
      // Highlights a reviewer checked against every correct answer: the site doesn't add parts of its own.
      if (f.startsWith('zz-harmony__') && c.set?.hl && (q ?? fq)) (q ?? fq).hlChecked = true;
      if (q) e.push(...applyQuestion(q, c));
      else if (fq) e.push(...applyQuestion(fq, c, true));
      else e.push(`no question ${c.id}`);
      nq++;
    } else {
      const t = topicByKey.get(c.lesson);
      e.push(...(t ? applyLesson(t, c) : [`no lesson ${c.lesson}`]));
      nl++;
    }
    errs.push(...e.map((x) => `${f}: ${x}`));
  }
// Every option explanation opens with the verdict, including older items written before that rule.
for (const q of qById.values())
  if (['mcq', 'sata'].includes(q.type) && q.optionRationales)
    q.optionRationales = q.optionRationales.map((r, i) => (/^\s*(<[^>]+>)*\s*(Correct|Incorrect)\b/i.test(r) ? r : `${[q.answer].flat().includes(i) ? 'Correct' : 'Incorrect'}. ${r}`));

const maps = {};
for (const { f, data } of readJsonDir('content/maps')) {
  const key = f.replace('.json', '').replace('__', '/');
  if (!topicByKey.has(key)) errs.push(`${f}: no lesson ${key}`);
  errs.push(...checkMap(key, data));
  maps[key.replace('/', ':')] = data;
}
if (errs.length) {
  console.error(errs.join('\n'));
  console.error(`FAILED: ${errs.length} problem(s)`);
  process.exit(1);
}
if (!check) {
  for (const { f, pack } of packs) fs.writeFileSync(path.join(out, f.replace('.js', '.json')), JSON.stringify(pack, null, 1));
  fs.writeFileSync(finalPath, JSON.stringify(final, null, 1));
  fs.mkdirSync(path.resolve(root, '../src/data/maps'), { recursive: true });
  fs.writeFileSync(path.resolve(root, '../src/data/maps/maps.json'), JSON.stringify(maps));
}
console.log(`${packs.length} packs, ${nq} question corrections, ${nl} lesson corrections, ${Object.keys(maps).length} concept maps${check ? ' (check only)' : ''}`);
