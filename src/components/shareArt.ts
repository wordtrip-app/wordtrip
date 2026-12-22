import { useLiveQuery } from 'dexie-react-hooks'
import type { Cefr } from '../content/types.ts'
import { MAPS } from '../content/illustratedMap.ts'
import { db } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import { PET_NAMES, travelerOf } from '../game/traveler.ts'
import type { ShareCard, ShareTraveler } from '../share/cards.ts'
import { MAP_PICTURES, petPicture, travelerPicture } from './pictures.ts'

// The illustrated share pictures stay in developer mode until the illustrated map is released
// (docs/10): this hook gives the traveler they show, or null outside developer mode.

export function useShareTraveler(): ShareTraveler | null {
  const dev = useDevMode()
  const profile = useLiveQuery(() => db.profile.get('me'))
  if (!dev || !profile) return null
  const id = travelerOf(profile)
  const pet = profile.pet === 'none' ? undefined : profile.pet
  return {
    name: profile.name || 'Viajante',
    face: travelerPicture(id, true),
    body: travelerPicture(id),
    pet: pet && { face: petPicture(pet, true), body: petPicture(pet), name: profile.petName || PET_NAMES[pet] },
    motorhome: profile.motorhomeName,
  }
}

/** The card with its illustrated picture when there is a traveler (developer mode), else as it is. */
export const withArt = (card: ShareCard, art: ShareCard['art'] | null): ShareCard => (art ? { ...card, art } : card)

const LEG_MAP: Record<Cefr, string> = { A1: MAPS.a1.file, A2: MAPS.a2.file, B1: MAPS.b1b.file, B2: MAPS.b2b.file }
/** The illustrated map of a leg, for its share picture. */
export const legMapPicture = (cefr: Cefr): string => `${MAP_PICTURES}${LEG_MAP[cefr]}`
