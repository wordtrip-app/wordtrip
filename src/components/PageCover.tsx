import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useDevMode } from '../dev.ts'
import { BLOCKS, BLOCK_TITLE, type BlockId } from '../game/practice.ts'
import { FEATURES } from '../game/features.ts'
import { coverPicture } from './pictures.ts'

/**
 * The wide illustrated cover at the top of each Autoescola and Painel page: the block's name in a
 * see-through pill on the picture (like the Home cover) and the page's name right below it. Cover and
 * name stay frozen at the top while the page scrolls; the page's own sticky bars sit under them
 * (--cover-h). Developer mode only until the illustrated map is released.
 */
export default function PageCover() {
  const { pathname } = useLocation()
  const dev = useDevMode()
  const ref = useRef<HTMLDivElement>(null)
  const block = (Object.keys(BLOCKS) as BlockId[]).find((b) => BLOCKS[b].some((x) => x.to === pathname))
  const button = block && BLOCKS[block].find((x) => x.to === pathname)
  const src = dev && button ? coverPicture(button.id) : null

  useLayoutEffect(() => {
    const el = ref.current
    const root = document.documentElement.style
    if (!el) return
    const measure = () => root.setProperty('--cover-h', `${el.offsetHeight}px`)
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    return () => { watch.disconnect(); root.removeProperty('--cover-h') }
  }, [src])

  if (!src || !button || !block) return null
  const name = FEATURES.find((f) => f.id === button.id)?.name ?? button.label
  return (
    <div className="page-cover" ref={ref}>
      <div className="page-cover-picture">
        <img src={src} alt="" />
        <span className="page-cover-block">{BLOCK_TITLE[block]}</span>
      </div>
      <p className="page-cover-title">{button.icon} {name}</p>
    </div>
  )
}
