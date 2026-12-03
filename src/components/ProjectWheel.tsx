import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Link } from 'react-router';
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from 'motion/react';
import type { Project } from '../content/types';
import { Picture } from './Picture';
import styles from './ProjectWheel.module.css';

/** Degrees between neighbouring cards on the wheel. */
const STEP = 18;
const AUTOPLAY_MS = 3200;

/** Wraps n into the range [-size / 2, size / 2). */
const wrap = (n: number, size: number) => ((((n + size / 2) % size) + size) % size) - size / 2;
const mod = (n: number, size: number) => ((n % size) + size) % size;

interface CardProps {
  project: Project;
  slot: number;
  slots: number;
  position: MotionValue<number>;
  /** Repeat copy that only exists to keep the wheel full; hidden from assistive tech. */
  duplicate: boolean;
  onFocus: () => void;
}

function WheelCard({ project, slot, slots, position, duplicate, onFocus }: CardProps) {
  const offset = useTransform(position, (p) => wrap(slot - p, slots));
  const rotate = useTransform(offset, (d) => d * STEP);
  const opacity = useTransform(offset, (d) => Math.max(0, Math.min(1, 3.4 - Math.abs(d))));
  const zIndex = useTransform(offset, (d) => 10 - Math.round(Math.abs(d)));
  return (
    <motion.li className={styles.card} style={{ rotate, opacity, zIndex }} aria-hidden={duplicate || undefined}>
      <Link
        to={`/work/${project.slug}`}
        className={styles.link}
        style={{ background: project.accent }}
        tabIndex={duplicate ? -1 : undefined}
        draggable={false}
        onFocus={(e) => e.currentTarget.matches(':focus-visible') && onFocus()}
        aria-label={project.title}
        data-cursor="View"
      >
        <Picture image={project.cover} fit="cover" ratio="1 / 1" sizes="22rem" priority={slot === 0} />
      </Link>
    </motion.li>
  );
}

/**
 * A curved, draggable wheel of project covers. Turns by drag, sideways trackpad
 * swipe, arrow keys or buttons; auto-turns until paused, hovered or focused.
 */
export function ProjectWheel({ projects }: { projects: Project[] }) {
  const reduced = useReducedMotion();
  const count = projects.length;
  // Two copies, so cards only wrap around well out of view.
  const slots = count * 2;
  const position = useMotionValue(0);
  const target = useRef(0);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; from: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);

  useMotionValueEvent(position, 'change', (p) => setActive(mod(Math.round(p), count)));

  const turnTo = useCallback(
    (next: number) => {
      target.current = next;
      if (reduced) position.set(next);
      else animate(position, next, { type: 'spring', stiffness: 90, damping: 18 });
    },
    [position, reduced],
  );
  const turnBy = (d: number) => turnTo(Math.round(target.current) + d);

  const autoplay = playing && !held && !reduced;
  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(() => turnBy(1), AUTOPLAY_MS);
    return () => clearInterval(t);
  });

  // Sideways swipes turn the wheel; vertical scrolling is left to the page.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let settle: ReturnType<typeof setTimeout>;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      position.stop();
      position.set(position.get() + e.deltaX / 320);
      target.current = position.get();
      clearTimeout(settle);
      settle = setTimeout(() => turnTo(Math.round(position.get())), 140);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      clearTimeout(settle);
    };
  }, [position, turnTo]);

  const cardWidth = () => stage.current?.querySelector('li')?.offsetWidth ?? 240;

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    position.stop();
    suppressClick.current = false;
    drag.current = { x: e.clientX, from: position.get(), moved: false };
  };
  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) < 6) return;
    if (!d.moved) {
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    position.set(d.from - dx / (cardWidth() * 1.1));
  };
  const endDrag = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    suppressClick.current = d.moved;
    turnTo(Math.round(position.get()));
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    turnBy(e.key === 'ArrowRight' ? 1 : -1);
  };

  const current = projects[active];

  return (
    <div
      className={styles.wheel}
      role="group"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
    >
      <div
        ref={stage}
        className={styles.stage}
        data-cursor="Drag"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => {
          if (!suppressClick.current) return;
          suppressClick.current = false;
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <ul className={styles.ring}>
          {Array.from({ length: slots }, (_, slot) => (
            <WheelCard
              key={slot}
              project={projects[slot % count]}
              slot={slot}
              slots={slots}
              position={position}
              duplicate={slot >= count}
              onFocus={() => turnTo(position.get() + wrap(slot - position.get(), slots))}
            />
          ))}
        </ul>
      </div>

      <div className={styles.controls}>
        <button type="button" className={styles.round} onClick={() => turnBy(-1)} aria-label="Previous project">
          ←
        </button>
        <Link to={`/work/${current.slug}`} className={styles.title}>
          {current.title}
        </Link>
        <button type="button" className={styles.round} onClick={() => turnBy(1)} aria-label="Next project">
          →
        </button>
        {!reduced && (
          <button
            type="button"
            className={styles.round}
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause rotation' : 'Start rotation'}
          >
            {playing ? '❚❚' : '▶'}
          </button>
        )}
      </div>
    </div>
  );
}
