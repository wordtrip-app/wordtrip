import { describe, expect, it, vi } from 'vitest'

// The Spanish map, with the language switched before any module reads it.
vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'es' }
  vi.stubGlobal('localStorage', { getItem: (k: string) => saved[k] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { cityPicture, customsPicture, finalBossPicture } from '../../components/pictures.ts'
import { MAP_ORDER, citiesOf, customsVanPx, drivenStretches, mapOfCity, openingSpot, roadOf, tripOnMap } from '../../game/illustratedMap.ts'
import type { CityStatus } from '../../game/progress.ts'
import { BOSS_PICTURES, CITY_PICTURES, HAND_ROUTE, HAS_MAP, LANDMARKS, MAPS, PANORAMA_LEGS, ROUTE, SHARE_MAPS, SIDE, STAND } from '../illustratedMap.ts'

const SIZE = { width: 400, height: 600 }
const waitingAt = (last: number) => tripOnMap(Array.from({ length: 80 }, (_, i): CityStatus => (i < last ? 'done' : 'ahead')), new Set(), false)

describe('illustrated map of the Spanish trip', () => {
  it('has eight maps, in travel order, with each city on exactly one', () => {
    expect(HAS_MAP).toBe(true)
    expect(MAP_ORDER).toEqual(['a1a', 'a1b', 'a2', 'b1a', 'b1b', 'b2a', 'b2b', 'b2c'])
    expect(MAP_ORDER.flatMap(citiesOf)).toEqual(Array.from({ length: 80 }, (_, i) => i + 1))
  })

  it('has every position inside its picture, for every city', () => {
    for (const v of MAP_ORDER) for (const table of [LANDMARKS, ROUTE, SIDE, STAND!]) {
      expect(Object.keys(table[v]!).map(Number)).toEqual(citiesOf(v))
      for (const p of Object.values(table[v]!)) for (const k of p) { expect(k, v).toBeGreaterThanOrEqual(0); expect(k, v).toBeLessThanOrEqual(100) }
    }
  })

  it('draws by hand only stretches between neighbouring cities, with whole curves', () => {
    for (const v of MAP_ORDER) for (const [key, points] of Object.entries(HAND_ROUTE[v] ?? {})) {
      const nums = citiesOf(v)
      const [from, to] = key.split('-')
      expect(to, key).toBe(String(nums[nums.indexOf(Number(from)) + 1] ?? 'end'))
      expect(points.length % 3, key).toBe(2)
    }
  })

  it('goes from map to map and back, and ends each leg at its customs', () => {
    MAP_ORDER.forEach((v, i) => {
      expect(MAPS[v].prev?.to, v).toBe(MAP_ORDER[i - 1])
      expect(MAPS[v].next?.to, v).toBe(MAP_ORDER[i + 1])
      expect(roadOf(v, SIZE).points.length, v).toBe(citiesOf(v).length + 1)
    })
    for (const leg of PANORAMA_LEGS) {
      expect(mapOfCity(leg.first)).toBe(leg.map)
      expect(MAPS[mapOfCity(leg.last)].customs, leg.cefr).toBeDefined()
      expect(SHARE_MAPS[leg.cefr]).toBe(mapOfCity(leg.last))
    }
  })

  it('opens on the customs where the motorhome waits', () => {
    const trip = waitingAt(12)
    expect(openingSpot('a1b', 'panorama', trip)).toBe('customs')
    expect(openingSpot('a1a', 'panorama', trip)).toBe(1)
    expect(drivenStretches('a1b', trip)).toBe(citiesOf('a1b').length)
    // Colonia's customs: the owner's sketch puts the jeep left of the pin.
    expect(customsVanPx('a1b', SIZE)[0]).toBeLessThan(MAPS.a1b.customs![0] * SIZE.width / 100)
  })

  it('lists exactly the pictures in its own folder, never the English ones', () => {
    const numbers = (files: Record<string, unknown>) => Object.keys(files).map((f) => Number(f.split('/').pop()!.replace('.webp', ''))).sort((a, b) => a - b)
    expect([...CITY_PICTURES]).toEqual(numbers(import.meta.glob('../../../public/mapa/es/cidades/*.webp')))
    expect([...BOSS_PICTURES]).toEqual(numbers(import.meta.glob('../../../public/mapa/es/chefoes/*.webp')))
    expect(cityPicture(5)).toContain('mapa/es/cidades/05.webp')
    expect([cityPicture(6), customsPicture('A1'), finalBossPicture()]).toEqual([null, null, null])
  })
})
