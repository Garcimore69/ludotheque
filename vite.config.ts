import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// Le site est publié sur https://<compte>.github.io/ludotheque/
const base = '/ludotheque/'

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['apple-touch-icon.png'],
      workbox: {
        // Jaquettes (BGG, IGDB, Open Library) gardées sur l'appareil : affichage rapide et hors-ligne
        // Toute page de l'app s'ouvre hors ligne (navigation par #/…)
        navigateFallback: 'index.html',
        runtimeCaching: [
          {
            // Polices : l'app garde son apparence hors ligne
            urlPattern: ({ url }) => url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com',
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'polices',
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: ({ url }) => ['cf.geekdo-images.com', 'images.igdb.com', 'covers.openlibrary.org'].includes(url.hostname),
            handler: 'CacheFirst',
            options: {
              cacheName: 'jaquettes',
              expiration: { maxEntries: 2500, maxAgeSeconds: 60 * 60 * 24 * 180 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
      manifest: {
        name: 'Ma Ludothèque',
        short_name: 'Ludothèque',
        description: 'Ma collection de jeux de société, jeux vidéo et jeux de rôle',
        lang: 'fr',
        start_url: base,
        scope: base,
        display: 'standalone',
        background_color: '#F5F3EE',
        theme_color: '#F5F3EE',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
