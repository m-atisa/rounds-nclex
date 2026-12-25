import { motion, useScroll, useSpring } from 'motion/react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { CONCEPT_MAPS, MODULE_BY_ID, UNGROUPED_MODULES, UNITS, UNIT_ALIASES, UNIT_BY_SLUG, isNewModule, readingMinutes, topicKey, unitModules, unitOf, modTag } from '../data';
import type { Module, Topic } from '../data/types';
import { Icon } from '../components/Icon';
import { TopicArticle, sectionId } from '../components/TopicArticle';
import { useEffect, useRef, useState } from 'react';
import { statusOf } from '../lib/analytics';
import { cx } from '../lib/util';
import { useProgress } from '../store/progress';
import { Footer } from './Home';
import { NotFound } from './NotFound';
import { useEpisodeInfo } from '../components/Player';
import { NewBadge } from '../components/UnitOverview';

export function ModuleCard({ m }: { m: Module; label?: string }) {
  const read = useProgress((s) => s.read);
  const done = m.topics.filter((t) => read[topicKey(m.id, t.id)]).length;
  return (
    <Link to={`/learn/${m.id}`} className={cx('mod-card', isNewModule(m.id) && 'is-new')}>
      <span className="uc-top">
        <span className="uc-eyebrow">{modTag(m)}</span>
        {isNewModule(m.id) && <span className="uc-new">New</span>}
      </span>
      <h3>{m.title}</h3>
      {m.tagline && <p className="uc-desc">{m.tagline}</p>}
      <span className="uc-foot">
        <span className="uc-bar" aria-hidden="true">
          <i style={{ width: `${(done / Math.max(1, m.topics.length)) * 100}%` }} />
        </span>
        <span>
          {m.topics.length} lesson{m.topics.length === 1 ? '' : 's'} · {m.questions.length} questions · {done} read
        </span>
      </span>
    </Link>
  );
}

export function Learn() {
  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Learn</span>
        <h1>Lessons</h1>
        <p>Plain-language lessons built from your course slides and study guides. Each one ends with questions you can practice.</p>
        <div className="head-links">
          <Link className="text-link" to="/listen">
            Listen to lessons as podcasts
          </Link>
          <Link className="text-link" to="/files">
            Browse the original course files
          </Link>
        </div>
      </header>
      {UNITS.map((u) => (
        <section className={cx('section unit-section', u.isNew && 'is-new-section')} key={u.slug} aria-label={u.title}>
          <div className="section-head">
            <div>
              <span className="eyebrow">{u.eyebrow}</span>
              <h2>{u.title}</h2>
            </div>
            <Link to={`/learn/${u.slug}`} className="btn btn-ghost btn-sm">
              Unit overview <Icon name="arrowRight" />
            </Link>
          </div>
          <div className="card-grid">
            {unitModules(u).map((m) => (
              <ModuleCard key={m.id} m={m} />
            ))}
          </div>
        </section>
      ))}
      {UNGROUPED_MODULES.length > 0 && (
        <section className="section">
          <div className="section-head"><h2>More modules</h2></div>
          <div className="grid grid-2">
            {UNGROUPED_MODULES.map((m) => (
              <ModuleCard key={m.id} m={m} />
            ))}
          </div>
        </section>
      )}
      <Footer />
    </div>
  );
}

