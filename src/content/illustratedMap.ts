// The illustrated map (🗺️ in developer mode while it is being built): where every piece sits on the
// pictures in public/mapa/. Positions are in % of each picture (x from the left, y from the top).
// They come from the owner's sketches over the pictures; change them here, the screen only draws.

import type { Cefr } from './types.ts'

export type Point = [number, number]
export type LegView = 'a1' | 'a2' | 'b1a' | 'b1b' | 'b2a' | 'b2b' | 'ny'
export type MapView = 'panorama' | LegView

/** A discreet button (or, with `spot`, a dashed circle) that moves to a neighbouring map. */
export interface MapLink { to: MapView; at: Point; label: string; spot?: boolean }

export interface MapPicture {
  title: string
  /** File in public/mapa/. */
  file: string
  /** Height divided by width. */
  ratio: number
  /** The customs pin (🛂) at the border where the map's leg ends. */
  customs?: Point
  prev?: MapLink
  next?: MapLink
  /** The map the header's back button returns to (the panorama when missing). */
  parent?: MapView
}

export const MAPS: Record<MapView, MapPicture> = {
  panorama: { title: '🗺️ Mapa ilustrado', file: 'panorama.webp', ratio: 1.8861 },
  a1: { title: '🇧🇷 A1 · Brasil', file: 'a1.webp', ratio: 16 / 9, customs: [21.4, 78.3], next: { to: 'a2', at: [15, 88], label: '⬅ A2' } },
  a2: { title: '🏔️ A2 · Dos Andes ao Panamá', file: 'a2.webp', ratio: 16 / 9, customs: [12.1, 9], prev: { to: 'a1', at: [86, 85], label: 'A1 ➡' }, next: { to: 'b1a', at: [12, 14], label: '⬆ B1' } },
  b1a: { title: '🌵 B1 · parte 1 · México e sul dos EUA', file: 'b1a.webp', ratio: 1.5564, prev: { to: 'a2', at: [53.8, 94.9], label: 'A2 ⬇' }, next: { to: 'b1b', at: [12, 9], label: 'B1 · parte 2', spot: true } },
  b1b: { title: '🌵 B1 · parte 2 · Oeste dos EUA', file: 'b1b-v2.webp', ratio: 1.707, customs: [70, 13], prev: { to: 'b1a', at: [86, 95], label: 'B1 · parte 1 ⬇' }, next: { to: 'b2a', at: [12, 5], label: '⬆ B2' } },
  b2a: { title: '🍁 B2 · parte 1 · Alasca e Rochosas', file: 'b2a.webp', ratio: 0.9591, prev: { to: 'b1b', at: [17.8, 89.8], label: 'B1 · parte 2 ⬇' }, next: { to: 'b2b', at: [92, 62], label: 'B2 · parte 2', spot: true } },
  b2b: { title: '🍁 B2 · parte 2 · Grandes Lagos e costa leste', file: 'b2b.webp', ratio: 0.7805, prev: { to: 'b2a', at: [13.4, 13.7], label: '⬅ B2 · parte 1' }, next: { to: 'ny', at: [60, 67], label: '🗽 NY', spot: true } },
  ny: { title: '🗽 Nova York', file: 'ny.webp', ratio: 16 / 9, customs: [87.1, 23.2], parent: 'b2b' },
}

/** Each leg on the panorama: its outline, its label chip and the map a tap opens. */
export interface PanoramaLeg { cefr: Cefr; label: string; map: LegView; first: number; last: number; chip: Point }
export const PANORAMA_LEGS: PanoramaLeg[] = [
  { cefr: 'A1', label: 'A1 · Brasil', map: 'a1', first: 1, last: 12, chip: [76, 72] },
  { cefr: 'A2', label: 'A2 · Andes ao Panamá', map: 'a2', first: 13, last: 24, chip: [44, 86] },
  { cefr: 'B1', label: 'B1 · México aos EUA', map: 'b1a', first: 25, last: 50, chip: [21, 47] },
  { cefr: 'B2', label: 'B2 · Alasca a Nova York', map: 'b2a', first: 51, last: 80, chip: [52, 26] },
]
/** Sea added on top of the panorama for the title ribbon; panorama positions are measured below it. */
export const PANORAMA_PAD = 0.0577
/** 🏆 The Final Boss (Tio Sam) on the panorama, at the Canada–USA border. */
export const FINAL_BOSS_AT: Point = [82.4, 30.7]

