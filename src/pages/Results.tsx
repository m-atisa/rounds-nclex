import { motion } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { DOSAGE_MODULE_ID, MODULE_BY_ID, QUESTIONS, QUESTION_BY_ID, getTopic } from '../data';
import type { Question } from '../data/types';
import { FORMAT_SHORT, formatOf } from '../data/types';
import { Icon } from '../components/Icon';
import { CaseLayout } from '../components/question/Exhibit';
import { QuestionBody, QuestionMeta } from '../components/question/QuestionView';
import { Feedback } from '../components/question/Support';
import { TopicsToWork } from '../components/TopicsToWork';
import { useGuidePanel } from '../lib/guide';
import { lessonHref } from '../lib/links';
import { Bar, CountUp, Modal, Ring, celebrate, stagger } from '../components/ui';
import { groupStats, statusOf, type Dimension, type GroupStat, type PerfRecord } from '../lib/analytics';
import { isMiss, pickRetake, scaledTimeLimit, topicKeyOf, weakTopics } from '../lib/retake';
import { PACE_SECONDS, classify, fmtCalc, fragileReasons, isAnswered, scoreResponse, type Mastery } from '../lib/scoring';
import { createSession } from '../lib/session';
import { cx, fmtDuration, letter, pct } from '../lib/util';
import { useProgress, type Session, type SessionItem } from '../store/progress';
import { NotFound } from './NotFound';
interface Row extends PerfRecord {
  i: number;
  item: SessionItem;
  answered: boolean;
  /** Practice: the answer was revealed instead of answered. Listed for review, never scored. */
  revealed: boolean;
}

const MASTERY_META: Record<Mastery, { label: string; color: string; desc: string }> = {
  mastered: { label: 'Mastered', color: 'var(--good)', desc: 'Correct, confident, on pace' },
  fragile: { label: 'Right but shaky', color: 'var(--warn)', desc: 'Correct, but slow, unsure or hinted' },
  missed: { label: 'Missed', color: 'var(--bad)', desc: 'Incorrect or partial credit' },
  skipped: { label: 'Unanswered', color: 'var(--ink-3)', desc: 'No answer given' },
};

const DIMS: { d: Dimension; label: string }[] = [
  { d: 'type', label: 'Question format' },
  { d: 'cjmm', label: 'Clinical judgment' },
  { d: 'focus', label: 'Nursing skill' },
  { d: 'topic', label: 'Topic' },
  { d: 'module', label: 'Module' },
];

export function buildRows(session: Session): Row[] {
  return session.qids
    .map((id, i) => {
      const q = QUESTION_BY_ID[id];
      const item = session.items[id];
      if (!q || !item) return null;
      const answered = isAnswered(item.response);
      const sc = scoreResponse(q, item.response);
      const correct = answered && sc.correct;
      return {
        i,
        q,
        item,
        answered,
        revealed: !!item.revealed,
        score: answered ? sc.score : 0,
        correct,
        ms: item.ms,
        mastery: classify({ q, answered, correct, ms: item.ms, hints: item.hints.length, confidence: item.confidence }),
      };
    })
    .filter((r): r is Row => r !== null);
}

type ReviewFilter = 'missed' | 'shaky' | 'revealed' | 'all';

