import { useEffect, useState } from 'react'
import type { ShareCard } from '../share/cards.ts'
import { renderCard, shareCard } from '../share/draw.ts'

/** Turns a card into a picture and opens the share sheet (WhatsApp, Instagram…). */
export default function ShareButton({ card, label = '📤 Compartilhar' }: { card: ShareCard; label?: string }) {
  const [note, setNote] = useState('')
  // The illustrated picture loads several images: it is made ahead, because a phone only opens the
  // share sheet right after the tap.
  const key = card.art ? JSON.stringify(card) : ''
  const [ready, setReady] = useState<{ key: string; blob: Blob | null } | null>(null)
  useEffect(() => {
    if (!key) return
    let live = true
    void renderCard(JSON.parse(key, (k, v) => (k === 'date' ? new Date(v) : v)) as ShareCard).then((blob) => { if (live) setReady({ key, blob }) })
    return () => { live = false }
  }, [key])
  async function share() {
    const result = await shareCard(card, ready?.key === key ? ready.blob : undefined)
    setNote(result === 'downloaded' ? 'Imagem salva. Agora é só enviar no WhatsApp ou postar.' : '')
  }
  return (
    <>
      <button className="button share-button" onClick={() => void share()}>{label}</button>
      {note && <p className="muted">{note}</p>}
    </>
  )
}
