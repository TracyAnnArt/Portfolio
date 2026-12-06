import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { getMedia, publicUrl } from '../lib/media';
import styles from './Video.module.css';

interface Props {
  src: string;
  label: string;
  className?: string;
  /** Optional class for an inner frame around just the <video> (for masks/crops that must not clip the button). */
  frameClassName?: string;
}

/** Muted looping video that only plays while on screen. Respects reduced motion. */
export function Video({ src, label, className, frameClassName }: Props) {
  const entry = getMedia(src);
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(!!reduced);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (inView && !paused) el.play().catch(() => setPaused(true));
    else el.pause();
  }, [inView, paused]);

  if (!entry || entry.type !== 'video') {
    return <div className={`${styles.wrap} ${styles.missing} ${className ?? ''}`} role="img" aria-label={label} />;
  }

  // Without a poster, "#t=0.1" makes browsers show the first frame.
  const url = publicUrl(entry.file) + (entry.poster ? '' : '#t=0.1');

  const player = (
    <video
      ref={ref}
      className={styles.video}
      muted
      loop
      playsInline
      preload={entry.poster ? 'none' : 'metadata'}
      poster={entry.poster ? publicUrl(entry.poster) : undefined}
      aria-label={label}
      width={entry.w}
      height={entry.h}
    >
      <source src={url} type={entry.mime ?? 'video/mp4'} />
    </video>
  );

  return (
    <div className={`${styles.wrap} ${className ?? ''}`}>
      {frameClassName ? <div className={frameClassName}>{player}</div> : player}
      <button
          type="button"
          className={styles.toggle}
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? `Play video: ${label}` : `Pause video: ${label}`}
        >
          {paused ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" /></svg>
          )}
        </button>
    </div>
  );
}
