import { packBossPicture, packPicture } from '../components/pictures.ts'
import { describe, expect, it } from 'vitest'
import { packs } from '../content/index.ts'
import { SHOP_DECKS } from '../content/en/whoami/shop.ts'
import { DECKS } from '../content/en/whoami/index.ts'
import { BOSS_PICTURES, CITY_PICTURES, HAND_ROUTE, PACK_PICTURES, COURSE_PACKS, DECK_PICTURES, LANDMARKS, MAPS, PANORAMA_LEGS, ROUTE, SIDE, type LegView } from '../content/illustratedMap.ts'
import type { CityStatus } from './progress.ts'
import { citiesOf, cityRevealed, mapInColor, openingSpot, customsLook, finalLook, mapRevealNotice, newlyRevealed, drivenStretches, legOnMap, mapOfCity, neighbourMaps, shownPart, pictureLook, roadOf, roadPath, sidePx, roadPx, tripOnMap, frontier } from './illustratedMap.ts'

/** A trip with the first `beaten` bosses beaten and the motorhome at the next city. */
function tripAfter(beaten: number) {
  const statuses: CityStatus[] = Array.from({ length: 80 }, (_, i) => (i < beaten ? 'done' : i === beaten ? 'current' : 'ahead'))
  return tripOnMap(statuses, new Set(PANORAMA_LEGS.filter((l) => l.last <= beaten).map((l) => l.cefr)), false)
}
const SIZE = { width: 400, height: 700 }
const VIEWS = Object.keys(LANDMARKS) as LegView[]

describe('illustrated map data', () => {
  it('shows each of the 80 cities on exactly one map', () => {
    const all = VIEWS.flatMap(citiesOf).sort((a, b) => a - b)
    expect(all).toEqual(Array.from({ length: 80 }, (_, i) => i + 1))
  })

  it('keeps every position inside its picture and every override on a city of that map', () => {
    for (const v of VIEWS) {
      for (const table of [LANDMARKS, ROUTE, SIDE]) {
        for (const [n, [x, y]] of Object.entries(table[v] ?? {})) {
          expect(LANDMARKS[v][Number(n)], `${v} ${n}`).toBeDefined()
          expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThanOrEqual(100)
          expect(y).toBeGreaterThanOrEqual(0); expect(y).toBeLessThanOrEqual(100)
        }
      }
      for (const key of Object.keys(HAND_ROUTE[v] ?? {})) {
        const [from, to] = key.split('-')
        expect(LANDMARKS[v][Number(from)], `${v} ${key}`).toBeDefined()
        if (to !== 'end') expect(LANDMARKS[v][Number(to)], `${v} ${key}`).toBeDefined()
      }
    }
  })

  it('links every map to its neighbours, in travel order', () => {
    expect(neighbourMaps('a1')).toEqual({ prev: undefined, next: 'a2' })
    expect(neighbourMaps('ny')).toEqual({ prev: 'b2b', next: undefined })
    expect(neighbourMaps('panorama')).toEqual({})
  })

  it('keeps every city inside the part of the picture on screen, and fills a taller screen with more map', () => {
    for (const v of VIEWS) {
      const [from, to] = MAPS[v].shown ?? [0, 100]
      for (const [, y] of Object.values(LANDMARKS[v])) { expect(y, v).toBeGreaterThan(from); expect(y, v).toBeLessThan(to) }
    }
    const [from, to] = MAPS.a1.shown!
    expect(shownPart('a1', SIZE, 100)).toEqual({ top: from * 7, height: (to - from) * 7 })
    expect(shownPart('a1', SIZE, 690).height).toBe(690)
    expect(shownPart('a1', SIZE, 900)).toEqual({ top: 0, height: 700 })
  })

  it('lists pictures only for real cities', () => {
    for (const n of [...CITY_PICTURES, ...BOSS_PICTURES]) expect(n >= 1 && n <= 80).toBe(true)
  })

  it('opens each leg of the panorama on a map that shows its first city', () => {
    for (const leg of PANORAMA_LEGS) expect(mapOfCity(leg.first)).toBe(leg.map)
  })
})

describe('trip on the map', () => {
  it('finds the motorhome at the current city', () => {
    const trip = tripAfter(5)
    expect(trip.current).toBe(6)
    expect(trip.beaten.has(5)).toBe(true)
    expect(frontier(trip)).toBe(6)
  })

  it('puts the motorhome at the customs after the last city of a leg', () => {
    const statuses: CityStatus[] = Array.from({ length: 80 }, (_, i) => (i < 12 ? 'done' : 'ahead'))
    const trip = tripOnMap(statuses, new Set(), false)
    expect(trip.current).toBeNull()
    expect(trip.atCustoms).toBe('A1')
  })

  it('pulses only the leg where the motorhome is', () => {
    const trip = tripAfter(14)
    expect(PANORAMA_LEGS.map((l) => legOnMap(l, trip))).toEqual(['done', 'now', 'next', 'next'])
  })
})

