import { db as appDb, type BossAttempt, type WordTripDB } from './db.ts'
import { forgetSimulation, savedProgress, saveProgress, setSimulatedStop } from '../devSim.ts'
import { isDevMode } from '../dev.ts'
import { isMapAttempt, simStops, simulatedAttempts, simulatedNotices } from '../game/mapSim.ts'
import { routeCities } from '../game/route.ts'
import { dropUnearnedVisas } from '../game/tripStore.ts'

// Puts the 🧪 simulated trip in the developer mode's test profile (never in the real trip): the map's
// boss attempts give way to made-up ones, and come back when the simulator is turned off.

// One change at a time: dragging the slider asks for many.
let queue: Promise<void> = Promise.resolve()
const inLine = (work: () => Promise<void>) => (queue = queue.catch(() => undefined).then(work))

async function replaceMapAttempts(db: WordTripDB, attempts: BossAttempt[]) {
  const route = routeCities((await db.profile.get('me'))?.homeCity)
  const old = (await db.bossAttempts.toArray()).filter((a) => isMapAttempt(a, route))
  await db.bossAttempts.bulkDelete(old.map((a) => a.id!))
  await db.bossAttempts.bulkPut(attempts)
}

/** Simulates the first `count` bosses of the route as beaten. */
export function simulateTrip(count: number, db: WordTripDB = appDb): Promise<void> {
  return inLine(async () => {
    if (!isDevMode()) return
    await db.transaction('rw', db.bossAttempts, db.settings, db.profile, async () => {
      const route = routeCities((await db.profile.get('me'))?.homeCity)
      const settings = await db.settings.get('app')
      let saved = savedProgress()
      if (!saved) {
        saved = { attempts: (await db.bossAttempts.toArray()).filter((a) => a.visa || isMapAttempt(a, route)), notices: settings?.notices }
        saveProgress(saved)
      }
      const now = new Date()
      const stops = simStops(route)
      await replaceMapAttempts(db, simulatedAttempts(stops, count, now))
      await dropUnearnedVisas(db)
      if (settings) await db.settings.put({ ...settings, notices: simulatedNotices(saved.notices ?? {}, stops, count, now) })
    })
    setSimulatedStop(count)
  })
}

/** Turns the simulator off: the test profile's own bosses and notices come back. */
export function endSimulation(db: WordTripDB = appDb): Promise<void> {
  return inLine(async () => {
    const saved = savedProgress()
    if (saved) {
      await db.transaction('rw', db.bossAttempts, db.settings, db.profile, async () => {
        await replaceMapAttempts(db, saved.attempts)
        await dropUnearnedVisas(db)
        const settings = await db.settings.get('app')
        if (settings) await db.settings.put({ ...settings, notices: saved.notices })
      })
    }
    forgetSimulation()
  })
}
