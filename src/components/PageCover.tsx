import { useLocation } from 'react-router-dom'
import { useDevMode } from '../dev.ts'
import { BLOCKS } from '../game/practice.ts'
import { FEATURES } from '../game/features.ts'
import { coverPicture } from './pictures.ts'

/**
 * The wide illustrated cover at the top of each Autoescola and Painel page, with the page's name in a
 * see-through pill (like the Home cover). Developer mode only until the illustrated map is released.
 */
export default function PageCover() {
  const { pathname } = useLocation()
  const dev = useDevMode()
  if (!dev) return null
  const button = [...BLOCKS.school, ...BLOCKS.panel].find((b) => b.to === pathname)
  const src = button && coverPicture(button.id)
  if (!button || !src) return null
  const name = FEATURES.find((f) => f.id === button.id)?.name ?? button.label
  return (
    <div className="page-cover">
      <img src={src} alt="" />
      <span className="page-cover-title">{button.icon} {name}</span>
    </div>
  )
}
