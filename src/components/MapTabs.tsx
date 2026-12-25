import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useDevMode } from '../dev.ts'
import { HAS_MAP } from '../content/illustratedMap.ts'
import type { BlockId } from '../game/practice.ts'
import BlockWindow from './BlockWindow.tsx'
import MotorhomeIcon, { SchoolIcon } from './MotorhomeIcon.tsx'

/**
 * The tab bar of the 🗺️ Mapa tab: the illustrated map and the route list (roteiro), then, after a
 * line, the Autoescola and the Painel, which open their window over the page (they are not pages).
 * Developer mode only while the illustrated map is being built; names are provisional.
 */
export default function MapTabs({ sticky = false }: { sticky?: boolean }) {
  const dev = useDevMode()
  const [block, setBlock] = useState<BlockId | null>(null)
  if (!dev) return null
  return (
    <>
      <nav className={`map-tabs${sticky ? ' map-tabs-sticky' : ''}`} aria-label="Mapa">
        {HAS_MAP && <NavLink to="/mapa-ilustrado" className="map-tab">🗺️ Mapa</NavLink>}
        <NavLink to="/mapa" end className="map-tab">📋 Roteiro</NavLink>
        <span className="map-tabs-sep" aria-hidden="true" />
        <button className="map-tab map-tab-block" onClick={() => setBlock('school')}><SchoolIcon /> Autoescola</button>
        <button className="map-tab map-tab-block" onClick={() => setBlock('panel')}><MotorhomeIcon /> Painel</button>
      </nav>
      {block && <BlockWindow first={block} onClose={() => setBlock(null)} />}
    </>
  )
}
