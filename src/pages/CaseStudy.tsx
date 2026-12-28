import { useMemo, type MouseEvent } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { getProject, keyDecisions, nextProject, readingTime } from '../content/projects';
import { BlockView } from '../components/blocks/Blocks';
import { KineticText } from '../components/KineticText';
import { LightboxProvider } from '../components/Lightbox';
import { Picture } from '../components/Picture';
import { Reveal } from '../components/Reveal';
import { useActiveSection } from '../hooks/useActiveSection';
import { useMeta } from '../hooks/useMeta';
import { scrollToTarget, useLenis } from '../lib/lenis';
import styles from './CaseStudy.module.css';

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getProject(slug);
  useMeta(project?.title, project?.summary);
  const reduced = useReducedMotion();
  const lenis = useLenis();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  const ids = useMemo(() => project?.sections.map((s) => s.id) ?? [], [project]);
  const active = useActiveSection(ids);

  if (!project) return <Navigate to="/not-found" replace />;
  const next = nextProject(project.slug);
  const decisions = keyDecisions(project).slice(0, 3);
  const jump = (e: MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    scrollToTarget(lenis, el);
    history.replaceState(null, '', `#${id}`);
  };

  const meta = [
    { label: 'Role', value: project.role },
    { label: 'Tools', value: project.tools },
    { label: 'Focus', value: project.focus },
    { label: 'Delivered', value: project.deliverables },
  ];

  return (
    <LightboxProvider>
      <div className={styles.page} style={{ ['--project-accent' as string]: project.accent }}>
      <motion.div className={styles.progress} style={{ scaleX: progress }} aria-hidden="true" />

      <header className={`${styles.hero} container`}>
        <Link to={{ pathname: '/', hash: '#work' }} className={styles.back}>
          <span aria-hidden="true">←</span> All work
        </Link>
        <p className="eyebrow">
          {project.tags.join(' · ')} <span className={styles.readTime}>· {readingTime(project)} min read</span>
        </p>
        <KineticText text={project.title} className={styles.title} delay={0} />
        <motion.p
          className={styles.intro}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {project.intro}
        </motion.p>
        <motion.dl
          className={styles.meta}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </motion.dl>
        {decisions.length > 0 && (
          <motion.nav
            className={styles.decisions}
            aria-label="Key decisions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className={styles.decisionsTitle}>Key decisions</p>
            <ol>
              {decisions.map((d) => (
                <li key={d.id}>
                  <a href={`#${d.id}`} onClick={(e) => jump(e, d.id)}>
                    {d.heading}
                  </a>
                </li>
              ))}
            </ol>
          </motion.nav>
        )}
      </header>

      <motion.div
        className={`${styles.heroMedia} container`}
        initial={reduced ? false : { clipPath: 'inset(12% 6% 0% 6% round 2rem)', opacity: 0.4 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 0rem)', opacity: 1 }}
        transition={{ delay: 0.3, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={styles.heroFrame} style={{ background: project.accent }}>
          <Picture image={project.hero} sizes="90vw" priority />
        </div>
      </motion.div>

      <section className={`${styles.tldr} container`} aria-label="Project summary">
        {[
          { k: 'Problem', v: project.tldr.problem },
          { k: 'Approach', v: project.tldr.approach },
          { k: 'Delivered', v: project.tldr.delivered },
          { k: 'Next', v: project.tldr.next },
        ].map((item, i) => (
          <Reveal key={item.k} delay={i * 0.08} className={styles.tldrItem}>
            <p className="eyebrow">{item.k}</p>
            <p>{item.v}</p>
          </Reveal>
        ))}
      </section>

      <div className={`${styles.layout} container`}>
        <nav className={styles.toc} aria-label="On this page">
          <p className={styles.tocTitle}>On this page</p>
          <ol>
            {project.sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? 'true' : undefined}
                  onClick={(e) => jump(e, s.id)}
                >
                  <span className={styles.tocNo}>{String(i + 1).padStart(2, '0')}</span>
                  {s.nav}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.content}>
          {project.sections.map((s) => (
            <section key={s.id} id={s.id} className={styles.section} aria-labelledby={`${s.id}-title`}>
              <Reveal className={styles.sectionHead}>
                {s.kicker && <p className="eyebrow eyebrow-lg">{s.kicker}</p>}
                <h2 id={`${s.id}-title`}>{s.title}</h2>
              </Reveal>
              {s.blocks.map((b, i) => (
                <BlockView key={i} block={b} />
              ))}
            </section>
          ))}
        </div>
      </div>

      <section className={`${styles.next} container`} aria-label="Next project">
        <Link to={`/work/${next.slug}`} className={styles.nextLink} data-cursor="Next">
          <div>
            <p className="eyebrow eyebrow-lg">Next project</p>
            <p className={styles.nextTitle}>
              {next.title}
            </p>
            <p className={styles.nextSummary}>{next.summary}</p>
          </div>
          <div className={styles.nextMedia} style={{ background: next.accent }}>
            <Picture image={next.cover} fit="cover" ratio="4 / 3" sizes="(min-width: 56rem) 35vw, 90vw" />
          </div>
        </Link>
      </section>
      </div>
    </LightboxProvider>
  );
}
