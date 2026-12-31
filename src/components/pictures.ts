import type { Cefr } from '../content/types.ts'
import { byLanguage, byTrip, isBritish, isEnglish, LANGUAGE } from '../language.ts'
import { deckArtFile, type DeckFamily } from '../deck/deckArt.ts'
import { PET_BREEDS } from '../game/traveler.ts'
import type { BossTheme } from '../school/bossCast.ts'
import type { AchievementId } from '../game/achievements.ts'
import { ACHIEVEMENT_PICTURES, BOSS_PICTURES, CITY_PICTURES, COURSE_PACKS, CUSTOMS_PICTURES, DECK_PICTURES, DICTATION_PICTURES, FINAL_BOSS_PICTURE, MAP_FOLDER, PACK_PICTURES } from '../content/illustratedMap.ts'

// The pictures of the illustrated map (public/mapa/), used by the map and by the roteiro, the city
// and boss pages. They are cached on the phone the first time they show (docs/07).

export const MAP_PICTURES = `${import.meta.env.BASE_URL}mapa/`
/** The pictures of the trip being studied: its maps, cities and bosses. */
export const TRIP_PICTURES = `${MAP_PICTURES}${MAP_FOLDER}`
/** The pictures in the new drawing style (docs/14), shared by the courses. */
const NEW_PICTURES = `${MAP_PICTURES}v2/`
/** The new pictures that show the course's own vehicle: Home cover, map banner, round map pin, scenes. */
const OWN_PICTURES = `${NEW_PICTURES}${LANGUAGE}/`
/** The cities and bosses of the route: the US one lives among the new drawings, the British one in uk/, the others in their trip's folder. */
const STOP_PICTURES = isEnglish ? byTrip(NEW_PICTURES, `${NEW_PICTURES}uk/`) : TRIP_PICTURES
const pad2 = (n: number) => String(n).padStart(2, '0')

/**
 * London stops of the 🎡 British trip that changed places after their pictures were on the phones: the file has a name of
 * its own, because the old one may be cached with another city.
 */
const MOVED: Record<'cidades' | 'chefoes', Record<number, string>> = isBritish
  ? {
      cidades: { 75: '75-buckingham', 76: '76-piccadilly', 77: '77-london-eye', 78: '78-st-paul', 79: '79-city' },
      chefoes: { 75: '75-reginald', 76: '76-monty', 77: '77-zed', 78: '78-valentina', 79: '79-alistair' },
    }
  : { cidades: {}, chefoes: {} }

const stopPicture = (folder: keyof typeof MOVED, n: number, drawn: readonly number[]): string | null =>
  drawn.includes(n) ? `${STOP_PICTURES}${folder}/${MOVED[folder][n] ?? pad2(n)}.webp` : null

/** The city's postcard (n = city number on the route, 1 … 80), or null while it isn't drawn. */
export const cityPicture = (n: number): string | null => stopPicture('cidades', n, CITY_PICTURES)
/** The boss's portrait of city n, or null while it isn't drawn. */
export const bossPicture = (n: number): string | null => stopPicture('chefoes', n, BOSS_PICTURES)

/** The portrait of a leg's customs officer, or null while it isn't drawn. */
export const customsPicture = (cefr: Cefr): string | null => (CUSTOMS_PICTURES.includes(cefr) ? `${STOP_PICTURES}chefoes/aduana-${cefr.toLowerCase()}.webp` : null)
/** The portrait of the Final Boss, or null while it isn't drawn. */
export const finalBossPicture = (): string | null => (FINAL_BOSS_PICTURE ? `${STOP_PICTURES}chefoes/${FINAL_BOSS_PICTURE}` : null)

