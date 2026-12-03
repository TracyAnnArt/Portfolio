import type { ImageRef } from './types';

/** Turns "brewblitz/lowfi/Log in Lowfi-1.svg" into "Log in". */
export function screenName(path: string): string {
  const base = path.split('/').pop() ?? path;
  return base
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/\b(lowfi|low-fi|hifi|hi-fi)\b/gi, '')
    .replace(/[_]+/g, ' ')
    .replace(/[-–]\s*\d+\s*$/g, '')
    .replace(/\s*-\s*$/g, '')
    .replace(/^\s*-\s*/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** Builds alt text for a set of screens from their filenames. Write full paths so `npm run media` can find them. */
export function screens(label: string, paths: string[]): ImageRef[] {
  return paths.map((src) => ({ src, alt: `${label}: ${screenName(src)} screen`, caption: screenName(src) }));
}
