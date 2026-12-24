import { useCallback, useEffect, useState } from 'react'
import { isSpanish } from '../language.ts'
import { downloadDictionary, loadDictionary, type Dictionary } from './dictionary.ts'
import { SpanishDictionary } from './spanish.ts'

export type DictionaryStatus = 'checking' | 'missing' | 'downloading' | 'ready' | 'error'

// Spanish: nothing to download, the dictionary is the course's own words.
const spanish = isSpanish ? new SpanishDictionary() : null

/** Loads the offline dictionary if it was downloaded; exposes `download()` otherwise. */
export function useDictionary() {
  const [dict, setDict] = useState<Dictionary | null>(spanish)
  const [status, setStatus] = useState<DictionaryStatus>(spanish ? 'ready' : 'checking')

  useEffect(() => {
    if (isSpanish) return
    let alive = true
    loadDictionary()
      .then((d) => {
        if (!alive) return
        setDict(d)
        setStatus(d ? 'ready' : 'missing')
      })
      .catch(() => alive && setStatus('missing'))
    return () => {
      alive = false
    }
  }, [])

  const download = useCallback(async () => {
    setStatus('downloading')
    try {
      setDict(await downloadDictionary())
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }, [])

  return { dict, status, download }
}
