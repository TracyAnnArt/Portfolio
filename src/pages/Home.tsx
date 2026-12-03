import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { profile } from '../content/profile';
import { filters, projects } from '../content/projects';
import type { Category } from '../content/types';
import { KineticText } from '../components/KineticText';
import { Marquee } from '../components/Marquee';
import { Picture } from '../components/Picture';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { useMeta } from '../hooks/useMeta';
import styles from './Home.module.css';

function Showcase() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (reduced || paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % projects.length), 3800);
    return () => clearInterval(t);
  }, [reduced, paused]);
  const p = projects[i];
  return (
    <div
      className={styles.showcase}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Link to={`/work/${p.slug}`} className={styles.showcaseLink} data-cursor="View" aria-label={`Featured project: ${p.title}`}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={p.slug}
            className={styles.showcaseMedia}
            style={{ background: p.accent }}
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            exit={{ opacity: 0.6 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Picture image={p.cover} fit="cover" ratio="4 / 5" sizes="(min-width: 56rem) 30vw, 80vw" priority={i === 0} />
          </motion.div>
        </AnimatePresence>
        <span className={styles.showcaseLabel}>
          <span>Now showing</span>
          <strong>{p.title}</strong>
        </span>
      </Link>
      <div className={styles.dots} role="tablist" aria-label="Featured projects">
        {projects.map((proj, n) => (
          <button
            key={proj.slug}
            type="button"
            role="tab"
            aria-selected={n === i}
            aria-label={proj.title}
            className={n === i ? styles.dotActive : undefined}
            onClick={() => setI(n)}
          />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  useMeta(undefined, 'Tracy Ann Jacot is a product designer creating thoughtful digital experiences through research, interaction design, and visual craft.');
  const [filter, setFilter] = useState<'all' | Category>('all');
  const visible = projects.filter((p) => filter === 'all' || p.categories.includes(filter));

  return (
    <>
      <section className={`${styles.hero} container`} aria-labelledby="hero-name">
        <motion.div
          className={styles.badge}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <span className={styles.pulse} aria-hidden="true" />
          {profile.availability || `${profile.role} · ${profile.location}`}
        </motion.div>
        <div id="hero-name">
          <KineticText text={profile.name} className={styles.name} delay={0.15} />
        </div>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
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
                Explore selected work <span className="arrow" aria-hidden="true">↓</span>
              </Link>
              <Link to={{ hash: '#contact' }} className="btn btn-ghost">
                Get in touch <span className="arrow" aria-hidden="true">↗</span>
              </Link>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}>
            <Showcase />
          </motion.div>
        </div>
      </section>

      <section id="work" className={`${styles.work} container`} aria-labelledby="work-title">
        <div className={styles.sectionHead}>
          <Reveal>
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title" className={styles.sectionTitle}>
              Designing around real <em>human</em> needs.
            </h2>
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
        <motion.div layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <Marquee items={[...profile.capabilities, ...profile.tools]} label="Capabilities and tools" />

      <section className={`${styles.about} container`} aria-labelledby="about-title">
        <Reveal className={styles.aboutPhoto}>
          <Picture image={profile.photo} fit="cover" ratio="4 / 5" sizes="(min-width: 56rem) 30vw, 80vw" />
        </Reveal>
        <div className={styles.aboutCopy}>
          <Reveal>
            <p className="eyebrow">About</p>
            <h2 id="about-title" className={styles.sectionTitle}>
              Hi, I’m Tracy.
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
          <Reveal>
            <Link to="/about" className="btn btn-ghost">
              More about me <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {profile.testimonials.length > 0 && (
        <section className={`${styles.testimonials} container`} aria-labelledby="kind-words">
          <p id="kind-words" className="eyebrow">Kind words</p>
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
