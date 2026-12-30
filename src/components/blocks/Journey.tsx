import { useId, useRef, useState, type KeyboardEvent } from 'react';
import type { Block } from '../../content/types';
import { Picture } from '../Picture';
import { Reveal } from '../Reveal';
import styles from './Blocks.module.css';
import own from './Journey.module.css';

/**
 * A journey map drawn as a delivery route. Each stop is a button; choosing one
 * moves the runner there and shows that stage. Nothing moves on its own.
 */
export function Journey({ block }: { block: Extract<Block, { type: 'journey' }> }) {
  const { stops, runner } = block;
  const [at, setAt] = useState(0);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const last = stops.length - 1;
  const stop = stops[at];

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = Math.max(0, Math.min(last, at + step));
    setAt(next);
    buttons.current[next]?.focus();
  };

  const pose = at === 0 ? runner.start : at === last ? runner.end : runner.moving;

  return (
    <Reveal>
      <h3 id={id} className={styles.blockHeading}>{block.heading}</h3>
      {block.intro && <p className={own.intro}>{block.intro}</p>}
      <div className={own.card} style={{ ['--stops' as string]: stops.length, ['--at' as string]: at }}>
        <div className={own.route} role="group" aria-labelledby={id} onKeyDown={onKeyDown}>
          <div className={own.runner} aria-hidden="true">
            <Picture key={pose} image={{ src: pose, alt: '' }} sizes="6rem" className={own.pose} />
          </div>
          <span className={own.line} aria-hidden="true">
            <span className={own.done} />
          </span>
          <ol className={own.stops}>
            {stops.map((s, i) => (
              <li key={s.name}>
                <button
                  ref={(el) => {
                    buttons.current[i] = el;
                  }}
                  type="button"
                  className={own.stop}
                  aria-pressed={i === at}
                  data-passed={i <= at || undefined}
                  onClick={() => setAt(i)}
                >
                  <span className={own.dot} aria-hidden="true">{i < at ? '✓' : i + 1}</span>
                  {s.name}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className={own.panel} aria-live="polite">
          <div className={own.lead}>
            <p className={styles.insightLabel}>Stop {at + 1} of {stops.length}</p>
            <h4>{stop.action}</h4>
            <p className={own.feeling}>
              Feeling: <strong>{stop.feeling}</strong>
            </p>
          </div>
          <div>
            <p className={styles.insightLabel}>What happens</p>
            <ul className={own.tasks}>
              {stop.tasks.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className={styles.insightLabel}>Opportunity</p>
            <p>{stop.opportunity}</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
