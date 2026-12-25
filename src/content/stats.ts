import { phases, packs as allPacks, releasedPacks, wildcards } from './index.ts'
import { LEGS } from './legs.ts'
import type { Cefr, Phase, Sense, Shelf } from './types.ts'
import { DECKS } from './en/whoami/index.ts'
import { SHOP_DECKS } from './en/whoami/shop.ts'
import { dictationPacks } from '../dictation/packs.ts'
import { inCourse } from '../game/features.ts'
import { SHELVES } from '../game/shop.ts'
import { BLOCKS } from '../game/practice.ts'

// How big the app's vocabulary is: words, cards and sentences of the map, the shop and the
// Autoescola. Counted from the content itself, so the "Sobre" page and the Dashboard grow on
// their own with every new city or pack. A card is one sense of a word.

export interface Count { words: number; cards: number; sentences: number }

export interface LegCount extends Count { cefr: Cefr; name: string; cities: number }
export interface ShelfCount extends Count { shelf: Shelf; icon: string; name: string; packs: number }

export interface ContentStats {
  total: Count
  route: Count & { cities: number; bosses: number; customs: number; legs: LegCount[] }
  shop: Count & { packs: number; decks: number; shelves: ShelfCount[] }
  /** The Autoescola trails; only 🃏 Palavras-coringa has cards of its own. */
  school: { trails: number; wildcardCards: number; wildcardSentences: number; whoamiDecks: number; whoamiCards: number }
  dictations: { packs: number; sentences: number }
}

const phaseSenses = (p: Phase): Sense[] => [...p.senses, ...(p.phrases ?? []), ...(p.dialogues ?? [])]

function count(senses: Sense[], extraSentences = 0): Count {
  return {
    words: new Set(senses.map((s) => s.lemma.toLowerCase())).size,
    cards: senses.length,
    sentences: senses.reduce((sum, s) => sum + s.examples.length, extraSentences),
  }
}

let ids: Set<string> | undefined

/** Ids of every card the app brings (map, shop and 🃏 trail), to tell how many the learner has studied. */
export function contentSenseIds(): Set<string> {
  ids ??= new Set([...phases.flatMap(phaseSenses), ...allPacks.flatMap((p) => p.senses), ...wildcards.flatMap((w) => w.senses)].map((s) => s.id))
  return ids
}

const cached = new Map<boolean, ContentStats>()

/** The app's numbers. `dev` also counts the packs and decks still out only in developer mode. */
export function contentStats(dev = false): ContentStats {
  const known = cached.get(dev)
  if (known) return known
  const packs = dev ? allPacks : releasedPacks
  const routeSenses = phases.flatMap(phaseSenses)
  const shopSenses = packs.flatMap((p) => p.senses)
  const wildSenses = wildcards.flatMap((w) => w.senses)
  // Route senses shown again in the 🃏 trail bring 3 new sentences each (same card).
  const wildExtra = wildcards.reduce((sum, w) => sum + w.fromRoute.reduce((s, r) => s + r.examples.length, 0), 0)
  const legs: LegCount[] = LEGS.map((leg) => {
    const legPhases = phases.filter((p) => p.cefr === leg.cefr)
    return { cefr: leg.cefr, name: leg.name, cities: legPhases.length, ...count(legPhases.flatMap(phaseSenses)) }
  }).filter((leg) => leg.cities > 0)
  const shelves: ShelfCount[] = SHELVES.map((s) => {
    const shelfPacks = packs.filter((p) => p.shelf === s.shelf)
    return { shelf: s.shelf, icon: s.icon, name: s.name, packs: shelfPacks.length, ...count(shelfPacks.flatMap((p) => p.senses)) }
  }).filter((s) => s.packs > 0)
  const wild = count(wildSenses, wildExtra)
  const readyDecks = DECKS.filter((d) => d.cards.length > 0 && inCourse('whoami'))
  const stats: ContentStats = {
    total: count([...routeSenses, ...shopSenses, ...wildSenses], wildExtra),
    route: { ...count(routeSenses), cities: phases.length, bosses: phases.length, customs: Math.max(0, legs.length - 1), legs },
    shop: { ...count(shopSenses), packs: packs.length, decks: SHOP_DECKS.filter((d) => dev || !d.devOnly).length, shelves },
    school: {
      trails: BLOCKS.school.filter((b) => b.id !== 'whoami' || inCourse('whoami')).length, wildcardCards: wild.cards, wildcardSentences: wild.sentences,
      whoamiDecks: readyDecks.length, whoamiCards: readyDecks.reduce((sum, d) => sum + d.cards.length, 0),
    },
    dictations: { packs: dictationPacks.length, sentences: dictationPacks.reduce((sum, p) => sum + p.sentences.length, 0) },
  }
  cached.set(dev, stats)
  return stats
}

/** Big numbers the Brazilian way (4.834). */
export const fmtCount = (n: number) => n.toLocaleString('pt-BR')

/** "mais de 13.500": rounds down to a friendly figure for the ad text. */
export function roughly(n: number): number {
  const step = n >= 10000 ? 500 : n >= 1000 ? 100 : 10
  return Math.floor(n / step) * step
}
