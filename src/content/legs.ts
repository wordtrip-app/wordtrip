// The four legs of the journey (80 cities, 50 words each), one per CEFR level. Shown in the manual. Word counts are cumulative targets.

import { byLanguage, byTrip, type Trip } from '../language.ts'
import { allCities } from './en/uk/journey.ts'

export interface Leg {
  cefr: 'A1' | 'A2' | 'B1' | 'B2'
  name: string
  /** Total senses learned by the end of this leg (approximate). */
  words: number
  places: string
}

const ENGLISH_LEGS: Leg[] = [
  { cefr: 'A1', name: 'Brasil', words: 600, places: 'Sua cidade (ponto de partida), São Paulo, Rio de Janeiro, Ouro Preto, Salvador, Lençóis Maranhenses, Fernando de Noronha, Manaus, Pantanal, Bonito, Balneário Camboriú e Foz do Iguaçu (fronteira)' },
  { cefr: 'A2', name: 'América do Sul', words: 1200, places: 'Buenos Aires, Bariloche, Patagônia, Santiago, Atacama, Salar de Uyuni, Machu Picchu, Lima, Galápagos, Medellín, Cartagena e Canal do Panamá (fronteira)' },
  { cefr: 'B1', name: 'América Central, México e EUA', words: 2500, places: 'Costa Rica, Tikal, Cancún, Tulum, Cidade do México, Acapulco, Houston, San Antonio, Nova Orleans, Miami, Key West, Orlando, Nashville, Memphis, Santa Fe, Grand Canyon, Monument Valley, Las Vegas, San Diego, Los Angeles, Big Sur, San Francisco, Yosemite, Portland, Seattle e Vancouver (fronteira)' },
  { cefr: 'B2', name: 'Canadá, Alasca e Nova York', words: 4000, places: 'Anchorage, Denali, Juneau, Yukon, Banff, Lago Louise, Calgary, Yellowstone, Monte Rushmore, Denver, Chicago, Detroit, Toronto, Niágara, Ottawa, Montreal, Quebec, Boston, Salem, Cape Cod, Filadélfia, Washington, The Hamptons e o tour final por Nova York: Brooklyn, Estátua da Liberdade, Central Park, Broadway, Wall Street, Times Square e Empire State Building' },
]

const BRITISH_LEG_NAMES = { A1: 'Do Brasil às Bahamas', A2: 'De Belize à Austrália', B1: 'Da Ásia a Gibraltar', B2: 'Da Irlanda a Londres' }
const BRITISH_LEGS: Leg[] = ENGLISH_LEGS.map((leg) => ({
  ...leg, name: BRITISH_LEG_NAMES[leg.cefr],
  places: allCities.filter((c) => c.cefr === leg.cefr).map((c) => c.name).join(', '),
}))

const SPANISH_LEGS: Leg[] = [
  { cefr: 'A1', name: 'Brasil, Paraguai e Uruguai', words: 600, places: 'Sua cidade (ponto de partida), Jericoacoara, Olinda, Brasília, Paraty, Gramado, Assunção, Encarnación, Salto, Punta del Este, Montevidéu e Colônia do Sacramento (fronteira)' },
  { cefr: 'A2', name: 'Da Argentina ao Peru', words: 1200, places: 'Rosário, Salta, Mendoza, Península Valdés, Ushuaia, Torres del Paine, Valparaíso, Ilha de Páscoa, La Paz, Lago Titicaca, Arequipa e Nazca (fronteira)' },
  { cefr: 'B1', name: 'Do Equador ao México', words: 2500, places: 'Quito, Salento, Bogotá, Barranquilla, Salto Ángel, Los Roques, San Juan, Punta Cana, Santo Domingo, Trinidad, Havana, Bocas del Toro, Ometepe, Roatán, Copán, El Tunco, Antigua, Atitlán, Chichén Itzá, San Cristóbal de las Casas, Oaxaca, Guadalajara, Guanajuato, Teotihuacán, Puebla e Veracruz (fronteira)' },
  { cefr: 'B2', name: 'Espanha', words: 4000, places: 'das Ilhas Canárias à Andaluzia, à Catalunha, a Andorra, ao País Basco e a Castela, com Madri e Toledo no fim' },
]

