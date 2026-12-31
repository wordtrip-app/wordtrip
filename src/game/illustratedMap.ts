// Rules of the illustrated map (🗺️, developer mode while it is being built): what each picture shows,
// where each pin stands and how the road curves between the cities. Pure: no React, no database.

import type { Cefr } from '../content/types.ts'
import type { CityStatus } from './progress.ts'
import type { RoadStop } from './road.ts'
import type { Notice } from './notices.ts'
import { HAND_ROUTE, LANDMARKS, MAPS, PANORAMA_LEGS, ROUTE, SIDE, type LegView, type PanoramaLeg, type Point } from '../content/illustratedMap.ts'

export const LAST_CITY = 80

/** Where the trip stands, in city numbers (1 = home city … 80 = the last one). */
export interface TripOnMap {
  beaten: ReadonlySet<number>
  /** The city where the motorhome is (at the half of a leg, the city it stopped after); null while it waits at a customs or after the last city. */
  current: number | null
  /** The leg whose customs the motorhome is waiting at. */
  atCustoms: Cefr | null
  customsDone: ReadonlySet<Cefr>
  finalDone: boolean
  /** Cities ahead of the motorhome already open for study (status open or early in the roteiro). */
  studyOpen: ReadonlySet<number>
  /** Cities skipped by a placement test: behind the motorhome, with the boss still waiting. */
  released?: ReadonlySet<number>
  /** Cities behind the motorhome with only a 🥈 or 🥉: the boss still waits for the 🏆. */
  pending?: ReadonlySet<number>
}

/** Reads the map's view of the trip from the city statuses of routeProgress (in route order) and where the road stops. */
export function tripOnMap(statuses: readonly CityStatus[], customsDone: ReadonlySet<Cefr>, finalDone: boolean, stop?: RoadStop): TripOnMap {
  const beaten = new Set<number>()
  const studyOpen = new Set<number>()
  const released = new Set<number>()
  const pending = new Set<number>()
  let current: number | null = null
  statuses.forEach((s, i) => {
    if (s === 'done') beaten.add(i + 1)
    else if (s === 'pending') pending.add(i + 1)
    else if (s === 'released') released.add(i + 1)
    else if (s === 'open' || s === 'early') studyOpen.add(i + 1)
    else if (s === 'current' && current === null) current = i + 1
  })
  let atCustoms: Cefr | null = stop?.kind === 'customs' ? stop.cefr : null
  if (stop?.kind === 'half') current = stop.after.number
  if (current === null && !stop) {
    const waiting = PANORAMA_LEGS.find((leg) => (beaten.has(leg.last) || released.has(leg.last)) && !customsDone.has(leg.cefr))
    atCustoms = waiting?.cefr ?? null
  }
  return { beaten, current, atCustoms, customsDone, finalDone, studyOpen, released, pending }
}

/** Whether the motorhome already went past this city: its boss gave a medal or a placement test skipped it. */
export const isBehind = (n: number, trip: TripOnMap): boolean => trip.beaten.has(n) || !!trip.released?.has(n) || !!trip.pending?.has(n)

/** The first city not behind yet: where the reveal window starts. */
export function frontier(trip: TripOnMap): number {
  if (trip.current !== null) return trip.current
  for (let n = 1; n <= LAST_CITY; n++) if (!isBehind(n, trip)) return n
  return LAST_CITY + 1
}

/** The city the motorhome has reached: waiting at a customs, still the last one of that leg. */
export function reachedCity(trip: TripOnMap): number {
  return trip.atCustoms ? PANORAMA_LEGS.find((l) => l.cefr === trip.atCustoms)!.last : frontier(trip)
}

export const legOfCity = (n: number): PanoramaLeg => PANORAMA_LEGS.find((l) => n >= l.first && n <= l.last) ?? PANORAMA_LEGS[PANORAMA_LEGS.length - 1]

/** Same rule as the roteiro: a city shows its curiosity and boss once reached or open for study. */
export const cityRevealed = (n: number, trip: TripOnMap): boolean => isBehind(n, trip) || n === trip.current || trip.studyOpen.has(n)

export type CityOnMap = 'beaten' | 'current' | 'ahead'
export function cityOnMap(n: number, trip: TripOnMap): CityOnMap {
  if (trip.beaten.has(n)) return 'beaten'
  return n === trip.current ? 'current' : 'ahead'
}

