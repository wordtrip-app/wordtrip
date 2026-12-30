import { explorerSenseId } from '../explorer/explorer.ts'
import { fingerprint } from '../sync/plan.ts'
import type { BossAttempt, CardPicture, ExplorerEntry, Recording, WordTripDB } from './db.ts'

// "Seguro da viagem": the whole progress saved to a JSON file and loaded back later.
// Dates are written as {"$date": "<ISO>"} so they come back as real dates.

export const BACKUP_APP = 'wordtrip'
export const BACKUP_VERSION = 1
/** How the test profile's databases end, in every language (DEV_DB_NAME in db.ts). */
const TEST_DB_SUFFIX = '-dev'

export interface BackupFile {
  app: typeof BACKUP_APP
  version: number
  exportedAt: Date
  /** Saved from the developer mode's test profile, not from the learner's trip. */
  test?: true
  tables: Record<string, unknown[]>
}

/** Whether a trip comes from the test profile: marked when saved, or with bosses made up by the 🧪 simulator (files from before the mark). */
export const isTestTrip = (backup: Pick<BackupFile, 'test' | 'tables'>): boolean =>
  !!backup.test || ((backup.tables.bossAttempts ?? []) as BossAttempt[]).some((a) => a.simulated)

export function encodeBackup(backup: BackupFile): string {
  return JSON.stringify(backup, function (this: Record<string, unknown>, key, value) {
    const raw = this[key]
    return raw instanceof Date ? { $date: raw.toISOString() } : value
  })
}

export function decodeBackup(text: string): BackupFile {
  let data: unknown
  try {
    data = JSON.parse(text, (_key, value) =>
      value && typeof value === 'object' && typeof value.$date === 'string' && Object.keys(value).length === 1 ? new Date(value.$date) : value,
    )
  } catch {
    throw new Error('O arquivo não é um seguro do WordTrip válido.')
  }
  const file = data as Partial<BackupFile>
  if (!file || file.app !== BACKUP_APP || typeof file.tables !== 'object' || file.tables === null) {
    throw new Error('O arquivo não é um seguro do WordTrip válido.')
  }
  if ((file.version ?? 0) > BACKUP_VERSION) {
    throw new Error('Este seguro foi feito por uma versão mais nova do app. Atualize o WordTrip e tente de novo.')
  }
  return file as BackupFile
}

/** Tables that stay on this device: the learner's voice recordings and card pictures (they would make the file huge). */
export const LOCAL_ONLY_TABLES = new Set(['recordings', 'cardPictures'])

/** The tables that go into a backup, the Drive sync and the data export. */
export const backedUpTables = (db: WordTripDB) => db.tables.filter((t) => !LOCAL_ONLY_TABLES.has(t.name))

/** Everything in the database, ready to be written to a file. */
export async function createBackup(db: WordTripDB, now = new Date()): Promise<BackupFile> {
  const tables: Record<string, unknown[]> = {}
  for (const table of backedUpTables(db)) tables[table.name] = await table.toArray()
  return { app: BACKUP_APP, version: BACKUP_VERSION, exportedAt: now, ...(db.name.endsWith(TEST_DB_SUFFIX) ? { test: true } : {}), tables }
}

/** Fingerprint of a trip: the same for two backups with the same progress. Settings (which change just by looking at Home) stay out. */
export const backupHash = (backup: BackupFile) => fingerprint(encodeBackup({ ...backup, exportedAt: new Date(0), tables: { ...backup.tables, settings: [] } }))

/** The recordings and pictures of one of the learner's own words. */
export interface OwnWordMedia {
  /** The word's key (ownWordKeys). */
  word: string
  recordings: Omit<Recording, 'senseId' | 'id'>[]
  picture?: Omit<CardPicture, 'senseId'>
}

/** Own words are numbered on each device, so what identifies one everywhere is when it was written down, and the word. */
export function ownWordKeys(entries: ExplorerEntry[]): Map<string, number> {
  const keys = new Map<string, number>()
  for (const e of [...entries].sort((a, b) => a.id! - b.id!)) {
    const base = `${+e.createdAt}|${e.word.toLowerCase()}`
    let key = base
    for (let n = 2; keys.has(key); n++) key = `${base}#${n}`
    keys.set(key, e.id!)
  }
  return keys
}

/** Puts an own word's recordings and picture on its card. What the card already has stays. */
export async function putOwnWordMedia(db: WordTripDB, entryId: number, media: OwnWordMedia): Promise<void> {
  const senseId = explorerSenseId(entryId)
  for (const r of media.recordings) {
    const id = `${senseId}#${r.slot}`
    if (!(await db.recordings.get(id))) await db.recordings.put({ ...r, id, senseId })
  }
  if (media.picture && !(await db.cardPictures.get(senseId))) await db.cardPictures.put({ ...media.picture, senseId })
}

/**
 * Replaces everything in the database with the backup's contents. Unknown tables are ignored.
 * Recordings and pictures stay on the device and follow their words, even if a word's number changed;
 * those of words the backup doesn't have are returned, for whoever wants to keep them. `keptOutside`:
 * the backup also exists off this device (a file, the Drive), unlike a copy kept here.
 */
export async function restoreBackup(db: WordTripDB, backup: BackupFile, keptOutside = true): Promise<OwnWordMedia[]> {
  return db.transaction('rw', db.tables, async () => {
    const before = ownWordKeys(await db.explorer.toArray())
    const media: OwnWordMedia[] = []
    for (const [word, id] of before) {
      const senseId = explorerSenseId(id)
      const [recordings, picture] = await Promise.all([db.recordings.where('senseId').equals(senseId).toArray(), db.cardPictures.get(senseId)])
      if (!recordings.length && !picture) continue
      media.push({ word, recordings: recordings.map(({ slot, audio, at }) => ({ slot, audio, at })), picture: picture && { image: picture.image, at: picture.at } })
      await db.recordings.where('senseId').equals(senseId).delete()
      await db.cardPictures.delete(senseId)
    }
    for (const table of backedUpTables(db)) {
      await table.clear()
      const rows = backup.tables[table.name]
      if (Array.isArray(rows) && rows.length) await table.bulkPut(rows)
    }
    const after = ownWordKeys(await db.explorer.toArray())
    const left: OwnWordMedia[] = []
    for (const m of media) {
      const id = after.get(m.word)
      if (id === undefined) left.push(m)
      else await putOwnWordMedia(db, id, m)
    }
    // The restored file counts as the latest backup, so the reminder does not fire right away.
    const settings = await db.settings.get('app')
    if (settings && keptOutside) await db.settings.put({ ...settings, lastBackupAt: backup.exportedAt })
    return left
  })
}

const two = (n: number) => String(n).padStart(2, '0')

/** "wordtrip-seguro-2026-12-30-10h42.json": the time tells apart two files of the same day. */
export const backupFileName = (now: Date, test = false) =>
  `wordtrip-${test ? 'teste' : 'seguro'}-${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}-${two(now.getHours())}h${two(now.getMinutes())}.json`

/** True when the reminder is on and the last backup (or the trip's start) is older than the interval. */
export function backupDue(reminderDays: number, lastBackupAt: Date | undefined, tripStart: Date | undefined, now: Date): boolean {
  if (!reminderDays) return false
  const since = lastBackupAt ?? tripStart
  if (!since) return false
  return now.getTime() - since.getTime() >= reminderDays * 86_400_000
}
