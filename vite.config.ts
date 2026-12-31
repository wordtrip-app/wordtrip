import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { VitePWA } from 'vite-plugin-pwa'

// The app is served from https://wordtrip-app.github.io/wordtrip/ on GitHub Pages.
const base = process.env.BASE_PATH ?? '/wordtrip/'

// Last city of each leg (A1, A2, B1); every city after the B1 border belongs to B2.
const LEG_ENDS: [number, string][] = [[12, 'a1'], [24, 'a2'], [50, 'b1']]

/**
 * Course content is split into chunks, so no single file gets near the 5 MB precache limit and the
 * app reads only the course in use (src/content/course.ts): `content-*` files hold what a course
 * teaches; what every screen may need (forms, IPA, stories) goes to `words-*`. All of them are
 * precached up front, so the app works offline in any language. English is also split by level, from
 * the file names: `phases/NN-*.ts` (city number), `examples/a1-*.ts`, `explanations/a1-*.ts`,
 * `phrases/b2-*.ts`.
 */
function contentChunk(id: string): string | null {
  const [, language, rest] = id.replace(/\\/g, '/').match(/\/src\/content\/(en|es|fr|it)\/(.+)$/) ?? []
  // course.ts, which joins the parts of a course, is loaded with them, never with the app.
  if (!language || rest === 'course.ts') return null
  // The 🎡 British trip of the English course: the words, sentences and conversations of its stops, and its shop packs.
  if (/^uk\/(?:cities\/|packs\/|(?:anchors|arrivals|phases|senses|sentences\w*|stop)\.ts)/.test(rest)) return 'content-uk'
  if (!/^(?:phases|phrases|examples|explanations|packs|wildcards)\//.test(rest)) return `words-${language}`
  // Split Spanish and French by level like the English one if they get too big.
  if (language !== 'en') return `content-${language}`
  const city = rest.match(/^phases\/(\d+)-/)
  if (city) {
    const n = Number(city[1])
    return `content-${LEG_ENDS.find(([end]) => n <= end)?.[1] ?? 'b2'}`
  }
  const level = rest.match(/^(?:examples|explanations|phrases)\/(a1|a2|b1|b2)\b/)
  return level ? `content-${level[1]}` : 'content-packs'
}

export default defineConfig({
  base,
  test: { setupFiles: ['src/testSetup.ts'] },
  build: {
    rolldownOptions: {
      // The chunks import each other in circles, so their modules must keep the order of the source.
      output: { strictExecutionOrder: true, codeSplitting: { includeDependenciesRecursively: false, groups: [{ name: contentChunk }] } },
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
        // The illustrated map's pictures (several MB) are not precached: each one is kept after its first view (English has about 700).
        runtimeCaching: [{
          urlPattern: ({ url }) => url.pathname.includes('/mapa/'),
          handler: 'CacheFirst',
          options: { cacheName: 'wordtrip-mapa', expiration: { maxEntries: 1500 } },
        }],
      },
    }),
  ],
})
