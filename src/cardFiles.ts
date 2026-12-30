import { DECKS, OTHER_TRIP_DECKS } from './content/en/whoami/index.ts'
import { SHOP_DECKS } from './content/en/whoami/shop.ts'
import { getSense } from './content/index.ts'
import { db } from './db/db.ts'
import { EXPLORER_PREFIX, explorerSenseId } from './explorer/explorer.ts'
import { whoAmIPictureId } from './whoami/picture.ts'

// What the .zip files of recordings and pictures share: file names that carry the word, for people,
// and the card's id, so the app finds the card again when the file is loaded. Ids only use lowercase
// letters, digits, `-` and `:`, and `:` is not allowed in file names, so it becomes `_`.

/** The word as it goes in a file name: "Take off!" → `take-off`. */
export const wordSlug = (word: string) =>
  word.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase() || 'card'

export const cardFileName = (label: string, senseId: string, extension: string) =>
  `${label}__${senseId.replaceAll(':', '_')}.${extension}`

export interface CardFileName {
  label: string
  senseId: string
  extension: string
}

/** Reads a name back; null for anything that doesn't carry an id. Folders and copies ("… (1).webp") work too. */
export function parseCardFileName(path: string): CardFileName | null {
  const match = /^([a-z0-9-]+)__([a-z0-9_-]+)(?: ?\(\d+\))?\.([a-z0-9]+)$/.exec((path.split('/').pop() ?? '').toLowerCase())
  return match && { label: match[1], senseId: match[2].replaceAll('_', ':'), extension: match[3] }
}

const pad = (n: number) => String(n).padStart(2, '0')
/** The day in a file name: `2026-12-02`. */
export const dayName = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

/** The words of the cards on this device, the app's (study and Who am I? cards) and the learner's own, by id. */
export async function cardWords() {
  const own = new Map((await db.explorer.toArray()).map((e) => [explorerSenseId(e.id!), e.custom?.lemma ?? e.word]))
  const game = new Map([...OTHER_TRIP_DECKS, ...DECKS, ...SHOP_DECKS].flatMap((d) => d.cards.map((c) => [whoAmIPictureId(c.id), c.answer] as const)))
  const isOwn = (id: string) => id.startsWith(EXPLORER_PREFIX)
  const wordOf = (id: string) => (isOwn(id) ? own.get(id) : getSense(id)?.lemma ?? game.get(id))
  return {
    wordOf,
    /** Whether a file belongs to a card here. Own words are numbered on each device, so theirs must also match the word. */
    matches: (id: string, slug: string) => {
      const word = wordOf(id)
      return word !== undefined && (!isOwn(id) || wordSlug(word) === slug)
    },
  }
}

export interface ImportResult {
  saved: number
  /** Files whose card is not on this device (an own word still missing: load the backup first). */
  noCard: number
  unreadable: number
  /** Pictures left out because the device already holds the limit. */
  overLimit: number
}

export const emptyResult = (): ImportResult => ({ saved: 0, noCard: 0, unreadable: 0, overLimit: 0 })
