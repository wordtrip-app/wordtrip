import { useState } from 'react'
import { deletePicture } from '../pictures/store.ts'
import { useCardPicture } from '../pictures/useCardPicture.ts'
import { usePicturePick } from '../pictures/usePicturePick.ts'
import { whoAmIPictureId } from '../whoami/picture.ts'
import CardPictureThumb from './CardPictureThumb.tsx'
import ImagePopup from './ImagePopup.tsx'

// 📷 The learner's picture on a 🕵️ Who am I? card. It would give the answer away, so it only shows
// on a turned card and in the list of cards already played.

/** On the turned card: the picture, large, or the invitation to choose one. */
export function TurnedCardPicture({ cardId }: { cardId: string }) {
  const id = whoAmIPictureId(cardId)
  const url = useCardPicture(id)
  const { pick, error } = usePicturePick(id)
  const [open, setOpen] = useState(false)
  const input = <input type="file" accept="image/*" hidden onChange={(e) => void pick(e.target)} />
  return (
    <div className="game-picture">
      {url ? (
        <>
          <button type="button" className="game-picture-large" onClick={() => setOpen(true)} aria-label="Ampliar a sua imagem"><img src={url} alt="" /></button>
          <span className="game-picture-links">
            <label className="link-button">📷 Trocar{input}</label>
            <button type="button" className="link-button" onClick={() => void deletePicture(id)}>🗑️ Tirar</button>
          </span>
          {open && <ImagePopup src={url} onClose={() => setOpen(false)} />}
        </>
      ) : (
        <label className="game-picture-empty">
          <strong>📷 Colocar uma imagem</strong>
          <span className="muted">Opcional: ajuda a memorizar. Só você vê.</span>
          {input}
        </label>
      )}
      {error && <p className="warning" role="alert">{error}</p>}
    </div>
  )
}

/** In the list of played cards: the small picture (a tap enlarges it) or a 📷 to choose one. */
export function PlayedCardPicture({ cardId, name }: { cardId: string; name: string }) {
  const id = whoAmIPictureId(cardId)
  const has = useCardPicture(id) !== null
  const { pick, error } = usePicturePick(id)
  if (has) return <CardPictureThumb senseId={id} />
  return (
    <>
      <label className="card-picture game-picture-add" aria-label={`Colocar uma imagem em ${name}`}>📷
        <input type="file" accept="image/*" hidden onChange={(e) => void pick(e.target)} />
      </label>
      {error && <span className="warning" role="alert">{error}</span>}
    </>
  )
}