/** Cities and bosses that already have a picture (public/mapa/cidades/NN.webp, chefoes/NN.webp). */
export const CITY_PICTURES: readonly number[] = Array.from({ length: 80 }, (_, i) => i + 1)
export const BOSS_PICTURES: readonly number[] = Array.from({ length: 80 }, (_, i) => i + 1)
/** Shop packs that already have a scene and a mini-boss portrait (public/mapa/pacotes/<pack>.webp, <pack>-chefao.webp). */
export const PACK_PICTURES: readonly string[] = [
  'airport-1', 'airport-2', 'bible-1', 'bible-2', 'bible-3', 'bible-4', 'bible-5', 'business-1', 'business-2', 'chat-1', 'cinema-1', 'clothes',
  'dating', 'dating-2', 'environment-1', 'family', 'family-2', 'food-weather-1', 'grocery-1', 'grocery-2', 'grocery-3', 'grocery-4', 'health-1',
  'health-2', 'health-3', 'health-4', 'history-1', 'history-2', 'hobbies', 'holidays-1', 'holidays-2', 'home-1', 'home-2', 'kitchen-1', 'life-1',
  'literature-1', 'mall-1', 'mall-2', 'mind-1', 'mind-2', 'music', 'music-2', 'music-3', 'nightlife-1', 'nightlife-2', 'pets', 'police-1',
  'police-2', 'politics-1', 'religion-1', 'religion-2', 'religion-3', 'religion-4', 'salon-1', 'salon-2', 'school-1', 'school-2', 'science-1',
  'sports', 'sports-2', 'sports-3', 'sports-4', 'street-1', 'street-2', 'tech-1', 'tech-2', 'travel-1', 'travel-2', 'travel-3', 'wild-animals',
  'work-1', 'work-2', 'work-3',
]
/** Who am I? decks (the game's own and the shop's) that already have a picture (public/mapa/baralhos/<deck>.webp). */
export const DECK_PICTURES: readonly string[] = ['places', 'jobs', 'food', 'home', 'screen', 'business', 'countries-1', 'countries-2', 'countries-3', 'countries-4', 'capitals-1', 'capitals-2', 'literature-2']
/** Portraits of the customs officers (chefoes/aduana-a1.webp…) and of Tio Sam (chefoes/tio-sam.webp). */
export const CUSTOMS_PICTURES: readonly Cefr[] = ['A1', 'A2', 'B1', 'B2']

/** Where the city pin and later the 📌 sit on the road (route), and where the motorhome, and once the boss
 * is beaten the city pin, stands (side). Cities left out use the default: road left of the landmark,
 * side right of it (or across the landmark from a road given here). */
