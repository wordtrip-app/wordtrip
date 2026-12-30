import { byTrip } from '../language.ts'
import type { City } from '../content/types.ts'
import type { BossAttempt } from '../db/db.ts'
import { customsId } from './customs.ts'
import type { Notice } from './notices.ts'
import { BRONZE_REACH, pendingCities, type Road } from './road.ts'
import { fmtPct, PASS_FROM } from './score.ts'
import { bestPct, SILVER_FROM } from './testStats.ts'

// 📢 What the 🥈 and 🥉 left for later: ❗ what stops the trip (a 🥉 to fix, a leg open only to its
// half) and one single ⏰ reminder for every other city still without the 🏆.

/** Cities named in the reminder; the others are only counted. */
const NAMED = 3

export function roadNotices(route: City[], road: Road, attempts: BossAttempt[]): Notice[] {
  const out: Notice[] = []
  const { stop } = road
  const best = (id: string) => bestPct(id, attempts) ?? 0
  const blocker = stop.kind === 'city' || stop.kind === 'customs' ? stop.blockedBy : undefined
  if (blocker) {
    out.push({ id: `silver:${blocker.phaseId}`, group: 'attention', icon: '🥉', repeat: true, title: `${blocker.name} precisa da prata`,
      text: `Com bronze você avança no máximo ${BRONZE_REACH} cidades. A sua melhor nota é ${fmtPct(best(blocker.phaseId))}: com ${SILVER_FROM}% no chefão, a estrada abre.`,
      action: { label: 'Refazer ›', to: `/chefao/${blocker.phaseId}` } })
  }
  if (stop.kind === 'half') {
    out.push({ id: `half:${byTrip('', 'uk:')}${stop.cefr}`, group: 'attention', icon: '🚧', repeat: true, title: 'Você chegou à metade do trecho',
      text: `Daqui em diante, só com 🏆 na Aduana do ${stop.cefr}. A sua melhor nota é ${fmtPct(best(customsId(stop.cefr)))}, e ela pede ${PASS_FROM}%.`,
      action: { label: 'Refazer ›', to: `/aduana/${stop.cefr}` } })
  }
  const waiting = pendingCities(route, road).filter((c) => c.phaseId !== blocker?.phaseId)
  if (waiting.length) {
    const named = waiting.slice(0, NAMED).map((c) => `${c.name} ${fmtPct(best(c.phaseId))}`)
    const more = waiting.length - named.length
    const list = more > 0 ? `${named.join(', ')} e mais ${more}` : named.length > 1 ? `${named.slice(0, -1).join(', ')} e ${named[named.length - 1]}` : named[0]
    out.push({ id: 'trophies', group: 'reminder', icon: '🥈', repeat: true, title: waiting.length === 1 ? `${waiting[0].name} espera o 🏆` : `${waiting.length} cidades esperam o 🏆`,
      text: `${list}. O trecho seguinte só abre com 🏆 em todas as cidades.`,
      action: waiting.length === 1 ? { label: 'Refazer ›', to: `/chefao/${waiting[0].phaseId}` } : { label: 'Ver no roteiro ›', to: '/mapa' } })
  }
  return out
}
