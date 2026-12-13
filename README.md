# betternormal.github.io

Ben Kim's personal blog — https://betternormal.github.io

Built with Next.js + Tailwind CSS, exported as a static site and deployed to GitHub Pages.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

## Writing a post

Add a file to `data/blog/`:

- `.md`: plain Markdown (raw HTML allowed)
- `.mdx`: MDX (JSX components allowed)

```md
---
title: 'Post title'
date: '2026-01-01'
tags: ['tag']
draft: false
summary: 'Short description shown in the post list'
---
```

Images and files go under `public/static/` and are referenced as `/static/...`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and deploys `out/` to GitHub Pages
(Settings → Pages → Source: GitHub Actions).

## Notes

- Posts from the old Jekyll blog were converted with `scripts/migrate-jekyll.js`.
  Old URLs (`/YYYY-MM-DD/title`) redirect to `/blog/<slug>` via pages in `public/YYYY-MM-DD/`.
- The original Jekyll site is kept on the `jekyll-backup` branch.