export const ROUTE: Partial<Record<LegView, Record<number, Point>>> = {
  a1: { 1: [40.5, 55], 2: [45, 66.5], 3: [77, 69.5], 4: [62, 57.5], 5: [70, 46.5], 6: [57, 30.5], 7: [86, 25.5], 8: [8, 24.5], 9: [16, 49.5], 10: [23, 60.5], 11: [55, 77.5], 12: [33, 72.5] },
  a2: { 13: [72.9, 70.5], 14: [53.6, 78.4], 15: [41.4, 86.3], 16: [35, 68.3], 17: [50.3, 56.6], 18: [65, 49.6], 19: [42.9, 42.8], 20: [20, 48.7], 21: [6.9, 29.9], 22: [53.3, 24], 23: [57, 7.9], 24: [25.7, 10.8] },
  b2b: { 67: [46.4, 30.2], 68: [68, 42], 69: [78.4, 40.1], 70: [90.3, 54.8], 71: [61.3, 86.9], 72: [41.9, 95.7], 73: [81.6, 72.6] },
  ny: { 75: [38.1, 85.2] },
};
export const SIDE: Partial<Record<LegView, Record<number, Point>>> = {
  a1: { 1: [46.2, 53.3], 2: [53.3, 64.1], 3: [92.8, 75.4], 4: [79, 62.5], 5: [88, 44.9], 6: [69.4, 26.4], 7: [93.3, 25], 8: [21.7, 25.4], 9: [31.3, 48], 10: [34.2, 59.1], 11: [68.4, 86.5], 12: [36.9, 68.7] },
  a2: { 13: [82.1, 66.8], 14: [70, 80.1], 15: [59.3, 90.3], 16: [27.6, 69.1], 17: [41.4, 58.5], 18: [83.6, 50.3], 19: [60, 44], 20: [25.4, 43.6], 21: [12.1, 26.3], 22: [63.6, 26.3], 23: [75, 8.2], 24: [42.1, 8.2] },
  b1a: { 25: [85.8, 86.1], 26: [42.9, 74], 27: [75.1, 66.1], 28: [45.2, 60.8], 29: [8.2, 60.8], 30: [24.2, 77.2], 31: [34.9, 26.6], 32: [13.6, 31], 33: [51.1, 27.2], 34: [80, 43.1], 35: [69.6, 54.1], 36: [81.9, 26.8], 37: [76.2, 10.2], 38: [45.2, 12.3] },
  b1b: { 39: [90.2, 84.1], 40: [63.1, 65.1], 41: [69.9, 50.9], 42: [37.3, 71], 43: [16.8, 89.4], 44: [48.9, 85], 45: [25.7, 71.3], 46: [18.1, 56.3], 47: [42.6, 50.8], 48: [51.6, 34.1], 49: [50.8, 24.2], 50: [35, 11.5] },
  b2a: { 55: [57.3, 65.9], 56: [60.2, 47.8], 57: [77.1, 57.3], 58: [60.9, 77.7], 59: [86.4, 77.3], 60: [84.9, 97.6] },
  b2b: { 61: [19.7, 77.6], 62: [30.5, 71.1], 63: [37.4, 60.4], 64: [52.8, 73.8], 65: [44, 51.5], 66: [60.8, 48.4] },
  ny: { 75: [46.3, 85.9] },
};
/** Stretches of road drawn by hand: Bezier control points ("N-end" goes from the last city to the customs). */
export const HAND_ROUTE: Partial<Record<LegView, Record<string, Point[]>>> = { ny: {
  '75-76': [[35.2, 78.1], [13.1, 74.4], [11.8, 68.2], [11, 59.2], [18, 22]],
  '80-end': [[88.6, 43], [91, 29.2]],
  '76-77': [[44, 26], [36, 36], [44, 43]],
  '77-78': [[38, 48], [30, 54], [30, 62]],
  '78-79': [[44, 74], [80, 64], [78, 44], [76, 30], [60, 28], [52, 36]],
}, b2b: {
  '72-73': [[62.4, 94.6], [72.3, 86.3]],
} };

