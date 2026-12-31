import type { Cefr, City } from '../../types.ts'

// The 🎡 British trip: 80 stops from "Sua cidade" to Tower Bridge, in four legs, with the same words
// as the American one (phases.ts says which city each block of words comes from).
// Cities marked `available: false` are on the map but their words ship in a later version.

/** `id` is the number inside the city's id, when it isn't its place in the leg: progress is saved by id, so a city that moves keeps the one it had. */
type Stop = [name: string, region: string, landmark: string, icon: string, id?: number]

/** Legs whose words are ready (the visas read the same list: READY_LEGS in game/trips.ts). */
const READY: Cefr[] = ['A1', 'A2', 'B1', 'B2']

const leg = (cefr: Cefr, stops: Stop[]): City[] =>
  stops.map(([name, region, landmark, icon, id], i) => ({
    phaseId: `uk:${cefr.toLowerCase()}:${String(id ?? i + 1).padStart(2, '0')}`,
    number: 0, // set below, counted along the whole trip
    cefr, name, region, landmark, icon, available: READY.includes(cefr),
  }))

const citiesA1 = leg('A1', [
  ['Sua cidade', '', 'Ponto de partida', '🏠'],
  ['Boa Vista', 'RR', 'Orla do Rio Branco', '🌅'],
  ['Georgetown', 'Guiana', 'Calçadão do Seawall', '🌶️'],
  ['St. George’s', 'Granada', 'Ladeiras, forte e igrejas', '⛪'],
  ['Port of Spain', 'Trinidad e Tobago', 'Carnaval e comida de rua', '🥁'],
  ['Pitch Lake', 'Trinidad e Tobago', 'O lago de asfalto', '🛞'],
  ['Tobago', 'Trinidad e Tobago', 'Recifes e tartarugas', '🐢'],
  ['Roseau', 'Dominica', 'Floresta e rios', '🌳'],
  ['Basseterre', 'São Cristóvão e Névis', 'Macacos soltos na ilha', '🐒'],
  ['Ocho Rios', 'Jamaica', 'Cachoeira Dunn’s River', '🏞️'],
  ['George Town', 'Ilhas Cayman', 'Os bancos à beira-mar', '🏦'],
  ['Nassau', 'Bahamas', 'Porto e aeroporto (fronteira)', '⛵'],
])

const citiesA2 = leg('A2', [
  ['Xunantunich', 'Belize', 'Ruínas maias', '🗿'],
  ['Blue Hole', 'Belize', 'Mergulho no recife', '🤿'],
  ['St. George’s (Bermuda)', 'Bermuda', 'Fortes e canhões', '🏰'],
  ['Ilhas Mamanuca', 'Fiji', 'Surfe e frutos do mar', '🏄'],
  ['Wellington', 'Nova Zelândia', 'Bondinho e festivais', '🚋'],
  ['Lago Tekapo', 'Nova Zelândia', 'Céu estrelado', '🌌'],
  ['Queenstown', 'Nova Zelândia', 'Esqui e lago', '🎿'],
  ['Milford Sound', 'Nova Zelândia', 'Fiorde e pinguins', '🐧'],
  ['Sydney', 'Austrália', 'Ponte da baía', '🌉'],
  ['Melbourne', 'Austrália', 'Estádios e cafés', '☕'],
  ['Nullarbor', 'Austrália', 'A reta sem fim', '🚂'],
  ['Darwin', 'Austrália', 'Porto tropical (fronteira)', '🐊'],
])

