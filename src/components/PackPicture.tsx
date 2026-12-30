import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { useDevMode } from '../dev.ts'
import { dictationPackSlug, type DictationPack } from '../dictation/packs.ts'
import type { ShareCard } from '../share/cards.ts'
import ImagePopup from './ImagePopup.tsx'
import { StampMark } from './Postcard.tsx'
import ShareButton from './ShareButton.tsx'
import { deckPicture, dictationPicture, packBossPicture, packPicture } from './pictures.ts'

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

/** A themed dictation of the shop: its picture in the same circle (developer mode), or its emoji while it isn't drawn. */
export function DictationIcon({ pack, look }: { pack: DictationPack; look: PackLook }) {
  const [open, setOpen] = useState(false)
  const src = useDevMode() ? dictationPicture(dictationPackSlug(pack)) : null
  if (!src) return <span className="pack-icon" aria-hidden="true">{pack.icon}</span>
  return (
    <>
      <button type="button" className={`round-photo pack-circle ${look}`} style={{ backgroundImage: `url(${src})` }} aria-label={`Imagem do ditado ${pack.name}`} onClick={() => setOpen(true)} />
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

/** What a pack's stamp shows; `to` is the pack's page. */
export interface StampInfo { packId: string; name: string; icon: string; to?: string; date?: Date; share?: ShareCard }

function StampPaper({ packId, icon, date }: StampInfo) {
  const src = packPicture(packId)
  return (
    <span className="pack-stamp-paper">
      {src
        ? <span className="pack-stamp-img" style={{ '--stamp': `url(${src})` } as CSSProperties} />
        : <span className="pack-stamp-img pack-stamp-emoji" aria-hidden="true">{icon}</span>}
      {date && <StampMark date={date} />}
    </span>
  )
}

/** The stamp big, inside a popup, and the buttons that go with it. */
export const PackStampBig = ({ stamp }: { stamp: StampInfo }) => <span className="pack-stamp-big"><StampPaper {...stamp} /></span>
export const PackStampActions = ({ stamp: { share, to, icon } }: { stamp: StampInfo }) => (
  <>
    {share && <ShareButton card={share} label="📤 Compartilhar o selo" />}
    {to && <Link className="button primary" to={to}>{icon} Ver o pacote na lojinha</Link>}
  </>
)

/**
 * A beaten pack's stamp (✉️ Selos, in place of the 🧲 magnet): its picture with a perforated edge
 * and the postmark of the day it was won. A tap shows it bigger, or lets the collection open it
 * among the others (`onOpen`).
 */
export function PackStamp({ onOpen, ...stamp }: StampInfo & { onOpen?: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" className="pack-stamp" title={stamp.name} onClick={onOpen ?? (() => setOpen(true))}>
        <StampPaper {...stamp} />
        <span className="pack-stamp-name">{stamp.name}</span>
      </button>
      {open && <ImagePopup onClose={() => setOpen(false)} actions={<PackStampActions stamp={stamp} />}><PackStampBig stamp={stamp} /></ImagePopup>}
    </>
  )
}
