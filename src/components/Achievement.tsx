import { useLiveQuery } from 'dexie-react-hooks'
import { useState, type CSSProperties } from 'react'
import { db } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import { ACHIEVEMENTS, trailAchievements, type AchievementId, type MuralItem, type TrailAchievement } from '../game/achievements.ts'
import { conquestCard } from '../share/cards.ts'
import CollectionPopup from './CollectionPopup.tsx'
import ImagePopup from './ImagePopup.tsx'
import MonthGroups from './MonthGroups.tsx'
import { newestFirst } from './newestFirst.ts'
import { achievementPicture } from './pictures.ts'
import { StampMark } from './Postcard.tsx'
import ShareButton from './ShareButton.tsx'

// The conquests on the screen: the stamps of the 🏆 Mural and the card on a trail's page. The
// pictures are in developer mode until the illustrated map is released; a conquest not drawn yet
// shows its emoji on the same paper. Rules in game/achievements.ts.

const date = (d: Date) => d.toLocaleDateString('pt-BR')
/** The two crowns live in the Dashboard, not on the Mural. */
const DASHBOARD_ONLY: AchievementId[] = ['platinum', 'legend']
const usePicture = (id: AchievementId) => (useDevMode() ? achievementPicture(id) : null)

/** The writing on the present's sign: smaller for a long reward. */
const signSize = (text: string) => (text.length <= 24 ? '' : text.length <= 50 ? ' long' : ' longest')

/** A conquest as a stamp: the picture with the perforated edge, the reward on the sign and the postmark. */
function ConquestPaper({ item }: { item: MuralItem }) {
  const picture = usePicture(item.id)
  const sign = item.sign && picture ? item.sign : null
  return (
    <span className={`pack-stamp-paper${sign ? ' with-sign' : ''}`}>
      {picture
        ? <span className="pack-stamp-img" style={{ '--stamp': `url(${picture})` } as CSSProperties}>{sign && <span className={`gift-sign${signSize(sign)}`}>{sign}</span>}</span>
        : <span className="pack-stamp-img pack-stamp-emoji" aria-hidden="true">{ACHIEVEMENTS[item.id].icon}</span>}
      <StampMark date={item.at} label={item.mark} color="#7a2d2d" />
    </span>
  )
}

const ConquestBig = ({ item }: { item: MuralItem }) => <span className="pack-stamp-big"><ConquestPaper item={item} /></span>

function ConquestActions({ item }: { item: MuralItem }) {
  const picture = usePicture(item.id)
  return (
    <>
      <p className="muted"><strong>{item.name}</strong><br />{item.about}</p>
      <ShareButton card={conquestCard(item, picture)} label="📤 Compartilhar a conquista" />
    </>
  )
}

/** The conquests of the Mural by month, three in a row; a tap opens one big, with ‹ › to the others. */
export function MuralGrid({ items }: { items: MuralItem[] }) {
  const [open, setOpen] = useState<string | null>(null)
  const ordered = newestFirst(items, (m) => m.at)
  const first = ordered.find((m) => m.key === open)
  return (
    <>
      <MonthGroups items={items} dateOf={(m) => m.at} grid="mural-grid" render={(m) => (
        <button key={m.key} type="button" className="pack-stamp" onClick={() => setOpen(m.key)}>
          <ConquestPaper item={m} />
          <span className="pack-stamp-name">{m.name}</span>
        </button>
      )} />
      {first && <CollectionPopup items={ordered} first={first} onClose={() => setOpen(null)}
        picture={(m) => <ConquestBig item={m} />} actions={(m) => <ConquestActions key={m.key} item={m} />} />}
    </>
  )
}

/** The round picture of a conquest beside its text (a tap shows it bigger); its emoji while it isn't drawn. */
export function AchievementFace({ id }: { id: AchievementId }) {
  const [big, setBig] = useState(false)
  const picture = usePicture(id)
  const { icon, name } = ACHIEVEMENTS[id]
  if (!picture) return <span className="license-icon" aria-hidden="true">{icon}</span>
  return (
    <>
      <button type="button" className="round-photo big" style={{ backgroundImage: `url(${picture})` }} aria-label={`Imagem: ${name}`} onClick={() => setBig(true)} />
      {big && <ImagePopup src={picture} onClose={() => setBig(false)} />}
    </>
  )
}

/** One conquest already won, with its picture and the button to share it. `text` replaces its line. */
export function AchievementCard({ id, at, title, text }: { id: AchievementId; at: Date; title?: string; text?: string }) {
  const picture = usePicture(id)
  const { name, about, mark } = ACHIEVEMENTS[id]
  const item: MuralItem = { key: id, id, name, about, mark, at }
  return (
    <div className="card license-badge">
      <AchievementFace id={id} />
      <div>
        <strong>{title ?? name}</strong>
        <p className="muted">{text ?? about} Conquista de {date(at)}{DASHBOARD_ONLY.includes(id) ? '' : ', no seu Mural'}.</p>
        <ShareButton card={conquestCard(item, picture)} />
      </div>
    </div>
  )
}

/** The conquest of a trail, once won. `justNow`: only right after the win that gave it (the result of a boss). */
export function TrailConquest({ id, justNow = false }: { id: TrailAchievement; justNow?: boolean }) {
  const [openedAt] = useState(() => Date.now())
  const at = useLiveQuery(async () => trailAchievements(await db.schoolLessons.toArray()).get(id), [id])
  if (!at || (justNow && at.getTime() < openedAt - 60_000)) return null
  return <AchievementCard id={id} at={at} title={justNow ? `🎉 Conquista nova: ${ACHIEVEMENTS[id].name}!` : undefined} />
}
