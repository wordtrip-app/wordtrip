import { explorerSenseId } from '../explorer/explorer.ts'
import type { WordTripDB } from './db.ts'

// "Seguro do motorhome": the whole progress saved to a JSON file and loaded back later.
// Dates are written as {"$date": "<ISO>"} so they come back as real dates.

export const BACKUP_APP = 'wordtrip'
export const BACKUP_VERSION = 1

export interface BackupFile {
  app: typeof BACKUP_APP
  version: number
  exportedAt: Date
  tables: Record<string, unknown[]>
}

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
  return { app: BACKUP_APP, version: BACKUP_VERSION, exportedAt: now, tables }
}

/** Replaces everything in the database with the backup's contents. Unknown tables are ignored; recordings and pictures stay. */
export async function restoreBackup(db: WordTripDB, backup: BackupFile): Promise<void> {
  await db.transaction('rw', db.tables, async () => {
    const ownWordsBefore = await db.explorer.toArray()
    for (const table of backedUpTables(db)) {
      await table.clear()
      const rows = backup.tables[table.name]
      if (Array.isArray(rows) && rows.length) await table.bulkPut(rows)
    }
    // Own words are numbered on each device: a picture or a recording stays only if its number is still the same word.
    const kept = new Map((await db.explorer.toArray()).map((e) => [e.id, +e.createdAt]))
    const gone = ownWordsBefore.filter((e) => kept.get(e.id) !== +e.createdAt).map((e) => explorerSenseId(e.id!))
    await db.cardPictures.bulkDelete(gone)
    await db.recordings.where('senseId').anyOf(gone).delete()
    // The restored file counts as the latest backup, so the reminder does not fire right away.
    const settings = await db.settings.get('app')
    if (settings) await db.settings.put({ ...settings, lastBackupAt: backup.exportedAt })
  })
}

export const backupFileName = (now: Date) =>
  `wordtrip-seguro-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}.json`

/** True when the reminder is on and the last backup (or the trip's start) is older than the interval. */
export function backupDue(reminderDays: number, lastBackupAt: Date | undefined, tripStart: Date | undefined, now: Date): boolean {
  if (!reminderDays) return false
  const since = lastBackupAt ?? tripStart
  if (!since) return false
  return now.getTime() - since.getTime() >= reminderDays * 86_400_000
}
