import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { canCustomize } from '../bodyshop/bodyshop.ts'
import { toggleMark } from '../bodyshop/store.ts'
import { getSense } from '../content/index.ts'
import { db } from '../db/db.ts'

// 🖌 "levar para a Funilaria": faded when off, lit when the card is marked or personalized (like
// ☆ / ⭐ and 🚨). On a card already personalized, the tap opens the edit straight away. Only for
// the app's word cards (the learner's own words are edited in the Diário). In the middle of a study
// round it never takes the learner away from the card: it only marks.

export default function BodyshopBrush({ senseId, inStudy }: { senseId: string; inStudy?: boolean }) {
  const navigate = useNavigate()
  const row = useLiveQuery(() => db.customizations.get(senseId), [senseId])
  const [note, setNote] = useState<'marked' | 'edited' | 'draft' | null>(null)
  useEffect(() => {
    if (!note) return
    const timer = setTimeout(() => setNote(null), 6000)
    return () => clearTimeout(timer)
  }, [note])
  const sense = getSense(senseId)
  if (!sense || !canCustomize(sense)) return null
  const edit = `/funilaria/${encodeURIComponent(senseId)}`
  const label = row?.editedAt ? 'Card personalizado na Funilaria' : row?.draft ? 'Rascunho salvo na Funilaria' : row ? 'Tirar da Funilaria' : 'Levar para a Funilaria (personalizar o card)'

  async function onClick() {
    // A draft is work already done: the tap never takes its card off the Funilaria.
    if (row?.editedAt || row?.draft) return inStudy ? setNote(row.editedAt ? 'edited' : 'draft') : navigate(edit)
    setNote((await toggleMark(senseId)) ? 'marked' : null)
  }

  return (
    <>
      <button type="button" className={`icon bodyshop-brush${row ? ' on' : ''}`} onClick={() => void onClick()}
        aria-pressed={!!row} aria-label={label} title={label}>
        🖌️
      </button>
      {note && (
        <span className="bodyshop-toast" role="status">
          {note === 'edited' ? '🖌️ Card personalizado por você. Edite quando quiser na Funilaria.' : note === 'draft' ? '🖌️ Este card tem um rascunho na Funilaria.' : '🖌️ Foi para a Funilaria.'}
          {!inStudy && note === 'marked' && <> <Link to={edit}>Personalizar agora</Link></>}
          {inStudy && note === 'marked' && ' Personalize quando quiser no 🎛️ Painel.'}
        </span>
      )}
    </>
  )
}
