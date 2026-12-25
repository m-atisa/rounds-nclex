import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CONCEPT_MAPS, readingMinutes } from '../data';
import type { Question, Topic } from '../data/types';
import { freshFirst, isUnseen } from '../lib/fresh';
import { questionsByPart } from '../lib/guide';
import { createSession } from '../lib/session';
import { listenMinutes } from '../lib/podcast';
import { play } from '../store/player';
import { useProgress } from '../store/progress';
import { useEpisodeInfo } from './Player';
import { PartCourseButton } from './CourseFiles';
import { Icon } from './Icon';
import { CheckCard, LessonTable, SectionContent, tidyHtml } from './LessonSection';
import { SingleQuestion } from './question/SingleQuestion';
import { Html } from './ui';

export const sectionId = (i: number) => `sec-${i}`;

/** Which bank questions each part teaches. Worked out after first paint so the lesson opens instantly. */
function usePartQuestions(moduleId: string, topicId: string) {
  const [by, setBy] = useState<Map<number, Question[]> | null>(null);
  useEffect(() => {
    setBy(null);
    const t = setTimeout(() => setBy(questionsByPart(moduleId, topicId)), 120);
    return () => clearTimeout(t);
  }, [moduleId, topicId]);
  return by;
}

/** Offers the podcast version once it is recorded. */
function ListenStrip({ episodeKey }: { episodeKey: string }) {
  const info = useEpisodeInfo(episodeKey);
  if (!info) return null;
  return (
    <Link className="listen-strip" to={`/learn/${episodeKey.replace(':', '/')}/listen`} onClick={() => void play(episodeKey)}>
      <span className="play-btn sm" aria-hidden="true">
        <Icon name="play" />
      </span>
      <span>
        <strong>Listen to this lesson</strong>
        <span>{listenMinutes(info.dur)} min podcast with questions along the way</span>
      </span>
    </Link>
  );
}

