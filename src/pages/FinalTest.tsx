import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FINAL_TEST } from '../data';
import type { Question } from '../data/types';
import { ExamOptions, fmtMinutes } from '../components/ExamOptions';
import { Icon, type IconName } from '../components/Icon';
import { Ring } from '../components/ui';
import { statusOf } from '../lib/analytics';
import { createSession } from '../lib/session';
import { freshFirst } from '../lib/fresh';
import { useLive } from '../store/prefs';
import { useProgress } from '../store/progress';
import { buildRows } from './Results';

/** Marks sessions started from this page (used for the attempt history). */
export const FINAL_SOURCE = 'final-test';

type Preset = { id: string; icon: IconName; title: string; sub: string; from?: number; to?: number; n?: number; min: number };

/** About 72 seconds per question, the NCLEX pace, rounded up to 5 minutes. */
const paceMinutes = (n: number) => Math.ceil((n * 1.2) / 5) * 5;

function presets(total: number): Preset[] {
  const part = Math.ceil(total / 4);
  const parts = [0, 1, 2, 3].map((i) => ({ from: i * part + 1, to: Math.min(total, (i + 1) * part) }));
  return [
    { id: 'full', icon: 'trophy', title: 'Full test', sub: `All ${total} · in order · ${fmtMinutes(paceMinutes(total))}`, from: 1, to: total, min: paceMinutes(total) },
    ...parts.map((p, i) => ({
      id: `part${i + 1}`,
      icon: 'layers' as IconName,
      title: `Part ${i + 1}`,
      sub: `Questions ${p.from}–${p.to} · ${fmtMinutes(paceMinutes(p.to - p.from + 1))}`,
      ...p,
      min: paceMinutes(p.to - p.from + 1),
    })),
    { id: 'random', icon: 'bolt', title: 'Random mix', sub: `50 questions · shuffled · ${fmtMinutes(paceMinutes(50))}`, n: 50, min: paceMinutes(50) },
  ];
}

export function FinalTestPage() {
  const test = FINAL_TEST;
  const all = test?.questions ?? [];
  const PRESETS = useMemo(() => presets(all.length), [all.length]);
  const [preset, setPreset] = useState('full');
  const [count, setCount] = useState(50);
  const [minutes, setMinutes] = useState(PRESETS[0]?.min ?? 60);
  const [timed, setTimed] = useState(true);
  const [askConfidence, setAskConfidence] = useState(true);
  const { startSession, attempts, seen: shown, sessions } = useProgress();
  const live = useLive('exam');
  const navigate = useNavigate();

  const p = PRESETS.find((x) => x.id === preset) ?? PRESETS[0];
  const isRandom = preset === 'random';
  const n = isRandom ? Math.min(count, all.length) : (p.to ?? 0) - (p.from ?? 1) + 1;
  const seen = all.filter((q) => statusOf(attempts, q.id) !== 'new').length;
  const history = useMemo(
    () =>
      sessions
        .filter((s) => s.source === FINAL_SOURCE)
        .slice(0, 5)
        .map((s) => {
          const rows = buildRows(s);
          return { s, n: rows.length, score: rows.length ? rows.reduce((a, r) => a + r.score, 0) / rows.length : 0 };
        }),
    [sessions],
  );

  if (!test) return null;

  const choose = (x: Preset) => {
    setPreset(x.id);
    setMinutes(x.min);
    if (x.n) setCount(x.n);
  };

  const start = () => {
    const qs: Question[] = isRandom ? freshFirst(all, { attempts, seen: shown }).slice(0, n) : all.slice((p.from ?? 1) - 1, p.to);
    const title = isRandom ? `${test.title} · Random ${n}` : preset === 'full' ? test.title : `${test.title} · Q${p.from}–${p.to}`;
    startSession(createSession(qs, { mode: 'exam', title, timeLimitSec: timed ? minutes * 60 : null, askConfidence, source: FINAL_SOURCE }));
    navigate('/session');
  };

  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Course practice test</span>
        <h1>{test.title}</h1>
        <p>
          The {all.length} questions from your course's final practice test, word for word, with the answer key and rationales from the test.
          Multiple choice and select all that apply, with emphasis on fluids and electrolytes, perfusion, oxygenation and mobility. Each
          question links to the lesson that teaches it, so your report shows what to study next.
        </p>
      </header>

      <div className="builder">
        <div className="stack">
          <section className="card">
            <h3>Format</h3>
            <div className="preset-grid">
              {PRESETS.map((x) => (
                <motion.button key={x.id} type="button" className="mode" aria-pressed={preset === x.id} onClick={() => choose(x)} whileTap={{ scale: 0.97 }}>
                  <Icon name={x.icon} />
                  <b>{x.title}</b>
                  <span>{x.sub}</span>
                </motion.button>
              ))}
            </div>
          </section>

          <section className="card">
            <h3>Options</h3>
            <ExamOptions
              n={n}
              available={all.length}
              maxCount={all.length}
              onCount={isRandom ? setCount : undefined}
              timed={timed}
              onTimed={setTimed}
              minutes={minutes}
              onMinutes={setMinutes}
              maxMinutes={Math.max(360, paceMinutes(all.length))}
              askConfidence={askConfidence}
              onAskConfidence={setAskConfidence}
            />
          </section>

          {history.length > 0 && (
            <section className="card">
              <h3>Your attempts</h3>
              <div className="stack">
                {history.map(({ s, n: hn, score }) => (
                  <Link key={s.id} to={`/results/${s.id}`} className="review-item">
                    <Ring value={score} size={44} stroke={9} color={score >= 0.8 ? 'var(--good)' : score >= 0.6 ? 'var(--brand)' : 'var(--accent)'}>
                      <span style={{ fontSize: '.7rem' }}>{Math.round(score * 100)}</span>
                    </Ring>
                    <div style={{ flex: 1 }}>
                      <b>{s.title.replace(test.title, '').replace(/^ · /, '') || 'Full test'}</b>
                      <div className="faint small">
                        {new Date(s.finishedAt ?? s.created).toLocaleString()} · {hn} questions
                      </div>
                    </div>
                    <Icon name="chevronRight" width={18} />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="builder-summary card">
          <span className="eyebrow">Exam mode</span>
          <div className="summary-count">
            <span className="big-num">{n}</span>
            <span className="muted">questions{timed ? ` · ${fmtMinutes(minutes)}` : ' · untimed'}</span>
          </div>
          <ul className="perks">
            <li>
              <Icon name="list" /> {isRandom ? 'Shuffled, new questions first' : 'Same order and wording as the test'}
            </li>
            <li>
              <Icon name="flag" /> Flag &amp; revisit any question
            </li>
            <li>
              <Icon name={live.answers ? 'check' : 'x'} /> {live.answers ? 'Answers & rationales as you go' : 'No rationales until you submit'}
            </li>
            <li>
              <Icon name="chart" /> Report with topics to study
            </li>
          </ul>
          <motion.button className="btn btn-primary btn-lg btn-block" onClick={start} disabled={!n} whileTap={{ scale: 0.97 }}>
            <Icon name="play" /> Begin test
          </motion.button>
          <p className="faint small" style={{ marginTop: 10 }}>
            {seen}/{all.length} of these questions attempted so far.
          </p>
        </aside>
      </div>
    </div>
  );
}
