import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db/db.ts'
import { toggleStruggle } from '../workshop/struggles.ts'

// 🚨: "tenho dificuldade com esta palavra". Faded when off, lit when on (like ☆ / ⭐); a marked
// word goes to the Oficina first in line. Only for words with a study card on the route.

export default function StruggleFlag({ senseId }: { senseId: string }) {
  const marked = useLiveQuery(async () => !!(await db.struggles.get(senseId)), [senseId])
  const label = marked ? 'Tirar a marca de dificuldade' : 'Marcar dificuldade (vai para a Oficina)'
  return (
    <button
      type="button"
      className={`icon struggle-flag${marked ? ' on' : ''}`}
      onClick={() => void toggleStruggle(senseId)}
      aria-pressed={!!marked}
      aria-label={label}
      title={label}
    >
      🚨
    </button>
  )
}
