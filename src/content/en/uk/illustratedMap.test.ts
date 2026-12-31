import { describe, expect, it, vi } from 'vitest'

// The map of the 🎡 British trip, with the trip switched before any module reads it.
vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.trip': 'uk' }
  vi.stubGlobal('localStorage', { getItem: (k: string) => saved[k] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { mapBanner, TRIP_PICTURES, vehiclePin } from '../../../components/pictures.ts'
import { MAP_ORDER, citiesOf, mapOfCity, roadOf } from '../../../game/illustratedMap.ts'
import { HAND_ROUTE, HAS_MAP, LANDMARKS, MAPS, PANORAMA_LEGS, REGION_PATHS, ROUTE, SHARE_MAPS, SIDE } from '../../illustratedMap.ts'

const files = Object.keys(import.meta.glob('../../../../public/mapa/**/*.webp')).map((path) => path.replace(/^.*public\//, ''))

describe('illustrated map of the British trip', () => {
  it('has eleven maps, in travel order, with each city on exactly one', () => {
    expect(HAS_MAP).toBe(true)
    expect(MAP_ORDER).toEqual(['a1a', 'a1b', 'a2a', 'a2b', 'b1a', 'b1b', 'b1c', 'b1d', 'b2a', 'b2b', 'b2c'])
    expect(MAP_ORDER.flatMap(citiesOf)).toEqual(Array.from({ length: 80 }, (_, i) => i + 1))
  })

  it('has the file of every map, and its own banner and round motorhome', () => {
    for (const url of [...Object.values(MAPS).map((m) => TRIP_PICTURES + m.file), mapBanner, vehiclePin]) expect(files).toContain(url.replace(/^.*?mapa\//, 'mapa/'))
    expect(mapBanner).toContain('londres')
  })

  it('has every position inside its picture, for every city', () => {
    for (const v of MAP_ORDER) for (const table of [LANDMARKS, ROUTE, SIDE]) {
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
      // Between continents the road stops at the last city and a button goes on.
      const goesOn = MAPS[v].customs || MAPS[v].next?.spot
      expect(roadOf(v, { width: 400, height: 711 }).stretches.length, v).toBe(citiesOf(v).length - (goesOn ? 0 : 1))
    })
    for (const leg of PANORAMA_LEGS) {
      expect(mapOfCity(leg.first)).toBe(leg.map)
      expect(MAPS[mapOfCity(leg.last)].customs, leg.cefr).toBeDefined()
      expect(SHARE_MAPS[leg.cefr]).toBe(mapOfCity(leg.last))
      expect(REGION_PATHS[leg.cefr]).toMatch(/^M/)
    }
  })
})
