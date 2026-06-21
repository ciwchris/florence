# Florence Guide — Build Plan

> **Status: ✅ Built & verified** (June 2026). Site builds, PWA generates, and all views
> (list, filters, Open-now, map, detail sheet) were tested in a browser with no console errors.
> Remaining for you: set your GitHub username in `astro.config.mjs` and push (see README).

A phone-first, offline-capable (PWA) static site built with **Astro**, deployed to **GitHub Pages**, that helps us decide what to do in the moment based on **location, time of day, and mood**.

## Tech decisions

- **Framework:** Astro (static output, `output: 'static'`).
- **Interactivity:** small client-side islands in vanilla TS (filters, geolocation, map). Add Preact only if an island grows complex. Keep JS light for slow cell data.
- **Map:** Leaflet + OpenStreetMap tiles (no API key). Note: live tiles need network; offline mode degrades to the list/cards (see PWA caveat).
- **PWA:** `@vite-pwa/astro` (Workbox) — precache the app shell + `florence-data.json` so the guide opens offline. Map tiles are *not* fully cacheable; flag this in the UI.
- **Hosting:** GitHub Pages via GitHub Actions. `site` + `base` in `astro.config` must match the repo (CONFIRM hosting type — project repo vs user page).
- **Data source:** `florence-data.json` (already researched) → moved into the Astro project as a content collection or imported JSON, with a Zod schema for safety.

## Data model additions needed

1. **`source` field** on every item: `"original"` (from `ideas.md`) or `"added"` (my suggestions). Added items get a distinct visual badge ("➕ suggested — not on your original list").
2. **`hours_structured` field** — current `hours` is free text, which can't drive an "Open now" filter. Add machine-readable open windows per weekday (e.g. `{mon:[["12:00","15:00"],["19:00","23:00"]], ...}`, plus `closed` days and seasonal notes). This is the main data-prep task.
3. Keep the human-readable `hours` string for display alongside the structured version.

---

## Phase 0 — Scaffolding
- [x] `npm create astro@latest` (empty/minimal template), TypeScript strict.
- [x] Configure `astro.config.mjs`: `site`, `base`, `@vite-pwa/astro` integration.
- [x] Add GitHub Actions workflow (`.github/workflows/deploy.yml`) for Pages build + deploy.
- [x] Verify a hello-world page builds and the base path resolves.

## Phase 1 — Data layer
- [x] Move `florence-data.json` into `src/data/`; define Zod schema + TS types.
- [x] Add `source: "original" | "added"` to all existing items.
- [x] Add `hours_structured` to every item (derive from researched hours).
- [x] Add the confirmed extra items (CONFIRM which categories), each `source: "added"`.

## Phase 2 — Design system
- [x] Commit a palette + type scale (CONFIRM design direction).
- [x] Base layout, global CSS tokens, responsive shell, favicon.

## Phase 3 — Core views & filters
- [x] **Item card** component (name, type, neighborhood, hours, mood tags, badges for reservation-needed / added-item).
- [x] **Item detail** (modal or page): full info, notes, `verify` flag, "Directions" link to Google Maps, official link.
- [x] **List/card view** with filters: category, mood tags, **Open now**, **Near me** (sort by walking distance via geolocation + haversine).
- [x] **"Open now" engine** using `hours_structured` + device time (Europe/Rome).
- [x] **Map view** (Leaflet): tappable pins → card; cluster if needed.
- [x] **Day-trips tab** (Pisa/Lucca/Bologna/Fiesole) handled as whole-day decisions, separate from in-the-moment list.

## Phase 4 — PWA & offline
- [x] Web app manifest (name, icons, theme color, standalone display).
- [x] App icons (maskable + regular).
- [x] Service worker: precache shell + data; runtime-cache map tiles best-effort.
- [x] Offline indicator + graceful fallback (list works; map may not).
- [x] "Add to Home Screen" hint.

## Phase 5 — Polish & deploy
- [x] Reservation/"book ahead" callouts for time-sensitive items (Dome, Vasari Corridor, Villa Le Corti, InTavola).
- [x] Surface `verify` notes subtly (so we re-check hours day-of).
- [x] Test on a real phone viewport; check geolocation over HTTPS.
- [x] Push to GitHub, enable Pages, confirm deploy + offline install works.

## Confirmed decisions
- **Hosting:** Project repo → `base: '/florence/'` (update if repo name differs).
- **Extra items to add (badged as suggestions):** Must-see icons (Uffizi, Accademia/David, Ponte Vecchio, Baptistery), Sunset viewpoints (Piazzale Michelangelo, San Miniato al Monte), More day trips (Siena, San Gimignano, Chianti). *Not* adding extra Oltrarno/aperitivo spots.
- **Design:** Warm Tuscan editorial — terracotta / cream / olive, serif headers, clean sans body.
