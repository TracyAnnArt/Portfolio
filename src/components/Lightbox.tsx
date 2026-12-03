import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { ImageRef } from '../content/types';
import { useLenis } from '../lib/lenis';
import { Picture } from './Picture';
import styles from './Lightbox.module.css';

type Open = (images: ImageRef[], index: number) => void;
const LightboxContext = createContext<Open>(() => {});
export const useLightbox = () => useContext(LightboxContext);

/** Full-screen image viewer built on <dialog> (focus trap + Esc for free). */
export function LightboxProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const [state, setState] = useState<{ images: ImageRef[]; index: number } | null>(null);

  const open = useCallback<Open>((images, index) => setState({ images, index }), []);
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback(
    (d: number) => setState((s) => (s ? { ...s, index: (s.index + d + s.images.length) % s.images.length } : s)),
    [],
  );

  useEffect(() => {
    if (state && !dialog.current?.open) {
      dialog.current?.showModal();
      lenis?.stop();
    }
  }, [state, lenis]);

  useEffect(() => {
    if (!state) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state, step]);

  const current = state?.images[state.index];
  const many = (state?.images.length ?? 0) > 1;

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Image viewer"
        onClose={() => {
          setState(null);
          lenis?.start();
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {current && (
          <div className={styles.inner}>
            <figure className={styles.figure}>
              <Picture key={current.src} image={current} sizes="100vw" priority className={styles.picture} />
              <figcaption className={styles.caption}>
                {current.caption ?? current.alt}
                {many && (
                  <span className={styles.count}>
                    {state!.index + 1} / {state!.images.length}
                  </span>
                )}
              </figcaption>
            </figure>
            {many && (
              <>
                <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={() => step(-1)} aria-label="Previous image">
                  ←
                </button>
                <button type="button" className={`${styles.nav} ${styles.next}`} onClick={() => step(1)} aria-label="Next image">
                  →
                </button>
              </>
            )}
            <button type="button" className={styles.close} onClick={close} aria-label="Close image viewer" autoFocus>
              ✕
            </button>
          </div>
        )}
      </dialog>
    </LightboxContext.Provider>
  );
}
