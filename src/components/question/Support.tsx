import { AnimatePresence, motion } from 'motion/react';
import { getTopic } from '../../data';
import type { Question } from '../../data/types';
import { questionPages, refLabel } from '../../lib/course';
import { guideFor, useGuidePanel } from '../../lib/guide';
import { useCoursePack } from '../../store/coursePack';
import type { Confidence, Score } from '../../lib/scoring';
import type { HintKind } from '../../store/progress';
import { cx } from '../../lib/util';
import { Icon } from '../Icon';
import { Html } from '../ui';

/* ------------------------------------------------------------------ */
/* Hints                                                                */
/* ------------------------------------------------------------------ */

const HINTS: Record<HintKind, { label: string; sub: string; icon: 'book' | 'compass' }> = {
  content: { label: 'Content hint', sub: 'What do I need to know?', icon: 'book' },
  strategy: { label: 'Strategy hint', sub: 'How do I approach this?', icon: 'compass' },
};

export function Hints({ q, used, onUse, disabled }: { q: Question; used: HintKind[]; onUse: (k: HintKind) => void; disabled?: boolean }) {
  const text: Record<HintKind, string | undefined> = { content: q.hintContent, strategy: q.hintStrategy };
  const kinds = (['content', 'strategy'] as HintKind[]).filter((k) => text[k]);
  if (!kinds.length) return null;
  return (
    <div className="hints">
      <div className="hint-buttons">
        <span className="hint-label">
          <Icon name="bulb" /> Stuck?
        </span>
        {kinds.map((k) => (
          <motion.button
            key={k}
            type="button"
            className={cx('hint-btn', k, used.includes(k) && 'used')}
            onClick={() => !used.includes(k) && onUse(k)}
            disabled={disabled && !used.includes(k)}
            whileTap={{ scale: 0.96 }}
            aria-expanded={used.includes(k)}
          >
            <Icon name={HINTS[k].icon} />
            <span>
              <b>{HINTS[k].label}</b>
              <small>{HINTS[k].sub}</small>
            </span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence initial={false}>
        {kinds
          .filter((k) => used.includes(k))
          .map((k) => (
            <motion.div
              key={k}
              className={cx('hint-box', k)}
              initial={{ opacity: 0, height: 0, y: -6 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div className="hint-inner">
                <Icon name={HINTS[k].icon} />
                <div>
                  <b>{HINTS[k].label}</b>
                  <Html as="p" html={text[k]!} />
                </div>
              </div>
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Confidence (exam)                                                    */
/* ------------------------------------------------------------------ */

const CONF: { v: Confidence; label: string; icon: 'check' | 'minus' | 'x' }[] = [
  { v: 'sure', label: 'Confident', icon: 'check' },
  { v: 'unsure', label: 'Unsure', icon: 'minus' },
  { v: 'guess', label: 'Guessing', icon: 'x' },
];

export function ConfidencePicker({ value, onChange }: { value: Confidence | null; onChange: (c: Confidence) => void }) {
  return (
    <motion.div className="confidence" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <span className="faint">Confidence</span>
      <div className="seg">
        {CONF.map((c) => (
          <button key={c.v} type="button" aria-pressed={value === c.v} onClick={() => onChange(c.v)}>
            <Icon name={c.icon} /> {c.label}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Feedback / rationale                                                 */
/* ------------------------------------------------------------------ */

export function Feedback({
  q,
  score,
  extra,
  revealedOnly,
  hideGuide,
}: {
  q: Question;
  score: Score;
  extra?: React.ReactNode;
  /** The student revealed the answer without answering: teach, don't grade. */
  revealedOnly?: boolean;
  /** Inside a lesson the study guide is already on the page. */
  hideGuide?: boolean;
}) {
  const panel = useGuidePanel();
  const kind = revealedOnly ? 'seen' : score.correct ? 'ok' : score.score > 0 ? 'part' : 'no';
  const head = revealedOnly ? 'Answer revealed' : score.correct ? 'Correct' : score.score > 0 ? 'Partially correct' : 'Not quite';
  const guide = hideGuide ? null : guideFor(q);
  const part = guide && getTopic(q.moduleId, guide.main.topicId)?.sections?.[guide.main.sec];
  const isOpen = panel.q?.id === q.id && panel.view === 'guide';
  const pack = useCoursePack((s) => s.pack);
  const page = questionPages(q, pack)[0];
  const courseOpen = panel.q?.id === q.id && panel.view === 'course';
  return (
    <motion.div
      className={cx('feedback', kind)}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="fb-head">
        <motion.span
          className="fb-icon"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 18, delay: 0.1 }}
        >
          <Icon name={revealedOnly ? 'eye' : score.correct ? 'check' : score.score > 0 ? 'minus' : 'x'} />
        </motion.span>
        {head}
        {revealedOnly && <span className="fb-score">Not counted in your score</span>}
        {!revealedOnly && score.possible > 1 && (
          <span className="fb-score">
            {score.earned}/{score.possible} pts
          </span>
        )}
      </div>
      {extra}
      {q.bestAnswer && !score.correct && !revealedOnly && (
        <p className="fb-best">Every choice here was partly right. The question asks for the <b>best</b> one: read why each choice falls short above.</p>
      )}
      <h4 className="fb-sub">Why</h4>
      <Html as="p" html={q.rationale} />
      {q.note && (
        <div className="fb-note">
          <b>Clinical note</b> <Html html={q.note} />
        </div>
      )}
      {q.takeaway && (
        <div className="takeaway">
          <Icon name="bulb" />
          <div>
            <b>Takeaway</b> <Html html={q.takeaway} />
          </div>
        </div>
      )}
      {(part || page) && (
        <div className="fb-links">
      {part && (
        <button type="button" className="fb-guide" onClick={() => (isOpen ? panel.close() : panel.open(q))} aria-expanded={isOpen}>
          <Icon name="book" />
          <span>
            <b>{isOpen ? 'Hide the study guide' : 'See it in the study guide'}</b>
            <small>{part.heading}</small>
          </span>
          <Icon name="chevronRight" />
        </button>
      )}
          {page && (
            <button type="button" className="fb-guide" onClick={() => (courseOpen ? panel.close() : panel.open(q, 'course'))} aria-expanded={courseOpen}>
              <Icon name="slides" />
              <span>
                <b>{courseOpen ? 'Hide the course file' : 'See it in your course files'}</b>
                <small>{refLabel(page)}</small>
              </span>
              <Icon name="chevronRight" />
            </button>
          )}
        </div>
      )}
      <p className="faint fb-cats">
        {q.cjmm} · {q.focus} · {q.clientNeed}
      </p>
    </motion.div>
  );
}
