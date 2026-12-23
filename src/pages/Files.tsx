import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AddCourseFiles, PageImage, SpeakerNotes } from '../components/CourseFiles';
import { Icon } from '../components/Icon';
import { MODULE_BY_ID, QUESTION_BY_ID, modTag } from '../data';
import { DOCS, DOC_BY_ID, DOC_UNITS, lessonPages, lessonsOn, pageMarks, pageWord, partQuery, refHref, refLabel, searchMarks, searchPack, type DocInfo } from '../lib/course';
import { queryOf } from '../lib/guideMatch';
import { useCoursePack } from '../store/coursePack';
import { Footer } from './Home';
import { LessonHead } from './Learn';
import { NotFound } from './NotFound';

const KIND: Record<DocInfo['kind'], string> = { slides: 'Slides', guide: 'Study guide', reading: 'Reading', handout: 'Handout' };
const count = (d: DocInfo) => `${d.pages} ${pageWord(d.id)}${d.pages === 1 ? '' : 's'}`;

function DocCard({ d }: { d: DocInfo }) {
  const doc = useCoursePack((s) => s.pack?.byId[d.id]);
  const body = (
    <>
      <span className="cf-cover">{doc ? <PageImage page={doc.pages[0]} label="" thumb /> : <Icon name="slides" />}</span>
      <span className="cf-card-text">
        <b>{d.title}</b>
        <small>
          {d.kind === 'slides' ? count(d) : `${KIND[d.kind]} · ${count(d)}`}
        </small>
      </span>
    </>
  );
  return doc ? (
    <Link className="cf-card" to={`/files/${d.id}`}>
      {body}
    </Link>
  ) : (
    <div className="cf-card off">{body}</div>
  );
}

