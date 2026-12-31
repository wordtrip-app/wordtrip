import { GUESS_GAME } from '../language.ts'
import { useLayoutEffect, useRef, type CSSProperties } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link, useLocation } from 'react-router-dom'
import { getSettings } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import { useAllPartsOpen } from '../devSim.ts'
import { BLOCKS, pageNeighbours, pageSequence, type BlockId } from '../game/practice.ts'
import { useTripState } from '../game/useTrip.ts'
import { fitTitle } from './fitTitle.ts'
import { coverPicture } from './pictures.ts'
import { SchoolIcon } from './MotorhomeIcon.tsx'

/**
 * The wide illustrated cover at the top of each Autoescola and Painel page, and of the Diário, Dicionário,
 * Dashboard and Ajustes, with one title line
 * below it: the block in smaller grey letters and the page's name ("🚗 Autoescola · 📝 Gramática").
 * The page's own title (marked `page-title`) is hidden and its ⓘ moves to the end of this line.
 * Cover and line stay frozen at the top while the page scrolls; the page's own sticky bars sit
 * under them (--cover-h). The ‹ › only show on a page's main screen (the one with a `page-title`), never
 * inside an exercise or a boss (index.css). Developer mode only until the illustrated map is released.
 */
/**
 * A page outside the Autoescola and Painel buttons that has a cover too, drawn by the page itself
 * (only on its main screen): the 🎧 Ditado's Treino livre, the map's 📋 Roteiro and each Who am I? deck.
 */
export type CoverPage = { id: string; icon: string; label: string; /** Missing on a page of the tab bar: it belongs to no block, so the line has only its name. */
  block?: BlockId | 'map' | 'whoami' | 'shop'
  /** The page's own square picture (a Who am I? deck), instead of a wide cover. */
  picture?: string | null
}

const COVER_BLOCKS = { panel: '🎛️ Painel', map: '🗺️ Mapa', whoami: `🕵️ ${GUESS_GAME}`, shop: '🏪 Lojinha' }

/** The pages of the tab bar with a cover, by their address. */
const TAB_COVERS: Record<string, CoverPage> = {
  '/diario': { id: 'journal', icon: '📓', label: 'Diário de bordo' },
  '/dicionario': { id: 'dictionary', icon: '📖', label: 'Dicionário' },
  '/painel': { id: 'dashboard', icon: '📊', label: 'Dashboard' },
  '/ajustes': { id: 'settings', icon: '⚙️', label: 'Ajustes' },
}

export default function PageCover({ page }: { page?: CoverPage }) {
  const { pathname, search } = useLocation()
  const dev = useDevMode()
  const ref = useRef<HTMLDivElement>(null)
  const end = useRef<HTMLSpanElement>(null)
  const found = (Object.keys(BLOCKS) as BlockId[]).find((b) => BLOCKS[b].some((x) => x.to === pathname))
  const own = found && BLOCKS[found].find((x) => x.to === pathname)
  // A Who am I? deck draws its own cover, with its picture.
  const deckOpen = !page && pathname === '/who-am-i' && new URLSearchParams(search).has('baralho')
  // A word open in the Dicionário (/dicionario/word) is still the Dicionário's page.
  const tab = TAB_COVERS[pathname.startsWith('/dicionario/') ? '/dicionario' : pathname]
  const button: CoverPage | undefined = page ?? (own && found ? { ...own, block: found } : tab)
  const block = button?.block
  const src = dev && button && !deckOpen ? page?.picture ?? coverPicture(button.id) : null
  // ‹ › walk the Autoescola and Painel pages in the order of their windows.
  const state = useTripState()
  const allOpen = useAllPartsOpen()
  const orders = useLiveQuery(async () => (await getSettings()).blockOrders)
  const near = src && state && button && (block === 'school' || block === 'panel') ? pageNeighbours(pageSequence(state.trip, allOpen, orders), button.id) : null

  useLayoutEffect(() => {
    const el = ref.current
    const root = document.documentElement
    if (!el) return
    root.classList.add('has-page-cover')
    // Where the page's ⓘ goes: right after the page's name.
    const measure = () => {
      fitTitle(el.querySelector<HTMLElement>('.page-cover-title'))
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
    // The cover starts a little lower when something sits above it (the developer mode's bar), so
    // the ⓘ follows it until it sticks to the top.
    window.addEventListener('scroll', measure, { passive: true })
    return () => {
      watch.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure)
      root.classList.remove('has-page-cover')
      for (const name of ['--cover-h', '--cover-info-x', '--cover-info-y']) root.style.removeProperty(name)
    }
  }, [src, button?.label])

  if (!src || !button) return null
  return (
    <div className="page-cover" ref={ref}>
      {page?.picture
        ? <div className="page-cover-square" style={{ '--picture': `url(${page.picture})` } as CSSProperties}><img src={page.picture} alt="" /></div>
        : <img src={src} alt="" />}
      <p className="page-cover-title">
        {block && <small>{block === 'school' ? <><SchoolIcon /> Autoescola</> : COVER_BLOCKS[block]} ·</small>}
        <strong>{button.icon} {button.label}</strong>
        <span ref={end} className="page-cover-info-spot" />
        {near && (
          <span className="page-cover-steps">
            <Link to={near.prev.to} aria-label={`Anterior: ${near.prev.label}`} title={near.prev.label}>‹</Link>
            <Link to={near.next.to} aria-label={`Próxima: ${near.next.label}`} title={near.next.label}>›</Link>
          </span>
        )}
      </p>
    </div>
  )
}
