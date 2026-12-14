# AskBase website

Landing page and developer documentation for [AskBase](https://github.com/Muhammad-Zain01/askbase), built with
[Astro](https://astro.build) and [Starlight](https://starlight.astro.build).

## Run it

Needs Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server at `http://localhost:4321` |
| `npm run check` | Type-check |
| `npm run build` | Static site in `dist/` |
| `npm run preview` | Serve the build. Docs search only works here, not in `dev` |

Set `SITE_URL` when building for production to get canonical URLs and a sitemap:

```bash
SITE_URL=https://your-domain.example npm run build
```

## Where things are

| Path | Content |
| --- | --- |
| `src/pages/index.astro` | Landing page, assembled from `src/components/landing/` |
| `src/content/docs/docs/` | Documentation pages, served under `/docs/` |
| `astro.config.mjs` | Docs sidebar |
| `src/assets/screenshots/` | Copied from the app repository; refresh them when the UI changes |

The documentation describes behaviour of the AskBase app. Update it when the app changes.
