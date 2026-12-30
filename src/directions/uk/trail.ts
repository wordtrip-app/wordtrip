import type { DirectionsChallenge, DirectionWord, Route } from '../trail.ts'

// 🧭 Direções on the 🎡 British trip: the same maps and challenges, with the words of a British
// street. What doesn't change (left, right, straight ahead) stays as in the American trail.

const w = (en: string, pt: string, emoji: string): DirectionWord => ({ en, pt, emoji })
const r = (text: string, pt: string, to: string): Route => ({ text, pt, to })

/** American word of the trail → the British one that takes its place, by challenge. */
const WORDS: Record<string, Record<string, DirectionWord>> = {
  words: {
    'the block': w('the crossroads', 'o cruzamento', '✖️'), 'the crosswalk': w('the zebra crossing', 'a faixa de pedestres', '🦓'),
    'the sidewalk': w('the pavement', 'a calçada', '🚶‍♀️'),
  },
  indoors: {
    'the hallway': w('the corridor', 'o corredor', '🚶'), 'the first floor': w('the first floor', 'o primeiro andar (acima do térreo)', '1️⃣'),
    'the second floor': w('the second floor', 'o segundo andar', '2️⃣'), 'the elevator': w('the lift', 'o elevador', '🛗'),
    'the restroom': w('the toilets', 'o banheiro', '🚻'), 'the front desk': w('the reception desk', 'a recepção (do hotel)', '🛎️'),
    'at the end of the hallway': w('at the end of the corridor', 'no fim do corredor', '🔚'), 'take the elevator': w('take the lift', 'pegue o elevador', '👆'),
    'the baggage claim': w('the baggage reclaim', 'a esteira de bagagens', '🧳'),
    'Excuse me, where is the restroom?': w('Excuse me, where are the toilets?', 'Com licença, onde fica o banheiro?', '🙋'),
    'Is there an elevator?': w('Is there a lift?', 'Tem elevador?', '🤔'),
  },
  streets: {
    'cross the street': w('cross the road', 'atravesse a rua', '🚸'), 'two blocks': w('the next turning', 'a próxima entrada (rua)', '🏘️'),
    'the intersection': w('the junction', 'o cruzamento', '✖️'), 'across from': w('over the road from', 'do outro lado da rua de', '🔀'),
    'around the corner': w('round the corner', 'logo depois da esquina', '↪️'), 'the parking lot': w('the car park', 'o estacionamento', '🅿️'),
    'the gas station': w('the petrol station', 'o posto de gasolina', '🛢️'), 'follow this street': w('follow this road', 'siga esta rua', '👣'),
  },
  transport: {
    'the subway': w('the underground', 'o metrô', '🚇'), 'the subway line': w('the tube line', 'a linha do metrô de Londres', '〰️'),
    'the turnstile': w('the ticket barrier', 'a catraca', '🚧'), 'transfer': w('change trains', 'faça baldeação', '🔃'),
    'toward': w('towards', 'sentido, em direção a', '⤴️'), 'the schedule': w('the timetable', 'a tabela de horários', '🗓️'),
    'round trip': w('a return ticket', 'um bilhete de ida e volta', '🔄'), 'one way': w('a single ticket', 'um bilhete só de ida', '➡️'),
    'Does this bus go downtown?': w('Does this bus go to the city centre?', 'Este ônibus vai para o centro?', '❓'),
  },
  gps: {
    'in 300 feet': w('in 300 yards', 'em 300 jardas (uns 270 metros)', '📏'), 'in a quarter mile': w('in a quarter of a mile', 'em um quarto de milha (uns 400 metros)', '¼'),
    'take exit 2': w('leave at junction 2', 'saia na saída 2', '2️⃣'), 'the highway': w('the motorway', 'a autoestrada', '🛣️'),
    'the freeway': w('the dual carriageway', 'a estrada de pista dupla', '🚗'), 'merge': w('join the motorway', 'entre na autoestrada', '🔀'),
    'the ramp': w('the slip road', 'a alça de acesso', '➰'), 'the shoulder': w('the hard shoulder', 'o acostamento', '🦺'),
    'the overpass': w('the flyover', 'o viaduto', '🌉'), 'the rest area': w('the services', 'a parada de estrada (posto, comida e banheiro)', '🅿️'),
    'the next exit': w('the next junction', 'a próxima saída (da autoestrada)', '⏭️'),
  },
}

/** Place id → its British name, by challenge. */
const PLACES: Record<string, Record<string, string>> = {
  words: { cinema: 'the cinema', pharmacy: 'the chemist\'s' },
  indoors: {
    'shoe-store': 'the shoe shop', bookstore: 'the bookshop', restroom: 'the toilets', drugstore: 'the chemist\'s', elevator: 'the lift',
    'phone-store': 'the phone shop', 'clothing-store': 'the clothes shop', 'movie-theater': 'the cinema',
  },
  streets: { 'parking-lot': 'the car park', mall: 'the shopping centre', laundromat: 'the launderette' },
  transport: { harbor: 'Harbour' },
  gps: { outlet: 'the outlet centre', 'rest-area': 'the services', downtown: 'the city centre' },
}