describe('waiting at a customs', () => {
  // The last city of each leg beaten, its customs not yet.
  for (const [i, leg] of PANORAMA_LEGS.slice(0, 3).entries()) {
    const statuses: CityStatus[] = Array.from({ length: 80 }, (_, n) => (n < leg.last ? 'done' : 'ahead'))
    const trip = tripOnMap(statuses, new Set(PANORAMA_LEGS.slice(0, i).map((l) => l.cefr)), false)
    it(`keeps the leg after the ${leg.cefr} customs closed`, () => {
      const after = PANORAMA_LEGS[i + 1]
      expect(pictureLook(after.first, 'city', trip)).toBe('grey')
      expect(mapInColor(after.map, trip)).toBe(false)
      expect(legOnMap(leg, trip)).toBe('now')
      expect(legOnMap(after, trip)).toBe('next')
      expect(customsLook(leg.cefr, trip)).toBe('color')
      expect(customsLook(after.cefr, trip)).toBe('locked')
    })
  }
})

describe('reveal without spoilers', () => {
  it('shows reached cities in colour, the rest of the leg and 12 ahead in grey, then locks', () => {
    const trip = tripAfter(5) // motorhome at city 6
    expect(pictureLook(6, 'city', trip)).toBe('color')
    expect(pictureLook(7, 'city', trip)).toBe('grey')
    expect(pictureLook(17, 'city', trip)).toBe('grey')
    expect(pictureLook(18, 'city', trip)).toBe('locked')
  })

  it('keeps the whole current leg in grey even past the window', () => {
    const trip = tripAfter(25) // city 26, leg B1 ends at 50
    expect(pictureLook(50, 'city', trip)).toBe('grey')
    expect(pictureLook(51, 'city', trip)).toBe('locked')
  })

  it('shows a boss in colour only once beaten', () => {
    const trip = tripAfter(5)
    expect(pictureLook(5, 'boss', trip)).toBe('color')
    expect(pictureLook(6, 'boss', trip)).toBe('grey')
    expect(pictureLook(17, 'boss', trip)).toBe('locked')
  })
})

describe('customs, Tio Sam and the 📢 notice', () => {
  it('shows a customs officer in grey once the trip enters the leg', () => {
    expect(customsLook('A2', tripAfter(11))).toBe('locked')
    expect(customsLook('A2', tripAfter(12))).toBe('grey')
    expect(customsLook('A1', tripAfter(5))).toBe('grey')
  })

  it('shows Tio Sam in grey from the first city of B1', () => {
    expect(finalLook(tripAfter(23))).toBe('locked')
    expect(finalLook(tripAfter(24))).toBe('grey')
  })

  it('tells which pictures left the padlock with each boss', () => {
    expect(newlyRevealed(1)).toEqual({ cities: [], bosses: [] })
    expect(newlyRevealed(6)).toEqual({ cities: [17], bosses: [16] })
    // Entering B1 opens the whole leg in grey.
    expect(newlyRevealed(25).cities).toEqual(Array.from({ length: 15 }, (_, i) => 36 + i))
  })

  it('writes one notice with the names', () => {
    const notice = mapRevealNotice(6, (n) => `Cidade ${n}`)
    expect(notice?.id).toBe('map-reveal:6')
    expect(notice?.text).toContain('da cidade Cidade 17 e do chefão de Cidade 16')
    expect(mapRevealNotice(25, (n) => `C${n}`)?.text).toContain('das cidades C36 a C50')
    expect(mapRevealNotice(1, String)).toBeNull()
  })
})

