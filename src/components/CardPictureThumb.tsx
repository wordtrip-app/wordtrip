import { useState } from 'react'
import { useCardPicture } from '../pictures/useCardPicture.ts'
import ImagePopup from './ImagePopup.tsx'

/** 📷 The learner's picture of the card, small; a tap enlarges it. Nothing when the card has none. */
export default function CardPictureThumb({ senseId }: { senseId: string }) {
  const url = useCardPicture(senseId)
  const [open, setOpen] = useState(false)
  if (!url) return null
  return (
    <>
      <button type="button" className="card-picture" onClick={() => setOpen(true)} aria-label="Ampliar a sua imagem"><img src={url} alt="" /></button>
      {open && <ImagePopup src={url} onClose={() => setOpen(false)} />}
    </>
  )
}
