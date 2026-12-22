import { cardWords, emptyResult, type ImportResult } from '../cardFiles.ts'
import { toCardPicture } from '../components/photo.ts'
import { db, type CardPicture } from '../db/db.ts'
import { buildZip, readZip } from '../recordings/zip.ts'
import { parsePictureName, pictureFileName } from './names.ts'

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

/** Every picture in one .zip, each named after its card. */
export async function picturesZip(pictures: CardPicture[]): Promise<Blob> {
  const { wordOf } = await cardWords()
  const entries = await Promise.all(pictures.map(async (p) => ({
    name: pictureFileName(p.senseId, wordOf(p.senseId) ?? '', p.image.type),
    data: new Uint8Array(await p.image.arrayBuffer()),
    date: p.at,
  })))
  return new Blob([buildZip(entries).buffer as ArrayBuffer], { type: 'application/zip' })
}

/**
 * Puts the pictures of a .zip back on their cards, replacing the ones already there.
 * `convert` only changes in tests.
 */
export async function importPictures(file: Blob, now = new Date(), convert = toCardPicture): Promise<ImportResult> {
  const { matches } = await cardWords()
  const result = emptyResult()
  for (const entry of await readZip(new Uint8Array(await file.arrayBuffer()))) {
    const name = parsePictureName(entry.name)
    if (!name) continue
    if (!matches(name.senseId, name.slug)) {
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
