import type { Block, ImageRef } from '../../content/types';
import { Picture } from '../Picture';
import { Video } from '../Video';
import { Compare } from '../Compare';
import { Reveal } from '../Reveal';
import { useLightbox } from '../Lightbox';
import styles from './Blocks.module.css';

function Zoomable({ images, index, sizes, className }: { images: ImageRef[]; index: number; sizes: string; className?: string }) {
  const open = useLightbox();
  const image = images[index];
  return (
    <figure className={`${styles.figure} ${className ?? ''}`}>
      <button type="button" className={styles.zoom} onClick={() => open(images, index)} data-cursor="Zoom">
        <Picture image={image} sizes={sizes} />
        <span className="visually-hidden">Enlarge image: {image.alt}</span>
      </button>
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}

function Text({ heading, kicker, body }: { heading?: string; kicker?: string; body: string[] }) {
  return (
    <div className={styles.text}>
      {kicker && <p className="eyebrow">{kicker}</p>}
      {heading && <h3>{heading}</h3>}
      {body.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'text':
      return (
        <Reveal>
          <Text {...block} />
        </Reveal>
      );
    case 'image':
      return (
        <Reveal className={block.wide ? styles.wide : undefined}>
          <Zoomable images={[block.image]} index={0} sizes={block.wide ? '90vw' : '(min-width: 64rem) 60vw, 90vw'} />
        </Reveal>
      );
    case 'gallery': {
      const cols = block.columns ?? 3;
      return (
        <Reveal className={cols >= 3 ? styles.wide : undefined}>
          {block.heading && <h3 className={styles.blockHeading}>{block.heading}</h3>}
          <div className={styles.gallery} style={{ ['--cols' as string]: cols }}>
            {block.images.map((img, i) => (
              <Zoomable key={img.src} images={block.images} index={i} sizes={`(min-width: 64rem) ${Math.round(80 / cols)}vw, 45vw`} />
            ))}
          </div>
        </Reveal>
      );
    }
    case 'video':
      return (
        <Reveal className={styles.stack}>
          {(block.heading || block.body) && <Text heading={block.heading} body={block.body ?? []} />}
          <figure className={styles.figure}>
            <Video src={block.video.src} label={block.video.label} className={styles.media} />
            {block.video.caption && <figcaption>{block.video.caption}</figcaption>}
          </figure>
        </Reveal>
      );
    case 'split':
      return (
        <Reveal className={`${styles.split} ${block.reverse ? styles.reverse : ''}`}>
          <Text heading={block.heading} kicker={block.kicker} body={block.body} />
          <div className={styles.splitMedia}>
            {'image' in block.media ? (
              <Zoomable images={[block.media.image]} index={0} sizes="(min-width: 64rem) 40vw, 90vw" />
            ) : (
              <Video src={block.media.video.src} label={block.media.video.label} className={styles.media} />
            )}
          </div>
        </Reveal>
      );
    case 'list':
      return (
        <Reveal>
          {block.heading && <h3 className={styles.blockHeading}>{block.heading}</h3>}
          <ol className={styles.list}>
            {block.items.map((item) => (
              <li key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      );
    case 'compare':
      return (
        <Reveal>
          {block.heading && <h3 className={styles.blockHeading}>{block.heading}</h3>}
          <Compare before={block.before} after={block.after} />
        </Reveal>
      );
  }
}
