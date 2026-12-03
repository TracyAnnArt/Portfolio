import { profile } from '../content/profile';
import { KineticText } from '../components/KineticText';
import { Picture } from '../components/Picture';
import { Reveal } from '../components/Reveal';
import { useMeta } from '../hooks/useMeta';
import styles from './About.module.css';

export default function About() {
  useMeta('About', `${profile.name} is a ${profile.role.toLowerCase()} with a fine arts background, based in ${profile.location}.`);
  return (
    <>
      <header className={`${styles.hero} container`}>
        <div className={styles.heroCopy}>
          <p className="eyebrow">About</p>
          <KineticText text="Artist’s eye, product mind." className={styles.title} delay={0.1} />
          {profile.bio.map((p, i) => (
            <Reveal key={i} delay={0.3 + i * 0.1}>
              <p className={styles.lead}>{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.5} className={styles.ctas}>
            <a className="btn btn-primary" href={profile.resumeUrl} target="_blank" rel="noreferrer">
              View resume <span className="arrow" aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
              Email Tracy <span className="arrow" aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.2} className={styles.photo}>
          <Picture image={profile.photo} fit="cover" ratio="4 / 5" sizes="(min-width: 56rem) 35vw, 90vw" priority />
        </Reveal>
      </header>

      <section className={`${styles.section} container`} aria-labelledby="how-title">
        <Reveal>
          <h2 id="how-title" className={styles.h2}>How I work</h2>
        </Reveal>
        <ol className={styles.process}>
          {profile.process.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.08}>
              <span className={styles.no}>{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className={`${styles.section} ${styles.twoCol} container`} aria-label="Skills and tools">
        <Reveal>
          <h2 className={styles.h2}>Capabilities</h2>
          <ul className={styles.chips}>
            {profile.capabilities.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className={styles.h2}>Tools</h2>
          <ul className={styles.chips}>
            {profile.tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      {profile.experience.length > 0 && (
        <section className={`${styles.section} container`} aria-labelledby="exp-title">
          <Reveal>
            <h2 id="exp-title" className={styles.h2}>Experience</h2>
          </Reveal>
          <ol className={styles.timeline}>
            {profile.experience.map((e) => (
              <Reveal as="li" key={`${e.title}-${e.years}`}>
                <span className={styles.years}>{e.years}</span>
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.org}</p>
                  {e.body && <p className={styles.muted}>{e.body}</p>}
                </div>
              </Reveal>
            ))}
          </ol>
        </section>
      )}

      <section className={`${styles.section} container`} aria-labelledby="edu-title">
        <Reveal>
          <h2 id="edu-title" className={styles.h2}>Education</h2>
        </Reveal>
        <ol className={styles.timeline}>
          {profile.education.map((e) => (
            <Reveal as="li" key={e.degree}>
              <span className={styles.years}>{e.years}</span>
              <div>
                <h3>{e.degree}</h3>
                <p>{e.school}</p>
                <p className={styles.muted}>{e.place}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className={`${styles.section} container`} aria-labelledby="cert-title">
        <Reveal>
          <h2 id="cert-title" className={styles.h2}>Certifications <span className={styles.muted}>2023 – 2025</span></h2>
        </Reveal>
        <ul className={styles.certs}>
          {profile.certifications.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.05}>
              {c.url ? (
                <a href={c.url} target="_blank" rel="noreferrer">
                  {c.title} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span>{c.title}</span>
              )}
              {c.issuer && <span className={styles.muted}>{c.issuer}</span>}
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
