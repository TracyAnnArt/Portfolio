/**
 * Content model for the portfolio.
 *
 * Media paths are written relative to the repo's `img/` folder
 * (e.g. 'brewblitz/BrewBlitz Site map.png'). `npm run media` scans the
 * content files for these strings, optimizes each file into `public/media/`
 * and records it in `media-manifest.json`, which <Picture> and <Video> read.
 */

export type Category = 'apps' | 'websites' | 'brand' | 'research';

export interface ImageRef {
  src: string;
  alt: string;
  caption?: string;
}

export interface VideoRef {
  src: string;
  /** Short description for screen readers and the caption. */
  label: string;
  caption?: string;
}

export type Block =
  | { type: 'text'; heading?: string; kicker?: string; body: string[] }
  | { type: 'image'; image: ImageRef; wide?: boolean }
  | { type: 'gallery'; heading?: string; images: ImageRef[]; columns?: 1 | 2 | 3 | 4 }
  | { type: 'video'; video: VideoRef; heading?: string; body?: string[] }
  | {
      type: 'split';
      heading?: string;
      kicker?: string;
      body: string[];
      media: { image: ImageRef } | { video: VideoRef };
      reverse?: boolean;
    }
  | { type: 'list'; heading?: string; items: { title: string; body: string }[] }
  | { type: 'compare'; heading?: string; before: ImageRef; after: ImageRef };

export interface Section {
  id: string;
  /** Label used in the sticky table of contents. */
  nav: string;
  title: string;
  kicker?: string;
  blocks: Block[];
}

export interface Project {
  slug: string;
  title: string;
  /** e.g. "Mobile product · UX/UI · Prototype" */
  tags: string[];
  categories: Category[];
  /** One-sentence summary for cards. */
  summary: string;
  /** Longer intro for the case-study hero. */
  intro: string;
  cover: ImageRef;
  hero: ImageRef;
  /** Card / accent background colour. */
  accent: string;
  role: string;
  tools: string;
  focus: string;
  /** Honest deliverables line (no unmeasured outcome claims). */
  deliverables: string;
  tldr: { problem: string; approach: string; result: string };
  sections: Section[];
  /** Label for the card CTA. */
  cta?: string;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  availability: string;
  email: string;
  resumeUrl: string;
  /** Small round avatar in the navigation. */
  photo: ImageRef;
  /** Main photo on the About page. */
  aboutPhoto: ImageRef;
  /** Larger portrait shown on the home page, just before the About section. */
  portrait: ImageRef;
  eyebrow: string;
  headline: string;
  intro: string;
  bio: string[];
  process: { title: string; body: string }[];
  capabilities: string[];
  tools: string[];
  education: { years: string; degree: string; school: string; place: string }[];
  certifications: { title: string; issuer?: string; url?: string }[];
  experience: { years: string; title: string; org: string; body?: string }[];
  testimonials: { quote: string; name: string; title: string }[];
  socials: { label: string; url: string; handle: string }[];
}
