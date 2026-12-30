import { vi } from 'vitest'

// The same checks of the course content (src/content/content.test.ts), now with the 🎡 British
// trip in place of the American one: cards, conversations and bosses follow the same rules.
vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.trip': 'uk' }
  vi.stubGlobal('localStorage', { getItem: (k: string) => saved[k] ?? null, setItem: () => {}, removeItem: () => {} })
})

await import('../../content.test.ts')
