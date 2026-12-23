import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db/db.ts'
import { useAllPartsOpen } from '../devSim.ts'
import { partsKeptOpen } from './vouchers.ts'
import { featureStatus, keepOpen, tripState, type FeatureId, type FeatureStatus, type TripState } from './features.ts'

/** What the trip has reached (licence and beaten bosses), live from the database. */
export function useTripState(): { trip: TripState; homeCity?: string } | undefined {
  return useLiveQuery(async () => {
    const [bosses, profile, songs, purchases] = await Promise.all([db.bossAttempts.toArray(), db.profile.get('me'), db.detours.filter((d) => !!d.song).count(), db.purchases.toArray()])
    return { trip: keepOpen(tripState(bosses, profile?.level), partsKeptOpen(purchases, songs)), homeCity: profile?.homeCity }
  })
}

/** Status of one feature (hidden, locked or open); undefined while loading. Developer mode opens all (unless simulating a trip). */
export function useFeature(id: FeatureId): FeatureStatus | undefined {
  const state = useTripState()
  const allOpen = useAllPartsOpen()
  return state && featureStatus(id, state.trip, allOpen)
}