export type LegOnMap = 'done' | 'now' | 'next'
/** A leg is done when its customs is passed; it is "now" (pulsing) while the motorhome is in it. */
export function legOnMap(leg: PanoramaLeg, trip: TripOnMap): LegOnMap {
  if (isBehind(leg.last, trip) && trip.atCustoms !== leg.cefr) return 'done'
  return reachedCity(trip) >= leg.first ? 'now' : 'next'
}

export type Look = 'color' | 'grey' | 'locked'
/**
 * What a picture shows, so the map doesn't spoil the trip: a city in colour once reached (the
 * first of a leg only after the customs before it), a boss once beaten; in grey for the whole current leg plus a window of about 12 cities ahead, which moves with
 * every boss beaten; locked after that.
 */
export function pictureLook(n: number, kind: 'city' | 'boss', trip: TripOnMap): Look {
  const here = Math.min(frontier(trip), LAST_CITY)
  if (kind === 'city' ? n <= Math.min(reachedCity(trip), LAST_CITY) || isBehind(n, trip) || trip.studyOpen.has(n) : trip.beaten.has(n)) return 'color'
  return n <= revealLead(here, kind) ? 'grey' : 'locked'
}

/** The last city (or boss) shown in grey while the motorhome is at city `here`. */
export function revealLead(here: number, kind: 'city' | 'boss'): number {
  return Math.min(LAST_CITY, Math.max(legOfCity(here).last, here - 1 + (kind === 'city' ? 12 : 11)))
}

/** A customs officer: in grey once the motorhome enters the leg, in colour when it reaches the customs. */
export function customsLook(cefr: Cefr, trip: TripOnMap): Look {
  if (trip.customsDone.has(cefr) || trip.atCustoms === cefr) return 'color'
  const leg = PANORAMA_LEGS.find((l) => l.cefr === cefr)!
  return reachedCity(trip) >= leg.first ? 'grey' : 'locked'
}

/** The Final Boss: in grey once the trip reaches the first city of B1, in colour after the last customs. */
export const FINAL_BOSS_GREY_FROM = PANORAMA_LEGS.find((l) => l.cefr === 'B1')!.first
export function finalLook(trip: TripOnMap): Look {
  if (trip.finalDone || PANORAMA_LEGS.every((l) => trip.customsDone.has(l.cefr))) return 'color'
  return reachedCity(trip) >= FINAL_BOSS_GREY_FROM ? 'grey' : 'locked'
}

/**
 * The cities and bosses whose pictures left the padlock (🔒 → grey) when the motorhome reached city
 * `here`, for the 📢 notice. Empty at the start of the trip.
 */
export function newlyRevealed(here: number): { cities: number[]; bosses: number[] } {
  if (here <= 1 || here > LAST_CITY) return { cities: [], bosses: [] }
  const range = (kind: 'city' | 'boss') => {
    const out: number[] = []
    for (let n = revealLead(here - 1, kind) + 1; n <= revealLead(here, kind); n++) out.push(n)
    return out
  }
  return { cities: range('city'), bosses: range('boss') }
}

// --- geometry, in pixels of the picture as drawn -------------------------------------------------

/** Default distance (px) between a landmark and the pins beside it. */
export const PIN_SIDE = 24

export interface Size { width: number; height: number }
const toPx = (p: Point, s: Size): Point => [p[0] * s.width / 100, p[1] * s.height / 100]

/** The cities drawn on a map, in route order. */
export const citiesOf = (view: LegView): number[] => Object.keys(LANDMARKS[view]).map(Number).sort((a, b) => a - b)

export const landmarkPx = (view: LegView, n: number, s: Size): Point => toPx(LANDMARKS[view][n], s)

/** The city's point on the road: its pin stands there until the boss is beaten, then the 📌. */
export function roadPx(view: LegView, n: number, s: Size): Point {
  const given = ROUTE[view]?.[n]
  if (given) return toPx(given, s)
  const m = landmarkPx(view, n, s)
  return MAPS[view].pinsOnLandmarks ? m : [m[0] - PIN_SIDE, m[1] + 6]
}

