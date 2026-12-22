import type { CharacterChoice, PetChoice, Profile } from '../db/db.ts'

// Choices for the traveler, used by the first-launch setup, the map and Ajustes.

export const CHARACTERS: { value: CharacterChoice; icon: string; label: string }[] = [
  { value: 'male', icon: '🧔', label: 'Viajante' },
  { value: 'female', icon: '👩', label: 'Viajante' },
]

export const PETS: { value: PetChoice; icon: string; label: string }[] = [
  { value: 'dog', icon: '🐶', label: 'Cachorro' },
  { value: 'cat', icon: '🐱', label: 'Gato' },
  { value: 'none', icon: '🚫', label: 'Sem pet' },
]

export const characterIcon = (c: CharacterChoice) => CHARACTERS.find((x) => x.value === c)?.icon ?? '🧑'
export const petIcon = (p: PetChoice) => (p === 'none' ? '' : PETS.find((x) => x.value === p)?.icon ?? '')

/**
 * The illustrated travelers (developer mode until the map is released). Each has a default name,
 * used when the traveler leaves the name blank, and the emoji character it stands for elsewhere.
 * Ids are stable: the profile saves them.
 */
export const TRAVELERS: { id: number; name: string; character: CharacterChoice }[] = [
  { id: 1, name: 'Davi', character: 'male' },
  { id: 2, name: 'Beto', character: 'male' },
  { id: 3, name: 'Kenji', character: 'male' },
  { id: 4, name: 'Rafa', character: 'male' },
  { id: 5, name: 'Lara', character: 'female' },
  { id: 6, name: 'Zélia', character: 'female' },
  { id: 7, name: 'Mei', character: 'female' },
  { id: 8, name: 'Cida', character: 'female' },
]

/** Default pet names, used when the pet's name is left blank. */
export const PET_NAMES: Record<Exclude<PetChoice, 'none'>, string> = { dog: 'Caramelo', cat: 'Mia' }

/** The traveler's illustrated character; a profile from before the drawings maps from its emoji (🧔 → 2, 👩 → 5). */
export function travelerOf(profile: Pick<Profile, 'traveler' | 'character'>): number {
  if (profile.traveler && TRAVELERS.some((t) => t.id === profile.traveler)) return profile.traveler
  return profile.character === 'female' ? 5 : 2
}

/** The name to save: what was typed, or the chosen traveler's default name. */
export const defaultTravelerName = (typed: string, traveler: number): string =>
  typed.trim() || (TRAVELERS.find((t) => t.id === traveler)?.name ?? 'Viajante')

/** The pet's name to save: what was typed, or the default name of the pet (none without a pet). */
export const defaultPetName = (typed: string | undefined, pet: PetChoice): string | undefined =>
  pet === 'none' ? undefined : typed?.trim() || PET_NAMES[pet]
