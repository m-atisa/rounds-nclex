import { useEffect, useMemo, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MODULE_BY_ID, UNITS, getTopic, modTag, topicKey, unitModules } from '../data';
import { AskCard, useEpisode, useEpisodeInfo } from '../components/Player';
import { Icon } from '../components/Icon';
import { HOSTS, RATES, clock, episodeFile, indexAt, listenMinutes } from '../lib/podcast';
import { cx } from '../lib/util';
import { loadManifest, play, seek, setRate, skip, toggle, usePlayer } from '../store/player';
import { Footer } from './Home';
import { LessonHead } from './Learn';
import { NotFound } from './NotFound';

const listenPath = (key: string) => `/learn/${key.replace(':', '/')}/listen`;

/** All episodes, by unit. */
export function ListenPage() {
  const { manifest, last, positions, done, key, playing } = usePlayer();
  useEffect(() => void loadManifest(true), []);
  const units = useMemo(
    () =>
      UNITS.map((u) => ({
        u,
        eps: unitModules(u).flatMap((m) => m.topics.map((t) => ({ m, t, key: topicKey(m.id, t.id), info: manifest?.[episodeFile(topicKey(m.id, t.id))] }))),
      })),
    [manifest],
  );
  const total = units.reduce((n, x) => n + x.eps.length, 0);
  const ready = units.reduce((n, x) => n + x.eps.filter((e) => e.info).length, 0);
  const lastInfo = last ? manifest?.[episodeFile(last)] : undefined;
  const firstOpen = units.findIndex((x) => x.eps.some((e) => e.info));
  return (
    <div className="container listen-page">
      <header className="page-head">
        <h1>Listen</h1>
        <p>
          Each lesson as a short conversation between Nora, a nurse educator, and Theo, a student. They stop to ask you questions along the way. The voices are computer generated.
        </p>
        {manifest && ready < total && (
          <p className="head-meta">
            {ready} of {total} episodes are ready. New ones are added as they are recorded.
          </p>
        )}
      </header>
      {last && lastInfo && (positions[last] ?? 0) > 5 && (
        <Link className="continue-card" to={listenPath(last)} onClick={() => void play(last)}>
          <span className="play-btn" aria-hidden="true">
            <Icon name="play" />
          </span>
          <span>
            <span className="faint small">Continue listening</span>
            <strong>{lastInfo.title}</strong>
            <span className="faint small">{clock(lastInfo.dur - (positions[last] ?? 0))} left</span>
          </span>
        </Link>
      )}
      {!manifest && <p className="faint">Loading episodes…</p>}
      {manifest &&
        units.map(({ u, eps }, i) => {
          const n = eps.filter((e) => e.info).length;
          return (
            <details className="listen-unit" key={u.slug} open={ready < 12 ? n > 0 : i === firstOpen}>
              <summary>
                <h2>{u.title}</h2>
                <span className="faint">{n === eps.length ? `${n} episodes` : n ? `${n} of ${eps.length} ready` : 'Coming soon'}</span>
              </summary>
              <ul>
                {eps.map(
                  (e) =>
                    e.info && (
                      <li key={e.key} className="ep-row">
                        <button type="button" className="play-btn sm" onClick={() => toggle(e.key)} aria-label={`${key === e.key && playing ? 'Pause' : 'Play'} ${e.info.title}`}>
                          <Icon name={key === e.key && playing ? 'pause' : 'play'} />
                        </button>
                        <Link to={listenPath(e.key)}>
                          <strong>{e.info.title}</strong>
                          <span>
                            {modTag(e.m)} · {e.t.title}
                          </span>
                        </Link>
                        <span className="ep-time">
                          {done[e.key] ? (
                            <>
                              <Icon name="check" /> Heard
                            </>
                          ) : (
                            `${listenMinutes(e.info.dur)} min`
                          )}
                        </span>
                      </li>
                    ),
                )}
              </ul>
              {n < eps.length && <p className="faint small">{n ? `${eps.length - n} more on the way.` : 'These episodes have not been recorded yet.'}</p>}
            </details>
          );
        })}
      <Footer />
    </div>
  );
}