/** What changes in the text of the routes, in this order. */
const IN_ROUTES: [RegExp, string][] = [
  [/\bWalk one block and turn right at the traffic lights\b/, 'Walk to the traffic lights and turn right'], [/\bWalk two blocks and turn right\b/, 'Take the second turning on the right'],
  [/\bWalk two blocks\./, 'Walk to the second corner.'], [/\baround the corner\b/, 'round the corner'],
  [/\bmovie theater\b/, 'cinema'], [/\bpharmacy\b/, 'chemist\'s'], [/\bdrugstore\b/, 'chemist\'s'], [/\bhallway\b/, 'corridor'], [/\belevator\b/, 'lift'],
  [/\brestroom is\b/, 'toilets are'], [/\bcell phone store\b/, 'phone shop'], [/\bshoe store\b/, 'shoe shop'], [/\bclothing store\b/, 'clothes shop'], [/\bbookstore\b/, 'bookshop'],
  [/, across from\b/, ', over the road from'], [/\bacross the street\b/, 'over the road'], [/\bcross the street\b/, 'cross the road'], [/\bFollow this street\b/, 'Follow this road'],
  [/\bmall\b/g, 'shopping centre'], [/\blaundromat\b/, 'launderette'], [/\bparking lot\b/, 'car park'],
  [/\btoward\b/g, 'towards'], [/\bTransfer to\b/, 'Change to'], [/\btransfer to\b/, 'change to'],
]
/** The Portuguese that goes with the routes told another way. */
const IN_ROUTES_PT: [RegExp, string][] = [
  [/^Ande uma quadra e vire à direita no semáforo/, 'Ande até o semáforo e vire à direita'], [/^Ande duas quadras e vire à direita/, 'Pegue a segunda entrada à direita'],
  [/^Ande duas quadras\./, 'Ande até a segunda esquina.'], [/, do outro lado do /, ', do outro lado da rua, em frente ao '], [/, do outro lado da (?!rua)/, ', do outro lado da rua, em frente à '],
]

/** A British motorway: numbered junctions, the way off always on the left lane, and yards. */
const MOTORWAY: Route[] = [
  r('In 300 yards, leave at junction 1 and turn right. Your destination is on the right.', 'Em 300 jardas, saia na saída 1 e vire à direita. Seu destino fica à direita.', 'hotel'),
  r('In a quarter of a mile, leave at junction 1 and turn left.', 'Em um quarto de milha, saia na saída 1 e vire à esquerda.', 'outlet'),
  r('Leave at the first junction. At the end of the slip road, turn left.', 'Saia na primeira saída. No fim da alça, vire à esquerda.', 'outlet'),
  r('Use the left lane to leave at junction 1. At the end of the slip road, turn right.', 'Use a faixa da esquerda para sair na saída 1. No fim da alça, vire à direita.', 'hotel'),
  r('Continue on the motorway for 2 miles. Leave at junction 2, then keep left at the fork.', 'Siga na autoestrada por 2 milhas. Saia na saída 2 e mantenha-se à esquerda na bifurcação.', 'stadium'),
  r('In half a mile, leave at junction 2. Then keep right. Your destination is on the right.', 'Em meia milha, saia na saída 2. Depois mantenha-se à direita. Seu destino fica à direita.', 'beach'),
  r('Leave at junction 2. At the fork, keep left.', 'Saia na saída 2. Na bifurcação, mantenha-se à esquerda.', 'stadium'),
  r('Go past the first junction. Leave at the second one and keep right at the fork.', 'Passe a primeira saída. Saia na segunda e mantenha-se à direita na bifurcação.', 'beach'),
  r('Stay on the motorway past junctions 1 and 2. Leave at junction 3 and turn left.', 'Fique na autoestrada depois das saídas 1 e 2. Saia na saída 3 e vire à esquerda.', 'airport'),
  r('Recalculating. Leave at junction 3, turn left and follow the signs to the airport.', 'Recalculando. Saia na saída 3, vire à esquerda e siga as placas para o aeroporto.', 'airport'),
  r('After junction 2, leave at the next junction and turn right.', 'Depois da saída 2, saia na próxima e vire à direita.', 'rest-area'),
  r('Leave at junction 3 and keep right. The services are ahead.', 'Saia na saída 3 e mantenha-se à direita. A parada de estrada fica logo à frente.', 'rest-area'),
  r('Continue straight for 3 miles. Don\'t leave the motorway. You have arrived in the city centre.', 'Siga reto por 3 milhas. Não saia da autoestrada. Você chegou ao centro.', 'downtown'),
  r('Stay in your lane and continue to the end of the motorway.', 'Fique na sua faixa e siga até o fim da autoestrada.', 'downtown'),
]

const ABOUT: Record<string, string> = {
  words: 'Esquerda, direita, em frente, esquina, calçada, ao lado, em frente a… e o primeiro "Siga o caminho" num bairro pequeno.',
  indoors: 'Shopping, hotel e aeroporto: corredor, andar, elevador, escada rolante, o "first floor" britânico (que fica acima do térreo) e o "Siga o caminho" dentro de um shopping.',
  gps: 'Yards e miles, junctions, faixas, "keep right", "recalculating" e o "Siga o caminho" numa autoestrada, só ouvindo, como num GPS de verdade.',
}

const swap = (text: string, rules: [RegExp, string][]) => rules.reduce((t, [from, to]) => t.replace(from, to), text)

/** A challenge of the American trail told in British English. */
export function inBritain(c: DirectionsChallenge): DirectionsChallenge {
  const gps = c.id === 'gps'
  return {
    ...c, about: ABOUT[c.id] ?? c.about,
    words: c.words.map((word) => WORDS[c.id]?.[word.en] ?? word),
    routes: gps ? MOTORWAY : c.routes.map((route) => ({ ...route, text: swap(route.text, IN_ROUTES), pt: swap(route.pt, IN_ROUTES_PT) })),
    map: {
      ...c.map, places: c.map.places.map((p) => ({ ...p, en: PLACES[c.id]?.[p.id] ?? p.en })),
      signs: c.map.signs?.map((s) => ({ ...s, text: s.text.replace('EXIT ', 'J') })),
      intro: gps ? 'Você está no 🚗, dirigindo para cima do mapa. J1, J2 e J3 são as saídas (junctions). Ouça o GPS e toque no lugar onde você chega.' : c.map.intro,
    },
  }
}
