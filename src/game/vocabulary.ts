import type { Detour, ExplorerEntry } from '../db/db.ts'

// The learner's own vocabulary for the Dashboard's 📚 Tamanho do vocabulário: decks of the
// 🧤 Porta-luvas and songs of the 📻 Rádio, with the cards in each (a card points to its deck or
// song by `detourId`).

export interface OwnVocabulary {
  decks: number
  deckCards: number
  songs: number
  songCards: number
}

export function ownVocabulary(detours: Detour[], entries: ExplorerEntry[]): OwnVocabulary {
  const deckIds = new Set(detours.filter((d) => d.deck).map((d) => d.id))
  const songIds = new Set(detours.filter((d) => d.song).map((d) => d.id))
  const inside = (ids: Set<number | undefined>) => entries.filter((e) => e.detourId !== undefined && ids.has(e.detourId)).length
  return { decks: deckIds.size, deckCards: inside(deckIds), songs: songIds.size, songCards: inside(songIds) }
}
