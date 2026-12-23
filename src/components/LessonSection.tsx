import { AnimatePresence, motion } from 'motion/react';
import { useState, type ReactNode } from 'react';
import type { SelfCheck, TableData, TopicSection } from '../data/types';
import { paragraphs, splitSentences } from '../lib/guideMatch';
import { cx } from '../lib/util';
import { Icon } from './Icon';
import { Html } from './ui';

/** Turns run-on "(1) … (2) … (3) …" sentences into real lists so dense paragraphs scan easily. */
export function tidyHtml(html: string) {
  const wrapped = /<p[\s>]/.test(html) ? html : `<p>${html}</p>`;
  return wrapped.replace(/<p>([\s\S]*?)<\/p>/g, (m, inner: string) => {
    if (!/\(1\)[\s\S]*\(2\)/.test(inner)) return m;
    const parts = inner.split(/\s*\((\d{1,2})\)\s+/);
    const lead = parts[0].trim();
    const items: string[] = [];
    for (let i = 2; i < parts.length; i += 2) items.push(parts[i].trim().replace(/[;,]\s*(and|or)?\s*$/i, ''));
    if (items.length < 2) return m;
    return (lead ? `<p>${lead}</p>` : '') + `<ol class="inline-list">${items.map((x) => `<li>${x}</li>`).join('')}</ol>`;
  });
}

const mark = (html: string) => `<mark class="hl">${html}</mark>`;

/** Prose with the highlighted sentences wrapped in <mark>. Keys match sectionLines() in lib/guideMatch. */
function markProse(html: string, prefix: string, marks?: Set<string>) {
  if (!marks || ![...marks].some((k) => k.startsWith(prefix + ':'))) return tidyHtml(html);
  return paragraphs(html)
    .map((p, i) =>
      p.p
        ? `<p>${splitSentences(p.html)
            .map((s, j) => (marks.has(`${prefix}:${i}:${j}`) ? mark(s) : s))
            .join(' ')}</p>`
        : marks.has(`${prefix}:${i}`)
          ? `<div class="hl-block">${p.html}</div>`
          : p.html,
    )
    .join('');
}

export function LessonTable({ t, marks }: { t: TableData; marks?: Set<string> }) {
  return (
    <div className="table-wrap">
      <table>
        {t.caption && <caption>{t.caption}</caption>}
        <thead>
          <tr>
            {t.headers.map((h, i) => (
              <Html as="th" key={i} html={h} />
            ))}
          </tr>
        </thead>
        <tbody>
          {t.rows.map((r, i) => (
            <tr key={i} className={cx(marks?.has(`r:${i}`) && 'hl-row')}>
              {r.map((c, j) => (
                <td key={j} data-label={t.headers[j]?.replace(/<[^>]+>/g, '')}>
                  <Html html={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Tap-to-reveal self-check. */
export function CheckCard({ c, label = 'Quick check' }: { c: SelfCheck; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={cx('check-card', open && 'open')}>
      <div className="check-q">
        <span className="check-label">{label}</span>
        <Html as="p" html={c.q} />
      </div>
      <AnimatePresence initial={false} mode="wait">
        {open ? (
          <motion.div
            key="a"
            className="check-a"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Icon name="check" />
            <Html as="p" html={c.a} />
          </motion.div>
        ) : (
          <motion.button key="b" type="button" className="btn btn-sm check-reveal" onClick={() => setOpen(true)} exit={{ opacity: 0 }}>
            Think it through, then reveal <Icon name="eye" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

/** One part of a lesson, exactly as the study guide shows it. `marks` highlights lines (study-guide panel). */
export function SectionContent({ s, marks, hideCheck, courseButton }: { s: TopicSection; marks?: Set<string>; hideCheck?: boolean; courseButton?: ReactNode }) {
  const line = (key: string, html: string) => (marks?.has(key) ? mark(html) : html);
  return (
    <>
      {s.keyIdea && <Html as="p" className="key-idea" html={line('k', s.keyIdea)} />}
      {s.body && <Html as="div" className="prose" html={markProse(s.body, 'p', marks)} />}
      {!!s.bullets?.length && (
        <ul>
          {s.bullets.map((b, j) => (
            <Html as="li" key={j} html={line(`b:${j}`, b)} />
          ))}
        </ul>
      )}
      {!!s.steps?.length && (
        <ol className="steps">
          {s.steps.map((b, j) => (
            <li key={j}>
              <span className="step-n">{j + 1}</span>
              <Html html={line(`s:${j}`, b)} />
            </li>
          ))}
        </ol>
      )}
      {s.table && <LessonTable t={s.table} marks={marks} />}
      {s.analogy && (
        <div className="callout analogy">
          <h3>Think of it like this</h3>
          <Html as="p" html={s.analogy} />
        </div>
      )}
      {s.example && (
        <div className="callout example">
          <h3>At the bedside</h3>
          <Html as="div" html={markProse(s.example, 'e', marks).replace(/<(strong|b)>\s*At the bedside:?\s*<\/\1>:?\s*/i, '')} />
        </div>
      )}
      {s.check && !hideCheck && <CheckCard c={s.check} />}
      {s.check && hideCheck && marks?.has('c') && (
        <div className="callout">
          <h3>Quick check</h3>
          <Html as="p" html={s.check.q} />
          <Html as="p" html={mark(s.check.a)} />
        </div>
      )}
      {s.source && (
        <p className="part-source">
          <span>Source:</span> {s.source}
        </p>
      )}
      {courseButton}
    </>
  );
}
