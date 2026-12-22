import { describe, expect, it } from 'vitest'
import { PET_BREEDS, TRAVELERS, defaultPetName, defaultTravelerName, travelerOf } from './traveler.ts'

describe('illustrated traveler', () => {
  it('maps profiles from before the drawings by their emoji', () => {
    expect(travelerOf({ character: 'male' })).toBe(2)
    expect(travelerOf({ character: 'female' })).toBe(5)
    expect(travelerOf({ character: 'male', traveler: 7 })).toBe(7)
    expect(travelerOf({ character: 'female', traveler: 99 })).toBe(5)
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

describe('character pictures', () => {
  const files = Object.keys(import.meta.glob('../../public/mapa/personagens/*.webp')).map((p) => p.split('/').pop()!)
  it('has the whole body and the round face of every traveler and pet', () => {
    for (const t of TRAVELERS) expect(files).toEqual(expect.arrayContaining([`viajante-${t.id}.webp`, `viajante-${t.id}-c.webp`]))
    for (const p of PET_BREEDS) expect(files).toEqual(expect.arrayContaining([`${p.file}.webp`, `${p.file}-c.webp`]))
  })
  it('never repeats a pet id or name', () => {
    expect(new Set(PET_BREEDS.map((p) => p.id)).size).toBe(PET_BREEDS.length)
    expect(new Set(PET_BREEDS.map((p) => p.name)).size).toBe(PET_BREEDS.length)
  })
})
