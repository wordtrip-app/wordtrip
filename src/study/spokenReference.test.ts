import { describe, expect, it } from 'vitest'
import { packs } from '../content/index.ts'
import { spokenReference } from './spokenReference.ts'

describe('spokenReference', () => {
  it('says the chapter and the verses instead of a time', () => {
    expect(spokenReference('Numbers 22:28')).toBe('Numbers, chapter 22, verse 28.')
    expect(spokenReference('1 Samuel 17:45-47')).toBe('First Samuel, chapter 17, verses 45 to 47.')
    expect(spokenReference('Psalm 23:1-4')).toBe('Psalm 23, verses 1 to 4.')
    expect(spokenReference('Exodus 20:3, 12-15')).toBe('Exodus, chapter 20, verses 3, 12 to 15.')
  })
  it('knows the format of every passage of the shop', () => {
    const references = packs.flatMap((p) => p.senses.flatMap((s) => (s.passage ? [s.passage.reference] : [])))
    expect(references.length).toBeGreaterThan(0)
    expect(references.filter((r) => /:|^\d/.test(spokenReference(r)))).toEqual([])
  })
})
