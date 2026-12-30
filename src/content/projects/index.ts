import type { Category, Project } from '../types';
import { boxfox } from './boxfox';
import { brewblitz } from './brewblitz';
import { friendlyFeathers } from './friendly-feathers';
import { ruinenlust } from './ruinenlust';
import { sunflowerSweets } from './sunflower-sweets';

/** Display order on the home page. */
export const projects: Project[] = [boxfox, brewblitz, friendlyFeathers, ruinenlust, sunflowerSweets];

export const getProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);

export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

/** Every string of prose in a project, used for the reading-time estimate. */
const projectText = (p: Project): string[] => [
  p.intro,
  ...Object.values(p.tldr),
  ...p.sections.flatMap((s) => [
    s.title,
    ...s.blocks.flatMap((b): string[] => {
      switch (b.type) {
        case 'text':
        case 'split':
          return [b.heading ?? '', ...b.body];
        case 'video':
          return [b.heading ?? '', ...(b.body ?? [])];
        case 'list':
          return b.items.flatMap((i) => [i.title, i.body]);
        case 'insight':
          return b.items.flatMap((i) => [i.insight, i.implication]);
        case 'decision':
          return [b.heading, b.chose, ...b.alternatives, b.why];
        case 'measure':
          return [b.intro ?? '', ...b.items.flatMap((i) => [i.metric, i.why])];
        case 'chart':
          return [b.heading, b.intro ?? '', ...b.items.map((i) => i.label), b.note ?? ''];
        case 'journey':
          return [b.heading, b.intro ?? '', ...b.stops.flatMap((s) => [s.name, s.action, ...s.tasks, s.feeling, s.opportunity])];
        case 'swatches':
          return b.groups.flatMap((g) => g.colors.flatMap((c) => [c.name, c.use ?? '']));
        case 'usability':
          return [
            b.summary,
            ...b.methods.flatMap((m) => [m.name, m.detail]),
            ...b.tasks.map((t) => t.task),
            ...b.findings.flatMap((f) => [f.found, f.changed]),
          ];
        default:
          return [];
      }
    }),
  ]),
];

/** Minutes to read, at about 220 words per minute plus a little time per image. */
export const readingTime = (p: Project) => {
  const words = projectText(p).join(' ').split(/\s+/).filter(Boolean).length;
  const images = p.sections.flatMap((s) => s.blocks).filter((b) => b.type !== 'text').length;
  return Math.max(1, Math.round(words / 220 + images * 0.15));
};

/** The decision blocks of a project, in order, for the "Key decisions" strip. */
export const keyDecisions = (p: Project) =>
  p.sections.flatMap((s) => s.blocks).flatMap((b) => (b.type === 'decision' ? [{ id: b.id, heading: b.heading }] : []));

export const filters: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'apps', label: 'Apps' },
  { id: 'websites', label: 'Websites' },
  { id: 'brand', label: 'Brand identity' },
  { id: 'research', label: 'Research' },
];
