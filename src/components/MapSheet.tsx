import { createContext, useContext, useState, type CSSProperties, type ReactNode } from 'react';
import type { ConceptMapData } from '../data/types';
import { cx } from '../lib/util';
import { useMapNotes } from '../store/mapNotes';

export type Fill = 'full' | 'recall';
type Of<L extends ConceptMapData['layout']> = Extract<ConceptMapData, { layout: L }>;

/** One line under the title telling the student how to read this shape. */
const READ: Record<ConceptMapData['layout'], string> = {
  hub: 'Start in the middle, then follow each line out.',
  flow: 'Follow the arrows in order.',
  cycle: 'Go around clockwise. Break any link and the cycle stops.',
  compare: 'Read across each row to see the difference.',
  tree: 'Start at the top and work down each branch.',
  pathway: 'Read left to right: cause, what happens, what you see, what you do.',
  ladder: 'Climb left to right.',
  decide: 'Start at question 1. Stop at the first “yes.”',
};
/** What to recall in each kind of box when the map is blank. */
const ASK: Record<string, string> = {
  concept: 'What is it, and why does it matter?',
  cause: 'What causes it? Who is at risk?',
  sign: 'What would you see, hear, or measure?',
  test: 'What do you check, and what result matters?',
  action: 'What do you do, and in what order?',
  med: 'What does it do? What do you watch for?',
  teach: 'What does the client need to know?',
  danger: 'What do you report right away?',
};

const Ctx = createContext<{ mapKey: string; fill: Fill }>({ mapKey: '', fill: 'full' });

export function NoteBox({ box, label }: { box: string; label: string }) {
  const { mapKey } = useContext(Ctx);
  const value = useMapNotes((s) => s.notes[mapKey]?.[box] ?? '');
  const setNote = useMapNotes((s) => s.setNote);
  return <textarea className="ruled" value={value} onChange={(e) => setNote(mapKey, box, e.target.value)} aria-label={label} spellCheck={false} />;
}

/** Content that a blank map hides until the student checks it. */
function Hide({ ask, children }: { ask?: string; children: ReactNode }) {
  const { fill } = useContext(Ctx);
  const [open, setOpen] = useState(false);
  if (fill === 'full' || open) return <>{children}</>;
  return (
    <div className="cm-ask">
      {ask && <span>{ask}</span>}
      <button type="button" onClick={() => setOpen(true)}>
        Check
      </button>
    </div>
  );
}

const Points = ({ list }: { list: string[] }) => (
  <ul>
    {list.map((p) => (
      <li key={p}>{p}</li>
    ))}
  </ul>
);

function Box({ id, n, title, kind, points, ask, className, children }: { id: string; n?: ReactNode; title: string; kind: string; points?: string[]; ask?: string; className?: string; children?: ReactNode }) {
  return (
    <section className={cx('cm-box', `k-${kind}`, className)}>
      <h3>
        {n !== undefined && <i>{n}</i>}
        {title}
      </h3>
      <Hide ask={ask ?? ASK[kind]}>
        {points && <Points list={points} />}
        {children}
      </Hide>
      <NoteBox box={id} label={`Notes: ${title}`} />
    </section>
  );
}

function Title({ map }: { map: ConceptMapData }) {
  return (
    <div className="cm-title">
      <h2>{map.center}</h2>
      <Hide ask="Say it in your own words.">
        <p>{map.note}</p>
      </Hide>
    </div>
  );
}
const Arrow = ({ label, down }: { label?: string; down?: boolean }) => (
  <span className={cx('cm-arrow', down && 'down')}>
    {label && <em>{label}</em>}
    <svg viewBox="0 0 24 12" aria-hidden="true">
      <path d="M1 6h20M16 1.5 21.5 6 16 10.5" />
    </svg>
  </span>
);

function Hub({ map }: { map: Of<'hub'> }) {
  const lines = (flip: boolean, from: number) => (
    <div className="cm-lines">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[16.6, 50, 83.4].map((x, i) => (
          <line key={x} x1={[42, 50, 58][i]} y1={flip ? 0 : 100} x2={x} y2={flip ? 100 : 0} />
        ))}
      </svg>
      {map.branches.slice(from, from + 3).map((b, i) => (
        <span key={i} className={`cm-link l${i}`}>
          {b.link}
        </span>
      ))}
    </div>
  );
  const row = (from: number) => <div className="cm-row">{map.branches.slice(from, from + 3).map((b, i) => <Box key={i} id={String(from + i)} n={from + i + 1} {...b} />)}</div>;
  return (
    <>
      {row(0)}
      {lines(false, 0)}
      <div className="cm-mid">
        <Title map={map} />
        <aside className="cm-side">
          <h4>How the boxes connect</h4>
          <Hide ask="Why does each pair connect?">
            <ul>
              {map.links.map((l, i) => (
                <li key={i}>
                  <i>{l.from + 1}</i> → <i>{l.to + 1}</i> <span>{l.label}</span>
                </li>
              ))}
            </ul>
          </Hide>
        </aside>
      </div>
      {lines(true, 3)}
      {row(3)}
    </>
  );
}

