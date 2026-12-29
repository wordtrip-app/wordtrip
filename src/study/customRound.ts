import { State } from 'ts-fsrs'
import { getPackOfSense, getPhaseOfSense, getSense, getWildcardOfSense } from '../content/index.ts'
import type { Cefr, Pack, Sense, Topic } from '../content/types.ts'
import type { StudyCard } from '../db/db.ts'
import { lightOf, retrievability, type Light } from './scheduler.ts'

// "Revisões": a round the traveler builds with filters (level, traffic light, theme, origin, and
// "only words repaired in the Oficina") over the cards already answered, from the map, the shop,
// the Palavras-coringa, the 🧤 Porta-luvas and the 📻 Rádio. The round is split evenly among the
// origins in it (so the map's thousands of words don't drown a song's twenty), picked at random
// or the weakest first, and shuffled; answers count like any review.

/** Each filter lists what it keeps; an empty list means the filter is off (everything passes). */
export interface RoundFilters {
  levels: Cefr[]
  lights: Light[]
  topics: Topic[]
  /** Origin tags kept (see OriginTag); empty = every origin. */
  origins?: OriginTag[]
  /** Only words that went through the Oficina. */
  repaired?: boolean
}

export const NO_FILTERS: RoundFilters = { levels: [], lights: [], topics: [] }

/**
 * Where a card comes from, as a filter value: `map`, `wild` (Palavras-coringa), `pack:<theme>` (a
 * shop theme, all its levels together), `finds` / `trips` (Porta-luvas shelves),
 * `radio:<genre>` or `bodyshop` (a card personalized in the 🖌️ Funilaria, on top of where it came from).
 */
export type OriginTag = string

/** The origin groups, in the order the screen shows them; the round is split evenly among them. */
export type OriginGroup = 'map' | 'shop' | 'wild' | 'glovebox' | 'radio' | 'bodyshop'
export const ORIGIN_GROUPS: OriginGroup[] = ['map', 'shop', 'wild', 'glovebox', 'radio', 'bodyshop']

export function groupOf(tag: OriginTag): OriginGroup {
  if (tag === 'map' || tag === 'wild' || tag === 'bodyshop') return tag
  if (tag === 'finds' || tag === 'trips') return 'glovebox'
  return tag.startsWith('radio:') ? 'radio' : 'shop'
}

/** A shop theme's name, without the level: "Saúde 3" → "Saúde". */
export const packThemeName = (pack: Pack) => pack.theme.replace(/ \d+$/, '')
/** A shop theme as a tag, levels together: "Saúde 3" → "saude", Animais 1 and 2 → "animais". */
export const packTheme = (pack: Pack) => packThemeName(pack).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/** Where a learner's own word (or a route word they added) is studied: a Porta-luvas deck or a Rádio song. */
export interface OwnWordHome {
  senseId: string
  /** The sense of a word of the learner's own (route words are found in the content). */
  sense?: Sense
  deck?: { shelf: 'finds' | 'trips' }
  song?: { genre: string }
}

/** A card already answered, with what the filters look at. */
export interface RoundCandidate {
  card: StudyCard
  sense: Sense
  /** The map leg; only for map words. */
  cefr?: Cefr
  light: Light
  /** Every origin of the card (a map word can also be in a song and a Coringa challenge). */
  origins: OriginTag[]
  /** Went through the Oficina. */
  repaired: boolean
}

export const ROUND_DEFAULT = 20
export const ROUND_MAX = 50

/**
 * Cards already answered (they have a traffic-light color) with their origins. Cards with no
 * origin left (a loose Diário word, a word of a deleted song) stay out.
 */
export function roundCandidates(cards: StudyCard[], repaired: Set<string> = new Set(), homes: OwnWordHome[] = [], personalized: Set<string> = new Set()): RoundCandidate[] {
  const own = new Map<string, OwnWordHome[]>()
  for (const h of homes) own.set(h.senseId, [...(own.get(h.senseId) ?? []), h])
  const out: RoundCandidate[] = []
  for (const card of cards) {
    if (card.fsrs.state === State.New) continue
    const light = lightOf(card.fsrs)
    const mine = own.get(card.senseId) ?? []
    const sense = getSense(card.senseId) ?? mine.find((h) => h.sense)?.sense
    if (!light || !sense) continue
    const origins: OriginTag[] = []
    const phase = getPhaseOfSense(card.senseId)
    if (phase) origins.push('map')
    const pack = getPackOfSense(card.senseId)
    if (pack) origins.push(`pack:${packTheme(pack)}`)
    if (getWildcardOfSense(card.senseId)) origins.push('wild')
    for (const h of mine) {
      if (h.deck) origins.push(h.deck.shelf)
      if (h.song) origins.push(`radio:${h.song.genre}`)
    }
    if (!origins.length) continue
    if (personalized.has(card.senseId)) origins.push('bodyshop')
    out.push({ card, sense, cefr: phase?.cefr, light, origins: [...new Set(origins)], repaired: repaired.has(card.senseId) })
  }
  return out
}

