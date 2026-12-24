import { useLiveQuery } from 'dexie-react-hooks'
import { useLocation } from 'react-router-dom'
import { db } from '../db/db.ts'
import { endSimulation } from '../db/devSimulation.ts'
import { useSimulatedStop } from '../devSim.ts'
import { simStops } from '../game/mapSim.ts'
import { routeCities } from '../game/route.ts'

/** Developer mode: a reminder, on every screen but the map (which has the slider), that the trip shown is simulated. */
export default function SimulationBar() {
  const stop = useSimulatedStop()
  const { pathname } = useLocation()
  const homeCity = useLiveQuery(async () => (await db.profile.get('me'))?.homeCity)
  if (stop === null || pathname === '/mapa-ilustrado') return null
  const last = simStops(routeCities(homeCity))[stop - 1]
  return (
    <div className="sim-bar" role="status">
      <span>🧪 Simulando: {last ? `até ${last.label}` : 'nenhum chefão vencido'}</span>
      <button type="button" onClick={() => void endSimulation()}>↺ Encerrar</button>
    </div>
  )
}