/** The centre of each city's landmark on its map. */
export const LANDMARKS: Record<LegView, Record<number, Point>> = {
  a1: { 1: [42, 60], 2: [51, 66], 3: [83, 69], 4: [68, 57], 5: [76, 46], 6: [63, 30], 7: [92, 25], 8: [14, 24], 9: [22, 49], 10: [29, 60], 11: [61, 77], 12: [39, 72] },
  a2: { 13: [79, 69], 14: [60, 77], 15: [48, 85], 16: [42, 67], 17: [57, 55], 18: [72, 48], 19: [50, 41], 20: [27, 47], 21: [14, 28], 22: [60, 22], 23: [63, 7], 24: [32, 10] },
  b1a: { 25: [80.0, 87.9], 26: [54.6, 74.3], 27: [69.4, 63.9], 28: [56.0, 60.5], 29: [21.5, 62.3], 30: [14.0, 75.9], 31: [42.5, 29.8], 32: [26.1, 29.8], 33: [57.5, 29.8], 34: [90.4, 41.8], 35: [81.5, 53.8], 36: [84.4, 29.8], 37: [76.9, 12.6], 38: [56.0, 14.4] },
  b1b: { 39: [76.2, 86.2], 40: [74.3, 66.2], 41: [83.9, 50.0], 42: [51.1, 72.1], 43: [30, 88.1], 44: [39.6, 80.2], 45: [20.4, 70.0], 46: [18.4, 58.1], 47: [45.4, 54.0], 48: [41.4, 34.0], 49: [39.6, 21.9], 50: [53, 10.0] },
  b2a: { 51: [13.56, 8.84], 52: [29.78, 20.45], 53: [31.52, 36.28], 54: [69.41, 25.72], 55: [67.56, 62.67], 56: [63.97, 53.17], 57: [80.19, 62.67], 58: [67.56, 81.67], 59: [87.37, 80.61], 60: [76.59, 94.33] },
  b2b: { 61: [22.67, 83.13], 62: [35.04, 75.75], 63: [43.28, 63.8], 64: [51.53, 75.75], 65: [49.47, 54.97], 66: [59.77, 50.5], 67: [53.59, 31.17], 68: [72.14, 48.94], 69: [78.32, 41.56], 70: [84.5, 56.42], 71: [55.65, 83.13], 72: [49.47, 92.07], 73: [74.2, 69.72] },
  ny: { 74: [72, 67], 75: [14, 82], 76: [58, 27], 77: [44, 43], 78: [30, 62], 79: [52, 36], 80: [63, 45] },
}

