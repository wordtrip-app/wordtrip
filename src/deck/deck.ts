import type { Detour, ExplorerEntry } from '../db/db.ts'

// 🧤 Porta-luvas: decks of the learner's own words, made in the Diário. Pure rules, no React and
// no database. A deck is a `detours` row with `deck`; its words are Diário entries with its
// `detourId`. A word of the learner's is in one deck at most; outside a deck it is not studied.

export const DECK_MIN = 10
export const DECK_MAX = 30
export const DECK_NAME_MAX = 40
/** With more decks than this, a shelf shows its decks in collapsibles by letter. */
export const SHELF_BY_LETTER = 15

export type Shelf = NonNullable<Detour['deck']>['shelf']

export const DECK_SHELVES: Record<Shelf, { icon: string; name: string; base: string }> = {
  finds: { icon: '🔖', name: 'Achados', base: 'Baralho' },
  trips: { icon: '🛣️', name: 'Passeios', base: 'Passeio' },
}

/** Decks (drafts left out) of the given rows. */
export const decksOf = (rows: Detour[]) => rows.filter((d) => d.deck && !d.deck.draft)
export const draftsOf = (rows: Detour[]) => rows.filter((d) => d.deck?.draft)

/** Words ready to go into a 🔖 Achados deck: completed, not in a deck or a song, and not from a 🛣️ Passeio. */
export const looseEntries = (entries: ExplorerEntry[]) => entries.filter((e) => e.status === 'ready' && e.detourId === undefined && e.tripId === undefined)

/** The 🛣️ Passeios (imported texts) among the rows, drafts included. */
export const tripsOf = (rows: Detour[]) => rows.filter((d) => d.trip)
/** The decks made from a Passeio. */
export const tripDecks = (rows: Detour[], tripId: number) => decksOf(rows).filter((d) => d.deck?.tripId === tripId)
/** A Passeio's set-up words out of its decks (they sit in its 📋 Sobras with the words never set up). */
export const tripLooseEntries = (entries: ExplorerEntry[], tripId: number) => entries.filter((e) => e.tripId === tripId && e.detourId === undefined)
/** How many words wait in a Passeio's 📋 Sobras. */
export const leftoverCount = (trip: Detour, entries: ExplorerEntry[]) => (trip.trip?.leftovers.length ?? 0) + tripLooseEntries(entries, trip.id ?? -1).length

/**
 * The name of a deck left without one: "Baralho N", N one more than the biggest number already
 * used by the shelf's default names (named decks don't count). "Baralho 1", "Cozinha" → "Baralho 2".
 */
export function defaultDeckName(names: string[], base: string): string {
  const re = new RegExp(`^${base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} (\\d+)$`)
  const used = names.map((n) => Number(re.exec(n.trim())?.[1] ?? 0))
  return `${base} ${Math.max(0, ...used) + 1}`
}

/** The deck's name as typed, trimmed and cut at `max`, or the default one. */
export function deckName(typed: string, names: string[], base: string, max = DECK_NAME_MAX): string {
  const name = typed.trim().slice(0, max).trim()
  return name || defaultDeckName(names, base)
}

/** What still blocks a deck: too few or too many words. */
export function deckProblem(count: number): string | undefined {
  if (count < DECK_MIN) return `Escolha pelo menos ${DECK_MIN} palavras (faltam ${DECK_MIN - count}).`
  if (count > DECK_MAX) return `Um baralho tem no máximo ${DECK_MAX} palavras (tire ${count - DECK_MAX}).`
  return undefined
}

/** Shortcut of the choice screen: the oldest or newest N words, by when they were saved. */
export function pickShortcut(entries: ExplorerEntry[], kind: 'oldest' | 'newest', n: number): number[] {
  const sorted = [...entries].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
  const list = kind === 'oldest' ? sorted : sorted.reverse()
  return list.slice(0, n).flatMap((e) => (e.id === undefined ? [] : [e.id]))
}

/** Decks in alphabetical order, in groups by letter once the shelf has more than SHELF_BY_LETTER. */
export function shelfGroups<T extends { name: string }>(decks: T[]): { letter?: string; decks: T[] }[] {
  const sorted = [...decks].sort((a, b) => a.name.localeCompare(b.name, 'pt', { sensitivity: 'base', numeric: true }))
  if (sorted.length <= SHELF_BY_LETTER) return [{ decks: sorted }]
  const groups = new Map<string, T[]>()
  for (const d of sorted) {
    const first = d.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().charAt(0).toUpperCase()
    const letter = /[A-Z]/.test(first) ? first : '#'
    groups.set(letter, [...(groups.get(letter) ?? []), d])
  }
  return [...groups].map(([letter, list]) => ({ letter, decks: list }))
}

/** The 📢 Quadro notice step: one notice per full ten of saved words waiting in 📥 Completar palavras (10, 20…), or 0 below ten. */
export const inboxNoticeStep = (waiting: number) => Math.floor(waiting / DECK_MIN)
