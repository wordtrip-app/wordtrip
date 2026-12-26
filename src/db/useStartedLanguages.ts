import { useEffect, useState } from 'react'
import type { LanguageCode } from '../content/types.ts'
import { startedLanguages } from './db.ts'

/** The languages with a trip on this device; undefined while it looks. */
export function useStartedLanguages(): LanguageCode[] | undefined {
  const [started, setStarted] = useState<LanguageCode[]>()
  useEffect(() => {
    let mounted = true
    void startedLanguages().then((list) => { if (mounted) setStarted(list) })
    return () => { mounted = false }
  }, [])
  return started
}
