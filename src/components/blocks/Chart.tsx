import { useId } from 'react';
import type { Block } from '../../content/types';
import { Reveal } from '../Reveal';
import styles from './Blocks.module.css';
import own from './Chart.module.css';

/** Survey result as horizontal bars. Every value is real text, so the bars themselves are decorative. */
export function Chart({ block }: { block: Extract<Block, { type: 'chart' }> }) {
  const id = useId();
  const max = Math.max(...block.items.map((i) => i.percent));
  return (
    <Reveal className={own.card}>
      <h3 id={id} className={own.heading}>{block.heading}</h3>
      {block.intro && <p className={own.note}>{block.intro}</p>}
      <ul className={own.rows} aria-labelledby={id}>
        {block.items.map((item) => (
          <li key={item.label}>
            <div className={own.label}>
              <span>{item.label}</span>
              <strong>{item.percent}%</strong>
            </div>
            <div className={styles.track} aria-hidden="true">
              <span className={`${styles.bar} ${item.percent === max ? '' : own.minor}`} style={{ width: `${item.percent}%` }} />
            </div>
          </li>
        ))}
      </ul>
      {block.note && <p className={own.note}>{block.note}</p>}
    </Reveal>
  );
}