function Flow({ map }: { map: Of<'flow'> }) {
  const n = map.steps.length;
  return (
    <>
      <Title map={map} />
      <div className={cx('cm-flow', `n${n}`)}>
        {map.steps.map((s, i) => (
          <div key={i} className="cm-step">
            <Box id={String(i)} n={i + 1} {...s} />
            {i < n - 1 && <Arrow label={s.next} />}
          </div>
        ))}
      </div>
    </>
  );
}

/** Which way the next box sits, for each ring size. */
const TURN: Record<number, string> = { 4: '→↓←↑', 5: '→↓←↑→', 6: '→→↓←←↑' };

function Cycle({ map }: { map: Of<'cycle'> }) {
  const n = map.steps.length;
  return (
    <div className={cx('cm-cycle', `n${n}`)}>
      <div className="cm-hubmid">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <path d="M50 8a42 42 0 0 1 40 29M92 50a42 42 0 0 1-29 40M50 92a42 42 0 0 1-40-29M8 50a42 42 0 0 1 29-40" />
          <path className="tip" d="m84 32 7 7 4-9M69 84l-8 7 10 4M16 68l-7-7-4 9M31 16l8-7-10-4" />
        </svg>
        <Title map={map} />
      </div>
      {map.steps.map((s, i) => (
        <div key={i} className={`cm-step c${i}`}>
          <Box id={String(i)} n={i + 1} {...s} />
          <span className="cm-next">
            {s.next}{' '}
            <b>
              <span className="turn">{TURN[n]?.[i] ?? '→'}</span> {((i + 1) % n) + 1}
            </b>
          </span>
        </div>
      ))}
    </div>
  );
}

function Compare({ map }: { map: Of<'compare'> }) {
  const cols = { '--n': map.columns.length } as CSSProperties;
  return (
    <>
      <Title map={map} />
      <div className="cm-compare" style={cols}>
        <div className="cm-cr head">
          <span />
          {map.columns.map((c, i) => (
            <h3 key={i} className={`k-${c.kind}`}>
              {c.title}
            </h3>
          ))}
        </div>
        {map.rows.map((r, i) => (
          <div key={i} className="cm-cr">
            <b>{r.label}</b>
            {r.cells.map((c, j) => (
              <div key={j} className={`k-${map.columns[j].kind}`} data-col={map.columns[j].title}>
                <Hide>{c}</Hide>
              </div>
            ))}
          </div>
        ))}
        <div className="cm-cr notes">
          <b>My notes</b>
          {map.columns.map((c, j) => (
            <div key={j} className={`k-${c.kind}`}>
              <NoteBox box={String(j)} label={`Notes: ${c.title}`} />
            </div>
          ))}
        </div>
      </div>
      <div className="cm-pair">
        <aside className="cm-side">
          <h4>True for all of them</h4>
          <Hide ask="What do they share?">
            <Points list={map.shared} />
          </Hide>
        </aside>
        <aside className="cm-side strong">
          <h4>How to tell them apart</h4>
          <Hide ask="What one clue decides it?">
            <p>{map.tell}</p>
          </Hide>
        </aside>
      </div>
    </>
  );
}

function Tree({ map }: { map: Of<'tree'> }) {
  const n = map.groups.length;
  return (
    <>
      <Title map={map} />
      <div className="cm-tree" style={{ '--n': n } as CSSProperties}>
        {map.groups.map((g, i) => (
          <div key={i} className={cx('cm-group', `k-${g.kind}`)}>
            <span className="cm-link">{g.link}</span>
            <h3>{g.title}</h3>
            <div className="cm-kids">
              {g.children.map((c, j) => (
                <div key={j} className="cm-kid">
                  <b>{c.title}</b>
                  <Hide ask={ASK[g.kind]}>
                    <Points list={c.points} />
                  </Hide>
                </div>
              ))}
            </div>
            <NoteBox box={String(i)} label={`Notes: ${g.title}`} />
          </div>
        ))}
      </div>
    </>
  );
}

