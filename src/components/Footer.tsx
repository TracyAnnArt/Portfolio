import { useState } from 'react';
import { profile } from '../content/profile';
import { Reveal } from './Reveal';
import { trackResumeOpen } from '../lib/analytics';
import styles from './Footer.module.css';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" className={`${styles.footer} container`}>
      <Reveal>
        <p className="eyebrow">Contact</p>
        <h2 className={styles.title}>
          Let’s make something <em>clear, useful</em> &amp; human.
        </h2>
        <p className={styles.note}>{profile.contactNote}</p>
      </Reveal>

      <Reveal delay={0.1} className={styles.actions}>
        <button type="button" className={styles.email} onClick={copy} data-cursor={copied ? 'Copied' : 'Copy'}>
          <span>{profile.email}</span>
          <span className={styles.copyHint} aria-live="polite">
            {copied ? 'Copied to clipboard ✓' : 'Click to copy'}
          </span>
        </button>
        <div className={styles.buttons}>
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>
            Email Tracy
          </a>
          <a className="btn btn-ghost" href={profile.resumeUrl} target="_blank" rel="noreferrer" onClick={() => trackResumeOpen('footer')}>
            View resume
            <span className="visually-hidden"> (PDF, opens in a new tab)</span>
          </a>
        </div>
      </Reveal>

      <div className={styles.bottom}>
        <ul className={styles.socials}>
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noreferrer">
                <strong>{s.label}</strong>
                <span>{s.handle}</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.copyright}>
          © {new Date().getFullYear()} {profile.name}. All rights reserved. · {profile.location}
        </p>
      </div>
    </footer>
  );
}
