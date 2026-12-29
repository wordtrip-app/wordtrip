import { useEffect, useState } from 'react'
import type { LanguageCode } from '../content/types.ts'
import { useOneTeamOnly } from '../devTeam.ts'
import { LANGUAGE } from '../language.ts'
import { startedLanguages } from './db.ts'

const ONLY_THIS: LanguageCode[] = [LANGUAGE]

/** The languages with a trip on this device; undefined while it looks. Developer mode can pretend there is only the current one. */
export function useStartedLanguages(): LanguageCode[] | undefined {
  const oneTeam = useOneTeamOnly()
  const [started, setStarted] = useState<LanguageCode[]>()
  useEffect(() => {
    let mounted = true
    void startedLanguages().then((list) => { if (mounted) setStarted(list) })
    return () => { mounted = false }
  }, [])
  return oneTeam ? ONLY_THIS : started
}
