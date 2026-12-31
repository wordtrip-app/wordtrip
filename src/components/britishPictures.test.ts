import { describe, expect, it, vi } from 'vitest'

// The pictures of the 🎡 British trip, with the trip switched before any module reads it.
vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.trip': 'uk' }
  vi.stubGlobal('localStorage', { getItem: (k: string) => saved[k] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { BOSS_PICTURES, CITY_PICTURES, COURSE_PACKS, CUSTOMS_PICTURES } from '../content/illustratedMap.ts'
import { cities } from '../content/index.ts'
import { ALBUM, FINAL_PHOTO } from '../game/album.ts'
import { albumPicture, bossPicture, cityPicture, customsPicture, deckPicture, finalBossPicture, packBossPicture, packPicture, scenePicture } from './pictures.ts'

const files = Object.keys(import.meta.glob('../../public/mapa/v2/**/*.webp')).map((path) => path.replace('../../public/mapa/v2/', ''))
const inApp = (url: string | null) => (url ?? 'none').replace(/^.*mapa\/v2\//, '')

describe('pictures of the British trip', () => {
  it('shows every city, boss, customs officer and album photo, and uses every file of uk/ once', () => {
    const shown = [...CITY_PICTURES.map(cityPicture), ...BOSS_PICTURES.map(bossPicture), ...CUSTOMS_PICTURES.map(customsPicture), finalBossPicture(), ...ALBUM.map((p) => albumPicture(p.id))]
    expect(CITY_PICTURES).toHaveLength(80)
    expect(shown.map(inApp).sort()).toEqual(files.filter((f) => f.startsWith('uk/')).sort())
  })

  it('has its own drawings of the three British packs, the deck of places and the scenes', () => {
    const own = [...COURSE_PACKS.flatMap((p) => [packPicture(`en:pack:${p}`), packBossPicture(`en:pack:${p}`)]), deckPicture('places'), scenePicture(12).src, scenePicture(22).src].map(inApp)
    for (const file of own) { expect(file).toContain('uk'); expect(files).toContain(file) }
  })

  it('takes the nine album photos at the cities they show, the last one after the Final Boss', () => {
    expect(ALBUM).toHaveLength(9)
    for (const p of ALBUM.filter((x) => x.city)) expect(p.place).toContain(cities[p.city! - 1].name)
    expect(FINAL_PHOTO.place).toBe(cities[79].name)
  })
})
