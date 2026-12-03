import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { projects } from './src/content/projects';

const BASE = '/Portfolio/';
const ORIGIN = 'https://tracyannart.github.io';
const SITE = 'Tracy Ann Jacot';

/** Old static-site URLs → new routes (kept so existing links keep working). */
const LEGACY_REDIRECTS: Record<string, string> = {
  'project-brewblitz.html': 'work/brewblitz/',
  'project-friendlyfeathers.html': 'work/friendly-feathers/',
  'project-RLE.html': 'work/ruinenlust/',
  'Project-Sunflower Sweets.html': 'work/sunflower-sweets/',
};

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * GitHub Pages has no SPA fallback. After the build, write:
 * - a real index.html per route (correct title/meta, HTTP 200 on reload),
 * - 404.html for unknown paths,
 * - redirect pages for the legacy .html URLs,
 * - sitemap.xml and robots.txt.
 */
function staticRoutes(): Plugin {
  return {
    name: 'static-routes',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve(__dirname, 'dist');
      const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

      const page = (route: string, title: string, description: string) => {
        const url = `${ORIGIN}${BASE}${route}`;
        return shell
          .replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*"/, `$1${escape(description)}"`)
          .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${escape(title)}"`)
          .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${escape(description)}"`)
          .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
          .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`);
      };
      const write = (route: string, html: string) => {
        const dir = path.join(dist, route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), html);
      };

      const routes = [
        { route: 'about/', title: `About — ${SITE}`, description: `${SITE} is a product designer with a fine arts background, based in New Jersey.` },
        ...projects.map((p) => ({ route: `work/${p.slug}/`, title: `${p.title} — ${SITE}`, description: p.summary })),
      ];
      for (const r of routes) write(r.route, page(r.route, r.title, r.description));

      fs.writeFileSync(path.join(dist, '404.html'), page('', `Page not found — ${SITE}`, 'This page could not be found.'));

      for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) {
        const target = `${BASE}${to}`;
        fs.writeFileSync(
          path.join(dist, from),
          `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Redirecting…</title>` +
            `<meta http-equiv="refresh" content="0; url=${target}"><link rel="canonical" href="${ORIGIN}${target}">` +
            `<meta name="robots" content="noindex"></head><body><p>This page has moved to <a href="${target}">${ORIGIN}${target}</a>.</p></body></html>`,
        );
      }

      const today = new Date().toISOString().slice(0, 10);
      const urls = ['', ...routes.map((r) => r.route)];
      fs.writeFileSync(
        path.join(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          urls.map((u) => `  <url><loc>${ORIGIN}${BASE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
          `\n</urlset>\n`,
      );
      fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}${BASE}sitemap.xml\n`);
    },
  };
}

export default defineConfig({
  base: BASE,
  plugins: [react(), staticRoutes()],
  server: { watch: { ignored: ['**/img/**', '**/legacy/**'] } },
  build: { target: 'es2022', assetsInlineLimit: 0 },
});
