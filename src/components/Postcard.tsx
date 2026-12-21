import { useState } from 'react'
import ImagePopup from './ImagePopup.tsx'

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

/**
 * A postcard earned by beating a city's boss, stuck on the motorhome: the city's picture on one side,
 * the back with the postmark on the other. A tap shows it bigger. Without a picture, the city's icon.
 */
export default function Postcard({ icon, picture, number, name, landmark, date }: {
  icon: string; picture: string | null; number: number; name: string; landmark: string; date?: Date
}) {
  const [big, setBig] = useState(false)
  // Without a picture (outside developer mode, until the illustrated map is released): the classic card.
  if (!picture) return (
    <div className="postcard">
      <span className="postcard-icon" aria-hidden="true">{icon}</span>
      <div>
        <strong>Cartão-postal de {name}</strong>
        <p className="muted">{landmark}{date && ` · ${date.toLocaleDateString('pt-BR')}`}</p>
      </div>
    </div>
  )
  const card = (
    <button type="button" className="postcard-real" onClick={() => setBig(true)} aria-label={`Cartão-postal de ${name}`}>
      <span className="postcard-img" style={{ backgroundImage: `url(${picture})` }} />
      <span className="postcard-back">
        <strong>{name}</strong>Cidade {number} · {landmark}
        <span className="postcard-lines" aria-hidden="true" />
        {date && <Postmark date={date} />}
      </span>
    </button>
  )
  return (
    <>
      {card}
      {big && <ImagePopup onClose={() => setBig(false)}>{card}</ImagePopup>}
    </>
  )
}
