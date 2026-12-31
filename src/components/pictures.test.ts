import { describe, expect, it } from 'vitest'
import { BOSS_PICTURES, CITY_PICTURES, CUSTOMS_PICTURES, DICTATION_PICTURES } from '../content/illustratedMap.ts'
import { BOSS_CAST, type BossTheme } from '../school/bossCast.ts'
import { ALBUM } from '../game/album.ts'
import { ACHIEVEMENTS, type AchievementId } from '../game/achievements.ts'
import { achievementPicture, albumPicture, bossPicture, cityPicture, COVER_IDS, coverCircle, coverPicture, customsPicture, deckPicture, dictationPicture, familyPhoto, finalBossPicture, homeCover, mapBanner, scenePicture, trailBossPicture, vehiclePin } from './pictures.ts'

const files = new Set(Object.keys(import.meta.glob('../../public/mapa/**/*.webp')).map((path) => path.replace('../../public/', '')))
const missing = (urls: (string | null)[]) => urls.map((url) => (url ?? 'none').replace(/^.*?mapa\//, 'mapa/')).filter((file) => !files.has(file))

describe('pictures of the app', () => {
  it('has the file of every picture the US route shows', () => {
    expect(missing([...CITY_PICTURES.map(cityPicture), ...BOSS_PICTURES.map(bossPicture), ...CUSTOMS_PICTURES.map(customsPicture), finalBossPicture()])).toEqual([])
    expect(missing(ALBUM.map((photo) => albumPicture(photo.id)))).toEqual([])
    expect(missing([vehiclePin, ...['', 'es/', 'fr/', 'it/'].map((l) => deckPicture('places')!.replace('places', `${l}places`))])).toEqual([])
  })

  it('has the file of every city and boss of the British trip', () => {
    const us = [...CITY_PICTURES.map(cityPicture), ...BOSS_PICTURES.map(bossPicture), ...CUSTOMS_PICTURES.map(customsPicture)]
    expect(missing([...us.map((url) => url!.replace('/v2/', '/v2/uk/')), 'mapa/v2/uk/chefoes/sherlock-e-watson.webp'])).toEqual([])
  })

  it('has the portrait of every Autoescola boss already drawn', () => {
    expect(missing((Object.keys(BOSS_CAST) as BossTheme[]).map(trailBossPicture).filter((url) => url !== null))).toEqual([])
  })

  it('has the file of every conquest and themed dictation already drawn', () => {
    const conquests = (Object.keys(ACHIEVEMENTS) as AchievementId[]).map(achievementPicture)
    expect(missing([...conquests, ...DICTATION_PICTURES.map(dictationPicture)].filter((url) => url !== null))).toEqual([])
  })

  it('has the covers and scenes of every course, each with its own vehicle', () => {
    const own = [homeCover, mapBanner, familyPhoto(), familyPhoto(true), scenePicture(12).src, scenePicture(22).src, ...COVER_IDS.flatMap((id) => [coverPicture(id), coverCircle(id)])]
    for (const language of ['en', 'es', 'fr', 'it']) {
      expect(missing(own.map((url) => url!.replace('/en/', `/${language}/`).replace('/en-', `/${language}-`)))).toEqual([])
    }
  })
})
