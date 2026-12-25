import { useLiveQuery } from 'dexie-react-hooks'
import type { Cefr, City, Pack } from '../content/types.ts'
import { STORIES } from '../content/stories.ts'
import { HAS_MAP, MAPS, SHARE_MAPS } from '../content/illustratedMap.ts'
import { db } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import { isMasterPack } from '../game/shop.ts'
import { mainPetOf, travelerOf } from '../game/traveler.ts'
import { postcardCard, stampCard, type ShareCard, type ShareTraveler } from '../share/cards.ts'
import { bossPicture, cityPicture, packBossPicture, packPicture, petPicture, travelerPicture, TRIP_PICTURES } from './pictures.ts'

// The illustrated share pictures stay in developer mode until the illustrated map is released
// (docs/10): this hook gives the traveler they show, or null outside developer mode.

export function useShareTraveler(): ShareTraveler | null {
  const dev = useDevMode()
  const profile = useLiveQuery(() => db.profile.get('me'))
  if (!dev || !profile) return null
  const id = travelerOf(profile)
  const pet = mainPetOf(profile)
  return {
    name: profile.name || 'Viajante',
    face: travelerPicture(id, true),
    body: travelerPicture(id),
    pet: pet ? { face: petPicture(pet.file, true), body: petPicture(pet.file), name: profile.petName || pet.name } : undefined,
    motorhome: profile.motorhomeName,
  }
}

/** The card with its illustrated picture when there is a traveler (developer mode), else as it is. */
export const withArt = (card: ShareCard, art: ShareCard['art'] | null): ShareCard => (art ? { ...card, art } : card)

/** The illustrated map of a leg, for its share picture, or null while the trip has no map. */
export const legMapPicture = (cefr: Cefr): string | null => (HAS_MAP ? `${TRIP_PICTURES}${MAPS[SHARE_MAPS[cefr]].file}` : null)

/** The postcard to share; with a traveler (developer mode), the illustrated one with the city and the boss. */
export function postcardCardOf(city: City, nextName: string | undefined, date: Date, traveler: ShareTraveler | null): ShareCard {
  const boss = STORIES[city.phaseId]?.boss
  const card = postcardCard(city, boss?.name, nextName)
  const picture = cityPicture(city.number)
  const face = bossPicture(city.number)
  return withArt(card, traveler && picture ? {
    kind: 'postcard', picture, city: city.name, number: city.number, date, traveler,
    boss: boss && face ? { picture: face, name: boss.name } : undefined,
  } : null)
}

/** The ✉️ stamp of a beaten shop pack to share, with the pack's picture and its mini boss. */
export function stampCardOf(pack: Pick<Pack, 'id' | 'name' | 'icon' | 'boss'>, date: Date, traveler: ShareTraveler | null): ShareCard {
  const picture = packPicture(pack.id)
  const face = packBossPicture(pack.id)
  return withArt(stampCard(pack), traveler && picture ? {
    kind: 'stamp', master: isMasterPack(pack.id), picture, pack: pack.name, date, traveler, boss: face ? { picture: face, name: pack.boss.name } : undefined,
  } : null)
}