export function Results() {
  const { id = '' } = useParams();
  const session = useProgress((s) => s.sessions.find((x) => x.id === id));
  const startSession = useProgress((s) => s.startSession);
  const attempts = useProgress((s) => s.attempts);
  const seen = useProgress((s) => s.seen);
  const navigate = useNavigate();
  const allRows = useMemo(() => (session ? buildRows(session) : []), [session]);
  const rows = useMemo(() => allRows.filter((r) => !r.revealed), [allRows]);
  const revealed = allRows.filter((r) => r.revealed);
  const [dim, setDim] = useState<Dimension>('type');
  const [open, setOpen] = useState<{ list: Row[]; i: number } | null>(null);
  const missedRows = rows.filter((r) => isMiss(r.mastery));
  const fragile = rows.filter((r) => r.mastery === 'fragile');
  const [filter, setFilter] = useState<ReviewFilter>(() => (missedRows.length ? 'missed' : fragile.length ? 'shaky' : revealed.length ? 'revealed' : 'all'));
  const weak = useMemo(() => weakTopics(rows), [rows]);
  // Picked once per visit so the count on the button matches the set that starts.
  const retakeSet = useMemo(
    () => {
      // A calculations-only set (dosage "calculations only") stays calculations-only.
      const calcOnly = rows.length > 0 && rows.every((r) => r.q.type === 'calc');
      const bank = calcOnly ? QUESTIONS.filter((q) => q.type === 'calc') : QUESTIONS;
      return pickRetake({ records: rows, bank, status: (qid) => (statusOf(attempts, qid) === 'new' && seen[qid] ? 'seen' : statusOf(attempts, qid)) });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- history is read once; re-picking on every answer would reshuffle the set
    [rows],
  );

  const score = rows.length ? rows.reduce((s, r) => s + r.score, 0) / rows.length : 0;
  useEffect(() => {
    if (score >= 0.8 && rows.length >= 3) setTimeout(() => celebrate(1), 600);
  }, [score, rows.length]);

  if (!session) return <NotFound />;
  const isExam = session.mode === 'exam';
  const isDosage = rows.length > 0 && rows.every((r) => r.q.moduleId === DOSAGE_MODULE_ID);
  const scopeModules = [...new Set(rows.map((r) => r.q.moduleId))];
  const counts = { mastered: 0, fragile: 0, missed: 0, skipped: 0 } as Record<Mastery, number>;
  rows.forEach((r) => counts[r.mastery]++);
  const totalMs = rows.reduce((s, r) => s + r.ms, 0);
  const correct = rows.filter((r) => r.correct).length;
  const hints = rows.reduce((s, r) => s + r.item.hints.length, 0);
  const groups = groupStats(rows, dim, scopeModules);
  const lucky = rows.filter((r) => r.correct && r.item.confidence === 'guess').length;
  const overconfident = rows.filter((r) => !r.correct && r.item.confidence === 'sure').length;
  const weakest = isDosage ? null : weakestArea(rows, scopeModules);

  const shown = filter === 'missed' ? missedRows : filter === 'shaky' ? fragile : filter === 'revealed' ? revealed : allRows;

  const nothingScored = rows.length === 0;
  const headline = nothingScored
    ? 'You read through these answers'
    : score >= 0.9 ? 'Outstanding work' : score >= 0.8 ? 'Strong performance' : score >= 0.65 ? 'Solid foundation' : score >= 0.5 ? 'Keep building' : 'Every expert started here';
  const sub = nothingScored
    ? 'You revealed every answer, so there is nothing to score. Try a set on your own next.'
    : score >= 0.8
      ? fragile.length
        ? 'You’re thinking like a nurse. Lock it in by clearing the shaky ones below.'
        : 'You’re thinking like a nurse. Keep it going with a new set.'
      : score >= 0.6
        ? 'You’re close to the passing zone. Focused practice on your weak spots will move you fastest.'
        : 'This is exactly what practice is for. Review the rationales, then target the areas below.';

  const redo = (qs: Question[], title: string) => {
    if (!qs.length) return;
    startSession(createSession(qs, { mode: 'practice', title }));
    navigate('/session');
  };
  const retryMissed = () => redo(rows.filter((r) => r.mastery !== 'mastered').map((r) => r.q), 'Review: missed & shaky');
  const redoMissed = () => redo(missedRows.map((r) => r.q), 'Redo: questions I missed');
  const redoShaky = () => redo(fragile.map((r) => r.q), 'Redo: shaky questions');

  const retakeLimit = isExam ? scaledTimeLimit(session.timeLimitSec, rows.length, retakeSet.length) : null;
  const retakeTopics = () => {
    if (!retakeSet.length) return;
    const keys = [...new Set(retakeSet.map(topicKeyOf))];
    const mods = [...new Set(retakeSet.map((q) => q.moduleId))];
    const source = new URLSearchParams({ modules: mods.join(','), topics: keys.join(',') }).toString();
    startSession(
      createSession(retakeSet, {
        mode: session.mode,
        title: `${isDosage ? 'Dosage calc ' : ''}${isExam ? 'exam' : 'practice'} · topics I missed`.replace(/^./, (c) => c.toUpperCase()),
        timeLimitSec: retakeLimit,
        askConfidence: session.askConfidence,
        source: isExam ? undefined : source,
      }),
    );
    navigate('/session');
  };

  const againHref = session.source === 'final-test' ? '/final-test' : isDosage ? `/dosage${isExam ? '?mode=exam' : ''}` : isExam ? '/exam' : `/practice${session.source ? `?${session.source}` : ''}`;

  return (
    <div className="container">
      <nav className="crumbs">
        <Link to="/progress">Progress</Link> <Icon name="chevronRight" width={14} /> <span>{session.title}</span>
      </nav>

      <motion.section className="card results-hero" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <Ring value={score} size={170} stroke={9} className="ring-lg" color={score >= 0.8 ? 'var(--good)' : score >= 0.6 ? 'var(--brand)' : 'var(--accent)'}>
          <span>
            {nothingScored ? '–' : <CountUp to={Math.round(score * 100)} suffix="%" />}
            <small>score</small>
          </span>
        </Ring>
        <div style={{ width: '100%' }}>
          <span className={cx('mode-tag', session.mode)}>{isExam ? 'Exam report' : 'Practice report'}</span>
          <h1>{headline}</h1>
          <p className="muted">{sub}</p>
          {!nothingScored && <div className="stat-row">
            <div className="stat">
              <b>
                {correct}/{rows.length}
              </b>
              <span>fully correct</span>
            </div>
            <div className="stat">
              <b>{fmtDuration(rows.length ? totalMs / rows.length : 0)}</b>
              <span>avg per question</span>
            </div>
            <div className="stat">
              <b>{fmtDuration(totalMs)}</b>
              <span>total time</span>
            </div>
            <div className="stat">
              <b>{isExam ? rows.filter((r) => r.item.flagged).length : hints}</b>
              <span>{isExam ? 'flagged' : 'hints used'}</span>
            </div>
          </div>}
        </div>
      </motion.section>

      {!nothingScored && <section className="section">
        <div className="mastery-strip" role="img" aria-label="Mastery breakdown">
          {(Object.keys(counts) as Mastery[])
            .filter((k) => counts[k])
            .map((k, i) => (
              <motion.span
                key={k}
                style={{ background: MASTERY_META[k].color }}
                initial={{ flexGrow: 0 }}
                animate={{ flexGrow: counts[k] }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              />
            ))}
        </div>
        <div className="mastery-legend">
          {(Object.keys(counts) as Mastery[]).map((k) =>
            counts[k] || k !== 'skipped' ? (
              <div key={k}>
                <i style={{ background: MASTERY_META[k].color }} />
                <b>{counts[k]}</b> {MASTERY_META[k].label}
                <small>{MASTERY_META[k].desc}</small>
              </div>
            ) : null,
          )}
        </div>
        {isExam && session.askConfidence && (lucky > 0 || overconfident > 0) && (
          <p className="calibration">
            <Icon name="target" width={16} />
            {lucky > 0 && (
              <span>
                <b>{lucky}</b> correct answer{lucky > 1 ? 's were' : ' was a'} guess{lucky > 1 ? 'es' : ''}. Treat {lucky > 1 ? 'them' : 'it'} as not yet learned.{' '}
              </span>
            )}
            {overconfident > 0 && (
              <span>
                <b>{overconfident}</b> confident answer{overconfident > 1 ? 's were' : ' was'} wrong. These are misconceptions worth re-reading.
              </span>
            )}
          </p>
        )}
      </section>}

      <section className="section" id="review">
        <div className="section-head">
          <div>
            <span className="eyebrow">Review</span>
            <h2>Review your answers</h2>
          </div>
          <div className="seg" role="group" aria-label="Show questions">
            {(
              [
                { v: 'missed', label: 'Missed', n: missedRows.length },
                { v: 'shaky', label: 'Shaky', n: fragile.length },
                { v: 'revealed', label: 'Revealed', n: revealed.length },
                { v: 'all', label: 'All', n: allRows.length },
              ] as { v: ReviewFilter; label: string; n: number }[]
            ).filter((f) => f.v !== 'revealed' || f.n > 0).map((f) => (
              <button key={f.v} type="button" aria-pressed={filter === f.v} onClick={() => setFilter(f.v)}>
                {filter === f.v && <motion.span layoutId="review-pill" className="seg-pill" />}
                <span>
                  {f.label} <span className="seg-count">{f.n}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
        {isExam && <p className="faint small review-note">Exam mode hid the explanations. Open any question to see your answer, the correct answer, and why.</p>}
        {revealed.length > 0 && (
          <p className="faint small review-note">
            You revealed {revealed.length} answer{revealed.length === 1 ? '' : 's'} without submitting. {revealed.length === 1 ? 'It isn’t' : 'They aren’t'} counted in your score or progress.
          </p>
        )}
        {shown.length ? (
          <div className="stack">
            {shown.map((r, i) => (
              <ReviewItem
                key={r.q.id}
                r={r}
                onOpen={() => setOpen({ list: shown, i })}
                reasons={r.mastery === 'fragile' ? fragileReasons({ q: r.q, ms: r.ms, hints: r.item.hints.length, confidence: r.item.confidence }) : undefined}
              />
            ))}
          </div>
        ) : (
          <p className="card review-empty">
            <Icon name="check" /> {filter === 'missed' ? 'You didn’t miss any questions.' : 'No shaky answers. Every correct answer was quick and confident.'}
          </p>
        )}
      </section>

      {weak.length > 0 && (
        <section className="section">
          <div className="section-head">
            <div>
              <span className="eyebrow">What to study next</span>
              <h2>Topics to work on</h2>
            </div>
          </div>
          <TopicsToWork topics={weak} />
          {weakest && (
            <p className="weakest-line">
              <Icon name="target" width={16} />
              <span>
                {weakest.dim === 'cjmm' ? 'Clinical-judgment step' : 'Question format'} to watch: <b>{weakest.label}</b>, {weakest.mastered + weakest.fragile} of {weakest.n} right.{' '}
                <Link to={`/practice?${weakest.practiceQuery}`}>Practice it</Link>
              </span>
            </p>
          )}
        </section>
      )}

      {!nothingScored && <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Try again</span>
            <h2>Retake</h2>
          </div>
        </div>
        {missedRows.length ? (
          <div className="retake-grid">
            <button type="button" className="retake-opt primary" onClick={retakeTopics} disabled={!retakeSet.length}>
              <Icon name="refresh" />
              <span>
                <b>New questions from the topics I missed</b>
                <small>
                  {retakeSet.length} question{retakeSet.length === 1 ? '' : 's'} · {weak.length} topic{weak.length === 1 ? '' : 's'} ·{' '}
                  {isExam ? `exam${retakeLimit ? `, ${Math.round(retakeLimit / 60)} min` : ', untimed'}` : 'practice'}
                </small>
              </span>
            </button>
            <button type="button" className="retake-opt" onClick={redoMissed}>
              <Icon name="arrowLeft" />
              <span>
                <b>
                  Redo the {missedRows.length === 1 ? 'question' : `${missedRows.length} questions`} I missed
                </b>
                <small>Same questions, with the explanation after each</small>
              </span>
            </button>
            {fragile.length > 0 && (
              <button type="button" className="link-btn retake-more" onClick={retryMissed}>
                Or redo missed &amp; shaky ({missedRows.length + fragile.length})
              </button>
            )}
          </div>
        ) : (
          <div className="card retake-done">
            <Icon name="check" />
            <div>
              <b>You didn’t miss anything. Nice work.</b>
              <p className="muted small">
                {fragile.length
                  ? `${fragile.length} answer${fragile.length === 1 ? ' was' : 's were'} right but shaky. One more pass will lock ${fragile.length === 1 ? 'it' : 'them'} in.`
                  : 'Keep the streak going with a new set.'}
              </p>
              {fragile.length > 0 && (
                <button type="button" className="btn btn-sm" onClick={redoShaky}>
                  <Icon name="refresh" /> Redo the shaky {fragile.length === 1 ? 'one' : 'ones'}
                </button>
              )}
            </div>
          </div>
        )}
      </section>}

      <details className="more-options section results-more">
        <summary>
          More detail <span className="faint">By question format, clinical judgment, skill, topic, and time on each question</span>
        </summary>
        <div className="more-body">
          <section>
            <div className="section-head">
              <h3 style={{ margin: 0 }}>Strengths &amp; gaps</h3>
              <div className="seg" role="tablist">
                {DIMS.map((d) => (
                  <button key={d.d} role="tab" aria-pressed={dim === d.d} onClick={() => setDim(d.d)}>
                    {dim === d.d && <motion.span layoutId="dim-pill" className="seg-pill" />}
                    <span>{d.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <InsightTable groups={groups} key={dim} />
          </section>
          <section>
            <div className="section-head">
              <h3 style={{ margin: 0 }}>Time on each question</h3>
              <span className="faint small">Dashed line ≈ NCLEX pace for that item type. Tap a bar to review.</span>
            </div>
            <PaceChart rows={rows} onPick={(r) => setOpen({ list: rows, i: rows.indexOf(r) })} />
          </section>
        </div>
      </details>

      <div className="results-actions">
        <Link className="btn btn-lg" to={againHref}>
          {isExam ? 'New exam' : 'Practice again'}
        </Link>
        <Link className="btn btn-ghost btn-lg" to="/">
          Home
        </Link>
      </div>

      <ReviewModal open={open} setOpen={setOpen} />
    </div>
  );
}

/** The weakest clinical-judgment step or question format with at least 2 questions and under 70%. */
function weakestArea(rows: Row[], scopeModules: string[]): GroupStat | null {
  const cands = [...groupStats(rows, 'cjmm', scopeModules), ...groupStats(rows, 'type', scopeModules)].filter(
    (g) => g.n >= 2 && g.acc < 0.7 && g.key !== 'Unspecified',
  );
  cands.sort((a, b) => a.acc - b.acc || b.n - a.n);
  return cands[0] ?? null;
}

function ReviewModal({ open, setOpen }: { open: { list: Row[]; i: number } | null; setOpen: (o: { list: Row[]; i: number } | null) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const r = open ? open.list[open.i] : null;
  const total = open?.list.length ?? 0;
  const close = useCallback(() => setOpen(null), [setOpen]);
  const go = useCallback(
    (d: number) => {
      if (!open) return;
      const i = open.i + d;
      if (i < 0 || i >= open.list.length) return;
      setOpen({ ...open, i });
    },
    [open, setOpen],
  );
  useEffect(() => {
    ref.current?.closest('.modal-panel')?.scrollTo({ top: 0 });
  }, [r]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);
  // The study guide follows the question being reviewed, and closes with the dialog.
  const guide = useGuidePanel();
  const guideOpen = !!guide.q;
  const openGuide = guide.open;
  const closeGuide = guide.close;
  useEffect(() => {
    if (!r) closeGuide();
    else if (guideOpen) openGuide(r.q);
  }, [r, guideOpen, openGuide, closeGuide]);
  useEffect(() => closeGuide, [closeGuide]);
  const topic = r ? getTopic(r.q.moduleId, r.q.topic) : undefined;
  return (
    <Modal
      open={!!r}
      onClose={close}
      wide
      title={
        r && (
          <span className="eyebrow">
            Question {r.i + 1}
            {total > 1 ? ` · ${open!.i + 1} of ${total}` : ''}
          </span>
        )
      }
    >
      {r && (
        <div ref={ref} key={r.q.id}>
          <AnswerCompare r={r} />
          <CaseLayout q={r.q}>
            <div className="q-card review" style={{ ['--mc' as string]: MODULE_BY_ID[r.q.moduleId]?.color }}>
              <QuestionMeta q={r.q} />
              <QuestionBody q={r.q} response={r.item.response} perm={r.item.perm} revealed locked onChange={() => {}} />
              <Feedback
                q={r.q}
                revealedOnly={r.revealed}
                score={r.answered ? scoreResponse(r.q, r.item.response) : { score: 0, correct: false, earned: 0, possible: 1 }}
                extra={
                  <div className="pace-note">
                    <span className="badge">
                      <Icon name="clock" width={13} /> {fmtDuration(r.ms)}
                    </span>
                    {r.item.confidence && <span className="badge">Confidence: {r.item.confidence}</span>}
                    {!r.answered && !r.revealed && <span className="badge badge-bad">Not answered</span>}
                  </div>
                }
              />
            </div>
          </CaseLayout>
          <p className="faint small review-kbd hide-sm">
            <kbd>←</kbd> <kbd>→</kbd> move between questions · <kbd>Esc</kbd> close
          </p>
          <div className="review-nav">
            <button type="button" className="btn" onClick={() => go(-1)} disabled={open!.i === 0} aria-label="Previous question">
              <Icon name="arrowLeft" /> <span className="hide-sm">Previous</span>
            </button>
            {topic ? (
              <Link className="btn btn-ghost review-lesson" to={lessonHref(r.q.moduleId, r.q.topic)}>
                <Icon name="book" /> <span>Read the lesson</span>
              </Link>
            ) : (
              <span />
            )}
            {open!.i < total - 1 ? (
              <button type="button" className="btn btn-primary" onClick={() => go(1)} aria-label="Next question">
                <span className="hide-sm">Next</span> <Icon name="arrowRight" />
              </button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={close}>
                Done
              </button>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}

/** One line at the top of a reviewed question: what the student answered against the key. */
function AnswerCompare({ r }: { r: Row }) {
  const { q, item } = r;
  const resp = item.response;
  const pos = (orig: number) => (item.perm.length ? item.perm.indexOf(orig) : orig);
  let text: React.ReactNode = null;
  if (r.revealed && !r.answered) text = 'The correct answer is marked below.';
  else if (!r.answered) text = 'You didn’t answer this one. The correct answer is marked below.';
  else if (q.type === 'mcq' && resp.type === 'mcq' && resp.value !== null) {
    text = r.correct ? (
      <>
        You chose <b>{letter(pos(resp.value))}</b>, the correct answer.
      </>
    ) : (
      <>
        You chose <b>{letter(pos(resp.value))}</b>. The correct answer is <b>{letter(pos(q.answer))}</b>.
      </>
    );
  } else if (q.type === 'sata' && resp.type === 'sata') {
    const key = new Set(q.answer);
    const right = resp.value.filter((v) => key.has(v)).length;
    const wrong = resp.value.length - right;
    text = (
      <>
        You picked <b>{right}</b> of the <b>{key.size}</b> correct options{wrong ? (
          <>
            {' '}
            and <b>{wrong}</b> wrong one{wrong === 1 ? '' : 's'}
          </>
        ) : null}
        .
      </>
    );
  } else if (q.type === 'calc' && resp.type === 'calc') {
    text = (
      <>
        You entered <b>{resp.value}</b>
        {r.correct ? '. Correct.' : <>. The answer is <b>{fmtCalc(q)}</b>.</>}
      </>
    );
  } else text = r.correct ? 'You got this one fully right.' : 'Your answer is marked below: green is correct, red is wrong.';
  const cls = r.revealed ? 'seen' : r.mastery === 'mastered' ? 'good' : r.mastery === 'fragile' ? 'part' : 'bad';
  return (
    <p className={cx('answer-compare', cls)}>
      <span className={cx('review-dot', cls)}>
        <Icon name={r.revealed ? 'eye' : r.correct ? 'check' : r.score > 0 ? 'minus' : 'x'} />
      </span>
      <span>
        <b className="answer-verdict">
          {r.revealed ? 'You revealed this answer' : MASTERY_META[r.mastery].label}
          {!r.revealed && r.mastery === 'missed' && r.score > 0 ? ', partial credit' : ''}.
        </b>{' '}
        {text}
      </span>
    </p>
  );
}

export function InsightTable({ groups }: { groups: GroupStat[] }) {
  if (!groups.length) return <p className="faint">No data yet.</p>;
  const verdictLabel = { strong: 'Strong', developing: 'Developing', weak: 'Needs work' };
  return (
    <motion.div className="insights card" variants={stagger.container} initial="hidden" animate="show">
      <div className="insight-head">
        <span>Area</span>
        <span>Accuracy</span>
        <span className="hide-sm">Avg time</span>
        <span className="hide-sm">Mastery</span>
        <span />
      </div>
      {groups.map((g) => (
        <motion.div key={g.key} className="insight-row" variants={stagger.item}>
          <div>
            <b>{g.label}</b>
            <small className="faint">
              {g.sub ? `${g.sub} · ` : ''}
              {g.n} question{g.n > 1 ? 's' : ''}
            </small>
          </div>
          <div className="insight-acc">
            <Bar value={g.acc} color={g.verdict === 'strong' ? 'var(--good)' : g.verdict === 'developing' ? 'var(--warn)' : 'var(--bad)'} />
            <span className="pct">{pct(g.acc)}</span>
          </div>
          <span className="hide-sm mono">{fmtDuration(g.avgMs)}</span>
          <span className="hide-sm mini-dots" title={`${g.mastered} mastered · ${g.fragile} shaky · ${g.missed} missed`}>
            {Array.from({ length: g.mastered }, (_, i) => <i key={`m${i}`} className="m" />)}
            {Array.from({ length: g.fragile }, (_, i) => <i key={`f${i}`} className="f" />)}
            {Array.from({ length: g.missed }, (_, i) => <i key={`x${i}`} className="x" />)}
          </span>
          <div className="insight-end">
            <span className={cx('badge', g.verdict === 'strong' ? 'badge-good' : g.verdict === 'developing' ? 'badge-warn' : 'badge-bad')}>{verdictLabel[g.verdict]}</span>
            {g.verdict !== 'strong' || g.fragile ? (
              <Link to={`/practice?${g.practiceQuery}`} className="btn btn-sm btn-ghost" aria-label={`Practice ${g.label}`}>
                <Icon name="play" />
              </Link>
            ) : (
              <span style={{ width: 36 }} />
            )}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

function PaceChart({ rows, onPick }: { rows: Row[]; onPick: (r: Row) => void }) {
  const max = Math.max(...rows.map((r) => Math.max(r.ms / 1000, PACE_SECONDS[r.q.type] * 1.3)), 30);
  return (
    <div className="pace-chart card">
      <div className="pace-bars">
        {rows.map((r, i) => {
          const h = (r.ms / 1000 / max) * 100;
          const pace = (PACE_SECONDS[r.q.type] / max) * 100;
          return (
            <button key={r.q.id} className="pace-col" onClick={() => onPick(r)} title={`Q${i + 1} · ${FORMAT_SHORT[formatOf(r.q)]} · ${fmtDuration(r.ms)} · ${MASTERY_META[r.mastery].label}`}>
              <span className="pace-line" style={{ bottom: `${pace}%` }} />
              <motion.span
                className="pace-bar"
                style={{ background: MASTERY_META[r.mastery].color }}
                initial={{ height: 0 }}
                animate={{ height: `${Math.max(2, h)}%` }}
                transition={{ delay: i * 0.02, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              />
              <span className="pace-x">{i + 1}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ReviewItem({ r, onOpen, reasons }: { r: Row; onOpen: () => void; reasons?: string[] }) {
  const cls = r.revealed ? 'seen' : r.mastery === 'mastered' ? 'good' : r.mastery === 'fragile' ? 'part' : 'bad';
  return (
    <button className="review-item" onClick={onOpen}>
      <span className={cx('review-dot', cls)}>
        <Icon name={r.revealed ? 'eye' : r.correct ? 'check' : r.score > 0 ? 'minus' : 'x'} />
      </span>
      <div style={{ minWidth: 0, flex: 1 }}>
        <p>
          <b>Q{r.i + 1}.</b> {stripTags(r.q.stem)}
        </p>
        <div className="row" style={{ gap: 6 }}>
          <RefChip q={r.q} />
          <span className="badge">{FORMAT_SHORT[formatOf(r.q)]}</span>
          <span className="badge">
            <Icon name="clock" width={12} /> {fmtDuration(r.ms)}
          </span>
          {reasons?.map((x) => (
            <span key={x} className="badge badge-warn">
              {x}
            </span>
          ))}
        </div>
      </div>
      <Icon name="chevronRight" width={18} className="faint" />
    </button>
  );
}

function RefChip({ q }: { q: Question }) {
  return (
    <span className="badge badge-ref" style={{ ['--mc' as string]: MODULE_BY_ID[q.moduleId]?.color }}>
      {q.ref}
    </span>
  );
}

export const stripTags = (s: string) => s.replace(/<[^>]+>/g, '');
