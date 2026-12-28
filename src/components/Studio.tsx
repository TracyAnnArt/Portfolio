import { profile } from '../content/profile';
import { Reveal } from './Reveal';
import { Video } from './Video';
import styles from './Studio.module.css';

/** The fine-art band: Tracy's kaleidoscope piece in a painterly mask, with a short story. */
export function Studio({ headingLevel = 'h2' }: { headingLevel?: 'h2' | 'h3' }) {
  const { studio } = profile;
  const Heading = headingLevel;
  return (
    <section className={`${styles.studio} container`} aria-labelledby="studio-title">
      <Reveal className={styles.copy}>
        <Heading id="studio-title" className="eyebrow eyebrow-lg">
          {studio.title}
        </Heading>
        <p className={styles.body}>{studio.body}</p>
      </Reveal>
      <Reveal delay={0.1} as="figure" className={styles.figure}>
        <Video src={studio.video.src} label={studio.video.label} className={styles.media} frameClassName={styles.frame} />
        <figcaption className={styles.caption}>
          {studio.caption}
        </figcaption>
      </Reveal>
    </section>
  );
}
