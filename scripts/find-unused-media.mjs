#!/usr/bin/env node
// Lists files under img/ that are not referenced by the legacy site (legacy/)
// or by the React content files (src/).
// Usage: node scripts/find-unused-media.mjs [--out unused-media.txt]
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const outArg = process.argv.indexOf('--out');
const outFile = path.resolve(root, outArg > -1 ? process.argv[outArg + 1] : 'unused-media.txt');

const walk = (dir, filter, acc = []) => {
  if (!fs.existsSync(dir)) return acc;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === '.git' || e.name === 'dist') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, filter, acc);
    else if (filter(p)) acc.push(p);
  }
  return acc;
};

// Sources: the legacy static site (legacy/) and the React content (src/).
// Legacy files reference "img/..." in attributes and url(); src/ content files
// reference paths relative to img/ in plain quoted strings.
const mediaExt = /\.(png|jpe?g|gif|svg|mp4|webm|mov|webp|avif)$/i;
const refs = new Set();
const add = (r) => {
  try { r = decodeURIComponent(r); } catch {}
  refs.add(r.replace(/^(\.\.\/)+/, '').normalize('NFC'));
};

const legacyFiles = walk(path.join(root, 'legacy'), (p) => /\.(html|css|js)$/i.test(p));
const attrRe = /(?:src|href|poster|data-src)\s*=\s*(?:"([^"]+)"|'([^']+)')|url\(\s*(?:"([^"]+)"|'([^']+)'|([^)'"]+))\s*\)/gi;
for (const f of legacyFiles) {
  for (const m of fs.readFileSync(f, 'utf8').matchAll(attrRe)) {
    const v = (m[1] ?? m[2] ?? m[3] ?? m[4] ?? m[5]).trim();
    if (/^(\.\.\/)*img\//.test(v)) add(v);
  }
}

const srcFiles = walk(path.join(root, 'src'), (p) => /\.(ts|tsx)$/.test(p));
const strRe = /"([^"\n]+)"|'([^'\n]+)'|`([^`\n]+)`/g;
for (const f of srcFiles) {
  for (const m of fs.readFileSync(f, 'utf8').matchAll(strRe)) {
    const v = (m[1] ?? m[2] ?? m[3]).trim();
    if (mediaExt.test(v) && !/^(https?:|\/|data:)/.test(v)) add('img/' + v);
  }
}

const all = walk(path.join(root, 'img'), (p) => path.basename(p) !== '.DS_Store')
  .map((p) => path.relative(root, p).split(path.sep).join('/').normalize('NFC'));

const unused = all.filter((f) => !refs.has(f));
const used = all.filter((f) => refs.has(f));
const size = (f) => fs.statSync(path.join(root, f)).size;
const mb = (b) => (b / 1e6).toFixed(1) + ' MB';

const groups = new Map();
for (const f of unused) {
  const parts = f.split('/');
  const key = parts.length > 3 ? parts.slice(0, 3).join('/') : parts.length > 2 ? parts.slice(0, 2).join('/') : 'img (root)';
  if (!groups.has(key)) groups.set(key, { bytes: 0, files: [] });
  const g = groups.get(key); g.bytes += size(f); g.files.push(f);
}

const lines = [
  `# Unused media report — ${new Date().toISOString().slice(0, 10)}`,
  `# Used:   ${used.length} files, ${mb(used.reduce((a, f) => a + size(f), 0))}`,
  `# Unused: ${unused.length} files, ${mb(unused.reduce((a, f) => a + size(f), 0))}`,
  '',
];
for (const [k, g] of [...groups].sort((a, b) => b[1].bytes - a[1].bytes)) {
  lines.push(`## ${k}  (${g.files.length} files, ${mb(g.bytes)})`, ...g.files.map((f) => `  ${f}`), '');
}
fs.writeFileSync(outFile, lines.join('\n'));
const missing = [...refs].filter((r) => !all.includes(r));
if (process.argv.includes("--missing")) console.log(missing.join("\n"));
console.log(lines.slice(0, 3).join('\n'));
console.log(`# Referenced but missing: ${missing.length}`);
console.log(`Report written to ${path.relative(root, outFile)}`);
console.log('\nBy group:');
for (const [k, g] of [...groups].sort((a, b) => b[1].bytes - a[1].bytes)) console.log(`  ${mb(g.bytes).padStart(9)}  ${String(g.files.length).padStart(4)} files  ${k}`);
