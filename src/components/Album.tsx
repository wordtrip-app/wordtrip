import { useRef, useState, type CSSProperties } from 'react'
import { albumLayout, shadowOf, type AlbumPhoto, type Team } from '../game/album.ts'
import { albumCard, scenePictureOf, useAlbum, type AlbumItem } from './albumData.ts'
import ShareButton from './ShareButton.tsx'

// 📸 Álbum da viagem (developer mode until the illustrated map is released): the team's photos in
// the trip's landmark places, as instant photos. Rules and spots in game/album.ts.

const day = (d: Date) => d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' })

/** The scene with the team standing on its free ground, each with a shadow away from the light. Grey: a photo still to take. */
export function AlbumScene({ photo, team, grey = false }: { photo: AlbumPhoto; team: Team; grey?: boolean }) {
  const s = shadowOf(photo)
  return (
    <div className={`album-scene${photo.night ? ' night' : ''}${grey ? ' grey' : ''}`}>
      <img className="album-bg" src={scenePictureOf(photo)} alt="" loading="lazy" />
      {albumLayout(photo, team).map((p) => {
        const place = { left: `${p.x}%`, bottom: `${p.bottom}%`, height: `${p.height}%` }
        const cast = { ...place, '--shadow': `matrix(1, 0, ${-s.squash * s.slant}, ${-s.squash}, 0, 0)${p.flip ? ' scaleX(-1)' : ''}`, opacity: s.alpha, filter: `brightness(0) blur(${s.blur}px)` } as CSSProperties
        return (
          <span key={p.src} className="album-member">
            <img className="album-cast" src={p.src} alt="" style={cast} />
            <img className={`album-figure${p.flip ? ' flip' : ''}`} src={p.src} alt="" style={place} />
          </span>
        )
      })}
    </div>
  )
}

const sub = (item: AlbumItem) => (item.photo.city ? `cidade ${item.photo.city}` : 'Chefão Final')

/**
 * The photos as small instant photos: taken in color; still to take in grey, already with the team
 * (the leg the learner is in, or one reached); in a leg ahead, a 🔒 instead of the picture.
 */
export function AlbumGrid({ items, team, onOpen }: { items: AlbumItem[]; team: Team; onOpen: (id: string) => void }) {
  return (
    <div className="album-grid">
      {items.map((item) => (
        <button key={item.photo.id} type="button" className={`album-photo ${item.look}`} disabled={!item.at} onClick={() => onOpen(item.photo.id)}>
          {item.look === 'locked'
            ? <div className="album-scene album-lock" aria-hidden="true">🔒</div>
            : <AlbumScene photo={item.photo} team={team} grey={item.look === 'waiting'} />}
          <span className="album-caption">{item.look === 'locked' ? `🔒 ${item.photo.place}` : item.photo.place}<small>{item.at ? day(item.at) : sub(item)}</small></span>
        </button>
      ))}
    </div>
  )
}

/** One photo big, with the names and the day; ‹ › or a swipe go to the other photos taken. */
export function AlbumViewer({ items, first, team, names, motorhome, onClose }: { items: AlbumItem[]; first: string; team: Team; names: string; motorhome: string; onClose: () => void }) {
  const taken = items.filter((i) => i.at)
  const [index, setIndex] = useState(Math.max(0, taken.findIndex((i) => i.photo.id === first)))
  const touch = useRef<number | null>(null)
  const item = taken[index]
  if (!item) return null
  const move = (step: number) => setIndex((i) => (i + step + taken.length) % taken.length)
  return (
    <div className="image-popup" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="image-popup-box album-viewer" onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - (touch.current ?? e.changedTouches[0].clientX)
          if (Math.abs(dx) > 50 && taken.length > 1) move(dx < 0 ? 1 : -1)
          touch.current = null
        }}>
        <figure className="traveler-polaroid">
          <AlbumScene photo={item.photo} team={team} />
          <figcaption>{names} · {item.photo.place}<small>{motorhome} · {item.at && day(item.at)}</small></figcaption>
        </figure>
        <div className="row">
          <ShareButton card={albumCard(item, team, names, taken.length)} />
          <button type="button" className="button primary" onClick={onClose}>Fechar</button>
        </div>
        {taken.length > 1 && (
          <div className="album-steps">
            <button type="button" className="link-button" onClick={() => move(-1)}>‹ anterior</button>
            <span>{index + 1} de {taken.length}</span>
            <button type="button" className="link-button" onClick={() => move(1)}>próxima ›</button>
          </div>
        )}
      </div>
    </div>
  )
}

/** The album with its viewer: the grid of photos and, on a tap, the photo big. */
export function Album({ data }: { data: NonNullable<ReturnType<typeof useAlbum>> }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <>
      <p className="muted album-note">Uma foto da sua equipe em cada lugar marcante. As fotos cinza são do trecho em que você está: vença o chefão da cidade para tirar a foto. As dos trechos seguintes abrem quando você chegar lá.</p>
      <AlbumGrid items={data.items} team={data.team} onOpen={setOpen} />
      {open && <AlbumViewer items={data.items} first={open} team={data.team} names={data.names} motorhome={data.profile.motorhomeName} onClose={() => setOpen(null)} />}
    </>
  )
}

/** "📸 Foto nova no álbum!" on the result of the boss that takes a photo. */
export function NewAlbumPhoto({ photoId }: { photoId: string }) {
  const data = useAlbum()
  const [open, setOpen] = useState(false)
  const item = data?.items.find((i) => i.photo.id === photoId)
  if (!data || !item) return null
  return (
    <div className="album-new">
      <span className="album-photo"><AlbumScene photo={item.photo} team={data.team} /></span>
      <div>
        <strong>📸 Foto nova no álbum!</strong>
        <p className="muted">A equipe posou em {item.photo.place}. A foto fica no Roteiro, no álbum da viagem.</p>
        {item.at && <button type="button" className="button" onClick={() => setOpen(true)}>📸 Ver a foto</button>}
      </div>
      {open && <AlbumViewer items={data.items} first={photoId} team={data.team} names={data.names} motorhome={data.profile.motorhomeName} onClose={() => setOpen(false)} />}
    </div>
  )
}
