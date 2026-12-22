import { toCardPicture } from '../components/photo.ts'
import { getSense } from '../content/index.ts'
import { db, type CardPicture } from '../db/db.ts'
import { EXPLORER_PREFIX, explorerSenseId } from '../explorer/explorer.ts'
import { buildZip, readZip } from '../recordings/zip.ts'
import { parsePictureName, pictureFileName, wordSlug } from './names.ts'

// 📷 The learner's own pictures on the cards: one per card, at most MAX_PICTURES on the device, and
// a .zip to take them to another device (they are left out of the backup and the Drive sync).

/** Around 25 MB in all, a size every phone's browser keeps without trouble. */
export const MAX_PICTURES = 500

export class PictureLimitError extends Error {}

/** Saves (or replaces) the card's picture, already cut to the standard square. */
export async function savePicture(senseId: string, image: Blob, now = new Date()): Promise<void> {
  await db.transaction('rw', db.cardPictures, async () => {
    const replacing = !!(await db.cardPictures.get(senseId))
    if (!replacing && (await db.cardPictures.count()) >= MAX_PICTURES) throw new PictureLimitError()
    await db.cardPictures.put({ senseId, image, at: now })
  })
}

export const deletePicture = (senseId: string) => db.cardPictures.delete(senseId)

/** The word of every card that can have a picture and is on this device: the app's and the learner's own. */
async function wordFinder(): Promise<(senseId: string) => string | undefined> {
  const own = new Map((await db.explorer.toArray()).map((e) => [explorerSenseId(e.id!), e.custom?.lemma ?? e.word]))
  return (id) => (id.startsWith(EXPLORER_PREFIX) ? own.get(id) : getSense(id)?.lemma)
}

/** Every picture in one .zip, each named after its card. */
export async function picturesZip(pictures: CardPicture[]): Promise<Blob> {
  const wordOf = await wordFinder()
  const entries = await Promise.all(pictures.map(async (p) => ({
    name: pictureFileName(p.senseId, wordOf(p.senseId) ?? '', p.image.type),
    data: new Uint8Array(await p.image.arrayBuffer()),
    date: p.at,
  })))
  return new Blob([buildZip(entries).buffer as ArrayBuffer], { type: 'application/zip' })
}

export interface ImportResult {
  saved: number
  /** Pictures whose card is not on this device (an own word still missing: load the backup first). */
  noCard: number
  unreadable: number
  /** Left out because the device already holds MAX_PICTURES. */
  overLimit: number
}

/**
 * Puts the pictures of a .zip back on their cards, replacing the ones already there. Own words are
 * numbered on each device, so theirs must also match the word. `convert` only changes in tests.
 */
export async function importPictures(file: Blob, now = new Date(), convert = toCardPicture): Promise<ImportResult> {
  const wordOf = await wordFinder()
  const result: ImportResult = { saved: 0, noCard: 0, unreadable: 0, overLimit: 0 }
  for (const entry of await readZip(new Uint8Array(await file.arrayBuffer()))) {
    const name = parsePictureName(entry.name)
    if (!name) continue
    const word = wordOf(name.senseId)
    if (word === undefined || (name.senseId.startsWith(EXPLORER_PREFIX) && wordSlug(word) !== name.slug)) {
      result.noCard++
      continue
    }
    try {
      await savePicture(name.senseId, await convert(new Blob([entry.data as Uint8Array<ArrayBuffer>], { type: name.type })), now)
      result.saved++
    } catch (e) {
      if (e instanceof PictureLimitError) result.overLimit++
      else result.unreadable++
    }
  }
  return result
}
