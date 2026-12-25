import { useCallback, useEffect, useState } from 'react'
import { byLanguage, isFrench, isSpanish } from '../language.ts'
import { downloadDictionary, loadDictionary, type Dictionary } from './dictionary.ts'
import { frenchDictionary } from './french.ts'
import { spanishDictionary, loadSpanishData } from './spanish.ts'

export type DictionaryStatus = 'checking' | 'missing' | 'downloading' | 'ready' | 'error'

/** Whether the dictionary in use is complete: the Spanish one after its download; the French one has nothing to download yet. */
let offlineReady = isFrench

/** The downloaded data as the course uses it: in Spanish, together with the course's words. */
function ofCourse(downloaded: Dictionary): Dictionary {
  if (!isSpanish) return downloaded
  offlineReady = true
  return loadSpanishData(downloaded.data)
}

/** Loads the offline dictionary if it was downloaded; exposes `download()` otherwise. In Spanish and French,
 * `dict` is never null: without a download it only has the course's words. */
export function useDictionary() {
  const [dict, setDict] = useState<Dictionary | null>(() => byLanguage<() => Dictionary | null>({ en: () => null, es: spanishDictionary, fr: frenchDictionary })())
  const [status, setStatus] = useState<DictionaryStatus>(offlineReady ? 'ready' : 'checking')

  useEffect(() => {
    if (isFrench) return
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
