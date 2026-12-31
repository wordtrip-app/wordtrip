// 📸 Álbum da viagem (developer mode until the illustrated map is released): nine photos of the
// travel team (driver, co-pilot, Pet 1 and Pet 2) in landmark places of the trip. Each photo is
// taken when the boss of its city is beaten; the last one, where the trip ends, after the Final Boss.
// Each trip of English has its own album. The scenes (public/mapa/v2/album/<id>.webp, or uk/album/, 3:4, no people) leave an empty ground on one side,
// and the app stands the team there. Ids are stable.

import { byTrip } from '../language.ts'
import { legOfCity } from './illustratedMap.ts'

export interface AlbumPhoto {
  id: string
  /** The place, as the caption shows it. */
  place: string
  /** The city (1–80) whose boss takes the photo; undefined = the Final Boss. */
  city?: number
  /** Night scenes darken the characters and soften their shadows. */
  night: boolean
  /** The side of the ground left empty for the team. */
  side: 'left' | 'right'
  /** Two poses, so the photos don't all look alike. */
  pose: 0 | 1
  /** Where the shadows fall, from the light of the scene: −1 to the left, 1 to the right. */
  shadow: number
}

const AMERICAN: AlbumPhoto[] = [
  { id: 'a1-praia', place: 'Rio de Janeiro', city: 3, night: false, side: 'left', pose: 0, shadow: -0.6 },
  { id: 'a1-cataratas', place: 'Foz do Iguaçu', city: 12, night: false, side: 'right', pose: 1, shadow: -0.4 },
  { id: 'a2-andes', place: 'Santiago', city: 16, night: false, side: 'right', pose: 0, shadow: 0.7 },
  { id: 'a2-cusco', place: 'Machu Picchu', city: 19, night: true, side: 'left', pose: 1, shadow: 0.2 },
  { id: 'b1-rota66', place: 'Santa Fe · Rota 66', city: 39, night: false, side: 'right', pose: 0, shadow: -0.7 },
  { id: 'b1-las-vegas', place: 'Las Vegas', city: 42, night: true, side: 'left', pose: 0, shadow: 0.3 },
  { id: 'b2-banff', place: 'Banff', city: 55, night: false, side: 'right', pose: 1, shadow: -0.5 },
  { id: 'b2-nova-york', place: 'Brooklyn', city: 74, night: true, side: 'right', pose: 0, shadow: -0.2 },
  { id: 'bonus-times-square', place: 'Times Square', night: true, side: 'left', pose: 1, shadow: 0 },
]

const BRITISH: AlbumPhoto[] = [
  { id: 'uk-a1-granada', place: 'St. George’s · Granada', city: 4, night: false, side: 'left', pose: 0, shadow: 0.5 },
  { id: 'uk-a1-ocho-rios', place: 'Ocho Rios', city: 10, night: false, side: 'right', pose: 1, shadow: 0.4 },
  { id: 'uk-a2-tekapo', place: 'Lago Tekapo', city: 18, night: true, side: 'left', pose: 1, shadow: 0.2 },
  { id: 'uk-a2-sydney', place: 'Sydney', city: 21, night: false, side: 'left', pose: 0, shadow: 0.6 },
  { id: 'uk-b1-hong-kong', place: 'Hong Kong', city: 27, night: true, side: 'right', pose: 0, shadow: -0.2 },
  { id: 'uk-b1-sossusvlei', place: 'Sossusvlei', city: 37, night: false, side: 'left', pose: 1, shadow: 0.6 },
  { id: 'uk-b2-calcada-dos-gigantes', place: 'Calçada dos Gigantes', city: 55, night: false, side: 'right', pose: 1, shadow: 0.4 },
  { id: 'uk-b2-westminster', place: 'Westminster', city: 74, night: true, side: 'right', pose: 0, shadow: 0.2 },
  { id: 'uk-bonus-tower-bridge', place: 'Tower Bridge', night: true, side: 'left', pose: 1, shadow: 0 },
]

/** The album of the trip being studied. */
export const ALBUM: AlbumPhoto[] = byTrip(AMERICAN, BRITISH)
/** The bonus photo, taken after the Final Boss. */
export const FINAL_PHOTO: AlbumPhoto = ALBUM.find((p) => p.city === undefined)!

