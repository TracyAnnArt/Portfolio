import manifestJson from '../content/media-manifest.json';

export interface ImageEntry {
  type: 'image';
  w: number;
  h: number;
  srcset: { w: number; file: string }[];
  placeholder: string;
}
export interface SvgEntry {
  type: 'svg';
  w: number;
  h: number;
  file: string;
  placeholder: string;
}
export interface VideoEntry {
  type: 'video';
  file: string;
  poster?: string;
  mime?: string;
  w?: number;
  h?: number;
}
export type MediaEntry = ImageEntry | SvgEntry | VideoEntry;

const manifest = manifestJson as unknown as Record<string, MediaEntry>;

/** Absolute URL for a file inside public/ (respects Vite's base path). */
export const publicUrl = (file: string) => `${import.meta.env.BASE_URL}${file}`;

export function getMedia(src: string): MediaEntry | undefined {
  const entry = manifest[src.normalize('NFC')];
  if (!entry && import.meta.env.DEV) {
    console.warn(`[media] "${src}" is not in media-manifest.json — run \`npm run media\`.`);
  }
  return entry;
}
