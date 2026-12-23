import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Question } from '../data/types';
import { DOC_BY_ID, cleanLine, matchLevel, pageMarks, pageText, pageWord, partPages, partQuery, questionPages, refHref, refLabel, type Marks, type PageRef } from '../lib/course';
import { guideFor, useGuidePanel, type PartRef } from '../lib/guide';
import { queryOf } from '../lib/guideMatch';
import { cx } from '../lib/util';
import { pageUrl, useCoursePack, type PackPage } from '../store/coursePack';
import { Icon } from './Icon';

/* ------------------------------------------------------------------ */
/* Adding the files                                                     */
/* ------------------------------------------------------------------ */

/** Asks for the course file once per device. */
export function AddCourseFiles({ compact }: { compact?: boolean }) {
  const { status, error, add } = useCoursePack();
  const input = useRef<HTMLInputElement>(null);
  const busy = status === 'adding';
  return (
    <div className={cx('cf-add', compact && 'compact')}>
      <b>Add your course files to this device</b>
      <p>
        Your slides and readings belong to your school and publishers, so they aren’t on this public website. Choose the file <code>rounds-course-files.rounds</code> once. It stays in this browser and is never uploaded.
      </p>
      <input
        ref={input}
        type="file"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void add(f);
          e.target.value = '';
        }}
      />
      <button type="button" className="btn btn-primary" onClick={() => input.current?.click()} disabled={busy}>
        {busy ? 'Adding your files…' : 'Choose the file'}
      </button>
      {error && (
        <p className="cf-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* One page, with highlights                                            */
/* ------------------------------------------------------------------ */

export function PageImage({ page, label, marks, zoom, thumb }: { page: PackPage; label: string; marks?: Marks; zoom?: number; thumb?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  // Zooming in starts at the highlight, not at the empty corner.
  useEffect(() => {
    const el = box.current;
    if (!el || !zoom || zoom === 1) return;
    const m = el.querySelector<HTMLElement>('.cf-hl');
    el.scrollTo({ left: m ? Math.max(0, m.offsetLeft - 24) : 0, top: m ? Math.max(0, m.offsetTop - 60) : 0 });
  }, [zoom, page]);
  const img = <img src={pageUrl(page)} width={page.w} height={page.h} alt={thumb ? '' : `${label}. ${pageText(page).slice(0, 600)}`} loading={thumb ? 'lazy' : 'eager'} decoding="async" />;
  if (thumb) return img;
  return (
    <div className={cx('cf-page', (zoom ?? 1) > 1 && 'zoomed')} ref={box}>
      <div className="cf-sheet" style={{ width: `${(zoom ?? 1) * 100}%` }}>
        {img}
        {marks?.units.flatMap((u, i) =>
          u.lines.map((l, j) => <i key={`${i}:${j}`} className="cf-hl" style={{ left: `${l[1] / 10 - 0.4}%`, top: `${l[2] / 10 - 0.3}%`, width: `${l[3] / 10 + 0.8}%`, height: `${l[4] / 10 + 0.6}%` }} />),
        )}
      </div>
    </div>
  );
}

export function SpeakerNotes({ page, marks, open }: { page: PackPage; marks?: Marks; open?: boolean }) {
  if (!page.notes?.length) return null;
  return (
    <details className="cf-notes" open={open || !!marks?.notes.size}>
      <summary>Instructor’s notes for this slide</summary>
      {page.notes.map((t, i) => (
        <p key={i}>{marks?.notes.has(i) ? <mark className="hl">{t}</mark> : t}</p>
      ))}
    </details>
  );
}

/* ------------------------------------------------------------------ */
/* Course files in the side panel                                       */
/* ------------------------------------------------------------------ */

/** Pages behind a question or a lesson part, with the deciding lines highlighted. */
export function CoursePanel({ q, part }: { q?: Question; part?: PartRef }) {
  const { pack, status } = useCoursePack();
  const open = useGuidePanel((s) => s.open);
  const refs = useMemo<PageRef[]>(() => (q ? questionPages(q, pack) : part ? partPages(part.moduleId, part.topicId, part.sec) : []), [q, part, pack]);
  const query = useMemo(() => (q ? queryOf(q) : part ? partQuery(part.moduleId, part.topicId, part.sec) : new Map<string, number>()), [q, part]);
  const [at, setAt] = useState<PageRef | null>(null);
  const [zoom, setZoom] = useState(1);
  const cur = at ?? refs[0];
  if (!cur) return <p className="muted">Your course files don’t cover this one. It was added to match the NCLEX.</p>;
  const doc = pack?.byId[cur.doc];
  const page = doc?.pages[cur.n - 1];
  const word = pageWord(cur.doc);
  const total = DOC_BY_ID[cur.doc].pages;
  const raw = doc && page ? pageMarks(doc, cur.n, query) : undefined;
  const level = !raw || (!raw.units.length && !raw.notes.size) ? 'none' : q ? matchLevel(q, raw, page?.notes) : 'close';
  const worksheet = DOC_BY_ID[cur.doc].kind === 'handout';
  const marks = level === 'none' ? undefined : raw;
  const isRef = refs.some((r) => r.doc === cur.doc && r.n === cur.n);
  const go = (n: number) => setAt({ doc: cur.doc, n });

  return (
    <>
      {refs.length > 1 && (
        <div className="cf-refs" role="group" aria-label="Pages that cover this">
          {refs.map((r) => (
            <button key={`${r.doc}${r.n}`} type="button" aria-pressed={r.doc === cur.doc && r.n === cur.n} onClick={() => setAt(r)}>
              {refs.some((x) => x.doc !== refs[0].doc) ? refLabel(r) : `${pageWord(r.doc)} ${r.n}`}
            </button>
          ))}
        </div>
      )}
      {status === 'checking' || status === 'adding' ? (
        <p className="muted">Opening your course files…</p>
      ) : !page ? (
        <>
          <p>
            This is in <b>{refLabel(cur)}</b>.
          </p>
          <AddCourseFiles compact />
        </>
      ) : (
        <>
          <div className="cf-bar">
            <button type="button" className="icon-btn ghost" onClick={() => go(cur.n - 1)} disabled={cur.n <= 1} aria-label={`Previous ${word}`}>
              <Icon name="arrowLeft" />
            </button>
            <span aria-live="polite">
              {word === 'slide' ? 'Slide' : 'Page'} {cur.n} of {total}
            </span>
            <button type="button" className="icon-btn ghost" onClick={() => go(cur.n + 1)} disabled={cur.n >= total} aria-label={`Next ${word}`}>
              <Icon name="arrowRight" />
            </button>
            <span className="spacer" />
            <button type="button" className="btn btn-sm btn-ghost" onClick={() => setZoom(zoom === 1 ? 2 : 1)} aria-pressed={zoom > 1}>
              <Icon name={zoom === 1 ? 'zoomIn' : 'zoomOut'} /> {zoom === 1 ? 'Zoom in' : 'Fit'}
            </button>
          </div>
          <PageImage page={page} label={refLabel(cur)} marks={isRef ? marks : undefined} zoom={zoom} />
          {isRef && marks && marks.units.length > 0 && (
            <div className="cf-key">
              <h3>{!q ? 'What this part of the lesson uses' : worksheet ? 'Similar problems in your course' : level === 'close' ? 'What your course says about this' : `Closest lines on this ${word}`}</h3>
              <ul>
                {marks.units.map((u) => (
                  <li key={u.text}>
                    <mark className="hl">{cleanLine(u.text)}</mark>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {isRef && q && !worksheet && level !== 'close' && (
            <p className="cf-loose">
              This {word} only touches on it.{' '}
              {guideFor(q) ? (
                <button type="button" className="link-btn" onClick={() => open(q, 'guide')}>
                  The study guide explains it fully
                </button>
              ) : (
                'The explanation under the question has the full reason.'
              )}
            </p>
          )}
          {!isRef && (
            <button type="button" className="link-btn" onClick={() => setAt(null)}>
              Back to {refLabel(refs[0])}
            </button>
          )}
          <SpeakerNotes page={page} marks={isRef ? marks : undefined} />
          <div className="guide-links">
            <Link className="btn btn-sm" to={`${refHref(cur)}${isRef && marks ? `&for=${q ? q.id : `${part!.moduleId}:${part!.topicId}:${part!.sec}`}` : ''}`} target="_blank" rel="noreferrer">
              Open the full file <Icon name="external" />
            </Link>
          </div>
        </>
      )}
    </>
  );
}

/** The course page behind one lesson part. Opens beside the lesson, only when pressed. */
export function PartCourseButton({ part }: { part: PartRef }) {
  const panel = useGuidePanel();
  const refs = partPages(part.moduleId, part.topicId, part.sec);
  if (!refs.length) return null;
  const isOpen = panel.part?.topicId === part.topicId && panel.part.moduleId === part.moduleId && panel.part.sec === part.sec;
  return (
    <button type="button" className="btn btn-sm part-course" onClick={() => (isOpen ? panel.close() : panel.openPart(part))} aria-expanded={isOpen}>
      <Icon name="slides" /> {isOpen ? 'Hide the course file' : `See it in ${refLabel(refs[0])}`}
    </button>
  );
}
