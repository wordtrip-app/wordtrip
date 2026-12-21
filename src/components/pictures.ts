import { BOSS_PICTURES, CITY_PICTURES } from '../content/illustratedMap.ts'

// The pictures of the illustrated map (public/mapa/), used by the map and by the roteiro, the city
// and boss pages. They are cached on the phone the first time they show (docs/07).

export const MAP_PICTURES = `${import.meta.env.BASE_URL}mapa/`
const pad2 = (n: number) => String(n).padStart(2, '0')

/** The city's postcard (n = city number on the route, 1 … 80), or null while it isn't drawn. */
export const cityPicture = (n: number): string | null => (CITY_PICTURES.includes(n) ? `${MAP_PICTURES}cidades/${pad2(n)}.webp` : null)
/** The boss's portrait of city n, or null while it isn't drawn. */
export const bossPicture = (n: number): string | null => (BOSS_PICTURES.includes(n) ? `${MAP_PICTURES}chefoes/${pad2(n)}.webp` : null)
