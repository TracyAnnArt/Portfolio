#!/usr/bin/env node
/**
 * Optimizes every media file referenced from src/ into public/media/ and writes
 * src/content/media-manifest.json for <Picture> and <Video>.
 *
 * - Finds quoted strings in src/**\/*.ts(x) that end in an image/video extension.
 *   Those are paths relative to img/ (the original, full-size sources).
 * - Raster images → responsive WebP at several widths + a tiny blurred placeholder.
 * - Small SVGs are copied as vectors; large SVGs (embedded rasters) are rendered to WebP.
 * - Animated GIFs → animated WebP.
 * - Videos → H.264 MP4 (720p, CRF 28, no audio) when ffmpeg is on PATH (or FFMPEG_PATH);
 *   otherwise copied as-is with a size warning.
 * - Incremental: unchanged sources are skipped. Outputs no longer referenced are deleted.
 *
 * Usage: npm run media            (add --force to rebuild everything)
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC_DIR = path.join(root, 'img');
const OUT_DIR = path.join(root, 'public', 'media');
const MANIFEST = path.join(root, 'src', 'content', 'media-manifest.json');
const FORCE = process.argv.includes('--force');

const IMAGE_EXT = /\.(png|jpe?g|webp|gif|svg)$/i;
const VIDEO_EXT = /\.(mp4|webm|mov)$/i;
const WIDTHS = [480, 960, 1600, 2400];
const MAX_W = 2400;
const SVG_COPY_LIMIT = 400_000; // bytes
const QUALITY = 74;

sharp.cache(false);

// ---------- 1. collect references ----------
const walk = (dir, acc = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (/\.(ts|tsx)$/.test(e.name)) acc.push(p);
  }
  return acc;
};
const refs = new Set();
const strRe = /"([^"\n]+)"|'([^'\n]+)'|`([^`\n]+)`/g;
for (const file of walk(path.join(root, 'src'))) {
  for (const m of fs.readFileSync(file, 'utf8').matchAll(strRe)) {
    const s = (m[1] ?? m[2] ?? m[3]).trim();
    if (/^(https?:|\/|data:|\.)/.test(s) || s.includes('${')) continue;
    if (IMAGE_EXT.test(s) || VIDEO_EXT.test(s)) refs.add(s.normalize('NFC'));
  }
}

// ---------- helpers ----------
const prev = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
const manifest = {};
const missing = [];
const warnings = [];

const slugFor = (key) => {
  const base = key
    .replace(/\.[a-z0-9]+$/i, '')
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(-60)
    .replace(/^-+/, '');
  const hash = crypto.createHash('sha1').update(key).digest('hex').slice(0, 6);
  return `${base}-${hash}`;
};
const dirFor = (key) => key.split('/')[0].toLowerCase().replace(/[^a-z0-9]+/g, '-');
const rel = (abs) => path.relative(path.join(root, 'public'), abs).split(path.sep).join('/');
const outputsExist = (entry) =>
  entry &&
  [entry.file, entry.poster, ...(entry.srcset ?? []).map((s) => s.file)]
    .filter(Boolean)
    .every((f) => fs.existsSync(path.join(root, 'public', f)));

const findFfmpeg = () => {
  const candidates = [process.env.FFMPEG_PATH, 'ffmpeg', '/opt/homebrew/bin/ffmpeg', '/usr/local/bin/ffmpeg'].filter(Boolean);
  for (const c of candidates) {
    const r = spawnSync(c, ['-version'], { stdio: 'ignore' });
    if (r.status === 0) return c;
  }
  return null;
};
const ffmpeg = findFfmpeg();

const placeholderOf = async (input, opts) => {
  const buf = await sharp(input, opts).resize(24).webp({ quality: 40 }).toBuffer();
  return `data:image/webp;base64,${buf.toString('base64')}`;
};

// ---------- 2. process ----------
// Large SVGs exported from design tools embed full-size rasters as base64, which
// can exceed libxml's 10 MB per-line limit. Downscale those embedded images first.
async function shrinkEmbedded(svg) {
  const re = /data:image\/(png|jpe?g|webp);base64,([A-Za-z0-9+/=\s]+)/g;
  const parts = [];
  let last = 0;
  for (const m of svg.matchAll(re)) {
    parts.push(svg.slice(last, m.index));
    const buf = Buffer.from(m[2].replace(/\s+/g, ''), 'base64');
    try {
      const img = sharp(buf, { limitInputPixels: false }).resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true });
      const meta = await sharp(buf, { limitInputPixels: false }).metadata();
      const out = meta.hasAlpha ? await img.png({ compressionLevel: 9, palette: true, quality: 85 }).toBuffer() : await img.jpeg({ quality: 82 }).toBuffer();
      parts.push(`data:image/${meta.hasAlpha ? 'png' : 'jpeg'};base64,${out.toString('base64')}`);
    } catch {
      parts.push(m[0]);
    }
    last = m.index + m[0].length;
  }
  parts.push(svg.slice(last));
  return Buffer.from(parts.join(''));
}

async function processImage(key, abs, stat) {
  const outDir = path.join(OUT_DIR, dirFor(key));
  fs.mkdirSync(outDir, { recursive: true });
  const slug = slugFor(key);
  const ext = path.extname(key).toLowerCase();

  if (ext === '.svg' && stat.size <= SVG_COPY_LIMIT) {
    const meta = await sharp(abs).metadata();
    const out = path.join(outDir, `${slug}.svg`);
    fs.copyFileSync(abs, out);
    return { type: 'svg', w: meta.width, h: meta.height, file: rel(out), placeholder: await placeholderOf(abs) };
  }

  let input = abs;
  let opts = { limitInputPixels: false };
  if (ext === '.svg') {
    const svg = await shrinkEmbedded(fs.readFileSync(abs, 'utf8'));
    const meta = await sharp(svg, opts).metadata();
    const scale = Math.min(3, Math.max(1, 1600 / (meta.width || 1600)));
    // Keep very wide flows (e.g. 8000px user flows) to a sane pixel count.
    const density = Math.round(72 * Math.min(scale, 4000 / (meta.width || 1600)));
    // Render once to a PNG buffer so the heavy SVG is only parsed one time.
    input = await sharp(svg, { ...opts, density: Math.max(36, density) }).png().toBuffer();
  }

  if (ext === '.gif') {
    const meta = await sharp(abs, { animated: true }).metadata();
    const out = path.join(outDir, `${slug}.webp`);
    const w = Math.min(meta.width, 1200);
    await sharp(abs, { animated: true }).resize({ width: w, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(out);
    const h = Math.round((meta.pageHeight ?? meta.height) * (w / meta.width));
    return { type: 'image', w, h, srcset: [{ w, file: rel(out) }], placeholder: await placeholderOf(abs) };
  }

  const meta = await sharp(input, opts).metadata();
  const oriented = meta.orientation && meta.orientation >= 5;
  const fullW = oriented ? meta.height : meta.width;
  const fullH = oriented ? meta.width : meta.height;
  const top = Math.min(fullW, fullW / fullH > 3 ? 4000 : MAX_W);
  const widths = [...new Set([...WIDTHS.filter((w) => w < top), top])];
  const srcset = [];
  for (const w of widths) {
    const out = path.join(outDir, `${slug}-${w}.webp`);
    await sharp(input, opts).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 4 }).toFile(out);
    srcset.push({ w, file: rel(out) });
  }
  const placeholder = await sharp(input, opts).rotate().resize(24).webp({ quality: 40 }).toBuffer();
  return {
    type: 'image',
    w: top,
    h: Math.round(fullH * (top / fullW)),
    srcset,
    placeholder: `data:image/webp;base64,${placeholder.toString('base64')}`,
  };
}

async function processVideo(key, abs, stat) {
  const outDir = path.join(OUT_DIR, dirFor(key));
  fs.mkdirSync(outDir, { recursive: true });
  const slug = slugFor(key);
  if (ffmpeg) {
    const out = path.join(outDir, `${slug}.mp4`);
    const poster = path.join(outDir, `${slug}-poster.webp`);
    const posterJpg = path.join(outDir, `${slug}-poster.jpg`);
    execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', abs, '-vf', "scale='min(1280,iw)':-2", '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', out]);
    execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', '0.5', '-i', out, '-frames:v', '1', posterJpg]);
    const meta = await sharp(posterJpg).metadata();
    await sharp(posterJpg).webp({ quality: 70 }).toFile(poster);
    fs.rmSync(posterJpg);
    return { type: 'video', file: rel(out), poster: rel(poster), w: meta.width, h: meta.height };
  }
  const ext = path.extname(key).toLowerCase();
  const out = path.join(outDir, `${slug}${ext}`);
  fs.copyFileSync(abs, out);
  if (stat.size > 10_000_000) warnings.push(`${key} copied without compression (${(stat.size / 1e6).toFixed(1)} MB) — install ffmpeg and re-run to shrink it`);
  return { type: 'video', file: rel(out), mime: ext === '.webm' ? 'video/webm' : 'video/mp4' };
}

const keys = [...refs].sort();
let done = 0;
let built = 0;
const queue = [...keys];
async function worker() {
  while (queue.length) {
    const key = queue.shift();
    const abs = path.join(SRC_DIR, key);
    if (!fs.existsSync(abs)) {
      missing.push(key);
      continue;
    }
    const stat = fs.statSync(abs);
    const old = prev[key];
    const videoMode = VIDEO_EXT.test(key) ? (ffmpeg ? 'ffmpeg' : 'copy') : undefined;
    if (!FORCE && old && old.srcSize === stat.size && old.videoMode === videoMode && outputsExist(old)) {
      manifest[key] = old;
    } else {
      try {
        const entry = VIDEO_EXT.test(key) ? await processVideo(key, abs, stat) : await processImage(key, abs, stat);
        manifest[key] = { ...entry, srcSize: stat.size, ...(videoMode ? { videoMode } : {}) };
        built++;
      } catch (err) {
        warnings.push(`${key}: ${err.message}`);
      }
    }
    done++;
    if (done % 10 === 0 || done === keys.length) process.stdout.write(`\r${done}/${keys.length} processed (${built} built)`);
  }
}
await Promise.all(Array.from({ length: 3 }, worker));
process.stdout.write('\n');

// ---------- 3. write manifest, remove stale outputs ----------
const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
fs.writeFileSync(MANIFEST, JSON.stringify(sorted, null, 1) + '\n');

const keep = new Set(
  Object.values(manifest).flatMap((e) => [e.file, e.poster, ...(e.srcset ?? []).map((s) => s.file)]).filter(Boolean),
);
let removed = 0;
const sweep = (dir) => {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      sweep(p);
      if (!fs.readdirSync(p).length) fs.rmdirSync(p);
    } else if (!keep.has(rel(p))) {
      fs.rmSync(p);
      removed++;
    }
  }
};
sweep(OUT_DIR);

const total = [...keep].reduce((a, f) => a + fs.statSync(path.join(root, 'public', f)).size, 0);
console.log(`Manifest: ${Object.keys(manifest).length} entries · public/media: ${(total / 1e6).toFixed(1)} MB · removed ${removed} stale files`);
console.log(ffmpeg ? `Videos transcoded with ${ffmpeg}` : 'ffmpeg not found — videos copied without compression');
for (const w of warnings) console.warn(`warning: ${w}`);
if (missing.length) {
  console.error(`\n${missing.length} referenced file(s) not found under img/:`);
  for (const m of missing) console.error(`  ${m}`);
  process.exitCode = 1;
}
