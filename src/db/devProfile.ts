import { createBackup, restoreBackup } from './backup.ts'
import { DB_NAME, DEV_DB_NAME, MAIN_DB_NAME, WordTripDB } from './db.ts'
import { setDevMode } from '../dev.ts'
import { forgetSimulation } from '../devSim.ts'

// The developer mode works on its own test profile (another database, `wordtrip-dev`), so what is
// tried there never mixes with the real trip. The first time, it starts as a copy of the real trip;
// Ajustes can copy it again or start it from zero. The app reloads to open the other database.

/** Replaces everything in `target` with a copy of `source` (all the tables of the backup). */
export async function copyTrip(source: WordTripDB, target: WordTripDB): Promise<void> {
  await restoreBackup(target, await createBackup(source))
}

/** Wipes a database, leaving it as a first launch (the setup screen opens). */
export async function wipeTrip(target: WordTripDB): Promise<void> {
  await target.transaction('rw', target.tables, async () => { await Promise.all(target.tables.map((t) => t.clear())) })
}

const reload = () => window.location.reload()

/** Turns the developer mode on: the test profile starts as a copy of the trip the first time. */
export async function enterDevMode(): Promise<void> {
  const dev = new WordTripDB(DEV_DB_NAME)
  if (!(await dev.profile.get('me'))) await copyTrip(new WordTripDB(MAIN_DB_NAME), dev)
  dev.close()
  setDevMode(true)
  reload()
}

/** Back to the real trip, exactly as it was left. */
export function leaveDevMode(): void {
  setDevMode(false)
  reload()
}

/** The test profile of the language in use, again as a copy of the real trip (`fresh`: from zero, with the setup screen). */
export async function resetDevProfile(fresh: boolean): Promise<void> {
  const dev = new WordTripDB(DB_NAME)
  if (fresh) await wipeTrip(dev)
  else await copyTrip(new WordTripDB(MAIN_DB_NAME), dev)
  forgetSimulation()
  dev.close()
  reload()
}
