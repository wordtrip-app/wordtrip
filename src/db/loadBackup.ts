import { isDevMode } from '../dev.ts'
import { forgetSimulation } from '../devSim.ts'
import { migrateKm } from '../game/kmMigration.ts'
import { resetOldNumbersTrail } from '../numbers/store.ts'
import { decodeBackup, restoreBackup } from './backup.ts'
import { db } from './db.ts'

/** Loads a backup file's text into the app (Ajustes and the first screen), then brings old data up to date. */
export async function loadBackupText(text: string): Promise<void> {
  await restoreBackup(db, decodeBackup(text))
  if (isDevMode()) forgetSimulation()
  await migrateKm()
  await resetOldNumbersTrail()
}
