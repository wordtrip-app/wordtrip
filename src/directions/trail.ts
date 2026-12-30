// 🧭 Direções: a trail for asking the way and understanding the answer, indoors and outdoors.
// Each challenge has its words (choose or listen) and "Siga o caminho": the app gives directions
// and the traveler taps the place they lead to on a little map. A mini boss mixes both (70%).
// Like the other Autoescola trails, a challenge opens with the mini boss before it, not with the map.

import { byLanguage, byTrip } from '../language.ts'
import { SPANISH_CHALLENGES } from './es/trail.ts'
import { FRENCH_CHALLENGES } from './fr/trail.ts'
import { ITALIAN_CHALLENGES } from './it/trail.ts'
import { inBritain } from './uk/trail.ts'

export interface DirectionWord {
  en: string
  pt: string
  emoji: string
}

/** A place on the street map, in map units: Main Street runs up the middle (x = 1). */
export interface Place {
  id: string
  en: string
  pt: string
  emoji: string
  x: number
  y: number
  /** Subway stations: where the name goes (the map shows names, not emojis). */
  label?: 'above' | 'right' | 'left'
}

/** Directions from the start (bottom of Main Street, facing up) that end at one place. */
export interface Route {
  text: string
  pt: string
  to: string
}

/** The little map of a challenge: places plus the lines (streets or hallways) between them. */
export interface DirectionsMap {
  /** Read aloud by screen readers. */
  label: string
  /** Shown above the route: where "you are here" is. */
  intro: string
  places: Place[]
  /** [x1, y1, x2, y2] in map units. */
  lines: [number, number, number, number][]
  /** CSS class of each line (subway lines have colors); streets when absent. */
  lineClasses?: string[]
  /** Where "you are here" (📍) stands; the bottom of the main line when absent. */
  start?: [number, number]
  /** Places drawn as subway stations: a small circle with the name beside it. */
  stations?: boolean
  /** What stands at the start instead of 📍 (the car on the GPS map). */
  startIcon?: string
  /** Green road signs ("EXIT 1"), in map units. */
  signs?: { x: number; y: number; text: string }[]
}

export interface DirectionsChallenge {
  id: string
  icon: string
  name: string
  about: string
  /** Empty while the challenge is still being written ("em breve"). */
  words: DirectionWord[]
  routes: Route[]
  map: DirectionsMap
  /** Like a real GPS: the route is only heard; the text shows after the answer (or on request). */
  listenFirst?: boolean
}

export const BOSS_PASS = 0.7
export const TRAIN_ROUND = 10
export const ROUTE_ROUND = 6
/** The mini boss: words and routes mixed. */
export const BOSS_WORDS = 14
/** Training answers in a challenge (words or routes) before its mini boss shows up: a round of each. */
export const BOSS_AFTER = TRAIN_ROUND + ROUTE_ROUND
export const BOSS_ROUTES = 6

/**
 * The street map of challenge 1. Main Street goes up from "you are here" (x 1, y 0) to the park;
 * 1st Street crosses it at y 1 and 2nd Street at y 2. Each place sits on one side of one street,
 * so "on your left/right" is always clear for someone walking along that street.
 */
export const TOWN: Place[] = [
  { id: 'bakery', en: 'the bakery', pt: 'a padaria', emoji: '🥖', x: 0.78, y: 0.5 },
  { id: 'bank', en: 'the bank', pt: 'o banco', emoji: '🏦', x: 1.22, y: 0.5 },
  { id: 'supermarket', en: 'the supermarket', pt: 'o supermercado', emoji: '🛒', x: 0.3, y: 0.8 },
  { id: 'school', en: 'the school', pt: 'a escola', emoji: '🏫', x: 0.3, y: 1.2 },
  { id: 'pharmacy', en: 'the pharmacy', pt: 'a farmácia', emoji: '💊', x: 1.7, y: 0.8 },
  { id: 'post-office', en: 'the post office', pt: 'os correios', emoji: '📮', x: 1.7, y: 1.2 },
  { id: 'museum', en: 'the museum', pt: 'o museu', emoji: '🏛️', x: 0.78, y: 1.5 },
  { id: 'hotel', en: 'the hotel', pt: 'o hotel', emoji: '🏨', x: 1.22, y: 1.5 },
  { id: 'cinema', en: 'the movie theater', pt: 'o cinema', emoji: '🎬', x: 0.3, y: 1.8 },
  { id: 'bus-stop', en: 'the bus stop', pt: 'o ponto de ônibus', emoji: '🚏', x: 1.7, y: 1.8 },
  { id: 'restaurant', en: 'the restaurant', pt: 'o restaurante', emoji: '🍝', x: 1.7, y: 2.2 },
  { id: 'park', en: 'the park', pt: 'o parque', emoji: '🌳', x: 1, y: 2.85 },
]

/** Main Street plus 1st and 2nd Street. Challenge 2 reuses the same shape as hallways. */
const GRID_LINES: [number, number, number, number][] = [[1, 0, 1, 2.6], [0, 1, 2, 1], [0, 2, 2, 2]]

