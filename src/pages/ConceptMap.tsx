import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { LessonHead } from './Learn';
import { Icon } from '../components/Icon';
import { CONCEPT_MAPS, MODULE_BY_ID, modTag } from '../data';
import type { ConceptMapData } from '../data/types';
import { cx } from '../lib/util';
import { useMapNotes } from '../store/mapNotes';
import { NotFound } from './NotFound';

type Fill = 'full' | 'recall';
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

function NoteBox({ mapKey, box, label }: { mapKey: string; box: string; label: string }) {
  const value = useMapNotes((s) => s.notes[mapKey]?.[box] ?? '');
  const setNote = useMapNotes((s) => s.setNote);
  return <textarea className="ruled" value={value} onChange={(e) => setNote(mapKey, box, e.target.value)} aria-label={label} spellCheck={false} />;
}

function Connectors({ flip, links }: { flip?: boolean; links: string[] }) {
  // Three straight lines from the centre box to the middle of each column.
  return (
    <div className={cx('cm-lines', flip && 'flip')}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[16.6, 50, 83.4].map((x, i) => (
          <line key={x} x1={[42, 50, 58][i]} y1={flip ? 0 : 100} x2={x} y2={flip ? 100 : 0} />
        ))}
      </svg>
      {links.map((l, i) => (
        <span key={i} className={`cm-link l${i}`}>
          {l}
        </span>
      ))}
    </div>
  );
}

export function MapSheet({ map, mapKey, label, fill }: { map: ConceptMapData; mapKey: string; label: string; fill: Fill }) {
  const branch = (i: number) => {
    const b = map.branches[i];
    return (
      <section key={i} className={cx('cm-box', `k-${b.kind}`)}>
        <span className="cm-link inline">{b.link}</span>
        <h3>
          <i>{i + 1}</i>
          {b.title}
        </h3>
        {fill === 'full' && (
          <ul>
            {b.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}
        <NoteBox mapKey={mapKey} box={String(i)} label={`Notes: ${b.title}`} />
      </section>
    );
  };
  return (
    <div className={cx('map-sheet', fill)}>
      <header className="cm-head">
        <b>{label}</b>
        <span className="cm-name">Name ______________________ Date ____________</span>
      </header>
      <div className="cm-row">{[0, 1, 2].map(branch)}</div>
      <Connectors links={map.branches.slice(0, 3).map((b) => b.link)} />
      <div className="cm-mid">
        <aside className="cm-side">
          <h4>NCLEX priority</h4>
          <p>{fill === 'full' ? map.nclex : ''}</p>
        </aside>
        <div className="cm-center">
          <h2>{map.center}</h2>
          <p>{fill === 'full' ? map.note : 'In my own words:'}</p>
        </div>
        <aside className="cm-side">
          <h4>How the boxes connect</h4>
          <ul>
            {map.links.map((l, i) => (
              <li key={i}>
                <i>{l.from + 1}</i> → <i>{l.to + 1}</i> <span>{fill === 'full' ? l.label : ''}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
      <Connectors flip links={map.branches.slice(3, 6).map((b) => b.link)} />
      <div className="cm-row">{[3, 4, 5].map(branch)}</div>
    </div>
  );
}

function NotesSheet({ mapKey, center, label }: { mapKey: string; center: string; label: string }) {
  return (
    <div className="map-sheet notes-sheet">
      <header className="cm-head">
        <b>Notes: {center}</b>
        <span>{label}</span>
      </header>
      <NoteBox mapKey={mapKey} box="page" label="Notes page" />
    </div>
  );
}
