import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { FINAL_TEST, MODULE_BY_ID, QUESTIONS, modTag } from '../data';
import { Icon, type IconName } from '../components/Icon';
import { ModuleChips } from '../components/ModuleChips';
import { pickEvenly } from '../lib/fresh';
import { createSession } from '../lib/session';
import { useProgress } from '../store/progress';
import { useLive } from '../store/prefs';
import { ExamOptions } from '../components/ExamOptions';

const PRESETS: { id: string; icon: IconName; title: string; sub: string; n: number; min: number }[] = [
  { id: 'quick', icon: 'bolt', title: 'Quick check', sub: '10 questions · 15 min', n: 10, min: 15 },
  { id: 'module', icon: 'target', title: 'Module exam', sub: '25 questions · 40 min', n: 25, min: 40 },
  { id: 'comp', icon: 'trophy', title: 'Comprehensive', sub: '60 questions · 90 min', n: 60, min: 90 },
];

export function ExamBuilder() {
  const [params] = useSearchParams();
  const [modules, setModules] = useState<string[]>(() => params.get('modules')?.split(',').filter(Boolean) ?? []);
  const [preset, setPreset] = useState(modules.length === 1 ? 'module' : 'quick');
  const [count, setCount] = useState(modules.length === 1 ? 25 : 10);
  const [minutes, setMinutes] = useState(modules.length === 1 ? 40 : 15);
  const [timed, setTimed] = useState(true);
  const [askConfidence, setAskConfidence] = useState(true);
  const { attempts, seen, startSession } = useProgress();
  const live = useLive('exam');
  const navigate = useNavigate();

  const pool = useMemo(() => QUESTIONS.filter((q) => !modules.length || modules.includes(q.moduleId)), [modules]);
  const n = Math.min(count, pool.length);

  const choose = (p: (typeof PRESETS)[number]) => {
    setPreset(p.id);
    setCount(p.n);
    setMinutes(p.min);
    if (p.id === 'comp') setModules([]);
  };

  const start = () => {
    const qs = pickEvenly(pool, (q) => q.moduleId, n, { attempts, seen });
    const title =
      modules.length === 1 ? `${modTag(MODULE_BY_ID[modules[0]])} exam · ${MODULE_BY_ID[modules[0]].title}` : modules.length ? 'Multi-module exam' : 'Comprehensive exam';
    startSession(createSession(qs, { mode: 'exam', title, timeLimitSec: timed ? minutes * 60 : null, askConfidence }));
    navigate('/session');
  };

  return (
    <div className="container">
      <header className="page-head">
        <div className="mode-switch">
          <Link to={`/practice${modules.length ? `?modules=${modules.join(',')}` : ''}`}>
            <Icon name="pulse" /> Practice
          </Link>
          <Link to="/exam" className="on">
            <Icon name="exam" /> Exam
          </Link>
        </div>
        <h1>Test conditions</h1>
        <p>
          No hints and no rationales until the end (unless you switch them on). Just you and the clock, like the real NCLEX. Afterward you’ll see exactly which question
          types, skills and topics are solid, which are shaky, and where your time went.
        </p>
      </header>

      <Link to="/dosage?mode=exam" className="card dose-banner">
        <Icon name="beaker" />
        <span>
          <b>Dosage calculation exam</b>: a timed set of fill-in math problems from the skill sets you choose.
        </span>
        <Icon name="chevronRight" />
      </Link>

      {FINAL_TEST && (
        <Link to="/final-test" className="card dose-banner">
          <Icon name="trophy" />
          <span>
            <b>NUR 111 Final Practice Test</b>: all {FINAL_TEST.questions.length} questions from your course's practice test, exactly as written.
          </span>
          <Icon name="chevronRight" />
        </Link>
      )}

      <div className="builder">
        <div className="stack">
          <section className="card">
            <h3>Format</h3>
            <div className="preset-grid">
              {PRESETS.map((p) => (
                <motion.button key={p.id} type="button" className="mode" aria-pressed={preset === p.id} onClick={() => choose(p)} whileTap={{ scale: 0.97 }}>
                  <Icon name={p.icon} />
                  <b>{p.title}</b>
                  <span>{p.sub}</span>
                </motion.button>
              ))}
            </div>
          </section>

          <section className="card">
            <h3>Modules covered</h3>
            <ModuleChips selected={modules} onChange={setModules} count={(m) => m.questions.length} />
          </section>

          <section className="card">
            <h3>Options</h3>
            <ExamOptions
              n={n}
              available={pool.length}
              onCount={(v) => {
                setCount(v);
                setPreset('custom');
              }}
              timed={timed}
              onTimed={setTimed}
              minutes={minutes}
              onMinutes={(v) => {
                setMinutes(v);
                setPreset('custom');
              }}
              askConfidence={askConfidence}
              onAskConfidence={setAskConfidence}
            />
          </section>
        </div>

        <aside className="builder-summary card">
          <span className="eyebrow">Exam mode</span>
          <div className="summary-count">
            <span className="big-num">{n}</span>
            <span className="muted">questions{timed ? ` · ${minutes} min` : ' · untimed'}</span>
          </div>
          <ul className="perks">
            <li>
              <Icon name="flag" /> Flag &amp; revisit any question
            </li>
            <li>
              <Icon name={live.answers ? 'check' : 'x'} /> {live.answers ? 'Answers & rationales as you go' : 'No rationales until you submit'}
            </li>
            <li>
              <Icon name="chart" /> Report by type, skill, topic &amp; pace
            </li>
          </ul>
          <motion.button className="btn btn-primary btn-lg btn-block" onClick={start} disabled={!n} whileTap={{ scale: 0.97 }}>
            <Icon name="play" /> Begin exam
          </motion.button>
          <p className="faint small" style={{ marginTop: 10 }}>
            Tip: NCLEX gives you about 1–1.5 minutes per question. Practice at that pace.
          </p>
        </aside>
      </div>
    </div>
  );
}
