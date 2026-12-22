import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useDevMode } from '../dev.ts'
import { BLOCKS, BLOCK_TITLE, type BlockId } from '../game/practice.ts'
import { coverPicture } from './pictures.ts'
import { SchoolIcon } from './MotorhomeIcon.tsx'

/**
 * The wide illustrated cover at the top of each Autoescola and Painel page, with one title line
 * below it: the block in smaller grey letters and the page's name ("🚗 Autoescola · 📝 Gramática").
 * The page's own title (marked `page-title`) is hidden and its ⓘ moves to the end of this line.
 * Cover and line stay frozen at the top while the page scrolls; the page's own sticky bars sit
 * under them (--cover-h). Developer mode only until the illustrated map is released.
 */
export default function PageCover() {
  const { pathname } = useLocation()
  const dev = useDevMode()
  const ref = useRef<HTMLDivElement>(null)
  const end = useRef<HTMLSpanElement>(null)
  const block = (Object.keys(BLOCKS) as BlockId[]).find((b) => BLOCKS[b].some((x) => x.to === pathname))
  const button = block && BLOCKS[block].find((x) => x.to === pathname)
  const src = dev && button ? coverPicture(button.id) : null

  useLayoutEffect(() => {
    const el = ref.current
    const root = document.documentElement
    if (!el) return
    root.classList.add('has-page-cover')
    // Where the page's ⓘ goes: right after the page's name.
    const measure = () => {
      root.style.setProperty('--cover-h', `${el.offsetHeight}px`)
      const box = end.current?.getBoundingClientRect()
      if (box) {
        root.style.setProperty('--cover-info-x', `${box.left + 6}px`)
        root.style.setProperty('--cover-info-y', `${box.top + box.height / 2}px`)
      }
    }
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      watch.disconnect()
      window.removeEventListener('resize', measure)
      root.classList.remove('has-page-cover')
      for (const name of ['--cover-h', '--cover-info-x', '--cover-info-y']) root.style.removeProperty(name)
    }
  }, [src])

  if (!src || !button || !block) return null
  return (
    <div className="page-cover" ref={ref}>
      <img src={src} alt="" />
      <p className="page-cover-title">
        <small>{block === 'school' ? <><SchoolIcon /> Autoescola</> : BLOCK_TITLE[block]} ·</small>
        <strong>{button.icon} {button.label}</strong>
        <span ref={end} />
      </p>
    </div>
  )
}
