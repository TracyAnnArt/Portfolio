import type { Block } from '../../content/types';
import { Reveal } from '../Reveal';
import styles from './Blocks.module.css';
import own from './Swatches.module.css';

/** Color palette grouped by role; each color shows its name, hex value and use as text. */
export function Swatches({ block }: { block: Extract<Block, { type: 'swatches' }> }) {
  const Group = block.heading ? 'h4' : 'h3';
  return (
    <Reveal>
      {block.heading && <h3 className={styles.blockHeading}>{block.heading}</h3>}
      <div className={own.groups}>
        {block.groups.map((g) => (
          <div key={g.name}>
            <Group className={own.group}>{g.name}</Group>
            <ul className={own.colors}>
              {g.colors.map((c) => (
                <li key={c.name}>
                  <span className={own.chip} style={{ backgroundColor: c.hex }} aria-hidden="true" />
                  <strong>{c.name}</strong>
                  <span className={own.meta}>{c.hex}</span>
                  {c.use && <span className={own.meta}>{c.use}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