function Pathway({ map }: { map: Of<'pathway'> }) {
  return (
    <>
      <Title map={map} />
      <div className="cm-path">
        <Box id="0" title="Causes and risks" kind="cause" points={map.causes} />
        <Arrow />
        <Box id="1" title="What happens in the body" kind="concept" ask="Explain it step by step.">
          <ol className="cm-chain">
            {map.chain.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
        </Box>
        <Arrow />
        <div className="cm-stack">
          <Box id="2" title="Early signs" kind="med" points={map.early} ask="What do you notice first?" />
          <Box id="3" title="Late or danger signs" kind="danger" points={map.late} />
        </div>
        <Arrow />
        <Box id="4" title="What the nurse does" kind="action">
          <ol className="cm-acts">
            {map.actions.map((a) => (
              <li key={a.do}>
                <b>{a.do}</b> <span>{a.why}</span>
              </li>
            ))}
          </ol>
        </Box>
      </div>
    </>
  );
}

function Ladder({ map }: { map: Of<'ladder'> }) {
  const n = map.levels.length;
  return (
    <>
      <Title map={map} />
      <div className="cm-ladder" style={{ '--n': n } as CSSProperties}>
        {map.levels.map((l, i) => (
          <section key={i} className="cm-rung" style={{ '--i': i, '--t': i / (n - 1) } as CSSProperties}>
            <h3>
              <i>{i + 1}</i>
              {l.title}
            </h3>
            <Hide ask="What does this level look like?">
              <Points list={l.signs} />
            </Hide>
            <div className="cm-do">
              <b>Do</b>
              <Hide>
                <span>{l.do}</span>
              </Hide>
            </div>
            <NoteBox box={String(i)} label={`Notes: ${l.title}`} />
          </section>
        ))}
      </div>
      <div className="cm-axis">
        <span>{map.axis}</span>
      </div>
    </>
  );
}

function Decide({ map }: { map: Of<'decide'> }) {
  return (
    <>
      <Title map={map} />
      <div className="cm-decide">
        <p className="cm-start">{map.start}</p>
        {map.checks.map((c, i) => (
          <div key={i} className="cm-q">
            <div className="cm-askbox">
              <i>{i + 1}</i>
              {c.ask}
            </div>
            <span className="cm-yes">Yes</span>
            <div className="cm-then">
              <Hide ask="What do you do, and why?">
                <b>{c.yes}</b> <span>{c.why}</span>
              </Hide>
            </div>
            <NoteBox box={String(i)} label={`Notes: ${c.ask}`} />
            {<span className="cm-no">No</span>}
          </div>
        ))}
        <div className="cm-else">
          <Hide ask="If every answer is no?">{map.otherwise}</Hide>
        </div>
      </div>
    </>
  );
}

function Body({ map }: { map: ConceptMapData }) {
  switch (map.layout) {
    case 'hub':
      return <Hub map={map} />;
    case 'flow':
      return <Flow map={map} />;
    case 'cycle':
      return <Cycle map={map} />;
    case 'compare':
      return <Compare map={map} />;
    case 'tree':
      return <Tree map={map} />;
    case 'pathway':
      return <Pathway map={map} />;
    case 'ladder':
      return <Ladder map={map} />;
    case 'decide':
      return <Decide map={map} />;
  }
}

export function MapSheet({ map, mapKey, label, fill }: { map: ConceptMapData; mapKey: string; label: string; fill: Fill }) {
  return (
    <Ctx.Provider key={mapKey + fill} value={{ mapKey, fill }}>
      <div className={cx('map-sheet', `lay-${map.layout}`, fill)}>
        <header className="cm-head">
          <b>{label}</b>
          <span className="cm-read">{READ[map.layout]}</span>
          <span className="cm-name">Name ________________ Date ________</span>
        </header>
        <div className="cm-body">
          <Body map={map} />
        </div>
        <footer className="cm-foot">
          <section className="cm-cues">
            <h4>If you see this, do this</h4>
            {map.cues.map((c) => (
              <div key={c.see} className="cm-cue">
                <span>{c.see}</span>
                <i aria-hidden="true">→</i>
                <div>
                  <Hide>{c.do}</Hide>
                </div>
              </div>
            ))}
          </section>
          <section>
            <h4>NCLEX priority</h4>
            <Hide ask="What comes first?">
              <p>{map.nclex}</p>
            </Hide>
          </section>
          <section>
            <h4>Remember it</h4>
            <Hide ask="What’s your memory trick?">
              <p>{map.hook}</p>
            </Hide>
          </section>
        </footer>
      </div>
    </Ctx.Provider>
  );
}

export function NotesSheet({ mapKey, center, label }: { mapKey: string; center: string; label: string }) {
  return (
    <Ctx.Provider value={{ mapKey, fill: 'full' }}>
      <div className="map-sheet notes-sheet">
        <header className="cm-head">
          <b>Notes: {center}</b>
          <span>{label}</span>
        </header>
        <NoteBox box="page" label="Notes page" />
      </div>
    </Ctx.Provider>
  );
}