export function TopicArticle({ moduleId, topic }: { moduleId: string; topic: Topic }) {
  const mins = readingMinutes(topic);
  const sections = topic.sections ?? [];
  const parts = sections.filter((s) => s.heading).length;
  const byPart = usePartQuestions(moduleId, topic.id);
  return (
    <article className="article lesson">
      <div className="article-meta">
        {topic.exemplar && <span className="exemplar-tag">Exemplar {topic.exemplar}</span>}
        <span className="read-time">
          {mins} min read{parts ? ` · ${parts} parts` : ''}
        </span>
      </div>
      <h1>{topic.title}</h1>
      {topic.summary && <Html as="p" className="summary" html={topic.summary} />}

      <ListenStrip episodeKey={`${moduleId}:${topic.id}`} />

      {!!topic.recap?.length && (
        <section className="key-points" aria-label="Key points">
          <h2 className="kp-title">
            Key points <span>· the 2-minute version</span>
          </h2>
          <ul>
            {topic.recap.map((r, i) => (
              <Html as="li" key={i} html={r} />
            ))}
          </ul>
        </section>
      )}

      {!!topic.redFlags?.length && (
        <section className="callout red red-first" id="sec-red" aria-label="Red flags">
          <h2>
            <Icon name="alert" /> Red flags: act now
          </h2>
          <ul>
            {topic.redFlags.map((p, i) => (
              <Html as="li" key={i} html={p} />
            ))}
          </ul>
        </section>
      )}

      {topic.bigPicture && (
        <section className="big-picture">
          <h2 className="bp-title">In plain words</h2>
          <Html as="div" html={tidyHtml(topic.bigPicture)} />
        </section>
      )}

      {CONCEPT_MAPS[`${moduleId}:${topic.id}`] && (
        <Link className="map-card" to={`/learn/${moduleId}/${topic.id}/map`}>
          <MapGlyph />
          <span>
            <b>See the concept map</b>
            <small>How the ideas in this lesson connect, on one page. Print it and write your own notes on it.</small>
          </span>
          <Icon name="arrowRight" />
        </Link>
      )}

      {!!topic.objectives?.length && (
        <details className="lesson-details">
          <summary>What you’ll be able to do</summary>
          <ul>
            {topic.objectives.map((o, i) => (
              <Html as="li" key={i} html={o.replace(/^After this lesson you can\s*/i, '').replace(/^./, (c) => c.toUpperCase())} />
            ))}
          </ul>
        </details>
      )}

      {parts > 2 && (
        <details className="lesson-details outline-sm">
          <summary>
            In this lesson <span className="faint">({parts} parts)</span>
          </summary>
          <ol>
            {sections.map((s, i) =>
              s.heading ? (
                <li key={i}>
                  <a
                    href={`#${sectionId(i)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(sectionId(i))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                  >
                    {s.heading}
                  </a>
                </li>
              ) : null,
            )}
          </ol>
        </details>
      )}

      {!!topic.keyTerms?.length && (
        <section className="vocab" aria-label="Key terms">
          <h2 className="vocab-title">
            Key terms <span>{topic.keyTerms.length} words to know</span>
          </h2>
          <VocabCards key={topic.id} terms={topic.keyTerms} />
          <Link className="btn btn-sm vocab-practice" to={`/vocab?module=${moduleId}&topic=${topic.id}`}>
            Practice these terms
          </Link>
        </section>
      )}

      {sections.map((s, i) => (
        <section key={i} id={sectionId(i)} className="lesson-section">
          {s.heading && (
            <>
              <span className="part-no">
                Part {sections.slice(0, i + 1).filter((x) => x.heading).length} of {parts}
              </span>
              <h2>{s.heading}</h2>
            </>
          )}
          <SectionContent s={s} courseButton={<PartCourseButton part={{ moduleId, topicId: topic.id, sec: i }} />} />
          {byPart?.get(i)?.length ? <PartPractice key={`${topic.id}:${i}`} qs={byPart.get(i)!} heading={s.heading ?? topic.title} /> : null}
        </section>
      ))}

      {topic.table && (
        <div id="sec-table">
          <LessonTable t={topic.table} />
        </div>
      )}

      {!!topic.mnemonics?.length && (
        <div className="callout mnemonic">
          <h3>Memory aids</h3>
          {topic.mnemonics.map((m) => (
            <div key={m.name} className="mnemonic-row">
              <b>{m.name}</b>
              <Html as="p" html={m.text} />
            </div>
          ))}
        </div>
      )}

      {!!topic.pearls?.length && (
        <div className="callout pearl" id="sec-pearls">
          <h3>NCLEX tips</h3>
          <ul>
            {topic.pearls.map((p, i) => (
              <Html as="li" key={i} html={p} />
            ))}
          </ul>
        </div>
      )}

      {!!topic.checks?.length && (
        <section className="self-checks">
          <h2>Check your understanding</h2>
          <p className="muted small">Answer each one in your head first. Pulling it from memory is what makes it stick.</p>
          <div className="stack">
            {topic.checks.map((c, i) => (
              <CheckCard key={i} c={c} label={`Question ${i + 1}`} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

/** One NCLEX question on the part just read, plus a short set of the rest. */
function PartPractice({ qs, heading }: { qs: Question[]; heading: string }) {
  const [open, setOpen] = useState(false);
  const { active, startSession, attempts, seen } = useProgress();
  const navigate = useNavigate();
  // Picked once: unseen first, then a mid-difficulty single-answer item, so the first try is fair.
  const [q] = useState(() => {
    const rank = (x: Question) => (isUnseen({ attempts, seen }, x.id) ? 0 : 10) + (x.type === 'mcq' ? 0 : 2) + Math.abs(x.difficulty - 2) + (x.exhibit ? 1 : 0);
    return [...qs].sort((a, b) => rank(a) - rank(b))[0];
  });
  const start = () => {
    if (active && !window.confirm('You have a session in progress. Start this one instead?')) return;
    startSession(createSession(freshFirst(qs, { attempts, seen }), { mode: 'practice', title: heading.replace(/<[^>]+>/g, '') }));
    navigate('/session');
  };
  return (
    <div className={open ? 'part-practice open' : 'part-practice'}>
      <div className="pp-bar">
        <span>
          <b>Try it NCLEX-style</b>
          <small>
            {qs.length} question{qs.length === 1 ? '' : 's'} on this part
          </small>
        </span>
        <button type="button" className="btn btn-sm" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? 'Hide question' : 'Answer one now'}
        </button>
        {qs.length > 1 && (
          <button type="button" className="btn btn-sm btn-ghost" onClick={start}>
            Practice all {qs.length}
          </button>
        )}
      </div>
      {open && <SingleQuestion q={q} inLesson />}
    </div>
  );
}

function MapGlyph() {
  return (
    <svg className="map-glyph" viewBox="0 0 72 48" aria-hidden="true">
      <path d="M36 24 14 9M36 24V9M36 24 58 9M36 24 14 39M36 24v15M36 24l22 15" />
      {[14, 36, 58].flatMap((x) => [9, 39].map((y) => <rect key={`${x}-${y}`} x={x - 8} y={y - 5} width="16" height="10" rx="2" />))}
      <rect className="c" x="25" y="18" width="22" height="12" rx="3" />
    </svg>
  );
}

function VocabCards({ terms }: { terms: { term: string; def: string }[] }) {
  const LIMIT = 6;
  const [all, setAll] = useState(terms.length <= LIMIT + 2);
  const shown = all ? terms : terms.slice(0, LIMIT);
  return (
    <>
      <div className="vocab-grid">
        {shown.map((k) => (
          <div className="vocab-card" key={k.term}>
            <span className="vocab-term">{k.term}</span>
            <Html as="span" className="vocab-def" html={k.def} />
          </div>
        ))}
      </div>
      {!all && (
        <button type="button" className="btn btn-sm vocab-more" onClick={() => setAll(true)}>
          Show all {terms.length} terms
        </button>
      )}
    </>
  );
}
