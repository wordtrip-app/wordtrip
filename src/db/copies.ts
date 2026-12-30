import Dexie, { type EntityTable } from 'dexie'
import { backupHash, createBackup, encodeBackup, type BackupFile, type OwnWordMedia } from './backup.ts'
import { db, DB_NAME, type WordTripDB } from './db.ts'
import { tripSummary, type TripSummary } from './tripSummary.ts'

// "Cópias da viagem": the app keeps the last trips by itself, so nothing that replaces a trip is
// final. They live in a database of their own (one per trip database), which "Zerar tudo" leaves
// alone. Deleting the app or the browser's data still deletes them: that is what the Drive is for.

export const MAX_COPIES = 5
/** Of the copies the sync makes, only these many stay, so a day of many syncs doesn't push the older days out. */
export const MAX_SYNC_COPIES = 2
const SYNC_REASONS: CopyReason[] = ['sync', 'merge', 'drive']

export type CopyReason = 'open' | 'load' | 'back' | 'reset' | 'sync' | 'merge' | 'drive'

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

/** A copy with bosses made up by the 🧪 simulator: it is not the learner's trip. Read from the text, so it knows copies of any version. */
export const isSimulatedCopy = (copy: Pick<TripCopy, 'text'>): boolean => copy.text.includes('"simulated":true')

/** Recordings and pictures of the learner's own words that left with a replaced trip, waiting for it to come back. */
interface ParkedMedia extends OwnWordMedia {
  id?: number
}

/** The trip as this device and the Drive had it at the last sync: what each side changed since is measured against it. */
export interface SyncBase {
  id: 'drive'
  /** modifiedTime of the Drive's file it matches. */
  remoteTime: string
  text: string
}

export class CopiesDB extends Dexie {
  copies!: EntityTable<TripCopy, 'id'>
  media!: EntityTable<ParkedMedia, 'id'>
  base!: EntityTable<SyncBase, 'id'>
  constructor(name: string) {
    super(name)
    this.version(1).stores({ copies: '++id, at', media: '++id, word' })
    this.version(2).stores({ base: 'id' })
  }
}

export const copiesDb = new CopiesDB(`${DB_NAME}-copies`)

/** Keeps a copy of a trip (this device's or one just downloaded). An empty trip, or one already kept, is skipped. Returns the copy's id. */
export async function keepCopy(backup: BackupFile, reason: CopyReason, now = new Date(), store = copiesDb): Promise<number | undefined> {
  const summary = tripSummary(backup)
  if (!summary) return undefined
  const hash = backupHash(backup)
  return store.transaction('rw', store.copies, async () => {
    const same = (await store.copies.toArray()).find((c) => c.hash === hash)
    // Seen again, it is the newest one: it must not be the next to leave.
    if (same) await store.copies.update(same.id!, { at: now })
    const id = same?.id ?? ((await store.copies.add({ at: now, reason, hash, summary, text: encodeBackup(backup) })) as number)
    const all = await store.copies.orderBy('at').reverse().toArray()
    const extra = all.filter((c) => SYNC_REASONS.includes(c.reason)).slice(MAX_SYNC_COPIES)
    const kept = all.filter((c) => !extra.includes(c))
    await store.copies.bulkDelete([...extra, ...kept.slice(MAX_COPIES)].map((c) => c.id!))
    return id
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
