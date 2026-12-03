import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from 'motion/react';

const LenisContext = createContext<Lenis | null>(null);

/** Smooth scrolling, disabled when the visitor prefers reduced motion. */
export function LenisProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;
    const instance = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
    let frame = requestAnimationFrame(function loop(time) {
      instance.raf(time);
      frame = requestAnimationFrame(loop);
    });
    setLenis(instance);
    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      setLenis(null);
    };
  }, [reduced]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

export const useLenis = () => useContext(LenisContext);

/** Scrolls to an element or the top, using Lenis when it is active. */
export function scrollToTarget(lenis: Lenis | null, target: HTMLElement | 0, immediate = false) {
  const offset = target === 0 ? 0 : -80;
  if (lenis) {
    lenis.scrollTo(target, { offset, immediate, duration: 1.1 });
    return;
  }
  if (target === 0) window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' });
  else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: immediate ? 'instant' : 'smooth' });
}
