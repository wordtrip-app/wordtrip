import { useLiveQuery } from 'dexie-react-hooks'
import { listCopies } from '../db/copies.ts'
import { shortDate } from '../db/tripSummary.ts'
import { localDate } from '../study/session.ts'

/** The copies of the trip kept on this device, newest first. */
export const useCopies = () => useLiveQuery(() => listCopies())

/** "Hoje, 14:10", "Ontem, 21:40" or "15/12, 09:00". */
export function copyTime(at: Date, now = new Date()): string {
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  const day = localDate(at)
  const label = day === localDate(now) ? 'Hoje' : day === localDate(yesterday) ? 'Ontem' : shortDate(day)
  return `${label}, ${at.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`
}
