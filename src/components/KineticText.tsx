import { motion, useReducedMotion } from 'motion/react';
import styles from './KineticText.module.css';

interface Props {
  text: string;
  as?: 'h1' | 'h2' | 'p';
  className?: string;
  delay?: number;
  /** Letters react to hover (weight + softness shift). */
  interactive?: boolean;
}

/** Most the last letter waits after the first, so long titles don't load half blank. */
const STAGGER_S = 0.25;

/** Splits text into words and letters that rise in on load. */
export function KineticText({ text, as = 'h1', className, delay = 0, interactive = true }: Props) {
  const reduced = useReducedMotion();
  const Tag = as;
  let index = 0;
  const total = text.replaceAll(' ', '').length;
  return (
    <Tag className={`${styles.root} ${className ?? ''}`} aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span key={w} className={styles.word} aria-hidden="true">
          {[...word].map((ch, c) => {
            const i = index++;
            return (
              <motion.span
                key={c}
                className={`${styles.char} ${interactive ? styles.interactive : ''}`}
                initial={reduced ? false : { y: '140%', rotate: 6 }}
                animate={{ y: '0%', rotate: 0 }}
                transition={{ duration: 0.6, delay: delay + (i / total) * STAGGER_S, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch}
              </motion.span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
