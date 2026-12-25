import { useCallback, useEffect, useState } from 'react'
import { isSpanish } from '../language.ts'
import { downloadDictionary, loadDictionary, type Dictionary } from './dictionary.ts'
import { SpanishDictionary } from './spanish.ts'

export type DictionaryStatus = 'checking' | 'missing' | 'downloading' | 'ready' | 'error'

// Spanish: the course's own words work before any download.
const courseWords = isSpanish ? new SpanishDictionary() : null
let fullSpanish: SpanishDictionary | null = null

/** The downloaded data as the course uses it: in Spanish, together with the course's words. */
function ofCourse(downloaded: Dictionary): Dictionary {
  if (!isSpanish) return downloaded
  return (fullSpanish ??= new SpanishDictionary(downloaded.data))
}

/** Loads the offline dictionary if it was downloaded; exposes `download()` otherwise. In Spanish, `dict`
 * is never null: until the download it only has the course's words. */
export function useDictionary() {
  const [dict, setDict] = useState<Dictionary | null>(fullSpanish ?? courseWords)
  const [status, setStatus] = useState<DictionaryStatus>(fullSpanish ? 'ready' : 'checking')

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
