import { useLive } from '../store/prefs';

/** Shared exam settings: question count, timer, confidence rating, and the live answers / score switches. */
export function ExamOptions(props: {
  n: number;
  available: number;
  maxCount?: number;
  onCount?: (n: number) => void;
  timed: boolean;
  onTimed: (v: boolean) => void;
  minutes: number;
  onMinutes: (m: number) => void;
  maxMinutes?: number;
  askConfidence: boolean;
  onAskConfidence: (v: boolean) => void;
}) {
  const { n, available, maxCount = 85, onCount, timed, onTimed, minutes, onMinutes, maxMinutes = 180, askConfidence, onAskConfidence } = props;
  const live = useLive('exam');
  return (
    <div className="stack">
      {onCount && (
        <label className="slider-label">
          <span>
            Questions: <b>{n}</b> <span className="faint">of {available} available</span>
          </span>
          <input
            className="slider"
            type="range"
            min={5}
            max={Math.max(5, Math.min(maxCount, available))}
            value={n}
            onChange={(e) => onCount(Number(e.target.value))}
          />
        </label>
      )}
      <label className="toggle">
        <input type="checkbox" checked={timed} onChange={(e) => onTimed(e.target.checked)} />
        Timed
      </label>
      {timed && (
        <label className="slider-label">
          <span>
            Time limit: <b>{fmtMinutes(minutes)}</b>{' '}
            <span className="faint">≈ {Math.round((minutes * 60) / Math.max(1, n))}s per question</span>
          </span>
          <input className="slider" type="range" min={5} max={maxMinutes} step={5} value={minutes} onChange={(e) => onMinutes(Number(e.target.value))} />
        </label>
      )}
      <label className="toggle">
        <input type="checkbox" checked={askConfidence} onChange={(e) => onAskConfidence(e.target.checked)} />
        <span>
          Rate my confidence on each answer <span className="faint">— reveals lucky guesses in your report</span>
        </span>
      </label>
      <label className="toggle">
        <input type="checkbox" checked={live.answers} onChange={(e) => live.set({ answers: e.target.checked })} />
        <span>
          Show answers as I go <span className="faint">— check each answer to see if it's right and why</span>
        </span>
      </label>
      <label className="toggle">
        <input type="checkbox" checked={live.score} onChange={(e) => live.set({ score: e.target.checked })} />
        <span>
          Show my score so far <span className="faint">— percent correct of the questions answered</span>
        </span>
      </label>
      <p className="faint small">You can switch these on or off at any time during the exam.</p>
    </div>
  );
}

export function fmtMinutes(m: number) {
  return m >= 120 ? `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`;
}
