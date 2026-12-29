import { useState, type ReactNode } from 'react'
import { lastStudyText, wordsText, type TripSummary } from '../db/tripSummary.ts'
import { localDate } from '../study/session.ts'

/** Whose trip it is, where it is and when it was last studied, for the traveler to recognize it before any choice. */
export default function TripCard({ trip, title, saved = false, children }: { trip: TripSummary; title?: ReactNode; saved?: boolean; children?: ReactNode }) {
  const [today] = useState(() => localDate(new Date()))
  return (
    <div className={`trip-card${saved ? ' saved' : ''}`}>
      <p><strong>{title ?? ([trip.name, trip.motorhomeName].filter(Boolean).join(' · ') || 'Sua viagem')}</strong></p>
      <p>📍 {trip.city} · {wordsText(trip.words)}</p>
      <p>Último estudo: <strong>{lastStudyText(trip.lastStudy, today)}</strong></p>
      {children}
    </div>
  )
}
