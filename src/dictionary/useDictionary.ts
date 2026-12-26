import { useCallback, useEffect, useState } from 'react'
import { byLanguage } from '../language.ts'
import { downloadDictionary, loadDictionary, type Dictionary } from './dictionary.ts'
import { frenchDictionary, loadFrenchData } from './french.ts'
import { spanishDictionary, loadSpanishData } from './spanish.ts'

export type DictionaryStatus = 'checking' | 'missing' | 'downloading' | 'ready' | 'error'

/** Whether the dictionary in use is complete: in Spanish and French, after its download. */
let offlineReady = false

/** The downloaded data as the course uses it: in Spanish and French, together with the course's words. */
const ofCourse = byLanguage<(downloaded: Dictionary) => Dictionary>({
  en: (downloaded) => downloaded,
  es: (downloaded) => {
    offlineReady = true
    return loadSpanishData(downloaded.data)
  },
  fr: (downloaded) => {
    offlineReady = true
    return loadFrenchData(downloaded.data)
  },
})

/** Loads the offline dictionary if it was downloaded; exposes `download()` otherwise. In Spanish and French,
 * `dict` is never null: without a download it only has the course's words. */
export function useDictionary() {
  const [dict, setDict] = useState<Dictionary | null>(() => byLanguage<() => Dictionary | null>({ en: () => null, es: spanishDictionary, fr: frenchDictionary })())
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
