import { describe, expect, it } from 'vitest'
import { packs } from '../content/en/packs/index.ts'
import { ANSWER_IPA } from '../content/en/whoami/ipa.ts'
import { DECKS } from '../content/en/whoami/index.ts'
import { SHOP_DECKS } from '../content/en/whoami/shop.ts'
import { isMasterPack, packBossId } from './shop.ts'
import { packEntry, searchShop } from './shopSearch.ts'

const entries = packs.map(packEntry)
const names = (q: string) => searchShop(q, entries).map((h) => h.entry.name)

describe('lojinha search', () => {
  it('finds a theme by its title, on every letter and without accents', () => {
    expect(names('bibl').slice(0, 5).every((n) => n.startsWith('Bíblia'))).toBe(true)
  })
  it('finds the pack that teaches a word, in English or in Portuguese', () => {
    const pack = packs.find((p) => p.id === 'en:pack:pets')!
    const sense = pack.senses[4]
    expect(searchShop(sense.lemma, entries).some((h) => h.entry.id === pack.id && h.word?.id === sense.id)).toBe(true)
    expect(searchShop(sense.translationPt!.split(',')[0], entries).some((h) => h.entry.id === pack.id)).toBe(true)
  })
  it('shows nothing for an empty search or an unknown word', () => {
    expect(names('  ')).toEqual([])
    expect(names('xyzxyz')).toEqual([])
  })
})

describe('masters of the Bible packs', () => {
  it('are only the Bible packs, by the pack or its boss id', () => {
    expect(packs.filter((p) => isMasterPack(p.id)).map((p) => p.theme)).toEqual(['Bíblia 1', 'Bíblia 2', 'Bíblia 3', 'Bíblia 4', 'Bíblia 5'])
    expect(isMasterPack(packBossId('es:pack:bible-1'))).toBe(true)
  })
})

describe('Who am I? answers', () => {
  it('all have their pronunciation in both accents', () => {
    const cards = [...DECKS, ...SHOP_DECKS].flatMap((d) => d.cards)
    expect(cards.filter((c) => !ANSWER_IPA[c.answer]?.every(Boolean)).map((c) => c.answer)).toEqual([])
  })
})
