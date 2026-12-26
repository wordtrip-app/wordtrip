import type { Cefr, City } from '../types.ts'

// The French road trip: 80 cities in the same four legs as the other courses, none of them on the
// English or the Spanish route. It goes place by place and never comes back to one: Brazil, south
// to north (A1); French Guiana, the French Caribbean and Haiti (A2); Canada, Africa and the Indian
// Ocean (B1); and Monaco, Switzerland, Luxembourg, Belgium and France, up to Paris (B2). The French
// territories overseas count as places of their own. Each Aduana is on the way to another country.

type Stop = [name: string, region: string, landmark: string, icon: string]

/** How many cities of each leg already have their words (counted from the start of the leg). */
const SHIPPED: Record<Cefr, number> = { A1: 12, A2: 12, B1: 26, B2: 30 }

const ROUTE: Record<Cefr, Stop[]> = {
  A1: [
    ['Sua cidade', '', 'Ponto de partida', '🏠'],
    ['Florianópolis', 'SC', 'Ponte Hercílio Luz', '🌉'],
    ['Curitiba', 'PR', 'Jardim Botânico', '🌲'],
    ['Petrópolis', 'RJ', 'Museu Imperial', '👑'],
    ['Capitólio', 'MG', 'Cânions do Lago de Furnas', '🚤'],
    ['Goiânia', 'GO', 'Parques e pamonha', '🌽'],
    ['Jalapão', 'TO', 'Dunas e fervedouros', '🏜️'],
    ['Chapada Diamantina', 'BA', 'Grutas e poços azuis', '💎'],
    ['Maragogi', 'AL', 'Piscinas naturais', '🐠'],
    ['Natal', 'RN', 'Morro do Careca', '🏖️'],
    ['Belém', 'PA', 'Ver-o-Peso', '🐟'],
    ['Macapá', 'AP', 'Marco Zero do Equador', '🌐'],
  ],
  A2: [
    ['Caiena', 'Guiana Francesa', 'Praça das Palmeiras', '🌴'],
    ['Kourou', 'Guiana Francesa', 'Base de foguetes', '🚀'],
    ['Saint-Laurent-du-Maroni', 'Guiana Francesa', 'Antigo presídio', '⛓️'],
    ['Fort-de-France', 'Martinica', 'Biblioteca Schoelcher', '📚'],
    ['Monte Pelée', 'Martinica', 'Vulcão e ruínas de Saint-Pierre', '🌋'],
    ['Les Saintes', 'Guadalupe', 'Baía e forte', '⛵'],
    ['La Soufrière', 'Guadalupe', 'Vulcão e cachoeiras', '💦'],
    ['Deshaies', 'Guadalupe', 'Jardim botânico', '🌺'],
    ['Gustavia', 'São Bartolomeu', 'Porto dos veleiros', '🛥️'],
    ['Marigot', 'São Martinho', 'Mercado e Forte Luís', '🥭'],
    ['Jacmel', 'Haiti', 'Máscaras de carnaval', '🎭'],
    ['Cap-Haïtien', 'Haiti', 'Citadelle Laferrière', '🏰'],
  ],
  B1: [
    ['Trois-Rivières', 'Canadá', 'Porto no rio São Lourenço', '🛳️'],
    ['Mont-Tremblant', 'Canadá', 'Montanha de esqui', '🎿'],
    ['Baie-Saint-Paul', 'Canadá', 'Vila de artistas', '🎨'],
    ['Saguenay', 'Canadá', 'Fiorde', '🛶'],
    ['Tadoussac', 'Canadá', 'Observação de baleias', '🐋'],
    ['Percé', 'Canadá', 'Rochedo furado', '🪨'],
    ['Caraquet', 'Canadá', 'Vila histórica acadiana', '🦞'],
    ['Ilhas da Madalena', 'Canadá', 'Falésias vermelhas', '🪁'],
    ['Saint-Pierre e Miquelon', 'Saint-Pierre e Miquelon', 'Casas coloridas no Atlântico Norte', '🌫️'],
    ['Casablanca', 'Marrocos', 'Mesquita Hassan II', '🕌'],
    ['Fez', 'Marrocos', 'Medina e curtumes', '🧵'],
    ['Merzouga', 'Marrocos', 'Dunas do Saara', '🐪'],
    ['Marrakech', 'Marrocos', 'Praça Jemaa el-Fna', '🐍'],
    ['Saint-Louis', 'Senegal', 'Ponte Faidherbe', '🎣'],
    ['Dakar', 'Senegal', 'Ilha de Gorée', '🥁'],
    ['Yamoussoukro', 'Costa do Marfim', 'Basílica', '⛪'],
    ['Abidjan', 'Costa do Marfim', 'Lagoa e arranha-céus', '🏙️'],
    ['Ganvié', 'Benin', 'Vila sobre a água', '🛖'],
    ['Avenida dos Baobás', 'Madagascar', 'Árvores gigantes', '🌳'],
    ['Nosy Be', 'Madagascar', 'Lêmures e praias', '🐒'],
    ['Piton de la Fournaise', 'Reunião', 'Vulcão ativo', '🔥'],
    ['Le Morne', 'Maurício', 'Montanha à beira-mar', '🏝️'],
    ['La Digue', 'Seicheles', 'Praia de granito', '🐢'],
    ['Lago Assal', 'Djibuti', 'Lago de sal', '🧂'],
    ['El Jem', 'Tunísia', 'Coliseu romano', '🏟️'],
    ['Sidi Bou Saïd', 'Tunísia', 'Casas azuis e brancas', '🚪'],
  ],
  B2: [
    ['Mônaco', 'Mônaco', 'Porto e circuito de corrida', '🏎️'],
    ['Genebra', 'Suíça', "Jato d'água", '⛲'],
    ['Lausanne', 'Suíça', 'Museu Olímpico', '🏅'],
    ['Montreux', 'Suíça', 'Castelo de Chillon', '🎷'],
    ['Gruyères', 'Suíça', 'Queijo e castelo', '🧀'],
    ['Luxemburgo', 'Luxemburgo', 'Cidade alta e fortalezas', '🏦'],
    ['Liège', 'Bélgica', 'Escadaria de Bueren', '🧇'],
    ['Dinant', 'Bélgica', 'Cidadela e saxofones', '🎶'],
    ['Bruxelas', 'Bélgica', 'Atomium e Grand-Place', '⚛️'],
    ['Lille', 'França', 'Grande feira de usados', '🪑'],
    ['Estrasburgo', 'França', 'Catedral e mercado de Natal', '🎄'],
    ['Colmar', 'França', 'Casas de madeira coloridas', '🏘️'],
    ['Lyon', 'França', 'Capital da gastronomia', '🍽️'],
    ['Chamonix', 'França', 'Mont Blanc', '🏔️'],
    ['Nice', 'França', 'Passeio dos Ingleses', '🌊'],
    ['Marselha', 'França', 'Porto Velho', '⚓'],
    ['Valensole', 'França', 'Campos de lavanda', '🪻'],
    ['Avignon', 'França', 'Palácio dos Papas', '🎬'],
    ['Carcassonne', 'França', 'Cidade murada', '🛡️'],
    ['Toulouse', 'França', 'Cidade dos aviões', '✈️'],
    ['Bordeaux', 'França', 'Vinhedos', '🍇'],
    ['Chambord', 'França', 'Castelo do Vale do Loire', '🦌'],
    ['Saint-Malo', 'França', 'Cidade dos corsários', '🏴‍☠️'],
    ['Mont-Saint-Michel', 'França', 'Abadia na maré', '🐑'],
    ['Étretat', 'França', 'Falésias brancas', '🐚'],
    ['Versalhes', 'França', 'Palácio e jardins', '🪞'],
    ['Montmartre', 'França', 'Sacré-Cœur e pintores, em Paris', '🖌️'],
    ['Notre-Dame', 'França', 'Catedral de Paris', '🔔'],
    ['Louvre', 'França', 'Pirâmide e Mona Lisa, em Paris', '🖼️'],
    ['Torre Eiffel', 'França', 'O símbolo de Paris', '🗼'],
  ],
}

export const frenchCities: City[] = (Object.keys(ROUTE) as Cefr[])
  .flatMap((cefr) => ROUTE[cefr].map(([name, region, landmark, icon], i): City => ({
    phaseId: `fr:${cefr.toLowerCase()}:${String(i + 1).padStart(2, '0')}`,
    number: 0, // set below, counted along the whole trip
    cefr, name, region, landmark, icon, available: i < SHIPPED[cefr],
  })))
  .map((c, i) => ({ ...c, number: i + 1 }))
