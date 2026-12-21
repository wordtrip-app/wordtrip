import { NavLink } from 'react-router-dom'
import { useDevMode } from '../dev.ts'

/**
 * The two faces of the 🗺️ Mapa tab: the illustrated map and the route list (roteiro).
 * Developer mode only while the illustrated map is being built; names are provisional.
 */
export default function MapTabs({ sticky = false }: { sticky?: boolean }) {
  const dev = useDevMode()
  if (!dev) return null
  return (
    <nav className={`map-tabs${sticky ? ' map-tabs-sticky' : ''}`} aria-label="Mapa">
      <NavLink to="/mapa-ilustrado" className="map-tab">🗺️ Mapa</NavLink>
      <NavLink to="/mapa" end className="map-tab">📋 Roteiro</NavLink>
    </nav>
  )
}
