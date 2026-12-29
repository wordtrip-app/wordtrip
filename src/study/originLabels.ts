import { packs } from '../content/index.ts'
import { genreOf } from '../radio/radio.ts'
import { SHELVES } from '../game/shop.ts'
import { groupOf, packTag, type OriginTag } from './customRound.ts'

// How the origin filter (🔁 Revisões and the 🎧 Ditado's free practice) names and orders its buttons.

const packOf = (tag: OriginTag) => packs.find((p) => packTag(p) === tag)

/** The button text of an origin tag. */
export function originLabel(tag: OriginTag): string {
  if (tag === 'map') return '🗺️ Mapa'
  if (tag === 'wild') return '🃏 Coringas'
  if (tag === 'bodyshop') return '🖌️ Funilaria'
  if (tag === 'finds') return '🔖 Achados'
  if (tag === 'trips') return '🛣️ Passeios'
  if (tag.startsWith('radio:')) {
    const g = genreOf(tag.slice('radio:'.length))
    return `${g.icon} ${g.name}`
  }
  const pack = packOf(tag)
  return pack ? `${pack.icon} ${pack.title}` : tag
}

/** Fixed order inside a group: Achados before Passeios; genres alphabetically. */
const ORIGIN_ORDER = ['map', 'wild', 'finds', 'trips', 'bodyshop']
export const byOrigin = (a: OriginTag, b: OriginTag) =>
  (ORIGIN_ORDER.indexOf(a) + 1 || 99) - (ORIGIN_ORDER.indexOf(b) + 1 || 99) || originLabel(a).slice(2).localeCompare(originLabel(b).slice(2))

export function toggled<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item]
}

/** The shop's shelves that have some of these packs, each with its packs in the shop's order. */
export function shopShelves(origins: OriginTag[]) {
  const bought = packs.filter((p) => origins.includes(packTag(p)))
  return SHELVES.map((s) => ({ shelf: s.shelf, icon: s.icon, name: s.name, tags: bought.filter((p) => p.shelf === s.shelf).map(packTag) })).filter((s) => s.tags.length)
}

/** What the origin filter keeps, short: whole shelves by name, the others with how many packs are in. */
export function originSummary(picked: OriginTag[], origins: OriginTag[]): string[] {
  const others = picked.filter((t) => groupOf(t) !== 'shop').map(originLabel)
  const shelves = shopShelves(origins).map((s) => ({ ...s, chosen: s.tags.filter((t) => picked.includes(t)).length }))
  if (shelves.length && shelves.every((s) => s.chosen === s.tags.length)) return [...others, 'toda a 🏪 Lojinha']
  return [...others, ...shelves.filter((s) => s.chosen).map((s) => `${s.icon} ${s.name}${s.chosen < s.tags.length ? ` ${s.chosen}/${s.tags.length}` : ''}`)]
}
