import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect } from 'react'
import { db } from '../db/db.ts'
import { badgesToKeep } from './achievements.ts'

/** Saves each trail's conquest the moment it is won, so new challenges never take it away. */
export function useKeepBadges() {
  const missing = useLiveQuery(async () => badgesToKeep(await db.schoolLessons.toArray()))
  useEffect(() => {
    if (missing?.length) void db.schoolLessons.bulkPut(missing)
  }, [missing])
}
