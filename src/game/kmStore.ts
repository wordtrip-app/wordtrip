import { cities } from '../content/index.ts'
import { db } from '../db/db.ts'
import { kmFor, type KmKind } from './km.ts'
import { furthestLeg } from './trips.ts'

/** Km an answer is worth right now, at the leg the traveler is on. */
export async function kmNow(kind: KmKind): Promise<number> {
  return kmFor(kind, furthestLeg(cities, await db.bossAttempts.toArray()))
}
