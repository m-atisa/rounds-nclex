// Loads src/data/raw the way src/data/index.ts does (guides merged into topics), without Vite.
import fs from 'node:fs';
import path from 'node:path';
const root = new URL('../../', import.meta.url).pathname;
const raw = path.join(root, 'src/data/raw');

export function loadModules() {
  const mods = {};
  const guides = [];
  for (const f of fs.readdirSync(raw).filter((f) => f.endsWith('.json')).sort()) {
    const p = JSON.parse(fs.readFileSync(path.join(raw, f), 'utf8'));
    const m = (mods[p.moduleId] ??= { id: p.moduleId, number: p.moduleNumber, title: p.moduleTitle, topics: [], questions: [] });
    if (p.kind === 'guide') { guides.push(p); continue; }
    m.topics.push(...(p.topics ?? []));
    for (const q of p.questions ?? []) m.questions.push({ ...q, moduleId: m.id });
  }
  for (const p of guides)
    for (const t of p.topics ?? []) {
      const m = mods[p.moduleId];
      const i = m.topics.findIndex((x) => x.id === t.id);
      if (i >= 0) m.topics[i] = { ...m.topics[i], ...t };
      else m.topics.push(t);
    }
  return Object.values(mods).sort((a, b) => a.number - b.number);
}
export function loadFinal() {
  const p = JSON.parse(fs.readFileSync(path.join(root, 'src/data/final/nur111-final.json'), 'utf8'));
  return p.questions ?? p;
}
