# mugglejinx.github.io

Personal homepage of Xiaotian Jin (金啸天), built with [Astro](https://astro.build/) and [Tailwind CSS](https://tailwindcss.com/).

## Quick Edit

All profile content (bio, experience, projects, publications, education, links) lives in [`src/data/site.ts`](src/data/site.ts).

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # preview production build
```

## Deployment

Pushing to `master` triggers `.github/workflows/deploy.yml`, which builds the static site and publishes `dist/` to the `gh-pages` branch.
