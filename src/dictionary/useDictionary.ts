import { useCallback, useEffect, useState } from 'react'
import { isSpanish } from '../language.ts'
import { downloadDictionary, loadDictionary, type Dictionary } from './dictionary.ts'
import { spanishDictionary, loadSpanishData } from './spanish.ts'

export type DictionaryStatus = 'checking' | 'missing' | 'downloading' | 'ready' | 'error'

/** Whether the Spanish dictionary in use already has the downloaded data. */
let offlineReady = false

/** The downloaded data as the course uses it: in Spanish, together with the course's words. */
function ofCourse(downloaded: Dictionary): Dictionary {
  if (!isSpanish) return downloaded
  offlineReady = true
  return loadSpanishData(downloaded.data)
}

/** Loads the offline dictionary if it was downloaded; exposes `download()` otherwise. In Spanish, `dict`
 * is never null: until the download it only has the course's words. */
export function useDictionary() {
  const [dict, setDict] = useState<Dictionary | null>(() => (isSpanish ? spanishDictionary() : null))
  const [status, setStatus] = useState<DictionaryStatus>(offlineReady ? 'ready' : 'checking')

  useEffect(() => {
    let alive = true
    loadDictionary()
      .then((d) => {
        if (!alive) return
        if (d) setDict(ofCourse(d))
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
      setDict(ofCourse(await downloadDictionary()))
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }, [])

  return { dict, status, download }
}
