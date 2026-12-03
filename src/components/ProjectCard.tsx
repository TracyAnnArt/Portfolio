import { useState } from 'react';
import { Link } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import type { Project } from '../content/types';
import { Picture } from './Picture';
import { Video } from './Video';
import styles from './ProjectCard.module.css';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduced = useReducedMotion();
  const [hover, setHover] = useState(false);
  return (
    <motion.article
      layout={!reduced}
      className={styles.card}
      initial={{ opacity: 0, y: reduced ? 0 : 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, delay: reduced ? 0 : index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/work/${project.slug}`}
        className={styles.link}
        data-cursor="View"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        <div className={styles.media} style={{ background: project.accent }}>
          <Picture image={project.cover} fit="cover" ratio="4 / 3" sizes="(min-width: 56rem) 40vw, 90vw" className={styles.cover} />
          {project.previewVideo && hover && !reduced && (
            <motion.div className={styles.preview} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              <Video src={project.previewVideo} label={`${project.title} preview`} bare />
            </motion.div>
          )}
          <span className={styles.number} aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <div className={styles.body}>
          <p className={styles.tags}>{project.tags.join(' · ')}</p>
          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.summary}>{project.summary}</p>
          <dl className={styles.meta}>
            <div>
              <dt>Focus</dt>
              <dd>{project.focus}</dd>
            </div>
            <div>
              <dt>Delivered</dt>
              <dd>{project.deliverables}</dd>
            </div>
          </dl>
          <span className={styles.cta}>
            {project.cta ?? 'Read case study'} <span aria-hidden="true">↗</span>
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
