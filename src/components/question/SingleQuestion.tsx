import { useEffect, useRef, useState } from 'react';
import { MODULE_BY_ID } from '../../data';
import type { Question, Response } from '../../data/types';
import { guideFitsBeside, useGuidePanel } from '../../lib/guide';
import { classify, isAnswered, scoreResponse } from '../../lib/scoring';
import { newItem } from '../../lib/session';
import { useProgress, type SessionItem } from '../../store/progress';
import { Icon } from '../Icon';
import { CaseLayout } from './Exhibit';
import { QuestionBody, QuestionMeta } from './QuestionView';
import { Feedback, Hints } from './Support';

/** Stand-alone practice of one question (question bank, and inside lessons). */
export function SingleQuestion({ q, inLesson }: { q: Question; inLesson?: boolean }) {
  const [item, setItem] = useState<SessionItem>(() => newItem(q));
  const recordAttempt = useProgress((s) => s.recordAttempt);
  const markSeen = useProgress((s) => s.markSeen);
  useEffect(() => markSeen(q.id), [q.id, markSeen]);
  const { open: openGuide, close: closeGuide } = useGuidePanel();
  const shownAt = useRef(performance.now());
  const answered = isAnswered(item.response);
  const sc = item.locked ? scoreResponse(q, item.response) : null;

  const showGuide = () => {
    if (!inLesson && guideFitsBeside()) openGuide(q);
  };
  const check = () => {
    const ms = performance.now() - shownAt.current;
    const s = scoreResponse(q, item.response);
    setItem((it) => ({ ...it, locked: true, ms }));
    recordAttempt(q.id, {
      t: Date.now(),
      score: s.score,
      correct: s.correct,
      ms,
      hints: item.hints.length,
      mode: 'practice',
      mastery: classify({ q, answered: true, correct: s.correct, ms, hints: item.hints.length }),
    });
    showGuide();
  };
  const reveal = () => {
    setItem((it) => ({ ...it, locked: true, revealed: true }));
    showGuide();
  };

  return (
    <CaseLayout q={q}>
      <div className="q-card" style={{ ['--mc' as string]: MODULE_BY_ID[q.moduleId]?.color }}>
        <QuestionMeta q={q} />
        <QuestionBody
          q={q}
          response={item.response}
          perm={item.perm}
          revealed={item.locked}
          locked={item.locked}
          onChange={(r: Response) => setItem((it) => ({ ...it, response: r }))}
        />
        {!item.locked && <Hints q={q} used={item.hints} onUse={(k) => setItem((it) => ({ ...it, hints: [...it.hints, k] }))} />}
        {sc && <Feedback q={q} score={sc} revealedOnly={item.revealed} hideGuide={inLesson} />}
        <div className="quiz-actions">
          <div className="spacer" />
          {!item.locked ? (
            <>
              <button type="button" className="btn btn-ghost" onClick={reveal}>
                <Icon name="eye" /> Reveal answer
              </button>
              <button type="button" className="btn btn-primary" onClick={check} disabled={!answered}>
                Check answer <Icon name="check" />
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn"
              onClick={() => {
                closeGuide();
                setItem(newItem(q));
                shownAt.current = performance.now();
              }}
            >
              <Icon name="refresh" /> Try again
            </button>
          )}
        </div>
      </div>
    </CaseLayout>
  );
}
