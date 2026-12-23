import { describe, expect, it } from 'vitest';
import links from '../data/course/links.json';
import { MODULES, MODULE_BY_ID, QUESTION_BY_ID } from '../data';
import { type Pack, type PackDoc, readPack } from '../store/coursePack';
import { DOC_BY_ID, DOCS, lessonsOn, pageMarks, questionPages, searchPack } from './course';
import { plain, queryOf } from './guideMatch';

const badRef = (ref: string) => {
  const [doc, n] = ref.split(' ');
  return !DOC_BY_ID[doc] || !(Number(n) >= 1 && Number(n) <= DOC_BY_ID[doc].pages);
};

describe('course file links', () => {
  it('point to a real lesson part and a real page', () => {
    const bad: string[] = [];
    for (const [key, parts] of Object.entries(links.links as Record<string, Record<string, string[]>>)) {
      const [m, t] = key.split(':');
      const heads = MODULE_BY_ID[m]?.topics.find((x) => x.id === t)?.sections?.map((s) => plain(s.heading)) ?? [];
      for (const [h, refs] of Object.entries(parts)) {
        if (!heads.includes(h)) bad.push(`${key}: ${h}`);
        refs.filter(badRef).forEach((r) => bad.push(`${key}: ${r}`));
      }
    }
    expect(bad).toEqual([]);
  });

  it('point to a real page from every linked question', () => {
    const bad = Object.entries(links.questions as Record<string, string[]>).filter(([id, refs]) => !QUESTION_BY_ID[id] || !refs.length || refs.some(badRef));
    expect(bad).toEqual([]);
  });

  it('hold no text from the course files', () => {
    expect(Object.keys(links).sort()).toEqual(['docs', 'links', 'questions']);
    for (const d of DOCS) expect(Object.keys(d).sort(), d.id).toEqual(['id', 'kind', 'mods', 'pages', 'title', 'unit']);
  });

  it('cover almost every lesson', () => {
    const lessons = MODULES.flatMap((m) => m.topics.map((t) => `${m.id}:${t.id}`));
    const linked = lessons.filter((k) => (links.links as Record<string, unknown>)[k]);
    expect(linked.length / lessons.length).toBeGreaterThan(0.9);
  });
});

const doc: PackDoc = {
  id: 'tissue',
  title: 'Test',
  unit: 'Unit 4',
  mods: ['m21'],
  kind: 'slides',
  pages: [
    { w: 4, h: 3, at: 0, len: 2, lines: [['Wound healing', 0, 0, 500, 50, 0]] },
    { w: 4, h: 3, at: 2, len: 2, lines: [['Laboratory data', 0, 0, 500, 50, 0], ['Albumin below 3.5 g/dL means poor nutrition and', 0, 400, 500, 50, 1], ['delayed healing', 0, 460, 500, 50, 1], ['Hemoglobin carries oxygen', 0, 600, 500, 50, 1]] },
  ],
};
const pack: Pack = { docs: [doc], byId: { tissue: doc } };
const file = (head: string, images: number, magic = 'RNDSPACK') => {
  const json = new TextEncoder().encode(head);
  const len = new DataView(new ArrayBuffer(4));
  len.setUint32(0, json.length, true);
  return new Blob([magic, len.buffer, json, new Uint8Array(images)]);
};

describe('course pack', () => {
  it('reads a complete file and turns away a wrong or cut-off one', async () => {
    const head = JSON.stringify({ docs: [doc] });
    const ok = await readPack(file(head, 4));
    expect(ok.pack.byId.tissue.pages.length).toBe(2);
    expect(ok.base).toBe(12 + head.length);
    await expect(readPack(file(head, 1))).rejects.toThrow(/incomplete/);
    await expect(readPack(file(head, 4, 'NOTAPACK'))).rejects.toThrow(/isn’t a Rounds course file/);
  });

  it('highlights whole bullets that carry the answer', () => {
    const m = pageMarks(doc, 2, new Map([['albumin', 3], ['nutrition', 2], ['healing', 2]]));
    expect(m.units.map((u) => u.text)).toEqual(['Albumin below 3.5 g/dL means poor nutrition and delayed healing']);
  });

  it('finds pages by search, and by question with or without a pack', () => {
    expect(searchPack(pack, 'albumin').map((r) => r.ref)).toEqual([{ doc: 'tissue', n: 2 }]);
    const q = QUESTION_BY_ID['m21-x5-072'];
    expect(queryOf(q).size).toBeGreaterThan(0);
    expect(questionPages(q, null).length).toBeGreaterThan(0);
    expect(questionPages(q, null).length).toBeLessThanOrEqual(4);
    expect(lessonsOn({ doc: 'tissue', n: 26 }).length).toBeGreaterThan(0);
  });
});
