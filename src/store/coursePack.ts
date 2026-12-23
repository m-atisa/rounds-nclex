import { create } from 'zustand';
import type { DocInfo } from '../lib/course';

/**
 * The student's own copy of the course files (slides, study guides, readings), built by scripts/course-pack.
 * It is added once per device, kept in this browser's storage (IndexedDB) and never uploaded.
 */

/** [text, x, y, width, height, block] in thousandths of the page. */
export type PackLine = [string, number, number, number, number, number];
export interface PackPage {
  w: number;
  h: number;
  at: number;
  len: number;
  lines: PackLine[];
  /** Speaker notes, one string per paragraph. */
  notes?: string[];
}
export type PackDoc = Omit<DocInfo, 'pages'> & { pages: PackPage[] };
export interface Pack {
  docs: PackDoc[];
  byId: Record<string, PackDoc>;
}

const DB = 'rounds-course-files';
const FLAG = 'rounds.course.v1';
const open = () =>
  new Promise<IDBDatabase>((ok, no) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore('pack');
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
async function tx<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  return new Promise<T>((ok, no) => {
    const t = db.transaction('pack', mode);
    const r = run(t.objectStore('pack'));
    t.oncomplete = () => {
      ok(r.result);
      db.close();
    };
    t.onerror = t.onabort = () => {
      no(t.error ?? r.error);
      db.close();
    };
  });
}

/** Reads the header; throws a plain-language error if this isn't a pack. */
export async function readPack(blob: Blob): Promise<{ pack: Pack; base: number }> {
  const start = new DataView(await blob.slice(0, 12).arrayBuffer());
  const magic = Array.from({ length: 8 }, (_, i) => String.fromCharCode(start.getUint8(i))).join('');
  if (magic !== 'RNDSPACK') throw new Error('That isn’t a Rounds course file. Choose the file named “rounds-course-files.rounds”.');
  const len = start.getUint32(8, true);
  const head = JSON.parse(await blob.slice(12, 12 + len).text()) as { docs: PackDoc[] };
  const last = head.docs.at(-1)?.pages.at(-1);
  if (!last || blob.size < 12 + len + last.at + last.len) throw new Error('This file is incomplete. Copy it to this device again, then add it.');
  return { pack: { docs: head.docs, byId: Object.fromEntries(head.docs.map((d) => [d.id, d])) }, base: 12 + len };
}

let blob: Blob | null = null;
let base = 0;
const urls = new Map<string, string>();
/** Image address for a page; the most recent 400 are kept. */
export function pageUrl(p: PackPage): string {
  const key = String(p.at);
  const hit = urls.get(key);
  if (hit) {
    urls.delete(key);
    urls.set(key, hit);
    return hit;
  }
  const url = URL.createObjectURL(blob!.slice(base + p.at, base + p.at + p.len, 'image/webp'));
  urls.set(key, url);
  if (urls.size > 400) {
    const [old, u] = urls.entries().next().value!;
    urls.delete(old);
    URL.revokeObjectURL(u);
  }
  return url;
}

interface State {
  /** checking = reading this device's copy; none = not added here. */
  status: 'checking' | 'none' | 'adding' | 'ready';
  pack: Pack | null;
  error: string;
  /** True when the browser refused to store the file, so it lasts only until this tab closes. */
  temporary: boolean;
  add: (f: File) => Promise<void>;
  remove: () => Promise<void>;
}
const flagged = () => {
  try {
    return localStorage.getItem(FLAG) === '1';
  } catch {
    return false;
  }
};

export const useCoursePack = create<State>((set) => ({
  status: flagged() ? 'checking' : 'none',
  pack: null,
  error: '',
  temporary: false,
  add: async (f) => {
    set({ status: 'adding', error: '' });
    let read;
    try {
      read = await readPack(f);
    } catch (e) {
      set({ status: 'none', error: e instanceof SyntaxError || !(e instanceof Error) ? 'This file could not be read. Copy it to this device again, then add it.' : e.message });
      return;
    }
    let temporary = false;
    blob = f;
    try {
      await tx('readwrite', (s) => s.put(f, 'file'));
      blob = (await tx('readonly', (s) => s.get('file') as IDBRequest<Blob>)) ?? f;
      localStorage.setItem(FLAG, '1');
      void navigator.storage?.persist?.();
    } catch {
      temporary = true;
    }
    base = read.base;
    set({ status: 'ready', pack: read.pack, temporary });
  },
  remove: async () => {
    urls.forEach((u) => URL.revokeObjectURL(u));
    urls.clear();
    blob = null;
    localStorage.removeItem(FLAG);
    set({ status: 'none', pack: null, error: '', temporary: false });
    await tx('readwrite', (s) => s.delete('file')).catch(() => {});
  },
}));

// Loaded once, right after the first paint, and only where the files were added.
if (flagged())
  setTimeout(async () => {
    try {
      const f = await tx('readonly', (s) => s.get('file') as IDBRequest<Blob | undefined>);
      if (!f) throw new Error('gone');
      const { pack, base: b } = await readPack(f);
      blob = f;
      base = b;
      useCoursePack.setState({ status: 'ready', pack });
    } catch {
      localStorage.removeItem(FLAG);
      useCoursePack.setState({ status: 'none', error: 'Your browser cleared the course files on this device. Add the file again to keep using them.' });
    }
  }, 60);