const TOWN_MAP: DirectionsMap = {
  label: 'Mapa do bairro', places: TOWN, lines: GRID_LINES,
  intro: 'Você está no 📍, olhando para cima do mapa. Siga as instruções e toque no lugar onde você chega.',
}

/**
 * The ground floor of a mall for challenge 2: the main hallway goes up from the entrance (📍) to
 * the food court, crossed by the first and the second hallway. Same geometry as the town, so
 * "on your left/right" works the same way.
 */
export const MALL: Place[] = [
  { id: 'info-desk', en: 'the information desk', pt: 'o balcão de informações', emoji: 'ℹ️', x: 0.78, y: 0.5 },
  { id: 'cafe', en: 'the café', pt: 'o café', emoji: '☕', x: 1.22, y: 0.5 },
  { id: 'shoe-store', en: 'the shoe store', pt: 'a loja de sapatos', emoji: '👟', x: 0.3, y: 0.8 },
  { id: 'bookstore', en: 'the bookstore', pt: 'a livraria', emoji: '📚', x: 0.3, y: 1.2 },
  { id: 'restroom', en: 'the restroom', pt: 'o banheiro', emoji: '🚻', x: 1.7, y: 0.8 },
  { id: 'drugstore', en: 'the drugstore', pt: 'a farmácia', emoji: '💊', x: 1.7, y: 1.2 },
  { id: 'elevator', en: 'the elevator', pt: 'o elevador', emoji: '🛗', x: 0.78, y: 1.5 },
  { id: 'escalator', en: 'the escalator', pt: 'a escada rolante', emoji: '🔼', x: 1.22, y: 1.5 },
  { id: 'phone-store', en: 'the cell phone store', pt: 'a loja de celulares', emoji: '📱', x: 0.3, y: 1.8 },
  { id: 'clothing-store', en: 'the clothing store', pt: 'a loja de roupas', emoji: '👕', x: 1.7, y: 1.8 },
  { id: 'movie-theater', en: 'the movie theater', pt: 'o cinema', emoji: '🎬', x: 1.7, y: 2.2 },
  { id: 'food-court', en: 'the food court', pt: 'a praça de alimentação', emoji: '🍔', x: 1, y: 2.85 },
]

const MALL_MAP: DirectionsMap = {
  label: 'Mapa do shopping', places: MALL, lines: GRID_LINES,
  intro: 'Você está na entrada do shopping (📍), olhando para cima do mapa. Siga as instruções e toque no lugar onde você chega.',
}

/**
 * A bigger neighborhood for challenge 3, with the traffic lights at the first corner. Same
 * geometry again: the routes add landmarks ("keep going until you see…") and counting blocks.
 */
export const STREETS: Place[] = [
  { id: 'parking-lot', en: 'the parking lot', pt: 'o estacionamento', emoji: '🅿️', x: 0.78, y: 0.5 },
  { id: 'flower-shop', en: 'the flower shop', pt: 'a floricultura', emoji: '💐', x: 1.22, y: 0.5 },
  { id: 'church', en: 'the church', pt: 'a igreja', emoji: '⛪', x: 0.3, y: 0.8 },
  { id: 'library', en: 'the library', pt: 'a biblioteca', emoji: '📖', x: 0.3, y: 1.2 },
  { id: 'police-station', en: 'the police station', pt: 'a delegacia', emoji: '🚓', x: 1.7, y: 0.8 },
  { id: 'fire-station', en: 'the fire station', pt: 'o corpo de bombeiros', emoji: '🚒', x: 1.7, y: 1.2 },
  { id: 'hospital', en: 'the hospital', pt: 'o hospital', emoji: '🏥', x: 0.78, y: 1.5 },
  { id: 'mall', en: 'the mall', pt: 'o shopping', emoji: '🛍️', x: 1.22, y: 1.5 },
  { id: 'laundromat', en: 'the laundromat', pt: 'a lavanderia', emoji: '🧺', x: 0.3, y: 1.8 },
  { id: 'pizza-place', en: 'the pizza place', pt: 'a pizzaria', emoji: '🍕', x: 1.7, y: 1.8 },
  { id: 'ice-cream-shop', en: 'the ice cream shop', pt: 'a sorveteria', emoji: '🍦', x: 1.7, y: 2.2 },
  { id: 'square', en: 'the square', pt: 'a praça', emoji: '⛲', x: 1, y: 2.85 },
]

const STREETS_MAP: DirectionsMap = {
  label: 'Mapa do centro', places: STREETS, lines: GRID_LINES,
  intro: 'Você está no 📍, olhando para cima do mapa. O semáforo fica na primeira esquina. Siga as instruções e toque no lugar onde você chega.',
}

/**
 * The subway of challenge 4: the red line runs across (Airport → Stadium) and the blue line runs
 * up and down (Beach → University); they cross at Central, where you change trains. You start at Airport.
 */
