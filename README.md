# AskBase website

Landing page and developer documentation for [AskBase](https://github.com/Muhammad-Zain01/askbase), the
open-source AI agent with your knowledge, your tools and built-in evaluations. Built with
[Astro](https://astro.build) and [Starlight](https://starlight.astro.build).

Authored by [Muhammad Zain](https://muhammad-zain.com).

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
| `npm test` | Check API examples and documentation paths |
| `npm run build` | Static site in `dist/` |
| `npm run preview` | Serve the build |

Set `SITE_URL` when building for production to get canonical URLs and a sitemap:

```bash
SITE_URL=https://your-domain.example npm run build
```

Full-text search uses the local Pagefind index generated during the build. Run `npm run build` and then `npm run preview` to test it under `/docs/`. The development server shows a placeholder.

## Where things are

| Path | Content |
| --- | --- |
| `src/pages/index.astro` | Landing page, assembled from `src/components/landing/` |
| `src/content/docs/docs/` | Documentation pages, served under `/docs/` |
| `astro.config.mjs` | Docs sidebar |
| `src/components/Docs*.astro`, `src/styles/docs.css` | Documentation home, header, article controls, footer and theme |
| `src/assets/screenshots/` | Copied from the app repository; refresh them when the UI changes |

The documentation describes behaviour of the AskBase app. Update it when the app changes.
