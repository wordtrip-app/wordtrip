import type { Cefr, City } from '../types.ts'

// The Spanish road trip: 80 cities in the same four legs as the English one, all of them different
// from the English route. It goes country by country and never comes back to one, except for the
// detour from Catalonia to tiny Andorra, which has no other way out: Brazil, Paraguay
// and Uruguay (A1), down and up South America (A2), the Caribbean, Central America and Mexico (B1)
// and, by ship, Spain (B2). Each Aduana is on a border between countries.

type Stop = [name: string, region: string, landmark: string, icon: string]

/** How many cities of each leg already have their words (counted from the start of the leg). */
const SHIPPED: Record<Cefr, number> = { A1: 12, A2: 12, B1: 26, B2: 30 }

const ROUTE: Record<Cefr, Stop[]> = {
  A1: [
    ['Sua cidade', '', 'Ponto de partida', '🏠'],
    ['Jericoacoara', 'CE', 'Pedra Furada', '🌅'],
    ['Olinda', 'PE', 'Ladeiras coloridas', '🎭'],
    ['Brasília', 'DF', 'Catedral Metropolitana', '🏛️'],
    ['Paraty', 'RJ', 'Centro histórico', '⛵'],
    ['Gramado', 'RS', 'Rua Coberta', '🍫'],
    ['Assunção', 'Paraguai', 'Palácio de López', '🏰'],
    ['Encarnación', 'Paraguai', 'Ruínas jesuíticas de Trinidad', '🧱'],
    ['Salto', 'Uruguai', 'Águas termais', '♨️'],
    ['Punta del Este', 'Uruguai', 'La Mano', '🖐️'],
    ['Montevidéu', 'Uruguai', 'Rambla', '🧉'],
    ['Colônia do Sacramento', 'Uruguai', 'Farol e Rua dos Suspiros', '🏮'],
  ],
  A2: [
    ['Rosário', 'Argentina', 'Monumento à Bandeira', '🚩'],
    ['Salta', 'Argentina', 'Trem das Nuvens', '🚂'],
    ['Mendoza', 'Argentina', 'Vinhedos e Aconcágua', '🍇'],
    ['Península Valdés', 'Argentina', 'Baleias-francas', '🐋'],
    ['Ushuaia', 'Argentina', 'Fim do mundo', '🐧'],
    ['Torres del Paine', 'Chile', 'As três torres de granito', '🏔️'],
    ['Valparaíso', 'Chile', 'Morros e funiculares', '🚡'],
    ['Ilha de Páscoa', 'Chile', 'Moais', '🗿'],
    ['La Paz', 'Bolívia', 'Mi Teleférico', '🚠'],
    ['Lago Titicaca', 'Bolívia', 'Ilha do Sol', '🛶'],
    ['Arequipa', 'Peru', 'Mosteiro de Santa Catalina', '🌋'],
    ['Nazca', 'Peru', 'Linhas de Nazca', '🛩️'],
  ],
  B1: [
    ['Quito', 'Equador', 'Metade do mundo', '🌐'],
    ['Salento', 'Colômbia', 'Vale de Cocora', '🌴'],
    ['Bogotá', 'Colômbia', 'Museu do Ouro', '🏺'],
    ['Barranquilla', 'Colômbia', 'Carnaval', '💃'],
    ['Salto Ángel', 'Venezuela', 'A cachoeira mais alta do mundo', '💦'],
    ['Los Roques', 'Venezuela', 'Arquipélago de corais', '🪸'],
    ['San Juan', 'Porto Rico', 'Castelo San Felipe del Morro', '🏯'],
    ['Punta Cana', 'República Dominicana', 'Praias de coqueiros', '🥥'],
    ['Santo Domingo', 'República Dominicana', 'Zona Colonial', '⛲'],
    ['Trinidad', 'Cuba', 'Ruas de pedra coloniais', '🪨'],
    ['Havana', 'Cuba', 'Malecón', '🎷'],
    ['Bocas del Toro', 'Panamá', 'Casas sobre o mar', '🐸'],
    ['Ilha de Ometepe', 'Nicarágua', 'Dois vulcões num lago', '🌄'],
    ['Roatán', 'Honduras', 'Recife de corais', '🤿'],
    ['Copán', 'Honduras', 'Ruínas maias', '🦜'],
    ['El Tunco', 'El Salvador', 'Praia do surfe', '🏄'],
    ['Antigua', 'Guatemala', 'Arco de Santa Catalina', '🌸'],
    ['Lago Atitlán', 'Guatemala', 'Vulcões e vilas maias', '🧵'],
    ['Chichén Itzá', 'México', 'Pirâmide de Kukulcán', '🐍'],
    ['San Cristóbal de las Casas', 'México', 'Mercados de Chiapas', '🧶'],
    ['Oaxaca', 'México', 'Dia dos Mortos', '💀'],
    ['Guadalajara', 'México', 'Mariachis', '🎺'],
    ['Guanajuato', 'México', 'Casas coloridas e túneis', '🎨'],
    ['Teotihuacán', 'México', 'Pirâmide do Sol', '🛕'],
    ['Puebla', 'México', 'Azulejos e mole poblano', '🌶️'],
    ['Veracruz', 'México', 'Porto do navio para a Espanha', '🚢'],
  ],
  B2: [
    ['Tenerife', 'Espanha', 'Vulcão Teide', '🍌'],
    ['Lanzarote', 'Espanha', 'Parque de Timanfaya', '🐪'],
    ['Cádiz', 'Espanha', 'Praia da Caleta', '🐚'],
    ['Jerez', 'Espanha', 'Cavalos andaluzes', '🐎'],
    ['Ronda', 'Espanha', 'Ponte Nova', '🌉'],
    ['Sevilha', 'Espanha', 'Praça da Espanha', '🪭'],
    ['Córdoba', 'Espanha', 'Mesquita-Catedral', '🌺'],
    ['Málaga', 'Espanha', 'Museu Picasso', '🖼️'],
    ['Granada', 'Espanha', 'Alhambra', '🕌'],
    ['Valência', 'Espanha', 'Cidade das Artes e das Ciências', '🥘'],
    ['Ibiza', 'Espanha', 'Pôr do sol na praia', '🪩'],
    ['Maiorca', 'Espanha', 'Catedral de Palma', '🏝️'],
    ['Barcelona', 'Espanha', 'Sagrada Família', '⛪'],
    ['Montserrat', 'Espanha', 'Mosteiro na montanha', '⛰️'],
    ['Cadaqués', 'Espanha', 'Casa de Salvador Dalí', '🕰️'],
    ['Andorra-a-Velha', 'Andorra', 'Estações de esqui nos Pireneus', '⛷️'],
    ['Zaragoza', 'Espanha', 'Basílica do Pilar', '🌬️'],
    ['La Rioja', 'Espanha', 'Vinhedos', '🍷'],
    ['Pamplona', 'Espanha', 'San Fermín', '🐂'],
    ['San Sebastián', 'Espanha', 'Praia de La Concha', '🍢'],
    ['Bilbao', 'Espanha', 'Museu Guggenheim', '🕷️'],
    ['Altamira', 'Espanha', 'Pinturas rupestres', '🦬'],
    ['Picos de Europa', 'Espanha', 'Montanhas e lagos', '🧀'],
    ['Santiago de Compostela', 'Espanha', 'Fim do Caminho', '🥾'],
    ['León', 'Espanha', 'Vitrais da catedral', '🦁'],
    ['Salamanca', 'Espanha', 'Universidade mais antiga da Espanha', '🏫'],
    ['Ávila', 'Espanha', 'Muralhas medievais', '🪖'],
    ['Segóvia', 'Espanha', 'Aqueduto romano', '🐖'],
    ['Madri', 'Espanha', 'Porta do Sol e Museu do Prado', '🐻'],
    ['Toledo', 'Espanha', 'Cidade medieval sobre o rio Tejo', '🗡️'],
  ],
}

export const spanishCities: City[] = (Object.keys(ROUTE) as Cefr[])
  .flatMap((cefr) => ROUTE[cefr].map(([name, region, landmark, icon], i): City => ({
    phaseId: `es:${cefr.toLowerCase()}:${String(i + 1).padStart(2, '0')}`,
    number: 0, // set below, counted along the whole trip
    cefr, name, region, landmark, icon, available: i < SHIPPED[cefr],
  })))
  .map((c, i) => ({ ...c, number: i + 1 }))
