import { recordNote } from '../game/testStats.ts'

/** At the end of a test taken again after passing: the new score against the record before it. */
export default function RecordNote({ previousBest, pct }: { previousBest: number | undefined; pct: number }) {
  const note = recordNote(previousBest, pct)
  if (!note) return null
  return <p className={`record-note ${note.tone}`}>{note.icon} <strong>{note.title}</strong> {note.text}</p>
}
