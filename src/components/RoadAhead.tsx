import { Link } from 'react-router-dom'
import type { City } from '../content/types.ts'
import { cityNames, pendingCities, type Road } from '../game/road.ts'
import MotorhomeIcon from './MotorhomeIcon.tsx'

/** At the end of a test: where the medals won so far let the motorhome go. */
export default function RoadAhead({ road, route }: { road: Road; route: City[] }) {
  const { stop } = road
  const waiting = pendingCities(route, road)
  if (stop.kind === 'end') return null
  if (stop.kind === 'half') return <p>🚧 A estrada para em <strong>{stop.after.name}</strong>, a metade do trecho. Daqui em diante, só com 🏆 na 🛂 Aduana do {stop.cefr}.</p>
  if (stop.blockedBy) {
    return <p>🚧 {stop.kind === 'city' ? <>O chefão de <strong>{stop.city.name}</strong></> : `A 🛂 Aduana do ${stop.cefr}`} espera a prata em <Link to={`/chefao/${stop.blockedBy.phaseId}`}>{stop.blockedBy.name}</Link>.</p>
  }
  if (stop.kind === 'city') return <p><MotorhomeIcon /> Próxima parada: <strong>{stop.city.name}</strong>.</p>
  return (
    <>
      {road.medals.get(`customs:${stop.cefr}`) !== '🏆' && <p>🛂 A Aduana do trecho {stop.cefr} está aberta para você.</p>}
      {waiting.length > 0 && <p>Para entrar no próximo trecho {waiting.length === 1 ? 'ainda falta 1' : `ainda faltam ${waiting.length}`} 🏆: <strong>{cityNames(waiting)}</strong>.</p>}
    </>
  )
}
