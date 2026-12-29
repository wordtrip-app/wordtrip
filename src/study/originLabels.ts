import { packs } from '../content/index.ts'
import { genreOf } from '../radio/radio.ts'
import { packTheme, packThemeName, type OriginGroup, type OriginTag } from './customRound.ts'

// How the origin filter (🔁 Revisões and the 🎧 Ditado's free practice) names and orders its buttons.

export const GROUP_NAMES: Record<OriginGroup, string> = {
  map: '🗺️ Mapa', shop: '🏪 Lojinha', wild: '🃏 Palavras-coringa', glovebox: '🧤 Porta-luvas', radio: '📻 Rádio', bodyshop: '🖌️ Funilaria',
}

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
  const pack = packs.find((p) => `pack:${packTheme(p)}` === tag)
  return pack ? `${pack.icon} ${packThemeName(pack)}` : tag
}

/** Fixed order inside a group: Achados before Passeios; packs and genres alphabetically. */
const ORIGIN_ORDER = ['map', 'wild', 'finds', 'trips', 'bodyshop']
export const byOrigin = (a: OriginTag, b: OriginTag) =>
  (ORIGIN_ORDER.indexOf(a) + 1 || 99) - (ORIGIN_ORDER.indexOf(b) + 1 || 99) || originLabel(a).slice(2).localeCompare(originLabel(b).slice(2))

export function toggled<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item]
}
