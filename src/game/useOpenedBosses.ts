import { useEffect } from 'react'
import { rememberOpenedBosses } from '../db/db.ts'
import type { CityProgress } from './progress.ts'

/** Saves every city whose boss goals are met now, so its boss stays open even if a word slips back. */
export function useRememberOpenedBosses(progress: CityProgress[] | undefined) {
  const ids = (progress ?? []).filter((p) => p.goalsMet).map((p) => p.city.phaseId).join(',')
  useEffect(() => {
    if (ids) void rememberOpenedBosses(ids.split(','))
  }, [ids])
}
