import { useEffect, useId, useRef, useState } from 'react';
import type { Block, ImageRef } from '../../content/types';
import { Picture } from '../Picture';
import { Video } from '../Video';
import { Compare } from '../Compare';
import { Reveal } from '../Reveal';
import { useLightbox } from '../Lightbox';
import { Chart } from './Chart';
import { Journey } from './Journey';
import { Swatches } from './Swatches';
import { Usability } from './Usability';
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

function Gallery({ block }: { block: Extract<Block, { type: 'gallery' }> }) {
  const cols = block.columns ?? 3;
  const limit = block.collapsedAfter;
  const collapsible = limit !== undefined && block.images.length > limit;
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const shown = collapsible && !expanded ? block.images.slice(0, limit) : block.images;
  return (
    <Reveal className={cols >= 3 ? styles.wide : undefined}>
      {block.heading && <h3 className={styles.blockHeading}>{block.heading}</h3>}
      <div id={id} className={styles.gallery} style={{ ['--cols' as string]: cols }}>
        {shown.map((img, i) => (
          // The lightbox always gets the full set, so arrow keys reach every screen.
          <Zoomable key={img.src} images={block.images} index={i} sizes={`(min-width: 64rem) ${Math.round(80 / cols)}vw, 45vw`} />
        ))}
      </div>
      {collapsible && (
        <button type="button" className={styles.more} aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded((e) => !e)}>
          {expanded ? 'Show fewer screens' : `View all ${block.images.length} screens`}
          <span aria-hidden="true" className={styles.moreIcon}>{expanded ? '−' : '+'}</span>
        </button>
      )}
    </Reveal>
  );
}

function Prototype({ block }: { block: Extract<Block, { type: 'prototype' }> }) {
  const [loaded, setLoaded] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  // The load button unmounts, so hand keyboard focus to the prototype.
  useEffect(() => {
    if (loaded) frame.current?.focus();
  }, [loaded]);
  const embed = new URL(block.url);
  embed.hostname = 'embed.figma.com';
  embed.searchParams.set('embed-host', 'share');
  return (
    <Reveal className={styles.stack}>
      {block.heading && <h3>{block.heading}</h3>}
      <div className={styles.prototype}>
        {loaded ? (
          <iframe ref={frame} src={embed.href} title={block.title} allowFullScreen />
        ) : (
          <>
            {block.poster && <Picture image={block.poster} fit="cover" sizes="(min-width: 64rem) 60vw, 90vw" />}
            <button type="button" className="btn btn-primary" onClick={() => setLoaded(true)}>
              Load interactive prototype
            </button>
          </>
        )}
      </div>
      <p>
        <a href={block.url} target="_blank" rel="noreferrer">
          Open in Figma<span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </p>
    </Reveal>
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
    case 'gallery':
      return <Gallery block={block} />;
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
            {'screens' in block.media ? (
              <div className={styles.screens}>
                {block.media.screens.map((s, i, all) => (
                  <Zoomable key={s.src} images={all} index={i} sizes="(min-width: 64rem) 18vw, 45vw" />
                ))}
              </div>
            ) : 'image' in block.media ? (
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
    case 'insight':
      return (
        <Reveal>
          {block.heading && <h3 className={styles.blockHeading}>{block.heading}</h3>}
          <ol className={styles.insights}>
            {block.items.map((item) => (
              <li key={item.insight}>
                <p className={styles.insightLabel}>Found</p>
                <p className={styles.insightText}>{item.insight}</p>
                <span className={styles.insightArrow} aria-hidden="true">↓</span>
                <p className={styles.insightLabel}>So I designed</p>
                <p className={styles.implication}>{item.implication}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      );
    case 'decision':
      return (
        <Reveal>
          <article id={block.id} className={styles.decision} aria-labelledby={`${block.id}-title`}>
            <p className="eyebrow">Design decision</p>
            <h3 id={`${block.id}-title`}>{block.heading}</h3>
            <dl className={styles.decisionGrid}>
              <div>
                <dt>Chose</dt>
                <dd className={styles.chose}>{block.chose}</dd>
              </div>
              <div>
                <dt>Over</dt>
                {block.alternatives.map((a) => (
                  <dd key={a} className={styles.alternative}>
                    {a}
                  </dd>
                ))}
              </div>
              <div className={styles.why}>
                <dt>Why</dt>
                <dd>{block.why}</dd>
              </div>
            </dl>
          </article>
        </Reveal>
      );
    case 'chart':
      return <Chart block={block} />;
    case 'journey':
      return <Journey block={block} />;
    case 'swatches':
      return <Swatches block={block} />;
    case 'usability':
      return <Usability block={block} />;
    case 'prototype':
      return <Prototype block={block} />;
    case 'measure':
      return (
        <Reveal className={styles.measure}>
          {block.heading && <h3 className={styles.blockHeading}>{block.heading}</h3>}
          {block.intro && <p className={styles.measureIntro}>{block.intro}</p>}
          <ol className={styles.metrics}>
            {block.items.map((item, i) => (
              <li key={item.metric}>
                <span className={styles.metricNo} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h4>{item.metric}</h4>
                  <p>{item.why}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      );
  }
}
