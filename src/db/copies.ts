import Dexie, { type EntityTable } from 'dexie'
import { backupHash, createBackup, encodeBackup, type BackupFile, type OwnWordMedia } from './backup.ts'
import { db, DB_NAME, type WordTripDB } from './db.ts'
import { tripSummary, type TripSummary } from './tripSummary.ts'

// "Cópias da viagem": the app keeps the last trips by itself, so nothing that replaces a trip is
// final. They live in a database of their own (one per trip database), which "Zerar tudo" leaves
// alone. Deleting the app or the browser's data still deletes them: that is what the Drive is for.

export const MAX_COPIES = 5

export type CopyReason = 'open' | 'load' | 'back' | 'reset' | 'sync' | 'drive'

export interface TripCopy {
  id?: number
  at: Date
  reason: CopyReason
  /** Fingerprint of the trip, so the same trip is never kept twice. */
  hash: string
  summary: TripSummary
  /** The trip as a backup file's text. */
  text: string
}

/** Recordings and pictures of the learner's own words that left with a replaced trip, waiting for it to come back. */
interface ParkedMedia extends OwnWordMedia {
  id?: number
}

export class CopiesDB extends Dexie {
  copies!: EntityTable<TripCopy, 'id'>
  media!: EntityTable<ParkedMedia, 'id'>
  constructor(name: string) {
    super(name)
    this.version(1).stores({ copies: '++id, at', media: '++id, word' })
  }
}

export const copiesDb = new CopiesDB(`${DB_NAME}-copies`)

/** Keeps a copy of a trip (this device's or one just downloaded). An empty trip, or one already kept, is skipped. */
export async function keepCopy(backup: BackupFile, reason: CopyReason, now = new Date(), store = copiesDb): Promise<void> {
  const summary = tripSummary(backup)
  if (!summary) return
  const hash = backupHash(backup)
  await store.transaction('rw', store.copies, async () => {
    const same = (await store.copies.toArray()).find((c) => c.hash === hash)
    // Seen again, it is the newest one: it must not be the next to leave.
    if (same) await store.copies.update(same.id!, { at: now })
    else await store.copies.add({ at: now, reason, hash, summary, text: encodeBackup(backup) })
    const old = await store.copies.orderBy('at').reverse().offset(MAX_COPIES).primaryKeys()
    await store.copies.bulkDelete(old)
  })
}

/** Keeps a copy of the trip on this device. */
export const copyThisTrip = async (reason: CopyReason, source: WordTripDB = db, now = new Date(), store = copiesDb) =>
  keepCopy(await createBackup(source, now), reason, now, store)

/** When the app opens: at most one copy a day, so a busy day does not push the older ones out. */
export async function dailyCopy(source: WordTripDB = db, now = new Date(), store = copiesDb): Promise<void> {
  const last = await store.copies.orderBy('at').filter((c) => c.reason === 'open').last()
  if (last && last.at.toDateString() === now.toDateString()) return
  await copyThisTrip('open', source, now, store)
}

/** The copies, newest first. */
export const listCopies = (store = copiesDb) => store.copies.orderBy('at').reverse().toArray()

export async function parkMedia(media: OwnWordMedia[], store = copiesDb): Promise<void> {
  if (media.length) await store.media.bulkAdd(media)
}

/** Takes back what was parked for these words. */
export async function takeParkedMedia(words: string[], store = copiesDb): Promise<OwnWordMedia[]> {
  const found = await store.media.where('word').anyOf(words).toArray()
  await store.media.bulkDelete(found.map((m) => m.id!))
  return found
}

export async function deleteCopies(store = copiesDb): Promise<void> {
  await Promise.all([store.copies.clear(), store.media.clear()])
}