/** One episode: player, chapters, questions and transcript. */
export function EpisodePage() {
  const { moduleId = '', topicId = '' } = useParams();
  const m = MODULE_BY_ID[moduleId];
  const topic = getTopic(moduleId, topicId);
  const key = topicKey(moduleId, topicId);
  const manifest = usePlayer((s) => s.manifest);
  const info = useEpisodeInfo(key);
  const { episode, failed } = useEpisode(key);
  const player = usePlayer();
  useEffect(() => void loadManifest(true), []);

  const mine = player.key === key;
  const time = mine ? player.time : (player.positions[key] ?? 0);
  const playing = mine && player.playing;
  const line = episode ? indexAt(episode.lines, time) : -1;
  const chapter = episode ? indexAt(episode.chapters, time) : -1;
  const list = useRef<HTMLOListElement>(null);
  // Keep the current line in view inside the transcript box, without moving the page.
  useEffect(() => {
    const box = list.current;
    const el = box?.children[line] as HTMLElement | undefined;
    if (box && el && playing) box.scrollTo({ top: el.offsetTop - box.clientHeight / 3, behavior: 'smooth' });
  }, [line, playing]);

  if (!m || !topic) return <NotFound />;
  const jump = (t: number) => (mine ? (seek(t), void play(key)) : void play(key, t));
  const dur = info?.dur ?? 0;
  const i = m.topics.indexOf(topic);
  const next = m.topics.slice(i + 1).find((t) => manifest?.[episodeFile(topicKey(m.id, t.id))]);
  const n = m.questions.filter((q) => q.topic === topic.id).length;
  const ask = mine && player.ask !== null ? episode?.asks[player.ask] : undefined;
  // While a question is waiting, the transcript keeps the answer hidden.
  const shown = ask ? episode?.lines.filter((l) => l.t < ask.resume - 0.1) : episode?.lines;
  const answered = Object.entries(player.answers[key] ?? {}).filter(([k]) => episode?.asks[Number(k)]);
  const right = answered.filter(([k, v]) => episode!.asks[Number(k)].answer === v).length;

  return (
    <div className="container listen-page">
      <LessonHead m={m} topic={topic} tab="listen" />
      {!info ? (
        <header className="page-head">
          <h1>{topic.title}</h1>
          <p>{manifest ? 'This episode has not been recorded yet. New episodes are added as they are finished.' : 'Loading…'}</p>
          {manifest && (
            <Link className="btn" to="/listen">
              See the episodes that are ready
            </Link>
          )}
        </header>
      ) : (
        <>
          <header className="page-head">
            <h1>{info.title}</h1>
            <p>{info.blurb}</p>
          </header>
          <section className="player" aria-label="Player">
            <input
              type="range"
              className="scrub"
              min={0}
              max={Math.floor(dur)}
              step={1}
              value={Math.min(Math.floor(time), Math.floor(dur))}
              onChange={(e) => (mine ? seek(Number(e.target.value)) : void play(key, Number(e.target.value)))}
              aria-label="Position in the episode"
              aria-valuetext={`${clock(time)} of ${clock(dur)}`}
              style={{ '--at': `${dur ? (time / dur) * 100 : 0}%` } as React.CSSProperties}
            />
            <div className="player-times">
              <span>{clock(time)}</span>
              <span>{clock(dur)}</span>
            </div>
            <div className="player-row">
              <button type="button" className="icon-btn" onClick={() => skip(-15)} disabled={!mine} aria-label="Back 15 seconds">
                <Icon name="back15" />
              </button>
              <button type="button" className="play-btn lg" onClick={() => toggle(key)} aria-label={playing ? 'Pause' : 'Play'}>
                <Icon name={playing ? 'pause' : 'play'} />
              </button>
              <button type="button" className="icon-btn" onClick={() => skip(15)} disabled={!mine} aria-label="Forward 15 seconds">
                <Icon name="fwd15" />
              </button>
            </div>
            <div className="player-opts">
              <label className="toggle toggle-sm">
                <input type="checkbox" checked={player.pauseForQuestions} onChange={(e) => usePlayer.setState({ pauseForQuestions: e.target.checked })} />
                <span>Pause for questions</span>
              </label>
              <label className="rate">
                <span>Speed</span>
                <select className="select" value={player.rate} onChange={(e) => setRate(Number(e.target.value))}>
                  {RATES.map((x) => (
                    <option key={x} value={x}>
                      {x}×
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {mine && player.error && (
              <p className="player-error" role="alert">
                {player.error}
              </p>
            )}
          </section>
          {ask && player.ask !== null && <AskCard key={`${key}-${player.ask}`} episodeKey={key} index={player.ask} ask={ask} />}
          {failed && <p className="faint">The transcript did not load. Reload the page to try again.</p>}
          {episode && (
            <div className="episode-body">
              <section aria-label="Chapters">
                <h2 className="list-title">Chapters</h2>
                <ol className="chapters">
                  {episode.chapters.map((c, j) => (
                    <li key={j} className={cx(j === chapter && 'on')}>
                      <button type="button" onClick={() => jump(c.t)}>
                        <span className="ch-time">{clock(c.t)}</span>
                        {c.title}
                      </button>
                      <Link to={`/learn/${m.id}/${topic.id}?part=${c.part + 1}`} aria-label={`Read about ${c.title} in the study guide`}>
                        Read
                      </Link>
                    </li>
                  ))}
                </ol>
                {answered.length > 0 && (
                  <p className="faint small">
                    You got {right} of {answered.length} episode question{answered.length === 1 ? '' : 's'} right.
                  </p>
                )}
              </section>
              <section aria-label="Transcript">
                <h2 className="list-title">Transcript</h2>
                <ol className="transcript" ref={list} tabIndex={0} aria-label="Transcript lines">
                  {(shown ?? []).map((l, j) => (
                    <li key={j} className={cx(j === line && 'on')}>
                      <button type="button" onClick={() => jump(l.t)}>
                        {(j === 0 || episode.lines[j - 1].s !== l.s) && <strong>{HOSTS[l.s]}</strong>}
                        {l.x}
                      </button>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          )}
          <div className="head-actions listen-next">
            {n > 0 && (
              <Link className="btn btn-primary" to={`/practice?modules=${m.id}&topics=${key}`}>
                Practice this lesson
              </Link>
            )}
            {next && (
              <Link className="btn" to={listenPath(topicKey(m.id, next.id))}>
                Next episode: {next.title}
              </Link>
            )}
            <Link className="text-link" to="/listen">
              All episodes
            </Link>
          </div>
          <p className="faint small">
            The hosts are computer-generated voices and the conversation is based on the study guide for this lesson. If the two ever differ, go with the study guide.
          </p>
        </>
      )}
    </div>
  );
}
