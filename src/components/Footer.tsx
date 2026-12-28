import { useState } from 'react';
import { profile } from '../content/profile';
import { Reveal } from './Reveal';
import { trackResumeOpen } from '../lib/analytics';
import styles from './Footer.module.css';

/** Decorative icons, keyed by the social link's label. */
const icons: Record<string, React.ReactNode> = {
  LinkedIn: (
    <path fill="currentColor" d="M4 9h3.5v11H4zM5.75 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.3v1.6c.6-1 1.9-1.9 3.7-1.9 2.9 0 3.5 1.9 3.5 4.5V20H17v-6c0-1.4-.2-2.5-1.7-2.5s-1.8 1.1-1.8 2.6V20H10z" />
  ),
  Behance: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M3 6h4.5a3 3 0 0 1 0 6H3zM3 12h5a3 3 0 0 1 0 6H3z" />
      <path d="M14 14h7a3.5 4 0 1 0-.9 2.9M15 7h5" />
    </g>
  ),
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.5" />
    </g>
  ),
};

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
        <p className="eyebrow eyebrow-lg">Contact</p>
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
                <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
                  {icons[s.label]}
                </svg>
                <strong>{s.label}</strong>
                <span className={styles.handle}>{s.handle}</span>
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
