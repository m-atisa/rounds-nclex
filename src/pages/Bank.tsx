import { AnimatePresence, motion } from 'motion/react';
import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MODULES, MODULE_BY_ID, QUESTIONS, QUESTION_BY_ID, topicTitle, isNewModule, modTag } from '../data';
import type { Question } from '../data/types';
import { CJMM_STEPS, FOCUS_AREAS, FORMATS, FORMAT_LABEL, FORMAT_SHORT, formatOf } from '../data/types';
import { Icon } from '../components/Icon';
import { SingleQuestion } from '../components/question/SingleQuestion';
import { Modal } from '../components/ui';
import { statusOf, type QStatus } from '../lib/analytics';
import { cx } from '../lib/util';
import { useGuidePanel } from '../lib/guide';
import { useProgress } from '../store/progress';
import { stripTags } from './Results';

const STATUS_LABEL: Record<QStatus, string> = {
  new: 'Not attempted',
  mastered: 'Mastered',
  fragile: 'Right but shaky',
  missed: 'Missed',
  skipped: 'Missed',
};

export function Bank() {
  const attempts = useProgress((s) => s.attempts);
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [mod, setMod] = useState(() => params.get('module') ?? '');
  const [type, setType] = useState('');
  const [skill, setSkill] = useState('');
  const [status, setStatus] = useState('');
  const [limit, setLimit] = useState(40);
  const [open, setOpenState] = useState<Question | null>(() => QUESTION_BY_ID[params.get('open') ?? ''] ?? null);
  const setOpen = (q: Question | null) => {
    setOpenState(q);
    useGuidePanel.getState().close();
    const p = new URLSearchParams(params);
    if (q) p.set('open', q.id);
    else p.delete('open');
    setParams(p, { replace: true });
  };
  useEffect(() => {
    const id = params.get('open');
    if (id && QUESTION_BY_ID[id] && open?.id !== id) setOpenState(QUESTION_BY_ID[id]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);
  const q = useDeferredValue(query.trim().toLowerCase());

  const list = useMemo(
    () =>
      QUESTIONS.filter((x) => {
        if (mod && x.moduleId !== mod) return false;
        if (type && formatOf(x) !== type) return false;
        if (skill && x.focus !== skill && x.cjmm !== skill) return false;
        if (status) {
          const st = statusOf(attempts, x.id);
          if (status === 'missed' ? st !== 'missed' && st !== 'skipped' : st !== status) return false;
        }
        if (q && !`${x.stem} ${x.ref} ${x.id} ${topicTitle(x)}`.toLowerCase().includes(q)) return false;
        return true;
      }),
    [q, mod, type, skill, status, attempts],
  );

  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Question bank</span>
        <h1>All {QUESTIONS.length} questions</h1>
        <p>Every item is tagged with its module, topic and the clinical-judgment skill it tests. Open any question to try it with hints.</p>
      </header>

      <div className="bank-tools">
        <label className="search">
          <Icon name="search" />
          <input className="input" placeholder="Search stems, topics, references…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <select className="select" value={mod} onChange={(e) => setMod(e.target.value)} aria-label="Module">
          <option value="">All modules</option>
          {MODULES.map((m) => (
            <option key={m.id} value={m.id}>
              {modTag(m)} · {m.title}{isNewModule(m.id) ? ' (new)' : ''}
            </option>
          ))}
        </select>
        <select className="select" value={type} onChange={(e) => setType(e.target.value)} aria-label="Question type">
          <option value="">All formats</option>
          {FORMATS.map((t) => (
            <option key={t} value={t}>
              {FORMAT_LABEL[t]}
            </option>
          ))}
        </select>
        <select className="select" value={skill} onChange={(e) => setSkill(e.target.value)} aria-label="Skill">
          <option value="">All skills</option>
          <optgroup label="Nursing skill">
            {FOCUS_AREAS.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </optgroup>
          <optgroup label="Clinical judgment">
            {CJMM_STEPS.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </optgroup>
        </select>
        <select className="select" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
          <option value="">Any status</option>
          <option value="new">Not attempted</option>
          <option value="mastered">Mastered</option>
          <option value="fragile">Right but shaky</option>
          <option value="missed">Missed</option>
        </select>
      </div>

      <p className="faint small" style={{ margin: '0 0 12px' }}>
        {list.length} question{list.length === 1 ? '' : 's'}
      </p>

      <div className="bank-list">
        <AnimatePresence initial={false}>
          {list.slice(0, limit).map((x, i) => {
            const st = statusOf(attempts, x.id);
            return (
              <motion.button
                layout="position"
                key={x.id}
                className="bank-item"
                onClick={() => setOpen(x)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0, transition: { delay: Math.min(i, 12) * 0.025 } }}
                exit={{ opacity: 0 }}
                style={{ ['--mc' as string]: MODULE_BY_ID[x.moduleId]?.color }}
              >
                <p className="stem">{stripTags(x.stem)}</p>
                <p className="bank-meta">
                  <span className={cx('status-dot', st)} title={STATUS_LABEL[st]} /> {MODULE_BY_ID[x.moduleId] ? `${modTag(MODULE_BY_ID[x.moduleId])} · ${MODULE_BY_ID[x.moduleId].title}` : ''} · {topicTitle(x)} · {FORMAT_SHORT[formatOf(x)]}
                </p>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
      {list.length > limit && (
        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <button className="btn" onClick={() => setLimit((l) => l + 40)}>
            Show more ({list.length - limit} left)
          </button>
        </div>
      )}
      {!list.length && (
        <div className="empty">
          <Icon name="search" />
          <p>No questions match those filters.</p>
        </div>
      )}

      <Modal open={!!open} onClose={() => setOpen(null)} wide title={open && <span className="eyebrow">{open.id}</span>}>
        {open && <SingleQuestion key={open.id} q={open} />}
      </Modal>
    </div>
  );
}
