import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { CONCEPT_MAPS, MODULE_BY_ID, modTag } from '../data';
import type { Question } from '../data/types';
import { questionPages } from '../lib/course';
import { guideFor, useGuidePanel, type PartRef } from '../lib/guide';
import { sectionLines, type GuideHit } from '../lib/guideMatch';
import { useCoursePack } from '../store/coursePack';
import { CoursePanel } from './CourseFiles';
import { Icon } from './Icon';
import { SectionContent } from './LessonSection';
import { Html } from './ui';

/**
 * The study guide beside a question: opens at the part that teaches it, with the deciding lines highlighted.
 * Wide screens dock it on the right and the page makes room; small screens get a bottom sheet.
 */
export function GuidePanel() {
  const { q, part, view, close } = useGuidePanel();
  const shown = !!part || (!!q && (view === 'course' || !!guideFor(q)));

  useEffect(() => {
    document.body.classList.toggle('guide-open', shown);
    return () => document.body.classList.remove('guide-open');
  }, [shown]);

  useEffect(() => {
    if (!shown) return;
    // Capture phase, so Esc closes the panel before a dialog underneath it.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || document.querySelector('.cmdk')) return;
      e.stopImmediatePropagation();
      close();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [shown, close]);

  return createPortal(
    <AnimatePresence>
      {shown && (
        <motion.div key="wrap" className="guide-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
          <div className="guide-scrim" onClick={close} />
          <aside className="guide-panel" aria-label={q ? 'Help for this question' : 'Course files for this part'}>
            {q && view === 'guide' ? <PanelBody key={q.id} q={q} onClose={close} /> : <CourseBody key={q?.id ?? `${part?.topicId}:${part?.sec}`} q={q} part={part} onClose={close} />}
          </aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/** Study guide | Course files, for a question that has both. */
function Tabs({ q }: { q: Question }) {
  const { view, open } = useGuidePanel();
  const pack = useCoursePack((s) => s.pack);
  if (!guideFor(q) || !questionPages(q, pack).length) return null;
  return (
    <div className="guide-tabs" role="group" aria-label="Where to look">
      <button type="button" aria-pressed={view === 'guide'} onClick={() => open(q, 'guide')}>
        Study guide
      </button>
      <button type="button" aria-pressed={view === 'course'} onClick={() => open(q, 'course')}>
        Course files
      </button>
    </div>
  );
}

/** The correct choice, so the highlighted lines have something to be compared with. */
function answersOf(q: Question): string[] {
  if (q.type === 'mcq') return [q.options[q.answer]];
  if (q.type === 'sata') return q.answer.map((i) => q.options[i]);
  return [];
}

function AnswerBox({ q }: { q: Question }) {
  const answers = answersOf(q);
  if (!answers.length) return null;
  return (
    <div className="cf-answer">
      <Icon name="check" />
      <div>
        <b>Correct answer{answers.length > 1 ? 's' : ''}</b>
        {answers.map((a) => (
          <Html as="p" key={a} html={a} />
        ))}
      </div>
    </div>
  );
}

function CourseBody({ q, part, onClose }: { q: Question | null; part: PartRef | null; onClose: () => void }) {
  const heading = part && MODULE_BY_ID[part.moduleId].topics.find((t) => t.id === part.topicId)?.sections?.[part.sec]?.heading;
  return (
    <>
      <header className="guide-head">
        <div>
          <span className="guide-kicker">
            <Icon name="slides" /> Course files
          </span>
          <b>{q ? 'Where your course teaches this' : heading}</b>
        </div>
        <button type="button" className="icon-btn ghost" onClick={onClose} aria-label="Close course files">
          <Icon name="x" />
        </button>
      </header>
      {q && <Tabs q={q} />}
      <div className="guide-scroll">
        {q && <AnswerBox q={q} />}
        <CoursePanel q={q ?? undefined} part={part ?? undefined} />
      </div>
    </>
  );
}

function PanelBody({ q, onClose }: { q: Question; onClose: () => void }) {
  const g = guideFor(q)!;
  const m = MODULE_BY_ID[q.moduleId];
  const topic = m.topics.find((t) => t.id === g.main.topicId)!;
  const s = topic.sections![g.main.sec];
  const marks = useMemo(() => new Set(g.main.lines), [g]);
  const scroller = useRef<HTMLDivElement>(null);
  const [below, setBelow] = useState(false);

  /** Brings the first highlighted line into view without moving the page. */
  const toMark = (smooth: boolean) => {
    const box = scroller.current;
    const el = box?.querySelector('.guide-article :is(.hl, .hl-row, .hl-block)');
    if (!box || !el) return;
    const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    box.scrollTo({ top: Math.max(0, top - 90), behavior: smooth ? 'smooth' : 'auto' });
  };
  useEffect(() => {
    const box = scroller.current;
    const el = box?.querySelector('.guide-article :is(.hl, .hl-row, .hl-block)');
    if (!box || !el) return;
    setBelow(el.getBoundingClientRect().top > box.getBoundingClientRect().bottom - 40);
  }, [q.id]);

  return (
    <>
      <header className="guide-head">
        <div>
          <span className="guide-kicker">
            <Icon name="book" /> Study guide · {modTag(m)}
          </span>
          <b>{topic.title}</b>
        </div>
        <button type="button" className="icon-btn ghost" onClick={onClose} aria-label="Close study guide">
          <Icon name="x" />
        </button>
      </header>
      <Tabs q={q} />
      <div className="guide-scroll" ref={scroller} onScroll={() => below && setBelow(false)}>
        <AnswerBox q={q} />
        {marks.size > 0 && (
          <p className="guide-note">
            <mark className="hl">Highlighted</mark> lines teach what this question tests.
          </p>
        )}
        <article className="article lesson guide-article">
          <span className="part-no">Part {g.main.sec + 1}</span>
          <h2>{s.heading}</h2>
          <SectionContent s={s} marks={marks} hideCheck />
        </article>

        {g.more.length > 0 && (
          <section className="guide-more" aria-label="Also part of this question">
            <h3>This question also uses</h3>
            {g.more.map((h) => (
              <MorePart key={`${h.topicId}:${h.sec}`} hit={h} moduleId={q.moduleId} ownTopic={topic.id} />
            ))}
          </section>
        )}

        <div className="guide-links">
          <Link className="btn btn-sm" to={`/learn/${m.id}/${topic.id}?part=${g.main.sec + 1}`} target="_blank" rel="noreferrer">
            Open the full lesson <Icon name="external" />
          </Link>
          {CONCEPT_MAPS[`${m.id}:${topic.id}`] && (
            <Link className="btn btn-sm" to={`/learn/${m.id}/${topic.id}/map`} target="_blank" rel="noreferrer">
              Concept map <Icon name="external" />
            </Link>
          )}
        </div>
      </div>
      {below && (
        <button type="button" className="btn btn-sm guide-jump" onClick={() => toMark(true)}>
          Jump to the highlight <Icon name="chevronDown" />
        </button>
      )}
    </>
  );
}

/** A second part the question draws on: shows only its highlighted lines until it's opened. */
function MorePart({ hit, moduleId, ownTopic }: { hit: GuideHit; moduleId: string; ownTopic: string }) {
  const [open, setOpen] = useState(false);
  const topic = MODULE_BY_ID[moduleId].topics.find((t) => t.id === hit.topicId)!;
  const s = topic.sections![hit.sec];
  const lines = sectionLines(s).filter((l) => hit.lines.includes(l.key));
  return (
    <div className="guide-extra">
      <b>{s.heading}</b>
      {hit.topicId !== ownTopic && <small>From the lesson: {topic.title}</small>}
      {open ? (
        <article className="article lesson guide-article">
          <SectionContent s={s} marks={new Set(hit.lines)} hideCheck />
        </article>
      ) : (
        <ul>
          {(lines.length ? lines : [{ key: 'k', html: s.keyIdea ?? '' }]).map((l) => (
            <Html as="li" key={l.key} html={`<mark class="hl">${l.html}</mark>`} />
          ))}
        </ul>
      )}
      <button type="button" className="link-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
        {open ? 'Show less' : 'Show the whole part'}
      </button>
    </div>
  );
}
