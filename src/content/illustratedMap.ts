import { byLanguage, byTrip } from '../language.ts'
import * as en from './en/illustratedMap.ts'
import * as uk from './en/uk/illustratedMap.ts'
import * as es from './es/illustratedMap.ts'
import type { Cefr } from './types.ts'

// The illustrated map (🗺️ in developer mode while it is being built) of the language being studied:
// each course, and each trip of the English one, has its own pictures and positions, in the same shape. French and Italian have no map yet.

export type Point = [number, number]
/** A map of a leg, or of a part of it ('a1', 'b1a'…): each course has its own. */
export type LegView = string
export type MapView = 'panorama' | LegView

/** A dashed circle on the map, over the area that the next map shows up close. */
export interface MapSpot { at: Point; label: string }

export interface MapPicture {
  title: string
  /** File in the course's folder of public/mapa/. */
  file: string
  /** Height divided by width. */
  ratio: number
  /** The customs pin (🛂) at the border where the map's leg ends. */
  customs?: Point
  /** Where the motorhome waits for the customs (right beside the pin when missing). */
  customsVan?: Point
  /** The way into the next map drawn on this one (‹ anterior and próximo › are on every map). */
  spot?: MapSpot
  /** Where the road leaves the picture on its way to the leg's next part. */
  exit?: Point
  /** The part of the picture worth showing, in % from the top: the rest only appears on taller screens. */
  shown?: [number, number]
  /** The city pins stand on the landmarks themselves, not on the road beside them. */
  pinsOnLandmarks?: boolean
}

/** Each leg on the panorama: its outline, its label chip and the map a tap opens. */
export interface PanoramaLeg { cefr: Cefr; label: string; map: LegView; first: number; last: number; chip: Point }
/** Positions by city number. */
export type Positions = Record<number, Point>
/** Bezier control points by stretch ("12-13", "80-end"). */
export type HandRoutes = Record<string, Point[]>

interface CourseMap {
  MAP_FOLDER: string
  MAPS: Record<MapView, MapPicture>
  PANORAMA_LEGS: PanoramaLeg[]
  PANORAMA_PAD: number
  FINAL_BOSS_PIN: { at: Point; small?: boolean }
  CITY_PICTURES: readonly number[]
  BOSS_PICTURES: readonly number[]
  CUSTOMS_PICTURES: readonly Cefr[]
  FINAL_BOSS_PICTURE: string | null
  SHARE_MAPS: Record<Cefr, LegView>
  LANDMARKS: Record<LegView, Positions>
  ROUTE: { [view: LegView]: Positions | undefined }
  SIDE: { [view: LegView]: Positions | undefined }
  HAND_ROUTE: { [view: LegView]: HandRoutes | undefined }
  REGION_PATHS: Record<Cefr, string>
}

// French and Italian: nothing is drawn yet. The rules of the roteiro still need the legs, which are the same size.
const noPictures: CourseMap = { ...en, CITY_PICTURES: [], BOSS_PICTURES: [], CUSTOMS_PICTURES: [], FINAL_BOSS_PICTURE: null }
/** Whether the trip being studied has its illustrated map. */
export const HAS_MAP = byLanguage({ en: true, es: true, fr: false, it: false })
export const {
  MAP_FOLDER, MAPS, PANORAMA_LEGS, PANORAMA_PAD, FINAL_BOSS_PIN, CITY_PICTURES, BOSS_PICTURES, CUSTOMS_PICTURES, FINAL_BOSS_PICTURE,
  SHARE_MAPS, LANDMARKS, ROUTE, SIDE, HAND_ROUTE, REGION_PATHS,
} = byLanguage<CourseMap>({ en: byTrip<CourseMap>(en, uk), es, fr: noPictures, it: noPictures })

/** Shop packs that already have a scene and a mini-boss portrait (public/mapa/v2/pacotes/<pack>.webp, <pack>-chefao.webp). */
export const PACK_PICTURES: readonly string[] = [
  'airport-1', 'airport-2', 'bible-1', 'bible-2', 'bible-3', 'bible-4', 'bible-5', 'business-1', 'business-2', 'chat-1', 'cinema-1', 'clothes',
  'dating', 'dating-2', 'environment-1', 'family', 'family-2', 'food-weather-1', 'grocery-1', 'grocery-2', 'grocery-3', 'grocery-4', 'health-1',
  'health-2', 'health-3', 'health-4', 'history-1', 'history-2', 'hobbies', 'holidays-1', 'holidays-2', 'home-1', 'home-2', 'kitchen-1', 'life-1',
  'literature-1', 'mall-1', 'mall-2', 'mind-1', 'mind-2', 'music', 'music-2', 'music-3', 'nightlife-1', 'nightlife-2', 'pets', 'police-1',
  'police-2', 'politics-1', 'religion-1', 'religion-2', 'religion-3', 'religion-4', 'salon-1', 'salon-2', 'school-1', 'school-2', 'science-1',
  'sports', 'sports-2', 'sports-3', 'sports-4', 'street-1', 'street-2', 'tech-1', 'tech-2', 'travel-1', 'travel-2', 'travel-3', 'wild-animals',
  'work-1', 'work-2', 'work-3',
]
/** The packs whose subject changes with the course: their pictures are in public/mapa/v2/pacotes/<language>/. */
export const COURSE_PACKS: readonly string[] = ['school-2', 'holidays-2', 'politics-1']
/** Who am I? decks (the game's own and the shop's) that already have a picture (public/mapa/v2/baralhos/<deck>.webp). */
export const DECK_PICTURES: readonly string[] = ['places', 'jobs', 'food', 'home', 'screen', 'business', 'countries-1', 'countries-2', 'countries-3', 'countries-4', 'capitals-1', 'capitals-2', 'literature-2']
/** Conquests of the Mural that already have a picture (public/mapa/v2/conquistas/<name>.webp; the names are in components/pictures.ts). */
export const ACHIEVEMENT_PICTURES: readonly string[] = ['cnh', 'gramatica', 'coringas', 'selo-dos-numeros', 'direcoes', 'ditado', 'ouvido-afiado', 'baralhos', 'recompensa', 'platina', 'lenda-da-estrada', 'chave-us', 'chave-uk', 'chave-es', 'chave-fr', 'chave-it']
/** Themed dictations of the shop that already have a picture (public/mapa/v2/ditados/<name>.webp): airport, restaurant and hotel. */
export const DICTATION_PICTURES: readonly string[] = ['airport', 'restaurant', 'hotel']