/** The cover picture of each Autoescola and Painel page (and of the two blocks) and of four pages of the tab bar, in public/mapa/v2/capas/: the same in every course, with no vehicle. */
const COVERS: Record<string, string> = {
  school: 'autoescola', panel: 'painel-do-motorhome',
  license: 'habilitacao', grammar: 'gramatica', wildcards: 'coringas', numbers: 'numeros', directions: 'direcoes',
  dictation: 'ditado', ipa: 'ipa', whoami: 'who-am-i',
  reviews: 'revisoes', workshop: 'oficina', favorites: 'favoritos', bodyshop: 'funilaria', shop: 'lojinha',
  glovebox: 'porta-luvas', hotel: 'hotel', caravan: 'caravana', radio: 'radio', roteiro: 'roteiro',
  journal: 'diario', dictionary: 'dicionario', dashboard: 'dashboard', settings: 'ajustes',
}
export const COVER_IDS = Object.keys(COVERS)
const coverFile = (id: string) => `${NEW_PICTURES}capas/${COVERS[id]}`
/** The wide cover (3:1) of a page or block, or null if it has none. */
export const coverPicture = (id: string): string | null => (COVERS[id] ? `${coverFile(id)}.webp` : null)
/** The round cut of the same cover, for its button. */
export const coverCircle = (id: string): string | null => (COVERS[id] ? `${coverFile(id)}-c.webp` : null)

/** The cover of the Home and of ℹ️ Sobre: from Brazil to the course's last city, with its vehicle. The 🎡 British trip has its own, up to London. */
export const homeCover = `${OWN_PICTURES}${isBritish ? 'capa-londres' : 'capa'}.webp`
/** The WordTrip banner on top of the whole map, with the vehicle of the course or of the 🎡 British trip. */
export const mapBanner = `${OWN_PICTURES}${isBritish ? 'faixa-londres' : 'faixa'}.webp`
/** The vehicle in a round picture, for its pin on the map (only the courses with a map have it). */
export const vehiclePin = `${OWN_PICTURES}${isBritish ? 'van-londres' : 'van'}.webp`

/** The bosses of the Autoescola already drawn (file in public/mapa/v2/autoescola/), the same in every course. */
const TRAIL_BOSS_PICTURES: Partial<Record<BossTheme, string>> = {
  grammar: 'dona-virgula', numbers: 'professor-tabuada', wildcards: 'joca-coringa', dictation: 'madame-gramofone',
  ipa: 'guarda-orelhao', license: 'seu-freitas', workshop: 'ze-ferrugem', directions: 'norberto-sem-norte',
}
/** The portrait of a theme's boss, or null while it isn't drawn. */
export const trailBossPicture = (theme: BossTheme): string | null => (TRAIL_BOSS_PICTURES[theme] ? `${NEW_PICTURES}autoescola/${TRAIL_BOSS_PICTURES[theme]}.webp` : null)

/** The key of the Chefão Final: one per trip. Every other conquest has the same picture in all courses. */
const FINAL_KEY = byLanguage({ en: byTrip('chave-us', 'chave-uk'), es: 'chave-es', fr: 'chave-fr', it: 'chave-it' })
/** The file of each conquest's drawing, in public/mapa/v2/conquistas/. */
const ACHIEVEMENT_FILES: Record<Exclude<AchievementId, 'rival'>, string> = {
  license: 'cnh', grammar: 'gramatica', wildcards: 'coringas', numbers: 'selo-dos-numeros', directions: 'direcoes', dictation: 'ditado',
  ipa: 'ouvido-afiado', whoami: 'baralhos', reward: 'recompensa', final: FINAL_KEY, platinum: 'platina', legend: 'lenda-da-estrada',
}
/** The drawing of a conquest, or null while it isn't drawn. The rival's is his own portrait. */
export function achievementPicture(id: AchievementId): string | null {
  if (id === 'rival') return trailBossPicture('workshop')
  const file = ACHIEVEMENT_FILES[id]
  return ACHIEVEMENT_PICTURES.includes(file) ? `${NEW_PICTURES}conquistas/${file}.webp` : null
}
/** Where the present's blank sign is, as shares of the picture (docs/14): the app writes the reward there. */
export const SIGN = { left: 0.1, right: 0.9, top: 0.777, bottom: 0.954 }

/** The picture of a themed dictation of the shop, or null while it isn't drawn. */
export const dictationPicture = (slug: string): string | null => (DICTATION_PICTURES.includes(slug) ? `${NEW_PICTURES}ditados/${slug}.webp` : null)

