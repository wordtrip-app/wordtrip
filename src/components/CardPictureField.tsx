import { useState } from 'react'
import { deletePicture, MAX_PICTURES, PictureLimitError, savePicture } from '../pictures/store.ts'
import { useCardPicture } from '../pictures/useCardPicture.ts'
import CardPictureThumb from './CardPictureThumb.tsx'
import { toCardPicture } from './photo.ts'

/** 📷 Sua imagem: choose, replace or remove the card's picture. It is saved right away, apart from the rest of the form. */
export default function CardPictureField({ senseId }: { senseId: string }) {
  const has = useCardPicture(senseId) !== null
  const [error, setError] = useState('')

  async function pick(input: HTMLInputElement) {
    const file = input.files?.[0]
    // Cleared so that choosing the same file again also counts.
    input.value = ''
    if (!file) return
    setError('')
    try {
      await savePicture(senseId, await toCardPicture(file))
    } catch (e) {
      setError(e instanceof PictureLimitError
        ? `Você chegou ao limite de ${MAX_PICTURES} imagens. Tire a de outro card para usar uma nova aqui.`
        : 'Não deu para usar essa imagem. Tente outra.')
    }
  }

  return (
    <div className="study-block">
      <span className="block-label">📷 Sua imagem</span>
      <div className="card-picture-field">
        <CardPictureThumb senseId={senseId} />
        <span className="photo-row-buttons">
          <label className="button">{has ? 'Trocar imagem' : 'Escolher imagem'}
            <input type="file" accept="image/*" hidden onChange={(e) => void pick(e.target)} />
          </label>
          {has && <button type="button" className="button" onClick={() => void deletePicture(senseId)}>Tirar imagem</button>}
        </span>
      </div>
      {error && <p className="warning" role="alert">{error}</p>}
      <p className="muted small-note">Aparece ao lado da palavra depois de responder, nunca nas provas. O app corta um quadrado do centro e já salva, só neste aparelho.</p>
    </div>
  )
}
