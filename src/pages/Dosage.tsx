import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { DOSAGE_MODULE_ID, MODULE_BY_ID } from '../data';
import type { Question } from '../data/types';
import { Icon } from '../components/Icon';
import { statusOf, type QStatus } from '../lib/analytics';
import { createSession } from '../lib/session';
import { shuffle } from '../lib/util';
import { useProgress } from '../store/progress';

const NON_IV = ['dc-basics', 'dc-oral', 'dc-injectable', 'dc-weight'];
const IV = ['dc-iv-pump', 'dc-iv-gravity', 'dc-iv-time', 'dc-iv-dose', 'dc-iv-weight'];
const ALL = [...NON_IV, ...IV];

const GROUPS = [
  { title: 'Doses without an IV', ids: NON_IV },
  { title: 'IV therapy', ids: IV },
];

export const DOSE_LABEL: Record<string, { label: string; sub: string }> = {
  'dc-basics': { label: 'Conversions & notation', sub: 'g/mg/mcg, lb → kg, household, 24-hour time' },
  'dc-oral': { label: 'Oral doses', sub: 'Tablets, capsules, and liquids' },
  'dc-injectable': { label: 'Injections & insulin', sub: 'Vials, syringes, reconstitution, insulin' },
  'dc-weight': { label: 'Weight-based doses', sub: 'mg/kg, pediatric, safe dose range, BSA' },
  'dc-iv-pump': { label: 'IV pump rates', sub: 'mL/hr, piggybacks, IVs behind schedule' },
  'dc-iv-gravity': { label: 'IV drip rates', sub: 'gtt/min and drop factors' },
  'dc-iv-time': { label: 'Infusion time & volume', sub: 'How long, when it ends, how much' },
  'dc-iv-dose': { label: 'Dose-based IV drips', sub: 'units/hr, mg/hr, mcg/min' },
  'dc-iv-weight': { label: 'Weight-based IV drips', sub: 'mcg/kg/min, heparin protocol, peds fluids' },
};

const PRESETS: { label: string; ids: string[] }[] = [
  { label: 'Everything', ids: ALL },
  { label: 'Weight-based only', ids: ['dc-weight', 'dc-iv-weight'] },
  { label: 'IV only', ids: IV },
  { label: 'Weight-based + IV', ids: ['dc-weight', ...IV] },
  { label: 'No IV', ids: NON_IV },
];

const same = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));
const TIER: Record<QStatus, number> = { missed: 0, skipped: 0, fragile: 1, new: 2, mastered: 3 };

// Takes questions evenly from each chosen skill set. Practice puts missed and unseen items first.
function spread(pool: Question[], ids: string[], n: number, rank?: (q: Question) => number) {
  const lists = shuffle(ids)
    .map((id) => {
      const l = shuffle(pool.filter((q) => q.topic === id));
      return rank ? l.sort((a, b) => rank(a) - rank(b)) : l;
    })
    .filter((l) => l.length);
  const out: Question[] = [];
  while (out.length < n && lists.some((l) => l.length)) for (const l of lists) if (l.length && out.length < n) out.push(l.shift()!);
  return shuffle(out);
}

