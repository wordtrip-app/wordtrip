import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import type { Cefr } from '../content/types.ts'
import { db, getSettings } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import { otherTrip, TRIPS, visaOffer } from '../game/trips.ts'
import { grantVisa, postponeVisa, switchTrip, visaKey } from '../game/tripStore.ts'
import { isEnglish, TRIP, type Trip } from '../language.ts'
import MoreText from './MoreText.tsx'
import Segmented from './Segmented.tsx'

// The two trips of the English course (developer mode): the switch in Ajustes and the 🛂 visa offer.

const tripName = (trip: Trip) => `${TRIPS[trip].icon} ${TRIPS[trip].name}`

/** The trip in use, and the visas waiting on either trip. */
export function TripSwitch() {
  const attempts = useLiveQuery(() => db.bossAttempts.toArray())
  if (!isEnglish) return null
  return (
    <div className="settings-group">
      <h3>🧭 Roteiro</h3>
      <Segmented label="Roteiro" value={TRIP} options={(['us', 'uk'] as const).map((t) => ({ value: t, label: tripName(t) }))} onChange={(to) => void switchTrip(to)} />
      <MoreText>As duas viagens do inglês usam o mesmo progresso: palavras, revisões, km, ⛽, sequência, Diário e Autoescola. Cidades, chefões, Aduanas e cartões-postais são de cada uma, e cada uma fica onde você parou. O roteiro britânico está em construção: os trechos A1 e A2 estão prontos.</MoreText>
      {attempts && (['us', 'uk'] as const).map((trip) => {
        const cefr = visaOffer(attempts, trip)
        return cefr && <VisaCard key={trip} cefr={cefr} trip={trip} />
      })}
    </div>
  )
}

/** The visa of a leg, right after its customs is passed: "yes", or "not now" (then only Ajustes offers it). */
export function VisaOffer({ trip = otherTrip() }: { trip?: Trip }) {
  const dev = useDevMode()
  const data = useLiveQuery(async () => ({ attempts: await db.bossAttempts.toArray(), later: (await getSettings()).visasLater ?? [] }))
  if (!dev || !data) return null
  const cefr = visaOffer(data.attempts, trip)
  return cefr && !data.later.includes(visaKey(cefr, trip)) ? <VisaCard cefr={cefr} trip={trip} canPostpone /> : null
}

function VisaCard({ cefr, trip, canPostpone = false }: { cefr: Cefr; trip: Trip; canPostpone?: boolean }) {
  const [asked, setAsked] = useState(false)
  return (
    <div className="visa-card">
      <p><strong>🛂 Visto do trecho {cefr} · {tripName(trip)}</strong></p>
      <MoreText className="">Você já passou por este trecho no outro roteiro. Com o visto, as cidades dele abrem e o motorhome vai direto para o trecho seguinte. O visto não dá 🏆, km nem ⛽: os chefões ficam esperando, sem pressa, e cada um ainda vale o seu 🏆, o cartão-postal e o ⛽.</MoreText>
      <div className="row">
        <button className="button primary" disabled={asked} onClick={() => { setAsked(true); void grantVisa(cefr, trip) }}>🛂 Quero o visto</button>
        {canPostpone && <button className="button" onClick={() => void postponeVisa(cefr, trip)}>Agora não</button>}
      </div>
    </div>
  )
}
