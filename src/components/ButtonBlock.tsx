import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { db, getSettings } from '../db/db.ts'
import { FEATURES, milestoneText, type FeatureId, type TripState } from '../game/features.ts'
import { BLOCK_VISIBLE, blockButtons, moveTo, type BlockId, type BlockOrders, type PracticeButton } from '../game/practice.ts'
import MoreText from './MoreText.tsx'
import { OneLine } from './OneLine.tsx'

// A block of buttons on Home (🚗 Autoescola or 🎛️ Painel): the first ones, and the rest behind
// "Ver todas". Holding an open button lets the traveler drag the buttons into their own order.

/** How long to hold a button before it can be dragged. */
const HOLD_MS = 450
/** Moving the finger more than this before that is a scroll, not a hold. */
const HOLD_SLOP = 10
/** Dragging this close to the top or bottom of the screen scrolls the page (the tab bar is at the bottom). */
const EDGE = 90

interface Drag { id: string; x: number; y: number; dx: number; dy: number; width: number }

async function saveOrder(block: BlockId, order: string[] | undefined) {
  await db.transaction('rw', db.settings, async () => {
    const settings = await getSettings()
    const { [block]: _, ...others } = settings.blockOrders ?? {}
    await db.settings.put({ ...settings, blockOrders: order ? { ...others, [block]: order } : others })
  })
}

