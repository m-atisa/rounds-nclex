import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MODULE_BY_ID, UNITS, unitModules } from '../data';
import { VOCAB, vocabFor, vocabStatus, type VocabTerm } from '../data/vocab';
import { Icon } from '../components/Icon';
import { Bar, Html, celebrate } from '../components/ui';
import { cx, shuffle } from '../lib/util';
import { useProgress } from '../store/progress';

type Mode = 'quiz' | 'cards' | 'list';
type Dir = 'def' | 'term';
const MODES: { id: Mode; label: string }[] = [
  { id: 'quiz', label: 'Quiz' },
  { id: 'cards', label: 'Flip cards' },
  { id: 'list', label: 'Word list' },
];
const SIZES = [10, 20, 40, 0];
const strip = (s: string) => s.replace(/<[^>]+>/g, '');

export function Vocab() {
  const [params, setParams] = useSearchParams();
  const moduleId = params.get('module') ?? '';
  const topicId = params.get('topic') ?? '';
  const mode = (params.get('mode') as Mode) || 'quiz';
  const { vocab } = useProgress();

  const terms = useMemo(() => vocabFor(moduleId || undefined, topicId || undefined), [moduleId, topicId]);
  const mastered = terms.filter((t) => vocabStatus(vocab[t.key]) === 'mastered').length;
  const m = moduleId ? MODULE_BY_ID[moduleId] : undefined;
  const topicTitle = topicId ? terms[0]?.topicTitle : undefined;

  const set = (patch: Record<string, string>) => {
    const p = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    setParams(p, { replace: true });
  };

  return (
    <div className="container vocab-page">
      <header className="page-head">
        <span className="eyebrow">Vocab</span>
        <h1>Know the words, read the question</h1>
        <p>Practice the key terms from every lesson. A term counts as mastered after you get it right twice in a row.</p>
      </header>

      <div className="vocab-controls card">
        <label className="vocab-field">
          <span className="eyebrow">Terms from</span>
          <select className="select" value={moduleId} onChange={(e) => set({ module: e.target.value, topic: '' })}>
            <option value="">All modules ({VOCAB.length} terms)</option>
            {UNITS.map((u) => (
              <optgroup key={u.slug} label={u.title}>
                {unitModules(u).map((mm) => (
                  <option key={mm.id} value={mm.id}>
                    Module {mm.number} · {mm.title} ({vocabFor(mm.id).length})
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        {m && (
          <label className="vocab-field">
            <span className="eyebrow">Lesson</span>
            <select className="select" value={topicId} onChange={(e) => set({ topic: e.target.value })}>
              <option value="">All lessons in Module {m.number}</option>
              {m.topics
                .filter((t) => vocabFor(m.id, t.id).length)
                .map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title} ({vocabFor(m.id, t.id).length})
                  </option>
                ))}
            </select>
          </label>
        )}
        <div className="vocab-field">
          <span className="eyebrow">Mode</span>
          <div className="seg" role="tablist">
            {MODES.map((x) => (
              <button key={x.id} role="tab" aria-pressed={mode === x.id} onClick={() => set({ mode: x.id === 'quiz' ? '' : x.id })}>
                {mode === x.id && <span className="seg-pill" />}
                <span>{x.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="vocab-mastery">
          <div className="row" style={{ justifyContent: 'space-between', fontSize: '.86rem', marginBottom: 6 }}>
            <span className="muted">
              {m ? `Module ${m.number}${topicTitle ? ` · ${topicTitle}` : ''}` : 'All modules'}
            </span>
            <span>
              <b>{mastered}</b> <span className="muted">of {terms.length} mastered</span>
            </span>
          </div>
          <Bar value={terms.length ? mastered / terms.length : 0} />
        </div>
      </div>

      {!terms.length ? (
        <div className="card empty">
          <Icon name="book" />
          <p>No key terms here yet.</p>
        </div>
      ) : mode === 'list' ? (
        <WordList terms={terms} />
      ) : mode === 'cards' ? (
        <FlipCards key={moduleId + topicId} terms={terms} />
      ) : (
        <Quiz key={moduleId + topicId} terms={terms} />
      )}
    </div>
  );
}

/** Weakest first: new and missed terms, then learning, then mastered (least recently seen first). */
function order(terms: VocabTerm[], vocab: ReturnType<typeof useProgress.getState>['vocab']) {
  const rank = (t: VocabTerm) => {
    const s = vocab[t.key];
    if (!s) return 1;
    if (s.streak === 0) return 0;
    return s.streak >= 2 ? 3 : 2;
  };
  return shuffle(terms).sort((a, b) => rank(a) - rank(b) || (vocab[a.key]?.last ?? 0) - (vocab[b.key]?.last ?? 0));
}

function pickChoices(t: VocabTerm, pool: VocabTerm[]) {
  // Distractors from the same lesson first, then the same module, then anywhere.
  const tiers = [
    pool.filter((x) => x.topicId === t.topicId && x.moduleId === t.moduleId),
    pool.filter((x) => x.moduleId === t.moduleId),
    VOCAB.filter((x) => x.moduleId === t.moduleId),
    VOCAB,
  ];
  const out: VocabTerm[] = [];
  const used = new Set([strip(t.term).toLowerCase()]);
  for (const tier of tiers) {
    for (const x of shuffle(tier)) {
      const k = strip(x.term).toLowerCase();
      if (out.length >= 3) break;
      if (!used.has(k)) {
        used.add(k);
        out.push(x);
      }
    }
    if (out.length >= 3) break;
  }
  return shuffle([t, ...out]);
}

function Quiz({ terms }: { terms: VocabTerm[] }) {
  const { vocab, rateVocab } = useProgress();
  const [size, setSize] = useState(10);
  const [dir, setDir] = useState<Dir>('def');
  const build = useCallback(
    (from: VocabTerm[] = terms) => {
      const list = order(from, useProgress.getState().vocab);
      return size ? list.slice(0, size) : list;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [terms, size],
  );
  const [round, setRound] = useState<VocabTerm[]>(() => build());
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [missed, setMissed] = useState<VocabTerm[]>([]);
  const [right, setRight] = useState(0);

  const restart = useCallback(
    (from?: VocabTerm[]) => {
      setRound(from ? shuffle(from) : build());
      setI(0);
      setPicked(null);
      setMissed([]);
      setRight(0);
    },
    [build],
  );
  useEffect(() => restart(), [restart]);

  const cur = round[i];
  const choices = useMemo(() => (cur ? pickChoices(cur, terms) : []), [cur, terms]);
  const done = i >= round.length;

  const choose = (key: string) => {
    if (picked || !cur) return;
    setPicked(key);
    const ok = key === cur.key;
    rateVocab(cur.key, ok);
    if (ok) setRight((r) => r + 1);
    else setMissed((m) => [...m, cur]);
  };
  const next = useCallback(() => {
    setPicked(null);
    setI((x) => x + 1);
  }, []);

  useEffect(() => {
    if (done && round.length && right === round.length) celebrate(0.8);
  }, [done, right, round.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, select, textarea')) return;
      if (picked && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight')) {
        e.preventDefault();
        next();
      } else if (!picked && /^[1-4]$/.test(e.key) && choices[Number(e.key) - 1]) choose(choices[Number(e.key) - 1].key);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (done)
    return (
      <div className="card fc-done vocab-done">
        <div className="fc-done-icon">
          <Icon name="check" />
        </div>
        <h2>
          {right} of {round.length} correct
        </h2>
        {missed.length > 0 && (
          <div className="vocab-missed">
            <span className="eyebrow">Review these</span>
            <ul>
              {missed.map((t) => (
                <li key={t.key}>
                  <b>{t.term}</b>: <Html html={t.def} />
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="row" style={{ justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
          {missed.length > 0 && (
            <button className="btn btn-primary" onClick={() => restart(missed)}>
              <Icon name="refresh" /> Practice the {missed.length} missed
            </button>
          )}
          <button className={cx('btn', !missed.length && 'btn-primary')} onClick={() => restart()}>
            New round
          </button>
        </div>
      </div>
    );

  const mod = MODULE_BY_ID[cur.moduleId];
  return (
    <>
      <div className="vocab-options row">
        <div className="seg" aria-label="Round size">
          {SIZES.map((n) => (
            <button key={n} aria-pressed={size === n} onClick={() => setSize(n)}>
              {size === n && <span className="seg-pill" />}
              <span>{n ? `${n} terms` : 'All'}</span>
            </button>
          ))}
        </div>
        <div className="seg" aria-label="Question direction">
          {(['def', 'term'] as Dir[]).map((d) => (
            <button key={d} aria-pressed={dir === d} onClick={() => setDir(d)}>
              {dir === d && <span className="seg-pill" />}
              <span>{d === 'def' ? 'Meaning → term' : 'Term → meaning'}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="fc-progress">
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8, fontSize: '.86rem' }}>
          <span className="muted">
            Term <b style={{ color: 'var(--ink)' }}>{i + 1}</b> of {round.length}
          </span>
          <span className="faint">{right} correct</span>
        </div>
        <Bar value={i / round.length} />
      </div>

      <div className="card vocab-q">
        <span className="eyebrow">
          Module {mod?.number} · {cur.topicTitle}
        </span>
        <p className="vocab-prompt">
          {dir === 'def' ? <Html html={cur.def} /> : <b>{cur.term}</b>}
        </p>
        <span className="faint small">{dir === 'def' ? 'Which term matches this meaning?' : 'Which meaning matches this term?'}</span>
        <div className="vocab-choices">
          {choices.map((c, n) => {
            const state = !picked ? '' : c.key === cur.key ? 'right' : c.key === picked ? 'wrong' : 'dim';
            return (
              <button key={c.key} className={cx('vocab-choice', state)} onClick={() => choose(c.key)} disabled={!!picked}>
                <span className="vocab-choice-n">{n + 1}</span>
                {dir === 'def' ? <b>{c.term}</b> : <Html html={c.def} />}
              </button>
            );
          })}
        </div>
        {picked && (
          <div className={cx('vocab-feedback', picked === cur.key ? 'right' : 'wrong')}>
            <p>
              <b>{picked === cur.key ? 'Correct.' : 'Not quite.'}</b> <b>{cur.term}</b>: <Html html={cur.def} />
            </p>
            {picked !== cur.key && (
              <p className="muted small">
                You chose <b>{VOCAB.find((v) => v.key === picked)?.term}</b>: <Html html={VOCAB.find((v) => v.key === picked)?.def ?? ''} />
              </p>
            )}
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <Link className="link-btn small" to={`/learn/${cur.moduleId}/${cur.topicId}`}>
                Open the lesson
              </Link>
              <button className="btn btn-primary" onClick={next} autoFocus>
                Next <Icon name="chevronRight" width={16} />
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="kbd-hints">
        <span>
          <span className="kbd">1</span>–<span className="kbd">4</span> choose
        </span>
        <span>
          <span className="kbd">Enter</span> next
        </span>
      </div>
      <p className="faint small" style={{ textAlign: 'center' }}>
        {Object.keys(vocab).length ? '' : 'Your results are saved in this browser.'}
      </p>
    </>
  );
}

function FlipCards({ terms }: { terms: VocabTerm[] }) {
  const { rateVocab } = useProgress();
  const [queue, setQueue] = useState<VocabTerm[]>(() => order(terms, useProgress.getState().vocab));
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const cur = queue[0];

  const rate = useCallback(
    (ok: boolean) => {
      if (!cur) return;
      rateVocab(cur.key, ok);
      setFlipped(false);
      setQueue(([head, ...rest]) => {
        if (ok) {
          if (!rest.length) setTimeout(() => celebrate(0.8), 300);
          return rest;
        }
        const at = Math.min(rest.length, 3);
        return [...rest.slice(0, at), head, ...rest.slice(at)];
      });
      if (ok) setKnown((k) => k + 1);
    },
    [cur, rateVocab],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, select, textarea')) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') rate(true);
      else if (e.key === 'ArrowLeft') rate(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [rate]);

  return (
    <>
      <div className="fc-progress">
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8, fontSize: '.86rem' }}>
          <span className="muted">
            <b style={{ color: 'var(--ink)' }}>{known}</b> of {terms.length} known
          </span>
        </div>
        <Bar value={known / terms.length} />
      </div>
      {cur ? (
        <>
          <button type="button" className={cx('card vocab-flip', flipped && 'flipped')} onClick={() => setFlipped((f) => !f)} aria-label={flipped ? 'Show term' : 'Show meaning'}>
            <span className="eyebrow">
              Module {MODULE_BY_ID[cur.moduleId]?.number} · {cur.topicTitle}
            </span>
            <span className="vocab-flip-term">{cur.term}</span>
            {flipped ? <Html as="p" className="vocab-flip-def" html={cur.def} /> : <span className="faint small">Say the meaning, then tap to check</span>}
          </button>
          <div className="fc-controls">
            <button className="btn btn-again" onClick={() => rate(false)}>
              <Icon name="refresh" /> Again
            </button>
            <button className="btn btn-got" onClick={() => rate(true)}>
              <Icon name="check" /> Got it
            </button>
          </div>
          <div className="kbd-hints">
            <span>
              <span className="kbd">Space</span> flip
            </span>
            <span>
              <span className="kbd">←</span> again
            </span>
            <span>
              <span className="kbd">→</span> got it
            </span>
          </div>
        </>
      ) : (
        <div className="card fc-done">
          <div className="fc-done-icon">
            <Icon name="check" />
          </div>
          <h2>All {terms.length} terms done</h2>
          <button
            className="btn btn-primary"
            onClick={() => {
              setQueue(order(terms, useProgress.getState().vocab));
              setKnown(0);
            }}
          >
            <Icon name="refresh" /> Go again
          </button>
        </div>
      )}
    </>
  );
}

function WordList({ terms }: { terms: VocabTerm[] }) {
  const { vocab } = useProgress();
  const [q, setQ] = useState('');
  const [only, setOnly] = useState<'all' | 'todo'>('all');
  const shown = terms.filter(
    (t) =>
      (!q || (t.term + ' ' + strip(t.def)).toLowerCase().includes(q.toLowerCase())) &&
      (only === 'all' || vocabStatus(vocab[t.key]) !== 'mastered'),
  );
  const groups = new Map<string, VocabTerm[]>();
  shown.forEach((t) => {
    const k = `${t.moduleId}:${t.topicId}`;
    groups.set(k, [...(groups.get(k) ?? []), t]);
  });
  return (
    <>
      <div className="vocab-options row">
        <input className="input" placeholder="Search terms" value={q} onChange={(e) => setQ(e.target.value)} style={{ maxWidth: 320 }} />
        <div className="seg">
          {(['all', 'todo'] as const).map((o) => (
            <button key={o} aria-pressed={only === o} onClick={() => setOnly(o)}>
              {only === o && <span className="seg-pill" />}
              <span>{o === 'all' ? 'All terms' : 'Not mastered yet'}</span>
            </button>
          ))}
        </div>
      </div>
      {[...groups.entries()].map(([k, list]) => {
        const mod = MODULE_BY_ID[list[0].moduleId];
        return (
          <section key={k} className="vocab-group">
            <h3>
              <Link to={`/learn/${list[0].moduleId}/${list[0].topicId}`}>
                Module {mod?.number} · {list[0].topicTitle}
              </Link>
            </h3>
            <div className="vocab-grid">
              {list.map((t) => {
                const st = vocabStatus(vocab[t.key]);
                return (
                  <div className={cx('vocab-card', `st-${st}`)} key={t.key}>
                    <span className="vocab-term">
                      {t.term}
                      {st !== 'new' && <span className={cx('vocab-badge', st)}>{st === 'mastered' ? 'Mastered' : 'Learning'}</span>}
                    </span>
                    <Html as="span" className="vocab-def" html={t.def} />
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
      {!shown.length && <p className="muted">No terms match.</p>}
    </>
  );
}
