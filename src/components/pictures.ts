import type { Cefr } from '../content/types.ts'
import { isEnglish } from '../language.ts'
import { deckArtFile, type DeckFamily } from '../deck/deckArt.ts'
import { PET_BREEDS } from '../game/traveler.ts'
import { BOSS_PICTURES, CITY_PICTURES, CUSTOMS_PICTURES, DECK_PICTURES, FINAL_BOSS_PICTURE, MAP_FOLDER, PACK_PICTURES } from '../content/illustratedMap.ts'

// The pictures of the illustrated map (public/mapa/), used by the map and by the roteiro, the city
// and boss pages. They are cached on the phone the first time they show (docs/07).

export const MAP_PICTURES = `${import.meta.env.BASE_URL}mapa/`
/** The pictures of the trip being studied: its maps, cities and bosses. */
export const TRIP_PICTURES = `${MAP_PICTURES}${MAP_FOLDER}`
const pad2 = (n: number) => String(n).padStart(2, '0')

/** The city's postcard (n = city number on the route, 1 … 80), or null while it isn't drawn. */
export const cityPicture = (n: number): string | null => (CITY_PICTURES.includes(n) ? `${TRIP_PICTURES}cidades/${pad2(n)}.webp` : null)
/** The boss's portrait of city n, or null while it isn't drawn. */
export const bossPicture = (n: number): string | null => (BOSS_PICTURES.includes(n) ? `${TRIP_PICTURES}chefoes/${pad2(n)}.webp` : null)

/** The portrait of a leg's customs officer, or null while it isn't drawn. */
export const customsPicture = (cefr: Cefr): string | null => (CUSTOMS_PICTURES.includes(cefr) ? `${TRIP_PICTURES}chefoes/aduana-${cefr.toLowerCase()}.webp` : null)
/** The portrait of the Final Boss, or null while it isn't drawn. */
export const finalBossPicture = (): string | null => (FINAL_BOSS_PICTURE ? `${TRIP_PICTURES}chefoes/${FINAL_BOSS_PICTURE}` : null)

/** A re-cut cover gets a new name (-v2): the phone caches the pictures by name (docs/07). */
/** The cover picture of each Autoescola and Painel page (and of the two blocks), in public/mapa/capas/. */
const COVERS: Record<string, string> = {
  school: 'autoescola', panel: 'painel-do-motorhome',
  license: 'habilitacao', grammar: 'gramatica-v2', wildcards: 'coringas-v2', numbers: 'numeros', directions: 'direcoes',
  dictation: 'ditado-v2', ipa: 'ipa', whoami: 'who-am-i',
  reviews: 'revisoes-v2', workshop: 'oficina-v3', favorites: 'favoritos', bodyshop: 'funilaria', shop: 'lojinha',
  glovebox: 'porta-luvas', hotel: 'hotel-v2', caravan: 'caravana', radio: 'radio', roteiro: 'roteiro',
}
/** The wide cover (3:1) of a page or block, or null if it has none. */
export const coverPicture = (id: string): string | null => (COVERS[id] ? `${MAP_PICTURES}capas/${COVERS[id]}.webp` : null)
/** The round cut of the same cover, for its button (re-cut covers keep their first circle). */
export const coverCircle = (id: string): string | null => (COVERS[id] ? `${MAP_PICTURES}capas/${COVERS[id].replace(/-v\d+$/, '')}-c.webp` : null)

const packFile = (packId: string) => packId.replace(/^[a-z]+:pack:/, '')
/** Packs about another subject in Spanish: the drawing shows the US (flags, turkey), so they stay without one. */
const REDRAW_IN_SPANISH = ['es:pack:school-2', 'es:pack:holidays-2', 'es:pack:politics-1']
const hasPackPicture = (packId: string) => PACK_PICTURES.includes(packFile(packId)) && !REDRAW_IN_SPANISH.includes(packId)
/** The scene of a shop pack (square, shown round on the shelf), in public/mapa/pacotes/, or null while it isn't drawn. */
export const packPicture = (packId: string): string | null => (hasPackPicture(packId) ? `${MAP_PICTURES}pacotes/${packFile(packId)}.webp` : null)
/** The portrait of a shop pack's mini-boss, or null while it isn't drawn. */
export const packBossPicture = (packId: string): string | null => (hasPackPicture(packId) ? `${MAP_PICTURES}pacotes/${packFile(packId)}-chefao.webp` : null)

/** The picture of a 🕵️ deck (same circle as the packs), or null while it isn't drawn: the one of Lugares shows the USA. */
export const deckPicture = (deckId: string): string | null => (DECK_PICTURES.includes(deckId) && (isEnglish || deckId !== 'places') ? `${MAP_PICTURES}baralhos/${deckId}.webp` : null)

/** The cover of a deck of the learner's own (its sign is blank: the app writes the name), or its mini-boss. */
export const deckArtPicture = (family: DeckFamily, cards: number, boss = false): string => `${MAP_PICTURES}porta-luvas/${deckArtFile(family, cards, boss)}`

/** The illustrated traveler (TRAVELERS id), whole body with a see-through background, or its round face. */
export const travelerPicture = (id: number, round = false): string => `${MAP_PICTURES}personagens/viajante-${id}${round ? '-c' : ''}.webp`
/** A pet's picture by its file (PET_BREEDS in game/traveler.ts): whole body, or the round face. */
export const petPicture = (file: string, round = false): string => `${MAP_PICTURES}personagens/${file}${round ? '-c' : ''}.webp`
/** The family photo of every traveler and pet around the motorhome: whole (16:9) or the page's 3:1 cover. */
export const familyPhoto = (cover = false): string => (cover ? `${MAP_PICTURES}capas/personagens-v2.webp` : `${MAP_PICTURES}personagens/familia-v2.webp`)
/** The scene where the traveler stands by the motorhome: sunset by day, moonlight from 18h to 6h. */
export function scenePicture(hour: number): { src: string; night: boolean } {
  const night = hour >= 18 || hour < 6
  return { src: `${MAP_PICTURES}personagens/cenario${night ? '-noite' : ''}-v3.webp`, night }
}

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