const FRENCH_LEGS: Leg[] = [
  { cefr: 'A1', name: 'Brasil', words: 600, places: 'Sua cidade (ponto de partida), Florianópolis, Curitiba, Petrópolis, Capitólio, Goiânia, Jalapão, Chapada Diamantina, Maragogi, Natal, Belém e Macapá (a caminho da ponte do Oiapoque, a fronteira)' },
  { cefr: 'A2', name: 'Da Guiana Francesa ao Haiti', words: 1200, places: 'Caiena, Kourou, Saint-Laurent-du-Maroni, Fort-de-France, Monte Pelée, Les Saintes, La Soufrière, Deshaies, Gustavia, Marigot, Jacmel e Cap-Haïtien (fronteira)' },
  { cefr: 'B1', name: 'Do Canadá à Tunísia', words: 2500, places: 'Trois-Rivières, Mont-Tremblant, Baie-Saint-Paul, Saguenay, Tadoussac, Percé, Caraquet, Ilhas da Madalena, Saint-Pierre e Miquelon, Casablanca, Fez, Merzouga, Marrakech, Saint-Louis, Dakar, Yamoussoukro, Abidjan, Ganvié, Avenida dos Baobás, Nosy Be, Piton de la Fournaise, Le Morne, La Digue, Lago Assal, El Jem e Sidi Bou Saïd (fronteira)' },
  { cefr: 'B2', name: 'Europa', words: 4000, places: 'Mônaco, Suíça, Luxemburgo, Bélgica e a França inteira, com o tour final por Paris: Montmartre, Notre-Dame, Louvre e Torre Eiffel' },
]

const ITALIAN_LEGS: Leg[] = [
  { cefr: 'A1', name: 'Brasil dos imigrantes', words: 600, places: 'Sua cidade (ponto de partida), Santa Teresa, Venda Nova do Imigrante, Belo Horizonte, Poços de Caldas, Campos do Jordão, Santos, Nova Trento, Nova Veneza, Antônio Prado, Bento Gonçalves e São Miguel das Missões (a caminho da fronteira)' },
  { cefr: 'A2', name: 'Argentina, Chile e Austrália', words: 1200, places: 'Esteros del Iberá, Colonia Caroya, La Plata, Mar del Plata, Pucón, Capitán Pastene, Chiloé, Sydney, Griffith, Melbourne, Uluru e Fremantle (porto)' },
  { cefr: 'B1', name: 'Do Mar Vermelho à Suíça italiana', words: 2500, places: 'Massaua, Asmara, Abu Simbel, Luxor, Gizé, Alexandria, Malta, Santorini, Rodes, Chania, Corfu, Berat, Tirana, Kotor, Dubrovnik, Split, Zadar, Rovinj, Piran, Bled, Poschiavo, Bellinzona, Locarno e Lugano' },
  { cefr: 'B2', name: 'Itália', words: 4000, places: 'do Lago de Como à Sicília e à Sardenha, com San Marino no caminho, e o tour final por Roma: Vaticano, Panteão, Piazza Navona, Fontana di Trevi e Coliseu' },
]

/** The name of a leg on each trip of the English course (📝 Provas shows both). */
export const LEG_NAMES_BY_TRIP: Record<Trip, Record<string, string>> = {
  us: Object.fromEntries(ENGLISH_LEGS.map((l) => [l.cefr, l.name])),
  uk: BRITISH_LEG_NAMES,
}

export const LEGS = byLanguage({ en: byTrip(ENGLISH_LEGS, BRITISH_LEGS), es: SPANISH_LEGS, fr: FRENCH_LEGS, it: ITALIAN_LEGS })
