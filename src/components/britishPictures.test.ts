import { describe, expect, it, vi } from 'vitest'

// The pictures of the 🎡 British trip, with the trip switched before any module reads it.
vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.trip': 'uk' }
  vi.stubGlobal('localStorage', { getItem: (k: string) => saved[k] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { BOSS_PICTURES, CITY_PICTURES, CUSTOMS_PICTURES } from '../content/illustratedMap.ts'
import { bossPicture, cityPicture, customsPicture, finalBossPicture } from './pictures.ts'

const FOLDER = 'mapa/v2/uk/'
const files = Object.keys(import.meta.glob('../../public/mapa/v2/uk/**/*.webp')).map((path) => path.replace('../../public/', ''))

describe('pictures of the British trip', () => {
  it('uses every file, once, and has the file of every picture it shows', () => {
    const shown = [...CITY_PICTURES.map(cityPicture), ...BOSS_PICTURES.map(bossPicture), ...CUSTOMS_PICTURES.map(customsPicture), finalBossPicture()]
      .filter((url) => url !== null).map((url) => url.slice(url.indexOf(FOLDER)))
    expect([...shown].sort()).toEqual([...files].sort())
  })

  it('shows no picture for the new London stops that are not drawn yet', () => {
    expect(CITY_PICTURES.filter((n) => !cityPicture(n))).toEqual([75, 76, 77, 78])
    expect(BOSS_PICTURES.filter((n) => !bossPicture(n))).toEqual([75, 76])
  })
})
