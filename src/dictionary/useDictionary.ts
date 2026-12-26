import { useCallback, useEffect, useState } from 'react'
import { byLanguage } from '../language.ts'
import { downloadDictionary, HAS_DOWNLOAD, loadDictionary, type Dictionary } from './dictionary.ts'
import { frenchDictionary, loadFrenchData } from './french.ts'
import { italianDictionary } from './italian.ts'
import { spanishDictionary, loadSpanishData } from './spanish.ts'

export type DictionaryStatus = 'checking' | 'missing' | 'downloading' | 'ready' | 'error'

/** Whether the dictionary in use is complete: in Spanish and French, after its download; Italian has nothing to download yet. */
let offlineReady = !HAS_DOWNLOAD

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
  it: italianDictionary,
})

/** Loads the offline dictionary if it was downloaded; exposes `download()` otherwise. Except in English,
 * `dict` is never null: without a download it only has the course's words. */
export function useDictionary() {
  const [dict, setDict] = useState<Dictionary | null>(() => byLanguage<() => Dictionary | null>({ en: () => null, es: spanishDictionary, fr: frenchDictionary, it: italianDictionary })())
  const [status, setStatus] = useState<DictionaryStatus>(offlineReady ? 'ready' : 'checking')

  useEffect(() => {
    if (!HAS_DOWNLOAD) return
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
