import { useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { profile } from '../content/profile';
import { filters, projects } from '../content/projects';
import type { Category } from '../content/types';
import { KineticText } from '../components/KineticText';
import { Marquee } from '../components/Marquee';
import { Picture } from '../components/Picture';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectWheel } from '../components/ProjectWheel';
import { Reveal } from '../components/Reveal';
import { useMeta } from '../hooks/useMeta';
import styles from './Home.module.css';

export default function Home() {
  useMeta(undefined, 'Tracy Ann Jacot is a product designer creating thoughtful digital experiences through research, interaction design, and visual craft.');
  const [filter, setFilter] = useState<'all' | Category>('all');
  const visible = projects.filter((p) => filter === 'all' || p.categories.includes(filter));

  return (
    <>
      <section className={`${styles.hero} container`} aria-labelledby="hero-name">
        <div className={styles.heroCopy}>
          {profile.availability && (
            <motion.div
              className={styles.badge}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <span className={styles.pulse} aria-hidden="true" />
              {profile.availability}
            </motion.div>
          )}
          <div id="hero-name">
            <KineticText text={profile.name} className={styles.name} delay={0.15} />
          </div>
        </div>
        <ProjectWheel projects={projects} />
        <div className={styles.heroCopy}>
          <motion.p className={`eyebrow ${styles.heroEyebrow}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            {profile.eyebrow}
          </motion.p>
          <motion.h2
            className={styles.headline}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {profile.headline}
          </motion.h2>
          <motion.p
            className={styles.intro}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {profile.intro}
          </motion.p>
          <motion.div
            className={styles.ctas}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link to={{ hash: '#work' }} className="btn btn-primary">
              Explore selected work
            </Link>
            <Link to={{ hash: '#contact' }} className="btn btn-ghost">
              Contact
            </Link>
          </motion.div>
        </div>
      </section>

      <section id="work" className={`${styles.work} container`} aria-labelledby="work-title">
        <div className={styles.sectionHead}>
          <Reveal>
            <h2 id="work-title" className={`${styles.sectionTitle} ${styles.workTitle}`}>
              Selected work
            </h2>
            <p className={styles.sectionTagline}>
              Designing around real <em>human</em> needs.
            </p>
            <p className={styles.sectionIntro}>
              A selection of product and brand projects, from early research and flows to polished prototypes and visual systems.
            </p>
          </Reveal>
          <LayoutGroup id="filters">
            <div className={styles.filters} role="group" aria-label="Filter projects">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  className={styles.filter}
                  onClick={() => setFilter(f.id)}
                >
                  {filter === f.id && <motion.span layoutId="filter-pill" className={styles.pill} transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className={styles.filterLabel}>{f.label}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>
        <p className="visually-hidden" aria-live="polite">
          Showing {visible.length} of {projects.length} projects
        </p>
        {visible.length === 0 && <p className={styles.empty}>Projects coming soon.</p>}
        <motion.div layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <Marquee items={[...profile.capabilities.core, ...profile.capabilities.also, ...profile.tools]} label="Capabilities and tools" />

      <Reveal as="figure" className={`${styles.portrait} container`}>
        <Picture image={profile.portrait} sizes="(min-width: 56rem) 40rem, 90vw" />
      </Reveal>

      <section className={`${styles.about} container`} aria-labelledby="about-title">
        <div className={styles.aboutCopy}>
          <Reveal>
            <p className="eyebrow eyebrow-lg">About</p>
            <h2 id="about-title" className={styles.sectionTitle}>
              Same eye, new canvas.
            </h2>
            <p className={styles.sectionIntro}>{profile.bio[0]}</p>
          </Reveal>
          <ol className={styles.process}>
            {profile.process.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.08}>
                <span className={styles.stepNo}>{String(i + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className={styles.aboutMore}>
            <Link to="/about" className="btn btn-ghost">
              More about me
            </Link>
          </Reveal>
        </div>
      </section>

      {profile.testimonials.length > 0 && (
        <section className={`${styles.testimonials} container`} aria-labelledby="kind-words">
          <p id="kind-words" className="eyebrow eyebrow-lg">Kind words</p>
          <div className={styles.quotes}>
            {profile.testimonials.map((t) => (
              <Reveal as="figure" key={t.name} className={styles.quote}>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <strong>{t.name}</strong> · {t.title}
                </figcaption>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
