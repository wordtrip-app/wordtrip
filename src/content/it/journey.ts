import type { Cefr, City } from '../types.ts'

// The Italian road trip: 80 cities in the same four legs as the other courses, none of them on their
// routes. It follows the Italians who left and goes back the way they came: the Brazil of the
// immigrants (A1); Argentina, Chile and Australia (A2); from the Red Sea to Italian Switzerland (B1);
// and Italy, up to Rome (B2). It never comes back to a country, except Italy itself, which it leaves
// for a moment to visit San Marino and the Vatican. Each Aduana is on the way to another country.

type Stop = [name: string, region: string, landmark: string, icon: string]

/** How many cities of each leg already have their words (counted from the start of the leg). */
const SHIPPED: Record<Cefr, number> = { A1: 12, A2: 12, B1: 26, B2: 30 }

const ROUTE: Record<Cefr, Stop[]> = {
  A1: [
    ['Sua cidade', '', 'Ponto de partida', '🏠'],
    ['Santa Teresa', 'ES', 'Colônia italiana e beija-flores', '🌺'],
    ['Venda Nova do Imigrante', 'ES', 'Festa da Polenta', '🌽'],
    ['Belo Horizonte', 'MG', 'Igreja da Pampulha', '⛪'],
    ['Poços de Caldas', 'MG', 'Águas termais', '♨️'],
    ['Campos do Jordão', 'SP', 'Teleférico e serra', '🚡'],
    ['Santos', 'SP', 'Porto e Museu do Café', '☕'],
    ['Nova Trento', 'SC', 'Santuário de Santa Paulina', '🕊️'],
    ['Nova Veneza', 'SC', 'Gôndola na praça', '🎭'],
    ['Antônio Prado', 'RS', 'Casas de madeira dos imigrantes', '🏡'],
    ['Bento Gonçalves', 'RS', 'Maria Fumaça e vinhedos', '🚂'],
    ['São Miguel das Missões', 'RS', 'Ruínas jesuíticas', '🧱'],
  ],
  A2: [
    ['Esteros del Iberá', 'Argentina', 'Pântanos e capivaras', '🐊'],
    ['Colonia Caroya', 'Argentina', 'Vila friulana do salame', '🥓'],
    ['La Plata', 'Argentina', 'Catedral e museu de dinossauros', '🦕'],
    ['Mar del Plata', 'Argentina', 'Praia e leões-marinhos', '🦭'],
    ['Pucón', 'Chile', 'Vulcão Villarrica', '🌋'],
    ['Capitán Pastene', 'Chile', 'Vila de imigrantes de Módena', '🍝'],
    ['Chiloé', 'Chile', 'Palafitas coloridas', '🛖'],
    ['Sydney', 'Austrália', 'Opera House', '🎶'],
    ['Griffith', 'Austrália', 'Pomares e vinhedos de italianos', '🍊'],
    ['Melbourne', 'Austrália', 'Cafés da Lygon Street', '🚋'],
    ['Uluru', 'Austrália', 'Rocha vermelha do deserto', '🪨'],
    ['Fremantle', 'Austrália', 'Porto dos pescadores', '🎣'],
  ],
  B1: [
    ['Massaua', 'Eritreia', 'Porto no Mar Vermelho', '🐪'],
    ['Asmara', 'Eritreia', 'Cafés e prédios italianos', '🚲'],
    ['Abu Simbel', 'Egito', 'Templo de Ramsés II', '🗿'],
    ['Luxor', 'Egito', 'Vale dos Reis', '⚱️'],
    ['Gizé', 'Egito', 'Pirâmides e Esfinge', '🔺'],
    ['Alexandria', 'Egito', 'Biblioteca e farol antigo', '📜'],
    ['Valeta', 'Malta', 'Cidade dos cavaleiros', '🛡️'],
    ['Mdina', 'Malta', 'Cidade do silêncio', '🤫'],
    ['Gozo', 'Malta', 'Templos pré-históricos', '🐚'],
    ['Santorini', 'Grécia', 'Casas brancas no penhasco', '🌅'],
    ['Rodes', 'Grécia', 'Cidade medieval', '🦌'],
    ['Chania', 'Grécia', 'Porto veneziano, em Creta', '🫒'],
    ['Corfu', 'Grécia', 'Fortalezas venezianas', '🏏'],
    ['Berat', 'Albânia', 'Cidade das mil janelas', '🪟'],
    ['Tirana', 'Albânia', 'Praça Skanderbeg', '🦅'],
    ['Kotor', 'Montenegro', 'Baía e muralhas', '🐈'],
    ['Dubrovnik', 'Croácia', 'Muralhas sobre o mar', '🏰'],
    ['Split', 'Croácia', 'Palácio de Diocleciano', '🏛️'],
    ['Zadar', 'Croácia', 'Órgão do mar', '🎹'],
    ['Rovinj', 'Croácia', 'Cidade bilíngue da Ístria', '🛶'],
    ['Piran', 'Eslovênia', 'Praça Tartini', '🎻'],
    ['Bled', 'Eslovênia', 'Ilha no lago', '🦢'],
    ['Poschiavo', 'Suíça', 'Trem Bernina', '🚞'],
    ['Bellinzona', 'Suíça', 'Três castelos', '🏯'],
    ['Locarno', 'Suíça', 'Festival de cinema', '🎬'],
    ['Lugano', 'Suíça', 'Lago e montanhas', '⛰️'],
  ],
  B2: [
    ['Lago de Como', 'Itália', 'Vilas à beira do lago', '🚤'],
    ['Milão', 'Itália', 'Duomo e moda', '👗'],
    ['Turim', 'Itália', 'Mole Antonelliana', '🍫'],
    ['Gênova', 'Itália', 'Porto e aquário', '🐬'],
    ['Cinque Terre', 'Itália', 'Vilas coloridas no penhasco', '🌈'],
    ['Pisa', 'Itália', 'Torre inclinada', '📐'],
    ['Florença', 'Itália', 'Berço do Renascimento', '🎨'],
    ['Siena', 'Itália', 'Corrida do Palio', '🐎'],
    ['Bolonha', 'Itália', 'Torres e massas', '🧆'],
    ['Verona', 'Itália', 'Romeu e Julieta', '💌'],
    ['Dolomitas', 'Itália', 'Montanhas rosadas', '🏔️'],
    ['Veneza', 'Itália', 'Canais e gôndolas', '🌉'],
    ['San Marino', 'San Marino', 'Três torres no monte', '🗼'],
    ['Assis', 'Itália', 'Basílica de São Francisco', '🐺'],
    ['Alberobello', 'Itália', 'Casas de telhado em cone', '🛕'],
    ['Matera', 'Itália', 'Casas na rocha', '🕯️'],
    ['Etna', 'Itália', 'Vulcão ativo', '🔥'],
    ['Siracusa', 'Itália', 'Teatro grego', '📏'],
    ['Agrigento', 'Itália', 'Vale dos Templos', '🌾'],
    ['Palermo', 'Itália', 'Mercados e teatro de marionetes', '🍋'],
    ['Sardenha', 'Itália', 'Torres de pedra e mar azul', '🐑'],
    ['Nápoles', 'Itália', 'Berço da pizza', '🍕'],
    ['Capri', 'Itália', 'Gruta Azul', '💙'],
    ['Costa Amalfitana', 'Itália', 'Estrada dos limões', '🛵'],
    ['Pompeia', 'Itália', 'Cidade sob as cinzas', '🏺'],
    ['Vaticano', 'Vaticano', 'Capela Sistina', '🗝️'],
    ['Panteão', 'Itália', 'Cúpula romana, em Roma', '🌞'],
    ['Piazza Navona', 'Itália', 'Fontes e artistas, em Roma', '⛲'],
    ['Fontana di Trevi', 'Itália', 'A moeda da volta, em Roma', '🪙'],
    ['Coliseu', 'Itália', 'O fim da viagem, em Roma', '🏟️'],
  ],
}

export const italianCities: City[] = (Object.keys(ROUTE) as Cefr[])
  .flatMap((cefr) => ROUTE[cefr].map(([name, region, landmark, icon], i): City => ({
    phaseId: `it:${cefr.toLowerCase()}:${String(i + 1).padStart(2, '0')}`,
    number: 0, // set below, counted along the whole trip
    cefr, name, region, landmark, icon, available: i < SHIPPED[cefr],
  })))
  .map((c, i) => ({ ...c, number: i + 1 }))
