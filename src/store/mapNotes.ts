import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/** Notes typed onto concept maps, by "moduleId:topicId" → box ("0"–"5" for branches, "page" for the notes page). */
interface MapNotes {
  notes: Record<string, Record<string, string>>;
  setNote: (map: string, box: string, text: string) => void;
  clear: (map: string) => void;
}
export const useMapNotes = create<MapNotes>()(
  persist(
    (set) => ({
      notes: {},
      setNote: (map, box, text) => set((s) => ({ notes: { ...s.notes, [map]: { ...s.notes[map], [box]: text } } })),
      clear: (map) =>
        set((s) => {
          const notes = { ...s.notes };
          delete notes[map];
          return { notes };
        }),
    }),
    { name: 'rounds.mapnotes.v1' },
  ),
);
