import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { profile } from '../content/profile';
import { getMedia, publicUrl } from '../lib/media';
import { useLenis } from '../lib/lenis';
import { ThemeToggle } from './ThemeToggle';
import { trackResumeOpen } from '../lib/analytics';
import styles from './Nav.module.css';

const linkedin = profile.socials.find((s) => s.label === 'LinkedIn')!;

export function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const lenis = useLenis();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > prev && y > 240 && !open);
  });

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, lenis]);

  const photo = getMedia(profile.photo.src);
  const photoSrc = photo && photo.type === 'image' ? publicUrl(photo.srcset[0].file) : undefined;

  const links = (
    <>
      <li><NavLink to="/" end>Home</NavLink></li>
      <li><Link to={{ pathname: '/', hash: '#work' }}>Works</Link></li>
      <li><NavLink to="/about">About</NavLink></li>
      <li><a href={profile.resumeUrl} target="_blank" rel="noreferrer" onClick={() => trackResumeOpen('nav')}>Resume<span className="visually-hidden"> (PDF, opens in a new tab)</span></a></li>
      <li><a href={linkedin.url} target="_blank" rel="noreferrer">LinkedIn<span className="visually-hidden"> (opens in a new tab)</span></a></li>
      <li><Link to={{ pathname: location.pathname, hash: '#contact' }} className={styles.contact}>Contact</Link></li>
    </>
  );

  return (
    <motion.header
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
      animate={{ y: hidden ? '-110%' : '0%' }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className={styles.nav} aria-label="Main">
        <Link to="/" className={styles.brand} aria-label={`${profile.name}, home`}>
          {photoSrc && <img src={photoSrc} alt="" width={40} height={40} className={styles.avatar} />}
          <span className={styles.brandText}>
            <strong>{profile.name}</strong>
            <span>{profile.role}</span>
          </span>
        </Link>
        <ul className={styles.links}>{links}</ul>
        <div className={styles.actions}>
          <ThemeToggle className={styles.theme} />
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
            <span className={`${styles.burger} ${open ? styles.burgerOpen : ''}`} aria-hidden="true" />
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className={styles.sheet}
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className={styles.sheetLinks}>{links}</ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
