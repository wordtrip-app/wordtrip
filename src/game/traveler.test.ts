import { describe, expect, it } from 'vitest'
import { faceTint } from '../components/pictures.ts'
import { copilotNameOf, openTeams, secondPetNameOf, PET_BREEDS, TEAM_TRIPS, TRAVELERS, copilotOf, defaultPetName, defaultTravelerName, mainPetOf, secondPetOf, travelerOf, pickPatch, teamKeys } from './traveler.ts'

describe('illustrated traveler', () => {
  it('maps profiles from before the drawings by their emoji', () => {
    expect(travelerOf({ character: 'male' })).toBe(1)
    expect(travelerOf({ character: 'male' }, 'it')).toBe(27)
    expect(travelerOf({ character: 'female' })).toBe(5)
    expect(travelerOf({ character: 'male', traveler: 7 })).toBe(7)
    expect(travelerOf({ character: 'female', traveler: 99 })).toBe(5)
    // 21 (Dora) and 23 (Caíque) left the app: a profile that had them gets someone from the trip's team.
    expect(travelerOf({ character: 'female', traveler: 21 })).toBe(5)
    expect(travelerOf({ character: 'male', traveler: 23 }, 'es')).toBe(12)
  })

  it('uses the default names when nothing is typed', () => {
    expect(defaultTravelerName('  ', 3)).toBe('Kenji')
    expect(defaultTravelerName(' Ana ', 3)).toBe('Ana')
    expect(defaultPetName('', 'dog')).toBe('Caramelo')
    expect(defaultPetName(undefined, 'cat')).toBe('Mia')
    expect(defaultPetName('Bob', 'dog')).toBe('Bob')
    expect(defaultPetName('Bob', 'none')).toBeUndefined()
  })

  it('keeps ids unique and has a picture for each', () => {
    expect(new Set(TRAVELERS.map((t) => t.id)).size).toBe(TRAVELERS.length)
  })
})

describe('travel team', () => {
  it('reads the main pet from the breed, or from the team of the trip when none is saved or it left the app', () => {
    expect(mainPetOf({ pet: 'dog' })?.name).toBe('Margot')
    expect(mainPetOf({ pet: 'cat' }, 'fr')?.name).toBe('Colombina')
    expect(mainPetOf({ pet: 'dog', petBreed: 'dalmatian' }, 'es')?.name).toBe('Thor')
    expect(mainPetOf({ pet: 'dog', petBreed: 'golden' })?.name).toBe('Thor')
    // The emoji choice outside developer mode wins over a breed of the other kind.
    expect(mainPetOf({ pet: 'cat', petBreed: 'golden' })?.name).toBe('Noir')
    expect(mainPetOf({ pet: 'none', petBreed: 'golden' })).toBeNull()
  })
  it('keeps the second pet only beside a different main pet', () => {
    expect(secondPetOf({ pet: 'dog', pet2: 'siamese' })?.name).toBe('Chantilly')
    expect(secondPetOf({ pet: 'dog', petBreed: 'golden', pet2: 'golden' })).toBeNull()
    expect(secondPetOf({ pet: 'dog', pet2: 'sphynx' })).toBeNull()
    expect(secondPetOf({ pet: 'none', pet2: 'siamese' })).toBeNull()
  })
  it('never seats the driver as co-pilot', () => {
    expect(copilotOf({ character: 'male', traveler: 3, copilot: 26 })?.name).toBe('Naomi')
    expect(copilotOf({ character: 'male', traveler: 3, copilot: 21 })).toBeNull()
    expect(copilotOf({ character: 'male', traveler: 3, copilot: 3 })).toBeNull()
    expect(copilotOf({ character: 'male' })).toBeNull()
  })
  it('gives each face a light tone, the same for the face and the body', () => {
    expect(faceTint('/wordtrip/mapa/personagens/viajante-2-c.webp')).toBe(faceTint('viajante-2.webp'))
    expect(faceTint('viajante-1.webp')).not.toBe(faceTint('viajante-2.webp'))
    expect(faceTint('cachorro-golden')).not.toBe(faceTint('gato-siames'))
    expect(faceTint('chefoes/12.webp')).toBe('#ffe3c2')
  })
  it('has a story for every character', () => {
    for (const c of [...TRAVELERS, ...PET_BREEDS]) expect(c.about.length).toBeGreaterThan(40)
  })
})

