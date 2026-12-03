import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { getMedia, publicUrl } from '../lib/media';
import type { ImageRef } from '../content/types';
import styles from './Picture.module.css';

interface Props {
  image: ImageRef;
  /** `sizes` attribute for responsive selection. */
  sizes?: string;
  /** Load eagerly with high priority (above-the-fold images). */
  priority?: boolean;
  /** `cover` fills a fixed-ratio frame; `contain` (default) keeps the image's own ratio. */
  fit?: 'contain' | 'cover';
  /** Frame aspect ratio when fit="cover", e.g. "4 / 3". */
  ratio?: string;
  className?: string;
}

export function Picture({ image, sizes = '100vw', priority, fit = 'contain', ratio, className }: Props) {
  const entry = getMedia(image.src);
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth) setLoaded(true);
  }, []);

  if (!entry || entry.type === 'video') {
    return <div className={`${styles.frame} ${styles.missing} ${className ?? ''}`} role="img" aria-label={image.alt} />;
  }

  const frameStyle: CSSProperties = {
    aspectRatio: fit === 'cover' && ratio ? ratio : `${entry.w} / ${entry.h}`,
  };
  const common = {
    ref: imgRef,
    alt: image.alt,
    width: entry.w,
    height: entry.h,
    loading: priority ? ('eager' as const) : ('lazy' as const),
    decoding: 'async' as const,
    fetchPriority: priority ? ('high' as const) : undefined,
    onLoad: () => setLoaded(true),
    className: `${styles.img} ${fit === 'cover' ? styles.cover : ''} ${loaded ? styles.loaded : ''}`,
  };

  return (
    <span className={`${styles.frame} ${className ?? ''}`} style={frameStyle}>
      <img className={`${styles.placeholder} ${loaded ? styles.placeholderDone : ''}`} src={entry.placeholder} alt="" aria-hidden="true" />
      {entry.type === 'svg' ? (
        <img {...common} src={publicUrl(entry.file)} />
      ) : (
        <img
          {...common}
          src={publicUrl(entry.srcset[Math.min(1, entry.srcset.length - 1)].file)}
          srcSet={entry.srcset.map((s) => `${publicUrl(s.file)} ${s.w}w`).join(', ')}
          sizes={sizes}
        />
      )}
    </span>
  );
}
