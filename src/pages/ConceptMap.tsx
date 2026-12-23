import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { LessonHead } from './Learn';
import { Icon } from '../components/Icon';
import { MapSheet, NotesSheet, type Fill } from '../components/MapSheet';
import { CONCEPT_MAPS, MODULE_BY_ID, modTag } from '../data';
import { cx } from '../lib/util';
import { useMapNotes } from '../store/mapNotes';
import { NotFound } from './NotFound';

type Paper = 'letter' | 'tabloid';
const PAGE: Record<Paper, string> = { letter: '11in 8.5in', tabloid: '17in 11in' };

export function ConceptMapPage() {
  const { moduleId = '', topicId = '' } = useParams();
  const m = MODULE_BY_ID[moduleId];
  const topic = m?.topics.find((t) => t.id === topicId);
  const key = `${moduleId}:${topicId}`;
  const map = CONCEPT_MAPS[key];
  const [fill, setFill] = useState<Fill>('full');
  const [paper, setPaper] = useState<Paper>('letter');
  const [notesPage, setNotesPage] = useState(true);
  const notes = useMapNotes((s) => s.notes[key]);
  const clear = useMapNotes((s) => s.clear);

  // The browser's print dialog uses the page size of whichever map is open.
  useEffect(() => {
    const el = document.createElement('style');
    el.textContent = `@page { size: ${PAGE[paper]}; margin: 0.35in; }`;
    document.head.append(el);
    return () => el.remove();
  }, [paper]);

  if (!m || !topic || !map) return <NotFound />;
  const hasNotes = !!notes && Object.values(notes).some((x) => x.trim());
  const label = `${modTag(m)} · ${topic.title}`;

  return (
    <div className={cx('container map-page', `paper-${paper}`)}>
      <LessonHead m={m} topic={topic} tab="map" />
      <div className="map-tools">
        <div className="seg" role="group" aria-label="What to show on the map">
          <button type="button" aria-pressed={fill === 'full'} onClick={() => setFill('full')}>
            Filled in
          </button>
          <button type="button" aria-pressed={fill === 'recall'} onClick={() => setFill('recall')}>
            Blank, fill it in myself
          </button>
        </div>
        <label className="map-paper">
          <span>Paper</span>
          <select className="select" value={paper} onChange={(e) => setPaper(e.target.value as Paper)}>
            <option value="letter">Letter (8.5 × 11)</option>
            <option value="tabloid">Large (11 × 17)</option>
          </select>
        </label>
        <label className="toggle toggle-sm">
          <input type="checkbox" checked={notesPage} onChange={(e) => setNotesPage(e.target.checked)} />
          <span>Add a notes page</span>
        </label>
        <div className="spacer" />
        {hasNotes && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.confirm('Clear everything you typed on this map?') && clear(key)}>
            Clear my notes
          </button>
        )}
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>
          <Icon name="printer" /> Print
        </button>
      </div>
      <p className="map-tip faint small">Type in any box and your notes are saved in this browser and printed with the map, or print it and write by hand.</p>
      <MapSheet map={map} mapKey={key} label={label} fill={fill} />
      {notesPage && <NotesSheet mapKey={key} center={map.center} label={label} />}
    </div>
  );
}