export default function ButtonBlock({ block, text, trip, homeCity, dev, orders, extra }: {
  block: BlockId; text: string; trip: TripState; homeCity?: string; dev: boolean; orders?: BlockOrders
  /** Always open buttons besides the block's own ones. */
  extra?: PracticeButton[]
}) {
  const [all, setAll] = useState(false)
  // The order being edited (ids of the open buttons); null outside the edit mode.
  const [editing, setEditing] = useState<string[] | null>(null)
  const [drag, setDrag] = useState<Drag | null>(null)
  // The same order as `editing`, at hand for the drop, and the order when the drag began.
  const latest = useRef<string[]>([])
  const before = useRef('')
  const grid = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const hold = useRef<{ timer: number; x: number; y: number } | null>(null)

  const buttons = blockButtons(block, trip, dev, editing ?? orders?.[block], extra)
  // While editing, the page keeps the buttons where they were and only their CSS order changes: an
  // element moved in the page in the middle of a touch can lose the finger.
  const [frozen, setFrozen] = useState<string[]>([])
  const shown = editing
    ? [...buttons].sort((a, b) => frozen.indexOf(a.id) - frozen.indexOf(b.id))
    : all ? buttons : buttons.slice(0, BLOCK_VISIBLE)
  const place = (id: string) => buttons.findIndex((b) => b.id === id)

  const cancelHold = () => {
    if (hold.current) clearTimeout(hold.current.timer)
    hold.current = null
  }
  useEffect(() => cancelHold, [])

  // The browser takes a moving finger as a scroll unless this (non-passive) listener stops it.
  useEffect(() => {
    const el = grid.current
    const stop = (e: TouchEvent) => { if (dragging.current && e.cancelable) e.preventDefault() }
    el?.addEventListener('touchmove', stop, { passive: false })
    return () => el?.removeEventListener('touchmove', stop)
  }, [])

  function arrange(ids: string[]) {
    latest.current = ids
    setEditing(ids)
  }

  function lift(id: string, el: HTMLElement, x: number, y: number) {
    const box = el.getBoundingClientRect()
    dragging.current = true
    before.current = latest.current.join()
    setDrag({ id, x, y, dx: x - box.left, dy: y - box.top, width: box.width })
  }

  function press(e: PointerEvent<HTMLElement>, id: string) {
    if (e.button !== 0 || !e.isPrimary) return
    const el = e.currentTarget
    const { clientX: x, clientY: y } = e
    if (editing) return lift(id, el, x, y)
    cancelHold()
    const timer = window.setTimeout(() => {
      hold.current = null
      navigator.vibrate?.(15)
      setFrozen(buttons.map((b) => b.id))
      arrange(buttons.filter((b) => b.status === 'open').map((b) => b.id))
      lift(id, el, x, y)
    }, HOLD_MS)
    hold.current = { timer, x, y }
  }

  // Before the hold is over, a move or a release is a scroll or a tap.
  function moveBeforeHold(e: PointerEvent) {
    if (hold.current && Math.hypot(e.clientX - hold.current.x, e.clientY - hold.current.y) > HOLD_SLOP) cancelHold()
  }

  const dragId = drag?.id
  useEffect(() => {
    if (!dragId) return
    let at: { x: number; y: number } | null = null
    /** The dragged button takes the place of the open button under the finger. */
    const settle = () => {
      if (!at) return
      const { x, y } = at
      const over = [...(grid.current?.querySelectorAll<HTMLElement>('[data-move]') ?? [])].find((el) => {
        const box = el.getBoundingClientRect()
        return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom
      })?.dataset.move
      if (over && over !== dragId) arrange(moveTo(latest.current, dragId, over))
    }
    const move = (e: globalThis.PointerEvent) => {
      at = { x: e.clientX, y: e.clientY }
      setDrag((d) => d && { ...d, x: e.clientX, y: e.clientY })
      settle()
    }
    const drop = () => {
      dragging.current = false
      setDrag(null)
      // Each drop is saved, so leaving the page without "Pronto" loses nothing.
      if (latest.current.join() !== before.current) void saveOrder(block, latest.current)
    }
    const scroll = window.setInterval(() => {
      if (!at) return
      const step = at.y < EDGE ? -8 : at.y > window.innerHeight - EDGE ? 8 : 0
      if (step) { window.scrollBy(0, step); settle() }
    }, 16)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', drop)
    window.addEventListener('pointercancel', drop)
    return () => {
      clearInterval(scroll)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', drop)
      window.removeEventListener('pointercancel', drop)
    }
  }, [dragId, block])

  function reset() {
    arrange(blockButtons(block, trip, dev, undefined, extra).filter((b) => b.status === 'open').map((b) => b.id))
    void saveOrder(block, undefined)
  }

  const lifted = drag && buttons.find((b) => b.id === drag.id)
  // The long press must not open the phone's link menu.
  const noMenu = (e: MouseEvent) => { if (editing || hold.current) e.preventDefault() }

  return (
    <>
      {editing ? <p className="muted">Arraste os botões para a ordem que você quiser.</p> : <MoreText>{text}</MoreText>}
      <div ref={grid} className={`gym-grid ${editing ? 'editing' : ''}`} onContextMenu={noMenu}
        onPointerMove={moveBeforeHold} onPointerUp={cancelHold} onPointerCancel={cancelHold}>
        {shown.map((b) => {
          const order = editing ? place(b.id) * 2 : undefined
          return b.status === 'open'
            ? (
              <Link key={b.id} to={b.to} draggable={false} style={{ order }} data-move={b.id}
                className={`button ${editing ? 'movable' : ''} ${drag?.id === b.id ? 'drop-here' : ''}`}
                onPointerDown={(e) => press(e, b.id)} onClick={(e) => { if (editing) e.preventDefault() }}>
                {drag?.id === b.id ? 'solte aqui' : <>{editing && <Grip />}{b.icon} {b.label}</>}
              </Link>
            )
            : (
              // Locked, but it still opens: the page shows a peek of what is coming.
              <Link key={b.id} className="button feature-locked" to={b.to} style={{ order }} onClick={(e) => { if (editing) e.preventDefault() }}>
                <span>🔒 {b.icon} {b.label}</span>
                <OneLine className="lock-when">{lockWhen(b.id as FeatureId, homeCity)}</OneLine>
              </Link>
            )
        })}
        {editing && buttons.length > BLOCK_VISIBLE && <span className="grid-line" style={{ order: BLOCK_VISIBLE * 2 - 1 }}>os {BLOCK_VISIBLE} de cima aparecem sempre</span>}
      </div>
      {drag && lifted && (
        <span className="button lifted" aria-hidden="true" style={{ width: drag.width, left: drag.x - drag.dx, top: drag.y - drag.dy }}><Grip />{lifted.icon} {lifted.label}</span>
      )}
      {editing ? (
        <div className="order-bar">
          <button type="button" className="button" onClick={reset}>↺ Ordem do app</button>
          <button type="button" className="button primary" onClick={() => setEditing(null)}>✔ Pronto</button>
        </div>
      ) : (
        <>
          {buttons.length > BLOCK_VISIBLE && (
            <button type="button" className="practice-toggle" onClick={() => setAll(!all)} aria-expanded={all}>
              {all ? '▴ Mostrar menos' : `▾ Ver todas (${buttons.length})`}
            </button>
          )}
          {!orders && <p className="muted order-hint">Segure um botão para mudar a ordem.</p>}
        </>
      )}
    </>
  )
}

const Grip = () => <span className="grip" aria-hidden="true">⠿</span>

/** "chefão de Foz do Iguaçu" or "Aduana do B1", under a 🔒 button. */
function lockWhen(id: FeatureId, homeCity?: string): string {
  return milestoneText(FEATURES.find((f) => f.id === id)!.opens, homeCity).replace(/^(vencer|passar na) (o |a )?/, '')
}