export function UnitPage({ slug }: { slug: string }) {
  const unit = UNIT_BY_SLUG[slug];
  if (!unit && UNIT_ALIASES[slug]) return <Navigate to={`/learn/${UNIT_ALIASES[slug]}`} replace />;
  if (!unit) return <NotFound />;
  const mods = unitModules(unit);
  const query = `modules=${unit.moduleIds.join(',')}`;
  const topics = mods.flatMap((m) => m.topics);
  const questions = mods.flatMap((m) => m.questions);
  const firstLesson = mods[0]?.topics[0];
  return (
    <div className="container">
      <nav className="crumbs"><Link to="/learn">Learn</Link><Icon name="chevronRight" width={14} /><span>{unit.label}</span></nav>
      <header className="page-head plain-head">
        <span className="eyebrow">{unit.eyebrow} {unit.isNew && <NewBadge />}</span>
        <h1>{unit.title}</h1>
        <p>{unit.overview}</p>
        <div className="head-actions">
          {firstLesson && <Link className="btn btn-primary" to={`/learn/${mods[0].id}/${firstLesson.id}`}>Start the first lesson</Link>}
          <Link className="btn" to={unit.slug === 'dosage' ? '/dosage' : `/practice?${query}`}>Practice this unit</Link>
          <Link className="text-link" to={`/flashcards?${query}`}>Flashcards</Link>
          <Link className="text-link" to={unit.slug === 'dosage' ? '/dosage?mode=exam' : `/exam?${query}`}>Unit exam</Link>
        </div>
        <p className="head-meta">{mods.length} module{mods.length === 1 ? '' : 's'} · {topics.length} lessons · {questions.length} questions</p>
      </header>
      <section className="section">
        <h2 className="list-title">Modules</h2>
        <div className="card-grid">
          {mods.map((m) => (
            <ModuleCard key={m.id} m={m} />
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}

function UnitCrumb({ moduleId }: { moduleId: string }) {
  const u = unitOf(moduleId);
  if (!u) return null;
  return (
    <>
      <Link to={`/learn/${u.slug}`}>{u.label}</Link>
      <Icon name="chevronRight" width={14} />
    </>
  );
}

function groupTopics(m: Module) {
  const groups = new Map<string, Topic[]>();
  m.topics.forEach((t) => {
    const k = t.exemplar ? `Exemplar ${t.exemplar}` : 'The concept';
    groups.set(k, [...(groups.get(k) ?? []), t]);
  });
  return [...groups.entries()];
}

export function ModulePage() {
  const { moduleId = '' } = useParams();
  const m = MODULE_BY_ID[moduleId];
  const { read, attempts } = useProgress();
  if (!m) return <NotFound />;
  const mastered = m.questions.filter((q) => statusOf(attempts, q.id) === 'mastered').length;
  const nextLesson = m.topics.find((t) => !read[topicKey(m.id, t.id)]) ?? m.topics[0];
  let idx = 0;
  return (
    <div className="container">
      <nav className="crumbs">
        <Link to="/learn">Learn</Link> <Icon name="chevronRight" width={14} />
        <UnitCrumb moduleId={m.id} />
        <span>{modTag(m)}</span>
      </nav>
      <header className="page-head plain-head">
        <span className="eyebrow">{modTag(m)}</span>
        <h1>{m.title}</h1>
        <p>{m.overview || m.tagline}</p>
        <div className="head-actions">
          {nextLesson && (
            <Link className="btn btn-primary" to={`/learn/${m.id}/${nextLesson.id}`}>
              {read[topicKey(m.id, nextLesson.id)] ? 'Review lessons' : m.topics.some((t) => read[topicKey(m.id, t.id)]) ? 'Continue reading' : 'Start the first lesson'}
            </Link>
          )}
          <Link className="btn" to={`/practice?modules=${m.id}`}>Practice this module</Link>
          <Link className="text-link" to={`/flashcards?modules=${m.id}`}>Flashcards</Link>
          <Link className="text-link" to={`/exam?modules=${m.id}`}>Module exam</Link>
        </div>
        <p className="head-meta">
          {m.topics.filter((t) => read[topicKey(m.id, t.id)]).length}/{m.topics.length} lessons read · {mastered}/{m.questions.length} questions mastered
        </p>
      </header>

      {groupTopics(m).map(([group, topics]) => (
        <section className="section" key={group}>
          <h2 className="list-title">{group}</h2>
          <ol className="lesson-cards">
            {topics.map((t) => {
              idx++;
              const done = !!read[topicKey(m.id, t.id)];
              const n = m.questions.filter((q) => q.topic === t.id).length;
              return (
                <li key={t.id}>
                  <Link to={`/learn/${m.id}/${t.id}`} className={cx('lesson-card', done && 'done')}>
                    <span className="row-num">{done ? <Icon name="check" width={16} /> : idx}</span>
                    <div className="row-main">
                      <strong>{t.title}</strong>
                      <span className="row-sub">{t.summary ? t.summary.replace(/<[^>]+>/g, '') : ''}</span>
                      <span className="row-meta">{readingMinutes(t)} min read{n ? ` · ${n} questions` : ''}</span>
                    </div>
                    <Icon name="chevronRight" className="row-chev" />
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
      <Footer />
    </div>
  );
}

/** Breadcrumbs, lesson switcher and the study-mode tabs shared by a lesson and its concept map. */
export function LessonHead({ m, topic, tab }: { m: Module; topic: Topic; tab: 'guide' | 'listen' | 'map' | 'files' }) {
  const read = useProgress((s) => s.read);
  const i = m.topics.indexOf(topic);
  const key = topicKey(m.id, topic.id);
  const n = m.questions.filter((q) => q.topic === topic.id).length;
  const base = `/learn/${m.id}/${topic.id}`;
  const episode = useEpisodeInfo(key);
  const suffix = tab === 'guide' ? '' : `/${tab}`;
  const tabs = useRef<HTMLElement>(null);
  // On a phone the open tab can sit past the edge: bring it into view without moving the page.
  useEffect(() => {
    const box = tabs.current;
    const on = box?.querySelector<HTMLElement>('.on');
    if (box && on) box.scrollLeft = on.offsetLeft - box.offsetLeft - (box.clientWidth - on.clientWidth) / 2;
  }, [tab, key]);
  return (
    <div className="lesson-head">
      <nav className="crumbs">
        <Link to="/learn">Learn</Link> <Icon name="chevronRight" width={14} />
        <UnitCrumb moduleId={m.id} />
        <Link to={`/learn/${m.id}`}>
          {modTag(m)} · {m.title}
        </Link>
      </nav>
      <details className="lesson-switch" key={topic.id}>
        <summary>
          Lesson {i + 1} of {m.topics.length}
          {tab !== 'guide' ? `: ${topic.title}` : ` in ${modTag(m)}`}
        </summary>
        <ol>
          {m.topics.map((t, k) => (
            <li key={t.id}>
              <Link to={`/learn/${m.id}/${t.id}${tab !== 'map' || CONCEPT_MAPS[`${m.id}:${t.id}`] ? suffix : ''}`} className={cx(t.id === topic.id && 'current')}>
                <span className="ls-n">{read[topicKey(m.id, t.id)] ? <Icon name="check" width={13} /> : k + 1}</span>
                {t.title}
              </Link>
            </li>
          ))}
        </ol>
      </details>
      <nav className="lesson-tabs" ref={tabs} aria-label="Ways to study this lesson">
        <Link to={base} className={cx(tab === 'guide' && 'on')} aria-current={tab === 'guide' ? 'page' : undefined}>
          Study guide
        </Link>
        {(episode || tab === 'listen') && (
          <Link to={`${base}/listen`} className={cx(tab === 'listen' && 'on')} aria-current={tab === 'listen' ? 'page' : undefined}>
            Listen
          </Link>
        )}
        {CONCEPT_MAPS[key] && (
          <Link to={`${base}/map`} className={cx(tab === 'map' && 'on')} aria-current={tab === 'map' ? 'page' : undefined}>
            Concept map
          </Link>
        )}
        <Link to={`${base}/files`} className={cx(tab === 'files' && 'on')} aria-current={tab === 'files' ? 'page' : undefined}>
          Course files
        </Link>
        {n > 0 && (
          <Link to={`/practice?modules=${m.id}&topics=${key}`}>
            Practice <span className="hide-sm">({n})</span>
          </Link>
        )}
        <Link to={`/flashcards?modules=${m.id}&topics=${topic.id}`}>Flashcards</Link>
      </nav>
    </div>
  );
}

export function TopicPage() {
  const { moduleId = '', topicId = '' } = useParams();
  const [params] = useSearchParams();
  const part = Number(params.get('part')) || 0;
  const m = MODULE_BY_ID[moduleId];
  const { markRead, setLastTopic } = useProgress();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const topic = m?.topics.find((t) => t.id === topicId);
  const [activeSec, setActiveSec] = useState(-1);
  const key = topic ? topicKey(m.id, topic.id) : '';
  useEffect(() => {
    if (key) setLastTopic(key);
  }, [key, setLastTopic]);
  useEffect(() => {
    if (!topic) return;
    setActiveSec(-1);
    const els = (topic.sections ?? []).map((_, i) => document.getElementById(sectionId(i))).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (vis) setActiveSec(Number(vis.target.id.replace('sec-', '')));
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [topic]);
  // Links from the study-guide panel open the lesson at the part they showed (?part=6).
  useEffect(() => {
    if (!topic || !part) return;
    const t = setTimeout(() => document.getElementById(sectionId(part - 1))?.scrollIntoView({ block: 'start' }), 250);
    return () => clearTimeout(t);
  }, [topic, part]);
  if (!m || !topic) return <NotFound />;
  const i = m.topics.indexOf(topic);
  const prev = m.topics[i - 1];
  const next = m.topics[i + 1];
  const n = m.questions.filter((q) => q.topic === topic.id).length;
  const go = (j: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(sectionId(j))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const parts = (topic.sections ?? []).map((s, j) => ({ s, j })).filter((x) => x.s.heading);
  return (
    <div className="container lesson-page">
      <motion.div className="read-progress" style={{ scaleX: progress }} />
      <LessonHead m={m} topic={topic} tab="guide" />
      <div className="lesson-layout">
        <div className="lesson-main">
          <TopicArticle moduleId={m.id} topic={topic} />
          <motion.div key={key} onViewportEnter={() => markRead(key)} viewport={{ once: true }} />
          <div className="lesson-end">
            <h2>You finished this lesson</h2>
            <p>Now answer a few questions on it. That is where it sticks.</p>
            <div className="head-actions">
              {n > 0 && (
                <Link className="btn btn-primary" to={`/practice?modules=${m.id}&topics=${key}`}>
                  Practice this lesson ({n} questions)
                </Link>
              )}
              {next ? (
                <Link className="btn" to={`/learn/${m.id}/${next.id}`}>
                  Next lesson: {next.title}
                </Link>
              ) : (
                <Link className="btn" to={`/learn/${m.id}`}>
                  Back to {modTag(m)}
                </Link>
              )}
              {CONCEPT_MAPS[key] && (
                <Link className="text-link" to={`/learn/${m.id}/${topic.id}/map`}>
                  Concept map
                </Link>
              )}
              <Link className="text-link" to={`/flashcards?modules=${m.id}&topics=${topic.id}`}>
                Flashcards
              </Link>
            </div>
            {prev && (
              <p className="faint small">
                Previous: <Link to={`/learn/${m.id}/${prev.id}`}>{prev.title}</Link>
              </p>
            )}
          </div>
        </div>
        <aside className="on-page" aria-label="On this page">
          <span className="on-page-title">On this page</span>
          <ol>
            {parts.map(({ s, j }) => (
              <li key={j}>
                <a href={`#${sectionId(j)}`} onClick={go(j)} className={cx(activeSec === j && 'on')}>
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
          {n > 0 && (
            <Link className="btn btn-sm on-page-cta" to={`/practice?modules=${m.id}&topics=${key}`}>
              Practice this lesson
            </Link>
          )}
        </aside>
      </div>
    </div>
  );
}
