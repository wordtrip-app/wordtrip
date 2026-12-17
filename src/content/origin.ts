import { shelfInfo } from '../game/shop.ts'
import { getPackOfSense, getPhaseOfSense, getWildcardOfSense, phases, wildcards } from './index.ts'

/** Where a word comes from, shown first in "➕ Mais sobre a palavra" (e.g. "📍 Salvador · cidade 5 de 80 · A1"). */
export interface WordOrigin {
  /** Bold part, with its emoji. */
  title: string
  /** Muted part after it. */
  detail?: string
}

/** The city, pack or trail a sense belongs to; undefined for the learner's own Diário words. */
export function wordOrigin(senseId: string): WordOrigin | undefined {
  const wildcard = getWildcardOfSense(senseId)
  if (wildcard) {
    const n = wildcards.findIndex((c) => c.id === wildcard.id) + 1
    return { title: '🃏 Palavras-coringa', detail: `Desafio ${n}: ${wildcard.verb}` }
  }
  const pack = getPackOfSense(senseId)
  if (pack) {
    const shelf = shelfInfo(pack.shelf)
    return { title: `${shelf.icon} ${shelf.name}`, detail: `${pack.icon} ${pack.name}` }
  }
  const phase = getPhaseOfSense(senseId)
  if (phase) return { title: `📍 ${phase.city}`, detail: `cidade ${phase.number} de ${phases.length} · ${phase.cefr}` }
  return undefined
}

/** A word the learner brought to the Diário de bordo, with where they found it. */
export function diaryOrigin(source?: string): WordOrigin {
  return { title: '📓 Diário de bordo', detail: source ? `achada em: ${source}` : undefined }
}

/** Where a word of the learner's own is studied: a 🧤 Porta-luvas deck, a 📻 Rádio song, or the Diário. */
export function ownWordOrigin(source: string | undefined, home: { name: string; deck?: { shelf: 'finds' | 'trips' }; song?: unknown } | undefined): WordOrigin & { badge: string } {
  if (home?.deck) {
    const shelf = home.deck.shelf === 'trips' ? '🛣️ Passeios' : '🔖 Achados'
    return { badge: '🧤 Porta-luvas', title: '🧤 Porta-luvas', detail: `${shelf} · ${home.name}` }
  }
  if (home?.song) return { badge: '📻 Rádio', title: '📻 Rádio', detail: home.name }
  return { badge: '📓 Diário', ...diaryOrigin(source) }
}