export const SUBWAY: Place[] = [
  { id: 'airport', en: 'Airport', pt: 'Aeroporto', emoji: '✈️', x: 0.1, y: 1.4, label: 'above' },
  { id: 'museum', en: 'Museum', pt: 'Museu', emoji: '🏛️', x: 0.55, y: 1.4, label: 'above' },
  { id: 'central', en: 'Central', pt: 'Central', emoji: '🚉', x: 1, y: 1.4, label: 'left' },
  { id: 'market', en: 'Market', pt: 'Mercado', emoji: '🛒', x: 1.45, y: 1.4, label: 'above' },
  { id: 'stadium', en: 'Stadium', pt: 'Estádio', emoji: '🏟️', x: 1.9, y: 1.4, label: 'above' },
  { id: 'university', en: 'University', pt: 'Universidade', emoji: '🎓', x: 1, y: 2.6, label: 'right' },
  { id: 'park', en: 'Park', pt: 'Parque', emoji: '🌳', x: 1, y: 2, label: 'right' },
  { id: 'harbor', en: 'Harbor', pt: 'Porto', emoji: '⚓', x: 1, y: 0.75, label: 'right' },
  { id: 'beach', en: 'Beach', pt: 'Praia', emoji: '🏖️', x: 1, y: 0.15, label: 'right' },
]

const SUBWAY_MAP: DirectionsMap = {
  label: 'Mapa do metrô', places: SUBWAY, stations: true, start: [0.1, 1.4],
  lines: [[0.1, 1.4, 1.9, 1.4], [1, 0.15, 1, 2.6]], lineClasses: ['subway-red', 'subway-blue'],
  intro: 'Você está no 📍, na estação Airport. A linha vermelha (red line) vai para os lados e a azul (blue line) para cima e para baixo. Siga as instruções e toque na estação onde você desce.',
}

/**
 * The highway of challenge 5: you drive up from the bottom (🚗). Exit 1 has a hotel on the right
 * and an outlet mall on the left; exit 2 goes right and forks (stadium on the left branch, beach on
 * the right); exit 3 has the airport on the left and a rest area on the right; downtown is at the end.
 */
export const HIGHWAY: Place[] = [
  { id: 'hotel', en: 'the hotel', pt: 'o hotel', emoji: '🏨', x: 1.9, y: 0.75 },
  { id: 'outlet', en: 'the outlet mall', pt: 'o outlet', emoji: '🛍️', x: 0.1, y: 0.75 },
  { id: 'stadium', en: 'the stadium', pt: 'o estádio', emoji: '🏟️', x: 1.93, y: 1.95 },
  { id: 'beach', en: 'the beach', pt: 'a praia', emoji: '🏖️', x: 1.93, y: 1.4 },
  { id: 'airport', en: 'the airport', pt: 'o aeroporto', emoji: '✈️', x: 0.1, y: 2.3 },
  { id: 'rest-area', en: 'the rest area', pt: 'a área de descanso', emoji: '🅿️', x: 1.9, y: 2.4 },
  { id: 'downtown', en: 'downtown', pt: 'o centro', emoji: '🏙️', x: 1, y: 2.78 },
]

const HIGHWAY_MAP: DirectionsMap = {
  label: 'Mapa da rodovia', places: HIGHWAY, startIcon: '🚗',
  lines: [
    [1, 0.05, 1, 2.75],
    [1, 0.55, 1.9, 0.75], [1, 0.55, 0.1, 0.75],
    [1, 1.3, 1.65, 1.68], [1.65, 1.68, 1.93, 1.95], [1.65, 1.68, 1.93, 1.4],
    [1, 2.1, 0.1, 2.3], [1, 2.1, 1.9, 2.4],
  ],
  lineClasses: ['highway', 'ramp', 'ramp', 'ramp', 'ramp', 'ramp', 'ramp', 'ramp'],
  signs: [{ x: 1.32, y: 0.42, text: 'EXIT 1' }, { x: 1.32, y: 1.17, text: 'EXIT 2' }, { x: 1.32, y: 1.97, text: 'EXIT 3' }],
  intro: 'Você está no 🚗, dirigindo para cima do mapa. Ouça o GPS e toque no lugar onde você chega.',
}

const w = (en: string, pt: string, emoji: string): DirectionWord => ({ en, pt, emoji })
const r = (text: string, pt: string, to: string): Route => ({ text, pt, to })

