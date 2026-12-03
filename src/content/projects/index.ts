import type { Category, Project } from '../types';
import { brewblitz } from './brewblitz';
import { friendlyFeathers } from './friendly-feathers';
import { ruinenlust } from './ruinenlust';
import { sunflowerSweets } from './sunflower-sweets';

/** Display order on the home page. */
export const projects: Project[] = [brewblitz, friendlyFeathers, ruinenlust, sunflowerSweets];

export const getProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);

export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

export const filters: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'apps', label: 'Apps' },
  { id: 'websites', label: 'Websites' },
  { id: 'brand', label: 'Brand identity' },
  { id: 'research', label: 'Research' },
];
