# Firenze — Our Florence Guide

A phone-first, offline-capable (PWA) guide to Florence and nearby day trips, built to help
us decide what to do **in the moment** based on **where we are, the time of day, and the mood**.

Built with [Astro](https://astro.build), deployed as a static site to GitHub Pages.

## Features

- **Open now** — filters to what's open, computed live in Florence (Europe/Rome) time.
- **Near me** — sorts by walking distance using your phone's location.
- **Mood + category filters** — foodie, wine, views, romantic, relaxed, culture, etc.
- **Map view** — tappable pins (OpenStreetMap), colour-coded by category.
- **Detail sheet** — hours, cost, reservations, a "re-confirm before you go" flag, plus
  one-tap **Directions** (Google Maps) and the official website.
- **Suggested items** — additions beyond the original list are badged **➕ suggested**.
- **PWA** — installable, and the guide opens offline (map tiles cache best-effort once viewed).

## Editing the content

All places live in **`src/data/places.json`**. Each entry is documented by the `meta` block at
the top of that file. Add/edit items there and rebuild — `source: "added"` items get the
suggested badge; `hours_structured` powers the "Open now" filter.

(`florence-data.json` and `ideas.md` in the repo root are the original research notes /
source list — the live site reads `src/data/places.json`.)

## Local development

```bash
npm install
npm run dev       # http://localhost:4321/florence/
npm run build     # outputs to dist/
npm run preview   # serve the production build
```

## Deploying to GitHub Pages

1. **Set your username** in `astro.config.mjs`:
   - `SITE` → `https://<your-github-username>.github.io`
   - `BASE` → `/florence/` (change only if your repo isn't named `florence`)
2. Create a GitHub repo named **`florence`** and push this project to the `main` branch.
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`.
   Your site will be live at `https://<your-github-username>.github.io/florence/`.

> If you use a custom domain instead, set `BASE = '/'` and add a `CNAME` file in `public/`.

## Notes

- Hours and prices were researched **June 2026** and reflect summer 2026 where available.
  They drift — the detail sheet's "re-confirm" notes flag anything worth a day-of check.
- Coordinates are approximate (good for map pins; "Directions" hands off to Google Maps for
  real navigation).
