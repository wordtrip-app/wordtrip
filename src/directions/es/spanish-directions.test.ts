import { expect, test, vi } from 'vitest'

vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'es' }
  vi.stubGlobal('localStorage', { getItem: (key: string) => saved[key] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { allExtraWords } from '../../favorites/extraWords.ts'
import { CHALLENGES, BOSS_ROUTES } from '../trail.ts'

test.each(CHALLENGES.map((c) => [c.id, c] as const))('%s has 30 Spanish words and routes that end on its map', (_id, c) => {
  expect(c.words).toHaveLength(30)
  expect(new Set(c.words.map((w) => w.en)).size).toBe(30)
  expect(new Set(c.words.map((w) => w.pt)).size).toBe(30)
  expect(c.words.map((w) => w.en).filter((en) => /\b(the|street|left|right)\b/i.test(en))).toEqual([])
  expect(c.routes.length).toBeGreaterThanOrEqual(BOSS_ROUTES)
  for (const r of c.routes) expect(c.map.places.some((p) => p.id === r.to), r.text).toBe(true)
  for (const p of c.map.places) {
    expect(p.en, p.id).toBeTruthy()
    expect(p.en, p.id).not.toMatch(/^the /)
  }
  for (const text of [c.about, c.map.intro]) expect(text).not.toMatch(/inglês/)
})

test('gives every word of the side trails an id of its own and a pronunciation', () => {
  const all = allExtraWords()
  expect(new Set(all.map((s) => s.id)).size).toBe(all.length)
  expect(all.filter((s) => !s.ipaUS || !s.ipaUK).map((s) => s.lemma)).toEqual([])
})
