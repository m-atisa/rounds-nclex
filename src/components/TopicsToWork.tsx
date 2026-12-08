import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MODULE_BY_ID, getTopic, modTag } from '../data';
import { lessonHref, topicPracticeHref } from '../lib/links';
import type { WeakTopic } from '../lib/retake';
import { Icon } from './Icon';
import { Bar } from './ui';

/** Ranked list of topics to work on, each with "Read the lesson" and "Practice this topic". */
export function TopicsToWork({ topics, initial = 6, scoreNote }: { topics: WeakTopic[]; initial?: number; scoreNote?: string }) {
  const [all, setAll] = useState(false);
  const shown = all ? topics : topics.slice(0, initial);
  return (
    <>
      <ol className="study-list">
        {shown.map((t) => {
          const m = MODULE_BY_ID[t.moduleId];
          const topic = getTopic(t.moduleId, t.topicId);
          const title = topic?.title ?? t.topicId;
          return (
            <li key={t.key} className="study-row" style={{ ['--mc' as string]: m?.color }}>
              <div className="study-main">
                <b>{title}</b>
                <small className="faint">{m ? `${modTag(m)} · ${m.title}` : t.moduleId}</small>
              </div>
              <div className="study-score">
                <span>
                  <b>
                    {t.correct} of {t.n}
                  </b>{' '}
                  right{scoreNote ? <span className="faint"> {scoreNote}</span> : null}
                </span>
                <Bar value={t.n ? t.correct / t.n : 0} color={t.correct / t.n >= 0.6 ? 'var(--warn)' : 'var(--bad)'} />
              </div>
              <div className="study-actions">
                {topic && (
                  <Link className="btn btn-sm" to={lessonHref(t.moduleId, t.topicId)} aria-label={`Read the lesson: ${title}`}>
                    <Icon name="book" /> Read the lesson
                  </Link>
                )}
                <Link className="btn btn-sm btn-primary" to={topicPracticeHref(t.moduleId, t.topicId)} aria-label={`Practice this topic: ${title}`}>
                  <Icon name="play" /> Practice this topic
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
      {topics.length > initial && (
        <button type="button" className="link-btn study-more" onClick={() => setAll(!all)} aria-expanded={all}>
          {all ? 'Show fewer' : `Show ${topics.length - initial} more`}
        </button>
      )}
    </>
  );
}
