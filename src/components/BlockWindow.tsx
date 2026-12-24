import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getSettings } from '../db/db.ts'
import { useAllPartsOpen } from '../devSim.ts'
import { blockButtons, ROTEIRO, type BlockId } from '../game/practice.ts'
import { useTripState } from '../game/useTrip.ts'
import MotorhomeIcon, { SchoolIcon } from './MotorhomeIcon.tsx'
import { coverCircle, coverPicture } from './pictures.ts'
import '../screens/IllustratedMap.css'

// The 🚗 Autoescola and 🎛️ Painel window, opened from the tab bar of the map and the roteiro
// (developer mode, with the illustrated map): the block's cover and its buttons as circles.

export default function BlockWindow({ first, onClose }: { first: BlockId; onClose: () => void }) {
  const [block, setBlock] = useState(first)
  const other: BlockId = block === 'school' ? 'panel' : 'school'
  return (
    <div className="imap-sheet-bg" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="imap-sheet" role="dialog" aria-modal="true">
        <div className="imap-sheet-body"><BlockSheet block={block} /></div>
        <div className="imap-sheet-foot">
          <button className="imap-btn alt" onClick={() => setBlock(other)}>{other === 'school' ? <><SchoolIcon /> Autoescola</> : <><MotorhomeIcon /> Painel</>}</button>
          <button className="imap-btn" onClick={onClose}>Fechar</button>
        </div>
      </div>
    </div>
  )
}

function BlockSheet({ block }: { block: BlockId }) {
  const orders = useLiveQuery(async () => (await getSettings()).blockOrders)
  const state = useTripState()
  const allOpen = useAllPartsOpen()
  if (!state) return <p>Carregando…</p>
  const buttons = blockButtons(block, state.trip, allOpen, orders?.[block], block === 'panel' ? [ROTEIRO] : [])
  return (
    <>
      <img className="imap-block-cover" src={coverPicture(block) ?? undefined} alt="" />
      <h2>{block === 'panel' ? <><MotorhomeIcon /> Painel do motorhome</> : <><SchoolIcon /> Autoescola</>}</h2>
      <p className="imap-meta">{block === 'school' ? 'As trilhas com medalha. Toque para ir direto.' : 'As ferramentas da viagem. Toque para ir direto.'}</p>
      <div className="imap-block-grid">
        {buttons.map((b) => (
          <Link key={b.id} className={`imap-block-tile ${b.status}`} to={b.to}>
            <span className="imap-block-circle" style={coverCircle(b.id) ? { backgroundImage: `url(${coverCircle(b.id)})` } : undefined}>
              {!coverCircle(b.id) && b.icon}{b.status === 'locked' && <i>🔒</i>}
            </span>
            <span className={`imap-block-name${b.label.length > 10 ? ' long' : ''}`}>{b.icon} {b.label}</span>
          </Link>
        ))}
      </div>
    </>
  )
}
