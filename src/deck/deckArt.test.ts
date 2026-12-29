import { describe, expect, it } from 'vitest'
import { deckArtFile, deckBoss, type DeckFamily } from './deckArt.ts'

const FAMILIES: DeckFamily[] = ['finds', 'trips', 'radio']

describe('deck pictures', () => {
  it('changes the cover and the mini-boss with the size of the deck', () => {
    expect([10, 12, 13, 24, 25, 30].map((n) => deckArtFile('finds', n))).toEqual(['finds-1.webp', 'finds-1.webp', 'finds-2.webp', 'finds-2.webp', 'finds-3.webp', 'finds-3.webp'])
    expect(deckArtFile('radio', 30, true)).toBe('radio-3-chefao.webp')
    expect(new Set(FAMILIES.flatMap((f) => [10, 20, 30].map((n) => deckBoss(f, n).name))).size).toBe(9)
  })

  it('has every picture in public/mapa/v2/porta-luvas', () => {
    const drawn = Object.keys(import.meta.glob('../../public/mapa/v2/porta-luvas/*.webp')).map((path) => path.split('/').pop()!).sort()
    const used = FAMILIES.flatMap((f) => [10, 20, 30].flatMap((n) => [deckArtFile(f, n), deckArtFile(f, n, true)])).sort()
    expect(used).toEqual(drawn)
  })
})