/** When each photo was taken: the day its city's boss (or the Final Boss) was first beaten. */
export function albumDates(route: { number: number; phaseId: string }[], beatenAt: Map<string, Date>, finalAt?: Date): Map<string, Date> {
  const dates = new Map<string, Date>()
  for (const photo of ALBUM) {
    const phaseId = photo.city === undefined ? undefined : route.find((c) => c.number === photo.city)?.phaseId
    const at = photo.city === undefined ? finalAt : phaseId ? beatenAt.get(phaseId) : undefined
    if (at) dates.set(photo.id, at)
  }
  return dates
}

/**
 * How a photo shows in the album: taken (in color); waiting, in the leg the learner is in or one
 * already reached (grey, with the team already in the scene); or locked, in a leg ahead (🔒, no
 * picture). frontier = the first city whose boss is not beaten yet (81 after the last one).
 */
export type PhotoLook = 'taken' | 'waiting' | 'locked'
export function photoLook(photo: AlbumPhoto, taken: boolean, frontier: number): PhotoLook {
  if (taken) return 'taken'
  const legFirst = legOfCity(photo.city ?? 80).first
  return legFirst <= legOfCity(Math.min(frontier, 80)).first ? 'waiting' : 'locked'
}

/** The first city of the route (1–80) whose boss is not beaten yet; 81 when all are. */
export function firstUnbeaten(route: { number: number; phaseId: string }[], beatenAt: Map<string, Date>): number {
  return route.find((c) => !beatenAt.has(c.phaseId))?.number ?? 81
}

/** The photo a city's boss takes, if any. */
export const photoOfCity = (city: number): AlbumPhoto | undefined => ALBUM.find((p) => p.city === city)

export type MemberKind = 'person' | 'dog' | 'cat'
export interface Member { src: string; kind: MemberKind }
export interface Team { driver: Member; copilot?: Member; pet1?: Member; pet2?: Member }

/** A character placed on the scene, in % of the scene: center x, feet height from the bottom, height. */
export interface Placed { src: string; x: number; bottom: number; height: number; flip: boolean }

const HEIGHT: Record<MemberKind, number> = { person: 33, dog: 12, cat: 9 }

// Spots on the free ground for a team standing on the left; a team on the right is the mirror.
// The co-pilot turns to face the driver; the pets stay close, in front.
const POSES: Record<0 | 1, Record<keyof Team, { x: number; bottom: number; flip: boolean }>> = {
  0: { driver: { x: 15, bottom: 8, flip: false }, copilot: { x: 34, bottom: 8, flip: true }, pet1: { x: 50, bottom: 6, flip: false }, pet2: { x: 7, bottom: 4, flip: false } },
  1: { driver: { x: 34, bottom: 8, flip: true }, copilot: { x: 14, bottom: 8, flip: false }, pet1: { x: 50, bottom: 6, flip: true }, pet2: { x: 25, bottom: 3, flip: false } },
}

/** Where each member of the team stands in a photo, back row first (so the pets are drawn on top). */
export function albumLayout(photo: AlbumPhoto, team: Team): Placed[] {
  const order: (keyof Team)[] = ['copilot', 'driver', 'pet2', 'pet1']
  return order.flatMap((role) => {
    const member = team[role]
    if (!member) return []
    const spot = POSES[photo.pose][role]
    const left = photo.side === 'left'
    return [{ src: member.src, x: left ? spot.x : 100 - spot.x, bottom: spot.bottom, height: HEIGHT[member.kind], flip: left ? spot.flip : !spot.flip }]
  })
}

/** The cast shadow of a character: squashed on the ground and slanted away from the light. */
export function shadowOf(photo: AlbumPhoto): { squash: number; slant: number; blur: number; alpha: number } {
  return photo.night
    ? { squash: 0.12, slant: photo.shadow * 0.6, blur: 4, alpha: 0.32 }
    : { squash: 0.24, slant: photo.shadow * 1.4, blur: 2, alpha: 0.42 }
}
