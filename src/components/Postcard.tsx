import { useState } from 'react'
import type { ShareCard } from '../share/cards.ts'
import ImagePopup from './ImagePopup.tsx'
import ShareButton from './ShareButton.tsx'

/** "17 DEZ 26", the date on the postmark. */
const markDate = (d: Date) => d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: '2-digit' }).replace(/\./g, '').replace(/ de /g, ' ').toUpperCase()

/** The round WordTrip postmark with the day the boss was beaten. */
export function Postmark({ date, className = 'postcard-mark' }: { date: Date; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 60" aria-hidden="true">
      <g fill="none" stroke="#7a2d2d" strokeWidth="1.6" opacity=".8">
        <circle cx="30" cy="30" r="22" /><circle cx="30" cy="30" r="16" />
        <path d="M-4 48 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0" /><path d="M-4 54 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0" />
      </g>
      <text x="30" y="28" fontSize="6" textAnchor="middle" fill="#7a2d2d" fontWeight="700">WORDTRIP</text>
      <text x="30" y="37" fontSize="7" textAnchor="middle" fill="#7a2d2d" fontWeight="700">{markDate(date)}</text>
    </svg>
  )
}

/** The postmark of a ✉️ stamp: a single dashed ring and wavy lines across the stamp; blue for the shop, wine for the Mural. */
export function StampMark({ date, label = 'LOJINHA', color = '#1d3b6f' }: { date: Date; label?: string; color?: string }) {
  // A long name (a city) gets smaller, then cut, to stay inside the ring.
  const word = label.length > 17 ? `${label.slice(0, 16)}…` : label
  const size = Math.min(5.5, 46 / word.length)
  return (
    <svg className="stamp-mark" viewBox="0 0 84 48" aria-hidden="true">
      <circle cx="58" cy="24" r="22" fill="#fffaf0" fillOpacity=".72" />
      <g fill="none" stroke={color} strokeWidth="1.8">
        <circle cx="58" cy="24" r="22" /><circle cx="58" cy="24" r="18.5" strokeWidth=".9" strokeDasharray="2 1.6" />
        <path d="M0 14 q6 -4 12 0 t12 0 t12 0 M0 21 q6 -4 12 0 t12 0 t11 0 M0 28 q6 -4 12 0 t12 0 t11 0 M0 35 q6 -4 12 0 t12 0 t12 0" />
      </g>
      <g fill={color} fontWeight="700" textAnchor="middle">
        <text x="58" y="17" fontSize={size}>{word}</text>
        <text x="58" y="27" fontSize="7.4">{markDate(date)}</text>
        <text x="58" y="36" fontSize="7">★</text>
      </g>
    </svg>
  )
}

/** What is printed on a postcard. */
export interface PostcardInfo { picture: string; number: number; name: string; landmark: string; date?: Date }

function PostcardSides({ picture, number, name, landmark, date }: PostcardInfo) {
  return (
    <>
      <span className="postcard-img" style={{ backgroundImage: `url(${picture})` }} />
      <span className="postcard-back">
        <strong>{name}</strong>Cidade {number} · {landmark}
        <span className="postcard-lines" aria-hidden="true" />
        {date && <Postmark date={date} />}
      </span>
    </>
  )
}

/** The postcard big, inside a popup. */
export const PostcardBig = (info: PostcardInfo) => <div className="postcard-real"><PostcardSides {...info} /></div>

export const PostcardShare = ({ card }: { card: ShareCard }) => <ShareButton card={card} label="📤 Compartilhar o postal" />

/**
 * A postcard earned by beating a city's boss, stuck on the motorhome: the city's picture on one side,
 * the back with the postmark on the other. A tap shows it bigger, with a button to share it (`share`),
 * or lets the collection open it among the others (`onOpen`). Without a picture, the city's icon.
 */
export default function Postcard({ icon, picture, share, onOpen, ...info }: Omit<PostcardInfo, 'picture'> & {
  icon: string; picture: string | null; share?: ShareCard; onOpen?: () => void
}) {
  const [big, setBig] = useState(false)
  // Without a picture (outside developer mode, until the illustrated map is released): the classic card.
  if (!picture) return (
    <div className="postcard">
      <span className="postcard-icon" aria-hidden="true">{icon}</span>
      <div>
        <strong>Cartão-postal de {info.name}</strong>
        <p className="muted">{info.landmark}{info.date && ` · ${info.date.toLocaleDateString('pt-BR')}`}</p>
      </div>
    </div>
  )
  return (
    <>
      <button type="button" className="postcard-real" onClick={onOpen ?? (() => setBig(true))} aria-label={`Cartão-postal de ${info.name}`}>
        <PostcardSides picture={picture} {...info} />
      </button>
      {big && <ImagePopup onClose={() => setBig(false)} actions={share && <PostcardShare card={share} />}><PostcardBig picture={picture} {...info} /></ImagePopup>}
    </>
  )
}