/** The outline of each leg on the panorama (SVG path in % of the picture below the title sea). */
export const REGION_PATHS: Record<Cefr, string> = {
  A1: 'M65.87,59.90 L58.73,61.76 L56.48,63.62 L55.42,66.89 L57.54,68.60 L60.05,69.64 L64.95,70.31 L69.31,71.13 L69.71,71.35 L70.77,73.51 L70.50,74.40 L71.16,74.40 L72.22,74.78 L72.88,75.22 L73.28,75.97 L73.15,76.56 L71.83,77.01 L70.63,76.71 L70.37,75.60 L69.97,75.52 L69.71,75.97 L71.69,80.13 L76.32,81.25 L79.10,79.24 L79.10,77.98 L80.03,77.38 L81.88,76.71 L82.67,76.71 L83.73,76.34 L85.85,76.26 L86.77,75.89 L87.30,75.07 L88.49,74.18 L88.49,73.59 L89.15,73.07 L89.55,70.61 L93.65,68.08 L94.05,67.26 L93.78,66.29 L93.25,65.70 L91.67,65.55 L88.89,64.29 L87.57,64.36 L85.85,63.99 L85.19,64.14 L83.33,63.32 L79.37,62.57 L78.84,62.13 L78.84,61.61 L78.17,61.24 L77.78,60.27 L77.25,59.90 L75.93,60.27 L71.03,59.52Z',
  A2: 'M44.84,52.90 L44.84,57.37 L46.43,56.62 L47.22,56.47 L48.41,56.77 L48.81,57.14 L49.34,56.99 L50.00,57.14 L51.59,58.63 L51.19,60.42 L49.74,61.09 L49.21,61.61 L48.28,61.90 L47.35,62.95 L47.22,63.62 L47.75,63.99 L47.75,64.29 L46.69,64.88 L46.83,66.07 L48.28,66.82 L51.72,70.46 L51.98,71.13 L53.70,71.95 L56.75,72.84 L58.07,73.88 L58.20,75.22 L57.80,75.97 L57.80,77.31 L56.88,80.06 L57.14,81.55 L56.75,82.66 L55.56,84.08 L55.95,84.82 L55.69,87.05 L55.95,87.65 L57.67,88.02 L58.33,88.62 L58.33,89.96 L58.86,90.18 L59.13,91.37 L58.60,91.74 L60.98,92.71 L60.98,92.04 L61.90,91.59 L62.30,91.00 L63.36,90.55 L63.49,89.96 L62.30,89.73 L61.90,89.14 L62.30,88.84 L63.36,88.69 L63.89,87.80 L64.95,87.50 L64.95,86.83 L66.14,86.31 L66.40,85.42 L67.33,85.12 L68.92,85.12 L70.50,84.82 L71.30,84.08 L71.43,83.11 L72.35,82.81 L73.54,82.89 L75.13,82.14 L75.40,81.70 L71.16,80.80 L70.50,80.36 L68.52,76.12 L69.58,73.66 L68.65,71.73 L64.95,70.98 L59.26,70.16 L56.61,69.05 L54.50,67.34 L54.23,66.74 L55.16,63.69 L58.07,61.16 L65.34,59.30 L71.03,58.85 L75.79,59.60 L76.32,59.45 L75.00,59.15 L72.35,59.08 L71.43,58.85 L69.84,57.74 L68.65,57.51 L67.59,56.70 L65.48,56.03 L65.08,56.47 L63.89,56.62 L62.96,56.32 L61.38,56.25 L59.66,55.51 L58.60,55.58 L57.94,55.13 L57.14,55.51 L53.97,56.18 L53.70,56.77 L51.98,57.44 L51.19,57.29 L50.66,56.70 L49.74,56.85 L48.68,56.55 L48.28,56.03 L46.83,56.55 L45.90,56.55 L44.97,55.88 L45.77,53.35Z',
  B1: 'M21.69,25.82 L21.56,26.56 L20.24,27.23 L21.43,28.72 L20.50,30.36 L16.93,33.11 L16.14,34.30 L15.21,34.90 L14.95,35.64 L13.62,36.01 L13.76,36.98 L13.49,37.35 L12.57,37.80 L15.08,38.17 L15.48,38.47 L15.61,39.21 L17.20,39.81 L17.72,40.25 L17.99,42.93 L18.78,43.53 L18.65,43.97 L17.86,44.27 L17.99,44.72 L19.44,45.39 L19.71,45.68 L19.58,46.58 L21.16,47.62 L21.03,46.88 L20.37,46.43 L19.84,44.42 L20.90,43.97 L21.83,44.27 L22.88,45.39 L22.88,46.06 L25.53,48.36 L25.53,49.11 L25.00,49.48 L25.26,50.37 L26.59,51.12 L32.41,52.83 L33.60,52.83 L34.39,52.60 L35.45,52.68 L37.96,54.02 L41.67,54.69 L42.86,55.36 L43.39,56.03 L43.39,56.55 L43.65,56.55 L43.65,52.90 L42.33,52.90 L41.27,52.46 L42.46,50.52 L43.39,49.93 L43.39,49.40 L40.61,49.26 L39.68,50.37 L38.23,50.97 L36.77,50.67 L36.64,50.22 L37.17,49.85 L36.24,49.70 L35.98,49.85 L36.64,50.22 L36.51,50.67 L35.58,50.97 L34.92,50.89 L34.13,50.52 L33.20,49.03 L33.60,47.32 L34.52,46.50 L35.05,45.39 L36.11,44.87 L39.29,44.20 L43.52,44.72 L43.52,44.12 L44.44,43.82 L45.11,43.97 L46.16,43.90 L47.75,44.42 L48.68,44.27 L49.34,44.42 L50.00,45.09 L50.00,46.13 L51.72,46.13 L51.32,44.27 L52.38,43.38 L52.38,38.84 L28.70,38.76 L28.44,38.54 L28.44,31.18 L28.04,30.88 L28.04,30.21 L28.44,29.91 L28.44,25.82Z',
  B2: 'M20.90,17.26 L21.56,17.63 L21.43,18.23 L22.22,18.68 L22.22,19.42 L24.07,19.27 L24.60,19.49 L24.74,19.94 L24.34,20.54 L24.47,21.13 L23.68,21.65 L23.02,21.80 L21.83,21.50 L20.90,22.02 L20.90,22.32 L22.09,22.54 L22.22,22.99 L21.56,23.36 L20.77,23.36 L20.63,23.88 L19.71,24.18 L19.44,24.55 L20.50,24.11 L21.43,24.40 L21.83,25.15 L28.97,25.15 L29.63,25.45 L29.63,29.91 L31.08,30.88 L30.69,31.55 L29.63,31.62 L29.63,38.17 L44.44,38.17 L44.58,37.87 L45.50,37.57 L46.16,37.72 L46.56,38.17 L52.91,38.17 L53.57,38.47 L53.57,41.15 L58.47,41.15 L58.73,39.96 L61.64,38.32 L62.43,38.17 L62.30,37.20 L62.70,36.90 L63.76,36.83 L65.08,37.65 L66.01,37.57 L66.01,36.76 L68.12,36.01 L68.92,36.01 L69.97,35.71 L70.90,36.01 L71.16,36.61 L72.75,36.16 L75.53,35.79 L76.85,35.19 L76.72,34.90 L75.53,35.27 L73.94,34.90 L72.62,34.23 L72.75,33.71 L73.68,33.33 L73.68,32.89 L74.34,32.51 L75.13,32.51 L76.19,32.89 L76.85,32.37 L78.31,32.29 L79.50,31.85 L80.29,31.85 L80.82,32.07 L80.95,32.51 L80.29,33.11 L79.37,33.48 L78.84,34.15 L80.42,34.23 L81.61,34.67 L82.54,34.52 L83.86,35.04 L84.13,34.90 L84.13,33.78 L83.73,33.26 L82.67,33.11 L81.75,32.59 L81.88,32.07 L82.54,31.77 L82.54,31.32 L75.66,31.25 L75.40,31.03 L75.40,29.84 L73.68,29.46 L72.35,28.57 L71.16,27.31 L70.11,26.86 L68.78,27.08 L67.46,26.64 L67.06,27.23 L66.14,27.75 L65.21,27.83 L64.81,28.12 L63.49,28.42 L63.10,30.06 L61.64,30.43 L60.58,29.99 L60.98,29.39 L60.32,28.94 L60.71,27.90 L59.92,27.68 L58.60,27.75 L56.75,27.31 L55.42,27.98 L54.23,27.98 L51.59,26.19 L49.34,25.97 L47.62,24.40 L47.22,24.93 L46.56,25.07 L45.77,24.93 L45.11,24.48 L45.24,24.03 L46.30,23.66 L46.96,23.81 L43.65,22.69 L43.52,23.07 L42.59,23.36 L41.93,23.29 L40.48,23.66 L39.55,23.44 L39.15,23.14 L39.55,22.54 L41.01,22.25 L42.59,22.17 L43.12,22.32 L41.80,21.58 L39.68,21.65 L38.76,21.13 L37.17,19.42 L34.52,18.60 L32.28,16.15 L31.48,15.70 L29.76,15.33 L27.38,13.69 L26.32,14.14 L26.85,14.43 L26.85,14.81 L26.19,15.25 L24.74,15.55 L24.60,16.00 L23.68,16.44Z M18.92,14.14 L13.36,13.84 L12.43,13.54 L12.30,12.87 L10.05,12.57 L9.39,12.87 L7.28,13.24 L6.88,13.84 L5.82,14.21 L5.16,14.29 L4.37,14.06 L4.50,14.36 L5.56,14.43 L6.48,15.18 L6.35,15.62 L5.69,15.92 L6.88,16.37 L7.01,17.26 L4.10,17.93 L3.17,17.86 L2.38,18.08 L1.06,17.93 L0.00,18.23 L2.25,18.23 L3.70,18.45 L7.01,18.01 L7.94,18.30 L8.07,18.82 L9.13,18.68 L8.73,18.08 L9.39,17.71 L8.60,17.63 L8.20,17.04 L8.60,16.74 L9.92,16.52 L9.92,16.15 L10.85,15.25 L11.51,15.10 L13.89,15.18 L14.68,14.73Z M22.35,8.33 L20.11,8.78 L18.65,8.56 L17.86,8.71 L17.86,9.52 L17.06,10.86 L16.40,11.01 L15.74,10.86 L15.34,10.34 L12.96,10.27 L12.57,10.34 L12.57,10.64 L11.90,11.16 L12.04,11.46 L13.49,12.05 L13.49,12.57 L14.15,12.20 L15.21,11.98 L16.14,12.05 L17.99,11.76 L19.18,11.98 L20.37,12.57 L22.35,12.43Z',
}
