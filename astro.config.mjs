import { defineConfig } from 'astro/config';
import AstroPWA from '@vite-pwa/astro';

// --- GitHub Pages config -----------------------------------------------------
// Project repo deploy: site is served at https://<user>.github.io/<repo>/
// Update SITE to your GitHub username; update BASE if the repo name isn't "florence".
const SITE = 'https://your-username.github.io';
const BASE = '/florence/';
// -----------------------------------------------------------------------------

export default defineConfig({
  site: SITE,
  base: BASE,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    AstroPWA({
      registerType: 'autoUpdate',
      injectRegister: false, // manifest link + SW registration are added manually in Base.astro
      base: BASE,
      scope: BASE,
      includeAssets: ['favicon.svg', 'icons/*.png'],
      manifest: {
        name: 'Firenze — Our Florence Guide',
        short_name: 'Firenze',
        description: 'A pocket guide to Florence: what to do based on where you are, the time, and the mood.',
        start_url: BASE,
        scope: BASE,
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#f5ecdf',
        theme_color: '#b5532a',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        navigateFallback: BASE,
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff,woff2,json}'],
        runtimeCaching: [
          {
            // Best-effort offline map: cache OSM tiles already viewed.
            urlPattern: /^https:\/\/[abc]\.tile\.openstreetmap\.org\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'osm-tiles',
              expiration: { maxEntries: 500, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] }
            }
          }
        ]
      },
      devOptions: { enabled: false }
    })
  ]
});
