import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getTopic } from '../data';
import { clock, episodeFile, type Episode, type EpisodeAsk } from '../lib/podcast';
import { cx } from '../lib/util';
import { answerAsk, closePlayer, loadEpisode, loadManifest, pause, resume, skip, toggle, usePlayer } from '../store/player';
import { Icon } from './Icon';

/** The finished episode for a lesson, or undefined while it is still being recorded. */
export function useEpisodeInfo(key: string) {
  const manifest = usePlayer((s) => s.manifest);
  return manifest?.[episodeFile(key)];
}

export function useEpisode(key: string | null) {
  const v = usePlayer((s) => (key ? s.manifest?.[episodeFile(key)]?.v : undefined));
  const [ep, setEp] = useState<{ key: string; ep: Episode } | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!key || !v) return;
    let on = true;
    setFailed(false);
    loadEpisode(key).then(
      (e) => on && setEp({ key, ep: e }),
      () => on && setFailed(true),
    );
    return () => {
      on = false;
    };
  }, [key, v]);
  return { episode: ep && ep.key === key ? ep.ep : null, failed };
}

/** The question the hosts just asked. Tap an answer, see why, carry on listening. */
export function AskCard({ episodeKey, index, ask }: { episodeKey: string; index: number; ask: EpisodeAsk }) {
  const [pick, setPick] = useState<number | null>(null);
  const done = pick !== null;
  return (
    <section className="ask-card" aria-label="Question from the episode">
      <p className="ask-eyebrow">Your turn</p>
      <h2>{ask.q}</h2>
      <div className="ask-options">
        {ask.options.map((o, i) => (
          <button
            key={i}
            type="button"
            className={cx('opt', done && i === ask.answer && 'correct', done && i === pick && i !== ask.answer && 'wrong')}
            aria-pressed={pick === i}
            disabled={done}
            onClick={() => {
              setPick(i);
              answerAsk(episodeKey, index, i);
            }}
          >
            <span className="opt-key">{String.fromCharCode(65 + i)}</span>
            <span className="opt-text">
              {o}
              {done && i === pick && <span className={cx('opt-flag', i === ask.answer ? 'good' : 'bad')}>{i === ask.answer ? 'Your answer · Correct' : 'Your answer · Not correct'}</span>}
              {done && i !== pick && i === ask.answer && <span className="opt-flag good">Correct answer</span>}
            </span>
          </button>
        ))}
      </div>
      <div aria-live="polite">{done && <p className="ask-why">{ask.why}</p>}</div>
      <button type="button" className={cx('btn', done && 'btn-primary')} onClick={() => void resume()}>
        {done ? 'Keep listening' : 'Skip and hear the answer'}
      </button>
    </section>
  );
}

/** Keeps the episode in reach while the listener moves around the site. */
export function MiniPlayer({ hidden }: { hidden: boolean }) {
  const { key, playing, time, ask, error } = usePlayer();
  const { pathname } = useLocation();
  const info = useEpisodeInfo(key ?? '');
  const { episode } = useEpisode(key);
  useEffect(() => void loadManifest(), []);
  // Answering practice questions needs quiet: the episode waits and picks up where it stopped.
  useEffect(() => {
    if (hidden) pause();
  }, [hidden]);
  const page = key ? `/learn/${key.replace(':', '/')}/listen` : '';
  const show = !!key && !hidden && pathname !== page;
  useEffect(() => {
    document.documentElement.classList.toggle('has-mini-player', show);
  }, [show]);
  if (!show || !key) return null;
  const dur = info?.dur ?? episode?.dur ?? 0;
  const question = ask !== null ? episode?.asks[ask] : undefined;
  const title = info?.title ?? getTopic(key.split(':')[0], key.split(':')[1])?.title;
  return (
    <aside className="mini-player" aria-label="Podcast player">
      {question && ask !== null && <AskCard key={`${key}-${ask}`} episodeKey={key} index={ask} ask={question} />}
      <div className="mini-bar" aria-hidden="true">
        <i style={{ width: `${dur ? Math.min(100, (time / dur) * 100) : 0}%` }} />
      </div>
      <div className="mini-row">
        <button type="button" className="play-btn sm" onClick={() => toggle(key)} aria-label={playing ? 'Pause' : 'Play'}>
          <Icon name={playing ? 'pause' : 'play'} />
        </button>
        <Link to={page} className="mini-title">
          <strong>{title}</strong>
          <span>{error ?? `${clock(time)} of ${clock(dur)}`}</span>
        </Link>
        <button type="button" className="icon-btn" onClick={() => skip(-15)} aria-label="Back 15 seconds">
          <Icon name="back15" />
        </button>
        <button type="button" className="icon-btn" onClick={closePlayer} aria-label="Close player">
          <Icon name="x" />
        </button>
      </div>
    </aside>
  );
}