const citiesB1 = leg('B1', [
  ['Vulcão Mayon', 'Filipinas', 'Vulcão ativo', '🌋'],
  ['El Nido', 'Filipinas', 'Lagoas e barcos', '🏝️'],
  ['Hong Kong', 'Hong Kong', 'Neon e vida noturna', '🏮'],
  ['Singapura', 'Singapura', 'Porto e tecnologia', '🤖'],
  ['Bengaluru', 'Índia', 'Agência espacial', '🚀'],
  ['Hampi', 'Índia', 'Templos em ruínas', '🐘'],
  ['Mumbai', 'Índia', 'Bollywood', '🎬'],
  ['Nova Délhi', 'Índia', 'Monumentos e metrô', '🕌'],
  ['Rishikesh', 'Índia', 'Yoga e retiros', '🧘'],
  ['Monte Quênia', 'Quênia', 'Escalada e gelo', '🧗'],
  ['Nairóbi', 'Quênia', 'Café, rosas e livros', '🌹'],
  ['Costa dos Esqueletos', 'Namíbia', 'Naufrágios', '⚓'],
  ['Sossusvlei', 'Namíbia', 'Dunas vermelhas', '🏜️'],
  ['Cânion do Rio Fish', 'Namíbia', 'O grande cânion', '🪨'],
  ['Cidade do Cabo', 'África do Sul', 'Robben Island e o porto', '🚢'],
  ['Simon’s Town', 'África do Sul', 'Base naval e pinguins', '🫡'],
  ['Rota Jardim', 'África do Sul', 'Estrada na costa', '🛣️'],
  ['Ladysmith', 'África do Sul', 'O cerco de 1899', '⛺'],
  ['Soweto', 'África do Sul', 'Luta contra o apartheid', '✊'],
  ['Sun City', 'África do Sul', 'Cassino e shows', '🎰'],
  ['Malealea', 'Lesoto', 'Estrada de montanha e artesanato', '🐴'],
  ['Lagos', 'Nigéria', 'Afrobeat', '🎷'],
  ['Acra', 'Gana', 'Highlife e compositores', '🎸'],
  ['Popeye Village', 'Malta', 'Parque temático', '🎢'],
  ['Comino', 'Malta', 'Lagoa Azul e penhascos', '🌊'],
  ['Gibraltar', 'Gibraltar', 'O rochedo (fronteira)', '🛂'],
])

const citiesB2 = leg('B2', [
  ['Cobh', 'Irlanda', 'Porto dos emigrantes', '🧳'],
  ['Falésias de Moher', 'Irlanda', 'Penhascos e aventureiros', '🌬️'],
  ['Dublin', 'Irlanda', 'Pubs e cerveja escura', '🍺'],
  ['Ilha de Man', 'Ilha de Man', 'Corrida de motos', '🏍️'],
  ['Calçada dos Gigantes', 'Irlanda do Norte', 'Rochas vulcânicas', '🧌'],
  ['Ben Nevis', 'Escócia', 'A montanha mais alta', '⛰️'],
  ['Ilha de Skye', 'Escócia', 'Baleias e penhascos', '🐋'],
  ['Ilha de Lewis', 'Escócia', 'Aurora e casas isoladas', '🌠'],
  ['Shetland', 'Escócia', 'Voos, petróleo e solstício', '🔥'],
  ['Cairngorms', 'Escócia', 'Cervos e natureza', '🦌'],
  ['Edimburgo', 'Escócia', 'Festival e castelo', '🎪'],
  ['Windermere', 'Inglaterra', 'Lago, chá e scones', '🫖'],
  ['Pendle', 'Inglaterra', 'As bruxas de 1612', '🧙'],
  ['York', 'Inglaterra', 'Muralhas medievais', '🏯'],
  ['Manchester', 'Inglaterra', 'Rivalidade no futebol', '⚽'],
  ['Liverpool', 'Inglaterra', 'Música e indústria', '🎤'],
  ['Cardiff', 'País de Gales', 'Parlamento bilíngue', '🐉'],
  ['St Ives', 'Inglaterra', 'Faróis e pesca', '🦞'],
  ['Cotswolds', 'Inglaterra', 'Mansões e jardins', '🏡'],
  ['Birmingham', 'Inglaterra', 'Canais e fábricas', '🎩'],
  ['Newmarket', 'Inglaterra', 'Cavalos de corrida', '🐎'],
  ['Oxford', 'Inglaterra', 'A universidade', '🎓'],
  ['Runnymede', 'Inglaterra', 'Magna Carta', '📜'],
  ['Westminster', 'Londres', 'O Parlamento e o Big Ben', '🏛️'],
  // These five changed places: the id follows the block of words and its bosses.
  ['Palácio de Buckingham', 'Londres', 'A guarda e o parque', '🦢', 26],
  ['Piccadilly Circus', 'Londres', 'Os telões e o metrô', '🌃', 29],
  ['London Eye', 'Londres', 'Roda-gigante e grafite', '🎨', 25],
  ['Catedral de St Paul', 'Londres', 'A cúpula do eco', '🎭', 27],
  ['City de Londres', 'Londres', 'Bolsa e bancos', '📈', 28],
  ['Tower Bridge', 'Londres', 'Chegada a Londres!', '🏆'],
])

/** Every stop of the trip, numbered from 1 to 80. */
export const allCities: City[] = [...citiesA1, ...citiesA2, ...citiesB1, ...citiesB2].map((c, i) => ({ ...c, number: i + 1 }))