describe('road', () => {
  it('goes through every city and ends at the customs or the next map', () => {
    for (const v of VIEWS) {
      const road = roadOf(v, SIZE)
      const cities = citiesOf(v).length
      const hasEnd = Boolean(MAPS[v].customs || MAPS[v].spot || MAPS[v].exit)
      expect(road.points.length, v).toBe(cities + (hasEnd ? 1 : 0))
      expect(road.stretches.length, v).toBe(road.points.length - 1)
      expect(roadPath(road, 0, road.stretches.length).startsWith('M'), v).toBe(true)
    }
  })

  it('draws the driven part up to the current city', () => {
    expect(drivenStretches('a1', tripAfter(0))).toBe(0)
    expect(drivenStretches('a1', tripAfter(5))).toBe(5)
    expect(drivenStretches('a1', tripAfter(12))).toBe(12) // up to the customs
    expect(drivenStretches('a2', tripAfter(5))).toBe(0)
  })

  it('puts the motorhome across the landmark from the city pin', () => {
    // b2b 73: the sketch puts the city pin right of the landmark, so the motorhome goes left.
    expect(sidePx('b2b', 73, SIZE)[0]).toBeLessThan(roadPx('b2b', 73, SIZE)[0])
    // Default: city pin left, motorhome right.
    expect(sidePx('b2a', 51, SIZE)[0]).toBeGreaterThan(roadPx('b2a', 51, SIZE)[0])
  })
})

describe('cities open for study ahead of the motorhome', () => {
  it('shows their curiosity, boss text and colour picture, like the roteiro', () => {
    const statuses: CityStatus[] = Array.from({ length: 80 }, (_, i) => (i < 5 ? 'done' : i === 5 ? 'current' : i === 6 ? 'early' : 'ahead'))
    const trip = tripOnMap(statuses, new Set(), false)
    expect(cityRevealed(7, trip)).toBe(true)
    expect(cityRevealed(8, trip)).toBe(false)
    expect(pictureLook(7, 'city', trip)).toBe('color')
    expect(pictureLook(7, 'boss', trip)).toBe('grey')
  })
})

describe('grey maps and where a map opens', () => {
  it('keeps a map grey until its first city is reached or open for study', () => {
    expect(mapInColor('a1', tripAfter(0))).toBe(true)
    expect(mapInColor('a2', tripAfter(5))).toBe(false)
    expect(mapInColor('a2', tripAfter(12))).toBe(true)
    const statuses: CityStatus[] = Array.from({ length: 80 }, (_, i) => (i < 11 ? 'done' : i === 11 ? 'current' : i === 12 ? 'early' : 'ahead'))
    expect(mapInColor('a2', tripOnMap(statuses, new Set(), false))).toBe(true)
  })
  it('opens on the motorhome, else on the first city going forward and the last going back', () => {
    const trip = tripAfter(5) // at city 6, map A1
    expect(openingSpot('a1', 'a2', trip)).toBe(6)
    expect(openingSpot('a2', 'a1', trip)).toBe(citiesOf('a2')[0])
    expect(openingSpot('a2', 'panorama', trip)).toBe(citiesOf('a2')[0])
    const later = tripAfter(30)
    expect(openingSpot('a2', 'b1a', later)).toBe(citiesOf('a2').at(-1))
  })
})

describe('shop pack pictures', () => {
  it('lists exactly the packs drawn in public/mapa/v2/pacotes, each with its mini-boss portrait', () => {
    const files = Object.keys(import.meta.glob('../../public/mapa/v2/pacotes/**/*.webp')).map((path) => path.split('/pacotes/')[1])
    const drawn = files.filter((f) => !f.endsWith('-chefao.webp')).map((f) => f.replace('.webp', '')).sort()
    const listed = PACK_PICTURES.flatMap((p) => (COURSE_PACKS.includes(p) ? ['en', 'uk', 'es', 'fr', 'it'].map((l) => `${l}/${p}`) : [p]))
    expect(listed.sort()).toEqual(drawn)
    for (const p of drawn) expect(files).toContain(`${p}-chefao.webp`)
    // Every listed picture belongs to a published pack.
    const slugs = packs.map((p) => p.id.replace(/^[a-z]+:pack:/, ''))
    for (const p of PACK_PICTURES) expect(slugs).toContain(p)
  })

  it('gives each course its own drawing in the packs with another subject', () => {
    expect(packPicture('es:pack:school-2')).toMatch(/v2\/pacotes\/es\/school-2\.webp$/)
    expect(packBossPicture('it:pack:politics-1')).toMatch(/v2\/pacotes\/it\/politics-1-chefao\.webp$/)
    expect(packPicture('es:pack:school-1')).toMatch(/v2\/pacotes\/school-1\.webp$/)
  })

  it('lists exactly the shop decks drawn in public/mapa/v2/baralhos', () => {
    const drawn = Object.keys(import.meta.glob('../../public/mapa/v2/baralhos/*.webp')).map((path) => path.split('/').pop()!.replace('.webp', '')).sort()
    expect([...DECK_PICTURES].sort()).toEqual(drawn)
    for (const d of DECK_PICTURES) expect([...DECKS, ...SHOP_DECKS].map((s) => s.id)).toContain(d)
  })
})
