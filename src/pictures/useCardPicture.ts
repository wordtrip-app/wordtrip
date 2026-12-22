import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState } from 'react'
import { db } from '../db/db.ts'

/** The address of the card's picture, to show in an <img>; null while there is none. */
export function useCardPicture(senseId: string): string | null {
  const picture = useLiveQuery(() => db.cardPictures.get(senseId), [senseId])
  const [shown, setShown] = useState<{ senseId: string; url: string } | null>(null)
  useEffect(() => {
    if (!picture) return
    const url = URL.createObjectURL(picture.image)
    // The address is an outside resource: it is made and released here, never while rendering.
    // oxlint-disable-next-line react/set-state-in-effect
    setShown({ senseId: picture.senseId, url })
    return () => {
      URL.revokeObjectURL(url)
      setShown(null)
    }
  }, [picture])
  return shown?.senseId === senseId ? shown.url : null
}
