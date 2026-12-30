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
  | {
      type: 'gallery';
      heading?: string;
      images: ImageRef[];
      columns?: 1 | 2 | 3 | 4;
      /** Show only the first N images until the reader expands the gallery. */
      collapsedAfter?: number;
    }
  | { type: 'video'; video: VideoRef; heading?: string; body?: string[] }
  | {
      type: 'split';
      heading?: string;
      kicker?: string;
      body: string[];
      /** `screens` shows one or two phone screens side by side at a readable size. */
      media: { image: ImageRef } | { video: VideoRef } | { screens: ImageRef[] };
      reverse?: boolean;
    }
  | { type: 'list'; heading?: string; items: { title: string; body: string }[] }
  | { type: 'compare'; heading?: string; before: ImageRef; after: ImageRef }
  /** Research insight → design implication pairs. */
  | { type: 'insight'; heading?: string; items: { insight: string; implication: string }[] }
  /**
   * A design decision: what was chosen, the options it was weighed against and why.
   * Only use alternatives and reasoning that are true to the project.
   */
  | { type: 'decision'; id: string; heading: string; chose: string; alternatives: string[]; why: string }
  /** How the design would be validated: metrics and targets, never claimed results. */
  | { type: 'measure'; heading?: string; intro?: string; items: { metric: string; why: string }[] }
  /** Results of usability sessions that were actually run. Never fill with sample or estimated data. */
  | {
      type: 'usability';
      heading?: string;
      summary: string;
      /** When the sessions were run, e.g. "January 2027". */
      date: string;
      participants: { id: string; profile: string }[];
      methods: { name: string; detail: string }[];
      /** `success` of `total` participants finished unaided. `seq` is the 1–7 ease rating. */
      tasks: { task: string; success: number; total: number; medianSeconds?: number; seq?: number }[];
      /** System Usability Scale, 0–100, averaged over `n` participants. */
      sus?: { score: number; n: number };
      findings: { found: string; changed: string; image?: ImageRef }[];
    }
  /** Survey result as labeled bars. Only use figures stated in the source; explain gaps in `note`. */
  | { type: 'chart'; heading: string; intro?: string; items: { label: string; percent: number }[]; note?: string }
  /** A persona's journey as a delivery route: pick a stop to see that stage. */
  | {
      type: 'journey';
      heading: string;
      intro?: string;
      stops: { name: string; action: string; tasks: string[]; feeling: string; opportunity: string }[];
      /** Decorative figure that moves along the route: at the first stop, on the way, and at the last. */
      runner: { start: string; moving: string; end: string };
    }
  /** Color palette, grouped by role. */
  | { type: 'swatches'; heading?: string; groups: { name: string; colors: { name: string; hex: string; use?: string }[] }[] }
  /** Clickable Figma prototype. `url` is the share link (figma.com/proto/...), viewable by anyone with it. */
  | { type: 'prototype'; heading?: string; url: string; title: string; poster?: ImageRef };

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
  /** Card / accent background color. */
  accent: string;
  role: string;
  tools: string;
  focus: string;
  /** Honest deliverables line (no unmeasured outcome claims). */
  deliverables: string;
  /** `delivered` is what was made; `next` is the validation plan. No unmeasured outcomes. */
  tldr: { problem: string; approach: string; delivered: string; next: string };
  /** One-line challenge shown in the home page work index. */
  challenge: string;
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
  /** What painting taught → how it shows up in product work. */
  translations: { art: string; product: string; body: string }[];
  /** Kaleidoscope / studio artwork shown on Home and About. */
  studio: { video: VideoRef; title: string; body: string; caption: string };
  /** What Tracy is focused on now (About page). */
  now: string[];
  intro: string;
  bio: string[];
  process: { title: string; body: string }[];
  capabilities: { core: string[]; also: string[] };
  tools: string[];
  education: { years: string; degree: string; school: string; place: string }[];
  certifications: { title: string; issuer?: string; url?: string }[];
  /** Events attended or shown at. `detail` is venue and date, only when known. */
  events: { title: string; detail?: string }[];
  experience: { years: string; title: string; org: string; body?: string }[];
  testimonials: { quote: string; name: string; title: string }[];
  socials: { label: string; url: string; handle: string }[];
  /** Short line under the contact headline. */
  contactNote: string;
}
