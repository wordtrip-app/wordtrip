import { describe, expect, it } from 'vitest'
import { ALBUM, albumDates, albumLayout, photoOfCity, shadowOf, type Team, firstUnbeaten, photoLook } from './album.ts'

const team: Team = { driver: { src: 'd', kind: 'person' }, copilot: { src: 'c', kind: 'person' }, pet1: { src: 'p1', kind: 'dog' }, pet2: { src: 'p2', kind: 'cat' } }

describe('travel album', () => {
  it('has nine photos with unique ids and a picture each', () => {
    const files = Object.keys(import.meta.glob('../../public/mapa/cenarios/*.webp')).map((p) => p.split('/').pop()!.replace('.webp', ''))
    expect(ALBUM).toHaveLength(9)
    expect(new Set(ALBUM.map((p) => p.id)).size).toBe(9)
    expect([...ALBUM.map((p) => p.id)].sort()).toEqual(files.sort())
  })

  it('takes each photo at its city, and the last one after the Final Boss', () => {
    expect(photoOfCity(19)?.place).toBe('Machu Picchu')
    expect(photoOfCity(20)).toBeUndefined()
    const route = [{ number: 3, phaseId: 'rio' }, { number: 12, phaseId: 'foz' }]
    const day = new Date(2026, 11, 22)
    const dates = albumDates(route, new Map([['rio', day]]))
    expect(dates.get('a1-praia')).toBe(day)
    expect(dates.has('a1-cataratas')).toBe(false)
    expect(albumDates(route, new Map(), day).get('bonus-times-square')).toBe(day)
  })

  it('stands the team on the free side, mirrored on the right, pets drawn last', () => {
    const left = albumLayout(ALBUM[0], team)
    const right = albumLayout({ ...ALBUM[0], side: 'right' }, team)
    expect(left.map((p) => p.src)).toEqual(['c', 'd', 'p2', 'p1'])
    left.forEach((p, i) => {
      expect(right[i].x).toBe(100 - p.x)
      expect(right[i].flip).toBe(!p.flip)
      expect(p.x).toBeLessThan(55)
    })
    // The co-pilot faces the driver.
    expect(left.find((p) => p.src === 'c')!.flip).not.toBe(left.find((p) => p.src === 'd')!.flip)
  })

  it('leaves out who is not in the team', () => {
    expect(albumLayout(ALBUM[3], { driver: team.driver }).map((p) => p.src)).toEqual(['d'])
  })

  it('softens the shadows at night', () => {
    const night = ALBUM.find((p) => p.night)!
    const day = ALBUM.find((p) => !p.night)!
    expect(shadowOf(night).squash).toBeLessThan(shadowOf(day).squash)
  })
})

describe('photoLook', () => {
  const rio = ALBUM.find((p) => p.id === 'a1-praia')!
  const santiago = ALBUM.find((p) => p.id === 'a2-andes')!
  const timesSquare = ALBUM.find((p) => p.id === 'bonus-times-square')!
  it('is in color once taken', () => expect(photoLook(rio, true, 5)).toBe('taken'))
  it('is grey in the leg the learner is in, and in legs already reached', () => {
    expect(photoLook(rio, false, 1)).toBe('waiting')
    expect(photoLook(rio, false, 30)).toBe('waiting')
    expect(photoLook(santiago, false, 13)).toBe('waiting')
  })
  it('is locked in a leg ahead', () => {
    expect(photoLook(santiago, false, 12)).toBe('locked')
    expect(photoLook(timesSquare, false, 50)).toBe('locked')
    expect(photoLook(timesSquare, false, 51)).toBe('waiting')
    expect(photoLook(timesSquare, false, 81)).toBe('waiting')
  })
  it('finds the first city whose boss is not beaten', () => {
    const route = [{ number: 1, phaseId: 'a' }, { number: 2, phaseId: 'b' }]
    expect(firstUnbeaten(route, new Map([['a', new Date()]]))).toBe(2)
    expect(firstUnbeaten(route, new Map([['a', new Date()], ['b', new Date()]]))).toBe(81)
  })
})
