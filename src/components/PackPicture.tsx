import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { ShareCard } from '../share/cards.ts'
import ImagePopup from './ImagePopup.tsx'
import { StampMark } from './Postcard.tsx'
import ShareButton from './ShareButton.tsx'
import { deckPicture, packBossPicture, packPicture } from './pictures.ts'

// The pictures of the shop packs (developer mode until the illustrated map is released): the
// pack's scene in a circle, grey until the pack is bought and with a green ring once its
// mini-boss is beaten, and the mini-boss portrait. A tap shows the picture bigger.

export type PackLook = 'shelf' | 'owned' | 'beaten'

/** `deck`: a Who am I? deck of the shop (its picture is in baralhos/). */
export function PackCircle({ packId, name, look, big = false, deck = false }: { packId: string; name: string; look: PackLook; big?: boolean; deck?: boolean }) {
  const [open, setOpen] = useState(false)
  const src = deck ? deckPicture(packId) : packPicture(packId)
  // A pack that isn't drawn yet keeps only its emoji, next to the name.
  if (!src) return null
  return (
    <>
      <button type="button" className={`round-photo pack-circle ${look} ${big ? 'big' : ''}`} style={{ backgroundImage: `url(${src})` }}
        aria-label={`Imagem do pacote ${name}`} onClick={() => setOpen(true)} />
      {open && <ImagePopup src={src} grey={look === 'shelf'} onClose={() => setOpen(false)} />}
    </>
  )
}

export function PackBossPortrait({ packId, name, icon, beaten }: { packId: string; name: string; icon: string; beaten: boolean }) {
  const [open, setOpen] = useState(false)
  const src = packBossPicture(packId)
  if (!src) return <span className="boss-character-icon" aria-hidden="true">{icon}</span>
  return (
    <>
      <button type="button" className={`round-photo big ${beaten ? '' : 'grey'}`} style={{ backgroundImage: `url(${src})` }}
        aria-label={`Retrato de ${name}`} onClick={() => setOpen(true)} />
      {open && <ImagePopup src={src} grey={!beaten} onClose={() => setOpen(false)} />}
    </>
  )
}

/**
 * A beaten pack's stamp (✉️ Selos, in place of the 🧲 magnet): its picture with a perforated edge.
 * and the postmark of the day it was won. A tap shows it bigger, with a button to share it and a
 * link to the pack's page (`to`).
 */
export function PackStamp({ packId, name, icon, to, date, share }: { packId: string; name: string; icon: string; to?: string; date?: Date; share?: ShareCard }) {
  const [open, setOpen] = useState(false)
  const src = packPicture(packId)
  const picture = <span className="pack-stamp-paper">{src
    ? <span className="pack-stamp-img" style={{ '--stamp': `url(${src})` } as CSSProperties} />
    : <span className="pack-stamp-img pack-stamp-emoji" aria-hidden="true">{icon}</span>}{date && <StampMark date={date} />}</span>
  return (
    <>
      <button type="button" className="pack-stamp" title={name} onClick={() => setOpen(true)}>
        {picture}
        <span className="pack-stamp-name">{name}</span>
      </button>
      {open && (
        <ImagePopup onClose={() => setOpen(false)} actions={<>
          {share && <ShareButton card={share} label="📤 Compartilhar o selo" />}
          {to && <Link className="button primary" to={to}>{icon} Ver o pacote na lojinha</Link>}
        </>}>
          <span className="pack-stamp-big">{picture}</span>
        </ImagePopup>
      )}
    </>
  )
}
