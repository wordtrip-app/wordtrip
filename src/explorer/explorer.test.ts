import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { phases } from '../content/index.ts'
import { db } from '../db/db.ts'
import { buildQueue } from '../study/session.ts'
import { captureWord, explorerSenseId, groupByLetter, journalEntryOf, letterOf, makeGap, senseOfEntry, sentenceWith } from './explorer.ts'

describe('makeGap', () => {
  it('blanks the word or one of its forms', () => {
    expect(makeGap('She went home early.', 'go')).toEqual({ text: 'She ____ home early.', answer: 'went' })
    expect(makeGap('Prices are soaring this year', 'soar')).toEqual({ text: 'Prices are ____ this year', answer: 'soaring' })
    expect(makeGap('Serendipity is nice', 'serendipity')).toEqual({ text: '____ is nice', answer: 'Serendipity' })
  })

  it('handles expressions with spaces', () => {
    expect(makeGap('Can you Pick Up the kids?', 'pick up')).toEqual({ text: 'Can you ____ the kids?', answer: 'Pick Up' })
  })

  it('returns null when the word is missing', () => {
    expect(makeGap('Nothing to see here', 'bank')).toBeNull()
  })
})

describe('explorer words in sessions', () => {
  const now = new Date('2026-11-27T10:00:00')

  beforeEach(async () => {
    await db.delete()
    await db.open()
  })

  it('stay out of the daily session, and are studied in their deck with the extra quota', async () => {
    const routeSense = phases[1].senses[10]
    const id = await db.explorer.add({
      word: 'soar',
      status: 'ready',
      custom: {
        lemma: 'soar',
        pos: 'verb',
        definition: 'rise rapidly',
        gap: { text: 'Prices are ____', answer: 'soaring' },
        synonyms: [],
      },
      createdAt: new Date('2026-11-27T09:00:00'),
    })
    await db.explorer.add({ word: routeSense.lemma, status: 'ready', senseId: routeSense.id, createdAt: new Date('2026-11-27T09:30:00') })
    await db.explorer.add({ word: 'later', status: 'inbox', createdAt: now })

    const queue = await buildQueue('new', now)
    expect(queue.some((q) => q.sense.id === explorerSenseId(id as number))).toBe(false)
    expect(queue.every((q) => q.card.source === 'route')).toBe(true)

    // In a deck: its first session brings the tasting, as the Diário card.
    const deckId = (await db.detours.add({ name: 'Baralho 1', textWords: 0, deck: { shelf: 'finds' }, createdAt: now })) as number
    await db.explorer.update(id as number, { detourId: deckId })
    const deck = await buildQueue('detour', now, deckId)
    expect(deck.map((q) => q.sense.id)).toEqual([explorerSenseId(id as number)])
    expect(deck[0].card.source).toBe('explorer')
  })
})

describe('saving a word from the dictionary', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
  })

  it('keeps the card sentence when the word is in it, otherwise the definition', () => {
    expect(sentenceWith('wobbly', 'The old table was a bit wobbly.', 'not steady')).toBe('The old table was a bit wobbly.')
    expect(sentenceWith('steady', 'The old table was a bit wobbly.', 'not steady')).toBe('not steady')
    expect(sentenceWith('nothing', 'A sentence.', 'A definition.')).toBe('A sentence.')
  })

  it('finds a word already in the Diário, whatever the case', async () => {
    expect(await journalEntryOf('wobbly')).toBeUndefined()
    await captureWord('Wobbly', 'The old table was a bit wobbly.', 'Card de table')
    const entry = await journalEntryOf('wobbly')
    expect(entry?.status).toBe('inbox')
    expect(entry?.sentence).toBe('The old table was a bit wobbly.')
    expect(entry?.source).toBe('Card de table')
  })
})

describe('translations of a word of the learner', () => {
  it('keep the word, the meaning and the sentence apart', () => {
    const sense = senseOfEntry({
      id: 7,
      word: 'before',
      status: 'ready',
      createdAt: new Date(),
      custom: {
        lemma: 'before',
        pos: 'adverb',
        definition: 'earlier in time; previously',
        gap: { text: 'Can I taste the cheese ____ I buy it?', answer: 'before', pt: 'Posso provar o queijo antes de comprar?' },
        translationPt: 'antes',
        meaningPt: 'antes no tempo; anteriormente',
        synonyms: [],
      },
    })
    expect(sense?.translationPt).toBe('antes')
    expect(sense?.definitionPt).toBe('antes no tempo; anteriormente')
    expect(sense?.examples[0].pt).toBe('Posso provar o queijo antes de comprar?')
  })
})

describe('Minhas palavras by letter', () => {
  it('files words under their first letter, in alphabetical order', () => {
    const groups = groupByLetter(['soar', 'before', 'Blurt', 'grumpy', 'banter', '3D'], (w) => w)
    expect(groups.map((g) => g.letter)).toEqual(['B', 'G', 'S', '#'])
    expect(groups[0].items).toEqual(['banter', 'before', 'Blurt'])
  })

  it('ignores accents and case', () => {
    expect(letterOf('éclair')).toBe('E')
    expect(letterOf(' zest')).toBe('Z')
  })
})
