import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import { featureStatus, tripState, type FeatureId, type FeatureStatus, type TripState } from './features.ts'

/** What the trip has reached (licence and beaten bosses), live from the database. */
export function useTripState(): { trip: TripState; homeCity?: string } | undefined {
  return useLiveQuery(async () => {
    const [bosses, profile, songs] = await Promise.all([db.bossAttempts.toArray(), db.profile.get('me'), db.detours.filter((d) => !!d.song).count()])
    const trip = tripState(bosses, profile?.level)
    // Songs created before the Rádio moved to the Aduana do A2 keep it open.
    return { trip: songs > 0 ? { ...trip, kept: new Set(['radio' as const]) } : trip, homeCity: profile?.homeCity }
  })
}

/** Status of one feature (hidden, locked or open); undefined while loading. Developer mode opens all. */
export function useFeature(id: FeatureId): FeatureStatus | undefined {
  const state = useTripState()
  const dev = useDevMode()
  return state && featureStatus(id, state.trip, dev)
}