const ENGLISH_CHALLENGES: DirectionsChallenge[] = [
  {
    id: 'words', icon: '🧭', name: 'As palavras do caminho',
    about: 'Esquerda, direita, em frente, esquina, quarteirão, ao lado, em frente a… e o primeiro "Siga o caminho" num bairro pequeno.',
    words: [
      w('left', 'esquerda', '⬅️'), w('right', 'direita', '➡️'), w('straight ahead', 'em frente, reto', '⬆️'),
      w('turn left', 'vire à esquerda', '↰'), w('turn right', 'vire à direita', '↱'), w('go straight', 'siga reto', '🚶'),
      w('go back', 'volte', '↩️'), w('stop', 'pare', '✋'), w('the corner', 'a esquina', '📐'),
      w('the block', 'o quarteirão', '🏘️'), w('the street', 'a rua', '🛣️'), w('the avenue', 'a avenida', '🛤️'),
      w('the crosswalk', 'a faixa de pedestres', '🦓'), w('the traffic lights', 'o semáforo', '🚦'), w('the sidewalk', 'a calçada', '🚶‍♀️'),
      w('next to', 'ao lado de', '👫'), w('opposite', 'em frente a (do outro lado)', '↔️'), w('between', 'entre', '↕️'),
      w('in front of', 'na frente de', '🔜'), w('behind', 'atrás de', '🔙'), w('on your left', 'à sua esquerda', '👈'),
      w('on your right', 'à sua direita', '👉'), w('at the end of the street', 'no fim da rua', '🔚'), w('near', 'perto', '📍'),
      w('far', 'longe', '🗺️'), w('the first corner', 'a primeira esquina', '1️⃣'), w('the second corner', 'a segunda esquina', '2️⃣'),
      w('Excuse me, where is the bank?', 'Com licença, onde fica o banco?', '🙋'), w('How do I get to the park?', 'Como eu chego ao parque?', '❓'),
      w('Is it far?', 'É longe?', '🤔'),
    ],
    routes: [
      r('Go straight ahead. The bakery is on your left.', 'Siga em frente. A padaria fica à sua esquerda.', 'bakery'),
      r('Go straight. The bank is on your right, before the first corner.', 'Siga reto. O banco fica à sua direita, antes da primeira esquina.', 'bank'),
      r('Turn right at the first corner. The pharmacy is on your right.', 'Vire à direita na primeira esquina. A farmácia fica à sua direita.', 'pharmacy'),
      r('Turn right at the first corner. The post office is on your left.', 'Vire à direita na primeira esquina. Os correios ficam à sua esquerda.', 'post-office'),
      r('Turn left at the first corner. The school is on your right.', 'Vire à esquerda na primeira esquina. A escola fica à sua direita.', 'school'),
      r('Turn left at the first corner. The supermarket is on your left.', 'Vire à esquerda na primeira esquina. O supermercado fica à sua esquerda.', 'supermarket'),
      r('Go straight past the first corner. The hotel is on your right.', 'Siga reto e passe a primeira esquina. O hotel fica à sua direita.', 'hotel'),
      r('Go straight past the first corner. The museum is on your left, opposite the hotel.', 'Siga reto e passe a primeira esquina. O museu fica à sua esquerda, em frente ao hotel.', 'museum'),
      r('Go straight to the end of the street. The park is in front of you.', 'Siga reto até o fim da rua. O parque fica na sua frente.', 'park'),
      r('Turn right at the second corner. The bus stop is on your right.', 'Vire à direita na segunda esquina. O ponto de ônibus fica à sua direita.', 'bus-stop'),
      r('Turn right at the second corner. The restaurant is on your left, opposite the bus stop.', 'Vire à direita na segunda esquina. O restaurante fica à sua esquerda, em frente ao ponto de ônibus.', 'restaurant'),
      r('Turn left at the second corner. The movie theater is on your left.', 'Vire à esquerda na segunda esquina. O cinema fica à sua esquerda.', 'cinema'),
      r('Go straight. It is opposite the bakery, near the corner.', 'Siga reto. Fica em frente à padaria, perto da esquina.', 'bank'),
      r('Go straight. It is opposite the bank.', 'Siga reto. Fica em frente ao banco.', 'bakery'),
    ],
    map: TOWN_MAP,
  },
  {
    id: 'indoors', icon: '🏢', name: 'Em lugares fechados',
    about: 'Shopping, hotel e aeroporto: corredor, andar, elevador, escada rolante, o "first floor" americano (que é o térreo) e o "Siga o caminho" dentro de um shopping.',
    words: [
      w('the hallway', 'o corredor', '🚶'), w('the floor', 'o andar', '🏢'), w('the ground floor', 'o térreo', '🟫'),
      w('the first floor', 'o térreo (nos EUA)', '1️⃣'), w('the second floor', 'o primeiro andar (nos EUA)', '2️⃣'), w('upstairs', 'lá em cima', '⬆️'),
      w('downstairs', 'lá embaixo', '⬇️'), w('the basement', 'o subsolo', '🕳️'), w('the elevator', 'o elevador', '🛗'),
      w('the escalator', 'a escada rolante', '🔼'), w('the stairs', 'a escada', '🪜'), w('the entrance', 'a entrada', '🏬'),
      w('the exit', 'a saída', '🏃'), w('the restroom', 'o banheiro', '🚻'), w('the information desk', 'o balcão de informações', 'ℹ️'),
      w('the front desk', 'a recepção (do hotel)', '🛎️'), w('the lobby', 'o saguão', '🛋️'), w('the room', 'o quarto', '🛏️'),
      w('the door', 'a porta', '🚪'), w('the second door on the left', 'a segunda porta à esquerda', '👈'), w('at the end of the hallway', 'no fim do corredor', '🔚'),
      w('go up', 'suba', '⏫'), w('go down', 'desça', '⏬'), w('take the elevator', 'pegue o elevador', '👆'),
      w('the gate', 'o portão de embarque', '🛫'), w('the baggage claim', 'a esteira de bagagens', '🧳'), w('the food court', 'a praça de alimentação', '🍔'),
      w('Excuse me, where is the restroom?', 'Com licença, onde fica o banheiro?', '🙋'), w('Which floor is it on?', 'Fica em que andar?', '❓'),
      w('Is there an elevator?', 'Tem elevador?', '🤔'),
    ],
    routes: [
      r('Walk straight ahead. The information desk is on your left.', 'Siga em frente. O balcão de informações fica à sua esquerda.', 'info-desk'),
      r('Walk straight. The café is on your right, before the first hallway.', 'Siga reto. O café fica à sua direita, antes do primeiro corredor.', 'cafe'),
      r('Walk straight. It is opposite the information desk.', 'Siga reto. Fica em frente ao balcão de informações.', 'cafe'),
      r('Turn right into the first hallway. The restroom is on your right.', 'Vire à direita no primeiro corredor. O banheiro fica à sua direita.', 'restroom'),
      r('Turn right into the first hallway. The drugstore is on your left.', 'Vire à direita no primeiro corredor. A farmácia fica à sua esquerda.', 'drugstore'),
      r('Turn left into the first hallway. The bookstore is on your right.', 'Vire à esquerda no primeiro corredor. A livraria fica à sua direita.', 'bookstore'),
      r('Turn left into the first hallway. The shoe store is on your left.', 'Vire à esquerda no primeiro corredor. A loja de sapatos fica à sua esquerda.', 'shoe-store'),
      r('Go past the first hallway. The escalator is on your right.', 'Passe o primeiro corredor. A escada rolante fica à sua direita.', 'escalator'),
      r('Go past the first hallway. The elevator is on your left, opposite the escalator.', 'Passe o primeiro corredor. O elevador fica à sua esquerda, em frente à escada rolante.', 'elevator'),
      r('Need to go upstairs? Walk past the first hallway and take the elevator on your left.', 'Precisa subir? Passe o primeiro corredor e pegue o elevador à sua esquerda.', 'elevator'),
      r('Walk to the end of the hallway. The food court is in front of you.', 'Siga até o fim do corredor. A praça de alimentação fica na sua frente.', 'food-court'),
      r('Turn right into the second hallway. The clothing store is on your right.', 'Vire à direita no segundo corredor. A loja de roupas fica à sua direita.', 'clothing-store'),
      r('Turn right into the second hallway. The movie theater is on your left, opposite the clothing store.', 'Vire à direita no segundo corredor. O cinema fica à sua esquerda, em frente à loja de roupas.', 'movie-theater'),
      r('Turn left into the second hallway. The cell phone store is on your left.', 'Vire à esquerda no segundo corredor. A loja de celulares fica à sua esquerda.', 'phone-store'),
    ],
    map: MALL_MAP,
  },
  {
    id: 'streets', icon: '🚶', name: 'Na rua',
    about: 'Atravessar, passar pelo semáforo, contar quadras, rotatória, pontos de referência ("continue até ver a igreja") e o "Siga o caminho" no centro da cidade.',
    words: [
      w('cross the street', 'atravesse a rua', '🚸'), w('go past', 'passe por', '⏭️'), w('keep going', 'continue', '▶️'),
      w('until you see', 'até ver', '👀'), w('take the first right', 'pegue a primeira à direita', '↗️'), w('take the second left', 'pegue a segunda à esquerda', '↖️'),
      w('two blocks', 'duas quadras', '🏘️'), w('the intersection', 'o cruzamento', '✖️'), w('the roundabout', 'a rotatória', '🔄'),
      w('the landmark', 'o ponto de referência', '📌'), w('across from', 'do outro lado de', '🔀'), w('around the corner', 'logo depois da esquina', '↪️'),
      w('on the corner of', 'na esquina de', '🔲'), w('the bridge', 'a ponte', '🌉'), w('the square', 'a praça', '⛲'),
      w('the parking lot', 'o estacionamento', '🅿️'), w('the gas station', 'o posto de gasolina', '🛢️'), w('the one-way street', 'a rua de mão única', '⛔'),
      w('the dead end', 'a rua sem saída', '🚫'), w('the pedestrian', 'o pedestre', '🚶‍♂️'), w('the sign', 'a placa', '🪧'),
      w('the stop sign', 'a placa de pare', '🛑'), w('the building', 'o prédio', '🏙️'), w('the police station', 'a delegacia', '🚓'),
      w('follow this street', 'siga esta rua', '👣'), w('You can\'t miss it.', 'Não tem como errar.', '👌'), w('It\'s a five-minute walk.', 'Fica a cinco minutos a pé.', '⏱️'),
      w('I\'m lost.', 'Estou perdido.', '😵'), w('Can you show me on the map?', 'Pode me mostrar no mapa?', '🗺️'), w('Is it within walking distance?', 'Dá para ir a pé?', '👟'),
    ],
    routes: [
      r('Go past the traffic lights. The hospital is on your left.', 'Passe o semáforo. O hospital fica à sua esquerda.', 'hospital'),
      r('Go past the traffic lights and keep going. The mall is on your right, across from the hospital.', 'Passe o semáforo e continue. O shopping fica à sua direita, do outro lado do hospital.', 'mall'),
      r('Walk one block and turn right at the traffic lights. The police station is on your right.', 'Ande uma quadra e vire à direita no semáforo. A delegacia fica à sua direita.', 'police-station'),
      r('Turn right at the traffic lights. The fire station is on your left, across from the police station.', 'Vire à direita no semáforo. O corpo de bombeiros fica à sua esquerda, do outro lado da delegacia.', 'fire-station'),
      r('Take the first left. The church is on your left.', 'Pegue a primeira à esquerda. A igreja fica à sua esquerda.', 'church'),
      r('Take the first left. The library is on your right, across from the church.', 'Pegue a primeira à esquerda. A biblioteca fica à sua direita, do outro lado da igreja.', 'library'),
      r('Walk two blocks and turn right. The pizza place is on your right.', 'Ande duas quadras e vire à direita. A pizzaria fica à sua direita.', 'pizza-place'),
      r('Take the second right. The ice cream shop is on your left.', 'Pegue a segunda à direita. A sorveteria fica à sua esquerda.', 'ice-cream-shop'),
      r('Take the second left. The laundromat is on your left.', 'Pegue a segunda à esquerda. A lavanderia fica à sua esquerda.', 'laundromat'),
      r('Follow this street to the end. You can\'t miss it: the square is right in front of you.', 'Siga esta rua até o fim. Não tem como errar: a praça fica bem na sua frente.', 'square'),
      r('Don\'t cross the street. The parking lot is on your left, before the traffic lights.', 'Não atravesse a rua. O estacionamento fica à sua esquerda, antes do semáforo.', 'parking-lot'),
      r('The flower shop is on this street, on your right, before the traffic lights.', 'A floricultura fica nesta rua, à sua direita, antes do semáforo.', 'flower-shop'),
      r('Keep going until you see the hospital. The mall is across the street.', 'Continue até ver o hospital. O shopping fica do outro lado da rua.', 'mall'),
      r('Keep going until you see the mall, then take the next right. The pizza place is on your right.', 'Continue até ver o shopping e pegue a próxima à direita. A pizzaria fica à sua direita.', 'pizza-place'),
      r('Walk two blocks. The ice cream shop is around the corner on the right, across from the pizza place.', 'Ande duas quadras. A sorveteria fica logo depois da esquina, à direita, do outro lado da pizzaria.', 'ice-cream-shop'),
    ],
    map: STREETS_MAP,
  },
  {
    id: 'transport', icon: '🚕', name: 'No transporte',
    about: 'Táxi, ônibus e metrô: falar com o motorista, pagar a passagem, contar paradas, fazer baldeação e o "Siga o caminho" num mapa de metrô.',
    words: [
      w('the subway', 'o metrô', '🚇'), w('the subway line', 'a linha do metrô', '〰️'), w('the station', 'a estação', '🚉'),
      w('the stop', 'a parada', '🚏'), w('the platform', 'a plataforma', '🧍'), w('the ticket', 'o bilhete', '🎫'),
      w('the fare', 'a tarifa', '💵'), w('the turnstile', 'a catraca', '🚧'), w('transfer', 'fazer baldeação', '🔃'),
      w('toward', 'sentido, em direção a', '⤴️'), w('get on', 'embarque, suba (no ônibus ou trem)', '🆙'), w('get off', 'desça (do ônibus ou trem)', '🚪'),
      w('the next stop', 'a próxima parada', '⏭️'), w('the last stop', 'a última parada', '🔚'), w('the bus driver', 'o motorista de ônibus', '🚌'),
      w('the taxi driver', 'o taxista', '🚕'), w('the meter', 'o taxímetro', '📟'), w('the tip', 'a gorjeta', '🪙'),
      w('the rush hour', 'a hora do rush', '⏰'), w('the schedule', 'a tabela de horários', '🗓️'), w('round trip', 'ida e volta', '🔄'),
      w('one way', 'só ida', '➡️'), w('Take me to this address, please.', 'Me leve a este endereço, por favor.', '📍'), w('Could you drop me off here?', 'Pode me deixar aqui?', '✋'),
      w('Keep the change.', 'Pode ficar com o troco.', '💰'), w('Does this bus go downtown?', 'Este ônibus vai para o centro?', '❓'), w('Which line goes to the airport?', 'Qual linha vai para o aeroporto?', '✈️'),
      w('How much is the fare?', 'Quanto é a passagem?', '💲'), w('Where do I change trains?', 'Onde eu faço baldeação?', '🙋'), w('Is this seat taken?', 'Este lugar está ocupado?', '💺'),
    ],
    routes: [
      r('Take the red line toward Stadium and get off at the first stop.', 'Pegue a linha vermelha sentido Stadium e desça na primeira parada.', 'museum'),
      r('Take the red line toward Stadium and get off at the second stop.', 'Pegue a linha vermelha sentido Stadium e desça na segunda parada.', 'central'),
      r('Take the red line toward Stadium and get off at the third stop.', 'Pegue a linha vermelha sentido Stadium e desça na terceira parada.', 'market'),
      r('Take the red line toward Stadium. Stay on the train until the end of the line.', 'Pegue a linha vermelha sentido Stadium. Fique no trem até o fim da linha.', 'stadium'),
      r('Take the red line and get off one stop after Central.', 'Pegue a linha vermelha e desça uma parada depois da Central.', 'market'),
      r('Take the red line toward Stadium. Get off one stop before Central.', 'Pegue a linha vermelha sentido Stadium. Desça uma parada antes da Central.', 'museum'),
      r('Don\'t change trains. Take the red line toward Stadium and get off at the stop before the last one.', 'Não troque de trem. Pegue a linha vermelha sentido Stadium e desça na penúltima parada.', 'market'),
      r('Take the red line to Central. Transfer to the blue line toward University and get off at the first stop.', 'Pegue a linha vermelha até a Central. Faça baldeação para a linha azul sentido University e desça na primeira parada.', 'park'),
      r('Take the red line toward Stadium. Change at Central to the blue line toward University and get off at the second stop.', 'Pegue a linha vermelha sentido Stadium. Faça baldeação na Central para a linha azul sentido University e desça na segunda parada.', 'university'),
      r('Change at Central to the blue line toward Beach. Get off at the next stop.', 'Faça baldeação na Central para a linha azul sentido Beach. Desça na próxima parada.', 'harbor'),
      r('Change at Central to the blue line toward Beach and get off at the last stop.', 'Faça baldeação na Central para a linha azul sentido Beach e desça na última parada.', 'beach'),
      r('Take the red line two stops, transfer to the blue line and go one stop toward Beach.', 'Pegue a linha vermelha por duas paradas, faça baldeação para a linha azul e ande uma parada sentido Beach.', 'harbor'),
      r('Go to Central, transfer to the blue line and ride it to the end, toward Beach.', 'Vá até a Central, faça baldeação para a linha azul e vá até o fim, sentido Beach.', 'beach'),
      r('Take the red line to Central, then the blue line one stop toward University.', 'Pegue a linha vermelha até a Central e depois a linha azul uma parada sentido University.', 'park'),
    ],
    map: SUBWAY_MAP,
  },
  {
    id: 'gps', icon: '🛰️', name: 'GPS e instruções longas',
    about: 'Feet e miles, saídas, faixas, "keep right", "recalculating" e o "Siga o caminho" numa rodovia, só ouvindo, como num GPS de verdade.',
    words: [
      w('in 300 feet', 'em 300 pés (uns 90 metros)', '📏'), w('in a quarter mile', 'em um quarto de milha (uns 400 metros)', '¼'), w('in half a mile', 'em meia milha (uns 800 metros)', '½'),
      w('the exit', 'a saída', '↗️'), w('take exit 2', 'pegue a saída 2', '2️⃣'), w('the highway', 'a rodovia', '🛣️'),
      w('the freeway', 'a via expressa (sem pedágio)', '🚗'), w('the lane', 'a faixa (da pista)', '🛤️'), w('the left lane', 'a faixa da esquerda', '⬅️'),
      w('keep left', 'mantenha-se à esquerda', '↖️'), w('keep right', 'mantenha-se à direita', '↗'), w('merge', 'entre na pista (convirja)', '🔀'),
      w('make a U-turn', 'faça o retorno', '↩️'), w('the ramp', 'a alça de acesso', '➰'), w('the toll', 'o pedágio', '💳'),
      w('the speed limit', 'o limite de velocidade', '🔢'), w('continue for 2 miles', 'siga por 2 milhas (uns 3 km)', '▶️'), w('Your destination is on the right.', 'Seu destino fica à direita.', '🏠'),
      w('You have arrived.', 'Você chegou.', '✅'), w('Recalculating.', 'Recalculando.', '🔄'), w('the traffic jam', 'o engarrafamento', '🚦'),
      w('road closed', 'via interditada', '🚧'), w('the shoulder', 'o acostamento', '🦺'), w('the overpass', 'o viaduto', '🌉'),
      w('the tunnel', 'o túnel', '🚇'), w('the rest area', 'a área de descanso', '🅿️'), w('slow down', 'diminua a velocidade', '🐢'),
      w('head north', 'siga para o norte', '⬆️'), w('the fork', 'a bifurcação', '🍴'), w('the next exit', 'a próxima saída', '⏭️'),
    ],
    routes: [
      r('In 300 feet, take exit 1 and turn right. Your destination is on the right.', 'Em 300 pés, pegue a saída 1 e vire à direita. Seu destino fica à direita.', 'hotel'),
      r('In a quarter mile, take exit 1 and turn left.', 'Em um quarto de milha, pegue a saída 1 e vire à esquerda.', 'outlet'),
      r('Take the first exit. At the end of the ramp, turn left.', 'Pegue a primeira saída. No fim da alça, vire à esquerda.', 'outlet'),
      r('Use the right lane to take exit 1. Then turn right.', 'Use a faixa da direita para pegar a saída 1. Depois vire à direita.', 'hotel'),
      r('Continue on the highway for 2 miles. Take exit 2, then keep left at the fork.', 'Siga na rodovia por 2 milhas. Pegue a saída 2 e mantenha-se à esquerda na bifurcação.', 'stadium'),
      r('In half a mile, take exit 2. Then keep right. Your destination is on the right.', 'Em meia milha, pegue a saída 2. Depois mantenha-se à direita. Seu destino fica à direita.', 'beach'),
      r('Take exit 2. At the fork, keep left.', 'Pegue a saída 2. Na bifurcação, mantenha-se à esquerda.', 'stadium'),
      r('Skip the first exit. At the second exit, keep right at the fork.', 'Passe a primeira saída. Na segunda saída, mantenha-se à direita na bifurcação.', 'beach'),
      r('Stay on the highway past exits 1 and 2. Take exit 3 on the left.', 'Fique na rodovia depois das saídas 1 e 2. Pegue a saída 3 à esquerda.', 'airport'),
      r('Recalculating. Take exit 3 on the left and follow the signs to the airport.', 'Recalculando. Pegue a saída 3 à esquerda e siga as placas para o aeroporto.', 'airport'),
      r('After exit 2, take the next exit on the right.', 'Depois da saída 2, pegue a próxima saída à direita.', 'rest-area'),
      r('Take exit 3 and keep right. The rest area is ahead.', 'Pegue a saída 3 e mantenha-se à direita. A área de descanso fica logo à frente.', 'rest-area'),
      r('Continue straight for 3 miles. Don\'t take any exit. You have arrived downtown.', 'Siga reto por 3 milhas. Não pegue nenhuma saída. Você chegou ao centro.', 'downtown'),
      r('Stay in the left lane and continue to the end of the highway.', 'Fique na faixa da esquerda e siga até o fim da rodovia.', 'downtown'),
    ],
    map: HIGHWAY_MAP, listenFirst: true,
  },
]

