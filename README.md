# Tracy Ann Jacot — Portfolio

Product design portfolio, built with React + Vite and deployed to GitHub Pages at
https://tracyannart.github.io/Portfolio/

## Develop

```bash
npm install
npm run dev        # http://localhost:5173/Portfolio/
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ at http://localhost:4173/Portfolio/
```

## Editing content

All copy lives in `src/content/`:

- `profile.ts` — name, bio, process, skills, tools, education, certifications,
  socials. Add entries to `experience` or `testimonials` and those sections appear
  automatically (they stay hidden while empty).
- `projects/*.ts` — one file per case study. Each case study is a list of
  `sections`, and each section is a list of blocks (`text`, `image`, `gallery`,
  `video`, `split`, `list`, `compare`). See `types.ts`.
- `projects/index.ts` — the order of projects on the home page and the filters.

## Images and videos

Media paths in the content files are relative to `img/` (the full-size originals),
e.g. `'brewblitz/BrewBlitz Site map.png'`. After adding or changing any media path, run:

```bash
npm run media
```

This writes optimized WebP images (several sizes plus a blurred placeholder) and
videos to `public/media/`, and records them in `src/content/media-manifest.json`.
Commit both. The site only serves `public/media/`; `img/` is the source library.

- Large SVG exports with embedded images are rendered to WebP automatically.
- Videos are copied as-is unless `ffmpeg` is installed (`brew install ffmpeg`), in which
  case they are compressed to 720p H.264. Re-run `npm run media` after installing it.
- `npm run media:audit` lists files in `img/` that nothing references.

## Deployment

`.github/workflows/deploy.yml` builds and deploys on every push to `main`.
One-time setup: in the repository go to **Settings → Pages → Build and deployment →
Source** and choose **GitHub Actions**.

The build also writes a static page per route (so reloading a deep link works),
`404.html`, redirects from the old `project-*.html` URLs, `sitemap.xml` and `robots.txt`
(see `staticRoutes()` in `vite.config.ts`).

The previous static site is kept in `legacy/` for reference and is not deployed.