describe('teams by trip', () => {
  it('splits the characters: 3 men, 3 women, a dog and a cat for each trip', () => {
    for (const trip of TEAM_TRIPS) {
      for (const who of ['male', 'female'] as const) expect(TRAVELERS.filter((t) => t.trip === trip && t.character === who)).toHaveLength(3)
      for (const kind of ['dog', 'cat'] as const) expect(PET_BREEDS.filter((p) => p.trip === trip && p.kind === kind)).toHaveLength(1)
    }
  })
  it('opens the team of every language started', () => {
    // English has two routes: the US and the UK.
    expect(openTeams(['en'])).toEqual(['en', 'uk'])
    expect(openTeams(['es'])).toEqual(['es'])
    expect(openTeams(['es', 'en'])).toEqual(['en', 'uk', 'es'])
    expect(openTeams(['fr', 'it'])).toEqual(['fr', 'it'])
  })
})

describe('character pictures', () => {
  const files = Object.keys(import.meta.glob('../../public/mapa/v2/personagens/*.webp')).map((p) => p.split('/').pop()!)
  it('has the whole body and the round face of every traveler and pet', () => {
    for (const t of TRAVELERS) expect(files).toEqual(expect.arrayContaining([`viajante-${t.id}.webp`, `viajante-${t.id}-c.webp`]))
    for (const p of PET_BREEDS) expect(files).toEqual(expect.arrayContaining([`${p.file}.webp`, `${p.file}-c.webp`]))
  })
  it('keeps no picture of characters that left the app', () => {
    expect(files).toHaveLength((TRAVELERS.length + PET_BREEDS.length) * 2)
  })
  it('never repeats a pet id or name', () => {
    expect(new Set(PET_BREEDS.map((p) => p.id)).size).toBe(PET_BREEDS.length)
    expect(new Set(PET_BREEDS.map((p) => p.name)).size).toBe(PET_BREEDS.length)
  })
})

describe('pickPatch', () => {
  const draft = { name: '', traveler: 1, character: 'male' as const, pet: 'dog' as const, petBreed: undefined, pet2: undefined, copilot: undefined, petName: undefined }
  it('changes the driver and a name left at the default', () => {
    expect(pickPatch(draft, 'driver', 't5')).toEqual({ traveler: 5, character: 'female', name: 'Lara' })
    expect(pickPatch({ ...draft, name: 'Ana' }, 'driver', 't5').name).toBeUndefined()
  })
  it('moves Pet 2 up when Pet 1 leaves', () => {
    expect(pickPatch({ ...draft, petBreed: 'golden', pet2: 'calico' }, 'pet1', undefined)).toEqual({ pet: 'cat', petBreed: 'calico', pet2: undefined, petName: 'Colombina' })
  })
  it('reads the seats', () => {
    expect(teamKeys({ ...draft, copilot: 7, pet2: 'black-cat' })).toEqual({ driver: 't1', copilot: 't7', pet1: 'yorkshire', pet2: 'black-cat' })
  })

  it('keeps the names typed for the co-pilot and Pet 2, and drops them with the seat', () => {
    const team = { ...draft, copilot: 7, copilotName: 'Tuca', petBreed: 'golden', pet2: 'calico', pet2Name: 'Nina' }
    expect(copilotNameOf(team)).toBe('Tuca')
    expect(secondPetNameOf(team)).toBe('Nina')
    expect(secondPetNameOf({ ...team, pet2Name: ' ' })).toBe('Colombina')
    expect(pickPatch(team, 'copilot', undefined)).toEqual({ copilot: undefined, copilotName: undefined })
    expect(pickPatch(team, 'pet1', undefined)).toMatchObject({ petBreed: 'calico', petName: 'Nina', pet2Name: undefined })
  })
})