/** Where the motorhome waits for the map's customs. */
export function customsVanPx(view: LegView, s: Size): Point {
  const { customs, customsVan } = MAPS[view]
  if (customsVan) return toPx(customsVan, s)
  const pin = toPx(customs!, s)
  return [pin[0] + 34, pin[1]]
}

/** Beside the landmark: the motorhome stands there, and the city pin once the boss is beaten. */
export function sidePx(view: LegView, n: number, s: Size): Point {
  const given = SIDE[view]?.[n]
  if (given) return toPx(given, s)
  const m = landmarkPx(view, n, s)
  if (MAPS[view].pinsOnLandmarks) return [m[0] + 30, m[1]]
  const away = roadPx(view, n, s)[0] > m[0] ? -1 : 1 // across the landmark from the city pin
  return [m[0] + away * PIN_SIDE, m[1] + 6]
}

const bezier = (a: Point, c1: Point, c2: Point, b: Point, t: number): Point => {
  const u = 1 - t
  return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * c1[k] + 3 * u * t * t * c2[k] + t * t * t * b[k]) as Point
}

interface Curve { c1: Point; c2: Point; sign: number }
/** A gentle S or C curve from a to b: of a few shapes, the one that passes farthest from the landmarks. */
export function bestCurve(a: Point, b: Point, marks: readonly Point[], prevSign: number): Curve {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1
  const nx = -dy / len, ny = dx / len
  let best: (Curve & { score: number }) | null = null
  for (const shape of ['s', 'c'] as const) for (const sign of [1, -1]) for (const k of [0.1, 0.18, 0.26]) {
    const amp = Math.min(len * k, 40) * sign
    const f = shape === 's' ? -1 : 1
    const c1: Point = [a[0] + dx * 0.33 + nx * amp, a[1] + dy * 0.33 + ny * amp]
    const c2: Point = [a[0] + dx * 0.67 + nx * amp * f, a[1] + dy * 0.67 + ny * amp * f]
    let near = Infinity
    for (let t = 0.12; t <= 0.88; t += 0.08) {
      const p = bezier(a, c1, c2, b, t)
      for (const m of marks) near = Math.min(near, Math.hypot(p[0] - m[0], p[1] - m[1]))
    }
    const score = Math.min(near, 30) + (sign !== prevSign ? 3 : 0) + (shape === 's' ? 2 : 0) - k * 30
    if (!best || score > best.score) best = { score, c1, c2, sign }
  }
  return best!
}

export interface Road {
  /** Start point of every stretch (the cities' road points, then the end). */
  points: Point[]
  /** One SVG path piece (" C …") per stretch. */
  stretches: string[]
}

/** The road of a map: through every city's road point, ending at the customs, at the next map's circle or where it leaves the picture. */
export function roadOf(view: LegView, s: Size): Road {
  const nums = citiesOf(view)
  const map = MAPS[view]
  const points = nums.map((n) => roadPx(view, n, s))
  const end = map.customs ?? map.spot?.at ?? map.exit
  if (end) points.push(toPx(end, s))
  const marks = nums.map((n) => landmarkPx(view, n, s))
  const stretches: string[] = []
  let prevSign = 0
  for (let i = 0; i < points.length - 1; i++) {
    const b = points[i + 1]
    const hand = HAND_ROUTE[view]?.[`${nums[i]}-${nums[i + 1] ?? 'end'}`]
    if (hand) {
      const c = hand.map((p) => toPx(p, s))
      let d = ''
      for (let j = 0; j < c.length; j += 3) d += ' C' + [c[j], c[j + 1], c[j + 2] ?? b].map((p) => p.join(' ')).join(' ')
      stretches.push(d)
      continue
    }
    const curve = bestCurve(points[i], b, marks, prevSign)
    prevSign = curve.sign
    stretches.push(' C' + [curve.c1, curve.c2, b].map((p) => p.join(' ')).join(' '))
  }
  return { points, stretches }
}

/** The road as an SVG path from stretch `from` to stretch `to` (empty when there is nothing to draw). */
export function roadPath(road: Road, from: number, to: number): string {
  return to > from ? 'M' + road.points[from].join(' ') + road.stretches.slice(from, to).join('') : ''
}