/** Every course file, by unit, with search across all of them. */
export function FilesPage() {
  const { pack, status, temporary, remove } = useCoursePack();
  const [params, setParams] = useSearchParams();
  const text = params.get('q') ?? '';
  const hits = useMemo(() => (pack && text.trim().length > 1 ? searchPack(pack, text) : []), [pack, text]);
  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Course files</span>
        <h1>Your original course material</h1>
        <p>The slides, study guides and readings the lessons were built from. Each one shows which lessons teach it.</p>
      </header>
      {status === 'checking' && <p className="muted">Opening your course files…</p>}
      {(status === 'none' || status === 'adding') && <AddCourseFiles />}
      {pack && (
        <>
          {temporary && <p className="cf-error">This browser wouldn’t save the files, so they’ll be gone when you close this tab. Private windows and full storage cause this.</p>}
          <label className="cf-search">
            <Icon name="search" />
            <input type="search" value={text} placeholder="Search inside every file, like “Homans” or “hyperkalemia”" aria-label="Search inside every course file" onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })} />
          </label>
        </>
      )}
      {pack && text.trim().length > 1 ? (
        <section className="section" aria-live="polite">
          <h2 className="list-title">{hits.length ? `${hits.length === 60 ? 'First 60' : hits.length} page${hits.length === 1 ? '' : 's'} found` : 'Nothing found. Try one word, or a shorter one.'}</h2>
          <div className="cf-grid hits">
            {hits.map(({ ref, line }) => (
              <Link key={ref.doc + ref.n} className="cf-card" to={`${refHref(ref)}&q=${encodeURIComponent(text)}`}>
                <span className="cf-cover">
                  <PageImage page={pack.byId[ref.doc].pages[ref.n - 1]} label="" thumb />
                </span>
                <span className="cf-card-text">
                  <b>{refLabel(ref)}</b>
                  <small>{line.slice(0, 110)}</small>
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : (
        DOC_UNITS.map((u) => (
          <section className="section" key={u}>
            <h2 className="list-title">{u}</h2>
            <div className="cf-grid">
              {DOCS.filter((d) => d.unit === u).map((d) => (
                <DocCard key={d.id} d={d} />
              ))}
            </div>
          </section>
        ))
      )}
      {pack && (
        <p className="faint small cf-manage">
          Saved in this browser only.{' '}
          <button type="button" className="link-btn" onClick={() => window.confirm('Remove the course files from this browser? You can add them again from the same file.') && void remove()}>
            Remove from this device
          </button>
        </p>
      )}
      <Footer />
    </div>
  );
}

/** One file: big page, page strip, search inside it, and the lessons that teach the open page. */
export function FilePage() {
  const { docId = '' } = useParams();
  const info = DOC_BY_ID[docId];
  const { pack, status } = useCoursePack();
  const [params, setParams] = useSearchParams();
  const total = info?.pages ?? 1;
  const n = Math.min(total, Math.max(1, Number(params.get('p')) || 1));
  const text = params.get('q') ?? '';
  const [zoom, setZoom] = useState(1);
  const doc = pack?.byId[docId];
  const page = doc?.pages[n - 1];
  const hits = useMemo(() => (pack && text.trim().length > 1 ? searchPack(pack, text, docId, 200).map((h) => h.ref.n) : null), [pack, text, docId]);
  // Opened from a question or a lesson part: the same lines stay highlighted here.
  const from = params.get('for') ?? '';
  const marks = useMemo(() => {
    if (!doc || !page) return undefined;
    if (text.trim().length > 1) return searchMarks(page, text);
    if (!from) return undefined;
    const [m, t, s] = from.split(':');
    const query = QUESTION_BY_ID[from] ? queryOf(QUESTION_BY_ID[from]) : partQuery(m, t, Number(s));
    return query.size ? pageMarks(doc, n, query) : undefined;
  }, [doc, page, n, text, from]);
  const lessons = useMemo(() => (info ? lessonsOn({ doc: docId, n }) : []), [info, docId, n]);
  const set = (p: number, q = text) => setParams({ p: String(p), ...(q ? { q } : {}) }, { replace: true });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight' && n < total) set(n + 1);
      if (e.key === 'ArrowLeft' && n > 1) set(n - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  // Keeps the open page in view in the strip, without moving the window.
  useEffect(() => {
    const strip = document.querySelector<HTMLElement>('.cf-strip');
    const el = strip?.querySelector<HTMLElement>('[aria-current]');
    if (strip && el) strip.scrollTo({ top: el.offsetTop - strip.clientHeight / 2 + el.clientHeight / 2, left: el.offsetLeft - strip.clientWidth / 2 + el.clientWidth / 2 });
  }, [n, hits, page]);

  if (!info) return <NotFound />;
  const word = pageWord(docId);
  const Word = word === 'slide' ? 'Slide' : 'Page';
  const shown = hits ? hits.slice().sort((a, b) => a - b) : Array.from({ length: total }, (_, i) => i + 1);
  return (
    <div className="container cf-viewer">
      <nav className="crumbs">
        <Link to="/files">Course files</Link> <Icon name="chevronRight" width={14} />
        <span>{info.unit}</span>
      </nav>
      <h1 className="cf-title">{info.title}</h1>
      {!doc || !page ? (
        status === 'checking' || status === 'adding' ? <p className="muted">Opening your course files…</p> : <AddCourseFiles />
      ) : (
        <div className="cf-layout">
          <aside className="cf-side">
            <label className="cf-search sm">
              <Icon name="search" />
              <input type="search" value={text} placeholder="Search this file" aria-label="Search this file" onChange={(e) => set(n, e.target.value)} />
            </label>
            {hits && <p className="small muted">{hits.length ? `On ${hits.length} ${word}${hits.length === 1 ? '' : 's'}` : 'Not in this file'}</p>}
            <div className="cf-strip" aria-label={`${Word}s`}>
              {shown.map((i) => (
                <button key={i} type="button" aria-current={i === n ? 'page' : undefined} aria-label={`${Word} ${i}`} onClick={() => set(i)}>
                  <PageImage page={doc.pages[i - 1]} label="" thumb />
                  <span>{i}</span>
                </button>
              ))}
            </div>
          </aside>
          <div className="cf-main">
            <div className="cf-bar">
              <button type="button" className="icon-btn" onClick={() => set(n - 1)} disabled={n <= 1} aria-label={`Previous ${word}`}>
                <Icon name="arrowLeft" />
              </button>
              <span aria-live="polite">
                {Word} {n} of {total}
              </span>
              <button type="button" className="icon-btn" onClick={() => set(n + 1)} disabled={n >= total} aria-label={`Next ${word}`}>
                <Icon name="arrowRight" />
              </button>
              <span className="spacer" />
              <button type="button" className="btn btn-sm" onClick={() => setZoom(zoom === 1 ? 1.6 : 1)} aria-pressed={zoom > 1}>
                <Icon name={zoom === 1 ? 'zoomIn' : 'zoomOut'} /> {zoom === 1 ? 'Zoom in' : 'Fit'}
              </button>
            </div>
            <PageImage page={page} label={refLabel({ doc: docId, n })} marks={marks} zoom={zoom} />
            <SpeakerNotes page={page} marks={marks} open />
            {lessons.length > 0 && (
              <section className="cf-lessons">
                <h2>Lessons that teach this {word}</h2>
                <ul>
                  {lessons.map((l) => (
                    <li key={`${l.topicId}${l.sec}`}>
                      <Link to={`/learn/${l.moduleId}/${l.topicId}?part=${l.sec + 1}`}>
                        <b>{l.heading}</b>
                        <small>{l.title}</small>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/** The pages one lesson was built from, grouped by file. */
export function LessonFilesPage() {
  const { moduleId = '', topicId = '' } = useParams();
  const { pack, status } = useCoursePack();
  const m = MODULE_BY_ID[moduleId];
  const topic = m?.topics.find((t) => t.id === topicId);
  const groups = useMemo(() => lessonPages(moduleId, topicId), [moduleId, topicId]);
  if (!m || !topic) return <NotFound />;
  const others = DOCS.filter((d) => d.mods.includes(moduleId) && !groups.some((g) => g.doc === d.id));
  const partNo = (sec: number) => sec + 1;
  return (
    <div className="container">
      <LessonHead m={m} topic={topic} tab="files" />
      {status === 'checking' && <p className="muted">Opening your course files…</p>}
      {(status === 'none' || status === 'adding') && <AddCourseFiles />}
      {groups.length === 0 && <p className="muted">This lesson was written to match the NCLEX. Your course files don’t cover it directly.</p>}
      {groups.map(({ doc, pages }) => {
        const d = pack?.byId[doc];
        return (
          <section className="section cf-group" key={doc}>
            <div className="section-head">
              <h2 className="list-title">{DOC_BY_ID[doc].title}</h2>
              {d && (
                <Link className="text-link" to={`/files/${doc}`}>
                  Browse all {count(DOC_BY_ID[doc])}
                </Link>
              )}
            </div>
            {d ? (
              <div className="cf-grid pages">
                {pages.map(({ n, parts }) => (
                  <Link key={n} className="cf-card" to={refHref({ doc, n })}>
                    <span className="cf-cover">
                      <PageImage page={d.pages[n - 1]} label="" thumb />
                    </span>
                    <span className="cf-card-text">
                      <b>
                        {pageWord(doc) === 'slide' ? 'Slide' : 'Page'} {n}
                      </b>
                      <small>Used in part{parts.length > 1 ? 's' : ''} {parts.map(partNo).slice(0, 6).join(', ')}</small>
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="muted">
                {pageWord(doc) === 'slide' ? 'Slides' : 'Pages'} {pages.map((p) => p.n).join(', ')}
              </p>
            )}
          </section>
        );
      })}
      {others.length > 0 && (
        <section className="section">
          <h2 className="list-title">More files for {modTag(m)}</h2>
          <div className="cf-grid">
            {others.map((d) => (
              <DocCard key={d.id} d={d} />
            ))}
          </div>
        </section>
      )}
      <Footer />
    </div>
  );
}
