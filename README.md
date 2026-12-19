# Muhammad Zaharan — Personal Portfolio

Modern engineering portfolio and project showcase for **Muhammad Zaharan** (`@muhzahjr07`), built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Vite**, configured for zero-config static deployment on **Render**.

## Highlights

- **Dark-first adaptive theme** with instant Dark/Light toggle persisted to `localStorage`
- **Interactive Hero Terminal** (`profile`, `enterprise`, `systems`, `pipelines`)
- **Filterable & searchable Selected Work showcase** with per-project architecture detail modal
- **Centralized configuration** in `src/data/profile.ts` for easy updates to projects, stack, and social links
- **Render Blueprint (`render.yaml`)** with SPA routing rewrites, security headers, and immutable asset caching

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Render

This repository includes a [`render.yaml`](./render.yaml) Blueprint targeting a Render Static Site:

- **Build Command:** `npm ci && npm run build`
- **Publish Directory:** `./dist`
- **SPA Rewrite:** `/* -> /index.html`
