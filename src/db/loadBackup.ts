import { isDevMode } from '../dev.ts'
import { forgetSimulation } from '../devSim.ts'
import { migrateKm } from '../game/kmMigration.ts'
import { resetOldNumbersTrail } from '../numbers/store.ts'
import { decodeBackup, restoreBackup } from './backup.ts'
import { COURSE, LANGUAGE } from '../language.ts'
import { db, type Profile } from './db.ts'

/** Loads a backup file's text into the app (Ajustes and the first screen), then brings old data up to date. */
export async function loadBackupText(text: string): Promise<void> {
  const backup = decodeBackup(text)
  // A trip of another language would mix two courses in one database.
  const profile = backup.tables.profile?.[0] as Partial<Profile> | undefined
  if (profile && (profile.language ?? 'en') !== LANGUAGE) throw new Error(`Este seguro é de outro idioma. Aqui você está no curso de ${COURSE.name}.`)
  await restoreBackup(db, backup)
  if (isDevMode()) forgetSimulation()
  await migrateKm()
  await resetOldNumbersTrail()
}