/** The other courses walk on the same maps, with their own words, routes and place names. */
const translated = (texts: typeof SPANISH_CHALLENGES | typeof FRENCH_CHALLENGES | typeof ITALIAN_CHALLENGES, exit: string) => (c: DirectionsChallenge): DirectionsChallenge => {
  const { about, words, routes, places, intro } = texts[c.id]
  return {
    ...c, about, words, routes,
    map: {
      ...c.map, intro: intro ?? c.map.intro, places: c.map.places.map((p) => ({ ...p, en: places[p.id] })),
      signs: c.map.signs?.map((s) => ({ ...s, text: s.text.replace('EXIT', exit) })),
    },
  }
}

export const CHALLENGES = byLanguage({
  en: () => byTrip(ENGLISH_CHALLENGES, ENGLISH_CHALLENGES.map(inBritain)), es: () => ENGLISH_CHALLENGES.map(translated(SPANISH_CHALLENGES, 'SALIDA')), fr: () => ENGLISH_CHALLENGES.map(translated(FRENCH_CHALLENGES, 'SORTIE')),
  it: () => ENGLISH_CHALLENGES.map(translated(ITALIAN_CHALLENGES, 'USCITA')),
})()

export const directionsLessonId = (challengeId: string) => `dir:${challengeId}`

