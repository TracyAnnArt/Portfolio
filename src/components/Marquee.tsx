import styles from './Marquee.module.css';

/** Slowly scrolling row of items. Pauses on hover; static for reduced motion. */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul className={styles.row} aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item}>
          {item}
          <span className={styles.dot} aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section className={styles.marquee} aria-label={label}>
      <div className={styles.track}>
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
