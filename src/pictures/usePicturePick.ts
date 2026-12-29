import { useState } from 'react'
import { toCardPicture } from '../components/photo.ts'
import { MAX_PICTURES, PictureLimitError, savePicture } from './store.ts'

/** Saves the picture chosen in a file input on the card, right away; `error` says why it didn't work. */
export function usePicturePick(senseId: string) {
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
  return { pick, error }
}