type Rng = () => number

export function shuffle<T>(items: T[], rng: Rng = Math.random): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export type WordKind = 'see-pt' | 'see-en' | 'listen'

export type DirectionsQuestion =
  | { type: 'word'; kind: WordKind; word: DirectionWord; options: string[]; answer: string }
  | { type: 'route'; route: Route }

/** A word question: show the Portuguese, the English or only the sound; four options of the same side. */
export function wordQuestion(word: DirectionWord, deck: DirectionWord[], kind: WordKind, rng: Rng = Math.random): DirectionsQuestion {
  const side = kind === 'see-en' ? 'pt' : 'en'
  const others = shuffle(deck.filter((d) => d !== word && d[side] !== word[side]), rng).slice(0, 3).map((d) => d[side])
  return { type: 'word', kind, word, options: shuffle([word[side], ...others], rng), answer: word[side] }
}

const KINDS: WordKind[] = ['see-pt', 'see-en', 'listen']

export function wordRound(c: DirectionsChallenge, size: number, rng: Rng = Math.random): DirectionsQuestion[] {
  return shuffle(c.words, rng).slice(0, size).map((word, i) => wordQuestion(word, c.words, KINDS[i % KINDS.length], rng))
}

export function routeRound(c: DirectionsChallenge, size: number, rng: Rng = Math.random): DirectionsQuestion[] {
  return shuffle(c.routes, rng).slice(0, size).map((route) => ({ type: 'route', route }))
}

export function bossRound(c: DirectionsChallenge, rng: Rng = Math.random): DirectionsQuestion[] {
  return shuffle([...wordRound(c, BOSS_WORDS, rng), ...routeRound(c, BOSS_ROUTES, rng)], rng)
}

/** Whether the mini boss button shows: after training (a round of words and one of routes), or once beaten. */
export const bossReady = (trained: number, won: boolean) => won || trained >= BOSS_AFTER

/** Whether a challenge is open: the first one always, the next ones after the mini boss before them. */
export const challengeOpen = (index: number, beaten: (id: string) => boolean) =>
  index === 0 || (CHALLENGES[index].words.length > 0 && beaten(CHALLENGES[index - 1].id))