/** How many stretches of this map's road the motorhome has already driven. */
export function drivenStretches(view: LegView, trip: TripOnMap): number {
  const nums = citiesOf(view)
  const reached = nums.filter((n) => isBehind(n, trip) || n === trip.current).length
  const last = nums[nums.length - 1]
  const toEnd = isBehind(last, trip) ? 1 : 0
  return Math.max(reached - 1 + toEnd, 0)
}

/** The leg maps in travel order, for "going forward" or "going back" between them. */
export const MAP_ORDER: readonly LegView[] = Object.keys(LANDMARKS)

/** The maps before and after this one, for ‹ anterior and próximo ›. */
export function neighbourMaps(view: LegView): { prev?: LegView; next?: LegView } {
  const i = MAP_ORDER.indexOf(view)
  return i < 0 ? {} : { prev: MAP_ORDER[i - 1], next: MAP_ORDER[i + 1] }
}

/** The part of the picture on screen (px from its top): the map's own part, stretched to fill the screen's height when it can. */
export function shownPart(view: LegView | 'panorama', s: Size, screenHeight: number): { top: number; height: number } {
  const [from, to] = MAPS[view].shown ?? [0, 100]
  const height = Math.min(s.height, Math.max((to - from) * s.height / 100, screenHeight))
  const middle = (from + to) * s.height / 200
  return { top: Math.min(Math.max(middle - height / 2, 0), s.height - height), height }
}

/** A map is in colour once its first city is reached or open for study; before that, grey. */
export function mapInColor(view: LegView, trip: TripOnMap): boolean {
  const first = citiesOf(view)[0]
  return cityRevealed(first, trip) || first < reachedCity(trip)
}

/**
 * Where a map opens: on the motorhome when it is on this map (a city or the customs); otherwise on
 * the first city when moving forward (or coming from the panorama) and on the last when going back.
 */
export function openingSpot(view: LegView, from: LegView | 'panorama', trip: TripOnMap): number | 'customs' {
  const nums = citiesOf(view)
  if (trip.current !== null && nums.includes(trip.current)) return trip.current
  if (trip.atCustoms && MAPS[view].customs && legOfCity(nums[nums.length - 1]).cefr === trip.atCustoms) return 'customs'
  const back = from !== 'panorama' && MAP_ORDER.indexOf(from) > MAP_ORDER.indexOf(view)
  return back ? nums[nums.length - 1] : nums[0]
}

/** The map that shows a city (most legs come in parts). */
export function mapOfCity(n: number): LegView {
  return MAP_ORDER.find((v) => LANDMARKS[v][n]) ?? MAP_ORDER[0]
}

/** The map a tap on a leg opens: the one with the motorhome when it is on that leg, otherwise the leg's first. */
export function mapOfLeg(leg: PanoramaLeg, trip: TripOnMap): LegView {
  const here = reachedCity(trip)
  return here >= leg.first && here <= leg.last ? mapOfCity(here) : leg.map
}

/**
 * 📢 🎉 Pictures of the map that left the padlock with the last boss beaten. One notice at a time:
 * the next boss replaces it. `nameOf(n)` gives a city's name.
 */
export function mapRevealNotice(here: number, nameOf: (n: number) => string): Notice | null {
  const { cities, bosses } = newlyRevealed(here)
  if (!cities.length && !bosses.length) return null
  const list = (ns: number[]) => (ns.length === 1 ? nameOf(ns[0]) : `${nameOf(ns[0])} a ${nameOf(ns[ns.length - 1])}`)
  const parts: string[] = []
  if (cities.length) parts.push(cities.length === 1 ? `da cidade ${list(cities)}` : `das cidades ${list(cities)}`)
  if (bosses.length) parts.push(bosses.length === 1 ? `do chefão de ${list(bosses)}` : `dos chefões de ${list(bosses)}`)
  const many = cities.length + bosses.length > 1
  return {
    id: `map-reveal:${here}`,
    group: 'opened',
    icon: '🗺️',
    title: many ? 'Imagens novas no mapa' : 'Imagem nova no mapa',
    text: `${many ? 'As imagens' : 'A imagem'} ${parts.join(' e ')} ${many ? 'saíram' : 'saiu'} do cadeado: já dá para dar uma espiada no que vem pela frente.`,
    action: { label: 'Espiar no mapa ›', to: '/mapa-ilustrado' },
  }
}
