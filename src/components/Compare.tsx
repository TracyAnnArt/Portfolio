import { useState } from 'react';
import type { ImageRef } from '../content/types';
import { Picture } from './Picture';
import styles from './Compare.module.css';

/** Before/after slider. The range input keeps it keyboard and screen-reader accessible. */
export function Compare({ before, after }: { before: ImageRef; after: ImageRef }) {
  const [pos, setPos] = useState(50);
  const beforeLabel = before.caption ?? 'Before';
  const afterLabel = after.caption ?? 'After';
  return (
    <div className={styles.compare} style={{ ['--pos' as string]: `${pos}%` }}>
      <Picture image={after} sizes="(min-width: 64rem) 50vw, 90vw" className={styles.layer} />
      <div className={styles.before}>
        <Picture image={before} sizes="(min-width: 64rem) 50vw, 90vw" className={styles.layer} />
      </div>
      <span className={`${styles.tag} ${styles.tagBefore}`} aria-hidden="true">{beforeLabel}</span>
      <span className={`${styles.tag} ${styles.tagAfter}`} aria-hidden="true">{afterLabel}</span>
      <div className={styles.handle} aria-hidden="true">
        <span>⟷</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className={styles.range}
        aria-label={`Reveal ${beforeLabel} versus ${afterLabel}`}
        data-cursor="Drag"
      />
    </div>
  );
}
