import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import { scrollToTarget, useLenis } from '../lib/lenis';

/**
 * Wraps each route: fade/lift transition, scroll reset on navigation,
 * and smooth scrolling to #hash targets (also when only the hash changes).
 */
export function Page({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const lenis = useLenis();
  const { hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      scrollToTarget(lenis, 0, true);
      return;
    }
    // Wait a frame so the page content is laid out before measuring.
    const id = requestAnimationFrame(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) scrollToTarget(lenis, el);
    });
    return () => cancelAnimationFrame(id);
  }, [hash, key]);

  return (
    <motion.main
      id="main"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  );
}