/** The card's origins that the filter keeps (all of them when the origin filter is off). */
export function keptOrigins(c: RoundCandidate, f: RoundFilters): OriginTag[] {
  return f.origins?.length ? c.origins.filter((o) => f.origins!.includes(o)) : c.origins
}

export function matchesFilters(c: RoundCandidate, f: RoundFilters): boolean {
  const kept = keptOrigins(c, f)
  if (!kept.length) return false
  // The level is the map's leg. Words from elsewhere have none: with a level chosen, they come in
  // only when their origin was chosen too.
  if (f.levels.length) {
    const byMap = kept.some((o) => o === 'map' || o === 'bodyshop') && c.cefr !== undefined && f.levels.includes(c.cefr)
    const byOrigin = !!f.origins?.length && kept.some((o) => o !== 'map' && (o !== 'bodyshop' || c.cefr === undefined))
    if (!byMap && !byOrigin) return false
  }
  if (f.lights.length && !f.lights.includes(c.light)) return false
  if (f.topics.length && !c.sense.topics.some((t) => f.topics.includes(t))) return false
  if (f.repaired && !c.repaired) return false
  return true
}

/** A shuffled copy (Fisher–Yates). */
export function shuffle<T>(items: T[], random = Math.random): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/**
 * How many cards each group gets: `size` split evenly; a group with fewer cards than its share
 * gives them all and the rest goes to the others. E.g. 20 over 300 / 50 / 4 → 8 / 8 / 4.
 */
export function splitQuota(available: number[], size: number): number[] {
  const quota = available.map(() => 0)
  let left = Math.min(size, available.reduce((a, b) => a + b, 0))
  // Smallest groups first, so what they can't fill flows to the bigger ones.
  const order = available.map((_, i) => i).sort((a, b) => available[a] - available[b])
  order.forEach((i, k) => {
    const take = Math.min(available[i], Math.ceil(left / (order.length - k)))
    quota[i] = take
    left -= take
  })
  return quota
}

/** The group a card is drawn in: its least common kept origin (own words before the map); the Funilaria only when it is the reason the card is in. */
function drawGroup(c: RoundCandidate, f: RoundFilters): OriginGroup {
  const groups = keptOrigins(c, f).map(groupOf)
  return [...ORIGIN_GROUPS].reverse().find((g) => g !== 'bodyshop' && groups.includes(g)) ?? groups[0]
}

/**
 * Picks the round from the filtered cards: the size is split evenly among the origin groups in
 * them (splitQuota); in each group, cards at random or, with `weakestFirst`, those most at risk of
 * being forgotten now (FSRS retrievability: few reviews, many lapses or long unseen). The picked
 * cards come shuffled, so the order never repeats.
 */
export function pickRound(candidates: RoundCandidate[], size: number, weakestFirst: boolean, now: Date, random = Math.random, f: RoundFilters = NO_FILTERS): RoundCandidate[] {
  const pick = (pool: RoundCandidate[], n: number) => {
    // Shuffling first also breaks ties at random when sorting by weakness (the sort is stable).
    const mixed = shuffle(pool, random)
    return weakestFirst
      ? mixed.map((c) => ({ c, r: retrievability(c.card.fsrs, now) })).sort((a, b) => a.r - b.r).slice(0, n).map((x) => x.c)
      : mixed.slice(0, n)
  }
  const groups = ORIGIN_GROUPS.map((g) => candidates.filter((c) => drawGroup(c, f) === g)).filter((g) => g.length)
  const quota = splitQuota(groups.map((g) => g.length), size)
  return shuffle(groups.flatMap((g, i) => pick(g, quota[i])), random)
}

/** The round's choices as URL parameters for the study screen (`/estudar?tipo=custom&…`). */
export function roundQuery(f: RoundFilters, size: number, weakestFirst: boolean): string {
  const p = new URLSearchParams({ tipo: 'custom', n: String(size) })
  if (f.levels.length) p.set('nivel', f.levels.join(','))
  if (f.lights.length) p.set('cor', f.lights.join(','))
  if (f.topics.length) p.set('tema', f.topics.join(','))
  if (f.origins?.length) p.set('origem', f.origins.join(','))
  if (f.repaired) p.set('oficina', '1')
  if (weakestFirst) p.set('fracos', '1')
  return p.toString()
}

export interface RoundRequest {
  filters: RoundFilters
  size: number
  weakestFirst: boolean
}

export function parseRoundQuery(p: URLSearchParams): RoundRequest {
  const list = <T extends string>(key: string) => (p.get(key)?.split(',').filter(Boolean) ?? []) as T[]
  const size = Number(p.get('n'))
  return {
    filters: { levels: list<Cefr>('nivel'), lights: list<Light>('cor'), topics: list<Topic>('tema'), origins: list<OriginTag>('origem'), repaired: p.get('oficina') === '1' },
    size: Number.isFinite(size) && size > 0 ? Math.min(size, ROUND_MAX) : ROUND_DEFAULT,
    weakestFirst: p.get('fracos') === '1',
  }
}