export function DosagePage() {
  const [params, setParams] = useSearchParams();
  const [ids, setIds] = useState<string[]>(() => {
    const c = params.get('c')?.split(',').filter((x) => ALL.includes(x));
    return c?.length ? c : ALL;
  });
  const [mode, setMode] = useState<'practice' | 'exam'>(params.get('mode') === 'exam' ? 'exam' : 'practice');
  const [calcOnly, setCalcOnly] = useState(params.get('calc') === '1');
  const [count, setCount] = useState(10);
  const [timed, setTimed] = useState(true);
  const [perQ, setPerQ] = useState(2);
  const { attempts, startSession } = useProgress();
  const navigate = useNavigate();
  const m = MODULE_BY_ID[DOSAGE_MODULE_ID];

  const sync = (next: { ids?: string[]; mode?: 'practice' | 'exam'; calcOnly?: boolean }) => {
    const i = next.ids ?? ids;
    const md = next.mode ?? mode;
    const co = next.calcOnly ?? calcOnly;
    const p = new URLSearchParams();
    if (!same(i, ALL)) p.set('c', i.join(','));
    if (md === 'exam') p.set('mode', 'exam');
    if (co) p.set('calc', '1');
    setParams(p, { replace: true });
  };
  const choose = (next: string[]) => {
    setIds(next);
    sync({ ids: next });
  };
  const toggle = (id: string) => choose(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);

  const bank = useMemo(() => (m?.questions ?? []).filter((q) => !calcOnly || q.type === 'calc'), [m, calcOnly]);
  const pool = useMemo(() => bank.filter((q) => ids.includes(q.topic)), [bank, ids]);
  const stats = (id: string) => {
    const qs = bank.filter((q) => q.topic === id);
    const st = qs.map((q) => statusOf(attempts, q.id));
    return { total: qs.length, mastered: st.filter((s) => s === 'mastered').length, seen: st.filter((s) => s !== 'new').length };
  };
  const n = Math.min(count, pool.length);
  const preset = PRESETS.find((p) => same(p.ids, ids));
  const label = preset ? preset.label : ids.length === 1 ? DOSE_LABEL[ids[0]].label : `${ids.length} skill sets`;

  const start = () => {
    if (!n) return;
    const qs = mode === 'practice' ? spread(pool, ids, n, (q) => TIER[statusOf(attempts, q.id)]) : spread(pool, ids, n);
    const title = `Dosage calc ${mode === 'exam' ? 'exam' : 'practice'} · ${label}`;
    startSession(createSession(qs, { mode, title, timeLimitSec: mode === 'exam' && timed ? n * perQ * 60 : null }));
    navigate('/session');
  };

  if (!m) return null;
  return (
    <div className="container dose-page">
      <header className="page-head">
        <span className="eyebrow">Clinical math</span>
        <h1>Dosage calculation</h1>
        <p>
          Pick the kinds of problems you want: weight-based only, IV only, weight-based plus IV, or any mix. You type the number, like on the NCLEX, and
          see a worked solution after each answer. <Link to="/learn/dosage">Review the lessons</Link>.
        </p>
      </header>

      <div className="builder">
        <div className="stack">
          <section className="card step-card">
            <h3>1. What do you want to practice?</h3>
            <div className="chips dose-presets" role="group" aria-label="Quick choices">
              {PRESETS.map((p) => (
                <button key={p.label} type="button" className="chip" aria-pressed={same(p.ids, ids)} onClick={() => choose(p.ids)}>
                  {p.label}
                </button>
              ))}
            </div>
            {GROUPS.map((g) => {
              const allOn = g.ids.every((id) => ids.includes(id));
              return (
                <div key={g.title} className="dose-group">
                  <div className="unit-chips-head">
                    <span className="eyebrow">{g.title}</span>
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => choose(allOn ? ids.filter((x) => !g.ids.includes(x)) : [...new Set([...ids, ...g.ids])])}
                    >
                      {allOn ? 'Clear' : 'Select all'}
                    </button>
                  </div>
                  <div className="dose-grid">
                    {g.ids.map((id) => {
                      const s = stats(id);
                      return (
                        <motion.button key={id} type="button" className="mode dose-opt" aria-pressed={ids.includes(id)} onClick={() => toggle(id)} whileTap={{ scale: 0.98 }}>
                          <b>{DOSE_LABEL[id].label}</b>
                          <span>{DOSE_LABEL[id].sub}</span>
                          <span className="dose-mastery">
                            {s.mastered}/{s.total} mastered
                          </span>
                          <span className="chip-count">{s.total}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>

          <section className="card step-card">
            <h3>2. Question types</h3>
            <div className="format-grid dose-types">
              <button type="button" className="mode" aria-pressed={!calcOnly} onClick={() => (setCalcOnly(false), sync({ calcOnly: false }))}>
                <b>Calculations + safety checks</b>
                <span>Fill-in math plus a few “what should the nurse do” items</span>
              </button>
              <button type="button" className="mode" aria-pressed={calcOnly} onClick={() => (setCalcOnly(true), sync({ calcOnly: true }))}>
                <b>Calculations only</b>
                <span>Every question is a number to type</span>
              </button>
            </div>
          </section>
        </div>

        <aside className="builder-summary card">
          <div className="seg dose-mode" role="group" aria-label="Mode">
            <button type="button" aria-pressed={mode === 'practice'} onClick={() => (setMode('practice'), sync({ mode: 'practice' }))}>
              <Icon name="pulse" /> Practice
            </button>
            <button type="button" aria-pressed={mode === 'exam'} onClick={() => (setMode('exam'), sync({ mode: 'exam' }))}>
              <Icon name="exam" /> Exam
            </button>
          </div>
          <h3>How many questions?</h3>
          <div className="count-seg" role="group" aria-label="Number of questions">
            {(mode === 'practice' ? [5, 10, 20, 40] : [10, 20, 30, 50]).map((k) => (
              <button key={k} type="button" aria-pressed={count === k} onClick={() => setCount(k)} disabled={!pool.length}>
                {k}
              </button>
            ))}
          </div>
          <p className="faint small">
            {pool.length} question{pool.length === 1 ? '' : 's'} in {label.toLowerCase() === 'everything' ? 'all skill sets' : label}
            {pool.length && pool.length < count ? `, so you’ll get all ${pool.length}` : ''}.
          </p>
          {mode === 'exam' && (
            <div className="stack dose-exam-opts">
              <label className="toggle">
                <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} />
                Timed
              </label>
              {timed && (
                <label className="slider-label">
                  <span>
                    <b>{perQ} min</b> per question <span className="faint">· {n * perQ} min total</span>
                  </span>
                  <input className="slider" type="range" min={1} max={4} step={0.5} value={perQ} onChange={(e) => setPerQ(Number(e.target.value))} />
                </label>
              )}
            </div>
          )}
          <p className="small muted summary-note">
            {mode === 'practice'
              ? 'Missed and unseen problems come first. Hints are available, and you see the worked solution after each answer.'
              : 'No hints or solutions until you submit. Your report shows which skill sets are solid and which need work.'}
          </p>
          <motion.button className="btn btn-primary btn-lg btn-block" onClick={start} disabled={!n} whileTap={{ scale: 0.97 }}>
            {mode === 'exam' ? <Icon name="play" /> : null} Start {n} question{n === 1 ? '' : 's'}
          </motion.button>
          {!ids.length && <p className="faint small">Choose at least one skill set.</p>}
          <p className="small summary-bank">
            <Link to={`/questions?module=${DOSAGE_MODULE_ID}`}>Browse all dosage questions</Link>
          </p>
        </aside>
      </div>
    </div>
  );
}
