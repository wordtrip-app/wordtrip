import { describe, expect, it } from 'vitest'
import type { Detour, ExplorerEntry } from '../db/db.ts'
import { ownVocabulary } from './vocabulary.ts'

const at = new Date('2026-12-01')
const detour = (id: number, kind: 'deck' | 'song' | 'trip'): Detour =>
  ({ id, name: `D${id}`, textWords: 0, createdAt: at, [kind]: {} }) as unknown as Detour
const entry = (id: number, detourId?: number): ExplorerEntry =>
  ({ id, word: `w${id}`, status: 'ready', detourId, createdAt: at }) as ExplorerEntry

describe('ownVocabulary', () => {
  it('counts the Porta-luvas decks and the Rádio songs with their cards', () => {
    const detours = [detour(1, 'deck'), detour(2, 'deck'), detour(3, 'song'), detour(4, 'trip')]
    const entries = [entry(1, 1), entry(2, 1), entry(3, 2), entry(4, 3), entry(5, 4), entry(6)]
    expect(ownVocabulary(detours, entries)).toEqual({ decks: 2, deckCards: 3, songs: 1, songCards: 1 })
  })

  it('is all zero without any deck or song', () => {
    expect(ownVocabulary([], [entry(1)])).toEqual({ decks: 0, deckCards: 0, songs: 0, songCards: 0 })
  })
})