const packFile = (packId: string) => packId.replace(/^[a-z]+:pack:/, '')
/** Packs about another subject in each course (its own schools, holidays and politics): one drawing per course (pacotes/en/…), and another for the 🎡 British trip (pacotes/uk/). */
const packPath = (packId: string) => `${NEW_PICTURES}pacotes/${COURSE_PACKS.includes(packFile(packId)) ? `${isBritish ? 'uk' : packId.split(':')[0]}/` : ''}${packFile(packId)}`
const hasPackPicture = (packId: string) => PACK_PICTURES.includes(packFile(packId))
/** The scene of a shop pack (square, shown round on the shelf), in public/mapa/v2/pacotes/, or null while it isn't drawn. */
export const packPicture = (packId: string): string | null => (hasPackPicture(packId) ? `${packPath(packId)}.webp` : null)
/** The portrait of a shop pack's mini-boss, or null while it isn't drawn. */
export const packBossPicture = (packId: string): string | null => (hasPackPicture(packId) ? `${packPath(packId)}-chefao.webp` : null)

const PLACES_FOLDER = isEnglish ? byTrip('', 'uk/') : `${LANGUAGE}/`
/** The picture of a 🕵️ deck (same circle as the packs), or null while it isn't drawn: the one of Lugares has a drawing per course, and another for the British trip. */
export const deckPicture = (deckId: string): string | null => (DECK_PICTURES.includes(deckId) ? `${NEW_PICTURES}baralhos/${deckId === 'places' ? PLACES_FOLDER : ''}${deckId}.webp` : null)

/** The cover of a deck of the learner's own (its sign is blank: the app writes the name), or its mini-boss. */
export const deckArtPicture = (family: DeckFamily, cards: number, boss = false): string => `${NEW_PICTURES}porta-luvas/${deckArtFile(family, cards, boss)}`

/** The illustrated traveler (TRAVELERS id), whole body with a see-through background, or its round face. */
export const travelerPicture = (id: number, round = false): string => `${NEW_PICTURES}personagens/viajante-${id}${round ? '-c' : ''}.webp`
/** A pet's picture by its file (PET_BREEDS in game/traveler.ts): whole body, or the round face. */
export const petPicture = (file: string, round = false): string => `${NEW_PICTURES}personagens/${file}${round ? '-c' : ''}.webp`
/** The family photo of every traveler and pet around the course's vehicle: whole (16:9) or the page's 3:1 cover. */
export const familyPhoto = (cover = false): string => `${OWN_PICTURES}familia${cover ? '-capa' : ''}.webp`
/** The scene where the traveler stands by the course's vehicle: sunset by day, moonlight from 18h to 6h. */
export function scenePicture(hour: number): { src: string; night: boolean } {
  const night = hour >= 18 || hour < 6
  return { src: `${NEW_PICTURES}cenarios/${isBritish ? 'uk' : LANGUAGE}-${night ? 'noite' : 'dia'}.webp`, night }
}

/** The scene of a photo of 📸 Álbum da viagem (ALBUM id). */
export const albumPicture = (id: string): string => `${NEW_PICTURES}${byTrip('', 'uk/')}album/${id}.webp`

/** Light tones behind the round faces of the characters: each traveler and pet keeps its own. */
const FACE_TINTS = ['#ffe3c2', '#d5f2e3', '#d6ebfa', '#e8ddf7', '#fbf0c0', '#fbdde4', '#cdeff0', '#efe3d0']

/** The tone behind a character's round face, from its picture's address (peach for any other picture). */
export function faceTint(src: string): string {
  const file = src.split('/').pop()?.replace(/(-c)?\.webp$/, '') ?? ''
  const traveler = /^viajante-(\d+)$/.exec(file)
  if (traveler) return FACE_TINTS[(Number(traveler[1]) - 1) % FACE_TINTS.length]
  const pet = PET_BREEDS.findIndex((p) => p.file === file)
  return pet >= 0 ? FACE_TINTS[(pet + 3) % FACE_TINTS.length] : FACE_TINTS[0]
}
