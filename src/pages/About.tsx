import { profile } from '../content/profile';
import { KineticText } from '../components/KineticText';
import { Picture } from '../components/Picture';
import { Reveal } from '../components/Reveal';
import { Studio } from '../components/Studio';
import { useMeta } from '../hooks/useMeta';
import { trackResumeOpen } from '../lib/analytics';
import styles from './About.module.css';

export default function About() {
  useMeta('About', `${profile.name} is a ${profile.role.toLowerCase()} with a fine arts background, based in ${profile.location}.`);
  return (
    <>
      <header className={`${styles.hero} container`}>
        <div className={styles.heroCopy}>
          <p className="eyebrow eyebrow-lg">About</p>
          <KineticText text="Artist’s eye, product mind." className={styles.title} delay={0.1} />
          {profile.bio.map((p, i) => (
            <Reveal key={i} delay={0.3 + i * 0.1}>
              <p className={styles.lead}>{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.5} className={styles.ctas}>
            <a className="btn btn-primary" href={profile.resumeUrl} target="_blank" rel="noreferrer" onClick={() => trackResumeOpen('about')}>
              View resume
              <span className="visually-hidden"> (PDF, opens in a new tab)</span>
            </a>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
              Email Tracy
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.2} className={styles.photo}>
          <Picture image={profile.aboutPhoto} fit="cover" ratio="4 / 5" sizes="(min-width: 56rem) 35vw, 90vw" priority />
        </Reveal>
      </header>

      <section className={`${styles.section} container`} aria-labelledby="canvas-title">
        <Reveal>
          <h2 id="canvas-title" className={styles.h2}>From canvas to product</h2>
          <p className={styles.sectionLead}>What painting taught me, and where it shows up in my design work.</p>
        </Reveal>
        <ol className={styles.translations}>
          {profile.translations.map((t, i) => (
            <Reveal as="li" key={t.art} delay={i * 0.08}>
              <p className={styles.pair}>
                <span className={styles.art}>{t.art}</span>
                <span className={styles.arrow} aria-hidden="true">→</span>
                <span className="visually-hidden"> becomes </span>
                <span className={styles.product}>{t.product}</span>
              </p>
              <p className={styles.muted}>{t.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <Studio />

      <section className={`${styles.section} container`} aria-labelledby="now-title">
        <Reveal className={styles.now}>
          <h2 id="now-title" className={styles.h2}>Now</h2>
          <ul>
            {(profile.availability ? [profile.availability, ...profile.now] : profile.now).map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </Reveal>
      </section>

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
          <h3 className={styles.chipGroup}>Core strengths</h3>
          <ul className={`${styles.chips} ${styles.core}`}>
            {profile.capabilities.core.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <h3 className={styles.chipGroup}>Also</h3>
          <ul className={styles.chips}>
            {profile.capabilities.also.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className={styles.h2}>Tools</h2>
          <h3 className={styles.chipGroup}>Daily</h3>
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
                  {c.title}
                </a>
              ) : (
                <span>{c.title}</span>
              )}
              {c.issuer && <span className={styles.muted}>{c.issuer}</span>}
            </Reveal>
          ))}
        </ul>
      </section>

      <section className={`${styles.section} container`} aria-labelledby="events-title">
        <Reveal>
          <h2 id="events-title" className={styles.h2}>Events</h2>
        </Reveal>
        <ul className={styles.certs}>
          {profile.events.map((e, i) => (
            <Reveal as="li" key={e.title} delay={i * 0.05}>
              <span>{e.title}</span>
              {e.detail && <span className={styles.muted}>{e.detail}</span>}
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
