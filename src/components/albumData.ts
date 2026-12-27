import { withoutReleases } from '../game/released.ts'
import { COURSE } from '../language.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, type Profile } from '../db/db.ts'
import { ALBUM, albumDates, albumLayout, firstUnbeaten, photoLook, shadowOf, type AlbumPhoto, type PhotoLook, type Team } from '../game/album.ts'
import { pendingCustoms } from '../game/customs.ts'
import { finalTrophyAt } from '../game/finalBoss.ts'
import { routeCities } from '../game/route.ts'
import { copilotNameOf, copilotOf, mainPetOf, secondPetNameOf, secondPetOf, travelerOf } from '../game/traveler.ts'
import type { ShareCard } from '../share/cards.ts'
import { MAP_PICTURES, petPicture, travelerPicture } from './pictures.ts'

// The data behind 📸 Álbum da viagem (components in Album.tsx): the team, the photos and the share card.

export const scenePictureOf = (photo: AlbumPhoto) => `${MAP_PICTURES}cenarios/${photo.id}.webp`

/** The team as the photos show it, and the names for the caption. */
export function teamOf(profile: Profile): { team: Team; names: string } {
  const copilot = copilotOf(profile)
  const pet1 = mainPetOf(profile)
  const pet2 = secondPetOf(profile)
  const team: Team = {
    driver: { src: travelerPicture(travelerOf(profile)), kind: 'person' },
    copilot: copilot ? { src: travelerPicture(copilot.id), kind: 'person' } : undefined,
    pet1: pet1 ? { src: petPicture(pet1.file), kind: pet1.kind } : undefined,
    pet2: pet2 ? { src: petPicture(pet2.file), kind: pet2.kind } : undefined,
  }
  const all = [profile.name, copilotNameOf(profile), pet1 && (profile.petName || pet1.name), secondPetNameOf(profile)].filter((n): n is string => !!n)
  const names = all.length > 1 ? `${all.slice(0, -1).join(', ')} e ${all[all.length - 1]}` : all[0] ?? ''
  return { team, names }
}

export type AlbumItem = { photo: AlbumPhoto; at?: Date; look: PhotoLook }

/** The nine photos with the day each was taken and how each shows (taken, waiting, locked), and the team. */
export function useAlbum() {
  return useLiveQuery(async () => {
    const [profile, bosses] = await Promise.all([db.profile.get('me'), db.bossAttempts.toArray()])
    if (!profile) return null
    const beatenAt = new Map<string, Date>()
    for (const b of withoutReleases(bosses)) if (b.passed && !beatenAt.has(b.phaseId)) beatenAt.set(b.phaseId, b.at)
    const route = routeCities(profile.homeCity)
    const dates = albumDates(route, beatenAt, finalTrophyAt(bosses) ?? undefined)
    // Waiting at a customs, the next leg is still closed.
    const waiting = pendingCustoms(route, bosses)
    const frontier = waiting ? route.findLast((c) => c.cefr === waiting)!.number : firstUnbeaten(route, new Map(bosses.filter((b) => b.passed).map((b) => [b.phaseId, b.at])))
    const items: AlbumItem[] = ALBUM.map((photo) => ({ photo, at: dates.get(photo.id), look: photoLook(photo, dates.has(photo.id), frontier) }))
    return { items, profile, ...teamOf(profile) }
  })
}

/** The share picture of a photo. */
export function albumCard(item: AlbumItem, team: Team, names: string, taken: number): ShareCard {
  const s = shadowOf(item.photo)
  return {
    emoji: '📸', eyebrow: 'Álbum da viagem', title: item.photo.place, lines: [names],
    text: `📸 ${names} em ${item.photo.place}, na viagem de motorhome até ${COURSE.destination} aprendendo ${COURSE.name} com o WordTrip!`,
    file: `wordtrip-album-${item.photo.id}`,
    art: { kind: 'album', scene: scenePictureOf(item.photo), figures: albumLayout(item.photo, team), night: item.photo.night, shadow: s, caption: `${names} · ${item.photo.place}`, sub: `📸 Foto ${taken} de ${ALBUM.length} da viagem até ${COURSE.destination}` },
  }
}

