import { useState, type CSSProperties } from 'react'
import ImagePopup from './ImagePopup.tsx'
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

/** A beaten pack's stamp (✉️ Selos, in place of the 🧲 magnet): its picture with a perforated edge. */
export function PackStamp({ packId, name, icon }: { packId: string; name: string; icon: string }) {
  const src = packPicture(packId)
  return (
    <span className="pack-stamp">
      {src
        ? <span className="pack-stamp-img" style={{ '--stamp': `url(${src})` } as CSSProperties} />
        : <span className="pack-stamp-img pack-stamp-emoji" aria-hidden="true">{icon}</span>}
      <span className="pack-stamp-name">{name}</span>
    </span>
  )
}
