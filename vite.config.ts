import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// The app is served from https://wordtrip-app.github.io/wordtrip/ on GitHub Pages.
const base = process.env.BASE_PATH ?? '/wordtrip/'

// Last city of each leg (A1, A2, B1); every city after the B1 border belongs to B2.
const LEG_ENDS: [number, string][] = [[12, 'a1'], [24, 'a2'], [50, 'b1']]

/**
 * Course content is split into one chunk per level (plus the shared word data), so no single file
 * gets near the 5 MB precache limit. The imports stay static: every chunk is still downloaded and
 * precached up front, and the app works offline as before. Levels come from the file names:
 * `phases/NN-*.ts` (city number), `examples/a1-*.ts`, `phrases/b2-*.ts`, `anchorsA1.ts`.
 */
function contentChunk(id: string): string | null {
  const path = id.replace(/\\/g, '/')
  // Spanish: one chunk while it is small; split it by level like the English one as the cities come.
  if (path.includes('/src/content/es/')) return 'content-es'
  if (!path.includes('/src/content/en/')) return null
  const city = path.match(/\/phases\/(\d+)-/)
  if (city) {
    const n = Number(city[1])
    return `content-${LEG_ENDS.find(([end]) => n <= end)?.[1] ?? 'b2'}`
  }
  const level = path.match(/\/(?:examples|phrases)\/(a1|a2|b1|b2)\b/) ?? path.match(/anchors(A1)/)
  if (level) return `content-${level[1].toLowerCase()}`
  return 'content-shared'
}

export default defineConfig({
  base,
  build: {
    rolldownOptions: {
      output: { codeSplitting: { groups: [{ name: contentChunk }] } },
    },
  },
  plugins: [
    react(),
    VitePWA({
      // prompt: the new version waits for the next launch or the 📢 "Atualizar agora" (src/pwa/update.ts).
      registerType: 'prompt',
      includeAssets: ['favicon.png'],
      manifest: {
        name: 'WordTrip',
        short_name: 'WordTrip',
        description: 'Aprenda vocabulário numa viagem de motorhome.',
        lang: 'pt-BR',
        start_url: base,
        scope: base,
        display: 'standalone',
        background_color: '#f8fafc',
        theme_color: '#0f766e',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webp,json,woff2}'],
        // The dictionary (~16 MB) is downloaded on demand and cached by the app itself.
        globIgnores: ['data/**', 'mapa/**', '**/pdf*'],
        navigateFallback: 'index.html',
        // Every content chunk is precached so the course works offline. A level chunk can pass
        // Workbox's 2 MB default, so the limit per file is raised.
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        // The illustrated map's pictures (several MB) are not precached: each one is kept after its first view.
        runtimeCaching: [{
          urlPattern: ({ url }) => url.pathname.includes('/mapa/'),
          handler: 'CacheFirst',
          options: { cacheName: 'wordtrip-mapa', expiration: { maxEntries: 400 } },
        }],
      },
    }),
  ],
})
